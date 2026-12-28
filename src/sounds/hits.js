// Blows that land. Two sounds play together: what is hit (hit…) and what it is hit with (edge…).
import {
  ad,
  after,
  bell,
  bubble,
  debris,
  filt,
  flames,
  knock,
  layers,
  sine,
  snap,
  sweep,
  throat,
  thump,
  vary,
  wh,
  whoosh,
  rnd,
  sin,
  tanh,
  TAU,
  BONE,
  STONE,
  STEEL,
  PLATE,
  SHELL,
  GLASS,
  WOOD,
} from './tools.js';

const hit = { group: 'foes', gap: 40, wobble: 0.1, reverb: 0.05, most: 5, stack: 2 };

export const HITS = {
  hitFlesh: {
    ...hit,
    secs: 0.26,
    takes: 6,
    vol: 0.76,
    make(sr) {
      const wet = filt(sr);
      const k = vary(0.15);
      const body = thump(sr, 290, 105, { drop: 0.02, long: 0.05, drive: 2.2 });
      const slap = snap(sr, 1500, 0.009);
      const crack = snap(sr, 3600, 0.003, 1.2);
      return t =>
        body(t) * 1.15 +
        slap(t) * 1.5 +
        crack(t) * 1.6 +
        wet(wh(), sweep(1900 * k, 500, t / 0.07), 2.4, 1) * ad(t - 0.008, 0.004, 0.028) * 1.3;
    },
  },
  hitSlime: {
    ...hit,
    secs: 0.3,
    takes: 6,
    vol: 0.38,
    make(sr) {
      const wet = filt(sr);
      const k = vary(0.2);
      const pops = [0.012, 0.05, 0.095].map(at => after(at * vary(0.3), bubble(sr, 380 * k * vary(0.3), 0.03)));
      const slap = snap(sr, 1100, 0.012);
      const body = thump(sr, 230, 120, { long: 0.04, drive: 1.5 });
      return t => {
        let s = slap(t) * 0.8 + body(t) * 0.5;
        for (const p of pops) s += p(t) * 0.55;
        return s + wet(wh(), (700 + 900 * bell(t, 0.05, 0.04)) * k, 4, 1) * ad(t, 0.004, 0.05) * 0.9;
      };
    },
  },
  hitBone: {
    ...hit,
    secs: 0.24,
    takes: 6,
    vol: 0.51,
    make: sr =>
      layers(
        [1.1, knock(sr, BONE)],
        [0.7, after(0.016 * vary(0.4), knock(sr, BONE, { low: 1.25 }))],
        [0.45, snap(sr, 4200, 0.003)],
        [0.8, thump(sr, 250, 118, { drop: 0.02, long: 0.045 })],
        [0.4, debris(sr, BONE, { n: 5, span: 0.12, low: 1.4 })],
      ),
  },
  hitStone: {
    ...hit,
    secs: 0.34,
    takes: 6,
    vol: 0.5,
    make: sr =>
      layers(
        [1.2, knock(sr, STONE, { hard: 0.0006 })],
        [0.6, snap(sr, 3000, 0.004)],
        [0.75, thump(sr, 220, 95, { drop: 0.02, long: 0.05 })],
        [0.6, after(0.02, debris(sr, STONE, { n: 8, span: 0.2, low: 1.7 }))],
      ),
  },
  // wings and leather
  hitBat: {
    ...hit,
    secs: 0.24,
    takes: 5,
    vol: 0.54,
    make(sr) {
      const skin = filt(sr);
      const squeak = sine(sr);
      const k = vary(0.15);
      const slap = snap(sr, 2300, 0.007);
      const body = thump(sr, 380, 170, { drop: 0.015, long: 0.025 });
      return t =>
        slap(t) +
        body(t) * 0.9 +
        skin(wh(), 1300, 1.5, 1) * ad(t - 0.01, 0.004, 0.04) * (0.5 + 0.5 * sin(t * 260)) * 0.7 +
        squeak((3100 - 6000 * t) * k + 260 * sin(t * 420)) * ad(t - 0.01, 0.01, 0.028) * 0.13;
    },
  },
  // a blade through cold air: hardly anything is there
  hitGhost: {
    ...hit,
    secs: 0.42,
    takes: 5,
    vol: 0.38,
    reverb: 0.3,
    make(sr) {
      const air = whoosh(sr, 500, 2400, t => ad(t, 0.012, 0.06), { q: 3 });
      const o = sine(sr);
      const p = sine(sr);
      const k = vary(0.1);
      const slap = snap(sr, 1900, 0.006);
      return t =>
        air(t) * 1.2 +
        slap(t) * 0.6 +
        (o(sweep(620, 380, t / 0.2) * k) + p(sweep(655, 390, t / 0.2) * k)) * ad(t, 0.01, 0.09) * 0.22;
    },
  },
  // the hard back of a spider
  hitShell: {
    ...hit,
    secs: 0.24,
    takes: 6,
    vol: 0.58,
    make: sr =>
      layers(
        [1.3, knock(sr, SHELL)],
        [0.6, debris(sr, SHELL, { n: 7, span: 0.07 })],
        [0.95, thump(sr, 250, 115, { drop: 0.02, long: 0.045 })],
        [0.35, after(0.02, wetPart(sr))],
      ),
  },
  // armour plates
  hitPlate: {
    ...hit,
    secs: 0.5,
    takes: 5,
    vol: 0.41,
    reverb: 0.12,
    make: sr =>
      layers(
        [0.7, knock(sr, PLATE)],
        [0.6, snap(sr, 3800, 0.003)],
        [0.6, thump(sr, 210, 110, { drop: 0.02, long: 0.04 })],
        [0.25, knock(sr, STEEL, { long: 0.5 })],
      ),
  },
};
function wetPart(sr) {
  const f = filt(sr);
  return t => f(wh(), 900, 3, 1) * ad(t, 0.004, 0.03);
}

