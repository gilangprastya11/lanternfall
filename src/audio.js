// The mixer: plays effects in stereo, runs the music bar by bar, ambience, ducking and volume settings.
import { SFX, LOOPS, Job, toBuffer, instBase, reverbBuffer } from './synth.js';
import workerCode from './synth-worker.txt';
import { SONGS, compile } from './music.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), now = () => performance.now();
const hz = 2 ** (1 / 12);

/* ---------- samples: rendered in the background, or at once when needed ---------- */
const bank = new Map(), queue = [], waiting = new Set(); let job = null;
function want(key, front) { if (bank.has(key) || (job && job.key === key)) return; if (waiting.has(key)) { if (!front) return; queue.splice(queue.indexOf(key), 1); } waiting.add(key); if (front) queue.unshift(key); else queue.push(key); feed(); }
function finish(j) { bank.set(j.key, toBuffer(j.samples(), j.sr)); waiting.delete(j.key); if (job === j) job = null; }
function get(key, must) {
  const b = bank.get(key); if (b || !must) { if (!b) want(key, true); return b; }
  let j = job && job.key === key ? job : null; if (!j) { j = new Job(key); const q = queue.indexOf(key); if (q >= 0) queue.splice(q, 1); }
  j.run(Infinity); finish(j); return bank.get(key);
}
function pump(ms) { const end = now() + ms; while (now() < end) { if (!job) { if (!queue.length) return false; job = new Job(queue.shift()); } if (job.run(end)) finish(job); } return true; }
// a worker does the preparing where the browser allows one; otherwise it happens between frames
let worker = null; const away = new Set();
function feed() { while (worker && away.size < 6 && queue.length) { const k = queue.shift(); away.add(k); worker.postMessage(k); } }
function startWorker(fallback) {
  let done = false; const fail = () => { if (done) return; done = true; worker = null; for (const k of away) if (!bank.has(k)) queue.unshift(k); away.clear(); fallback(); };
  try {
    const url = URL.createObjectURL(new Blob([workerCode], { type: 'text/javascript' })), w = new Worker(url), t = setTimeout(fail, 4000);
    w.onerror = e => { e.preventDefault?.(); clearTimeout(t); if (worker) done = false; fail(); };
    w.onmessage = e => { if (e.data[0] === 'ready') { if (done) { w.terminate(); return; } done = true; clearTimeout(t); URL.revokeObjectURL(url); worker = w; feed(); return; } const [k, d, sr] = e.data; away.delete(k); waiting.delete(k); if (!bank.has(k)) bank.set(k, toBuffer(d, sr)); feed(); };
  } catch (e) { fail(); }
}
const songs = {}; const song = n => songs[n] || (songs[n] = compile(SONGS[n]));
function songKeys(n) { const s = new Set(); song(n).bars.forEach(b => b.ev.forEach(e => s.add(`i:${e.p.i}:${instBase(e.p.i, e.m)}`))); return s; }
const variants = n => SFX[n][2] || 1;

