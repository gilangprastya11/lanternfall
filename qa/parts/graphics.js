// Surfaces, reflections, fog, rain and the graphics levels.
require('../check').run(
  async ({ page, check, shots }) => {
    const settle = () => page.evaluate(() => [1, 2, 3].forEach(() => __game.render()));
    // what one frame looks like: average brightness and how many pixels differ from the frame before
    const frame = () =>
      page.evaluate(() => {
        const g = __game;
        g.render();
        const gl = g.renderer.getContext();
        const [w, h] = [gl.drawingBufferWidth, gl.drawingBufferHeight];
        const now = new Uint8Array(w * h * 4);
        gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, now);
        let light = 0;
        let changed = 0;
        for (let i = 0; i < now.length; i += 4) {
          light += now[i] + now[i + 1] + now[i + 2];
          if (window.lastFrame && Math.abs(now[i] - window.lastFrame[i]) + Math.abs(now[i + 1] - window.lastFrame[i + 1]) > 10)
            changed++;
        }
        window.lastFrame = now;
        return { light: light / (w * h * 3), changed: changed / (w * h) };
      });
    const mood = name => page.evaluate(m => __game.setMood(m, true), name);
    const shared = () =>
      page.evaluate(() => {
        const u = __game.shared;
        return { wet: u.uWet.value, rain: u.uRain.value, mirror: u.uMirrorOn.value, picture: u.uMirror.value.image.width };
      });

    await page.evaluate(() => holdField(2));
    await page.evaluate(() => {
      window.requestAnimationFrame = () => 0; // frames are drawn by hand from here on
      __game.S.paused = true;
    });
    const layers = await page.evaluate(() => {
      const t = __game.shared.uSurf.value;
      return { size: t.image.width, count: t.image.depth };
    });
    check('surface textures are painted', layers.size === 512 && layers.count >= 14, layers);

    // reflections cost a second drawing of the world, so they only run where there is water
    await page.evaluate(() => Object.assign(__game.P, { x: 28, z: 12 }));
    await page.evaluate(() => {
      __game.S.paused = false;
      for (let i = 0; i < 90; i++) __game.render();
      __game.S.paused = true;
    });
    await mood('storm');
    await settle();
    const storm = await shared();
    check('a storm soaks the ground and is mirrored', storm.wet === 1 && storm.rain === 1 && storm.mirror === 1, storm);
    check('the reflection has a picture to show', storm.picture > 100, storm.picture);
    await page.evaluate(() => (__game.shared.uWet.value = 0));
    await mood('day');
    const day = await shared();
    check('no rain by day', day.rain === 0 && day.wet < 0.4, day);

    // every mood gives a picture that is neither black nor blown out
    const dull = [];
    for (const m of [
      'lantern',
      'day',
      'golden',
      'sunset',
      'dusk',
      'night',
      'blood',
      'dawn',
      'mist',
      'storm',
      'grave',
      'ember',
      'inferno',
    ]) {
      await mood(m);
      await settle();
      const { light } = await frame();
      if (light < 22 || light > 190) dull.push(`${m} ${light.toFixed(0)}`);
    }
    check('every time of day is easy to see', !dull.length, dull.join(', '));

    // each effect must change the picture
    const effect = async (name, change, least) => {
      await settle();
      await frame();
      await page.evaluate(change);
      const { changed } = await frame();
      check(name, changed > least, `${(changed * 100).toFixed(1)}% of the picture`);
    };
    await mood('mist');
    await effect('the fog is visible', () => __game.setMood('day', true), 0.5);

    // levels: Low leaves the costly parts out, the others keep them
    await mood('storm');
    const level = async name => {
      await page.evaluate(q => __game.setQuality(q), name);
      await settle();
      return { ...(await shared()), draws: await page.evaluate(() => __game.info().calls) };
    };
    const low = await level('low');
    const high = await level('high');
    check(
      'Low skips reflections and small plants',
      low.mirror === 0 && low.draws < high.draws,
      `${low.draws} / ${high.draws} draws`,
    );
    check('High brings them back', high.mirror === 1, high);
    for (let i = 0; i < 6; i++) await level(i % 2 ? 'high' : 'medium');
    const textures = await page.evaluate(() => __game.info().textures);
    await level('medium');
    await level('high');
    const after = await page.evaluate(() => __game.info().textures);
    check('changing the level leaves nothing behind', after <= textures, `${textures} → ${after} textures`);
    await page.screenshot({ path: `${shots}/graphics-storm.png` });
  },
  { quality: 'high' },
);
