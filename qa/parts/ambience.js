// Background sounds: every time of day has them, and rain is heard when it falls.
require('../check').run(async ({ page, check }) => {
  await page.click('.wpick[data-w="bow"]'); // sound may only start after a click
  await page.waitForFunction(() => __game.audio.ready && __game.audio.mixer.loops?.rain?.v > 0, null, { timeout: 20000 });
  const at = mood =>
    page.evaluate(async m => {
      __game.setMood(m, true);
      __game.audio.mood(m);
      await new Promise(r => setTimeout(r, 400)); // the mixer looks at the mood a few times per second
      const { mood, loops } = __game.audio.mixer;
      return { mood, rain: loops.rain.v, wind: loops.wind.v };
    }, mood);

  const title = await page.evaluate(() => __game.audio.mixer.mood);
  check('the title screen has its own evening sounds', title === 'lantern', title);
  const wrong = [];
  const moods = [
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
  ];
  for (const m of moods) {
    const now = await at(m);
    const falls = await page.evaluate(() => __game.shared.uRain.value > 0);
    if (now.mood !== m || !(now.wind > 0) || now.rain > 0 !== falls) wrong.push(`${m} ${JSON.stringify(now)} rain ${falls}`);
  }
  check('rain is heard exactly when it falls', !wrong.length, wrong.join(' | '));
  const storm = await at('storm');
  const mist = await at('mist');
  check('a storm is louder than drizzle', storm.rain > mist.rain * 3, `${storm.rain} / ${mist.rain}`);
  const loud = await page.evaluate(async () => {
    const db = async mood => {
      const b = await __game.audio.bounce(4, m => m.ambience(mood));
      const d = b.getChannelData(0);
      let sum = 0;
      let peak = 0;
      for (const v of d) {
        sum += v * v;
        peak = Math.max(peak, Math.abs(v));
      }
      return { db: 10 * Math.log10(sum / d.length + 1e-12), peak };
    };
    return { storm: await db('storm'), day: await db('day') };
  });
  check('the rain is audible and clean', loud.storm.db > -50 && loud.storm.db < -18 && loud.storm.peak < 0.9, loud);
});
