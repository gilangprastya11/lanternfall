// Spells, pets, relics, power-ups and Lantern Burst: each one does its job.
const { run } = require('../check');

run(async ({ page, check, shots }) => {
  const magic = await page.evaluate(() => {
    const g = __game;
    const out = {};
    for (const [key, s] of Object.entries(g.SKILLS)) {
      if (s.kind === 'body') continue;
      holdField(6);
      g.P.weapon.type = 'daggers'; // out of reach, so only the spell can do damage
      const foes = [0, 1, 2, 3, 4, 5].map(() => g.spawn('goblin'));
      foes.forEach((e, i) => {
        e.x = g.P.x + Math.sin(i) * 2.4;
        e.z = g.P.z + Math.cos(i) * 2.4;
        e.hp = e.maxHp = 1e6;
        e.spd = 0;
      });
      g.give(key, 3);
      g.S.god = true;
      g.P.atkT = 1e9;
      g.P.maxHp = 500;
      g.P.hp = 100;
      const before = g.S.dmgDealt;
      g.sim(12, { bot: false, fx: true });
      out[key] = key === 'wisp' ? g.P.hp - 100 : Math.round(g.S.dmgDealt - before);
    }
    return { out, err: g.S.errors };
  });
  const lazy = Object.entries(magic.out).filter(([, v]) => !(v > 0));
  check('every spell and pet works on its own', !lazy.length && !magic.err && Object.keys(magic.out).length === 13, magic.out);

  const power = await page.evaluate(() => {
    const g = __game;
    holdField(6);
    const take = key => {
      g.dropPower(key);
      g.sim(1.2, { bot: false });
    };
    g.P.atkT = 1e9; // no sword blows pushing it around
    const e = g.spawn('brute');
    e.hp = e.maxHp = 1e6;
    take('fury');
    const fury = g.P.furyT > 5;
    take('barrier');
    const barrier = g.P.barrier === 60;
    const far = g.dropSkill('might');
    far.x += 12;
    take('lure');
    g.sim(2, { bot: false });
    const lure = !g.pickups.includes(far);
    const hp = e.hp;
    take('keg');
    const keg = e.hp < hp - 100;
    g.sim(1, { bot: false });
    take('freeze');
    const at = [e.x, e.z];
    g.sim(1, { bot: false });
    return { fury, barrier, lure, keg, freeze: Math.hypot(e.x - at[0], e.z - at[1]) < 0.3 };
  });
  check('all five power-ups work', Object.values(power).every(Boolean), power);

  const relics = await page.evaluate(() => {
    const g = __game;
    g.start('sword');
    g.sim(2.2, { bot: false });
    Object.keys(g.RELICS).forEach(k => k !== 'glass' && g.giveRelic(k));
    const n = g.P.relics.length;
    g.S.god = false;
    g.P.inv = 0;
    g.P.barrier = 0;
    g.P.stood = true; // no last stand
    g.hurt(1e5, 0, 0);
    const saved = g.S.phase !== 'over' && g.P.hp > 0;
    g.P.inv = 0;
    g.hurt(1e5, 0, 0);
    return { n, saved, once: g.S.phase === 'over' };
  });
  check('the Phoenix Feather saves the hero exactly once', relics.n === 9 && relics.saved && relics.once, relics);

  const burst = await page.evaluate(() => {
    const g = __game;
    holdField();
    const foes = (window.brutes = [0, 1, 2].map(() => g.spawn('brute')));
    g.useLantern();
    const early = foes.every(e => e.hp === e.maxHp);
    g.P.charge = 1;
    return early;
  });
  await page.keyboard.press('q');
  await page.waitForTimeout(150);
  await page.screenshot({ path: `${shots}/burst.png` });
  const after = await page.evaluate(() => ({
    charge: __game.P.charge,
    hurt: brutes.filter(e => e.hp < e.maxHp).length,
  }));
  check('Q lets out a Lantern Burst, only when charged', burst && after.charge < 0.5 && after.hurt >= 3, after);
});
