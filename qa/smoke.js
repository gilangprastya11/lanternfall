// The fastest check: does the game start, and does a fight run without errors? Run it after every build.
const { serve } = require('./server');
const { launch } = require('./browser');

const START_LIMIT = 8000;

(async () => {
  const server = await serve();
  const browser = await launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.stack || e.message));
  page.on('console', m => m.type() === 'error' && !/ERR_|net::/.test(m.text()) && errors.push(m.text()));
  await page.goto(server.url);
  const started = await page
    .waitForFunction(() => window.__game && !document.getElementById('loading'), null, { timeout: START_LIMIT })
    .then(
      () => true,
      () => false,
    );
  if (started) {
    const fight = await page.evaluate(() => {
      __game.start('sword');
      const r = __game.sim(20, { fx: true });
      return { ...r, kills: __game.S.kills, errors: __game.S.errors };
    });
    console.log('fight', JSON.stringify(fight));
  }
  console.log(started && !errors.length ? 'SMOKE OK' : 'SMOKE FAILED');
  errors.slice(0, 5).forEach(e => console.log(e.slice(0, 900)));
  await browser.close();
  server.close();
  process.exit(started && !errors.length ? 0 : 1);
})();
