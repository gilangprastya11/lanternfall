// Heavy blows of all bosses, the demon realm, and the duel with the king who changes his weapon.
const { run } = require('../check');

run(async ({ page, check, shots }) => {
  const blows = await page.evaluate(() => {
    const g = __game;
    const out = {};
    for (const wave of [5, 10, 15, 20, 25]) {
      for (const share of [1, 0.4]) {
        g.start('sword');
        g.jumpWave(wave);
        g.S.queue = [];
        g.sim(9, { god: true, bot: false });
        g.enemies.filter(e => !e.boss).forEach(e => g.dmgEnemy(e, 1e9, 0, 0, 1));
        const b = g.S.boss;
        b.maxHp = b.hp = 1e7;
        b.heavyAt = 1e9;
        b.cd = 1e9;
        for (let i = 0; i < 900 && (b.state !== 'chase' || b.next || g.G.teles.length); i++)
          g.sim(1 / 60, { god: true, bot: false, fx: true });
        g.enemies.filter(e => !e.boss).forEach(e => g.dmgEnemy(e, 1e9, 0, 0, 1));
        g.sim(4, { god: true, bot: false, fx: true }); // what still flies or burns goes out
        // open ground, right in front of it, armour on
        const z = b.type === 'king' ? 0 : 9; // not into a brazier: that stops a charge
        Object.assign(b, { x: 0, z, face: 0, cd: 1e9 });
        Object.assign(g.P, { x: 0, z: z + b.r + 2.4, vx: 0, vz: 0, inv: 0, barrier: 0, wardN: 0, maxHp: 200, hp: 200 * share });
        g.G.hazards && (g.G.hazards.length = 0);
        const type = b.type;
        g.bossDo(g.BOSSES[type].heavy);
        const from = g.P.hp;
        let warned = 0;
        for (let i = 0; i < 420 && g.P.hp === from && g.S.phase !== 'over'; i++) {
          g.S.queue = [];
          g.sim(1 / 60, { god: false, bot: false, fx: true });
          warned = i / 60;
        }
        (out[type] ??= {})[share] = {
          lost: +(from - g.P.hp).toFixed(1),
          left: +g.P.hp.toFixed(1),
          warned: +warned.toFixed(2),
          dead: g.S.phase === 'over',
        };
      }
    }
    return { out, err: g.S.errors };
  });
  for (const type of ['ogre', 'golem', 'lich', 'dragon']) {
    const [full, weak] = [blows.out[type][1], blows.out[type][0.4]];
    // somebody with more than a quarter of their health keeps a last point, as with every single blow
    check(
      `${type}: the heavy blow takes 70% of full health, however much is left`,
      full.lost === 140 && (weak.dead || weak.left === 1) && full.warned > 1,
      blows.out[type],
    );
  }
  const doom = blows.out.king;
  check(
    'the king: his charge leaves 15%',
    doom[1].left === 30 && doom[0.4].left === 30 && doom[1].warned > 1 && !blows.err,
    doom,
  );

  const realm = await page.evaluate(() => {
    const g = __game;
    const out = [];
    for (let w = 21; w <= 25; w++) {
      g.start('sword');
      g.jumpWave(w);
      g.sim(12, { god: true, fx: true });
      out.push({ w, realm: g.realm.now, bosses: g.enemies.filter(e => e.boss).length, song: g.WAVES[w - 1].mood });
    }
    g.start('sword');
    return { out, back: g.realm.now, err: g.S.errors };
  });
  check(
    'waves 21 to 25 are in the demon realm, and a new run is back in the village',
    realm.out.every(o => o.realm === 'abyss') && realm.back === 'village' && !realm.err,
    realm,
  );

  const duel = await page.evaluate(() => {
    const g = __game;
    g.start('sword');
    g.jumpWave(25);
    g.S.god = true;
    let mixed = 0;
    let before = 0;
    let least = 1e9;
    for (let i = 0; i < 400; i++) {
      if (i > 12) g.killAll();
      g.sim(0.1, { god: true, bot: false });
      const boss = g.enemies.find(e => e.boss);
      const others = g.enemies.filter(e => !e.boss && !e.dying).length;
      if (!boss) before = Math.max(before, others);
      else {
        mixed = Math.max(mixed, others);
        least = Math.min(least, others);
        break;
      }
    }
    const b = g.S.boss;
    b.maxHp = b.hp = 1e7;
    const weapons = new Set();
    for (let i = 0; i < 900; i++) {
      g.P.hp = g.P.maxHp;
      if (i === 300) b.hp = 6e6;
      if (i === 600) b.hp = 3e6;
      g.sim(0.1, { god: true, bot: i % 20 < 4, fx: true });
      weapons.add(b.weapon);
      mixed = Math.max(mixed, g.enemies.filter(e => !e.boss && !e.dying).length);
    }
    return { before, mixed, type: b.type, weapons: [...weapons], song: g.audio.mixer?.cur?.name, err: g.S.errors };
  });
  check(
    'wave 25: a few enemies first, then the king alone',
    duel.before >= 3 && duel.before <= 14 && duel.mixed === 0 && duel.type === 'king',
    duel,
  );
  check('the king fights with three weapons', duel.weapons.filter(Boolean).length === 3 && !duel.err, duel.weapons);
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${shots}/king-duel.png` });
});
