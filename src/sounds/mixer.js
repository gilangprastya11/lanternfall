// One mixing desk: the band, the effects and the ambience run together here. The game has one; tests make their own.
import { instBase, reverbBuffer } from '../synth.js';
import { SONGS, compile } from '../music.js';
import { AIR, CALLS, LOOP_NAMES, PLACES } from './ambience.js';
import { get, has, want } from './bank.js';
import { Effects } from './effects.js';
import { playTune } from './jingles.js';

export const SFX_LEVEL = 1.45;
const HALF_TONE = 2 ** (1 / 12);
const LAYERS = ['base', 'lead', 'perc', 'high'];
const CALM = ['title', 'dawn', 'defeat']; // songs that always play with the whole band
const RAGE_SPEED = 1.07;
/* how much of the brightness of the music gets through, in Hz */
const LID = { open: 18000, danger: 2600, still: 900, menu: 620 };
/* instruments differ in natural loudness; this evens them out so every part of the band can be heard */
const TRIM = { bass: 0.52, doum: 0.62, taiko: 0.5, lute: 2.7, tek: 3, shaker: 3, tamb: 4.5, snare: 4, strings: 2.3, spic: 1.7, choir: 2, fiddle: 1.5, crash: 3, harp: 1.5, bell: 1.3, marimba: 1.2, guitar: 0.9, chug: 1, organ: 0.8, cembalo: 2.4, kick: 0.8, hat: 3, anvil: 1.4, brass: 1.5, flute: 0.95 }; // prettier-ignore
/* seconds a note rings on after it ends */
const RELEASE = { strings: 0.35, choir: 0.35, harp: 0.5, bell: 0.5 };

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const songs = {};
const song = name => (songs[name] ||= compile(SONGS[name]));
/** The samples a song needs. */
export function songKeys(name) {
  const { bars, rage = [] } = song(name);
  return new Set([...bars, ...rage].flatMap(b => b.ev.map(e => `i:${e.p.i}:${instBase(e.p.i, e.m)}`)));
}

// leaves quiet sound alone and rounds off what is too loud
function softClip(ctx) {
  const n = 2049;
  const curve = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * 2 - 1;
    const a = Math.abs(x);
    curve[i] = Math.sign(x) * (a < 0.7 ? a : 0.7 + 0.28 * Math.tanh((a - 0.7) / 0.28));
  }
  const clip = ctx.createWaveShaper();
  clip.curve = curve;
  return clip;
}
function compressor(ctx) {
  const c = ctx.createDynamicsCompressor();
  c.threshold.value = -16;
  c.knee.value = 10;
  c.ratio.value = 4;
  c.attack.value = 0.004;
  c.release.value = 0.16;
  return c;
}

export class Mixer {
  /** must: make every sample at once instead of waiting for it. */
  constructor(ctx, must = false) {
    this.ctx = ctx;
    this.must = must;
    this.born = performance.now();
    this.on = { music: true };
    this.cur = null; // the song that plays
    this.old = []; // songs that fade out
    this.level = 0;
    this.lidF = LID.open;
    this.muffle = { menu: false, still: false, danger: false };
    this.chordNow = { root: 2, iv: [0, 4, 7] };
    this.loops = {};
    this.next = {};

    const comp = compressor(ctx);
    const out = this.gain(1);
    comp.connect(out).connect(softClip(ctx)).connect(ctx.destination);
    this.wet = this.gain(1.5);
    this.wet.connect(comp);
    this.echo = this.gain(1);
    this.places = {};
    this.goTo('village');

    this.sfx = this.gain(SFX_LEVEL);
    this.sfxRev = this.gain(1);
    this.air = this.gain(1);
    this.music = this.gain(0.66);
    this.musRev = this.gain(0.66);
    this.duck = this.gain(1);
    this.lid = ctx.createBiquadFilter();
    this.lid.type = 'lowpass';
    this.lid.frequency.value = LID.open;
    this.lid.Q.value = 0.4;
    this.airLid = ctx.createBiquadFilter();
    this.airLid.type = 'lowpass';
    this.airLid.frequency.value = LID.open;
    this.music.connect(this.lid).connect(this.duck).connect(comp);
    this.sfx.connect(comp);
    this.air.connect(this.airLid).connect(comp);
    this.sfxRev.connect(this.echo);
    this.musRev.connect(this.echo);
    this.effects = new Effects(ctx, this.sfx, this.sfxRev, must);
  }
  gain(v) {
    const g = this.ctx.createGain();
    g.gain.value = v;
    return g;
  }
  pan(v) {
    if (!this.ctx.createStereoPanner) return this.gain(1);
    const p = this.ctx.createStereoPanner();
    p.pan.value = clamp(v, -1, 1);
    return p;
  }
  source(buffer, t, rate = 1, loop = false) {
    const s = this.ctx.createBufferSource();
    s.buffer = buffer;
    s.playbackRate.value = rate;
    s.loop = loop;
    s.start(t);
    return s;
  }

