// The voices of ordinary enemies just before they strike. You can hear who is about to attack, even behind you.
import {
  ad,
  after,
  bell,
  bubble,
  chest,
  clacks,
  debris,
  filt,
  flames,
  hold,
  knock,
  layers,
  saw,
  sine,
  sweep,
  throat,
  vary,
  wh,
  whoosh,
  min,
  sin,
  tanh,
  BONE,
  SHELL,
  TAU,
  WOOD,
} from './tools.js';

const tell = { group: 'foes', gap: 140, wobble: 0.08, reverb: 0.1, most: 3 };

export const TELLS = {
  // it draws itself together
  tellSlime: {
    ...tell,
    secs: 0.5,
    takes: 4,
    vol: 0.24,
    make(sr) {
      const k = vary(0.15);
      const gulp = [0, 0.13, 0.24].map((at, i) => after(at, bubble(sr, (190 + 70 * i) * k, 0.045)));
      const wet = filt(sr);
      return t =>
        gulp.reduce((s, g) => s + g(t), 0) * 0.8 + wet(wh(), sweep(400, 1500, t / 0.4), 5, 1) * bell(t, 0.24, 0.12) * 0.7;
    },
  },
  // a nasty little laugh
  tellGoblin: {
    ...tell,
    secs: 0.5,
    takes: 5,
    vol: 0.27,
    make(sr) {
      const th = throat(sr);
      const k = vary(0.14);
      const n = 3;
      return t => {
        const u = t % 0.12;
        const i = Math.floor(t / 0.12);
        if (i >= n) return th(300 * k, 800, 1900, 2900, 0.3, 0.1) * 0;
        return th((330 + 70 * i + 120 * bell(u, 0.02, 0.03)) * k, 820, 2000, 3000, 0.35, 0.22) * ad(u, 0.012, 0.035);
      };
    },
  },
  // a growl that opens
  tellBeast: {
    ...tell,
    secs: 0.62,
    takes: 4,
    vol: 0.31,
    make(sr) {
      const th = throat(sr);
      const body = chest(sr);
      const k = vary(0.12);
      return t =>
        body(th((98 + 50 * (t / 0.5) ** 2) * k, 420 + 420 * t, 1050 + 700 * t, 2500, 0.9, 0.45) * hold(t, 0.08, 0.36, 0.07));
    },
  },
  tellBat: {
    ...tell,
    secs: 0.34,
    takes: 5,
    vol: 0.13,
    make(sr) {
      const o = sine(sr);
      const k = vary(0.14);
      return t => {
        const u = t % 0.075;
        return o((3300 + 900 * bell(u, 0.02, 0.02)) * k) * ad(u, 0.006, 0.016) * (t < 0.225 ? 1 : 0);
      };
    },
  },
  // bones that shift, and the creak of a joint
  tellBone: {
    ...tell,
    secs: 0.55,
    takes: 5,
    vol: 0.28,
    make(sr) {
      const rattle = debris(sr, BONE, { n: 14, span: 0.38, low: 1.1 });
      const grain = knockTrain(sr, 46, 0.4);
      return t => rattle(t) * 1.1 + grain(t) * 0.5;
    },
  },
  // it breathes in before it swings
  tellBrute: {
    ...tell,
    secs: 0.7,
    takes: 4,
    vol: 0.39,
    make(sr) {
      const th = throat(sr);
      const body = chest(sr);
      const air = filt(sr);
      const k = vary(0.1);
      return t =>
        body(
          th((92 + 48 * bell(t, 0.34, 0.16)) * k, 460 + 260 * bell(t, 0.34, 0.14), 1080, 2300, 0.7, 0.3) *
            hold(t, 0.12, 0.42, 0.08),
        ) +
        air(wh(), 900 + 1500 * t, 2, 1) * bell(t, 0.13, 0.09) * 0.4;
    },
  },
  tellGhost: {
    ...tell,
    secs: 0.9,
    takes: 4,
    vol: 0.22,
    reverb: 0.4,
    make(sr) {
      const th = throat(sr);
      const air = whoosh(sr, 500, 2600, t => bell(t, 0.5, 0.2), { q: 4 });
      const k = vary(0.12);
      return t =>
        th(sweep(240, 470, t / 0.7) * k + 9 * sin(TAU * 6 * t), 560 + 500 * t, 1500, 2800, 0.1, 0.9) * bell(t, 0.42, 0.2) +
        air(t) * 0.8;
    },
  },
  // legs on stone, and a hiss
  tellShell: {
    ...tell,
    secs: 0.5,
    takes: 5,
    vol: 0.37,
    make(sr) {
      const legs = clacks(9, 0.28, () => knock(sr, SHELL, { low: 1.2 }));
      const hiss = filt(sr);
      return t => legs(t) * 0.9 + hiss(wh(), 5200 + 1800 * t, 1.6, 1) * bell(t, 0.26, 0.11) * 0.55;
    },
  },
  // a bow that is drawn
  tellBow: {
    ...tell,
    secs: 0.55,
    takes: 4,
    vol: 0.11,
    make: sr => layers([1, knockTrain(sr, 70, 0.42)], [0.5, whoosh(sr, 500, 1700, t => bell(t, 0.3, 0.13), { q: 3, air: 0 })]),
  },
  // fire that is breathed in
  tellFire: {
    ...tell,
    secs: 0.6,
    takes: 4,
    vol: 0.43,
    make(sr) {
      const fire = flames(sr, { low: 300, high: 3600, crackle: 120 });
      const o = saw(sr);
      const l = filt(sr);
      return t =>
        fire(t / 0.5) * min(1, t / 0.42) ** 2 * hold(t, 0.01, 0.44, 0.04) +
        l(o(sweep(120, 260, t / 0.45)), 900, 1.4, 0) * bell(t, 0.34, 0.12) * 0.3;
    },
  },
};

/** Something dry that creaks: it sticks and slips faster and faster. */
function knockTrain(sr, rate, long) {
  const kinds = [0, 1, 2].map(() => knock(sr, WOOD, { low: 1.7, wild: 0.2, hard: 0.0006 }));
  let p = 0;
  let n = 0;
  let from = -1;
  return t => {
    p += (rate * (0.6 + t / long)) / sr;
    if (p >= 1 && t < long) {
      p -= 1;
      n++;
      from = t;
      kinds[n % 3] = knock(sr, WOOD, { low: 1.7 + 0.5 * (t / long), wild: 0.1, hard: 0.0006 });
    }
    return from < 0 ? 0 : tanh(kinds[n % 3](t - from) * 1.5) * hold(t, 0.05, long * 0.8, 0.05);
  };
}
