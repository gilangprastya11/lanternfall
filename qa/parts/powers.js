// Sprint, the Binding Circle and the four lantern arts.
const { run } = require('../check');

run(async ({ page, check, shots }) => {
  /* sprint */
  const walked = async held => {
    await page.evaluate(() => {
      holdField();
      Object.assign(__game.P, { x: 0, z: 12, dashes: 1, dashT: 0 });
      __game.P.atkT = 0;
    });
    await page.keyboard.down('d');
    await page.keyboard.down('Space');
    if (!held) await page.keyboard.up('Space');
    // by the clock of the game: a busy computer draws fewer pictures
    await page.evaluate(() => (window.pressed = __game.P.dashedAt));
    await page.waitForFunction(() => __game.S.time > pressed + 0.75);
    const out = await page.evaluate(() => ({ speed: Math.hypot(__game.P.vx, __game.P.vz), sprint: __game.P.sprint }));
    await page.keyboard.up('Space');
    await page.waitForTimeout(200);
    out.after = await page.evaluate(() => __game.P.sprint);
    await page.keyboard.up('d');
    return out;
  };
  const tap = await walked(false);
  const hold = await walked(true);
  check(
    'holding the dash key after a dash sprints, letting go stops it',
    !tap.sprint && hold.sprint && !hold.after && hold.speed > tap.speed * 1.3,
    { tap, hold },
  );
  const quiet = await page.evaluate(() => {
    const g = __game;
    holdField();
    const e = g.spawn('brute');
    e.x = g.P.x + 1.5;
    e.z = g.P.z;
    g.P.sprint = true;
    const swings = g.P.swings;
    g.P.atkT = 0;
    dispatchEvent(new KeyboardEvent('keydown', { code: 'Space' }));
    dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyD' }));
    g.sim(0.6, { bot: false });
    const during = g.P.swings - swings;
    dispatchEvent(new KeyboardEvent('keyup', { code: 'Space' }));
    dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyD' }));
    e.x = g.P.x + 1.5;
    e.z = g.P.z;
    g.sim(1, { bot: false });
    return { during, after: g.P.swings - swings };
  });
  check('a sprinting hero does not attack', quiet.during === 0 && quiet.after > 0, quiet);

  /* the circle */
  await page.evaluate(() => {
    const g = __game;
    holdField(6);
    g.P.atkT = 1e9;
    window.caught = [0, 1, 2].map(i => {
      const e = g.spawn('goblin');
      Object.assign(e, { x: g.P.x + 5 + i * 0.5, z: g.P.z + i * 0.7, hp: 1e6, maxHp: 1e6 });
      return e;
    });
  });
  await page.keyboard.press('c');
  const circle = await page.evaluate(() => {
    const g = __game;
    const zone = g.zones.find(z => z.kind === 'bind');
    if (!zone) return { zone: false };
    g.P.x -= 14; // they want to follow
    const at = { x: zone.x, z: zone.z, r: zone.r };
    g.sim(3, { bot: false });
    const inside = caught.every(e => Math.hypot(e.x - at.x, e.z - at.z) <= at.r + 0.2);
    const whole = caught.every(e => e.hp === e.maxHp);
    const rest = g.P.circleT;
    g.sim(1.2, { bot: false });
    const hit = caught.every(e => e.hp < e.maxHp);
    const before = g.zones.length;
    g.castCircle();
    return { zone: true, inside, whole, hit, rests: rest > 5 && g.zones.length === before };
  });
  check('C draws a circle that holds enemies and then bursts', Object.values(circle).every(Boolean), circle);
  const wider = await page.evaluate(() => {
    const g = __game;
    const size = () => {
      g.P.circleT = 0;
      g.castCircle();
      return g.zones.at(-1).r;
    };
    holdField();
    const before = size();
    g.give('circle', 3);
    return size() / before;
  });
  check('Deep Binding makes the circle wider', wider > 1.25, wider.toFixed(2));

  /* the arts of the lantern */
  const arts = await page.evaluate(() => {
    const g = __game;
    const out = {};
    for (const key of Object.keys(g.ARTS)) {
      holdField(6);
      g.P.atkT = 1e9;
      const e = g.spawn('brute');
      Object.assign(e, { x: g.P.x + 4, z: g.P.z, hp: 1e6, maxHp: 1e6 });
      g.learnArt(key);
      g.useLantern();
      const from = [e.x, e.z];
      g.S.god = false;
      const hp = g.P.hp;
      if (key === 'leap') g.hurt(20, 0, 0);
      const safe = g.P.hp === hp;
      g.S.god = true;
      g.sim(key === 'still' ? 0.8 : 5.5, { bot: false });
      out[key] = {
        spent: g.P.charge < 1,
        damage: e.maxHp - e.hp,
        went: +Math.hypot(e.x - from[0], e.z - from[1]).toFixed(2),
        safe,
        lift: g.P.lift,
        left: g.zones.length,
        err: g.S.errors,
      };
    }
    return out;
  });
  check(
    'the four lantern arts work',
    Object.values(arts).every(a => a.spent && a.safe && !a.lift && !a.left && !a.err) &&
      ['burst', 'beam', 'leap'].every(k => arts[k].damage > 150),
    arts,
  );
  const slow = await page.evaluate(() => {
    const g = __game;
    const seconds = art => {
      holdField(6);
      g.P.atkT = 1e9;
      const e = g.spawn('brute');
      Object.assign(e, { x: g.P.x + 1.8, z: g.P.z, hp: 1e6, maxHp: 1e6, spawnT: 0 });
      g.sim(0.05, { bot: false });
      g.attackNow(e, Object.keys(g.ATTACKS.brute.moves)[0]);
      if (art) {
        g.learnArt('still');
        g.useLantern();
      }
      let t = 0;
      while (e.atk?.phase === 'wind' && t < 6) {
        g.sim(0.05, { bot: false });
        t += 0.05;
      }
      return t;
    };
    return { normal: +seconds(false).toFixed(2), still: +seconds(true).toFixed(2) };
  });
  check('Stillness makes attacks take four times as long', slow.still > slow.normal * 3 && slow.still < slow.normal * 5, slow);

  /* the choice of an art, in the real screen */
  const choice = await page.evaluate(() => {
    const g = __game;
    holdField(3);
    g.showBoon();
    const kinds = g.S.boonChoices.map(c => c.kind + ':' + c.key);
    return {
      kinds,
      cards: document.querySelectorAll('#boonCards .card').length,
      title: document.getElementById('boonTitle').textContent,
    };
  });
  await page.screenshot({ path: `${shots}/arts.png` });
  await page.click('#boon1');
  const then = await page.evaluate(() => ({
    art: 'art:' + __game.P.art,
    phase: __game.S.phase,
    kinds: __game.S.boonChoices.map(c => c.kind),
    key: document.getElementById('artTxt').textContent,
  }));
  await page.click('#boon0');
  const next = await page.evaluate(() => ({ wave: __game.S.wave, saved: 'art:' + __game.S.checkpoint.art }));
  check(
    'after wave 3 the lantern offers three arts, and the usual boon follows',
    choice.kinds[0] === 'art:burst' &&
      choice.cards === 3 &&
      then.art === choice.kinds[1] &&
      !then.kinds.includes('art') &&
      next.wave === 4,
    { choice, then, next },
  );
  check('the art is remembered for a retry', next.saved === then.art, next);
});
