// Every kind of enemy and every elite trait: appears, fights and dies.
const { run } = require('../check');

run(async ({ page, check }) => {
  const kinds = await page.evaluate(() => {
    const g = __game;
    const bad = [];
    for (const type of Object.keys(g.ENEMIES)) {
      if (g.ENEMIES[type].boss || g.ENEMIES[type].still) continue;
      holdField(9);
      const foes = [0, 1, 2].map(() => g.spawn(type));
      foes.forEach(e => (e.hp = e.maxHp = 1e6));
      g.P.maxHp = g.P.hp = 1e5;
      g.sim(14, { bot: false, god: false, fx: true });
      const hurt = g.P.hp < 1e5;
      foes.forEach(e => (e.hp = e.maxHp = 1)); // trolls heal a share of their full health
      g.sim(24, { god: true });
      if (!hurt || g.S.errors || foes.some(e => g.enemies.includes(e)))
        bad.push(`${type} hurt:${hurt} died:${foes.filter(e => !g.enemies.includes(e)).length}`);
    }
    return { bad, n: Object.values(g.ENEMIES).filter(d => !d.boss && !d.still).length };
  });
  check('all 17 kinds hurt the hero and can be killed', kinds.n === 17 && !kinds.bad.length, kinds);

  const special = await page.evaluate(() => {
    const g = __game;
    holdField();
    const m = g.spawn('mother');
    g.dmgEnemy(m, 1e6, 0, 1, 0, {});
    g.sim(0.4, { bot: false });
    const babies = g.enemies.filter(e => e.type === 'slime' && !e.dying).length;

    holdField();
    const k = g.spawn('knight');
    const hp = k.hp;
    g.dmgEnemy(k, 10, 0, -Math.sin(k.face), -Math.cos(k.face), {});
    const front = k.hp === hp;
    g.dmgEnemy(k, 10, 0, Math.sin(k.face), Math.cos(k.face), {});
    return { babies, front, back: k.hp < hp };
  });
  check('a slime mother splits into four', special.babies === 4, special);
  check('a knight blocks from the front, not from behind', special.front && special.back, special);

  const elites = await page.evaluate(() => {
    const g = __game;
    holdField(12, 'spear');
    const seen = Object.keys(g.TRAITS).map(t => g.spawn('goblin', true, t).trait);
    g.sim(20, { god: true, fx: true });
    return { seen, err: g.S.errors };
  });
  check('all five elite traits fight without errors', elites.seen.length === 5 && !elites.err, elites);

  const healing = await page.evaluate(() => {
    const g = __game;
    holdField(9);
    const hurtOne = type => {
      const e = g.spawn(type);
      Object.assign(e, { x: g.P.x + 30, z: g.P.z, maxHp: 1e6, hp: 1e5, spd: 0 });
      return e;
    };
    const share = fightT => {
      g.S.fightT = fightT;
      const crowd = ['shaman', 'shaman', 'shaman', 'brute'].map(hurtOne);
      g.sim(5, { bot: false });
      const [a, , , brute] = crowd.map(e => (e.hp - 1e5) / 1e6);
      crowd.forEach(e => (e.hp = 0.001));
      g.killAll();
      return { shaman: a, brute };
    };
    return { early: share(0), late: share(100) };
  });
  const near = (v, want) => Math.abs(v - want) < 0.02;
  check(
    'three shamans heal no more than one, and not themselves',
    near(healing.early.brute, 0.2) && near(healing.early.shaman, 0),
    healing,
  );
  check('long fights end: healing stops', near(healing.late.brute, 0), healing.late);
});
