// Shared by the small test files in qa/parts. Each one opens its own game, so they can all run at the same time.
const os = require('os');
const path = require('path');
const { serve } = require('./server');
const { launch, openGame } = require('./browser');

/** tests({ page, check, shots, browser, url }): `check(name, ok, info)` prints one PASS or FAIL line. */
exports.run = async (tests, options) => {
  const shots = process.argv[2] || path.join(os.tmpdir(), 'lanternfall-qa');
  require('fs').mkdirSync(shots, { recursive: true });
  const server = await serve();
  const browser = await launch();
  const { page, errors } = await openGame(browser, server.url, options);
  // an empty field in the given wave that does not end: one enemy is always still to come
  await page.evaluate(() => {
    window.holdField = (wave = 1, weapon = 'sword') => {
      const g = __game;
      g.start(weapon);
      if (wave > 1) g.jumpWave(wave);
      g.sim(2.2, { bot: false });
      g.clearPickups();
      g.killAll();
      g.S.queue = ['slime'];
      g.S.spawnT = 1e9;
      g.S.bossSpawned = true;
      g.sim(1, { bot: false });
      g.clearPickups();
      g.S.god = true;
    };
  });
  let failed = 0;
  const check = (name, ok, info = '') => {
    if (!ok) failed++;
    console.log(
      `${ok ? 'PASS' : 'FAIL'}  ${name}${info === '' ? '' : `  — ${typeof info === 'string' ? info : JSON.stringify(info)}`}`,
    );
  };
  await tests({ page, check, shots, browser, url: server.url });
  const trapped = await page.evaluate(() => __game.S.errors);
  check('no errors in the page', !errors.length && !trapped, errors.slice(0, 2).join(' | '));
  await browser.close();
  server.close();
  process.exit(failed ? 1 : 0);
};
