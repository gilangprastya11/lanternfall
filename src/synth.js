// Turns the recipes in sounds/ into samples, a slice at a time, so the game keeps running while a sound is made.
import { SFX } from './sounds/index.js';
import { LOOPS } from './sounds/nature.js';
import { INSTRUMENTS } from './sounds/instruments.js';
import { wh } from './sounds/tools.js';

const RATE = 44100;
const SEAM = 0.5; // seconds over which the end of a loop runs into its start
const LOWEST = 38; // Hz. What is below only eats power: hardly any speaker plays it
const PEAK = 0.9;
const midiHz = m => 440 * 2 ** ((m - 69) / 12);

export const SOURCES = { s: SFX, l: LOOPS, i: INSTRUMENTS };
/** The sample an instrument uses for note m: one sample serves a few notes. */
export function instBase(name, m) {
  const { z } = INSTRUMENTS[name];
  return z ? Math.round(m / z) * z : 0;
}

// takes away everything below LOWEST, and any constant offset
function clean(data, sr) {
  const k = Math.exp((-2 * Math.PI * LOWEST) / sr);
  let x1 = 0;
  let y1 = 0;
  for (let i = 0; i < data.length; i++) {
    const x = Math.abs(data[i]) < 1e3 ? data[i] : 0;
    y1 = k * (y1 + x - x1);
    x1 = x;
    data[i] = y1;
  }
}
function closeLoop(data, n, seam) {
  for (let i = 0; i < seam; i++) {
    const k = i / seam;
    data[i] = data[i] * Math.sqrt(k) + data[n + i] * Math.sqrt(1 - k);
  }
  return data.slice(0, n);
}

/** One sound to be made. key: 's:name:take', 'l:name' or 'i:name:note'. */
export class Job {
  constructor(key) {
    const [kind, name, v] = key.split(':');
    const def = SOURCES[kind]?.[name];
    if (!def) throw new Error('unknown sound ' + key);
    this.key = key;
    this.kind = kind;
    this.sr = def.sr || RATE;
    this.n = Math.floor((def.secs || def.d) * this.sr);
    this.seam = kind === 'l' ? Math.floor(this.sr * SEAM) : 0;
    this.fn = kind === 'i' ? def.make(this.sr, midiHz(+v)) : def.make(this.sr);
    this.data = new Float32Array(this.n + this.seam);
    this.i = 0;
  }
  /** Works until that moment (performance.now()). Returns true when finished. */
  run(until) {
    const { data, fn, sr } = this;
    while (this.i < data.length) {
      const end = Math.min(data.length, this.i + 1024);
      for (let i = this.i; i < end; i++) data[i] = fn(i / sr);
      this.i = end;
      if (performance.now() > until) break;
    }
    return this.i >= data.length;
  }
  samples() {
    let { data } = this;
    const { n, seam, sr } = this;
    if (this.kind === 's') clean(data, sr);
    if (seam) data = closeLoop(data, n, seam);
    let top = 1e-6;
    for (let i = 0; i < n; i++) {
      if (!(Math.abs(data[i]) < 1e3)) data[i] = 0;
      top = Math.max(top, Math.abs(data[i]));
    }
    const gain = PEAK / top;
    const fade = seam ? 0 : Math.floor(sr * 0.02);
    for (let i = 0; i < n; i++) data[i] *= i > n - fade ? (gain * (n - i)) / fade : gain;
    return data;
  }
}

export function toBuffer(data, sr) {
  const b = new AudioBuffer({ length: data.length, numberOfChannels: 1, sampleRate: sr });
  b.copyToChannel(data, 0);
  return b;
}

/** Echo of a place: stereo noise that gets darker as it fades. long: seconds, dark: 0 to 1. */
export function reverbBuffer(ctx, { long = 0.42, dark = 0.55, gap = 0.014, secs = 2.1 } = {}) {
  const sr = ctx.sampleRate;
  const n = Math.floor(sr * secs);
  const b = ctx.createBuffer(2, n, sr);
  const start = Math.floor(sr * gap);
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c);
    let l = 0;
    for (let i = start; i < n; i++) {
      const t = (i - start) / sr;
      l += (wh() - l) * (0.75 * Math.exp(-t / dark) + 0.07);
      d[i] = l * Math.exp(-t / long) * (t < 0.01 ? t / 0.01 : 1);
    }
  }
  return b;
}
