// Building blocks for sounds. A recipe returns a function that gives one sample at a time, so long sounds can be
// made in small slices. t is the time in seconds, sr the number of samples per second.
const { sin, cos, exp, min, max, abs, pow, tan, tanh, random, sqrt, floor, PI } = Math;
export const TAU = PI * 2;

/* ---------- noise and shapes ---------- */
let seed = 22222;
/** Fast random number from 0 to 1. */
export const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
/** White noise. */
export const wh = () => rnd() * 2 - 1;
/** Quick rise in a seconds, then a fall that is down to a third after d seconds. */
export const ad = (t, a, d) => (t < 0 ? 0 : t < a ? t / a : exp((a - t) / d));
/** A smooth hill around c. */
export const bell = (t, c, w) => exp(-(((t - c) / w) ** 2));
/** Rises in a, stays until b, then falls. */
export const hold = (t, a, b, d) => (t < 0 ? 0 : t < a ? t / a : t < b ? 1 : exp((b - t) / d));
export const mix = (a, b, k) => a + (b - a) * (k < 0 ? 0 : k > 1 ? 1 : k);
/** Like mix, for pitches. */
export const sweep = (a, b, k) => a * pow(b / a, k < 0 ? 0 : k > 1 ? 1 : k);
/** A random number around 1: vary(0.1) is 0.9 to 1.1. */
export const vary = k => 1 + (random() * 2 - 1) * k;
/** Starts a layer later. */
export const after = (at, f) => t => (t < at ? 0 : f(t - at));
/** Adds layers: [loudness, layer], … */
export const layers =
  (...list) =>
  t => {
    let s = 0;
    for (const [v, f] of list) s += v * f(t);
    return s;
  };

/* ---------- filters and tones ---------- */
/** Filter: mode 0 lets the low part through, 1 a band around f, 2 the high part. */
export function filt(sr) {
  let a = 0;
  let b = 0;
  return (x, f, q, mode) => {
    const g = tan((PI * min(f, sr * 0.45)) / sr);
    const k = 1 / q;
    const a1 = 1 / (1 + g * (g + k));
    const a2 = g * a1;
    const v3 = x - b;
    const v1 = a1 * a + a2 * v3;
    const v2 = b + a2 * a + g * a2 * v3;
    a = 2 * v1 - a;
    b = 2 * v2 - b;
    return mode === 0 ? v2 : mode === 1 ? v1 * k : x - k * v1 - v2;
  };
}
export function phasor(sr, p = 0) {
  return f => {
    p += f / sr;
    if (p >= 1) p -= 1;
    return p;
  };
}
export function sine(sr, p = 0) {
  const o = phasor(sr, p);
  return f => sin(TAU * o(f));
}
/** A buzzing tone without harsh digital edges. */
export function saw(sr, p = 0) {
  return f => {
    const d = f / sr;
    p += d;
    if (p >= 1) p -= 1;
    let y = 2 * p - 1;
    if (p < d) {
      const x = p / d;
      y -= x + x - x * x - 1;
    } else if (p > 1 - d) {
      const x = (p - 1) / d;
      y -= x * x + x + x + 1;
    }
    return y;
  };
}
/** Pure partials that fade out: [[hz, loudness], …]. Clean, for bells and magic. */
export const ring = (parts, dec) => t => {
  let s = 0;
  for (let i = 0; i < parts.length; i++) s += sin(TAU * parts[i][0] * t) * parts[i][1] * exp(-t / (dec / (1 + i * 0.55)));
  return s;
};

