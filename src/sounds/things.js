// Things in the world and on the screen: portals, warnings, loot, people, menus.
import {
  ad,
  after,
  bell,
  bubble,
  clacks,
  filt,
  flames,
  glow,
  hold,
  knock,
  layers,
  min,
  max,
  mix,
  modes,
  ring,
  saw,
  sin,
  sine,
  snap,
  sweep,
  tanh,
  throat,
  thump,
  twinkle,
  vary,
  wh,
  whoosh,
  rnd,
  PLATE,
  SHELL,
  STEEL,
  TAU,
  WOOD,
} from './tools.js';

const world = { group: 'world', gap: 80, wobble: 0.06, reverb: 0.2, most: 4 };

export const THINGS = {
  // the air tears, and something steps out
  portal: {
    ...world,
    secs: 0.95,
    takes: 4,
    gap: 130,
    vol: 0.28,
    reverb: 0.28,
    make(sr) {
      const f = filt(sr);
      const o = glow(sr, 0.03, 3);
      const pop = after(0.64, layers([1, bubble(sr, 190, 0.05)], [0.7, snap(sr, 1500, 0.012)]));
      const k = vary(0.12);
      return t => {
        const e = min(1, t / 0.62) ** 2 * (t < 0.62 ? 1 : Math.exp((0.62 - t) / 0.03));
        return (f(wh(), sweep(260, 2700, t / 0.62) * k, 3, 1) * 1.4 + o(sweep(110, 330, t / 0.62) * k) * 0.6) * e + pop(t) * 0.8;
      };
    },
  },
  portalBig: {
    ...world,
    secs: 2.1,
    vol: 0.86,
    gap: 300,
    wobble: 0,
    reverb: 0.4,
    keep: true,
    wide: true,
    make(sr) {
      const f = filt(sr);
      const o = saw(sr);
      const p = saw(sr, 0.4);
      const l = filt(sr);
      const th = throat(sr);
      const open = after(
        1.35,
        layers(
          [1.2, thump(sr, 220, 58, { drop: 0.07, long: 0.2, drive: 4 })],
          [1, snap(sr, 1300, 0.02)],
          [0.8, whoosh(sr, 400, 2600, t => ad(t, 0.01, 0.16))],
        ),
      );
      return t => {
        const q = t / 1.35;
        const e = min(1, q) ** 2 * (t < 1.35 ? 1 : Math.exp((1.35 - t) / 0.05));
        return (
          (f(wh(), sweep(180, 3000, q), 2.5, 1) * 1.4 +
            l(o(sweep(73, 147, q)) + p(sweep(74, 220, q)), sweep(300, 2200, q), 1.4, 0) * 0.5 +
            th(sweep(110, 185, q), 520, 1150, 2500, 0.2, 0.6) * 0.5) *
            e +
          open(t)
        );
      };
    },
  },
  // rises to a peak exactly when the hit lands: made to be stretched
  warn: {
    ...world,
    secs: 1,
    gap: 150,
    wobble: 0,
    vol: 0.41,
    reverb: 0.12,
    keep: true,
    make(sr) {
      const o = saw(sr);
      const p = saw(sr, 0.3);
      const l = filt(sr);
      const air = filt(sr);
      return t => {
        const q = min(1, t / 0.95);
        const e = min(1, t / 0.7) ** 1.5 * (t < 0.95 ? 1 : Math.exp((0.95 - t) / 0.01));
        return (
          (l(o(sweep(147, 294, q)) + p(sweep(155.6, 311, q)), sweep(420, 3000, q), 1.8, 0) *
            (0.7 + 0.3 * sin(TAU * t * mix(6, 16, t))) +
            air(wh(), sweep(1100, 4800, q), 3, 1) * 0.6 * q) *
          e
        );
      };
    },
  },
  // buckles, leather and steel
  equip: {
    ...world,
    secs: 0.9,
    takes: 3,
    vol: 0.44,
    group: 'hero',
    make: sr =>
      layers(
        [0.9, whoosh(sr, 1500, 5600, t => bell(t, 0.09, 0.045), { q: 2.6 })],
        [0.6, after(0.13, knock(sr, STEEL, { long: 1.8 }))],
        [0.5, after(0.13, knock(sr, PLATE, { low: 1.3 }))],
        [0.6, after(0.13, thump(sr, 230, 110, { long: 0.04 }))],
        [0.3, clacks(4, 0.1, () => knock(sr, WOOD, { low: 2 }))],
      ),
  },
  // a lid of old wood with iron on it
  chest: {
    ...world,
    secs: 1.2,
    takes: 2,
    vol: 0.68,
    make: sr =>
      layers(
        [1, knock(sr, WOOD, { low: 0.8, long: 1.6 })],
        [0.5, knock(sr, PLATE, { low: 1.2 })],
        [0.8, after(0.3, knock(sr, WOOD, { low: 0.65, long: 1.5 }))],
        [0.5, creak(sr)],
        [0.1, after(0.3, twinkle(9, 0.5, [1175, 1480, 1760, 2349], 0.16))],
      ),
  },
  coins: {
    ...world,
    secs: 0.7,
    takes: 4,
    gap: 100,
    vol: 0.44,
    make: sr =>
      clacks(6, 0.35, () =>
        knock(
          sr,
          [
            [3100, 1, 0.09],
            [4730, 0.8, 0.07],
            [7200, 0.5, 0.04],
          ],
          { wild: 0.1, hard: 0.0004 },
        ),
      ),
  },
  // a grain of light; ui/sound.js lets it climb while you gather many
  cell: {
    ...world,
    secs: 0.4,
    takes: 2,
    gap: 35,
    wobble: 0,
    vol: 0.13,
    reverb: 0.3,
    group: 'hero',
    make: () => {
      const a = ring(
        [
          [1174.7, 1],
          [2349, 0.45],
          [4710, 0.14],
        ],
        0.1,
      );
      return t => a(t) * min(1, t * 500);
    },
  },
  heart: {
    ...world,
    secs: 0.6,
    takes: 3,
    vol: 0.29,
    group: 'hero',
    make(sr) {
      const pop = bubble(sr, 330, 0.04);
      const notes = [740, 1174.7].map((hz, i) =>
        after(
          0.03 + i * 0.07,
          ring(
            [
              [hz, 1],
              [hz * 2, 0.3],
            ],
            0.16,
          ),
        ),
      );
      return t => pop(t) * 0.7 + (notes[0](t) + notes[1](t)) * 0.4;
    },
  },
  // the lid of a cursed chest: voices sinking
  curse: {
    ...world,
    secs: 2.3,
    vol: 0.64,
    gap: 400,
    wobble: 0,
    reverb: 0.45,
    keep: true,
    wide: true,
    make(sr) {
      const a = throat(sr);
      const b = throat(sr);
      const air = filt(sr);
      const o = sine(sr);
      return t => {
        const e = hold(t, 0.1, 1.15, 0.3);
        const hz = 233 * Math.exp(-t * 0.42);
        return (
          tanh((a(hz, 560, 1200, 2600, 0.5, 0.5) + b(hz * 1.414, 470, 980, 2400, 0.6, 0.4)) * e * 1.3) * 0.6 +
          tanh(o(hz / 2) * 2) * e * 0.22 +
          air(wh(), sweep(3800, 500, t / 1.5), 2, 1) * e * 0.5
        );
      };
    },
  },
  firework: {
    ...world,
    secs: 1.5,
    takes: 4,
    gap: 60,
    vol: 0.42,
    reverb: 0.35,
    make(sr) {
      const body = layers([1, thump(sr, 260, 70, { drop: 0.04, long: 0.09, drive: 3 })], [0.9, snap(sr, 1700, 0.012)]);
      const sparks = modes(sr, [
        [3700, 1, 0.003],
        [5600, 0.9, 0.002],
        [7900, 0.6, 0.002],
      ]);
      return t => body(t) + sparks(rnd() < (900 * ad(t - 0.1, 0.06, 0.3)) / sr ? wh() * 3 : 0) * ad(t - 0.1, 0.05, 0.4);
    },
  },
  thunder: {
    ...world,
    secs: 3.6,
    takes: 2,
    gap: 900,
    vol: 0.51,
    reverb: 0.3,
    wide: true,
    make(sr) {
      const f = filt(sr);
      const g = filt(sr);
      const tear = filt(sr);
      const rolls = Array.from({ length: 8 }, () => [Math.random() * 1.8, 0.35 + Math.random() * 0.65]);
      return t => {
        let e = 0;
        for (const [at, v] of rolls) e += v * ad(t - at, 0.03, 0.3);
        return (
          (f(wh(), 170 + 420 * Math.exp(-t / 0.4), 0.9, 1) * 2 + g(wh(), 420, 0.8, 1) * 0.6) * e +
          tear(wh(), sweep(3800, 900, t / 0.2), 0.8, 1) * ad(t, 0.004, 0.1)
        );
      };
    },
  },

  /* people */
  scream: {
    ...world,
    secs: 1.6,
    vol: 0.59,
    gap: 400,
    wobble: 0.02,
    reverb: 0.35,
    keep: true,
    make(sr) {
      const a = throat(sr);
      const air = filt(sr);
      let shake = 0;
      return t => {
        shake += (wh() - shake) * 0.01;
        const e = hold(t, 0.035, 0.95, 0.13);
        const hz = 560 + 320 * bell(t, 0.26, 0.2) + 16 * sin(t * 36) - 170 * max(0, t - 0.6);
        return tanh(a(hz * (1 + shake * 0.5), 980, 1750, 3100, 0.35, 0.4) * 1.6) * e * 0.75 + air(wh(), 3400, 2, 1) * e * 0.16;
      };
    },
  },
  // a square full of people who are glad
  cheer: {
    ...world,
    secs: 3.2,
    vol: 0.66,
    gap: 400,
    wobble: 0.04,
    reverb: 0.35,
    keep: true,
    wide: true,
    takes: 2,
    make(sr) {
      const people = Array.from({ length: 11 }, () => ({
        voice: throat(sr),
        hz: 140 + rnd() * 270,
        at: rnd() * 0.7,
        up: 0.7 + rnd() * 0.6,
        long: 1 + rnd() * 0.7,
        lips: vary(0.18),
      }));
      const crowd = filt(sr);
      const claps = clacks(90, 3, () => snap(sr, 1500, 0.006, 1.2));
      return t => {
        let s = 0;
        for (const p of people) {
          const u = t - p.at;
          if (u > 0)
            s +=
              p.voice(p.hz * (1 + 0.4 * bell(u, 0.4, 0.35) * p.up), 700 * p.lips, 1300 * p.lips, 2800, 0.25, 0.4) *
              hold(u, 0.1, p.long, 0.35);
        }
        return tanh(s * 0.45) * 0.7 + crowd(wh(), 1250, 0.7, 1) * 0.35 * bell(t, 1, 0.9) + claps(t) * 0.2;
      };
    },
  },
};
/** Old hinges. */
function creak(sr) {
  const f = filt(sr);
  const o = saw(sr);
  return t => f(o(34 + 40 * bell(t, 0.2, 0.09)), 900 + 700 * bell(t, 0.2, 0.1), 7, 1) * bell(t, 0.18, 0.09) * 1.6;
}

