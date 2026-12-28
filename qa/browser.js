// Opens the game in a headless browser. Windows PCs draw with the graphics card; elsewhere drawing is done in software.
const { chromium } = require('playwright');

const SOFTWARE = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const CARD = ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'];

exports.launch = () => chromium.launch({ args: process.platform === 'win32' ? CARD : SOFTWARE });

/** The game behaves as if the intro has been seen, so Play starts the fight. */
const seen = (exports.seen = page =>
  page.addInitScript(() => {
    try {
      localStorage.setItem('lanternfall.story', '1');
    } catch (e) {
      /* an empty page has no storage */
    }
  }));

/** A page with the game loaded. `errors` collects everything the page complains about. story: the intro is still to come. */
exports.openGame = async (browser, url, { quality = 'low', width = 1280, height = 720, story = false } = {}) => {
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => {
    if (m.type() === 'error' && !/fonts\.g|ERR_|net::/.test(m.text())) errors.push('console: ' + m.text());
  });
  await page.addInitScript(q => localStorage.setItem('lanternfall.gfx', q), quality);
  if (!story) await seen(page);
  await page.goto(url);
  await page.waitForFunction(() => window.__game && !document.getElementById('loading'), null, { timeout: 30000 });
  return { page, errors };
};
