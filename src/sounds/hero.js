// The hero: feet, dashes, wounds, wards, the flask, and the powers of the lantern.
import {
  ad,
  after,
  bell,
  bubble,
  debris,
  filt,
  flames,
  glow,
  hold,
  knock,
  layers,
  mix,
  ring,
  sine,
  snap,
  sweep,
  thump,
  twinkle,
  vary,
  walls,
  wh,
  whoosh,
  max,
  min,
  sin,
  tanh,
  GLASS,
  PLATE,
  STEEL,
  STONE,
  TAU,
} from './tools.js';

const mine = { group: 'hero', gap: 80, wobble: 0.05, reverb: 0.1 };
const LIGHT = [1175, 1480, 1760, 2349, 2960, 3520]; // D major: fits the lantern tune

export const HERO = {
  dash: {
    ...mine,
    secs: 0.46,
    takes: 5,
    vol: 0.48,
    make: sr =>
      layers(
        [1.2, whoosh(sr, 260, 1900, t => ad(t, 0.028, 0.075), { q: 1.2 })],
        [1.2, whoosh(sr, 130, 480, t => bell(t, 0.07, 0.05), { air: 0 })],
        [0.4, cloth(sr)],
        [0.35, snap(sr, 900, 0.012)],
        [0.45, thump(sr, 190, 88, { long: 0.05 })],
      ),
  },
  // small click of light: you can dash again
  dashReady: {
    ...mine,
    secs: 0.28,
    takes: 2,
    vol: 0.084,
    wobble: 0.01,
    make: () => {
      const a = ring(
        [
          [1175, 1],
          [2350, 0.25],
        ],
        0.05,
      );
      const b = after(
        0.045,
        ring(
          [
            [1760, 1],
            [3520, 0.2],
          ],
          0.06,
        ),
      );
      return t => a(t) * min(1, t * 500) + b(t);
    },
  },
  // the wind of running, half a second of it
  sprint: {
    ...mine,
    secs: 0.7,
    takes: 4,
    gap: 200,
    vol: 0.15,
    make: sr => layers([1, whoosh(sr, 380, 1500, t => bell(t, 0.3, 0.17), { flutter: 0.3 })], [0.5, after(0.1, cloth(sr))]),
  },
  stepGrass: {
    ...mine,
    secs: 0.2,
    takes: 8,
    gap: 90,
    wobble: 0.12,
    vol: 0.15,
    reverb: 0,
    make(sr) {
      const blades = filt(sr);
      const low = filt(sr);
      const k = vary(0.3);
      const toe = 0.045 + 0.02 * Math.random();
      return t =>
        blades(wh(), 2300 * k, 0.9, 1) * (ad(t, 0.01, 0.016) * 0.8 + ad(t - toe, 0.012, 0.02)) * (0.6 + 0.4 * wh()) +
        low(wh(), 190 * k, 1.4, 1) * ad(t, 0.004, 0.018) * 1.6;
    },
  },
  stepStone: {
    ...mine,
    secs: 0.2,
    takes: 8,
    gap: 90,
    wobble: 0.1,
    vol: 0.15,
    reverb: 0.06,
    make: sr =>
      layers(
        [0.8, knock(sr, STONE, { low: 1.2, wild: 0.2, hard: 0.0018 })],
        [0.5, thump(sr, 200, 115, { drop: 0.012, long: 0.02 })],
        [0.45, after(0.05, snap(sr, 2600, 0.006))],
      ),
  },
  // ash and cinders of the demon realm
  stepAsh: {
    ...mine,
    secs: 0.22,
    takes: 8,
    gap: 90,
    wobble: 0.12,
    vol: 0.1,
    reverb: 0.1,
    make: sr =>
      layers(
        [0.7, debris(sr, STONE, { n: 14, span: 0.09, low: 2.6 })],
        [0.6, thump(sr, 170, 95, { drop: 0.015, long: 0.025 })],
        [0.4, snap(sr, 1500, 0.014)],
      ),
  },
  hurt: {
    ...mine,
    secs: 0.55,
    takes: 5,
    gap: 120,
    vol: 1.07,
    keep: true,
    focus: [0.45, 0.22],
    make(sr) {
      const body = thump(sr, 300, 74, { drop: 0.03, long: 0.09, drive: 3.5 });
      const slap = snap(sr, 1500, 0.012);
      const mail = knock(sr, PLATE, { long: 0.6 });
      const cloud = filt(sr);
      return t =>
        body(t) + slap(t) * 1.1 + mail(t) * 0.35 + cloud(wh(), sweep(3000, 420, t / 0.12), 1, 0) * ad(t, 0.001, 0.05) * 0.8;
    },
  },
  heartbeat: {
    ...mine,
    secs: 0.6,
    gap: 300,
    wobble: 0,
    reverb: 0,
    vol: 0.69,
    keep: true,
    make: sr =>
      layers(
        [1, thump(sr, 120, 62, { drop: 0.03, long: 0.06, drive: 3 })],
        [0.8, after(0.2, thump(sr, 105, 56, { drop: 0.03, long: 0.065, drive: 3 }))],
      ),
  },
  // a blow that is stopped by iron or by light
  block: {
    ...mine,
    secs: 1,
    takes: 4,
    gap: 110,
    vol: 0.6,
    reverb: 0.25,
    keep: true,
    make: sr =>
      layers(
        [0.9, knock(sr, PLATE, { long: 1.6 })],
        [0.6, knock(sr, STEEL, { long: 1.3 })],
        [0.8, snap(sr, 3000, 0.006)],
        [0.8, thump(sr, 260, 96, { drop: 0.03, long: 0.06, drive: 3 })],
      ),
  },
  shieldUp: {
    ...mine,
    secs: 1,
    gap: 200,
    vol: 0.26,
    wobble: 0,
    reverb: 0.35,
    make(sr) {
      const o = glow(sr);
      const p = glow(sr);
      const air = filt(sr);
      return t =>
        (o(sweep(587, 1175, t / 0.25)) + 0.6 * p(sweep(880, 1760, t / 0.25))) * ad(t, 0.16, 0.2) * 0.6 +
        air(wh(), sweep(1200, 5200, t / 0.3), 3, 1) * bell(t, 0.17, 0.09) * 0.3;
    },
  },
  drink: {
    ...mine,
    secs: 0.95,
    takes: 3,
    gap: 300,
    vol: 0.45,
    make(sr) {
      const cork = bubble(sr, 520, 0.018);
      const k = vary(0.1);
      const gulps = [0.16, 0.38, 0.6].map(at => after(at, bubble(sr, 210 * k * vary(0.12), 0.04)));
      const wet = filt(sr);
      const glass = knock(sr, GLASS, { low: 0.6, long: 0.5 });
      return t => {
        let s = cork(t) * 0.6 + glass(t) * 0.12;
        for (const g of gulps) s += g(t);
        for (const at of [0.16, 0.38, 0.6]) s += wet(wh(), 950, 4, 1) * bell(t, at + 0.05, 0.025) * 0.4;
        return s;
      };
    },
  },
  heal: {
    ...mine,
    secs: 1.1,
    takes: 2,
    vol: 0.34,
    wobble: 0,
    reverb: 0.32,
    make(sr) {
      const notes = [587.3, 740, 880, 1174.7].map((hz, i) =>
        after(
          i * 0.065,
          ring(
            [
              [hz, 1],
              [hz * 2, 0.3],
              [hz * 3.01, 0.1],
            ],
            0.3,
          ),
        ),
      );
      const air = filt(sr);
      return t =>
        notes.reduce((s, n) => s + n(t), 0) * 0.4 * min(1, t * 90) + air(wh(), 5200, 1.5, 1) * bell(t, 0.2, 0.14) * 0.12;
    },
  },
  // not yet: the power has to recover
  deny: {
    ...mine,
    secs: 0.24,
    vol: 0.24,
    gap: 250,
    wobble: 0,
    reverb: 0,
    make(sr) {
      const a = thump(sr, 210, 175, { long: 0.03, drive: 1.5 });
      const b = after(0.08, thump(sr, 165, 140, { long: 0.04, drive: 1.5 }));
      const tick = snap(sr, 900, 0.006);
      return t => a(t) + b(t) + tick(t) * 0.4;
    },
  },
};

