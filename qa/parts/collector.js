// Cells, the Collector's upgrades and the harder levels: everything that stays between runs.
require('../check').run(async ({ page, check, shots, browser, url }) => {
  const bank = () => page.evaluate(() => JSON.parse(JSON.stringify(__game.BANK)));
  const reload = async () => {
    await page.reload();
    await page.waitForFunction(() => window.__game && !document.getElementById('loading'));
  };
  check('the level button is hidden before the first win', await page.isHidden('#levelBtn'));

  // carried cells are only safe when the wave is over
  await page.evaluate(() => {
    const g = __game;
    g.start('sword');
    g.jumpWave(3);
    g.sim(2.2, { bot: false });
    g.P.cells = 12;
    g.dropCells(5);
    g.S.queue = [];
    g.killAll();
    g.pending.length = 0;
    g.clearPickups();
    g.P.cells = 12;
    g.sim(4, { bot: false, autoBoon: false });
  });
  const kept = await bank();
  check('a cleared wave makes the cells safe', kept.cells >= 12, kept);
  await page.evaluate(() => {
    const g = __game;
    g.start('sword');
    g.sim(3, { bot: false });
    Object.assign(g.P, { cells: 9, hp: 1, inv: 0 });
    g.S.god = false;
    g.hurt(50, 1, 1);
  });
  await page.waitForTimeout(1500);
  check(
    'falling loses the cells you carry',
    (await bank()).cells === kept.cells && /lost 9 cells/.test(await page.textContent('#overSub')),
  );

  await page.evaluate(() => (__game.BANK.cells = 200));
  await page.click('#over .collectorBtn');
  await page.screenshot({ path: `${shots}/collector.png` });
  await page.click('[data-up="flask"]');
  await page.click('[data-up="vigor"]');
  await page.click('[data-up="forge"]');
  const paid = await bank();
  check('upgrades cost cells', paid.cells === 85 && paid.bought.flask === 1, paid);
  await page.evaluate(() => (__game.BANK.cells = 5));
  await page.click('[data-up="brew"]');
  check('what you cannot pay for stays shut', !(await bank()).bought.brew);
  await page.keyboard.press('Escape');
  check('Back leads to where you came from', (await page.isVisible('#over')) && (await page.isHidden('#collector')));

  await reload();
  const next = await page.evaluate(() => {
    __game.start('bow');
    return { sips: __game.P.sips, hp: __game.P.hp, lvl: __game.P.weapon.lvl };
  });
  check('upgrades last and count in the next run', next.sips === 3 && next.hp === 110 && next.lvl === 2, next);

  // winning opens a harder level
  await page.evaluate(() => {
    const g = __game;
    g.jumpWave(25);
    g.S.queue = [];
    for (let i = 0; i < 40 && g.S.phase !== 'won'; i++) {
      g.sim(1, { bot: false });
      g.killAll();
    }
  });
  await page.waitForTimeout(2300);
  const text = await page.textContent('#overSub');
  check('saving the village opens a harder level', /harder level: Hard/.test(text), text);
  await page.click('#titleBtn');
  check('the level can be chosen on the title', /Hard/.test(await page.textContent('#levelBtn')));
  const foe = async () =>
    page.evaluate(() => {
      __game.start('sword');
      const e = __game.spawn('troll');
      return [e.maxHp, e.dmg];
    });
  const hard = await foe();
  await page.evaluate(() => (__game.BANK.level = 0));
  const normal = await foe();
  check('enemies are stronger there', hard[0] > normal[0] * 1.2 && hard[1] > normal[1] * 1.15, { hard, normal });

  // damaged storage must not break the game
  await page.evaluate(() => localStorage.setItem('lanternfall.cells', '{"cells":"x","bought":{"flask":99,"nope":3},"open":"?"}'));
  await reload();
  const odd = await bank();
  check('damaged saves are repaired', odd.cells === 0 && odd.bought.flask === 2, odd);

  // the screens fit
  const cut = async p =>
    p.evaluate(() => {
      const box = document.querySelector('.screen:not([hidden]) > div').getBoundingClientRect();
      const wide = document.querySelector('.screen:not([hidden])').scrollWidth > innerWidth + 1;
      return {
        wide,
        left: Math.round(box.left),
        right: Math.round(innerWidth - box.right),
        top: Math.round(box.top),
        bottom: Math.round(innerHeight - box.bottom),
      };
    });
  await page.evaluate(() => (__game.BANK.open = 1));
  for (const [width, height] of [
    [1280, 720],
    [800, 600],
  ]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(300);
    const title = await cut(page);
    await page.click('#title .collectorBtn');
    const shop = await cut(page);
    await page.screenshot({ path: `${shots}/collector-${width}.png` });
    await page.click('#collectorBack');
    check(
      `title and Collector fit at ${width}x${height}`,
      title.top >= 0 && title.bottom >= 0 && shop.top >= 0 && shop.bottom >= 0,
      { title, shop },
    );
  }
  await page.screenshot({ path: `${shots}/title-small.png` });

  const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const p = await phone.newPage();
  await p.addInitScript(() => localStorage.setItem('lanternfall.story', '1'));
  await p.addInitScript(() => localStorage.setItem('lanternfall.gfx', 'low'));
  await p.goto(url);
  await p.waitForFunction(() => window.__game && !document.getElementById('loading'));
  await p.tap('#title .collectorBtn');
  await p.screenshot({ path: `${shots}/collector-phone.png` });
  check('nothing sticks out on a phone', !(await cut(p)).wide);
  await p.tap('#collectorBack');
  await p.tap('#startBtn');
  await p.waitForTimeout(2600);
  await p.evaluate(() => Object.assign(__game.P, { hp: 30, curse: 12, inv: 9 }));
  await p.tap('#flaskBtn');
  await p.waitForTimeout(300);
  await p.screenshot({ path: `${shots}/flask-phone.png` });
  await p.waitForTimeout(1700);
  check('the flask button works on a phone', (await p.evaluate(() => __game.P.hp)) > 80);
});
