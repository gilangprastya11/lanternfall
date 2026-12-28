// The five bosses: their own music, the angry second half, and what they leave behind.
const { run } = require('../check');

const BOSSES = [
  [5, 'ogre'],
  [10, 'golem'],
  [15, 'lich'],
  [20, 'dragon'],
  [25, 'king'],
];

run(async ({ page, check, shots }) => {
  await page.mouse.click(640, 700); // sound needs a first click
  await page.waitForTimeout(400);
  for (const [wave, name] of BOSSES) {
    const calm = await page.evaluate(wave => {
      const g = __game;
      g.start('sword');
      g.jumpWave(wave);
      g.S.queue = [];
      g.sim(9, { god: true, bot: false });
      g.S.god = true;
      return { type: g.S.boss?.type, song: g.audio.mixer.cur?.name };
    }, wave);
    check(`wave ${wave} brings the ${name} and its own song`, calm.type === name && calm.song === name, calm);

    const angry = await page.evaluate(() => {
      const g = __game;
      const b = g.S.boss;
      b.maxHp = 1e7;
      b.hp = 3e6;
      const seen = new Set();
      let hurt = 0;
      for (let i = 0; i < 240; i++) {
        const hp = (g.P.maxHp = g.P.hp = 1e6); // every time, because new gear works it out again
        b.wards?.forEach(w => (w.hp = Math.min(w.hp, 1))); // the bot breaks them with one hit
        if (i > 20) b.wards?.forEach(w => !w.dying && g.dmgEnemy(w, 99, 0, 0, 1));
        g.sim(0.25, { god: false, bot: i % 8 < 3, fx: !b.enraged || i % 4 === 0 }); // the music only changes with the sound on
        if (g.P.hp < hp) hurt++;
        if (g.S.boss?.last) seen.add(g.S.boss.last);
      }
      const cur = g.audio.mixer.cur;
      return {
        enraged: g.S.boss?.enraged,
        hurt,
        attacks: [...seen],
        rage: cur.bars === cur.s.rage,
        song: cur.name,
        err: g.S.errors,
      };
    });
    check(
      `${name} gets angry, and the heavier half of the song starts`,
      angry.enraged && angry.rage && angry.song === name,
      angry,
    );
    check(
      `${name} uses at least five attacks and they hurt`,
      angry.attacks.length >= 5 && angry.hurt > 2 && !angry.err,
      angry.attacks,
    );
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${shots}/boss-${name}.png` });

    const loot = await page.evaluate(() => {
      const g = __game;
      g.S.god = true;
      g.clearPickups();
      const b = g.S.boss;
      // it may be flying or protected at this moment
      for (let i = 0; i < 80 && !b.dying; i++) {
        b.wards?.forEach(w => !w.dying && g.dmgEnemy(w, 1e9, 0, 0, 1));
        g.dmgEnemy(b, 1e9, 0, 1, 0, {});
        if (!b.dying) g.sim(0.25, { god: true, bot: false });
      }
      const kinds = g.pickups.map(p => p.kind);
      return { gear: kinds.filter(k => k === 'weapon' || k === 'armor').length, relic: kinds.includes('relic') };
    });
    check(`${name} leaves two pieces of gear and a relic`, loot.gear === 2 && loot.relic, loot);
  }
  const end = await page.evaluate(() => {
    __game.killAll();
    __game.sim(14, { god: true, bot: false });
    return __game.S.phase;
  });
  check('beating wave 25 wins the game', end === 'won', end);
});
