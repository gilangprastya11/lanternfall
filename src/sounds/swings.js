// Weapons moving through the air. What they hit is in hits.js.
import {
  ad,
  after,
  bell,
  filt,
  flames,
  knock,
  layers,
  saw,
  sine,
  snap,
  struck,
  sweep,
  thump,
  vary,
  wh,
  whoosh,
  twinkle,
  STEEL,
  WOOD,
  GLASS,
  min,
  tanh,
} from './tools.js';

const pass = (at, wide) => t => bell(t, at, wide * (t < at ? 1 : 1.35)); // comes fast, leaves slower
/** The blade sings a little when it is swung. */
const sing = (sr, low, long = 1) => {
  const m = knock(sr, STEEL, { low, long, hard: 0.003 });
  return t => m(t) * min(1, t * 60);
};
const swing = { group: 'hero', gap: 60, wobble: 0.07, reverb: 0.1 };

export const SWINGS = {
  // a wide, heavy blade
  swingSword: {
    ...swing,
    secs: 0.42,
    takes: 5,
    vol: 0.39,
    make: sr =>
      layers(
        [1.2, whoosh(sr, 190, 1350, pass(0.1, 0.055))],
        [0.35, whoosh(sr, 800, 3900, pass(0.085, 0.03), { q: 2 })],
        [0.09, after(0.05, sing(sr, 1.05))],
      ),
  },
  // thin and quick
  swingKatana: {
    ...swing,
    secs: 0.34,
    takes: 5,
    vol: 0.33,
    make: sr =>
      layers(
        [1, whoosh(sr, 900, 5200, pass(0.06, 0.03), { q: 2.4 })],
        [0.5, whoosh(sr, 420, 2100, pass(0.07, 0.035))],
        [0.14, after(0.03, sing(sr, 1.6, 1.3))],
      ),
  },
  // a long, hollow sweep
  swingScythe: {
    ...swing,
    secs: 0.62,
    takes: 4,
    vol: 0.39,
    make: sr =>
      layers(
        [1.2, whoosh(sr, 200, 1300, pass(0.17, 0.085), { flutter: 0.25 })],
        [0.5, whoosh(sr, 1100, 3800, pass(0.19, 0.06), { q: 3 })],
        [0.12, after(0.12, sing(sr, 0.8, 1.6))],
      ),
  },
  // round and round
  swingAxe: {
    ...swing,
    secs: 0.6,
    takes: 4,
    vol: 0.42,
    make: sr =>
      layers(
        [1.3, whoosh(sr, 170, 1150, pass(0.12, 0.06))],
        [0.9, whoosh(sr, 170, 950, pass(0.3, 0.07))],
        [0.3, whoosh(sr, 700, 3000, pass(0.12, 0.035))],
        [0.07, after(0.08, sing(sr, 0.7))],
      ),
  },
  // iron on a long handle
  swingHammer: {
    ...swing,
    secs: 0.5,
    takes: 4,
    gap: 80,
    vol: 0.42,
    make: sr =>
      layers(
        [1.5, whoosh(sr, 120, 720, pass(0.17, 0.08), { air: 0.12 })],
        [0.35, whoosh(sr, 500, 1900, pass(0.17, 0.045))],
        [0.25, after(0.01, knock(sr, WOOD, { low: 0.8, hard: 0.003 }))],
      ),
  },
  swingDagger: {
    ...swing,
    secs: 0.18,
    takes: 6,
    gap: 50,
    vol: 0.31,
    wobble: 0.1,
    make: sr =>
      layers(
        [1, whoosh(sr, 1300, 5200, pass(0.04, 0.02), { q: 2 })],
        [0.45, whoosh(sr, 500, 2300, pass(0.045, 0.022))],
        [0.1, after(0.02, sing(sr, 1.9, 0.5))],
      ),
  },
  swingSpear: {
    ...swing,
    secs: 0.36,
    takes: 4,
    vol: 0.42,
    make: sr =>
      layers(
        [1.1, whoosh(sr, 480, 3300, t => ad(t, 0.045, 0.05), { q: 2 })],
        [0.6, whoosh(sr, 200, 1000, pass(0.05, 0.04))],
        [0.12, after(0.03, sing(sr, 1.25))],
        [0.2, knock(sr, WOOD, { low: 1.4, hard: 0.002 })],
      ),
  },
  chakram: {
    ...swing,
    secs: 0.6,
    takes: 4,
    vol: 0.42,
    make: sr =>
      layers(
        [1, whoosh(sr, 700, 3600, t => ad(t, 0.05, 0.13) * (0.62 + 0.38 * Math.sin(t * 150)), { q: 2.2 })],
        [0.2, sing(sr, 1.45, 2)],
      ),
  },
  // the string, the wood that gives, and the arrow leaving
  bow: {
    ...swing,
    secs: 0.42,
    takes: 5,
    vol: 0.45,
    make: sr =>
      layers(
        [0.9, string(sr, 172)],
        [0.5, knock(sr, WOOD, { low: 1.2, hard: 0.0015 })],
        [0.9, whoosh(sr, 1500, 4600, t => ad(t - 0.012, 0.02, 0.07), { q: 2 })],
        [0.35, snap(sr, 3200, 0.004)],
      ),
  },
  crossbow: {
    ...swing,
    secs: 0.5,
    takes: 4,
    vol: 0.68,
    make: sr =>
      layers(
        [0.9, string(sr, 104)],
        [0.8, knock(sr, WOOD, { low: 0.7, hard: 0.001, long: 1.4 })],
        [0.35, after(0.012, knock(sr, STEEL, { low: 0.7, long: 0.35 }))],
        [0.7, thump(sr, 190, 85, { long: 0.05 })],
        [1, whoosh(sr, 900, 3900, t => ad(t - 0.01, 0.015, 0.08), { q: 1.6 })],
      ),
  },
  // fire thrown from the staff
  castFire: {
    ...swing,
    secs: 0.7,
    takes: 4,
    gap: 70,
    vol: 0.7,
    reverb: 0.16,
    make(sr) {
      const fire = flames(sr, { low: 260, high: 3000, crackle: 60 });
      const air = whoosh(sr, 350, 1900, pass(0.07, 0.045));
      const hum = sine(sr);
      return t =>
        fire(bell(t, 0.07, 0.09)) * ad(t, 0.03, 0.16) + air(t) * 0.8 + hum(sweep(210, 420, t / 0.1)) * ad(t, 0.02, 0.09) * 0.3;
    },
  },
  castIce: {
    ...swing,
    secs: 0.55,
    takes: 5,
    vol: 0.3,
    reverb: 0.22,
    make(sr) {
      const bits = twinkle(6, 0.12, [2093, 2637, 3136, 4186, 5274], 0.06);
      const air = whoosh(sr, 1400, 5200, t => ad(t, 0.03, 0.06), { q: 2.6 });
      const glass = knock(sr, GLASS, { wild: 0.15 });
      return t => bits(t) * 0.16 + air(t) * 0.7 + glass(t) * 0.3;
    },
  },
};

