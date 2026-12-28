// The Ember Dragon: arriving, walking, flying, burning, resting, and falling.
const { run } = require('../check');

run(async ({ page, check, shots }) => {
  const arrive = await page.evaluate(() => {
    const g = __game;
    g.start('sword');
    g.jumpWave(20);
    g.S.god = true;
    const only = () => {
      g.S.queue = ['imp'];
      g.S.spawnT = 1e9;
    };
    /** Plays until test(dragon) is true. */
    window.until = (test, { seconds = 60, ...opts } = {}) => {
      for (let i = 0; i < seconds * 60; i++) {
        only();
        g.sim(1 / 60, { bot: false, god: true, ...opts });
        if (g.S.boss && test(g.S.boss)) return g.S.boss;
      }
      return null;
    };
    /** Makes the dragon do one thing, with the hero at this distance in front of it. */
    window.order = (name, dist) => {
      const e = until(e => e.state === 'chase');
      Object.assign(e, { x: 0, z: 34, face: 0, cd: 99, spd: 0 });
      Object.assign(g.P, { x: e.x, z: e.z + dist, inv: 0, vx: 0, vz: 0, relics: [], shieldReady: false, barrier: 0 });
      g.P.maxHp = g.P.hp = 1e6;
      g.bossDo(name);
      return e;
    };
    const e = until(e => e.act?.name === 'land');
    const before = e.hp;
    g.dmgEnemy(e, 1000, 0, 0, 1);
    const far = g.nearest(e.x, e.z, 3) !== e;
    const high = e.alt;
    const down = until(e => !e.aloft, { seconds: 4 });
    g.dmgEnemy(e, 1000, 0, 0, 1);
    return { high, safe: before === e.maxHp && far, down: !!down && e.alt === 0, hurt: e.hp < before };
  });
  check(
    'the dragon flies in, and can only be hit once it has landed',
    arrive.high > 5 && arrive.safe && arrive.down && arrive.hurt,
    arrive,
  );

  const walk = await page.evaluate(() => {
    const g = __game;
    const e = until(e => e.state === 'chase');
    Object.assign(e, { x: 0, z: 30, face: 0, spd: 2.7, cd: 1e9 });
    Object.assign(g.P, { x: 0, z: 52 });
    until(() => true, { fx: true });
    const V = e.parts.rig.position.constructor;
    let slip = 0;
    let gap = 0;
    let worst = '';
    let least = 4;
    let steps = 0;
    const last = {};
    for (let i = 0; i < 240; i++) {
      e.cd = 99;
      until(() => true, { fx: true });
      e.g.updateMatrixWorld(true);
      const down = e.parts.legs.feet.filter(f => !f.moving);
      least = Math.min(least, down.length);
      for (const f of e.parts.legs.feet) {
        const at = e.parts.bones[f.l.name + 'foot'].getWorldPosition(new V());
        const was = last[f.l.name];
        if (was && !f.moving && !was.moving) slip = Math.max(slip, Math.hypot(at.x - was.x, at.z - was.z));
        if (was?.moving && !f.moving) steps++;
        last[f.l.name] = { x: at.x, z: at.z, moving: f.moving };
        // the leg reaches its foot: the end of the lower leg is the ankle
        const lower = e.parts.bones[f.l.name + 'lower'];
        const end = new V(0, -f.l.lower, 0).applyMatrix4(lower.matrixWorld);
        const ankle = f.l.ankle.clone().applyMatrix4(e.parts.bones[f.l.name + 'foot'].matrixWorld);
        const miss = end.distanceTo(ankle);
        if (miss > gap) [gap, worst] = [miss, `${f.l.name} in frame ${i}, ${e.act?.name}`];
      }
    }
    return { slip, gap, worst, least, steps, went: e.z - 30 };
  });
  check('feet on the ground do not slide while it walks', walk.slip < 0.01 && walk.steps >= 8 && walk.went > 6, walk);
  check('at least two feet always stand, and every leg reaches its foot', walk.least >= 2 && walk.gap < 0.12, walk);

  const acts = await page.evaluate(() => {
    const g = __game;
    const out = {};
    for (const [name, dist] of [
      ['breath', 8],
      ['stomp', 5],
      ['whip', 6.5],
      ['gust', 8],
    ]) {
      const e = order(name, dist);
      let hits = 0;
      let bad = 0;
      for (let i = 0; i < 240 && (e.act || i < 5); i++) {
        const hp = g.P.hp;
        Object.assign(g.P, { x: e.x, z: e.z + dist });
        until(() => true, { god: false, fx: true });
        if (g.P.hp < hp) hits++;
        if (!Number.isFinite(e.parts.bones.head.quaternion.x + e.parts.pose.wings[5] + e.parts.bones.wing1_4.position.x)) bad++;
      }
      out[name] = { hits, bad };
    }
    return out;
  });
  check(
    'fire, stomp, tail and wing beats all hurt a hero who stands still',
    Object.values(acts).every(a => a.hits && !a.bad),
    acts,
  );

  const flight = await page.evaluate(() => {
    const g = __game;
    const e = order('flight', 9);
    const names = new Set();
    let hits = 0;
    let away = 0;
    until(
      e => {
        names.add(e.act?.name);
        if (e.aloft) away += 1 / 60;
        if (g.P.hp < 1e6) hits++;
        g.P.hp = 1e6;
        return e.act?.name === 'tired';
      },
      { god: false, seconds: 14 },
    );
    const hp = e.hp;
    g.P.crit = 0;
    g.dmgEnemy(e, 1000, 0, 0, 1, { crit: 0 });
    const tired = hp - e.hp;
    until(e => !e.act, { seconds: 4 });
    const hp2 = e.hp;
    g.dmgEnemy(e, 1000, 0, 0, 1, { crit: 0 });
    return { names: [...names], hits, away, more: tired / (hp2 - e.hp), alt: e.alt };
  });
  check(
    'it takes off, burns lanes and lands',
    ['rise', 'pass', 'land', 'tired'].every(n => flight.names.includes(n)) && flight.hits >= 2 && flight.away < 9,
    flight,
  );
  check('while it catches its breath it takes more damage', flight.more > 1.2 && flight.alt === 0, flight.more);

  await page.evaluate(() => {
    const g = __game;
    order('breath', 8);
    until(e => e.act.t > 1.9, { fx: true });
    g.S.paused = true;
  });
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${shots}/dragon-breath.png` });

  const end = await page.evaluate(async () => {
    const g = __game;
    g.S.paused = false;
    const textures = g.info().textures;
    const e = until(e => !e.aloft);
    g.S.god = true;
    g.dmgEnemy(e, 1e9, 0, 0, 1);
    const dying = e.dying > 1.5;
    for (let i = 0; i < 200; i++) g.sim(1 / 60, { bot: false, fx: true });
    await new Promise(done => setTimeout(done, 200));
    return { dying, gone: !g.enemies.includes(e), left: g.info().textures - textures, errors: g.S.errors };
  });
  check('it falls, burns away and leaves nothing behind', end.dying && end.gone && end.left <= 0 && !end.errors, end);

  const crowd = await page.evaluate(() => {
    const g = __game;
    g.start('sword');
    g.jumpWave(20);
    let most = 0;
    for (let i = 0; i < 60 * 40; i++) {
      g.sim(1 / 60, { bot: false, god: true });
      most = Math.max(most, g.enemies.filter(e => !e.dying).length);
    }
    return most;
  });
  check('the crowd around the dragon stays small enough to reach it', crowd > 25 && crowd <= 55, crowd);
});