const power = { group: 'hero', gap: 100, wobble: 0.02, reverb: 0.35, keep: true };
export const POWERS = {
  // the lantern is full
  lanternReady: {
    ...power,
    secs: 1.5,
    vol: 0.28,
    wobble: 0,
    make(sr) {
      const bells = [587.3, 880, 1174.7].map((hz, i) =>
        after(
          i * 0.09,
          ring(
            [
              [hz, 1],
              [hz * 2.004, 0.4],
              [hz * 4.07, 0.22],
              [hz * 6.9, 0.08],
            ],
            0.5,
          ),
        ),
      );
      const fire = flames(sr, { low: 300, high: 2600, crackle: 30 });
      return t => bells.reduce((s, b) => s + b(t), 0) * 0.4 * min(1, t * 200) + fire(bell(t, 0.1, 0.1)) * ad(t, 0.05, 0.15) * 0.4;
    },
  },
  // Lantern Burst: a breath in, then the light breaks out
  lightBurst: {
    ...power,
    secs: 2.2,
    vol: 0.94,
    wide: true,
    focus: [0.45, 0.5],
    make(sr) {
      const body = thump(sr, 330, 62, { drop: 0.07, long: 0.24, drive: 4 });
      const front = snap(sr, 2400, 0.016);
      const fire = flames(sr, { low: 260, high: 4200, crackle: 180 });
      const bits = after(0.08, twinkle(22, 1.1, LIGHT, 0.16));
      const choir = glow(sr, 0.01, 5);
      const room = walls(sr, 1.8, 0.4);
      return t =>
        room(
          tanh(body(t) + front(t) * 1.2 + fire(ad(t, 0.02, 0.3)) * ad(t, 0.004, 0.34) * 1.3) +
            choir(587) * ad(t, 0.04, 0.5) * 0.24 +
            bits(t) * 0.12,
        );
    },
  },
  // Stillness: everything slows down like a wheel that is braked
  stillStart: {
    ...power,
    secs: 1.7,
    vol: 0.66,
    wide: true,
    make(sr) {
      const wheel = glow(sr, 0.012, 4);
      const low = sine(sr);
      const air = filt(sr);
      const tick = [0, 0.11, 0.25, 0.44, 0.7, 1.06].map(at => after(at, knock(sr, STEEL, { low: 0.9, long: 0.3, wild: 0.02 })));
      return t => {
        const hz = sweep(1320, 66, (t / 1.35) ** 0.7);
        return (
          (wheel(hz) * 0.7 + tanh(low(hz / 2) * 1.6) * 0.4) * hold(t, 0.02, 0.8, 0.28) +
          air(wh(), hz * 3, 3, 1) * hold(t, 0.02, 0.6, 0.25) * 0.8 +
          tick.reduce((s, k) => s + k(t), 0) * 0.3
        );
      };
    },
  },
  // and it turns again
  stillEnd: {
    ...power,
    secs: 0.9,
    vol: 0.49,
    make(sr) {
      const wheel = glow(sr, 0.012, 4);
      const air = filt(sr);
      return t => {
        const hz = sweep(98, 1175, (t / 0.5) ** 1.6);
        const e = min(1, t / 0.45) ** 1.3 * (t < 0.52 ? 1 : ad(t - 0.52, 0.0001, 0.08));
        return (wheel(hz) * 0.7 + air(wh(), hz * 3, 2, 1) * 0.9) * e;
      };
    },
  },
  // Moonbeam: a cold pillar that hums as long as it stands
  moonbeam: {
    ...power,
    secs: 5.3,
    vol: 0.44,
    wide: true,
    make(sr) {
      const hum = glow(sr, 0.008, 4);
      const fifth = glow(sr, 0.01, 4);
      const edge = filt(sr);
      const strike = layers(
        [0.9, snap(sr, 3400, 0.01)],
        [0.8, thump(sr, 300, 84, { long: 0.12, drive: 3 })],
        [0.5, knock(sr, GLASS, { low: 0.5, long: 3 })],
      );
      const bits = twinkle(40, 4.8, LIGHT, 0.13);
      return t => {
        const e = hold(t, 0.12, 4.75, 0.14);
        const wave = 0.75 + 0.25 * sin(TAU * 4 * t); // it hits four times a second
        return (
          strike(t) +
          ((hum(293.7) + 0.7 * fifth(440)) * 0.42 + edge(wh(), 2900 + 700 * sin(t * 2.1), 2.5, 1) * 0.5 * wave) * e +
          bits(t) * 0.09
        );
      };
    },
  },
  // Skyfall: up …
  skyJump: {
    ...power,
    secs: 0.9,
    vol: 0.51,
    make: sr =>
      layers(
        [1.2, whoosh(sr, 260, 2600, t => ad(t, 0.06, 0.16), { q: 1.3 })],
        [0.9, thump(sr, 230, 90, { long: 0.06 })],
        [0.6, debris(sr, STONE, { n: 9, span: 0.2, low: 1.5 })],
        [0.35, whoosh(sr, 900, 5200, t => bell(t, 0.3, 0.16), { q: 3 })],
      ),
  },
  // … and down
  skyLand: {
    ...power,
    secs: 2,
    vol: 1.16,
    wide: true,
    focus: [0.45, 0.4],
    make(sr) {
      const body = thump(sr, 300, 50, { drop: 0.06, long: 0.24, drive: 4.5 });
      const front = layers([1.3, snap(sr, 1300, 0.02)], [0.8, snap(sr, 3800, 0.006)]);
      const rocks = debris(sr, STONE, { n: 46, span: 0.95 });
      const cloud = filt(sr);
      const room = walls(sr, 1.6, 0.4);
      return t =>
        room(
          tanh(body(t) * 1.2 + front(t)) +
            rocks(t) * 0.75 +
            cloud(wh(), sweep(3800, 260, t / 0.6), 0.8, 0) * ad(t, 0.004, 0.22) * 0.9,
        );
    },
  },
  // Binding Circle: chains of light around a crowd
  circleCast: {
    ...power,
    secs: 1.3,
    takes: 2,
    vol: 0.39,
    keep: false,
    make(sr) {
      const line = glow(sr, 0.01, 4);
      const air = whoosh(sr, 600, 3800, t => bell(t, 0.16, 0.09), { q: 2.4 });
      const chain = after(0.06, debris(sr, STEEL, { n: 12, span: 0.4, low: 1.2 }));
      return t => line(mix(440, 587.3, t / 0.2)) * ad(t, 0.05, 0.32) * 0.5 + air(t) * 0.9 + chain(t) * 0.16;
    },
  },
  circleBlast: {
    ...power,
    secs: 1.2,
    takes: 3,
    vol: 0.68,
    keep: false,
    make: sr =>
      layers(
        [1, thump(sr, 320, 84, { drop: 0.04, long: 0.12, drive: 3.5 })],
        [1.1, snap(sr, 2300, 0.012)],
        [0.8, whoosh(sr, 500, 4200, t => ad(t, 0.006, 0.1), { q: 1.2 })],
        [0.13, twinkle(12, 0.5, LIGHT, 0.14)],
      ),
  },
  // ice and fire meet
  steam: {
    ...power,
    secs: 1,
    takes: 3,
    vol: 0.29,
    keep: false,
    make(sr) {
      const f = filt(sr);
      const g = filt(sr);
      const glass = debris(sr, GLASS, { n: 8, span: 0.12 });
      return t =>
        f(wh(), sweep(6400, 2300, t / 0.5), 1, 1) * ad(t, 0.012, 0.2) * 1.3 +
        g(wh(), 800, 1, 1) * ad(t, 0.02, 0.12) * 0.7 +
        glass(t) * 0.4;
    },
  },
  // the ward bursts and takes the enemies with it
  wardBreak: {
    ...power,
    secs: 1.1,
    takes: 2,
    vol: 0.61,
    make: sr =>
      layers(
        [1, knock(sr, GLASS, { low: 0.55, long: 1.4 })],
        [1, debris(sr, GLASS, { n: 26, span: 0.5, low: 0.9 })],
        [1, thump(sr, 280, 92, { long: 0.09, drive: 3 })],
        [0.8, snap(sr, 3000, 0.008)],
      ),
  },
  // the phoenix, the stone, the look of a child: getting up again
  rise: {
    ...power,
    secs: 2.4,
    vol: 1.14,
    wide: true,
    make(sr) {
      const fire = flames(sr, { low: 240, high: 3600, crackle: 90 });
      const wings = [0.3, 0.62].map(at => whoosh(sr, 180, 1100, t => bell(t, at, 0.09), { air: 0.1 }));
      const v = [293.7, 440, 587.3, 740].map(hz => [glow(sr, 0.01, 3), hz]);
      const bits = after(0.5, twinkle(20, 1.2, LIGHT, 0.16));
      return t => {
        const e = min(1, t / 0.6) ** 1.6 * (t < 1.1 ? 1 : Math.exp((1.1 - t) / 0.4));
        let s = 0;
        for (const [o, hz] of v) s += o(hz * (1 + 0.06 * max(0, 0.4 - t)));
        return s * 0.22 * e + fire(min(1, t)) * e * 0.8 + (wings[0](t) + wings[1](t)) * 0.8 + bits(t) * 0.12;
      };
    },
  },
};
/** A cloak that flaps. */
function cloth(sr) {
  const f = filt(sr);
  return t => f(wh(), 1100, 1.4, 1) * bell(t, 0.09, 0.06) * (0.5 + 0.5 * sin(t * 170)) * 1.3;
}
