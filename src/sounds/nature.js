// Animals of the night, and the endless loops behind everything.
import { bell, filt, saw, sin, sine, throat, wh, rnd, max, min, tanh, TAU } from './tools.js';

const far = { group: 'world', gap: 0 };
export const NATURE = {
  bird: {
    ...far,
    secs: 0.9,
    takes: 6,
    vol: 0.069,
    wobble: 0.12,
    reverb: 0.5,
    make(sr) {
      const o = sine(sr);
      const n = 2 + Math.floor(Math.random() * 4);
      const hz = 2300 + Math.random() * 1700;
      const up = Math.random() < 0.5 ? 1 : -1;
      const trill = Math.random() < 0.4 ? 260 : 0;
      const each = 0.11 + Math.random() * 0.07;
      return t => {
        const i = Math.floor(t / each);
        const u = t - i * each;
        if (i >= n) return 0;
        const f = hz * (1 + up * 0.22 * (u / each) + 0.07 * (i % 2)) + trill * sin(u * 260);
        return o(f) * sin(Math.PI * min(1, u / (each * 0.72))) ** 2;
      };
    },
  },
  owl: {
    ...far,
    secs: 1.7,
    vol: 0.11,
    wobble: 0.04,
    reverb: 0.7,
    make(sr) {
      const o = sine(sr);
      const f = filt(sr);
      return t => {
        const e = bell(t, 0.22, 0.1) * 0.8 + bell(t, 0.95, 0.24);
        return o(372 + 22 * bell(t, 0.95, 0.2) + 14 * bell(t, 0.22, 0.1) + 3 * sin(t * 40)) * e + f(wh(), 500, 2, 1) * e * 0.1;
      };
    },
  },
  // far away in the demon realm somebody calls
  moan: {
    ...far,
    secs: 2.6,
    takes: 4,
    vol: 0.11,
    wobble: 0.15,
    reverb: 0.9,
    make(sr) {
      const th = throat(sr);
      const hz = 120 + Math.random() * 130;
      const bend = Math.random() < 0.5 ? 0.25 : -0.2;
      return t =>
        tanh(
          th(hz * (1 + bend * bell(t, 1.1, 0.6)) + 3 * sin(t * 31), 460 + 240 * bell(t, 1.1, 0.6), 1000, 2400, 0.15, 0.6) * 1.4,
        ) * bell(t, 1.15, 0.5);
    },
  },
};

// crossfaded at the seam
export const LOOPS = {
  wind: {
    secs: 7,
    make(sr) {
      const f = filt(sr);
      const g = filt(sr);
      return t => {
        const a = 0.6 + 0.4 * sin((TAU * t) / 7) * sin((TAU * 2 * t) / 7 + 1);
        return f(wh(), 330 + 260 * a, 0.9, 1) * a + g(wh(), 1500 + 700 * a, 0.7, 1) * a * a * 0.22;
      };
    },
  },
  rain: {
    secs: 5,
    make(sr) {
      const f = filt(sr);
      const g = filt(sr);
      const h = filt(sr);
      let e = 0;
      return () => {
        if (rnd() < 0.004) e = 0.4 + rnd() * 0.6;
        e *= 0.994;
        return f(wh(), 5200, 0.5, 1) * 0.34 + g(wh(), 1300, 0.5, 1) * 0.2 + h(wh(), 2600, 1.6, 1) * e * 0.5;
      };
    },
  },
  water: {
    secs: 4,
    make(sr) {
      const f = filt(sr);
      const g = filt(sr);
      const o = sine(sr);
      let hz = 900;
      let e = 0;
      return () => {
        if (rnd() < 0.0007) {
          hz = 500 + rnd() * 1300;
          e = 0.5 + rnd() * 0.5;
        }
        e *= 0.9988;
        hz *= 1.00006;
        return f(wh(), 1500, 0.6, 1) * 0.5 + g(wh(), 5200, 0.7, 1) * 0.18 + o(hz) * e * 0.2;
      };
    },
  },
  crickets: {
    secs: 3.6,
    make(sr) {
      const o = sine(sr);
      const p = sine(sr);
      return t => {
        const a = (t % 0.9) / 0.9;
        const b = ((t + 0.37) % 1.2) / 1.2;
        const q = max(0, sin(TAU * 27 * t));
        return (
          o(4350) * (a < 0.45 ? sin((Math.PI * a) / 0.45) : 0) * q * 0.7 +
          p(3890) * (b < 0.35 ? sin((Math.PI * b) / 0.35) : 0) * q * 0.4
        );
      };
    },
  },
  // the ground of the demon realm: fire far below, and a tone that never stops
  abyss: {
    secs: 8,
    make(sr) {
      const f = filt(sr);
      const g = filt(sr);
      const l = filt(sr);
      const o = saw(sr);
      const p = saw(sr, 0.5);
      let pop = 0;
      return t => {
        const a = 0.7 + 0.3 * sin((TAU * t) / 8) * sin((TAU * 3 * t) / 8 + 1);
        if (rnd() < 14 / sr) pop = 0.5 + rnd();
        pop *= 0.997;
        return (
          f(wh(), 190 + 90 * a, 1, 1) * 1.2 * a +
          g(wh(), 1300, 1.4, 1) * pop * 0.25 +
          l(o(73.5) + p(110.25), 260 + 120 * a, 1.6, 0) * 0.22
        );
      };
    },
  },
};