/* ---------- things that are struck ---------- */
/** A body that rings when something is sent into it: [[hz, loudness, seconds], …]. */
export function modes(sr, parts) {
  const m = parts.map(([hz, loud, secs]) => {
    const r = exp(-1 / (sr * secs));
    const w = (TAU * min(hz, sr * 0.45)) / sr;
    return { a: 2 * r * cos(w), b: -r * r, g: loud * sin(w), y1: 0, y2: 0 };
  });
  return x => {
    let s = 0;
    for (const q of m) {
      const y = x * q.g + q.a * q.y1 + q.b * q.y2;
      q.y2 = q.y1;
      q.y1 = y;
      s += y;
    }
    return s;
  };
}
/** Hits such a body once. hard: length of the blow in seconds; short is hard and bright, long is soft and dull. */
export function struck(sr, parts, hard = 0.001) {
  const body = modes(sr, parts);
  const force = 1 / sqrt((hard * sr) / 6);
  return t => body(t < hard * 9 ? wh() * exp(-t / hard) * force : 0);
}
// the same material is never exactly the same size
const sized = (list, wild) => {
  const k = vary(wild);
  return list.map(([hz, loud, secs]) => [hz * k * vary(0.03), loud * vary(0.35), secs * vary(0.2)]);
};
/* what things are made of */
export const BONE = [
  [780, 1, 0.022],
  [1390, 0.8, 0.018],
  [2240, 0.6, 0.012],
  [3650, 0.35, 0.007],
];
export const STONE = [
  [240, 0.8, 0.03],
  [610, 1, 0.022],
  [1480, 0.7, 0.014],
  [3100, 0.45, 0.008],
];
export const WOOD = [
  [210, 1, 0.04],
  [540, 0.7, 0.026],
  [1160, 0.45, 0.014],
  [2350, 0.2, 0.007],
];
export const STEEL = [
  [1130, 0.6, 0.16],
  [2090, 1, 0.2],
  [3370, 0.8, 0.15],
  [4810, 0.65, 0.11],
  [6930, 0.5, 0.07],
  [9100, 0.3, 0.04],
];
export const PLATE = [
  [412, 0.9, 0.16],
  [873, 1, 0.2],
  [1490, 0.8, 0.16],
  [2310, 0.6, 0.12],
  [3780, 0.45, 0.08],
  [6100, 0.3, 0.05],
];
export const SHELL = [
  [640, 1, 0.012],
  [1750, 0.9, 0.009],
  [3300, 0.8, 0.006],
  [5200, 0.5, 0.004],
];
export const GLASS = [
  [2350, 1, 0.12],
  [3870, 0.8, 0.1],
  [5510, 0.7, 0.07],
  [7900, 0.5, 0.05],
];
/** One blow on a material. low: 0.5 is twice as big. */
export const knock = (sr, material, { low = 1, wild = 0.12, hard = 0.0008, long = 1 } = {}) =>
  struck(
    sr,
    sized(material, wild).map(([hz, loud, secs]) => [hz * low, loud, secs * long]),
    hard,
  );
/** Pieces that fall and tumble: many small blows, close together at first. */
export function debris(sr, material, { n = 12, span = 0.5, low = 1, wild = 0.4 } = {}) {
  const kinds = [0, 1, 2].map(() =>
    modes(
      sr,
      sized(material, wild).map(([hz, loud, secs]) => [hz * low, loud, secs]),
    ),
  );
  const hits = Array.from({ length: n }, (_, i) => ({
    at: floor(span * pow(random(), 1.5) * sr),
    v: (0.3 + 0.7 * random()) * (random() < 0.5 ? -1 : 1),
    k: i % 3,
  })).sort((a, b) => a.at - b.at);
  let next = 0;
  let i = 0;
  const x = [0, 0, 0];
  return () => {
    x[0] = x[1] = x[2] = 0;
    while (next < n && hits[next].at <= i) {
      const h = hits[next++];
      x[h.k] += h.v * exp(-h.at / sr / span) * 2.4;
    }
    i++;
    return kinds[0](x[0]) + kinds[1](x[1]) + kinds[2](x[2]);
  };
}