const edge = { group: 'hero', gap: 40, wobble: 0.08, reverb: 0.05, most: 4, stack: 1 };
export const EDGES = {
  // a cut: bright, short, falling
  edgeBlade: {
    ...edge,
    secs: 0.24,
    takes: 6,
    vol: 0.42,
    make(sr) {
      const cut = filt(sr);
      const steel = knock(sr, STEEL, { low: 1.2, long: 0.45, hard: 0.0006 });
      const k = vary(0.12);
      return t => cut(wh(), sweep(7200, 2300, t / 0.06) * k, 1.3, 1) * ad(t, 0.0015, 0.024) * 1.5 + steel(t) * 0.2;
    },
  },
  edgePoint: {
    ...edge,
    secs: 0.18,
    takes: 6,
    vol: 0.44,
    make: sr =>
      layers(
        [1, snap(sr, 2700, 0.005)],
        [0.7, knock(sr, WOOD, { low: 1.9, hard: 0.0006 })],
        [0.5, after(0.007, snap(sr, 5200, 0.004))],
      ),
  },
  edgeBlunt: {
    ...edge,
    secs: 0.36,
    takes: 5,
    vol: 0.52,
    make: sr =>
      layers(
        [1.1, thump(sr, 240, 72, { drop: 0.03, long: 0.075, drive: 3 })],
        [0.8, snap(sr, 1300, 0.01)],
        [0.4, knock(sr, PLATE, { low: 0.8, long: 0.4 })],
      ),
  },
  edgeFire: {
    ...edge,
    secs: 0.4,
    takes: 4,
    vol: 0.44,
    make(sr) {
      const fire = flames(sr, { low: 500, high: 3400, crackle: 90 });
      return t => fire(bell(t, 0.03, 0.05)) * ad(t, 0.006, 0.08);
    },
  },
  edgeZap: {
    ...edge,
    secs: 0.24,
    takes: 5,
    vol: 0.35,
    make(sr) {
      const f = filt(sr);
      const g = filt(sr);
      let on = 1;
      return t => {
        if (rnd() < 260 / sr) on = rnd() < 0.5 ? 0.1 : 1;
        return (f(wh(), 4300, 0.8, 1) * 1.2 + g(wh(), 1500, 3, 1)) * on * ad(t, 0.0006, 0.04);
      };
    },
  },
  edgeIce: {
    ...edge,
    secs: 0.4,
    takes: 5,
    vol: 0.2,
    reverb: 0.2,
    make: sr =>
      layers([0.5, knock(sr, GLASS)], [0.7, debris(sr, GLASS, { n: 6, span: 0.14, low: 1.1 })], [0.6, snap(sr, 5200, 0.004)]),
  },
  // the hit that counts double: steel, a crack and weight
  crit: {
    ...edge,
    secs: 0.6,
    takes: 4,
    gap: 80,
    vol: 0.72,
    reverb: 0.2,
    keep: true,
    make(sr) {
      const steel = knock(sr, STEEL, { low: 0.95, long: 1.6, hard: 0.0005 });
      const crack = snap(sr, 3300, 0.008);
      const second = after(0.028, snap(sr, 5200, 0.005));
      const body = thump(sr, 330, 78, { drop: 0.03, long: 0.08, drive: 3 });
      const air = whoosh(sr, 900, 4200, t => ad(t, 0.004, 0.05), { q: 1.6 });
      return t => steel(t) * 0.42 + crack(t) * 1.1 + second(t) * 0.7 + body(t) + air(t) * 0.35;
    },
  },
};