  /* places: each echoes in its own way */
  goTo(name) {
    if (name === this.place) return;
    this.place = name;
    if (!this.places[name]) {
      const room = this.ctx.createConvolver();
      room.buffer = reverbBuffer(this.ctx, PLACES[name]);
      const send = this.gain(0);
      this.echo.connect(send).connect(room).connect(this.wet);
      this.places[name] = send;
    }
    for (const [key, send] of Object.entries(this.places))
      send.gain.setTargetAtTime(key === name ? 1 : 0, this.ctx.currentTime, 0.1);
  }

  /* effects */
  get voices() {
    return this.effects.count;
  }
  get last() {
    return this.effects.last;
  }
  play(name, o) {
    return this.effects.play(name, o);
  }

  /* what muffles the music: a menu, Stillness, or little health */
  setMuffle(why, on) {
    if (this.muffle[why] === on) return;
    this.muffle[why] = on;
    if (why === 'still') {
      this.effects.setSlow(on);
      this.airLid.frequency.setTargetAtTime(on ? 500 : LID.open, this.ctx.currentTime, 0.15);
    }
    this.lidF = Math.min(...Object.keys(this.muffle).map(k => (this.muffle[k] ? LID[k] : LID.open)));
    const f = this.lid.frequency;
    const t = this.ctx.currentTime;
    f.cancelScheduledValues(t);
    f.setTargetAtTime(this.lidF, t, this.lidF < LID.open ? 0.12 : 0.25);
  }
  /** Turns the music down to depth for a while. */
  dip(depth, secs) {
    const g = this.duck.gain;
    const t = this.ctx.currentTime;
    g.cancelScheduledValues(t);
    g.setTargetAtTime(depth, t, 0.03);
    g.setTargetAtTime(1, t + secs, 0.35);
  }

  /* one note of an instrument; m: the note, t: when, d: seconds, v: loudness */
  note(name, m, t, d, v, to) {
    const base = instBase(name, m);
    const buffer = get(`i:${name}:${base}`, this.must);
    if (!buffer) return;
    const s = this.source(buffer, t, base ? HALF_TONE ** (m - base) : 1);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(v, t);
    if (d) {
      const release = RELEASE[name] || 0.09;
      const end = t + Math.max(0.05, d);
      g.gain.setValueAtTime(v, end);
      g.gain.setTargetAtTime(0, end, release / 3);
      s.stop(end + release * 1.6);
    }
    s.connect(g).connect(to);
    s.onended = () => {
      s.disconnect();
      g.disconnect();
    };
  }
  jingle(kind) {
    if (!this.effects.on) return;
    if (!this.tunes) {
      this.tunes = this.gain(1);
      this.tunes.connect(this.sfx);
      this.tunes.connect(this.gain(0.4)).connect(this.sfxRev);
    }
    const t = this.ctx.currentTime + 0.02;
    playTune(kind, this.chordNow, (name, m, at, d, v) => this.note(name, m, t + at, d, v, this.tunes));
  }

