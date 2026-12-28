// Staying alive: the flask, winning health back, the last stand, the curse, the rush, and rewards for clean and quick waves.
require('../check').run(async ({ page, check, shots }) => {
  // a strong hero alone on the field, with no help from gear; act(g) runs inside the page
  const scene = act =>
    page.evaluate(code => {
      holdField(3);
      const g = __game;
      g.S.god = false;
      Object.assign(g.P, { hp: 100, maxHp: 100, inv: 0, sips: 2, stood: false, curse: 0, wound: 0, rushT: 0 });
      window.run = (s, o = {}) => g.sim(s, { bot: false, god: false, ...o });
      window.dummy = () => {
        const e = g.spawn('troll');
        Object.assign(e, { spd: 0, dmg: 0, hp: 1e7, maxHp: 1e7 });
        return e;
      };
      return new Function('g', 'P', `return (${code})(g, P)`)(g, g.P);
    }, act.toString());

  const flask = await scene((g, P) => {
    P.hp = 20;
    g.drink();
    run(0.4);
    const early = { hp: P.hp, sips: P.sips };
    run(1.6);
    return { early, hp: Math.round(P.hp), sips: P.sips };
  });
  check('a sip takes a moment and restores 60% health', flask.early.hp === 20 && flask.hp === 80 && flask.sips === 1, flask);

  const waste = await scene((g, P) => {
    g.drink();
    run(1);
    const full = P.sips;
    P.hp = 50;
    P.sips = 0;
    g.drink();
    run(1);
    return { full, hp: P.hp };
  });
  check('no sip is wasted at full health, and an empty flask gives nothing', waste.full === 2 && waste.hp === 50, waste);

  const saved = await scene((g, P) => {
    P.hp = 20;
    P.dashes = 1;
    g.drink();
    run(0.3);
    g.tryDash();
    run(1.5);
    return { hp: P.hp, sips: P.sips };
  });
  check('dashing away while drinking keeps the sip', saved.hp === 20 && saved.sips === 2, saved);

  const refill = await scene((g, P) => {
    P.sips = 0;
    g.dropSip();
    run(2);
    const picked = P.sips;
    P.sips = 0;
    g.S.wave = 4; // every second wave
    g.S.queue = [];
    run(1);
    return { picked, wave: P.sips, phase: g.S.phase };
  });
  check('a potion on the ground and every second wave refill a sip', refill.picked === 1 && refill.wave === 1, refill);

  const recovery = await scene((g, P) => {
    g.hurt(40, P.x + 1, P.z);
    const low = P.hp;
    const wound = P.wound;
    for (let i = 0; i < 4; i++) {
      const e = dummy();
      g.dmgEnemy(e, 500, 0, 1, 0, { weapon: true });
      run(0.21);
    }
    const back = P.hp;
    g.killAll();
    P.inv = 9;
    run(6);
    return { low, wound, back, left: P.wound };
  });
  check(
    'hitting back wins lost health back, for a short time',
    recovery.wound === 20 && recovery.back > recovery.low + 8 && recovery.left === 0,
    recovery,
  );

  const stand = await scene((g, P) => {
    g.hurt(9999, P.x + 1, P.z);
    const first = P.hp;
    P.hp = 100;
    P.inv = 0;
    g.hurt(9999, P.x + 1, P.z);
    return { first, second: P.hp, phase: g.S.phase };
  });
  const again = await scene((g, P) => {
    g.hurt(9999, P.x + 1, P.z);
    const used = P.stood;
    g.jumpWave(4);
    return { used, next: P.stood };
  });
  check('every wave has one last stand', again.used && !again.next, again);
  check(
    'one deadly hit leaves 1 health, the next one kills',
    stand.first === 1 && stand.second === 0 && stand.phase === 'over',
    stand,
  );

  const cursed = await scene((g, P) => {
    g.addChest(true);
    run(3);
    const kinds = g.pickups.map(p => p.kind);
    const rare = g.pickups.filter(p => p.item?.rarity >= 2).length;
    const started = P.curse;
    for (let i = 0; i < 4; i++) g.dmgEnemy(g.spawn('slime'), 1e9, 0, 1, 0);
    const after = P.curse;
    const relics = P.relics.length;
    P.inv = P.barrier = 0;
    P.shieldReady = false;
    P.relics = []; // it could be the Phoenix Feather
    g.hurt(1, P.x + 1, P.z);
    return { kinds, rare, relics, started, after, hp: P.hp, phase: g.S.phase };
  });
  check(
    'a cursed chest gives an epic or better item and a relic',
    cursed.rare >= 1 && (cursed.kinds.includes('relic') || cursed.relics > 0),
    cursed,
  );
  check(
    'kills wear the curse down, and any hit is deadly',
    cursed.started === 13 && cursed.after === 9 && cursed.phase === 'over',
    cursed,
  );

  const lifted = await scene((g, P) => {
    P.curse = 2;
    for (let i = 0; i < 2; i++) g.dmgEnemy(g.spawn('slime'), 1e9, 0, 1, 0);
    g.hurt(10, P.x + 1, P.z);
    return { curse: P.curse, hp: P.hp };
  });
  check('after the last kill the curse is gone', lifted.curse === 0 && lifted.hp === 90, lifted);

  const levels = await scene((g, P) => {
    const out = [];
    for (const level of [0, 3]) {
      Object.assign(P, { hp: 20, sips: 2, pour: 0, drinkT: 0 });
      g.S.level = level;
      g.drink();
      run(3);
      out.push(Math.round(P.hp - 20));
    }
    // enemies only now, so that nobody hits the hero while the healing is measured
    for (const level of [0, 3]) {
      g.S.level = level;
      out.push(g.spawn('goblin').haste);
    }
    g.S.level = 0;
    return out;
  });
  check('on Nightmare healing is worth half and enemies are faster', levels.join() === '60,30,1,1.25', levels);

  const drained = await scene((g, P) => {
    P.hp = 10;
    g.give('vamp', 5);
    run(3);
    for (let i = 0; i < 30; i++) g.dmgEnemy(g.spawn('slime'), 1e9, 0, 1, 0);
    return P.hp;
  });
  check('life-steal has a limit in a crowd', drained > 10 && drained <= 16, drained);

  const rush = await scene((g, P) => {
    for (let i = 0; i < 12; i++) g.dmgEnemy(g.spawn('slime'), 1e9, 0, 1, 0);
    const on = P.rushT;
    run(8);
    return { on, off: P.rushT };
  });
  check('a quick streak of kills makes the hero run faster for a while', rush.on > 5 && rush.off === 0, rush);

  // the same wave ended untouched and quickly, then slowly and hurt
  const end = (fightT, untouched) =>
    scene(`(g, P) => {
      g.clearPickups();
      P.cells = 0;
      g.S.fightT = ${fightT};
      g.S.untouched = ${untouched};
      g.S.queue = [];
      run(0.1);
      return g.pickups.map(p => p.kind).sort().join(' ');
    }`);
  const good = await end(1, true);
  const plain = await end(500, false);
  check('a swift and flawless wave pays extra', /cell/.test(good) && /power/.test(good) && !/cell|power/.test(plain), {
    good,
    plain,
  });

  // how it looks
  await page.evaluate(() => {
    const g = __game;
    holdField(6);
    g.S.god = false;
    Object.assign(g.P, { hp: 55, maxHp: 100, curse: 14, wound: 30, woundT: 60, cells: 23, sips: 1, inv: 60 });
    g.addChest(true);
    g.P.x -= 3;
    g.dropCells(8);
    g.dropSip();
    g.S.fightT = 0;
  });
  await page.waitForTimeout(500);
  await page.keyboard.press('r');
  await page.waitForTimeout(420);
  const drinks = await page.evaluate(() => __game.P.drinkT > 0);
  await page.screenshot({ path: `${shots}/survival.png` });
  check('R drinks', drinks);
});
