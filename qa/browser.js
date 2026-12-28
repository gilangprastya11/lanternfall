// Opens the game in a headless browser. Windows PCs draw with the graphics card; elsewhere drawing is done in software.
const { chromium } = require('playwright');

const SOFTWARE = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const CARD = ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'];

exports.launch = () => chromium.launch({ args: process.platform === 'win32' ? CARD : SOFTWARE });

/** Presses a button that starts a new game, and skips the intro. */
exports.play = async (page, button = '#startBtn') => {
  await page.click(button);
  await page.click('#skipBtn');
  await page.waitForFunction(() => __game.S.phase !== 'story');
};

/** A page with the game loaded. `errors` collects everything the page complains about. */
exports.openGame = async (browser, url, { quality = 'low', width = 1280, height = 720 } = {}) => {
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => {
    if (m.type() === 'error' && !/fonts\.g|ERR_|net::/.test(m.text())) errors.push('console: ' + m.text());
  });
  await page.addInitScript(q => localStorage.setItem('lanternfall.gfx', q), quality);
  await page.goto(url);
  await page.waitForFunction(() => window.__game && !document.getElementById('loading'), null, { timeout: 30000 });
  return { page, errors };
};