/* ---------- effect settings: volume, shortest gap in ms, pitch wobble, reverb ---------- */
const FX = {
  swingSword: [0.42, 60, 0.09, 0.08], swingHammer: [0.5, 80, 0.08, 0.1], swingDagger: [0.32, 50, 0.12, 0.05], swingSpear: [0.4, 60, 0.09, 0.08], bow: [0.6, 60, 0.07, 0.08], bowEnemy: [0.24, 110, 0.1, 0.1], castFire: [0.4, 70, 0.08, 0.12], dragonFire: [0.34, 90, 0.1, 0.12],
  hitFlesh: [0.5, 45, 0.12, 0.03], hitSlime: [0.44, 45, 0.14, 0.04], hitBone: [0.46, 45, 0.12, 0.06], hitStone: [0.58, 45, 0.1, 0.08], hitBat: [0.38, 45, 0.12, 0.05], crit: [0.62, 90, 0.08, 0.14],
  dieSlime: [0.5, 50, 0.12, 0.08], dieGoblin: [0.42, 60, 0.1, 0.12], dieBat: [0.36, 60, 0.12, 0.12], dieBone: [0.38, 60, 0.1, 0.1], dieBrute: [0.6, 90, 0.06, 0.15],
  roarOgre: [0.85, 400, 0.02, 0.3], roarGolem: [0.95, 400, 0.02, 0.35], bossDie: [1, 400, 0, 0.35], grunt: [0.55, 200, 0.06, 0.2],
  boom: [0.55, 70, 0.1, 0.16], bigBoom: [0.95, 150, 0.04, 0.3], slam: [0.68, 80, 0.07, 0.16], spikes: [0.6, 90, 0.08, 0.2], rock: [0.3, 80, 0.12, 0.1], zap: [0.55, 80, 0.1, 0.25], frost: [0.16, 240, 0.12, 0.35],
  block: [0.65, 120, 0.02, 0.25], shieldUp: [0.26, 200, 0, 0.35], hurt: [0.95, 120, 0.06, 0.08], heartbeat: [0.6, 300, 0, 0], dash: [0.42, 80, 0.07, 0.08], stepGrass: [0.13, 90, 0.14, 0], stepStone: [0.15, 90, 0.12, 0.06], bossStep: [0.55, 180, 0.08, 0.15],
  portal: [0.26, 130, 0.14, 0.25], portalBig: [0.7, 300, 0, 0.35], warn: [0.3, 160, 0, 0.12], heal: [0.42, 80, 0.02, 0.3], equip: [0.5, 80, 0.03, 0.2], tap: [0.3, 30, 0.04, 0.03], open: [0.3, 80, 0.05, 0.1], firework: [0.45, 60, 0.15, 0.35],
  bird: [0.07, 0, 0.12, 0.5], owl: [0.12, 0, 0.04, 0.7],
};
/* instruments differ in natural loudness; this evens them out so every part of the band can be heard */
const TRIM = { bass: 0.52, doum: 0.62, taiko: 0.5, lute: 2.7, tek: 3, shaker: 3, tamb: 4.5, snare: 4, strings: 2.3, spic: 1.7, choir: 2, fiddle: 1.5, crash: 3, harp: 1.5, bell: 1.3, marimba: 1.2, brass: 1.5, flute: 0.95 };
/* ambience per time of day: wind, crickets, seconds between birds, seconds between owls */
const AIR = { day: [0.045, 0, 5], golden: [0.05, 0, 7], sunset: [0.06, 0.012, 11], dusk: [0.06, 0.05, 0, 26], night: [0.06, 0.065, 0, 18], blood: [0.17, 0, 0, 0], dawn: [0.045, 0, 3] };
const FIRST = ['tap', 'open', 'swingSword', 'bow', 'hitSlime', 'hitFlesh', 'dash', 'hurt', 'equip', 'dieSlime', 'crit', 'portal', 'stepGrass', 'stepStone', 'heal', 'dieGoblin', 'boom', 'slam', 'swingHammer', 'swingDagger', 'swingSpear', 'castFire', 'dragonFire', 'hitBat', 'dieBat', 'hitBone', 'dieBone', 'bowEnemy', 'zap', 'warn', 'roarOgre', 'bigBoom', 'bossStep'];