const screen = { group: 'screen', gap: 30, wobble: 0.03, reverb: 0.03 };
export const SCREENS = {
  tap: {
    ...screen,
    secs: 0.14,
    takes: 3,
    vol: 0.24,
    make: sr =>
      layers([1, knock(sr, WOOD, { low: 2.6, wild: 0.04 })], [0.25, ring([[1480, 1]], 0.025)], [0.2, snap(sr, 4200, 0.002)]),
  },
  // the mouse moves onto a card
  hover: {
    ...screen,
    secs: 0.09,
    takes: 3,
    vol: 0.14,
    gap: 40,
    make: sr => layers([1, knock(sr, SHELL, { low: 1.1, wild: 0.05 })], [0.4, ring([[2349, 1]], 0.014)]),
  },
  open: {
    ...screen,
    secs: 0.45,
    takes: 2,
    vol: 0.28,
    gap: 80,
    make(sr) {
      const paper = filt(sr);
      const air = whoosh(sr, 500, 2200, t => bell(t, 0.1, 0.05), { q: 1.6 });
      return t => air(t) + paper(wh(), 3300, 1, 1) * bell(t, 0.09, 0.05) * (0.5 + 0.5 * sin(t * 300)) * 0.8;
    },
  },
  // letters appearing in the dialogue box
  blip: {
    ...screen,
    secs: 0.07,
    takes: 4,
    vol: 0.15,
    gap: 40,
    make: () => {
      const a = ring(
        [
          [587 * vary(0.05), 1],
          [1174, 0.2],
        ],
        0.014,
      );
      return t => a(t) * min(1, t * 900);
    },
  },
};
/** Long, soft glow under a card that is chosen. */
export const BLESS = {
  bless: {
    ...screen,
    secs: 1.6,
    vol: 0.25,
    gap: 200,
    wobble: 0,
    reverb: 0.4,
    make(sr) {
      const v = [440, 587.3, 880].map(hz => [glow(sr, 0.008, 3), hz]);
      const bits = twinkle(14, 0.9, [1175, 1480, 1760, 2349, 2960], 0.17);
      const fire = flames(sr, { low: 300, high: 3000, crackle: 20 });
      return t => {
        let s = 0;
        for (const [o, hz] of v) s += o(hz);
        return s * 0.25 * hold(t, 0.12, 0.5, 0.3) + bits(t) * 0.16 + fire(bell(t, 0.12, 0.12)) * ad(t, 0.05, 0.16) * 0.3;
      };
    },
  },
};