/* ---------- whole layers ---------- */
/** The weight of a blow: a drop in pitch, driven so that small speakers can play it too. */
export function thump(sr, from, to, { drop = 0.04, long = 0.08, drive = 2 } = {}) {
  const o = sine(sr);
  const k = vary(0.06);
  return t => {
    const e = ad(t, 0.0015, long);
    return tanh(o(k * (to + (from - to) * exp(-t / drop))) * drive * (0.35 + 0.65 * e)) * e;
  };
}
/** The snap at the front of a blow. */
export function snap(sr, hz, long = 0.006, q = 0.8) {
  const f = filt(sr);
  const k = vary(0.12);
  return t => (t > long * 12 ? 0 : f(wh(), hz * k, q, 1) * ad(t, 0.0004, long) * 1.6);
}
/** A bubble that bursts: a tone that climbs quickly. */
export function bubble(sr, hz, long) {
  const o = sine(sr);
  return t => (t > long * 8 ? 0 : o(hz * (1 + 1.6 * min(1, t / (long * 3)))) * ad(t, 0.003, long));
}
/** Air that is torn by something fast. path(t): 0 to 1, how near it is; from/to: pitch far away and near. */
export function whoosh(sr, from, to, path, { q = 1.4, air = 0.2, flutter = 0 } = {}) {
  const f = filt(sr);
  const g = filt(sr);
  const h = filt(sr);
  const k = vary(0.1);
  let slow = 0;
  return t => {
    const p = path(t);
    if (p < 0.002) return 0;
    slow += (wh() - slow) * 0.006; // the air is never quite even
    const hz = sweep(from, to, p) * k * (1 + slow * 3);
    const n = wh();
    const shake = flutter ? 1 - flutter * (0.5 + 0.5 * sin(TAU * 34 * t)) : 1;
    return (f(n, hz, q, 1) * 1.5 + g(n, hz * 2.3, q * 1.4, 1) * 0.7 + h(n, 6500, 0.7, 2) * air * p) * p ** 1.5 * shake;
  };
}
/** The roar of fire: a rumble, hissing gas and crackling. */
export function flames(sr, { low = 320, high = 2600, crackle = 40 } = {}) {
  const f = filt(sr);
  const g = filt(sr);
  const wood = modes(sr, [
    [1900, 1, 0.004],
    [3300, 0.9, 0.003],
    [5600, 0.7, 0.002],
  ]);
  let slow = 0;
  return open => {
    slow += (wh() - slow) * 0.002;
    const n = wh();
    const crack = rnd() < crackle / sr ? wh() * 1.8 : 0;
    const lick = 1 + slow * 14;
    return f(n, sweep(low, high, open) * max(0.4, lick), 0.8, 0) * lick + g(n, 4200, 0.7, 1) * 0.22 * open + wood(crack) * open;
  };
}
/** A throat: a buzzing source through three resonances of the mouth, with growl and breath. */
export function throat(sr) {
  const o = saw(sr);
  const o2 = saw(sr, 0.4);
  const a = filt(sr);
  const b = filt(sr);
  const c = filt(sr);
  const g = sine(sr);
  let j = 0;
  return (f, f1, f2, f3, growl, breath) => {
    j += (wh() - j) * 0.004;
    const ff = f * (1 + j * 1.6);
    const s = (o(ff) + o2(ff * 1.007)) * 0.5 * (1 - growl * (0.5 + 0.5 * g(f < 120 ? 27 : 48))) + wh() * breath;
    return a(s, f1, 6, 1) + b(s, f2, 8, 1) * 0.7 + c(s, f3, 9, 1) * 0.35;
  };
}
/** The chest behind a big voice, without the part that is too low to hear: goes around a finished voice. */
export function chest(sr) {
  const low = filt(sr);
  const body = filt(sr);
  const edge = filt(sr);
  return (x, drive = 2.5) => {
    const y = tanh(low(x, 75, 0.8, 2) * drive);
    return y * 0.55 + body(y, 240, 1.1, 1) * 0.6 + edge(y, 1900, 0.9, 1) * 0.6;
  };
}
/** The first echoes from walls nearby: makes a sound bigger without blurring it. */
export function walls(sr, size = 1, wet = 0.35) {
  const gaps = [0.0113, 0.0197, 0.0311, 0.0427].map(s => floor(s * size * sr));
  const len = gaps[3] + 1;
  const buf = new Float32Array(len);
  const dull = filt(sr);
  let i = 0;
  return x => {
    let s = 0;
    for (let k = 0; k < 4; k++) s += buf[(i - gaps[k] + len) % len] * (1 - k * 0.17) * (k & 1 ? -1 : 1);
    const back = dull(s, 2600, 0.7, 0) * wet;
    buf[i] = x + back * 0.45;
    i = (i + 1) % len;
    return x + back;
  };
}
/** Small lights: short pure tones, one after the other. scale: pitches to choose from. */
export function twinkle(n, span, scale, dec = 0.09) {
  const list = Array.from({ length: n }, (_, i) => ({
    at: (span * (i + random() * 0.8)) / n,
    hz: scale[floor(random() * scale.length)] * vary(0.004),
    v: 0.4 + 0.6 * random(),
  }));
  return t => {
    let s = 0;
    for (const { at, hz, v } of list) {
      const u = t - at;
      if (u > 0 && u < dec * 7) s += sin(TAU * hz * u) * exp(-u / dec) * v * min(1, u * 700);
    }
    return s;
  };
}
/** Several voices of one tone a little apart: a wide, glowing sound. */
export function glow(sr, spread = 0.006, n = 4) {
  const o = Array.from({ length: n }, (_, i) => [sine(sr, random()), 1 + spread * (i - (n - 1) / 2)]);
  return hz => {
    let s = 0;
    for (const [f, d] of o) s += f(hz * d);
    return s / n;
  };
}
/** Many small sounds spread over a time: make(i) gives each. */
export function clacks(n, span, make) {
  const ev = Array.from({ length: n }, (_, i) => [span * pow(random(), 1.3), make(i), 0.4 + random() * 0.6]);
  return t => {
    let s = 0;
    for (const [at, f, v] of ev) if (t > at && t < at + 0.25) s += f(t - at) * v;
    return s;
  };
}
export { abs, floor, max, min, random, sin, tanh, exp, sqrt, pow };