const death = { group: 'foes', gap: 50, wobble: 0.1, reverb: 0.14, most: 4 };
/** The full stop behind a death: a short, dull knock. */
const end = (sr, at = 0) => after(at, thump(sr, 250, 82, { drop: 0.03, long: 0.06, drive: 2.5 }));
/** A cry: pitch and the two mouth resonances over time. */
function cry(sr, hz, open, shut, long, { growl = 0.35, breath = 0.15 } = {}) {
  const th = throat(sr);
  const k = vary(0.14);
  return t => {
    const q = t / long;
    const f = i => open[i] + (shut[i] - open[i]) * Math.min(1, q);
    return th(Math.max(55, hz(q) * k), f(0), f(1), 2900, growl, breath) * ad(t, 0.01, long * 0.42);
  };
}

export const DEATHS = {
  dieSlime: {
    ...death,
    secs: 0.6,
    takes: 5,
    vol: 0.48,
    make(sr) {
      const burst = filt(sr);
      const swell = bubble(sr, 210, 0.05);
      const drops = Array.from({ length: 7 }, () => after(0.05 + 0.3 * rnd(), bubble(sr, 500 + 900 * rnd(), 0.018)));
      const slap = snap(sr, 1300, 0.014);
      return t => {
        let s =
          swell(t) * 0.7 + slap(t) * 0.8 + burst(wh(), sweep(3200, 420, t / 0.18), 1.5, 1) * ad(t - 0.02, 0.004, 0.06) * 1.3;
        for (const d of drops) s += d(t) * 0.35;
        return s;
      };
    },
  },
  dieGoblin: {
    ...death,
    secs: 0.5,
    takes: 6,
    vol: 0.42,
    make: sr =>
      layers(
        [1, cry(sr, q => 300 + 230 * bell(q, 0.12, 0.14) - 120 * q, [900, 1900], [430, 1000], 0.34)],
        [0.5, end(sr, 0.13)],
        [0.4, snap(sr, 1700, 0.008)],
      ),
  },
  dieBeast: {
    ...death,
    secs: 0.6,
    takes: 5,
    vol: 0.41,
    make: sr =>
      layers(
        [1, cry(sr, q => 250 + 330 * bell(q, 0.08, 0.1) - 110 * q, [760, 1500], [380, 900], 0.36, { growl: 0.6, breath: 0.3 })],
        [0.6, end(sr, 0.17)],
        [0.4, snap(sr, 1400, 0.01)],
      ),
  },
  dieBat: {
    ...death,
    secs: 0.42,
    takes: 5,
    vol: 0.29,
    make(sr) {
      const o = sine(sr);
      const m = sine(sr);
      const wings = filt(sr);
      const k = vary(0.16);
      const slap = snap(sr, 2100, 0.008);
      const stop = end(sr, 0.12);
      return t =>
        o(k * (sweep(2900, 1100, t / 0.22) + 420 * m(64))) * ad(t, 0.006, 0.07) * 0.4 +
        wings(wh(), 1100, 1.2, 1) * (0.5 + 0.5 * sin(t * 170)) * ad(t, 0.01, 0.09) * 1.1 +
        slap(t) * 0.8 +
        stop(t) * 0.35;
    },
  },
  dieBone: {
    ...death,
    secs: 0.95,
    takes: 5,
    vol: 0.46,
    make: sr =>
      layers(
        [1.2, knock(sr, BONE, { low: 0.8 })],
        [1.2, debris(sr, BONE, { n: 20, span: 0.55 })],
        [0.4, after(0.12, debris(sr, WOOD, { n: 7, span: 0.4, low: 1.5 }))],
        [0.6, end(sr)],
        [0.5, snap(sr, 3400, 0.005)],
      ),
  },
  dieShell: {
    ...death,
    secs: 0.6,
    takes: 4,
    vol: 0.47,
    make(sr) {
      const hiss = filt(sr);
      const cracks = layers(
        [1.4, knock(sr, SHELL, { low: 0.8 })],
        [1.2, debris(sr, SHELL, { n: 14, span: 0.2 })],
        [0.6, end(sr)],
      );
      return t => cracks(t) + hiss(wh(), sweep(5200, 1700, t / 0.35), 2.2, 1) * ad(t - 0.02, 0.02, 0.12) * 0.5;
    },
  },
  // a breath that comes apart
  dieGhost: {
    ...death,
    secs: 1.1,
    takes: 4,
    vol: 0.34,
    reverb: 0.4,
    make(sr) {
      const a = throat(sr);
      const air = whoosh(sr, 420, 2800, t => ad(t, 0.05, 0.22), { q: 3 });
      const k = vary(0.12);
      const slap = snap(sr, 1700, 0.008);
      return t =>
        a(sweep(520, 210, t / 0.7) * k + 12 * sin(TAU * 7 * t), 700, 1500, 2900, 0.1, 0.7) * ad(t, 0.04, 0.24) * 0.8 +
        air(t) * 0.9 +
        slap(t) * 0.5;
    },
  },
  // a small fire that goes out
  dieFire: {
    ...death,
    secs: 0.7,
    takes: 4,
    vol: 0.62,
    make(sr) {
      const fire = flames(sr, { low: 300, high: 3800, crackle: 90 });
      const yell = cry(sr, q => 520 + 260 * bell(q, 0.1, 0.1) - 300 * q, [900, 2100], [600, 1300], 0.24, {
        growl: 0.5,
        breath: 0.4,
      });
      const stop = end(sr, 0.05);
      return t => fire(bell(t, 0.05, 0.12)) * ad(t, 0.01, 0.16) * 1.1 + yell(t) * 0.6 + stop(t) * 0.5;
    },
  },
  // a big body: the groan, then the ground
  dieBrute: {
    ...death,
    secs: 1.15,
    takes: 4,
    gap: 90,
    vol: 0.77,
    keep: true,
    make(sr) {
      const groan = cry(sr, q => 128 + 46 * bell(q, 0.1, 0.12) - 50 * q, [700, 1250], [340, 760], 0.62, {
        growl: 0.6,
        breath: 0.25,
      });
      const fall = after(
        0.4,
        layers(
          [1, thump(sr, 190, 62, { drop: 0.05, long: 0.13, drive: 3 })],
          [0.7, snap(sr, 700, 0.02)],
          [0.5, debris(sr, STONE, { n: 9, span: 0.25, low: 1.2 })],
        ),
      );
      return t => tanh(groan(t) * 2.2) * 0.62 + fall(t) * 0.95;
    },
  },
};
