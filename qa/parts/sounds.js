// Sound effects: every moment has its own sound, a crowd stays clear, and the powers change what you hear.
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', '..', 'src');
const files = dir =>
  fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap(f => (f.isDirectory() ? files(path.join(dir, f.name)) : [path.join(dir, f.name)]));
/** All sound names written in the code: sfx('name', …), also in choices such as sfx(a ? 'x' : 'y'). */
function namesInCode() {
  const names = new Set();
  for (const f of files(SRC).filter(n => n.endsWith('.js') && !n.includes('sounds')))
    for (const [, args] of fs.readFileSync(f, 'utf8').matchAll(/(?:\bsfx|audio\.play)\(([^,)]*)/g))
      for (const [, name] of args.matchAll(/(?:^|[?:]\s*)'(\w+)'/g)) names.add(name);
  return [...names];
}

require('../check').run(async ({ page, check }) => {
  await page.click('.wpick[data-w="sword"]'); // sound may only start after a click
  await page.waitForFunction(() => __game.audio.ready, null, { timeout: 20000 });

  const missing = await page.evaluate(names => names.filter(n => !__game.audio.SFX[n]), namesInCode());
  check('every sound the code asks for exists', !missing.length, missing.join());

  const voices = await page.evaluate(() => {
    const { VOICES, WEAPON_EDGE, ENEMIES, WEAPONS, audio } = __game;
    const bad = [];
    for (const type in ENEMIES)
      for (const what of ENEMIES[type].still ? ['hit', 'die'] : ['hit', 'tell', 'strike', 'die'])
        if (!audio.SFX[VOICES[type]?.[what]]) bad.push(`${type} ${what}`);
    for (const w in WEAPONS) if (!audio.SFX[WEAPON_EDGE[w]]) bad.push(w);
    return bad;
  });
  check('every enemy has a voice and every weapon its own blow', !voices.length, voices.join());

  const swings = await page.evaluate(() => {
    const g = __game;
    const { play } = g.audio;
    const out = {};
    for (const w in g.WEAPONS) {
      const heard = new Set();
      g.start(w);
      g.jumpWave(2);
      g.audio.play = name => heard.add(name);
      for (let i = 0; i < 80; i++) {
        g.clearPickups(); // or the bot changes its weapon
        g.sim(0.1, { fx: true });
      }
      out[w] = [...heard].filter(n => /^(swing|bow$|crossbow|cast|chakram)/.test(n)).join();
    }
    g.audio.play = play;
    return out;
  });
  const own = Object.values(swings);
  check('no two weapons sound the same', own.every(Boolean) && new Set(own).size === own.length, swings);

  const crowd = await page.evaluate(async () => {
    const { SFX, bounce } = __game.audio;
    const out = {};
    await bounce(0.5, q => {
      const count = name => q.effects.playing.filter(p => p.name === name).length;
      for (let i = 0; i < 12; i++) q.play('hitFlesh');
      out.ripple = count('hitFlesh');
      for (let round = 0; round < 3; round++)
        for (const n in SFX) if (SFX[n].group === 'foes' && !SFX[n].keep) q.play(n, { delay: 0.1 * round });
      out.foes = q.effects.playing.filter(p => p.group === 'foes' && p.until > 0.21 && p.from <= 0.21).length;
      out.hurt = q.play('hurt', { delay: 0.2 });
      out.roar = q.play('roarOgre', { delay: 0.2 });
    });
    return out;
  });
  check('a swing through a crowd is a short ripple', crowd.ripple === 3, crowd);
  check('enemies never take more voices than they have', crowd.foes > 8 && crowd.foes <= 16, crowd);
  check('your wounds and a roar are heard however busy it is', crowd.hurt && crowd.roar, crowd);

  const takes = await page.evaluate(async () => {
    const list = [];
    await __game.audio.bounce(0.2, q => {
      for (let i = 0; i < 60; i++) {
        const t = q.effects.take('stepGrass');
        q.effects.takeOf.stepGrass = t;
        list.push(t);
      }
    });
    return list;
  });
  check(
    'the same take is never heard twice in a row',
    new Set(takes).size === 8 && takes.every((t, i) => t !== takes[i - 1]),
    takes.join(''),
  );

  const spy = await page.evaluate(() => {
    const g = __game;
    const { play } = g.audio;
    const heard = [];
    g.audio.play = (name, o) => heard.push([name, o?.rate ?? 1]);
    const during = act => {
      heard.length = 0;
      act();
      return heard.map(h => h[0]);
    };
    g.start('sword');
    g.jumpWave(1);
    g.P.charge = g.P.circleT = 0;
    const out = { empty: during(g.useLantern) };
    out.full = {};
    for (const art of Object.keys(g.ARTS)) {
      g.P.art = art;
      g.P.charge = 1;
      out.full[art] = during(g.useLantern);
      g.sim(1.5, { fx: true, bot: false });
    }
    out.circle = during(g.castCircle);
    out.again = during(g.castCircle);
    g.S.stillT = 0;
    const pulls = [];
    for (let i = 0; i < 4; i++) {
      heard.length = 0;
      g.dropCells(g.P.x, g.P.z, 1);
      g.sim(0.6, { fx: true, bot: false });
      pulls.push(...heard.filter(h => h[0] === 'cell').map(h => h[1]));
    }
    out.climb = pulls;
    g.audio.play = play;
    return out;
  });
  check('an empty lantern and a resting circle say no', spy.empty.join() === 'deny' && spy.again.join() === 'deny', spy);
  const art = Object.entries(spy.full).map(([, list]) => list[0]);
  check('every art has its own sound', new Set(art).size === 4 && !art.includes('deny'), spy.full);
  check(
    'light gathered quickly climbs a scale',
    spy.climb.length > 2 && spy.climb.every((r, i) => !i || r > spy.climb[i - 1]),
    spy.climb,
  );

  const still = await page.evaluate(async () => {
    const g = __game;
    const { effects } = g.audio.mixer;
    const lids = () => ['hero', 'foes', 'world', 'screen'].map(n => Math.round(effects.groups[n].dry.frequency.value));
    // a filter only moves while something goes through it
    const wait = async ms => {
      for (let i = 0; i < ms / 100; i++) {
        g.audio.play('foeSwing');
        await new Promise(r => setTimeout(r, 100));
      }
    };
    g.start('sword');
    g.S.god = true;
    g.S.stillT = 3;
    await wait(1200);
    const slow = { lids: lids(), music: g.audio.mixer.lidF };
    g.S.stillT = 0.01;
    await wait(1800);
    return { slow, after: { lids: lids(), music: g.audio.mixer.lidF } };
  });
  const [me, foes, world] = still.slow.lids;
  check(
    'Stillness muffles enemies and the world, not you',
    me > 15000 && foes < 1500 && world < 1500 && still.slow.music < 1000,
    still,
  );
  check('and lets go again', still.after.lids.every(f => f > 12000) && still.after.music > 10000, still);

  const place = await page.evaluate(async () => {
    const m = __game.audio.mixer;
    const at = async mood => {
      __game.audio.mood(mood);
      await new Promise(r => setTimeout(r, 600));
      return { place: m.place, water: m.loops.water?.v ?? 0, abyss: m.loops.abyss?.v ?? 0 };
    };
    await new Promise(r => {
      const look = () => (__game.audio.pendingSounds ? setTimeout(look, 100) : r());
      look();
    });
    return { realm: await at('abyss'), village: await at('day') };
  });
  check('the demon realm echoes like a cave, without the fountain', place.realm.place === 'cave' && !place.realm.water && place.realm.abyss > 0.1, place); // prettier-ignore
  check('and the village like a village', place.village.place === 'village' && !place.village.abyss, place);

  // share of each sound that small speakers can play
  const thin = await page.evaluate(async () => {
    const { SFX, bounce } = __game.audio;
    const energy = (d, sr, hz) => {
      const k = Math.exp((-2 * Math.PI * hz) / sr);
      let [x1, y1, x2, y2, s] = [0, 0, 0, 0, 0];
      for (const x of d) {
        y1 = k * (y1 + x - x1);
        x1 = x;
        const z = k * (y2 + y1 - x2);
        x2 = y1;
        y2 = z;
        s += z * z;
      }
      return s;
    };
    const bad = [];
    for (const n of ['hitFlesh', 'slam', 'boom', 'bigBoom', 'bossStep', 'dieBrute', 'roarDragon', 'roarKing', 'curse', 'hurt']) {
      const d = (await bounce(SFX[n].secs, q => q.play(n))).getChannelData(0);
      const share = energy(d, 44100, 150) / energy(d, 44100, 20);
      if (share < 0.25) bad.push(`${n} ${share.toFixed(2)}`);
    }
    return bad;
  });
  check('heavy sounds can be heard on small speakers', !thin.length, thin.join());
});
