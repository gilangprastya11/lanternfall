// Playing on a PC: mouse, keys, and a screen that fits every window. Touch still works.
const { run } = require('../check');

run(async ({ page, check, shots, browser, url }) => {
  await page.click('.wpick[data-w="staff"]');
  await page.click('#startBtn');
  await page.waitForTimeout(2600);
  check('the title offers four weapons to start with', (await page.evaluate(() => __game.P.weapon.type)) === 'staff');

  await page.evaluate(() => {
    holdField(1, 'staff');
    const troll = __game.spawn('troll');
    troll.spd = 0;
    troll.hp = troll.maxHp = 1e8;
    __game.P.dashes = 1;
  });
  const dashed = async act => {
    await page.waitForTimeout(1400);
    await act();
    return page.evaluate(() => __game.P.dashes === 0);
  };
  check('Space dashes', await dashed(() => page.keyboard.press('Space')));
  check('the right mouse button dashes', await dashed(() => page.mouse.click(500, 400, { button: 'right' })));

  const faces = [];
  for (const [x, y] of [
    [1100, 360],
    [180, 360],
  ]) {
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.waitForTimeout(1300);
    faces.push(await page.evaluate(() => Math.sin(__game.P.animDir)));
    await page.mouse.up();
  }
  check('holding the mouse button aims by hand', faces[0] > 0.7 && faces[1] < -0.7, faces.map(f => f.toFixed(2)).join(' '));

  // nothing on screen may overlap or fall outside, in any window
  const boxes = () =>
    page.evaluate(() => {
      const ids = ['tl', 'tc', 'map', 'keys', 'swap', 'pauseBtn'];
      const list = ids.map(id => [id, document.getElementById(id).getBoundingClientRect()]).filter(([, r]) => r.width);
      const bad = [];
      for (const [id, r] of list)
        if (r.left < 0 || r.top < 0 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1) bad.push(id + ' outside');
      for (const [a, p] of list)
        for (const [b, q] of list)
          if (a < b && p.left < q.right && q.left < p.right && p.top < q.bottom && q.top < p.bottom) bad.push(`${a} over ${b}`);
      return { bad, shown: list.length };
    });
  await page.evaluate(() => {
    const g = __game;
    Object.keys(g.SKILLS).forEach(k => g.give(k, 1));
    Object.keys(g.RELICS).forEach(g.giveRelic);
    g.giveArmor('guardian', 2, 6);
    g.dropWeapon('crossbow', 6, 3);
  });
  for (const [width, height] of [
    [1920, 1080],
    [1280, 720],
    [1024, 640],
    [800, 600],
  ]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(700);
    const r = await boxes();
    check(`everything fits at ${width}x${height}`, !r.bad.length && r.shown >= 6, r);
    await page.screenshot({ path: `${shots}/hud-${width}.png` });
  }

  await page.setViewportSize({ width: 1280, height: 720 });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(500);
  const list = await page.textContent('.gearlist');
  check('the pause screen lists what you wear', /Guardian Plate/.test(list) && /Phoenix Feather/.test(list));
  await page.screenshot({ path: `${shots}/pause.png` });

  const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const p = await phone.newPage();
  await p.addInitScript(() => localStorage.setItem('lanternfall.story', '1'));
  await p.addInitScript(() => localStorage.setItem('lanternfall.gfx', 'low'));
  await p.goto(url);
  await p.waitForFunction(() => window.__game && !document.getElementById('loading'));
  await p.tap('#startBtn');
  await p.waitForTimeout(2600);
  await p.evaluate(() => {
    __game.S.god = true;
    __game.S.queue = [];
    __game.P.charge = 1;
    __game.dropWeapon('axe', 3, 2);
  });
  await p.waitForTimeout(800);
  await p.screenshot({ path: `${shots}/phone.png` });
  await p.tap('#burstBtn');
  await p.tap('#swap');
  const touch = await p.evaluate(() => ({ charge: __game.P.charge, weapon: __game.P.weapon.type }));
  check('on a phone the burst button and the swap card work', touch.charge < 0.9 && touch.weapon === 'axe', touch);
});
