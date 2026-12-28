// The instruments of the band: { d: seconds, z: semitones per sample, make(sr, hz) }. Drums ignore the pitch.
import { ad, bell, filt, phasor, ring, saw, sine, sweep, wh, TAU } from './tools.js';

const { sin, exp, min, max, tanh, floor, random, pow } = Math;

function string(sr, hz, bright, t60, pos) {
  // plucked string (Karplus-Strong)
  const P = sr / hz - 0.5,
    N = floor(P),
    fr = P - N,
    buf = new Float32Array(N + 2),
    L = N + 2,
    ex = new Float32Array(N + 2);
  let l = 0,
    m = 0;
  for (let i = 0; i < N; i++) {
    l += (wh() - l) * bright;
    ex[i] = l;
    m += l;
  }
  const k = max(1, floor(N * pos));
  m /= N;
  for (let i = 0; i < N; i++) buf[i] = ex[i] - m - (i >= k ? ex[i - k] - m : 0);
  const g = pow(0.001, 1 / (hz * t60));
  let w = N,
    y1 = 0;
  return () => {
    const r = (w - N + L) % L,
      r2 = (r - 1 + L) % L,
      y = buf[r] * (1 - fr) + buf[r2] * fr,
      o = (y + y1) * 0.5 * g;
    y1 = y;
    buf[w] = o;
    w = (w + 1) % L;
    return y;
  };
}
const partials = (hz, list, dec) =>
  ring(
    list.map(([m, a]) => [hz * m, a]),
    dec,
  );
