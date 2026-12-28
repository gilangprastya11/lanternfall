// Automated QA for Lanternfall. Build first, then: node qa/qa.js [screenshot-dir] [part]
// Without a part number, everything runs side by side, each part in its own browser.
const { serve } = require('./server');
const { launch, seen } = require('./browser');
const OUT = process.argv[2] || require('path').join(require('os').tmpdir(), 'lanternfall-qa');
require('fs').mkdirSync(OUT, { recursive: true });

const PARTS = 6;
const part = +process.argv[3] || 0;
if (!part) {
  // the six parts below, and every file in qa/parts
  const { spawn } = require('child_process');
  const jobs = Array.from({ length: PARTS }, (_, i) => [`part ${i + 1}`, [__filename, OUT, i + 1]]);
  for (const f of require('fs').readdirSync(`${__dirname}/parts`)) jobs.push([f, [`${__dirname}/parts/${f}`, OUT]]);
  const AT_ONCE = 6;
  let code = 0, pass = 0, total = 0, running = 0;
  const next = () => {
    if (!jobs.length && !running) { console.log(`\nTOTAL ${pass}/${total} passed`); process.exit(code); }
    if (!jobs.length || running >= AT_ONCE) return;
    const [name, args] = jobs.shift();
    let out = '';
    running++;
    const c = spawn(process.execPath, args.map(String), { env: process.env });
    c.stdout.on('data', d => { out += d; });
    c.stderr.on('data', d => { out += d; });
    c.on('close', k => {
      const died = k && !/^FAIL/m.test(out);
      console.log(`--- ${name}${died ? ' STOPPED EARLY' : ''}\n${out.trim()}`);
      code = code || k;
      pass += (out.match(/^PASS/gm) || []).length;
      total += (out.match(/^(PASS|FAIL)/gm) || []).length;
      running--;
      next();
    });
    next();
  };
  next();
  return;
}
const results = [];
const check = (name, ok, info = '') => { results.push({ name, ok, info }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${info ? '  — ' + info : ''}`); };

(async () => {
  const server = await serve(), URL = server.url;
  const browser = await launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } }); await seen(page);
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_|net::/.test(m.text())) errors.push('console: ' + m.text()); });
  // game logic is tested on Low so the software renderer keeps up; part 5 renders every tier
  await page.addInitScript(() => { try { localStorage.setItem('lanternfall.gfx', 'low'); } catch (e) { /* about:blank */ } });
  await page.goto(URL);
  await page.waitForFunction(() => window.__game && !document.getElementById('loading'), null, { timeout: 30000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/01-title.png` });
  check('title screen visible', await page.isVisible('#title'));

  if (part === 1) {
  // --- weapon pick + start
  await page.click('.wpick[data-w="bow"]');
  check('bow selectable on title', await page.evaluate(() => __game.S.startWeapon === 'bow'));
  await page.click('.wpick[data-w="sword"]');
  await page.click('#startBtn');
  await page.waitForTimeout(300);
  check('run starts on wave 1', await page.evaluate(() => __game.S.wave === 1 && !document.getElementById('hud').hidden));

  // --- real-time play with keyboard for a few seconds
  await page.keyboard.down('KeyD'); await page.waitForFunction(() => __game.P.x > 1, null, { timeout: 20000 }).catch(() => {}); await page.keyboard.up('KeyD'); // software rendering is slow, so wait for distance, not time
  const moved = await page.evaluate(() => __game.P.x);
  check('keyboard moves hero', moved > 1, `x=${moved.toFixed(2)}`);
  const d0 = await page.evaluate(() => __game.P.dashCd);
  await page.keyboard.press('Space');
  check('space dashes', await page.evaluate(() => __game.P.dashCd > 0.5), `cd before ${d0}`);
  await page.evaluate(() => { __game.S.god = true; });
  const fps = await page.evaluate(() => new Promise(r => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 1000) requestAnimationFrame(f); else r(n); }; requestAnimationFrame(f); }));
  console.log('headless fps', fps);
  await page.waitForFunction(() => __game.enemies.length > 0, null, { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/02-wave1.png` });
  check('enemies spawned in real time', await page.evaluate(() => __game.enemies.length > 0 || __game.S.kills > 0));

  // --- pause
  await page.keyboard.press('Escape');
  const t1 = await page.evaluate(() => __game.S.time); await page.waitForTimeout(400); const t2 = await page.evaluate(() => __game.S.time);
  check('pause freezes time', t1 === t2 && await page.isVisible('#pause'));
  await page.click('#resumeBtn');
  check('resume', await page.evaluate(() => !__game.S.paused));

  }

  if (part === 2) {
  // --- every weapon attacks and damages
  for (const w of ['sword', 'bow', 'hammer', 'daggers', 'staff', 'spear']) {
    const r = await page.evaluate((w) => {
      const g = __game; g.start(w); g.S.god = true; g.jumpWave(1);
      g.S.queue = []; // only our dummies
      for (let i = 0; i < 6; i++) g.spawn('goblin');
      const before = g.S.dmgDealt;
      g.sim(4, { bot: false, fx: true });
      return { dmg: g.S.dmgDealt - before, err: g.S.errors };
    }, w);
    check(`weapon ${w} deals damage`, r.dmg > 0 && r.err === 0, `dmg=${r.dmg}`);
  }
  await page.waitForTimeout(200);

  // --- every skill at max with every weapon, stress
  const sk = await page.evaluate(() => {
    const g = __game; g.start('sword'); g.S.god = true;
    for (const k of Object.keys(g.SKILLS)) g.give(k, 5);
    const lv = Object.values(g.P.skills).every(v => v === 5);
    g.jumpWave(6);
    const before = g.S.dmgDealt;
    g.sim(12, { fx: true });
    return { lv, dmg: g.S.dmgDealt - before, err: g.S.errors, maxHp: g.P.maxHp };
  });
  check('all skills reach Lv5', sk.lv, `maxHp=${sk.maxHp}`);
  check('max-skill build fights without errors', sk.dmg > 0 && sk.err === 0, `dmg=${sk.dmg}`);
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/03-skills.png` });

  // --- skill orb drop & pickup, weapon drop & swap
  const pk = await page.evaluate(() => {
    const g = __game; g.start('sword'); g.S.god = true; g.S.queue = [];
    g.dropSkill('dragon');
    g.sim(0.8, { bot: false, fx: true });
    const gotSkill = (g.P.skills.dragon || 0) === 1;
    // same weapon -> level up
    const p2 = g.dropWeapon('sword');
    g.P.x = p2.x; g.P.z = p2.z; g.sim(0.7, { bot: false, fx: true });
    return { gotSkill, lvl: g.P.weapon.lvl };
  });
  check('skill orb pickup grants skill', pk.gotSkill);
  check('same weapon pickup levels up', pk.lvl === 2, `lvl=${pk.lvl}`);

  // --- boon screen UI
  const boon = await page.evaluate(() => {
    const g = __game; g.start('bow'); g.S.god = true; g.S.queue = [];
    g.killAll(); g.sim(5, { bot: false, autoBoon: false, fx: true });
    return g.S.phase;
  });
  await page.waitForTimeout(300);
  check('boon screen after wave clear', boon === 'boon' && await page.isVisible('#boon'), boon);
  await page.screenshot({ path: `${OUT}/04-boon.png` });
  await page.keyboard.press('Digit2');
  await page.waitForTimeout(200);
  check('boon pick by key advances to wave 2', await page.evaluate(() => __game.S.wave === 2 && __game.S.phase === 'intro'));

  // --- wave sizes grow
  const sizes = await page.evaluate(() => __game.WAVES.map(w => Object.values(w.mix).reduce((a, b) => a + b, 0)));
  const bossW = await page.evaluate(() => __game.WAVES.map(w => !!w.boss));
  check('each wave brings more enemies (excluding boss waves)', sizes.every((s, i) => i === 0 || s >= sizes[i - 1] || bossW[i] || i === 20), sizes.join(','));

  }

  // --- full runs: every starting weapon to victory (autopilot + god mode)
  for (const w of part === 3 ? ['sword', 'bow', 'hammer'] : part === 4 ? ['daggers', 'staff', 'spear'] : []) {
    const r = await page.evaluate((w) => {
      const g = __game; g.start(w);
      const t0 = performance.now();
      const res = g.sim(3600, { bot: true, god: true });
      const scaleOk = g.enemies.length === 0;
      return { ...res, kills: g.S.kills, err: g.S.errors, ms: Math.round(performance.now() - t0), time: Math.round(g.S.time), scene: g.sceneCount(), timers: g.timers.length, teles: g.teles.length, scaleOk };
    }, w);
    check(`full run with ${w} reaches victory`, r.phase === 'won' && r.err === 0, `wave ${r.wave}, ${r.kills} kills, game time ${r.time}s, sim ${r.ms}ms, scene ${r.scene}`);
  }

  if (part === 2) {
  // --- leak check: scene object count stable across runs
  const leak = await page.evaluate(() => {
    const g = __game; g.start('sword'); const a = g.sceneCount();
    g.sim(200, { god: true }); g.start('sword'); const b = g.sceneCount();
    return { a, b };
  });
  check('no scene leaks between runs', Math.abs(leak.a - leak.b) <= 2, `${leak.a} vs ${leak.b}`);

  }

  if (part === 4) {
  // --- boss visuals (real-time) wave 5 & 10
  await page.evaluate(() => { const g = __game; g.start('sword'); g.S.god = true; g.give('dragon', 3); g.give('orbs', 2); g.giveWeapon('sword', 4); g.jumpWave(5); });
  await page.evaluate(() => { const g = __game; for (let i = 0; i < 40 && !g.enemies.some(e => e.type === 'ogre' && e.spawnT <= 0); i++) g.sim(0.25, { fx: true, god: true }); }); // step game time: software drawing is too slow to wait on
  await page.waitForTimeout(1200);
  check('ogre boss spawns on wave 5', await page.evaluate(() => __game.enemies.some(e => e.type === 'ogre')));
  await page.screenshot({ path: `${OUT}/05-ogre.png` });
  await page.evaluate(() => { const g = __game; g.give('lightning', 3); g.give('frost', 2); g.giveWeapon('staff', 6); g.jumpWave(10); });
  await page.evaluate(() => { const g = __game; for (let i = 0; i < 40 && !g.enemies.some(e => e.type === 'golem' && e.spawnT <= 0); i++) g.sim(0.25, { fx: true, god: true }); }); // step game time: software drawing is too slow to wait on
  await page.waitForTimeout(1500);
  check('golem boss spawns on wave 10', await page.evaluate(() => __game.enemies.some(e => e.type === 'golem')));
  await page.screenshot({ path: `${OUT}/06-golem.png` });
  // boss abilities fire without errors
  const bossRun = await page.evaluate(() => { const g = __game; const r = g.sim(40, { god: true, bot: true, fx: true }); return { ...r, err: g.S.errors }; });
  check('boss fight simulated without errors', bossRun.err === 0, JSON.stringify(bossRun));

  }

  if (part === 1) {
  // --- game over & retry
  await page.evaluate(() => { const g = __game; g.start('sword'); g.jumpWave(3); g.S.god = false; g.P.hp = 5; g.P.inv = 0; g.hurt(999, g.P.x + 1, g.P.z); });
  await page.waitForTimeout(1600);
  check('game over screen', await page.isVisible('#over') && await page.evaluate(() => __game.S.phase === 'over'));
  await page.screenshot({ path: `${OUT}/07-over.png` });
  await page.click('#againBtn');
  check('play again starts a new run at wave 1', await page.evaluate(() => __game.S.wave === 1 && __game.S.phase !== 'over'));
  await page.evaluate(() => { __game.S.god = true; });

  // --- victory screen (real UI)
  await page.evaluate(() => { const g = __game; g.start('bow'); for (let i = 0; i < 40 && g.S.phase !== 'won'; i++) g.sim(100, { god: true }); });
  await page.waitForTimeout(2300);
  check('victory screen', await page.isVisible('#over') && await page.evaluate(() => __game.S.phase === 'won'));
  await page.screenshot({ path: `${OUT}/08-victory.png` });
  await page.click('#titleBtn');
  check('back to title', await page.isVisible('#title'));

  }

  if (part === 6) { // sound: the real mixer live, then every song and effect rendered to memory and measured
    const st = () => page.evaluate(() => { const a = __game.audio, m = a.mixer; return { on: a.ready, song: m && m.cur && m.cur.name, voices: m && m.voices, lid: m && m.lidF, mood: m && m.mood }; });
    check('no sound before the first tap', !(await page.evaluate(() => !!__game.audio.mixer)));
    await page.click('.wpick[data-w="sword"]'); await page.waitForFunction(() => __game.audio.ready, null, { timeout: 10000 }).catch(() => {});
    check('the first tap itself makes a sound', await page.evaluate(() => 'equip' in __game.audio.mixer.last));
    check('first tap starts the title song', (await st()).song === 'title', JSON.stringify(await st()));
    await page.click('#startBtn'); await page.waitForTimeout(800);
    check('wave 1 plays the day song', (await st()).song === 'day');
    const live = await page.evaluate(async () => { // listen to the actual output, not a render
      __game.S.god = true; const m = __game.audio.mixer, a = m.ctx.createAnalyser(), d = new Float32Array(a.fftSize = 32768), out = []; m.duck.connect(a);
      for (let i = 0; i < 8; i++) { await new Promise(r => setTimeout(r, 1500)); a.getFloatTimeDomainData(d); let s = 0; for (const v of d) s += v * v; out.push(Math.round(10 * Math.log10(s / d.length + 1e-12))); } m.duck.disconnect(a); return out; });
    check('music is really playing during a fight', live.slice(-4).every(v => v > -32), live.join(' ') + ' dB');
    await page.keyboard.press('Escape'); await page.waitForTimeout(500);
    check('pausing muffles the music', (await st()).lid < 1000);
    await page.screenshot({ path: `${OUT}/12-pause-sound.png` });
    const vol = () => page.evaluate(async () => { await new Promise(r => setTimeout(r, 500)); const m = __game.audio.mixer; return { label: document.querySelector('#pause .musicBtn b').textContent, gain: +m.music.gain.value.toFixed(2), rev: +m.musRev.gain.value.toFixed(2), sfx: +m.sfx.gain.value.toFixed(2), saved: localStorage.getItem('lanternfall.music') + ' ' + localStorage.getItem('lanternfall.musicVol') }; });
    const steps = [await vol()]; for (let i = 0; i < 4; i++) { await page.click('#pause .musicBtn'); steps.push(await vol()); }
    check('music starts at medium and the button steps low, off, high, medium', steps.map(s => s.label).join() === 'Medium,Low,Off,High,Medium', steps.map(s => s.label).join());
    check('each step changes the music volume and leaves effects alone', steps.map(s => s.gain).join() === '0.3,0.12,0,0.66,0.3' && steps.every(s => s.rev === s.gain && s.sfx === 1.45), JSON.stringify(steps));
    check('music volume is remembered', steps.slice(1).map(s => s.saved).join() === 'on low,off low,on high,on medium', steps.map(s => s.saved).join());
    await page.click('#pause .musicBtn'); await page.keyboard.press('m'); const hushed = await vol(); await page.keyboard.press('m'); const again = await vol();
    check('M silences everything and brings back the same music volume', hushed.gain === 0 && hushed.sfx === 0 && again.label === 'Low' && again.gain === 0.12, JSON.stringify([hushed, again]));
    await page.click('#pause .muteBtn');
    check('sound button only affects effects', await page.evaluate(() => __game.audio.opt.music && !__game.audio.opt.sfx && !__game.audio.play('tap')));
    await page.click('#pause .muteBtn'); await page.click('#resumeBtn'); await page.waitForTimeout(500);
    check('resuming opens the music up again', (await st()).lid > 10000);
    const songs = await page.evaluate(async () => { const out = []; for (const w of [5, 6, 8, 10]) { __game.S.god = true; __game.jumpWave(w); await new Promise(r => setTimeout(r, 250)); out.push(__game.audio.mixer.cur.name); } return out; });
    check('boss, dusk, night and final waves change the song', songs.join() === 'ogre,dusk,night,golem', songs.join());
    await page.evaluate(() => { __game.S.god = false; __game.S.retries = 0; __game.P.skills = {}; __game.P.inv = 0; __game.P.shieldReady = false; __game.P.stood = true; __game.hurt(9999, 0, 0); }); await page.waitForTimeout(300);
    check('falling plays the defeat song', (await st()).song === 'defeat');
        const heard = await page.evaluate(() => { const g = __game; Object.keys(g.audio.mixer.last).forEach(k => delete g.audio.mixer.last[k]); g.start('sword'); g.give('dragon', 2); g.give('lightning', 2); g.jumpWave(5); g.sim(14, { fx: true, god: true }); return Object.keys(g.audio.mixer.last); });
    check('a fight triggers its sounds', ['swingSword', 'dragonFire', 'zap', 'boom', 'portal', 'portalBig', 'roarOgre', 'stepGrass'].every(k => heard.includes(k)) && heard.length > 14, `${heard.length} kinds: ${heard.join(' ')}`);
    await page.evaluate(() => __game.togglePause(true)); await page.waitForTimeout(3500);
    check('no stuck voices', (await st()).voices < 4, `${(await st()).voices} playing`);
    const r = await page.evaluate(async () => {
      window.requestAnimationFrame = () => 0; // stop drawing so the renders get the processor
      const a = __game.audio, m = (b) => { let p = 0, s = 0; for (let c = 0; c < 2; c++) for (const v of b.getChannelData(c)) { if (!(Math.abs(v) <= 1)) return { p: 9, db: 0 }; p = Math.max(p, Math.abs(v)); s += v * v; } return { p, db: 10 * Math.log10(s / b.length / 2 + 1e-12) }; };
      const fx = [], so = [];
      for (const n in a.SFX) { const x = m(await a.bounce(a.SFX[n].secs + 0.2, q => q.play(n))); if (x.p < 0.01 || x.p > 0.99) fx.push(n + ' ' + x.p.toFixed(2)); }
      for (const n in a.SONGS) { const x = m(await a.bounce(6, q => { q.level = 1; q.song(n); })); so.push([n, +x.p.toFixed(2), +x.db.toFixed(1)]); }
      return { fx, so, n: Object.keys(a.SFX).length };
    });
    check('every effect is audible and clean', !r.fx.length, `${r.n} effects ${r.fx.join()}`);
    check('every song is audible, level and unclipped', r.so.every(x => x[1] < 0.97 && x[2] > -30 && x[2] < -12), JSON.stringify(r.so));
    // a phone that refuses sound at first: the game must say so, then recover on a later tap
    const p2 = await browser.newPage({ viewport: { width: 390, height: 844 } }); await seen(p2); p2.on('pageerror', e => errors.push('blocked page: ' + e.message));
    await p2.addInitScript(() => { try { localStorage.setItem('lanternfall.gfx', 'low'); } catch (e) { /* */ } const A = window.AudioContext; let n = 0; window.AudioContext = class extends A { constructor(o) { super(o); if (!n++) { this.suspend(); this.resume = () => new Promise(() => {}); } } }; });
    await p2.goto(URL); await p2.waitForFunction(() => window.__game && !document.getElementById('loading'), null, { timeout: 30000 });
    await p2.click('.wpick[data-w="bow"]'); const note = await p2.waitForFunction(() => !document.getElementById('soundNote').hidden, null, { timeout: 15000 }).then(() => true, () => false);
    check('blocked sound is explained on screen', note); await p2.screenshot({ path: `${OUT}/13-sound-blocked.png` });
    await p2.click('.wpick[data-w="sword"]'); const back = await p2.waitForFunction(() => __game.audio.ready && !__game.audio.blocked() && document.getElementById('soundNote').hidden && __game.audio.mixer.cur.name === 'title', null, { timeout: 15000 }).then(() => true, () => false);
    check('the next tap repairs it', back); await p2.close();
  }

  if (part === 5) {
    // some graphics chips give invalid numbers where others do not: plant some and make sure they cannot spread
    const blot = await page.evaluate(async () => {
      const g = __game, frames = () => new Promise(r => setTimeout(r, 50)); g.setQuality('medium'); g.start('sword'); g.S.god = true; g.S.queue = []; window.requestAnimationFrame = () => 0; await frames(); g.sim(2.5, { bot: false, fx: true }); g.togglePause(true); for (let i = 0; i < 90; i++) g.render(); // camera at rest
      const gl = document.getElementById('c').getContext('webgl2'), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, read = () => { g.render(); g.render(); const d = new Uint8Array(W * H * 4); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, d); return d; };
      const a = read(); let src; g.scene.traverse(o => { if (!src && o.isMesh && o.material.isShaderMaterial && o.material.transparent) src = o; });
      const m = src.clone(); m.material = src.material.clone(); m.material.vertexShader = 'void main(){gl_Position=vec4(position.xy*.04,0.,1.);}'; m.material.fragmentShader = 'uniform float zz;void main(){gl_FragColor=vec4(vec3(sqrt(-1.-zz)),1.);}'; m.material.uniforms = { zz: { value: 0 } }; m.material.depthTest = false; m.material.side = 2; m.geometry = src.geometry.clone(); const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, i % 2 ? 1 : -1, i % 3 ? 1 : -1, 0); m.frustumCulled = false; m.visible = true; m.renderOrder = 999; g.scene.add(m);
      const b = read(); g.scene.remove(m); let bad = 0, in_ = 0; for (let i = 0; i < a.length; i += 4) { const x = (i / 4) % W / W * 2 - 1, y = Math.floor(i / 4 / W) / H * 2 - 1, df = Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]); if (Math.abs(x) < 0.06 && Math.abs(y) < 0.06) { if (df > 12) in_++; } else if (df > 90) bad++; }
      return { bad, planted: in_ };
    });
    check('invalid pixels cannot spread', blot.planted > 0 && blot.bad < 50, JSON.stringify(blot));
    await page.reload(); await page.waitForFunction(() => window.__game && !document.getElementById('loading'), null, { timeout: 30000 });
    // shown in a frame taller than the screen, the dash button must stay visible
    const pf = await browser.newPage({ viewport: { width: 390, height: 700 }, hasTouch: true }); await pf.setContent(`<body style="margin:0;height:100vh;overflow:hidden"><iframe src="${URL}" style="border:0;width:390px;height:790px"></iframe>`, { waitUntil: 'commit' });
    const fr = pf.frames()[1] || await pf.waitForEvent('frameattached'); await fr.waitForFunction(() => window.__game && !document.getElementById('loading'), null, { timeout: 30000 }); await fr.evaluate(() => { document.body.classList.add('touch'); __game.start('sword'); }); await pf.waitForTimeout(2600);
    const db = await fr.evaluate(() => document.getElementById('dashBtn').getBoundingClientRect().bottom); check('dash button stays on screen in a tall frame', db > 0 && db < 690, `bottom ${db} of 700`); await pf.close();
  // --- every graphics tier draws, and the button cycles and remembers
  if (part === 5) {
    for (const t of ['low', 'medium', 'high', 'ultra']) {
      const r = await page.evaluate(t => { const g = __game; g.setQuality(t); if (g.S.phase === 'title') { g.start('sword'); g.S.god = true; g.jumpWave(6); g.sim(4, { fx: true }); } const e0 = g.S.errors; g.render(); const gl = document.getElementById('c').getContext('webgl2'), px = new Uint8Array(4 * 64); gl.readPixels(gl.drawingBufferWidth >> 1, gl.drawingBufferHeight >> 1, 8, 8, gl.RGBA, gl.UNSIGNED_BYTE, px); return { lit: px.some((v, i) => i % 4 < 3 && v > 8), err: g.S.errors - e0, gl: gl.getError(), ...g.info() }; }, t);
      check(`graphics tier ${t} renders`, r.lit && r.err === 0 && r.gl === 0 && r.tier === t, `${r.calls} draws, ${Math.round(r.triangles / 1000)}k triangles`);
    }
    await page.evaluate(() => { __game.setQuality('ultra'); if (!__game.S.paused) __game.togglePause(true); });
    await page.click('#pause .gfxBtn');
    check('graphics button cycles and is saved', await page.evaluate(() => __game.Q.mode === 'auto' && localStorage.getItem('lanternfall.gfx') === 'auto'));
  }

  // --- mobile layout + touch joystick
  await page.goto('about:blank');
  const m = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  const mp = await m.newPage(); await seen(mp); await mp.addInitScript(() => localStorage.setItem('lanternfall.gfx', 'medium'));
  mp.on('pageerror', e => errors.push('mobile pageerror: ' + e.message));
  await mp.goto(URL);
  await mp.waitForFunction(() => window.__game && !document.getElementById('loading'));
  await mp.waitForTimeout(800);
  await mp.screenshot({ path: `${OUT}/09-mobile-title.png` });
  await mp.click('#startBtn');
  await mp.evaluate(() => { __game.S.god = true; __game.give('orbs', 2); });
  check('dash button visible on touch', await mp.isVisible('#dashBtn'));
  const cdp = await m.newCDPSession(mp);
  const tp = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] });
  await tp('touchStart', 200, 500); for (let i = 1; i <= 6; i++) { await tp('touchMove', 200 + i * 10, 500); await mp.waitForTimeout(60); }
  await mp.waitForTimeout(500);
  await mp.waitForFunction(() => __game.P.x > 1, null, { timeout: 20000 }).catch(() => {});
  const mx = await mp.evaluate(() => __game.P.x);
  await tp('touchEnd');
  check('touch joystick moves hero', mx > 1, `x=${mx.toFixed(2)}`);
  await mp.waitForTimeout(3500);
  await mp.screenshot({ path: `${OUT}/10-mobile-play.png` });
  const ovf = await mp.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  check('no horizontal overflow on phone', ovf);

  }

  check('no page/console errors', errors.length === 0, errors.slice(0, 5).join(' | '));
  const fails = results.filter(r => !r.ok);
  console.log(`\n${results.length - fails.length}/${results.length} checks passed`);
  await browser.close();
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
