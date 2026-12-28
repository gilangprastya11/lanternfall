// Duo boons: when they are offered, and what each one adds.
const { run } = require('../check');

run(async ({ page, check, shots }) => {
  /* duos */
  const duos = await page.evaluate(() => {
    const g = __game;
    const out = {};
    for (const [key, d] of Object.entries(g.DUOS)) {
      holdField(6);
      const [a, b] = d.needs[0] === 'pet' ? ['fox', 'owl'] : d.needs;
      g.give(a, 2);
      g.give(b, 1);
      const early = g.openDuos().includes(key);
      g.give(b, 1);
      const open = g.openDuos().includes(key);
      let shown = 0;
      for (let i = 0; i < 40; i++) shown += g.boonOptions().some(c => c.kind === 'duo' && c.key === key);
      // what it adds: the same fight with and without it
      const fight = () => {
        g.sim(0.1, { bot: false });
        g.enemies.forEach(e => (e.hp = 0));
        g.enemies.length = 0;
        [0, 1, 2, 3, 4, 5].forEach(i => {
          const e = g.spawn('goblin');
          Object.assign(e, {
            x: g.P.x + Math.sin(i) * 2.5,
            z: g.P.z + Math.cos(i) * 2.5,
            hp: 1e6,
            maxHp: 1e6,
            spd: 0,
            atkCd: 1e9,
          });
        });
        g.ST.crit = -1; // luck would hide the difference
        g.P.atkT = 1e9;
        const from = g.S.dmgDealt;
        if (key === 'bulwark') {
          g.S.god = false;
          g.P.inv = 0;
          g.P.shieldReady = true;
          g.hurt(10, 0, 0);
          g.S.god = true;
        }
        g.sim(90, { bot: false });
        return g.S.dmgDealt - from;
      };
      const before = fight();
      g.giveDuo(key);
      out[key] = { early, open, shown, gain: +(fight() / Math.max(1, before)).toFixed(2), once: !g.openDuos().includes(key) };
    }
    return { out, err: g.S.errors };
  });
  check(
    'every duo opens at level 2 of both skills, is offered, and can be taken once',
    Object.values(duos.out).every(d => !d.early && d.open && d.shown > 10 && d.once) && !duos.err,
    duos,
  );
  check(
    'every duo with an effect of its own adds damage',
    Object.entries(duos.out).every(([k, d]) => k === 'flow' || d.gain > 1.08),
    Object.fromEntries(Object.entries(duos.out).map(([k, d]) => [k, d.gain])),
  );
  // Perfect Flow has no attack of its own: it is measured with the sword
  const flow = await page.evaluate(() => {
    const g = __game;
    holdField();
    const swing = () => {
      const e = g.spawn('goblin');
      Object.assign(e, { x: g.P.x + 1.4, z: g.P.z, hp: 1e7, maxHp: 1e7, spd: 0 });
      g.ST.crit = -1;
      const from = g.S.dmgDealt;
      const swings = g.P.swings;
      const at = { x: e.x, z: e.z, spawnT: 0 };
      for (let i = 0; i < 200; i++) {
        g.sim(0.1, { bot: false });
        Object.assign(e, at, { kx: 0, kz: 0 }); // blows push it out of reach
      }
      e.hp = 0;
      g.enemies.length = 0;
      return (g.S.dmgDealt - from) / (g.P.swings - swings); // per blow
    };
    const plain = swing();
    g.giveDuo('flow');
    g.P.flowT = 60;
    const full = swing();
    g.S.god = false;
    g.P.inv = 0;
    g.hurt(1, 0, 0);
    const reset = g.P.flowT;
    return { gain: +(full / plain).toFixed(2), reset };
  });
  check('Perfect Flow adds 30% until you are hit', flow.gain > 1.2 && flow.gain < 1.42 && flow.reset === 0, flow);
  await page.evaluate(() => {
    const g = __game;
    holdField(8);
    ['orbs', 'frost', 'swift', 'might', 'meteor', 'gravity'].forEach(k => g.give(k, 2));
    g.giveDuo('flow');
    g.showBoon();
    g.S.wave = 8;
  });
  await page.screenshot({ path: `${shots}/duo.png` });
  const saved = await page.evaluate(() => {
    const g = __game;
    g.S.boonChoices = [{ kind: 'duo', key: 'steam' }];
    g.chooseBoon(0);
    const cp = g.S.checkpoint;
    g.start('sword', cp);
    return { duos: g.P.duos, chips: document.querySelectorAll('.chip.duo').length };
  });
  check('duos are shown and remembered for a retry', saved.duos.join() === 'flow,steam' && saved.chips === 2, saved);
});