/* ---------- one mixer; the game has one, tests make their own offline ---------- */
export class Mixer {
  constructor(ctx, must = false) {
    this.ctx = ctx; this.must = must; const G = v => { const g = ctx.createGain(); g.gain.value = v; return g; }; this.G = G;
    this.out = G(1);
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.knee.value = 10; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.16;
    const clip = ctx.createWaveShaper(), n = 2049, cv = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1, a = Math.abs(x); cv[i] = Math.sign(x) * (a < 0.7 ? a : 0.7 + 0.28 * Math.tanh((a - 0.7) / 0.28)); } clip.curve = cv;
    this.sfx = G(1.45); this.duck = G(1); this.music = G(0.66); this.air = G(1);
    this.lid = ctx.createBiquadFilter(); this.lid.type = 'lowpass'; this.lid.frequency.value = 18000; this.lid.Q.value = 0.4; // closes over the music in menus
    this.rev = ctx.createConvolver(); this.rev.buffer = reverbBuffer(ctx); const wet = G(1.5); this.rev.connect(wet);
    this.sfxRev = G(1); this.sfxRev.connect(this.rev); this.musRev = G(0.66); this.musRev.connect(this.rev);
    this.music.connect(this.lid); this.lid.connect(this.duck); this.duck.connect(comp); this.sfx.connect(comp); this.air.connect(comp); wet.connect(comp); comp.connect(this.out); this.out.connect(clip); clip.connect(ctx.destination);
    this.born = now(); this.voices = 0; this.last = {}; this.ear = { x: 0, z: 0 }; this.on = { sfx: true, music: true };
    this.cur = null; this.level = 0; this.lidF = 18000; this.chordNow = { root: 2, iv: [0, 4, 7] };
  }
  pan(v) { if (!this.ctx.createStereoPanner) return this.G(1); const p = this.ctx.createStereoPanner(); p.pan.value = clamp(v, -1, 1); return p; }
  source(buf, t, rate = 1, loop = false) { const s = this.ctx.createBufferSource(); s.buffer = buf; s.playbackRate.value = rate; s.loop = loop; s.start(t); return s; }

  /* effects: x/z place the sound around the camera */
  play(name, { x, z, vol = 1, rate = 1, delay = 0 } = {}) {
    if (!this.on.sfx) return false;
    const [v0, gap, wob, rev] = FX[name], t = now(), since = t - (this.last[name] ?? -1e9);
    if (since < gap || this.voices > 30) return false;
    this.last[name] = t;
    let v = v0 * vol * (gap && since < gap * 3 ? 0.72 : 1), pan = 0; // rapid repeats sit back a little
    if (x !== undefined) { const dx = x - this.ear.x, d = Math.hypot(dx, z - this.ear.z); pan = clamp(dx / 13, -0.85, 0.85); v /= 1 + (Math.max(0, d - 3) / 10) ** 2; if (v < 0.012) return false; }
    const buf = get(`s:${name}:${Math.floor(Math.random() * variants(name))}`, this.must || SFX[name][0] < 0.9 || !queue.length) || get(`s:${name}:0`); if (!buf) return false;
    const at = this.ctx.currentTime + delay, s = this.source(buf, at, rate * (1 + (Math.random() * 2 - 1) * wob)), g = this.G(v); s.connect(g);
    const nodes = [s, g]; let o = g;
    if (pan) { o = this.pan(pan); g.connect(o); nodes.push(o); } o.connect(this.sfx);
    if (rev) { const r = this.G(rev); o.connect(r); r.connect(this.sfxRev); nodes.push(r); }
    this.voices++; s.onended = () => { this.voices--; nodes.forEach(k => k.disconnect()); };
    return true;
  }
  /* one instrument note */
  note(i, m, t, d, v, to) {
    const base = instBase(i, m), buf = get(`i:${i}:${base}`, this.must); if (!buf) return;
    const s = this.source(buf, t, base ? hz ** (m - base) : 1), g = this.ctx.createGain(); g.gain.setValueAtTime(v, t);
    if (d) { const rel = i === 'strings' || i === 'choir' ? 0.35 : i === 'harp' || i === 'bell' ? 0.5 : 0.09, e = t + Math.max(0.05, d); g.gain.setValueAtTime(v, e); g.gain.setTargetAtTime(0, e, rel / 3); s.stop(e + rel * 1.6); }
    s.connect(g); g.connect(to); s.onended = () => { s.disconnect(); g.disconnect(); };
  }
  /* short tunes that always fit the chord being played */
  jingle(kind) {
    if (!this.on.sfx) return; const c = this.chordNow, t = this.ctx.currentTime + 0.02, R = 60 + c.root - (c.root > 7 ? 12 : 0), n = k => R + c.iv[k % 3] + 12 * Math.floor(k / 3);
    if (!this.jg) { this.jg = this.G(1); this.jg.connect(this.sfx); const r = this.G(0.4); this.jg.connect(r); r.connect(this.sfxRev); }
    const run = (i, list, gap, v, d = 1) => list.forEach((k, j) => this.note(i, k, t + j * gap, d, v * (0.8 + 0.2 * j / list.length), this.jg));
    if (kind === 'skill') { run('bell', [3, 4, 5, 6].map(n), 0.065, 0.3); run('harp', [0, 3].map(n), 0.13, 0.25); }
    else if (kind === 'levelup') { run('bell', [3, 4, 5, 6, 7, 9].map(n), 0.055, 0.32); run('brass', [0, 1, 2].map(n), 0, 0.09, 0.5); }
    else if (kind === 'boon') { run('harp', [0, 1, 2, 3, 4, 5].map(n), 0.05, 0.28, 1.6); }
    else if (kind === 'pick') { run('bell', [3, 5, 6].map(n), 0.05, 0.26); run('harp', [0, 2, 3].map(n), 0.02, 0.24, 1.6); }
    else if (kind === 'clear') { run('harp', [0, 1, 2, 3, 4, 5, 6, 7].map(n), 0.06, 0.32, 1.8); run('brass', [0, 2, 3].map(n), 0, 0.13, 0.9); this.note('crash', 0, t, 0, 0.12, this.jg); }
    else if (kind === 'wave') { [0, 0.16, 0.32, 0.4].forEach((d, i) => this.note(i > 1 ? 'taiko' : 'tom', 0, t + d, 0, 0.34 + i * 0.05, this.jg)); [[-5, 0], [0, 0.16], [2, 0.32], [c.iv[1], 0.48, 1.1]].forEach(([k, d, l]) => { this.note('brass', R + k, t + d, l || 0.15, 0.2, this.jg); this.note('brass', R + k - 12, t + d, l || 0.15, 0.14, this.jg); }); }
    else if (kind === 'boss') { [0, 0.42, 0.84, 1.05, 1.26].forEach((d, i) => this.note('taiko', 0, t + d, 0, 0.5 + i * 0.06, this.jg)); [38, 45, 50, 51].forEach(m => this.note('brass', m, t, 1.6, 0.16, this.jg)); this.note('riser', 0, t, 0, 0.16, this.jg); }
    else if (kind === 'win') { // the lantern tune as a fanfare
      const Q = 0.21, L = [[57, 0, 1], [62, 1, 1], [64, 2, 1], [66, 3, 3], [64, 6, 1], [66, 7, 1], [69, 8, 5]]; L.forEach(([m, b, d]) => { this.note('brass', m, t + b * Q, d * Q * 0.95, 0.24, this.jg); this.note('brass', m - 12, t + b * Q, d * Q * 0.95, 0.15, this.jg); this.note('bell', m + 12, t + b * Q, 1.2, 0.14, this.jg); });
      [[50, 3], [54, 3], [57, 3], [50, 8], [57, 8], [62, 8], [66, 8]].forEach(([m, b]) => this.note('brass', m, t + b * Q, (b === 8 ? 6 : 4) * Q, 0.11, this.jg)); [0, 1, 2, 3, 8].forEach(b => this.note('taiko', 0, t + b * Q, 0, b > 2 ? 0.55 : 0.36, this.jg)); [3, 8].forEach(b => this.note('crash', 0, t + b * Q, 0, 0.2, this.jg));
      [62, 66, 69, 74, 78, 81, 86].forEach((m, j) => this.note('harp', m, t + 8 * Q + j * 0.07, 2, 0.26, this.jg));
    } else if (kind === 'lose') { [[69, 0], [65, 0.42], [62, 0.84], [61, 1.3, 1.6]].forEach(([m, d, l]) => { this.note('fiddle', m, t + d, l || 0.4, 0.22, this.jg); this.note('strings', m - 12, t + d, l || 0.4, 0.14, this.jg); }); [38, 45, 53].forEach(m => this.note('strings', m + 12, t + 1.3, 1.8, 0.12, this.jg)); this.note('taiko', 0, t + 1.3, 0, 0.5, this.jg); }
  }

  /* music ---------------------------------------------------------------- */
  song(name, { fade = 1.2, wait = 0 } = {}) {
    if (this.cur && this.cur.name === name) return;
    const t = this.ctx.currentTime, old = this.cur;
    if (old) { old.bus.gain.cancelScheduledValues(t); old.bus.gain.setTargetAtTime(0, t, fade / 3); old.rev.gain.setTargetAtTime(0, t, fade / 3); this.dead = (this.dead || []).concat([[old, t + fade * 2 + 4]]); }
    this.cur = null; if (!name) return;
    const s = song(name), bus = this.G(1), rev = this.G(1), layers = {}, sends = {}; bus.connect(this.music); rev.connect(this.musRev);
    for (const l of ['base', 'lead', 'perc', 'high']) { layers[l] = this.G(0); layers[l].connect(bus); sends[l] = this.G(0); sends[l].connect(rev); }
    this.cur = { name, s, bus, rev, layers, sends, strips: new Map(), bar: 0, at: t + 0.12 + wait, up: 0, next: [], born: t + wait }; this.mixLayers(0.01);
    [...songKeys(name)].reverse().forEach(k => want(k, true)); // this song's instruments go to the front
  }
  strip(c, p) { // channel for one part: volume, stereo position, reverb
    let s = c.strips.get(p); if (s) return s;
    s = this.G(p.vol * (TRIM[p.i] || 1)); const q = this.pan(p.pan || 0), r = this.G(p.rev ?? 0.22); s.connect(q); q.connect(c.layers[p.layer]); q.connect(r); r.connect(c.sends[p.layer]); c.strips.set(p, s); return s;
  }
  mixLayers(tc = 0.6) { // more of the band joins as the fight heats up
    const c = this.cur; if (!c) return; const t = this.ctx.currentTime, k = this.level, set = (l, v) => { c.layers[l].gain.setTargetAtTime(v, t, tc); c.sends[l].gain.setTargetAtTime(v, t, tc); };
    const calm = c.name === 'title' || c.name === 'dawn' || c.name === 'defeat';
    set('base', 1); set('lead', calm ? 1 : 0.72 + 0.28 * k); set('perc', calm ? 1 : clamp((k - 0.08) / 0.3, 0, 1)); set('high', calm ? 1 : clamp((k - 0.35) / 0.35, 0, 1));
  }
  intensity(k) { k = clamp(k, 0, 1); if (Math.abs(k - this.level) > 0.06 || (k === 0 && this.level)) { this.level = k; this.mixLayers(); } }
  enrage() { if (this.cur) this.cur.up = 1; } // one step higher and faster from the next bar
  cover(on) { const f = on ? 620 : 18000; if (f === this.lidF) return; this.lidF = f; const t = this.ctx.currentTime; this.lid.frequency.cancelScheduledValues(t); this.lid.frequency.setTargetAtTime(f, t, on ? 0.12 : 0.25); }
  dip(depth, time) { const g = this.duck.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(depth, t, 0.03); g.setTargetAtTime(1, t + time, 0.35); }
  schedule(ahead = 1) {
    const t = this.ctx.currentTime, c = this.cur;
    if (this.dead) this.dead = this.dead.filter(([o, end]) => { if (t < end) return true; o.bus.disconnect(); o.rev.disconnect(); return false; });
    if (!c) return;
    if (!c.bar && !c.held) { // hold the first bar until the instruments are ready, four seconds at most
      if (!this.must && t < c.born + 4 && [...songKeys(c.name)].some(k => !bank.has(k))) { c.at = Math.max(c.at, t + 0.3); return; }
      c.held = true;
    }
    if (c.at < t - 0.05) c.at = t + 0.08; // woke up late: carry on from the next bar instead of rushing
    while (c.at < t + ahead) {
      const b = c.s.bars[c.bar % c.s.bars.length], six = 15 / (c.s.bpm * (c.up ? 1.07 : 1));
      if (this.on.music) for (const e of b.ev) {
        const p = e.p, hum = p.hits || p.notes ? (Math.random() - 0.5) * 0.009 : (Math.random() - 0.5) * 0.005;
        this.note(p.i, e.m ? e.m + c.up : 0, Math.max(t, c.at + e.t * six + hum), e.d * six, e.v * (0.92 + Math.random() * 0.16), this.strip(c, p));
      }
      c.next.push([c.at, b.chord]); c.at += c.s.spb * six; c.bar++;
    }
    while (c.next.length && c.next[0][0] <= t + 0.05) { const ch = c.next.shift()[1], sh = (SONGS[c.name].shift || 0) + c.up; this.chordNow = { root: (ch.root + sh) % 12, iv: ch.iv }; }
  }

  /* ambience ------------------------------------------------------------- */
  ambience(mood) { this.mood = mood; const a = AIR[mood] || AIR.day; this.tune('wind', a[0]); this.tune('crickets', a[1]); this.nextBird = this.ctx.currentTime + 1; this.nextOwl = this.ctx.currentTime + 6; }
  tune(name, v, tc = 1.5) {
    this.loops ||= {}; let l = this.loops[name];
    if (!l) { if (v < 0.002) return; const buf = get(`l:${name}`, this.must); if (!buf) return; const g = this.G(0), s = this.source(buf, this.ctx.currentTime, 1, true); s.connect(g); g.connect(this.air); l = this.loops[name] = { g, v: 0 }; }
    if (Math.abs(l.v - v) > 0.002) { l.v = v; l.g.gain.setTargetAtTime(v, this.ctx.currentTime, tc); }
  }
  life() {
    if (!this.mood) return; const a = AIR[this.mood], t = this.ctx.currentTime; this.tune('wind', a[0]); this.tune('crickets', a[1]);
    this.tune('water', 0.17 / (1 + (Math.hypot(this.ear.x, this.ear.z) / 5) ** 2), 0.3);
    if (a[2] && t > this.nextBird) { this.nextBird = t + a[2] * (0.4 + Math.random() * 1.3); this.play('bird', { x: this.ear.x + (Math.random() - 0.5) * 22, z: this.ear.z + 5 }); }
    if (a[3] && t > this.nextOwl) { this.nextOwl = t + a[3] * (0.6 + Math.random()); this.play('owl', { x: this.ear.x + (Math.random() - 0.5) * 20, z: this.ear.z + 5 }); }
  }
}

