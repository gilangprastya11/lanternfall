// Explosions, stone, lightning and ice.
import {
  ad,
  after,
  bell,
  debris,
  filt,
  flames,
  knock,
  layers,
  sine,
  snap,
  struck,
  sweep,
  thump,
  twinkle,
  vary,
  walls,
  wh,
  whoosh,
  rnd,
  max,
  min,
  tanh,
  GLASS,
  STEEL,
  STONE,
} from './tools.js';

const world = { group: 'world', gap: 80, wobble: 0.08, reverb: 0.18, most: 4 };

export const BLASTS = {
  boom: {
    ...world,
    secs: 1.1,
    takes: 5,
    gap: 70,
    vol: 0.52,
    make(sr) {
      const body = thump(sr, 260, 62, { drop: 0.05, long: 0.13, drive: 3.5 });
      const front = snap(sr, 1700, 0.012);
      const cloud = filt(sr);
      const fire = flames(sr, { low: 220, high: 2400, crackle: 160 });
      const room = walls(sr, 1.3, 0.35);
      const k = vary(0.15);
      return t =>
        room(
          tanh(body(t) * 1.1 + front(t) * 1.2 + cloud(wh(), sweep(5200, 260, t / 0.3) * k, 0.8, 0) * ad(t, 0.002, 0.11) * 1.5) +
            fire(0.7 * ad(t, 0.05, 0.3)) * ad(t, 0.04, 0.22) * 0.5,
        );
    },
  },
  bigBoom: {
    ...world,
    secs: 2.3,
    takes: 3,
    gap: 150,
    wobble: 0.04,
    vol: 1.17,
    reverb: 0.32,
    keep: true,
    wide: true,
    focus: [0.55, 0.3],
    make(sr) {
      const body = thump(sr, 280, 44, { drop: 0.08, long: 0.3, drive: 4.5 });
      const front = snap(sr, 1500, 0.02);
      const cloud = filt(sr);
      const roll = filt(sr);
      const rocks = after(0.1, debris(sr, STONE, { n: 34, span: 1.1 }));
      const fire = flames(sr, { low: 200, high: 2200, crackle: 200 });
      const room = walls(sr, 2, 0.45);
      return t =>
        room(
          tanh(body(t) * 1.2 + front(t) * 1.4 + cloud(wh(), sweep(6000, 190, t / 0.6), 0.8, 0) * ad(t, 0.002, 0.24) * 1.6) +
            roll(wh(), 210, 1.1, 1) * ad(t, 0.12, 0.5) * 0.9 +
            rocks(t) * 0.5 +
            fire(0.6 * ad(t, 0.1, 0.5)) * ad(t, 0.1, 0.45) * 0.45,
        );
    },
  },
  // something heavy meets the ground
  slam: {
    ...world,
    secs: 0.95,
    takes: 5,
    vol: 0.68,
    make: sr =>
      layers(
        [1.2, thump(sr, 270, 66, { drop: 0.035, long: 0.11, drive: 3.5 })],
        [1, snap(sr, 1100, 0.014)],
        [0.5, snap(sr, 3600, 0.004)],
        [0.9, after(0.018, debris(sr, STONE, { n: 16, span: 0.42 }))],
        [0.6, dust(sr, 0.1)],
      ),
  },
  spikes: {
    ...world,
    secs: 1,
    takes: 3,
    gap: 90,
    vol: 0.6,
    make: sr =>
      layers(
        [1, thump(sr, 230, 84, { drop: 0.03, long: 0.08, drive: 3 })],
        [1.1, debris(sr, STONE, { n: 18, span: 0.2, low: 1.5 })],
        [0.55, knock(sr, STEEL, { low: 0.8, long: 1.4, hard: 0.002 })],
        [0.4, debris(sr, GLASS, { n: 9, span: 0.45, low: 0.8 })],
        [0.8, whoosh(sr, 500, 3400, t => ad(t, 0.02, 0.05), { q: 1.8 })],
      ),
  },
  rock: {
    ...world,
    secs: 0.5,
    takes: 5,
    vol: 0.39,
    make: sr =>
      layers(
        [1.2, knock(sr, STONE)],
        [1, debris(sr, STONE, { n: 9, span: 0.18, low: 1.3 })],
        [0.4, thump(sr, 210, 110, { long: 0.04 })],
        [0.3, dust(sr, 0.05)],
      ),
  },
  // lightning: the crack, the tearing, and the roll behind it
  zap: {
    ...world,
    secs: 1.4,
    takes: 5,
    vol: 0.56,
    reverb: 0.28,
    make(sr) {
      const tear = filt(sr);
      const bite = filt(sr);
      const roll = filt(sr);
      const front = snap(sr, 3800, 0.007);
      const body = thump(sr, 320, 90, { drop: 0.02, long: 0.09, drive: 3 });
      const again = 0.05 + 0.05 * rnd();
      let on = 1;
      return t => {
        if (rnd() < 300 / sr) on = rnd() < 0.55 ? 0.08 : 1;
        const e = ad(t, 0.0008, 0.05) + 0.6 * ad(t - again, 0.0008, 0.06);
        return (
          tanh(front(t) * 1.3 + body(t) * 1.2 + (tear(wh(), 2900, 0.7, 1) * 1.8 + bite(wh(), 6800, 0.9, 1) * 0.7) * on * e) +
          roll(wh(), sweep(900, 170, t / 0.6), 0.9, 1) * ad(t, 0.02, 0.28) * 0.9
        );
      };
    },
  },
  frost: {
    ...world,
    secs: 0.6,
    takes: 5,
    gap: 200,
    vol: 0.21,
    reverb: 0.3,
    make: sr =>
      layers(
        [0.16, twinkle(7, 0.2, [2349, 2794, 3520, 4186, 4699, 5588], 0.07)],
        [0.4, knock(sr, GLASS, { low: 0.9 })],
        [0.5, crackle(sr)],
      ),
  },
  // ice breaks apart
  shatter: {
    ...world,
    secs: 0.8,
    takes: 4,
    vol: 0.34,
    reverb: 0.25,
    make: sr =>
      layers(
        [0.8, knock(sr, GLASS, { low: 0.7, long: 0.7 })],
        [0.9, debris(sr, GLASS, { n: 24, span: 0.4 })],
        [0.7, snap(sr, 4600, 0.006)],
        [0.5, thump(sr, 260, 130, { long: 0.04 })],
      ),
  },
  // something falls out of the sky
  incoming: {
    ...world,
    secs: 0.95,
    takes: 3,
    vol: 0.37,
    make(sr) {
      const f = filt(sr);
      const o = sine(sr);
      const fire = flames(sr, { low: 260, high: 1900, crackle: 50 });
      const k = vary(0.1);
      return t => {
        const e = min(1, t / 0.85) ** 2 * (t < 0.88 ? 1 : max(0, 1 - (t - 0.88) / 0.05));
        return (
          (f(wh(), sweep(2600, 700, t / 0.9) * k, 3, 1) * 1.2 + o(sweep(1250, 430, t / 0.9) * k) * 0.16 + fire(0.6) * 0.6) * e
        );
      };
    },
  },
  // the hole in the air pulls everything in
  gravity: {
    ...world,
    secs: 1.3,
    takes: 2,
    gap: 200,
    vol: 0.38,
    reverb: 0.3,
    make(sr) {
      const f = filt(sr);
      const o = sine(sr);
      const p = sine(sr);
      return t => {
        const e = bell(t, 0.42, 0.3);
        const hz = sweep(330, 72, t / 1);
        return tanh((o(hz) + 0.8 * p(hz * 1.02)) * 1.5) * e * 0.55 + f(wh(), sweep(2200, 260, t / 0.9), 3.5, 1) * e * 1.3;
      };
    },
  },
};
/** Dust and small grains thrown up. */
function dust(sr, at) {
  const f = filt(sr);
  return t => f(wh(), sweep(2600, 700, t / 0.4), 0.8, 1) * ad(t, at * 0.4, 0.1);
}
function crackle(sr) {
  const f = struck(
    sr,
    [
      [4100, 1, 0.004],
      [6700, 0.8, 0.003],
    ],
    0.0005,
  );
  const list = [f, after(0.03 + 0.03 * rnd(), struck(sr, [[5200, 1, 0.004]], 0.0005))];
  return t => list[0](t) + list[1](t);
}
