// The field grows every wave, brings more enemies, and nobody can leave it or get stuck in it.
const { run } = require('../check');

run(async ({ page, check, shots }) => {
  const waves = await page.evaluate(() => {
    const g = __game;
    g.start('sword');
    const out = [];
    for (let w = 1; w <= 25; w++) {
      g.jumpWave(w);
      out.push([g.arena.r, g.S.waveTotal, g.chests.length]);
    }
    return out;
  });
  const grows = i => waves.every((w, k) => !k || k === 20 || w[i] > waves[k - 1][i]);
  check(
    'there are 25 waves and the map grows in each, in the village and again behind the portal',
    waves.length === 25 && grows(0),
    waves.map(w => w[0].toFixed(0)).join(' '),
  );
  const bossWave = k => (k + 1) % 5 === 0;
  const plain = waves.filter((_, k) => !bossWave(k)).map(w => w[1]);
  check(
    'ordinary waves bring more and more enemies',
    plain.every((n, k) => !k || k === 16 || n >= plain[k - 1]),
    plain.join(' '),
  );
  check('bigger maps hold more treasure chests', waves[1][2] === 1 && waves[19][2] === 3);

  const edge = await page.evaluate(() => {
    const g = __game;
    g.S.god = true;
    const far = [];
    for (const w of [1, 10, 19]) {
      holdField(w);
      for (let a = 0; a < 6.28; a += 0.4) {
        g.P.x = Math.sin(a) * 200;
        g.P.z = Math.cos(a) * 200;
        g.sim(0.1, { bot: false });
        const out = Math.hypot(g.P.x, g.P.z) - g.arena.r;
        if (out > 0.1) far.push([w, +a.toFixed(1), +out.toFixed(1)]);
      }
    }
    return far;
  });
  check('the hero cannot cross the edge', !edge.length, edge.slice(0, 4));

  // enemies must find their way from everywhere on the full map
  const paths = await page.evaluate(() => {
    const g = __game;
    holdField(19);
    const lost = [];
    for (let a = 0; a < 6.28; a += 0.5) {
      g.killAll();
      g.sim(0.8, { bot: false });
      g.P.x = Math.sin(a) * 58;
      g.P.z = Math.cos(a) * 58;
      g.sim(0.1, { bot: false });
      const e = g.spawn('goblin');
      e.x = g.P.x * 0.62;
      e.z = g.P.z * 0.62;
      e.hp = e.maxHp = 1e6;
      g.P.atkT = 1e9;
      g.sim(11, { bot: false, god: true });
      let d = 1e9; // it circles while it waits for its turn, so: how close it comes within three seconds
      for (let i = 0; i < 12; i++) {
        g.sim(0.25, { bot: false, god: true });
        d = Math.min(d, Math.hypot(e.x - g.P.x, e.z - g.P.z));
      }
      if (d > 3) lost.push([+a.toFixed(1), +d.toFixed(1)]);
    }
    return lost;
  });
  check('enemies find a way to the hero from all sides', !paths.length, paths);

  const chest = await page.evaluate(() => {
    const g = __game;
    holdField(12);
    const c = g.chests[0];
    g.P.x = c.x + 1.4;
    g.P.z = c.z;
    g.sim(1, { bot: false, god: true });
    return g.pickups.map(p => p.kind);
  });
  check(
    'standing by a chest opens it',
    chest.some(k => k === 'weapon' || k === 'armor'),
    chest,
  );

  await page.evaluate(() => {
    const g = __game;
    g.S.god = true;
    g.jumpWave(13);
    g.P.x = 0;
    g.P.z = g.arena.r - 4;
  });
  await page.waitForTimeout(4500);
  await page.screenshot({ path: `${shots}/storm-edge.png` });
});