  /* music */
  song(name, { fade = 1.2, wait = 0 } = {}) {
    if (this.cur?.name === name) return;
    const t = this.ctx.currentTime;
    if (this.cur) {
      for (const { gain } of [this.cur.bus, this.cur.rev]) {
        gain.cancelScheduledValues(t);
        gain.setTargetAtTime(0, t, fade / 3);
      }
      this.old.push([this.cur, t + fade * 2 + 4]);
    }
    this.cur = null;
    if (!name) return;
    const s = song(name);
    const [bus, rev] = [this.gain(1), this.gain(1)];
    bus.connect(this.music);
    rev.connect(this.musRev);
    const layers = {};
    const sends = {};
    for (const l of LAYERS) {
      layers[l] = this.gain(0);
      layers[l].connect(bus);
      sends[l] = this.gain(0);
      sends[l].connect(rev);
    }
    const at = t + 0.12 + wait;
    this.cur = { name, s, bars: s.bars, bus, rev, layers, sends, strips: new Map(), bar: 0, at, up: 0, next: [], born: t + wait };
    this.mixLayers(0.01);
    for (const key of [...songKeys(name)].reverse()) want(key, true); // this song's instruments go to the front
  }
  // the channel of one part: volume, stereo position, reverb
  strip(c, p) {
    let s = c.strips.get(p);
    if (s) return s;
    s = this.gain(p.vol * (TRIM[p.i] || 1));
    const side = this.pan(p.pan || 0);
    s.connect(side).connect(c.layers[p.layer]);
    side.connect(this.gain(p.rev ?? 0.22)).connect(c.sends[p.layer]);
    c.strips.set(p, s);
    return s;
  }
  // more of the band joins as the fight heats up
  mixLayers(slow = 0.6) {
    const c = this.cur;
    if (!c) return;
    const k = this.level;
    const loud = CALM.includes(c.name)
      ? { base: 1, lead: 1, perc: 1, high: 1 }
      : { base: 1, lead: 0.72 + 0.28 * k, perc: clamp((k - 0.08) / 0.3, 0, 1), high: clamp((k - 0.35) / 0.35, 0, 1) };
    for (const l of LAYERS) {
      c.layers[l].gain.setTargetAtTime(loud[l], this.ctx.currentTime, slow);
      c.sends[l].gain.setTargetAtTime(loud[l], this.ctx.currentTime, slow);
    }
  }
  intensity(v) {
    const k = clamp(v, 0, 1);
    if (Math.abs(k - this.level) <= 0.06 && !(k === 0 && this.level)) return;
    this.level = k;
    this.mixLayers();
  }
  /** From the next bar: one step higher, faster, and the heavier half of the song. */
  enrage() {
    const c = this.cur;
    if (!c || c.up) return;
    c.up = 1;
    if (!c.s.rage) return;
    c.bars = c.s.rage;
    c.bar = 0;
    c.held = true;
  }
  playBar(c, six) {
    const t = this.ctx.currentTime;
    const b = c.bars[c.bar % c.bars.length];
    for (const e of this.on.music ? b.ev : []) {
      const loose = (Math.random() - 0.5) * (e.p.hits || e.p.notes ? 0.009 : 0.005); // nobody plays exactly on time
      const at = Math.max(t, c.at + e.t * six + loose);
      this.note(e.p.i, e.m ? e.m + c.up : 0, at, e.d * six, e.v * (0.92 + Math.random() * 0.16), this.strip(c, e.p));
    }
    c.next.push([c.at, b.chord]);
    c.at += c.s.spb * six;
    c.bar++;
  }
  /** Writes the music of the next so many seconds. */
  schedule(ahead = 1) {
    const t = this.ctx.currentTime;
    const c = this.cur;
    this.old = this.old.filter(([o, end]) => {
      if (t < end) return true;
      o.bus.disconnect();
      o.rev.disconnect();
      return false;
    });
    if (!c) return;
    if (!c.bar && !c.held) {
      // hold the first bar until the instruments are ready, four seconds at most
      if (!this.must && t < c.born + 4 && [...songKeys(c.name)].some(k => !has(k))) {
        c.at = Math.max(c.at, t + 0.3);
        return;
      }
      c.held = true;
    }
    if (c.at < t - 0.05) c.at = t + 0.08; // woke up late: carry on from the next bar instead of rushing
    const six = 15 / (c.s.bpm * (c.up ? RAGE_SPEED : 1)); // seconds of a sixteenth
    while (c.at < t + ahead) this.playBar(c, six);
    while (c.next.length && c.next[0][0] <= t + 0.05) {
      const chord = c.next.shift()[1];
      this.chordNow = { root: (chord.root + (SONGS[c.name].shift || 0) + c.up) % 12, iv: chord.iv };
    }
  }

  /* ambience */
  ambience(mood) {
    this.mood = mood;
    this.setLoops();
    this.goTo(AIR[mood]?.cave ? 'cave' : 'village');
    for (const [sound, , first] of CALLS) this.next[sound] = this.ctx.currentTime + first;
  }
  setLoops() {
    const air = AIR[this.mood] || AIR.day;
    for (const name of LOOP_NAMES) this.tune(name, air[name] || 0);
  }
  /** Brings a loop to a loudness. */
  tune(name, v, slow = 1.5) {
    let l = this.loops[name];
    if (!l) {
      if (v < 0.002) return;
      const buffer = get(`l:${name}`, this.must);
      if (!buffer) return;
      const g = this.gain(0);
      this.source(buffer, this.ctx.currentTime, 1, true).connect(g).connect(this.air);
      l = this.loops[name] = { g, v: 0 };
    }
    if (Math.abs(l.v - v) <= 0.002) return;
    l.v = v;
    l.g.gain.setTargetAtTime(v, this.ctx.currentTime, slow);
  }
  /** A few times per second: the fountain gets louder when you are near, and animals call. */
  life() {
    if (!this.mood) return;
    const t = this.ctx.currentTime;
    const { ear } = this.effects;
    const air = AIR[this.mood] || AIR.day;
    this.setLoops();
    this.tune('water', air.cave ? 0 : 0.17 / (1 + (Math.hypot(ear.x, ear.z) / 5) ** 2), 0.3);
    for (const [sound, setting, , wide] of CALLS) {
      const every = air[setting];
      if (!every || t < this.next[sound]) continue;
      this.next[sound] = t + every * (0.4 + Math.random() * 1.3);
      this.play(sound, { x: ear.x + (Math.random() - 0.5) * wide, z: ear.z + 5 });
    }
  }
}