/* ---------- the game's own mixer ---------- */
const store = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const opt = { music: store('lanternfall.music') !== 'off', sfx: store('lanternfall.sfx') !== 'off' };
let mx = null, quiet = () => false, wantSong = 'title', wantMood = 'golden', beat = 0;
const live = () => mx && !quiet() && (mx.ctx.state === 'running' || now() - mx.born < 1500); // the first tap counts even while the browser is still waking its audio
let tries = 0, stuck = false, clock = -1, clockT = 0, problem = '', told = '';
/* iPhones mute web sound with the silent switch unless the page counts as media: ask for that, and on phones that
   do not know the setting keep a silent track running, which has the same effect */
const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1); let hushEl = null;
function session() { try { const w = opt.sfx || opt.music ? 'playback' : 'ambient'; if (navigator.audioSession && navigator.audioSession.type !== w) navigator.audioSession.type = w; } catch (e) { /* not supported */ } }
function hush(on) {
  if (!apple) return; on = on && (opt.sfx || opt.music);
  try {
    if (!hushEl) { if (!on) return; const n = 4000, v = new DataView(new ArrayBuffer(44 + n)), w = (o, q) => { for (let i = 0; i < q.length; i++) v.setUint8(o + i, q.charCodeAt(i)); }; w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); for (let i = 0; i < n; i++) v.setUint8(44 + i, 128); hushEl = new Audio(URL.createObjectURL(new Blob([v], { type: 'audio/wav' }))); hushEl.loop = true; hushEl.setAttribute('playsinline', ''); }
    if (on && hushEl.paused) hushEl.play().catch(() => {}); else if (!on) hushEl.pause();
  } catch (e) { /* no media element */ }
}
export const audio = {
  opt, SFX, SONGS,
  get mixer() { return mx; }, get ready() { return !!mx && mx.ctx.state === 'running'; }, get pendingSounds() { return queue.length + away.size + (job ? 1 : 0); },
  init(isQuiet) { // start preparing sounds right away; nothing plays until the first tap
    quiet = isQuiet;
    if (typeof AudioBuffer !== 'function' || !(window.AudioContext || window.webkitAudioContext)) return;
    songKeys('title').forEach(k => want(k)); FIRST.forEach(n => want(`s:${n}:0`)); ['wind', 'water'].forEach(n => want(`l:${n}`)); songKeys('day').forEach(k => want(k));
    for (const n in SFX) for (let i = 0; i < variants(n); i++) want(`s:${n}:${i}`);
    ['dusk', 'boss', 'last', 'night'].forEach(n => songKeys(n).forEach(k => want(k))); want('l:crickets');
    let was = now(); // without a worker: use a fifth of the time that has passed, however slow the frames are
    const step = () => { const t = now(), ms = clamp((t - was) * 0.2, 4, 120); was = t; try { if (!document.hidden) pump(ms); } catch (e) { console.error(e); return; } was = now(); setTimeout(step, queue.length || job ? 12 : 400); };
    startWorker(step);
    for (const e of ['touchend', 'click', 'keydown']) window.addEventListener(e, () => audio.unlock(), { capture: true, passive: true });
    document.addEventListener('visibilitychange', () => { hush(!document.hidden && !!mx); if (!mx) return; (document.hidden ? mx.ctx.suspend() : mx.ctx.resume()).catch(() => {}); });
    setInterval(() => { // is the sound clock really moving?
      if (mx && mx.ctx.state === 'running' && !document.hidden) { const c = mx.ctx.currentTime, t = now(); if (c !== clock) { clock = c; clockT = t; stuck = false; problem = ''; } else if (t - clockT > 1500) stuck = true; } else clockT = now();
      const b = mx && now() - mx.born < 1500 ? '' : audio.blocked(); if (b !== told) { told = b; audio.onState(b); }
    }, 400);
    setInterval(() => { if (!mx || mx.ctx.state !== 'running' || quiet()) return; mx.schedule(); if (++beat % 5 === 0) mx.life(); }, 60);
  },
  // Runs on every tap. Phones only allow sound from a real tap, and can leave it stuck, so each tap checks and repairs.
  unlock() {
    session(); hush(true);
    const t = now();
    if (mx) {
      const ok = mx.ctx.state === 'running' && !stuck;
      if (ok || document.hidden) return;
      if (t - mx.born < 1200 || tries >= 6) { mx.ctx.resume().catch(() => {}); return; }
      try { mx.ctx.close().catch(() => {}); } catch (e) { /* already closed */ } mx = null; // still silent after a while: start over with a fresh one
    }
    try { mx = new Mixer(new (window.AudioContext || window.webkitAudioContext)()); } catch (e) { mx = null; problem = String(e.message || e); audio.onState(audio.blocked()); return; }
    tries++; stuck = false; clock = -1; clockT = t;
    const s = mx.ctx.createBufferSource(); s.buffer = mx.ctx.createBuffer(1, 64, mx.ctx.sampleRate); s.connect(mx.ctx.destination); s.start(0); // a blip of silence inside the tap opens the output
    mx.ctx.resume().catch(e => { problem = String(e.message || e); }); audio.apply(); mx.song(wantSong); mx.ambience(wantMood);
  },
  onState() {}, // the game shows a note when sound is blocked
  blocked() { return tries && (!mx || mx.ctx.state !== 'running' || stuck) && !document.hidden ? (problem || (mx ? stuck ? 'stuck' : mx.ctx.state : 'none')) : ''; },
  apply() { if (!mx) return; const t = mx.ctx.currentTime; mx.on.sfx = opt.sfx; mx.on.music = opt.music; mx.sfx.gain.setTargetAtTime(opt.sfx ? 1.45 : 0, t, 0.02); mx.sfxRev.gain.setTargetAtTime(opt.sfx ? 1 : 0, t, 0.02); mx.air.gain.setTargetAtTime(opt.sfx ? 1 : 0, t, 0.02); mx.music.gain.setTargetAtTime(opt.music ? 0.66 : 0, t, 0.05); mx.musRev.gain.setTargetAtTime(opt.music ? 0.66 : 0, t, 0.05); },
  set(k, v) { opt[k] = v; try { localStorage.setItem('lanternfall.' + k, v ? 'on' : 'off'); } catch (e) { /* storage unavailable */ } audio.apply(); session(); hush(true); },
  play(name, o) { return live() ? mx.play(name, o) : false; },
  jingle(k) { if (live()) mx.jingle(k); },
  song(name, o) { wantSong = name; if (mx && !quiet()) mx.song(name, o); },
  mood(m) { wantMood = m; if (mx && !quiet()) mx.ambience(m); },
  intensity(k) { if (mx) mx.intensity(k); }, enrage() { if (mx && !quiet()) mx.enrage(); }, cover(on) { if (mx) mx.cover(on); }, dip(d, t) { if (mx && !quiet()) mx.dip(d, t); },
  ear(x, z) { if (mx) { mx.ear.x = x; mx.ear.z = z; } },
  sync() { if (mx) { mx.song(wantSong); if (mx.mood !== wantMood) mx.ambience(wantMood); } }, // after a silent simulation
  /* test hook: play something into memory and hand back the samples */
  async bounce(seconds, setup, rate = 44100) {
    const ctx = new OfflineAudioContext(2, Math.floor(seconds * rate), rate), m = new Mixer(ctx, true); setup(m); m.schedule(seconds); return ctx.startRendering();
  },
};
