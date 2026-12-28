// The big ones: roars, steps, breath, and the sound of a heavy blow being gathered.
import {
  ad,
  after,
  bell,
  chest,
  clacks,
  debris,
  filt,
  flames,
  hold,
  knock,
  layers,
  mix,
  saw,
  sine,
  snap,
  sweep,
  throat,
  thump,
  twinkle,
  vary,
  walls,
  wh,
  min,
  max,
  sin,
  tanh,
  PLATE,
  STEEL,
  STONE,
  TAU,
} from './tools.js';

const roar = { group: 'foes', gap: 400, wobble: 0.02, reverb: 0.35, keep: true, focus: [0.5, 1.1] };
const big = { group: 'foes', gap: 150, wobble: 0.06, reverb: 0.2, keep: true };

export const BOSSES = {
  roarOgre: {
    ...roar,
    secs: 2.3,
    vol: 0.86,
    make(sr) {
      const a = throat(sr);
      const b = throat(sr);
      const body = chest(sr);
      const spit = filt(sr);
      const room = walls(sr, 1.6, 0.4);
      return t => {
        const e = hold(t, 0.1, 1.15, 0.3);
        const open = bell(t, 0.55, 0.5);
        const hz = 86 + 46 * bell(t, 0.42, 0.34) - 16 * max(0, t - 0.9);
        const v = a(hz, 380 + 460 * open, 820 + 520 * open, 2400, 0.75, 0.35) + 0.7 * b(hz * 0.5, 320, 940, 2600, 0.5, 0.2);
        return room(body(v * e, 3) + spit(wh(), 2700, 1, 1) * e * open * 0.16);
      };
    },
  },
  roarGolem: {
    ...roar,
    secs: 2.8,
    vol: 0.99,
    make(sr) {
      const a = throat(sr);
      const body = chest(sr);
      const grind = filt(sr);
      const rocks = debris(sr, STONE, { n: 60, span: 2 });
      const core = [523, 787, 1190].map(hz => sine(sr, hz / 2000));
      const room = walls(sr, 2.2, 0.45);
      return t => {
        const e = hold(t, 0.22, 1.5, 0.35);
        const open = bell(t, 0.75, 0.55);
        const stone = grind(wh(), 420 + 260 * sin(t * 31) * sin(t * 13), 2.5, 1) * e;
        const hum = core.reduce((s, o, i) => s + (o(523 * [1, 1.505, 2.27][i]) * 0.5) / (i + 1), 0) * bell(t, 1.1, 0.6);
        return room(
          body(a(66 + 22 * open, 300 + 320 * open, 700, 1700, 0.9, 0.4) * e, 3.4) + stone * 0.7 + rocks(t) * 0.7 + hum * 0.12,
        );
      };
    },
  },
  // a choir with no breath in it
  roarLich: {
    ...roar,
    secs: 2.8,
    vol: 0.8,
    reverb: 0.55,
    make(sr) {
      const v = [1, 1.189, 1.414, 0.5].map((k, i) => [throat(sr), k, i]);
      const air = filt(sr);
      const bones = after(
        0.2,
        clacks(16, 1.2, () =>
          knock(sr, [
            [1100, 1, 0.012],
            [2300, 0.6, 0.008],
          ]),
        ),
      );
      return t => {
        const e = hold(t, 0.3, 1.5, 0.45);
        const hz = 220 * (1 - 0.12 * max(0, t - 0.9)) + 5 * sin(TAU * 5.5 * t);
        let s = 0;
        for (const [th, k, i] of v) s += th(hz * k, 420 + 380 * bell(t, 0.9 + i * 0.1, 0.5), 1150, 2700, 0.25, 0.5);
        return tanh(s * e * 0.9) * 0.7 + air(wh(), 2400 + 1600 * sin(t * 3), 3, 1) * e * 0.35 + bones(t) * 0.25;
      };
    },
  },
  // a furnace with a throat
  roarDragon: {
    ...roar,
    secs: 3.1,
    vol: 1.33,
    make(sr) {
      const a = throat(sr);
      const b = throat(sr);
      const body = chest(sr);
      const fire = flames(sr, { low: 280, high: 2400, crackle: 70 });
      const room = walls(sr, 2, 0.45);
      return t => {
        const e = hold(t, 0.09, 1.75, 0.38);
        const open = bell(t, 0.8, 0.65);
        const hz = 82 + 62 * bell(t, 0.5, 0.4) - 12 * max(0, t - 1.2);
        const v =
          a(hz, 380 + 560 * open, 900 + 620 * open, 2500, 0.8, 0.45) + 0.8 * b(hz * 1.49, 460 + 460 * open, 1250, 2900, 0.7, 0.3);
        return room(body(v * e, 3.4) + fire(open) * e * 0.5);
      };
    },
  },
  // slow words in a language nobody speaks any more, from three throats at once
  roarKing: {
    ...roar,
    secs: 3.1,
    vol: 1.19,
    reverb: 0.5,
    make(sr) {
      const a = throat(sr);
      const b = throat(sr);
      const c = throat(sr);
      const body = chest(sr);
      const whisper = filt(sr);
      const room = walls(sr, 2.4, 0.5);
      return t => {
        const e = hold(t, 0.07, 1.95, 0.4);
        const word = 0.5 + 0.5 * bell(t, 0.35, 0.2) + 0.4 * bell(t, 1.15, 0.42);
        const open = bell(t, 1.1, 0.5);
        const hz = 94 + 20 * bell(t, 0.35, 0.2) + 36 * open - 12 * max(0, t - 1.6);
        const v =
          a(hz, 480 + 360 * open, 1000 + 380 * open, 2400, 0.7, 0.35) +
          0.7 * b(hz * 0.5, 360, 820, 2100, 0.8, 0.25) +
          0.55 * c(hz * 1.506, 600, 1400, 2700, 0.5, 0.35);
        return room(body(v * e * word, 3.2) + whisper(wh(), 1900 + 900 * open, 2.5, 1) * e * word * 0.3);
      };
    },
  },
  grunt: {
    ...big,
    secs: 0.7,
    takes: 4,
    gap: 200,
    vol: 0.59,
    make(sr) {
      const th = throat(sr);
      const body = chest(sr);
      const k = vary(0.08);
      return t =>
        body(th((94 + 62 * bell(t, 0.15, 0.11)) * k, mix(460, 820, t / 0.18), 1150, 2400, 0.7, 0.3) * ad(t, 0.045, 0.15), 2.8);
    },
  },
  bossStep: {
    ...big,
    secs: 0.7,
    takes: 4,
    gap: 180,
    vol: 0.41,
    make: sr =>
      layers(
        [1, thump(sr, 180, 64, { drop: 0.035, long: 0.1, drive: 3 })],
        [0.5, snap(sr, 620, 0.02)],
        [0.55, after(0.015, debris(sr, STONE, { n: 9, span: 0.22, low: 1.3 }))],
      ),
  },
  bossDie: {
    ...big,
    secs: 3.4,
    vol: 1.17,
    gap: 400,
    reverb: 0.4,
    wide: true,
    make(sr) {
      const th = throat(sr);
      const body = chest(sr);
      const room = walls(sr, 2.2, 0.4);
      const boom = filt(sr);
      const fall = after(
        1.15,
        layers(
          [1.1, thump(sr, 190, 48, { drop: 0.09, long: 0.36, drive: 4 })],
          [0.9, snap(sr, 900, 0.03)],
          [0.9, debris(sr, STONE, { n: 46, span: 1.5 })],
        ),
      );
      return t => {
        const v = th(sweep(150, 52, t / 1.7), mix(860, 300, t / 1.5), mix(1500, 640, t / 1.5), 2400, 0.7, 0.35);
        return room(
          body(v * hold(t, 0.04, 0.8, 0.35), 3) * 0.8 +
            fall(t) +
            boom(wh(), sweep(2600, 120, (t - 1.15) / 0.9), 0.8, 0) * ad(t - 1.15, 0.004, 0.36) * 1.2,
        );
      };
    },
  },
  // a wing as big as a sail pushes the air down
  wingBeat: {
    ...big,
    secs: 0.8,
    takes: 3,
    vol: 0.58,
    make(sr) {
      const low = filt(sr);
      const mid = filt(sr);
      const skin = filt(sr);
      return t => {
        const push = bell(t, 0.16, 0.085);
        const flap = 1 + 0.5 * sin(t * 140) * bell(t, 0.27, 0.08); // the skin flutters at the end
        return (
          low(tanh(wh() * 1.6), sweep(320, 1100, t / 0.2), 1.1, 1) * push * 2 * flap +
          mid(wh(), 230, 1.2, 1) * push * 1.3 +
          skin(wh(), 2100, 0.9, 1) * bell(t, 0.23, 0.08) * 0.4 * flap
        );
      };
    },
  },
  fireBreath: {
    ...big,
    secs: 2.4,
    takes: 2,
    gap: 500,
    vol: 1.14,
    wide: true,
    make(sr) {
      const fire = flames(sr, { low: 340, high: 2300, crackle: 140 });
      const jet = filt(sr);
      const start = whooshIn(sr);
      return t => {
        const e = hold(t, 0.1, 1.75, 0.2);
        const wave = 0.8 + 0.2 * sin(t * 23) * sin(t * 7.1);
        return (fire(0.75 * wave) * 1.1 + jet(wh(), 900 + 260 * sin(t * 9), 0.8, 1) * 0.5) * e + start(t) * 0.6;
      };
    },
  },
  // strength is drawn in: it climbs until the blow falls. Made to be stretched over the length of the warning
  gather: {
    ...big,
    secs: 1.06,
    gap: 300,
    wobble: 0,
    vol: 0.58,
    wide: true,
    focus: [0.7, 1.2],
    make(sr) {
      const low = [1, 1.007, 1.498].map((k, i) => [saw(sr, i * 0.3), k]);
      const l = filt(sr);
      const air = filt(sr);
      const pulse = sine(sr);
      return t => {
        const q = min(1, t);
        const e = q ** 1.7 * (t < 1 ? 1 : max(0, 1 - (t - 1) / 0.03));
        let s = 0;
        for (const [o, k] of low) s += o(sweep(82, 247, q ** 1.4) * k);
        const beat = 0.6 + 0.4 * pulse(mix(5, 19, q));
        return (l(s * 0.4, sweep(320, 3000, q), 1.8, 0) * beat + air(wh(), sweep(700, 5200, q), 2.4, 1) * 0.7 * q) * e;
      };
    },
  },
  // the king changes his weapon
  kingArms: {
    ...big,
    secs: 1.5,
    takes: 2,
    vol: 0.65,
    reverb: 0.4,
    make: sr =>
      layers(
        [1, knock(sr, PLATE, { low: 0.55, long: 3 })],
        [0.7, after(0.09, knock(sr, STEEL, { low: 0.6, long: 3, hard: 0.002 }))],
        [0.8, thump(sr, 200, 70, { long: 0.12, drive: 3 })],
        [0.5, after(0.05, flash(sr))],
      ),
  },
  // green light from a dead hand
  castSoul: {
    ...big,
    keep: false,
    secs: 0.8,
    takes: 3,
    gap: 100,
    vol: 0.31,
    reverb: 0.35,
    make(sr) {
      const th = throat(sr);
      const bits = twinkle(5, 0.2, [932, 1109, 1397, 1661], 0.12);
      return t => th(sweep(170, 520, t / 0.16), 700, 1300, 2600, 0.1, 0.9) * ad(t, 0.03, 0.14) * 0.9 + bits(t) * 0.14;
    },
  },
};
function whooshIn(sr) {
  const f = filt(sr);
  return t => f(wh(), sweep(400, 2600, t / 0.12), 1, 1) * bell(t, 0.1, 0.06);
}
function flash(sr) {
  const fire = flames(sr, { low: 300, high: 2600, crackle: 80 });
  return t => fire(bell(t, 0.08, 0.12)) * ad(t, 0.02, 0.2);
}