const INST = {
  lute: {
    d: 1.5,
    z: 4,
    make: (sr, hz) => {
      const a = string(sr, hz, 0.55, 1.9, 0.17),
        b = string(sr, hz * 1.0016, 0.45, 1.7, 0.13),
        f = filt(sr),
        c = filt(sr);
      return t => {
        const s = a() + b() * 0.7;
        return s + f(s, 210, 1.4, 1) * 0.7 + c(wh(), 1800, 1, 1) * ad(t, 0.001, 0.006) * 0.25;
      };
    },
  },
  harp: {
    d: 2.4,
    z: 4,
    make: (sr, hz) => {
      const a = string(sr, hz, 0.22, 3.2, 0.4),
        f = filt(sr);
      return t => {
        const s = a();
        return s + f(s, 320, 1, 1) * 0.5 + sin(TAU * hz * t) * exp(-t / 0.7) * 0.16;
      };
    },
  },
  bass: {
    d: 1.4,
    z: 4,
    make: (sr, hz) => {
      const a = string(sr, hz, 0.3, 1.7, 0.22),
        l = filt(sr);
      return t => tanh(l(a() * 1.4 + sin(TAU * hz * t) * exp(-t / 0.5) * 0.7, 1500, 0.8, 0) * 1.3);
    },
  },
  flute: {
    d: 2.6,
    z: 3,
    make: (sr, hz) => {
      const o = phasor(sr),
        f = filt(sr),
        g = filt(sr);
      return t => {
        const v = min(1, max(0, t - 0.22) / 0.3),
          p = TAU * o(hz * (1 + 0.0055 * v * sin(TAU * 5.1 * t) - 0.02 * exp(-t / 0.018))),
          e = min(1, t / 0.055) * (1 + 0.1 * v * sin(TAU * 5.1 * t)),
          n = wh();
        return (
          (sin(p) + 0.42 * sin(2 * p) + 0.16 * sin(3 * p) + 0.07 * sin(4 * p) + 0.03 * sin(5 * p)) * e +
          f(n, hz * 2, 3, 1) * 0.1 * e +
          g(n, 3400, 1, 1) * 0.35 * ad(t, 0.01, 0.03)
        );
      };
    },
  },
  fiddle: {
    d: 2.6,
    z: 3,
    make: (sr, hz) => {
      const o = saw(sr),
        a = filt(sr),
        b = filt(sr),
        c = filt(sr),
        l = filt(sr);
      return t => {
        const v = min(1, max(0, t - 0.16) / 0.25),
          s = o(hz * (1 + 0.0075 * v * sin(TAU * 5.7 * t) - 0.012 * exp(-t / 0.03))) + wh() * (0.05 + 0.35 * exp(-t / 0.025));
        return (
          l(s * 0.4 + a(s, 290, 2.5, 1) * 0.7 + b(s, 520, 3, 1) * 0.6 + c(s, 2600, 1.8, 1) * 0.7, 5200, 0.8, 0) *
          min(1, t / 0.05) *
          (1 + 0.14 * v * sin(TAU * 5.7 * t + 0.6))
        );
      };
    },
  },
  strings: {
    d: 4.4,
    z: 4,
    sr: 32000,
    make: (sr, hz) => {
      const o = [0.9958, 0.9987, 1.0013, 1.0045].map((d, i) => [saw(sr, i * 0.23), d]),
        l = filt(sr),
        b = filt(sr);
      return t => {
        let s = 0;
        for (let i = 0; i < 4; i++) s += o[i][0](hz * o[i][1] * (1 + 0.003 * sin(TAU * (4.6 + i * 0.4) * t + i)));
        return l(s * 0.3 + b(s, 480, 1.5, 1) * 0.2, 700 + hz * 3.2, 0.7, 0) * min(1, t / 0.22);
      };
    },
  },
  spic: {
    d: 0.4,
    z: 4,
    sr: 32000,
    make: (sr, hz) => {
      const a = saw(sr),
        b = saw(sr, 0.4),
        c = saw(sr, 0.7),
        l = filt(sr);
      return t =>
        l((a(hz * 0.997) + b(hz) + c(hz * 1.004)) * 0.35 + wh() * 0.5 * exp(-t / 0.012), 500 + 3800 * exp(-t / 0.07), 1, 0) *
        ad(t, 0.007, 0.1);
    },
  },
  choir: {
    d: 4.4,
    z: 4,
    sr: 32000,
    make: (sr, hz) => {
      const o = [0.994, 1, 1.0055].map((d, i) => [saw(sr, i * 0.3), d]),
        a = filt(sr),
        b = filt(sr),
        c = filt(sr),
        l = filt(sr);
      return t => {
        let s = 0;
        for (let i = 0; i < 3; i++) s += o[i][0](hz * o[i][1] * (1 + 0.006 * sin(TAU * (4.9 + i * 0.5) * t + i * 2)));
        s += wh() * 0.12;
        return l(a(s, 640, 5, 1) + b(s, 1080, 7, 1) * 0.6 + c(s, 2650, 8, 1) * 0.3 + s * 0.05, 4000, 0.7, 0) * min(1, t / 0.28);
      };
    },
  },
  brass: {
    d: 2.4,
    z: 3,
    sr: 32000,
    make: (sr, hz) => {
      const a = saw(sr),
        b = saw(sr, 0.5),
        l = filt(sr);
      return t => {
        const e = min(1, t / 0.045),
          br = exp(-t / 0.35),
          v = 1 + 0.004 * min(1, t) * sin(TAU * 5 * t) - 0.02 * exp(-t / 0.02);
        return tanh(l((a(hz * v) + b(hz * 1.003 * v)) * 0.6, 420 + hz * (2.2 + 4 * br) * e, 1, 0) * 1.5) * e;
      };
    },
  },
  bell: {
    d: 1.9,
    z: 4,
    make: (sr, hz) => {
      const p = partials(
        hz,
        [
          [1, 1],
          [2.004, 0.4],
          [4.07, 0.3],
          [6.9, 0.12],
        ],
        0.75,
      );
      return t => p(t) * min(1, t * 400);
    },
  },
  marimba: {
    d: 0.7,
    z: 4,
    make: (sr, hz) => {
      const p = partials(
          hz,
          [
            [1, 1],
            [3.93, 0.28],
            [9.4, 0.1],
          ],
          0.2,
        ),
        f = filt(sr);
      return t => p(t) * min(1, t * 500) + f(wh(), 1400, 1, 1) * ad(t, 0.001, 0.006) * 0.4;
    },
  },
  // drums ignore pitch
  doum: {
    d: 0.6,
    make: sr => {
      const o = sine(sr),
        f = filt(sr);
      return t => tanh((o(sweep(150, 64, t / 0.07)) * ad(t, 0.002, 0.15) + f(wh(), 900, 0.8, 0) * ad(t, 0.001, 0.014)) * 1.6);
    },
  },
  tek: {
    d: 0.2,
    make: sr => {
      const f = filt(sr),
        o = sine(sr);
      return t => f(wh(), 2500, 1.4, 1) * ad(t, 0.001, 0.028) * 1.5 + o(sweep(480, 330, t / 0.03)) * ad(t, 0.001, 0.03) * 0.6;
    },
  },
  taiko: {
    d: 1.3,
    make: sr => {
      const o = sine(sr),
        p = sine(sr),
        f = filt(sr);
      return t =>
        tanh(
          (o(sweep(128, 58, t / 0.09)) * ad(t, 0.002, 0.3) +
            p(sweep(210, 101, t / 0.06)) * ad(t, 0.002, 0.09) * 0.5 +
            f(wh(), sweep(2600, 300, t / 0.06), 0.8, 0) * ad(t, 0.001, 0.03)) *
            1.9,
        );
    },
  },
  tom: {
    d: 0.7,
    make: sr => {
      const o = sine(sr),
        f = filt(sr);
      return t => tanh((o(sweep(230, 118, t / 0.07)) * ad(t, 0.002, 0.15) + f(wh(), 1500, 0.8, 0) * ad(t, 0.001, 0.018)) * 1.6);
    },
  },
  snare: {
    d: 0.35,
    make: sr => {
      const o = sine(sr),
        f = filt(sr),
        g = filt(sr);
      return t =>
        o(sweep(290, 185, t / 0.03)) * ad(t, 0.001, 0.05) * 0.8 +
        f(wh(), 1900, 0.7, 1) * ad(t, 0.001, 0.075) * 1.2 +
        g(wh(), 6000, 0.7, 2) * ad(t, 0.001, 0.05) * 0.5;
    },
  },
  shaker: {
    d: 0.12,
    make: sr => {
      const f = filt(sr);
      return t => f(wh(), 6400, 1.2, 1) * bell(t, 0.03, 0.018);
    },
  },
  tamb: {
    d: 0.4,
    make: sr => {
      const f = filt(sr),
        m = ring(
          [
            [5230, 1],
            [6890, 0.9],
            [8420, 0.8],
            [10100, 0.6],
          ],
          0.12,
        );
      return t => f(wh(), 7600, 0.9, 2) * ad(t, 0.002, 0.035) + m(t) * 0.22;
    },
  },
  crash: {
    d: 2.6,
    make: sr => {
      const f = filt(sr),
        g = filt(sr),
        m = ring(
          [
            [3170, 1],
            [4410, 0.9],
            [5870, 0.8],
            [7230, 0.7],
          ],
          0.9,
        );
      return t => f(wh(), 5200, 0.7, 2) * ad(t, 0.002, 0.45) + g(wh(), 2600, 1, 1) * ad(t, 0.002, 0.12) * 0.7 + m(t) * 0.07;
    },
  },
  riser: {
    d: 2.0,
    make: sr => {
      const f = filt(sr);
      return t => f(wh(), sweep(900, 7500, t / 1.9), 1, 1) * min(1, t / 1.9) ** 2.6 * (t < 1.9 ? 1 : exp((1.9 - t) / 0.02));
    },
  },
};