/** A bowstring let go. */
function string(sr, hz) {
  const o = saw(sr);
  const l = filt(sr);
  const slap = struck(
    sr,
    [
      [hz * 7, 0.5, 0.01],
      [hz * 11, 0.4, 0.008],
    ],
    0.0006,
  );
  const k = vary(0.05);
  return t =>
    tanh(l(o(hz * k * (1 + 0.35 * ad(t, 0.0001, 0.02))), sweep(4200, 420, t / 0.13), 1.3, 0) * 1.5) * ad(t, 0.001, 0.06) +
    slap(t) * 0.8 +
    wh() * 0.2 * ad(t, 0.0005, 0.003);
}

/* the same moves by enemies: duller, so your own weapon always stands out */
const theirs = { group: 'foes', gap: 90, wobble: 0.12, reverb: 0.12 };
export const FOE_SWINGS = {
  foeSwing: {
    ...theirs,
    secs: 0.3,
    takes: 4,
    vol: 0.3,
    make: sr =>
      layers(
        [1.2, whoosh(sr, 300, 1700, pass(0.07, 0.04), { air: 0.15 })],
        [0.3, whoosh(sr, 900, 2900, pass(0.065, 0.025), { q: 2, air: 0 })],
      ),
  },
  foeHeavy: {
    ...theirs,
    secs: 0.5,
    takes: 3,
    vol: 0.44,
    make: sr =>
      layers(
        [1.5, whoosh(sr, 110, 640, pass(0.13, 0.07), { air: 0.1 })],
        [0.4, whoosh(sr, 400, 1500, pass(0.13, 0.04), { air: 0.1 })],
      ),
  },
  // teeth: a wet snap
  bite: {
    ...theirs,
    secs: 0.2,
    takes: 4,
    vol: 0.39,
    make(sr) {
      const teeth = knock(sr, WOOD, { low: 3.2, hard: 0.0005 });
      const gone = after(0.035, knock(sr, WOOD, { low: 2.5, hard: 0.0006 }));
      const wet = filt(sr);
      return t => teeth(t) + gone(t) * 0.6 + wet(wh(), sweep(900, 2400, t / 0.05), 3, 1) * ad(t, 0.006, 0.02) * 0.6;
    },
  },
  // something of iron, as big as a door
  swingBoss: {
    ...theirs,
    secs: 0.95,
    takes: 3,
    gap: 120,
    vol: 0.71,
    reverb: 0.3,
    keep: true,
    wide: true,
    make: sr =>
      layers(
        [1.6, whoosh(sr, 90, 560, pass(0.24, 0.12), { air: 0.12 })],
        [0.6, whoosh(sr, 380, 1900, pass(0.25, 0.07))],
        [0.35, whoosh(sr, 1500, 4200, pass(0.24, 0.045), { q: 2.6 })],
        [0.1, after(0.16, sing(sr, 0.5, 2.4))],
      ),
  },
  bowEnemy: {
    ...theirs,
    secs: 0.34,
    takes: 4,
    gap: 110,
    vol: 0.31,
    make: sr =>
      layers(
        [0.9, string(sr, 128)],
        [0.4, knock(sr, WOOD, { low: 1.1, hard: 0.002 })],
        [0.6, whoosh(sr, 900, 2900, t => ad(t - 0.01, 0.02, 0.05), { q: 2, air: 0.1 })],
      ),
  },
  // spit and small flames
  dragonFire: {
    ...theirs,
    secs: 0.6,
    takes: 3,
    vol: 0.52,
    make(sr) {
      const fire = flames(sr, { low: 240, high: 2300, crackle: 50 });
      const puff = thump(sr, 260, 110, { drop: 0.05, long: 0.06 });
      return t => fire(bell(t, 0.09, 0.1)) * ad(t, 0.05, 0.13) * 1.2 + puff(t) * 0.35;
    },
  },
};
