// The scenes: the intro, getting up again twice, the portal after wave 20 and the ending. Also skipping, and reading with the keyboard.
const { run } = require('../check');

run(
  async ({ page, check, shots }) => {
    const phase = () => page.evaluate(() => __game.S.phase);
    /** Plays the scene that is running as fast as possible, reading every line. Gives who spoke, and how long it took in seconds. */
    await page.evaluate(() => {
      const real = window.requestAnimationFrame.bind(window);
      window.pause = on => (window.requestAnimationFrame = on ? cb => ((window.held = cb), 0) : real);
      window.resume = () => (window.pause(false), window.held && real(window.held));
      window.watch = async (max = 200) => {
        const g = __game;
        const who = new Set();
        const lines = [];
        let t = 0;
        for (; g.story.inStory() && t < max; t += 1 / 30) {
          g.update(1 / 30);
          for (let k = 0; k < 6; k++) await null;
          const box = document.getElementById('dialog');
          if (box.hidden) continue;
          who.add(document.getElementById('who').textContent);
          g.story.nextLine(); // the whole line
          lines.push(document.getElementById('says').textContent);
          g.story.nextLine();
          for (let k = 0; k < 6; k++) await null;
        }
        return { who: [...who], lines: lines.length, secs: Math.round(t), wave: g.S.wave, phase: g.S.phase, err: g.S.errors };
      };
    });

    /* the intro, with real keys */
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => !document.getElementById('dialog').hidden, null, { timeout: 15000 });
    const hud = await page.evaluate(() => document.getElementById('hud').hidden && document.body.classList.contains('story'));
    check('the first Play tells the story, without the fight display', (await phase()) === 'story' && hud);
    await page.keyboard.press('Space');
    const whole = await page.textContent('#says');
    check('the first press shows the whole line', /a village\.$/.test(whole), whole);
    await page.screenshot({ path: `${shots}/story-intro.png` });
    await page.keyboard.press('Space');
    check('the next press goes on', (await page.isHidden('#dialog')) || (await page.textContent('#says')) !== whole);
    await page.evaluate(() => pause(true));
    const intro = await page.evaluate(() => watch());
    check(
      'the intro has the elder, the trader and the woman with the lantern, and leads into wave 1',
      ['Elder Bram', 'Mira', 'Elin'].every(n => intro.who.includes(n)) &&
        intro.phase === 'intro' &&
        intro.wave === 1 &&
        !intro.err,
      intro,
    );
    const after = await page.evaluate(() => ({
      foes: __game.enemies.length,
      hp: __game.P.hp,
      armed: __game.hero.wpn.every(w => w.visible),
    }));
    check('nothing of the scene is left in the fight', !after.foes && after.hp === 100 && after.armed, after);

    /* getting up again */
    const fall = () =>
      page.evaluate(async () => {
        const g = __game;
        g.S.god = false;
        Object.assign(g.P, { hp: 1, inv: 0, dashT: 0, wardN: 0, barrier: 0 });
        g.hurt(999, g.P.x + 1, g.P.z);
        const down = g.S.phase;
        for (let i = 0; i < 60 && g.S.phase === 'down'; i++) g.update(1 / 30);
        const story = await watch();
        for (let i = 0; i < 40; i++) g.update(1 / 30);
        return { down, story, wave: g.S.wave, hp: g.P.hp / g.P.maxHp, falls: g.S.falls, phase: g.S.phase };
      });
    await page.evaluate(() => {
      const g = __game;
      g.start('sword', undefined, 2);
      g.jumpWave(4);
      g.sim(3, { bot: false, god: true });
      g.S.checkpoint = { ...g.S.checkpoint };
    });
    const one = await fall();
    check(
      'the first fall: the stone gives back all health, in the same wave',
      one.down === 'down' && one.story.lines > 0 && one.wave === 4 && one.hp === 1,
      one,
    );
    const two = await fall();
    check(
      'the second fall: a child at the window, and half the health',
      two.down === 'down' && two.story.who.includes('Pip') && two.wave === 4 && two.hp > 0.45 && two.hp < 0.55,
      two,
    );
    const three = await page.evaluate(() => {
      const g = __game;
      Object.assign(g.P, { hp: 1, inv: 0, dashT: 0, wardN: 0, barrier: 0 });
      g.hurt(999, g.P.x + 1, g.P.z);
      return { phase: g.S.phase, checkpoint: g.S.checkpoint };
    });
    check('the third fall ends the run', three.phase === 'over' && !three.checkpoint, three);

    const fresh = await page.evaluate(() => {
      const g = __game;
      g.start('sword', undefined, 2);
      g.jumpWave(2);
      g.S.falls = 2;
      g.sim(2.2, { bot: false });
      g.S.queue = [];
      g.killAll();
      g.sim(9, { god: true, bot: false });
      return { wave: g.S.wave, falls: g.S.falls };
    });
    check('a new wave gives both chances back', fresh.wave === 3 && fresh.falls === 0, fresh);

    /* the portal and the ending */
    const portal = await page.evaluate(async () => {
      const g = __game;
      g.start('sword');
      g.jumpWave(20);
      g.S.phase = 'boon';
      g.S.boonChoices = [{ kind: 'feast' }];
      g.chooseBoon(0);
      const story = await watch();
      return { story, wave: g.S.wave, realm: g.realm.now, phase: g.S.phase, bars: !document.getElementById('hud').hidden };
    });
    check(
      'after wave 20 the hero walks through the portal into the demon realm',
      portal.story.lines > 4 && portal.wave === 21 && portal.realm === 'abyss',
      portal,
    );
    check('and the health bar and the rest of the fight display are back', portal.bars, portal);

    const skippedPortal = await page.evaluate(async () => {
      const g = __game;
      g.start('sword');
      g.jumpWave(20);
      g.S.phase = 'boon';
      g.S.boonChoices = [{ kind: 'feast' }];
      g.chooseBoon(0);
      g.story.skipScene();
      await new Promise(r => setTimeout(r, 5));
      return { wave: g.S.wave, bars: !document.getElementById('hud').hidden };
    });
    check('also when the scene is skipped', skippedPortal.wave === 21 && skippedPortal.bars, skippedPortal);

    const end = await page.evaluate(async () => {
      const g = __game;
      g.start('sword');
      g.jumpWave(25);
      g.S.queue = [];
      g.sim(9, { god: true, bot: false });
      g.S.god = true;
      g.dmgEnemy(g.S.boss, 1e9, 0, 1, 0, {});
      for (let i = 0; i < 900 && g.S.phase !== 'story'; i++) g.update(1 / 30);
      const begun = g.S.phase;
      const story = await watch();
      return { begun, story, phase: g.S.phase, realm: g.realm.now };
    });
    check(
      'the king falls, somebody in a hood brings the hero home, and the village celebrates',
      end.begun === 'story' &&
        ['???', 'Pip', 'Elder Bram', 'Mira'].every(n => end.story.who.includes(n)) &&
        end.phase === 'won' &&
        end.realm === 'village' &&
        !end.story.err,
      end,
    );
    await page.evaluate(() => resume());
    await page.waitForTimeout(2600);
    await page.screenshot({ path: `${shots}/story-won.png` });
    check('then the victory is shown', await page.isVisible('#over'));

    /* skipping, at any moment */
    const skipped = await page.evaluate(async () => {
      const g = __game;
      const out = {};
      pause(true);
      for (const [name, scene] of Object.entries(g.story.scenes))
        for (const secs of [0.1, 6, 19]) {
          g.start('sword');
          g.jumpWave(2);
          let done = 0;
          g.story.playScene(scene, () => {
            done++;
            g.S.phase = 'won';
          });
          for (let t = 0; t < secs && !done; t += 1 / 30) {
            g.update(1 / 30);
            await null;
            if (!document.getElementById('dialog').hidden) (g.story.nextLine(), g.story.nextLine());
            for (let k = 0; k < 6; k++) await null;
          }
          g.story.skipScene();
          await new Promise(r => setTimeout(r, 5));
          out[name + secs] = done;
        }
      resume();
      return {
        out,
        err: g.S.errors,
        shown: !document.getElementById('dialog').hidden,
        story: document.body.classList.contains('story'),
        visible: g.hero.root.visible,
      };
    });
    check(
      'every scene can be skipped at any moment, and goes on exactly once',
      Object.values(skipped.out).every(n => n === 1) && !skipped.err && !skipped.shown && !skipped.story && skipped.visible,
      skipped,
    );

    await page.reload();
    await page.waitForFunction(() => window.__game && !document.getElementById('loading'));
    await page.screenshot({ path: `${shots}/story-title.png` });
    await page.click('#startBtn');
    check('the next Play tells the story again', (await phase()) === 'story');
    await page.keyboard.down('Escape');
    for (let i = 0; i < 3; i++) await page.keyboard.down('Escape'); // held down a little too long
    await page.keyboard.up('Escape');
    await page.waitForTimeout(300);
    const after2 = await page.evaluate(() => ({ phase: __game.S.phase, wave: __game.S.wave, paused: __game.S.paused }));
    check('Esc skips it and the fight starts, not paused', after2.phase === 'intro' && after2.wave === 1 && !after2.paused, after2);
  },
);