// for the boss songs
// overdrive, then the dull box of a guitar speaker
const amp = sr => {
  const inL = filt(sr);
  const cab = filt(sr);
  const body = filt(sr);
  return (x, drive) => {
    const y = tanh(inL(x, 90, 0.7, 2) * drive);
    return cab(y, 3600, 0.9, 0) + body(y, 420, 1.2, 1) * 0.5;
  };
};

const HEAVY_INST = {
  // a power chord is built in: root, fifth and octave
  guitar: {
    d: 3.6,
    z: 3,
    sr: 32000,
    make(sr, hz) {
      const v = [1, 1.4983, 2, 1.004].map((k, i) => [saw(sr, i * 0.21), hz * k]);
      const out = amp(sr);
      return t => out(v.reduce((s, [o, f]) => s + o(f), 0) * 0.4 * (0.75 + 0.25 * exp(-t / 0.8)), 7) * min(1, t / 0.012);
    },
  },
  // the same, damped with the palm
  chug: {
    d: 0.34,
    z: 3,
    sr: 32000,
    make(sr, hz) {
      const v = [1, 1.4983, 2].map((k, i) => [saw(sr, i * 0.3), hz * k]);
      const out = amp(sr);
      const l = filt(sr);
      return t =>
        out(
          l(v.reduce((s, [o, f]) => s + o(f), 0) * 0.5 + wh() * 0.5 * exp(-t / 0.006), 380 + 2600 * exp(-t / 0.035), 0.9, 0),
          8,
        ) * ad(t, 0.003, 0.085);
    },
  },
  organ: {
    d: 3.8,
    z: 4,
    sr: 32000,
    make(sr, hz) {
      const pipes = [
        [0.5, 0.5],
        [1, 1],
        [1.4983, 0.28],
        [2, 0.7],
        [3, 0.4],
        [4, 0.36],
        [6, 0.18],
        [8, 0.16],
      ].map(([k, a], i) => [sine(sr, i * 0.13), hz * k * (1 + (random() - 0.5) * 0.002), a]);
      const f = filt(sr);
      return t => {
        let s = 0;
        for (const [o, hzs, a] of pipes) if (hzs < 9000) s += o(hzs) * a;
        return s * min(1, t / 0.03) * (1 + 0.05 * sin(TAU * 5.6 * t)) + f(wh(), 2600, 1.5, 1) * 0.5 * exp(-t / 0.02);
      };
    },
  },
  cembalo: {
    d: 1.6,
    z: 4,
    make(sr, hz) {
      const a = string(sr, hz, 0.95, 1.5, 0.09);
      const b = string(sr, hz * 2.002, 0.9, 1.1, 0.11);
      const h = filt(sr);
      return t => h(a() + b() * 0.5, 320, 0.7, 2) + wh() * 0.2 * exp(-t / 0.002);
    },
  },
  kick: {
    d: 0.35,
    make(sr) {
      const o = sine(sr);
      const f = filt(sr);
      return t =>
        tanh((o(sweep(190, 47, t / 0.055)) * ad(t, 0.001, 0.1) + f(wh(), 3400, 1.2, 1) * ad(t, 0.0005, 0.006) * 1.1) * 2.2);
    },
  },
  hat: {
    d: 0.12,
    make(sr) {
      const f = filt(sr);
      const g = filt(sr);
      return t => f(wh(), 8200, 0.9, 2) * ad(t, 0.001, 0.022) + g(wh(), 5600, 3, 1) * ad(t, 0.001, 0.012) * 0.5;
    },
  },
  anvil: {
    d: 1.1,
    make(sr) {
      const m = ring(
        [
          [1210, 1],
          [1874, 0.8],
          [2960, 0.7],
          [4130, 0.5],
          [5870, 0.35],
        ],
        0.3,
      );
      const f = filt(sr);
      return t => m(t) * 0.4 * min(1, t * 900) + f(wh(), 3000, 0.9, 1) * ad(t, 0.0005, 0.012);
    },
  },
};

export const INSTRUMENTS = { ...INST, ...HEAVY_INST };
