// Every sound in the game, written as maths. Each recipe returns a function that gives one
// sample at a time, so long sounds can be rendered in small slices while the game keeps running.
const TAU = Math.PI * 2, { sin, exp, min, max, abs, pow, tanh, tan, random, floor, PI } = Math;
export const SR = 44100;

/* ---------- building blocks ---------- */
let seed = 22222;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296); // fast noise source
const wh = () => rnd() * 2 - 1;
const ad = (t, a, d) => (t < 0 ? 0 : t < a ? t / a : exp((a - t) / d)); // attack, then exponential decay
const bell = (t, c, w) => exp(-(((t - c) / w) ** 2));
const mix = (a, b, k) => a + (b - a) * (k < 0 ? 0 : k > 1 ? 1 : k);
const sweep = (a, b, k) => a * pow(b / a, k < 0 ? 0 : k > 1 ? 1 : k);
const midiHz = m => 440 * pow(2, (m - 69) / 12);
function filt(sr) { // state variable filter; returns low, band or high output
  let a = 0, b = 0;
  return (x, f, q, mode) => {
    const g = tan(PI * min(f, sr * 0.45) / sr), k = 1 / q, a1 = 1 / (1 + g * (g + k)), a2 = g * a1, v3 = x - b;
    const v1 = a1 * a + a2 * v3, v2 = b + a2 * a + g * a2 * v3; a = 2 * v1 - a; b = 2 * v2 - b;
    return mode === 0 ? v2 : mode === 1 ? v1 * k : x - k * v1 - v2;
  };
}
function phasor(sr, p = 0) { return f => { p += f / sr; if (p >= 1) p -= 1; return p; }; }
function sine(sr, p = 0) { const o = phasor(sr, p); return f => sin(TAU * o(f)); }
function saw(sr, p = 0) { // band-limited
  return f => { const d = f / sr; p += d; if (p >= 1) p -= 1; let y = 2 * p - 1; if (p < d) { const x = p / d; y -= x + x - x * x - 1; } else if (p > 1 - d) { const x = (p - 1) / d; y -= x * x + x + x + 1; } return y; };
}
const ring = (parts, dec) => t => { let s = 0; for (let i = 0; i < parts.length; i++) s += sin(TAU * parts[i][0] * t) * parts[i][1] * exp(-t / (dec / (1 + i * 0.55))); return s; };
// throat: a buzzing source through three mouth resonances, with growl and breath
function throat(sr) {
  const o = saw(sr), o2 = saw(sr, 0.4), a = filt(sr), b = filt(sr), c = filt(sr), g = sine(sr); let j = 0;
  return (f, f1, f2, f3, growl, breath) => {
    j += (wh() - j) * 0.004; const ff = f * (1 + j * 1.6);
    const s = (o(ff) + o2(ff * 1.007)) * 0.5 * (1 - growl * (0.5 + 0.5 * g(f < 120 ? 27 : 48))) + wh() * breath;
    return a(s, f1, 6, 1) + b(s, f2, 8, 1) * 0.7 + c(s, f3, 9, 1) * 0.35;
  };
}
function clacks(n, span, make) { const ev = []; for (let i = 0; i < n; i++) ev.push([span * pow(random(), 1.3), make(i), 0.4 + random() * 0.6]); return t => { let s = 0; for (const [at, f, v] of ev) if (t > at && t < at + 0.25) s += f(t - at) * v; return s; }; }
const bone = () => { const k = 0.85 + random() * 0.5; return ring([[880 * k, 1], [1490 * k, 0.6], [2380 * k, 0.4]], 0.03); };
const stone = () => { const k = 0.7 + random() * 0.7; return ring([[310 * k, 1], [760 * k, 0.7], [1730 * k, 0.4]], 0.035); };

/* ---------- sound effects: [seconds, recipe, variants] ---------- */
export const SFX = {
  swingSword: [0.36, sr => { const f = filt(sr), h = filt(sr), m = ring([[2210, 1], [3370, 0.7], [5120, 0.5]], 0.14); return t => { const e = bell(t, 0.1, 0.055), n = wh(); return f(n, 450 + 2300 * bell(t, 0.1, 0.07), 1.5, 1) * e * 1.6 + h(n, 5000, 0.8, 2) * bell(t, 0.09, 0.03) * 0.16 + m(max(0, t - 0.05)) * 0.035 * min(1, max(0, t - 0.05) * 60); }; }, 3],
  swingHammer: [0.5, sr => { const f = filt(sr), o = sine(sr); return t => { const e = bell(t, 0.17, 0.09); return f(wh(), 170 + 620 * bell(t, 0.18, 0.09), 1.4, 1) * e * 2 + o(70 + 40 * e) * e * 0.35; }; }, 2],
  swingDagger: [0.16, sr => { const f = filt(sr), m = ring([[4100, 1], [6200, 0.6]], 0.05); return t => f(wh(), 1500 + 4200 * bell(t, 0.045, 0.04), 1.8, 1) * bell(t, 0.045, 0.026) * 1.4 + m(t) * 0.05 * ad(t, 0.01, 0.04); }, 3],
  swingSpear: [0.34, sr => { const f = filt(sr), m = ring([[1650, 1], [2790, 0.7], [4400, 0.5]], 0.12); return t => f(wh(), sweep(700, 3900, t / 0.1), 2, 1) * ad(t, 0.05, 0.05) * 1.5 + m(t) * 0.07 * ad(t, 0.03, 0.1); }, 2],
  bow: [0.42, sr => { const o = saw(sr), l = filt(sr), f = filt(sr), c = filt(sr); return t => l(o(178 + 60 * exp(-t / 0.03)) + 0.5 * sin(TAU * 356 * t), sweep(3200, 500, t / 0.12), 1.2, 0) * ad(t, 0.002, 0.055) * 0.8 + c(wh(), 2600, 1, 1) * ad(t, 0.001, 0.008) + f(wh(), sweep(5200, 1700, t / 0.25), 1.3, 1) * bell(t, 0.07, 0.05) * 0.5; }, 3],
  bowEnemy: [0.34, sr => { const o = saw(sr), l = filt(sr), f = filt(sr); return t => l(o(120 + 40 * exp(-t / 0.03)), sweep(1800, 300, t / 0.1), 1.2, 0) * ad(t, 0.002, 0.05) + f(wh(), sweep(3400, 1100, t / 0.2), 1.3, 1) * bell(t, 0.06, 0.05) * 0.35; }, 2],
  castFire: [0.6, sr => { const f = filt(sr), g = filt(sr), o = sine(sr), p = sine(sr); return t => f(wh(), 350 + 2300 * bell(t, 0.08, 0.09), 0.9, 0) * ad(t, 0.05, 0.13) * 1.1 + g(wh(), 5200, 1, 1) * ad(t, 0.02, 0.05) * 0.25 + (o(sweep(330, 660, t / 0.12)) + 0.6 * p(sweep(495, 990, t / 0.12))) * ad(t, 0.02, 0.1) * 0.22; }, 2],
  dragonFire: [0.55, sr => { const th = throat(sr), f = filt(sr); return t => th(sweep(420, 230, t / 0.2), 900, 1900, 3300, 0.5, 0.15) * ad(t, 0.015, 0.07) * 0.8 + f(wh(), 300 + 1900 * bell(t, 0.11, 0.09), 0.9, 0) * bell(t, 0.13, 0.1) * 0.9; }, 2],

  hitFlesh: [0.2, sr => { const o = sine(sr), f = filt(sr), k = 0.9 + random() * 0.3; return t => tanh(o(sweep(210 * k, 75, t / 0.06)) * 1.6) * ad(t, 0.001, 0.045) + f(wh(), 1100 * k, 1, 1) * ad(t, 0.001, 0.022) * 1.2; }, 4],
  hitSlime: [0.26, sr => { const o = sine(sr), f = filt(sr), k = 0.85 + random() * 0.4; return t => f(wh(), (420 + 800 * abs(sin(t * 46))) * k, 5, 1) * ad(t, 0.004, 0.05) * 2 + o((190 + 260 * bell(t, 0.07, 0.04)) * k) * ad(t, 0.004, 0.05) * 0.8; }, 4],
  hitBone: [0.18, sr => { const a = bone(), b = bone(), f = filt(sr); return t => a(t) * 0.7 + b(max(0, t - 0.018)) * 0.4 + f(wh(), 3200, 1, 1) * ad(t, 0.001, 0.01); }, 4],
  hitStone: [0.26, sr => { const a = stone(), o = sine(sr), f = filt(sr); return t => a(t) * 0.8 + o(sweep(150, 60, t / 0.08)) * ad(t, 0.001, 0.05) * 0.8 + f(wh(), 1900, 0.8, 1) * ad(t, 0.001, 0.03); }, 4],
  hitBat: [0.18, sr => { const o = sine(sr), q = sine(sr), f = filt(sr), k = 0.9 + random() * 0.3; return t => o(sweep(340 * k, 130, t / 0.05)) * ad(t, 0.001, 0.035) + f(wh(), 2300, 1, 1) * ad(t, 0.001, 0.02) * 0.8 + q((2500 - 5000 * t) * k + 300 * sin(t * 380)) * ad(t, 0.012, 0.03) * 0.22; }, 3],
  crit: [0.42, sr => { const m = ring([[1870, 1], [2825, 0.8], [4170, 0.6], [5420, 0.45], [7650, 0.3]], 0.16), o = sine(sr), f = filt(sr); return t => m(t) * 0.35 * min(1, t * 900) + tanh(o(sweep(260, 62, t / 0.07)) * 2) * ad(t, 0.001, 0.06) * 0.8 + f(wh(), 3600, 0.8, 2) * ad(t, 0.001, 0.02) * 0.7; }, 2],

  dieSlime: [0.42, sr => { const o = sine(sr), f = filt(sr), dr = clacks(6, 0.25, () => { const k = 500 + random() * 700; return t => sin(TAU * (k * t + k * 5 * t * t)) * exp(-t / 0.018); }); return t => o(sweep(170, 820, t / 0.07)) * ad(t, 0.004, 0.04) * 0.9 + f(wh(), sweep(2200, 350, t / 0.16), 1.6, 0) * ad(max(0, t - 0.03), 0.004, 0.06) * 0.9 + dr(max(0, t - 0.08)) * 0.25; }, 3],
  dieGoblin: [0.45, sr => { const th = throat(sr), o = sine(sr), k = 0.85 + random() * 0.4; return t => th(k * (260 + 210 * bell(t, 0.05, 0.05) - 260 * t), mix(850, 420, t / 0.3), mix(1700, 1000, t / 0.3), 2900, 0.35, 0.12) * ad(t, 0.012, 0.11) + o(sweep(150, 55, t / 0.09)) * ad(max(0, t - 0.1), 0.002, 0.05) * 0.5; }, 4],
  dieBat: [0.34, sr => { const o = sine(sr), m = sine(sr), f = filt(sr), k = 0.9 + random() * 0.35; return t => o(k * (sweep(3300, 1300, t / 0.2) + 500 * m(70))) * ad(t, 0.006, 0.07) * 0.5 + f(wh(), 900, 1.2, 1) * (0.5 + 0.5 * sin(t * 170)) * ad(t, 0.01, 0.09) * 0.8; }, 3],
  dieBone: [0.75, sr => { const c = clacks(12, 0.5, bone), f = filt(sr); return t => c(t) * 0.7 + f(wh(), 1500, 0.8, 1) * ad(t, 0.001, 0.03) * 0.8; }, 3],
  dieBrute: [0.95, sr => { const th = throat(sr), o = sine(sr), f = filt(sr), k = 0.9 + random() * 0.2; return t => tanh(th(k * (112 + 40 * bell(t, 0.08, 0.08) - 60 * t), mix(700, 330, t / 0.5), mix(1150, 700, t / 0.5), 2400, 0.55, 0.1) * 2) * ad(t, 0.03, 0.2) * 0.8 + (o(sweep(120, 38, t / 0.2)) * 1.2 + f(wh(), 500, 0.8, 0)) * ad(t - 0.36, 0.003, 0.12) * 0.8; }, 2],
  roarOgre: [2.1, sr => { const th = throat(sr), t2 = throat(sr), l = filt(sr); return t => { const e = min(1, t / 0.12) * (t < 1.1 ? 1 : exp((1.1 - t) / 0.28)), f = 74 + 34 * bell(t, 0.45, 0.35) - 14 * max(0, t - 0.9), op = bell(t, 0.55, 0.5); return l(tanh((th(f, 360 + 420 * op, 780 + 420 * op, 2350, 0.75, 0.22) + 0.7 * t2(f * 0.5, 300 + 300 * op, 900, 2600, 0.5, 0.1)) * 3.2), 4200, 0.7, 0) * e; }; }],
  roarGolem: [2.6, sr => { const th = throat(sr), f = filt(sr), r = clacks(26, 1.9, stone), o = sine(sr), m = ring([[523, 1], [787, 0.7], [1190, 0.6], [2110, 0.3]], 0.9); return t => { const e = min(1, t / 0.25) * (t < 1.4 ? 1 : exp((1.4 - t) / 0.35)); return tanh(th(50 + 16 * bell(t, 0.7, 0.5), 260 + 260 * bell(t, 0.7, 0.6), 620, 1500, 0.85, 0.3) * 3.4) * e * 0.8 + f(wh(), 260, 1.2, 0) * e * (0.6 + 0.4 * sin(t * 61)) * 1.2 + r(t) * 0.35 + o(41) * e * 0.4 + m(max(0, t - 0.15)) * 0.06 * min(1, max(0, t - 0.15) * 8); }; }],
  bossDie: [3.2, sr => { const th = throat(sr), f = filt(sr), o = sine(sr), r = clacks(34, 2.2, stone); return t => tanh(th(sweep(118, 34, t / 1.7), mix(760, 260, t / 1.6), mix(1200, 560, t / 1.6), 2300, 0.7, 0.2) * 3) * min(1, t / 0.05) * exp(-max(0, t - 0.8) / 0.4) * 0.7 + (tanh(o(sweep(95, 26, (t - 1.1) / 0.5)) * 2) + f(wh(), sweep(1600, 90, (t - 1.1) / 0.8), 0.8, 0) * 1.3) * ad(t - 1.1, 0.004, 0.42) + r(t) * 0.3; }],
  grunt: [0.6, sr => { const th = throat(sr); return t => tanh(th(82 + 50 * bell(t, 0.16, 0.12), mix(420, 720, t / 0.2), 1050, 2300, 0.7, 0.16) * 2.6) * ad(t, 0.05, 0.14); }, 2],

  boom: [0.85, sr => { const o = sine(sr), f = filt(sr), c = filt(sr); return t => tanh((tanh(o(sweep(135, 36, t / 0.18)) * 2.4) * ad(t, 0.002, 0.13) + f(wh(), sweep(3400, 130, t / 0.35), 0.8, 0) * ad(t, 0.003, 0.14) * 1.5) * 1.3) + (rnd() < 0.004 ? 1 : 0) * c(wh(), 3000, 1, 1) * ad(t, 0.05, 0.25) * 2; }, 3],
  bigBoom: [1.9, sr => { const o = sine(sr), f = filt(sr), g = filt(sr), r = clacks(16, 1.0, stone); return t => tanh((tanh(o(sweep(110, 27, t / 0.4)) * 3) * ad(t, 0.002, 0.34) + f(wh(), sweep(4200, 80, t / 0.7), 0.8, 0) * ad(t, 0.003, 0.3) * 1.6) * 1.5) + g(wh(), 140, 1, 0) * ad(t, 0.1, 0.6) + r(max(0, t - 0.12)) * 0.22; }, 2],
  slam: [0.8, sr => { const o = sine(sr), f = filt(sr), r = clacks(9, 0.4, stone); return t => tanh((tanh(o(sweep(170, 40, t / 0.12)) * 3) * ad(t, 0.001, 0.12) + f(wh(), sweep(2600, 180, t / 0.18), 0.9, 0) * ad(t, 0.001, 0.07) * 1.6) * 1.4) + r(max(0, t - 0.04)) * 0.28; }, 3],
  spikes: [0.8, sr => { const r = clacks(14, 0.18, stone), m = ring([[1320, 1], [1987, 0.8], [2960, 0.6], [4410, 0.4]], 0.3), o = sine(sr), f = filt(sr); return t => r(t) * 0.5 + m(t) * 0.16 * min(1, t * 100) + tanh(o(sweep(160, 45, t / 0.1)) * 2) * ad(t, 0.002, 0.1) * 0.8 + f(wh(), sweep(900, 4000, t / 0.08), 1.5, 1) * ad(t, 0.02, 0.05) * 0.8; }, 2],
  rock: [0.4, sr => { const r = clacks(7, 0.12, stone), f = filt(sr); return t => r(t) * 0.7 + f(wh(), 900, 0.8, 1) * ad(t, 0.001, 0.05); }, 3],
  zap: [1.3, sr => { const f = filt(sr), g = filt(sr), l = filt(sr), o = saw(sr); let gate = 1; return t => { if (rnd() < 0.006) gate = rnd() < 0.5 ? 0.15 : 1; return tanh((f(wh(), 3300, 0.7, 2) * gate * ad(t, 0.001, 0.05) * 1.4 + g(o(110 + 900 * rnd()), 2200, 2, 1) * gate * ad(t, 0.001, 0.09) * 1.1 + l(wh(), sweep(1100, 90, t / 0.5), 0.8, 0) * ad(t, 0.006, 0.3) * 1.5) * 1.4); }; }, 3],
  frost: [0.5, sr => { const p = [...Array(7)].map(() => [random() * 0.2, 2600 + random() * 4200]); return t => { let s = 0; for (const [at, f] of p) if (t > at) s += sin(TAU * f * (t - at)) * exp((at - t) / 0.06); return s * 0.3; }; }, 3],
  block: [0.9, sr => { const m = ring([[660, 1], [1108, 0.8], [1760, 0.7], [2640, 0.5], [4430, 0.3]], 0.34), o = sine(sr), f = filt(sr); return t => m(t) * 0.35 * min(1, t * 500) + o(sweep(230, 70, t / 0.08)) * ad(t, 0.001, 0.07) * 0.8 + f(wh(), 5200, 0.8, 2) * ad(t, 0.001, 0.03) * 0.5; }],
  shieldUp: [0.9, sr => { const o = sine(sr), p = sine(sr), q = sine(sr); return t => (o(sweep(523, 1046, t / 0.3)) + 0.6 * p(sweep(784, 1568, t / 0.3)) + 0.3 * q(sweep(1318, 2637, t / 0.3))) * ad(t, 0.18, 0.2) * 0.5; }],
  hurt: [0.45, sr => { const o = sine(sr), f = filt(sr), m = ring([[930, 1], [1460, 0.7], [2330, 0.5]], 0.09); return t => tanh((tanh(o(sweep(200, 48, t / 0.1)) * 3) * ad(t, 0.001, 0.09) + f(wh(), sweep(1700, 300, t / 0.1), 1, 0) * ad(t, 0.001, 0.06) * 1.4) * 1.3) + m(t) * 0.22 * min(1, t * 400); }, 3],
  heartbeat: [0.6, sr => { const o = sine(sr), p = sine(sr); return t => tanh((o(sweep(88, 46, t / 0.1)) * ad(t, 0.008, 0.055) + p(sweep(78, 42, (t - 0.2) / 0.1)) * ad(t - 0.2, 0.008, 0.06) * 0.8) * 2.4); }],
  dash: [0.42, sr => { const f = filt(sr), g = filt(sr); return t => f(wh(), sweep(2600, 420, t / 0.26), 1.1, 1) * ad(t, 0.03, 0.09) * 1.5 + g(wh(), 700, 1, 1) * bell(t, 0.1, 0.07) * (0.6 + 0.4 * sin(t * 190)) * 0.9; }, 2],
  stepGrass: [0.16, sr => { const f = filt(sr), g = filt(sr), k = 0.8 + random() * 0.5; return t => f(wh(), 1900 * k, 0.9, 1) * (ad(t, 0.008, 0.018) + 0.6 * ad(t - 0.05, 0.008, 0.016)) + g(wh(), 260 * k, 1, 0) * ad(t, 0.003, 0.02) * 1.3; }, 5],
  stepStone: [0.14, sr => { const f = filt(sr), o = sine(sr), k = 0.85 + random() * 0.35; return t => f(wh(), 2700 * k, 1.4, 1) * ad(t, 0.001, 0.009) + o(sweep(240 * k, 90, t / 0.03)) * ad(t, 0.001, 0.02) * 0.9; }, 5],
  bossStep: [0.55, sr => { const o = sine(sr), f = filt(sr); return t => tanh((o(sweep(105, 34, t / 0.12)) * ad(t, 0.003, 0.11) + f(wh(), 420, 0.9, 0) * ad(t, 0.003, 0.07) * 0.8) * 2); }, 3],
  portal: [0.85, sr => { const f = filt(sr), o = sine(sr), p = sine(sr); return t => { const e = min(1, (t / 0.62) ** 2) * (t < 0.62 ? 1 : exp((0.62 - t) / 0.05)); return (f(wh(), sweep(180, 1500, t / 0.62), 3, 1) * 1.3 + o(sweep(92, 185, t / 0.62)) * 0.5 + p(sweep(97, 262, t / 0.62)) * 0.4) * e; }; }, 2],
  portalBig: [1.6, sr => { const f = filt(sr), o = sine(sr), p = saw(sr), l = filt(sr); return t => { const e = min(1, (t / 1.35) ** 2) * (t < 1.35 ? 1 : exp((1.35 - t) / 0.06)); return (f(wh(), sweep(120, 1900, t / 1.35), 2.5, 1) * 1.5 + o(sweep(46, 98, t / 1.35)) * 0.8 + l(p(sweep(49, 104, t / 1.35)), 700, 1, 0) * 0.5) * e; }; }],
  warn: [1.0, sr => { const o = saw(sr), p = saw(sr, 0.3), l = filt(sr); return t => l(o(sweep(98, 147, t / 0.95)) + p(sweep(103.8, 155.6, t / 0.95)), sweep(260, 2100, t / 0.95), 1.6, 0) * min(1, t / 0.7) ** 1.5 * (t < 0.95 ? 1 : exp((0.95 - t) / 0.01)) * (0.72 + 0.28 * sin(TAU * t * mix(6, 15, t))); }],
  heal: [0.9, sr => { const h = f => ring([[f, 1], [f * 2, 0.35], [f * 3.01, 0.12]], 0.3), a = h(523.25), b = h(659.25), c = h(783.99); return t => a(t) * min(1, t * 80) * 0.5 + b(max(0, t - 0.08)) * min(1, max(0, t - 0.08) * 80) * 0.5 + c(max(0, t - 0.16)) * min(1, max(0, t - 0.16) * 80) * 0.6; }],
  equip: [0.8, sr => { const f = filt(sr), m = ring([[1244, 1], [2093, 0.8], [3322, 0.6], [4978, 0.4]], 0.3), o = sine(sr); return t => f(wh(), sweep(2300, 6800, t / 0.16), 2.2, 1) * bell(t, 0.1, 0.05) * 1.3 + m(max(0, t - 0.14)) * 0.26 * min(1, max(0, t - 0.14) * 300) + o(sweep(210, 80, (t - 0.14) / 0.06)) * ad(t - 0.14, 0.001, 0.04) * 0.7; }],
  tap: [0.1, sr => { const m = ring([[720, 1], [1830, 0.35]], 0.018), f = filt(sr); return t => m(t) + f(wh(), 3000, 1, 1) * ad(t, 0.001, 0.004) * 0.5; }],
  open: [0.4, sr => { const f = filt(sr); return t => f(wh(), sweep(700, 2600, t / 0.2), 1, 1) * bell(t, 0.1, 0.06); }],
  firework: [1.2, sr => { const o = sine(sr), f = filt(sr), g = filt(sr); return t => tanh(o(sweep(150, 45, t / 0.1)) * 2) * ad(t, 0.002, 0.08) * 0.7 + f(wh(), sweep(3000, 300, t / 0.2), 0.8, 0) * ad(t, 0.002, 0.09) + (rnd() < 0.012 ? 6 : 0) * g(wh(), 4500, 0.8, 2) * ad(t - 0.12, 0.05, 0.28); }, 3],
  // nature
  bird: [0.9, sr => { const o = sine(sr), n = 2 + floor(random() * 4), b = 2300 + random() * 1700, up = random() < 0.5 ? 1 : -1, tr = random() < 0.4 ? 260 : 0, sp = 0.11 + random() * 0.07; return t => { const i = floor(t / sp), u = t - i * sp; if (i >= n) return o(b) * 0; return o(b * (1 + up * 0.22 * (u / sp) + 0.07 * (i % 2)) + tr * sin(u * 260)) * sin(PI * min(1, u / (sp * 0.72))) ** 2; }; }, 6],
  owl: [1.7, sr => { const o = sine(sr), f = filt(sr); return t => { const e = bell(t, 0.22, 0.1) * 0.8 + bell(t, 0.95, 0.24); return o(372 + 22 * bell(t, 0.95, 0.2) + 14 * bell(t, 0.22, 0.1) + 3 * sin(t * 40)) * e + f(wh(), 500, 2, 1) * e * 0.1; }; }],
};
// endless loops, crossfaded at the seam: [seconds, recipe]
export const LOOPS = {
  wind: [7, sr => { const f = filt(sr), g = filt(sr); return t => { const a = 0.6 + 0.4 * sin(TAU * t / 7) * sin(TAU * 2 * t / 7 + 1); return f(wh(), 330 + 260 * a, 0.9, 1) * a + g(wh(), 1500 + 700 * a, 0.7, 1) * a * a * 0.22; }; }],
  water: [4, sr => { const f = filt(sr), g = filt(sr), o = sine(sr); let bf = 900, be = 0; return () => { if (rnd() < 0.0007) { bf = 500 + rnd() * 1300; be = 0.5 + rnd() * 0.5; } be *= 0.9988; bf *= 1.00006; return f(wh(), 1500, 0.6, 1) * 0.5 + g(wh(), 5200, 0.7, 1) * 0.18 + o(bf) * be * 0.2; }; }],
  crickets: [3.6, sr => { const o = sine(sr), p = sine(sr); return t => { const a = (t % 0.9) / 0.9, b = ((t + 0.37) % 1.2) / 1.2, q = max(0, sin(TAU * 27 * t)); return o(4350) * (a < 0.45 ? sin(PI * a / 0.45) : 0) * q * 0.7 + p(3890) * (b < 0.35 ? sin(PI * b / 0.35) : 0) * q * 0.4; }; }],
};

/* ---------- instruments: { d: seconds, z: semitones per sample, make(sr, hz) } ---------- */
function string(sr, hz, bright, t60, pos) { // plucked string (Karplus-Strong)
  const P = sr / hz - 0.5, N = floor(P), fr = P - N, buf = new Float32Array(N + 2), L = N + 2, ex = new Float32Array(N + 2); let l = 0, m = 0;
  for (let i = 0; i < N; i++) { l += (wh() - l) * bright; ex[i] = l; m += l; }
  const k = max(1, floor(N * pos)); m /= N; for (let i = 0; i < N; i++) buf[i] = ex[i] - m - (i >= k ? ex[i - k] - m : 0);
  const g = pow(0.001, 1 / (hz * t60)); let w = N, y1 = 0;
  return () => { const r = (w - N + L) % L, r2 = (r - 1 + L) % L, y = buf[r] * (1 - fr) + buf[r2] * fr, o = (y + y1) * 0.5 * g; y1 = y; buf[w] = o; w = (w + 1) % L; return y; };
}
const partials = (hz, list, dec) => ring(list.map(([m, a]) => [hz * m, a]), dec);
export const INST = {
  lute: { d: 1.5, z: 4, make: (sr, hz) => { const a = string(sr, hz, 0.55, 1.9, 0.17), b = string(sr, hz * 1.0016, 0.45, 1.7, 0.13), f = filt(sr), c = filt(sr); return t => { const s = a() + b() * 0.7; return s + f(s, 210, 1.4, 1) * 0.7 + c(wh(), 1800, 1, 1) * ad(t, 0.001, 0.006) * 0.25; }; } },
  harp: { d: 2.4, z: 4, make: (sr, hz) => { const a = string(sr, hz, 0.22, 3.2, 0.4), f = filt(sr); return t => { const s = a(); return s + f(s, 320, 1, 1) * 0.5 + sin(TAU * hz * t) * exp(-t / 0.7) * 0.16; }; } },
  bass: { d: 1.4, z: 4, make: (sr, hz) => { const a = string(sr, hz, 0.3, 1.7, 0.22), l = filt(sr); return t => tanh(l(a() * 1.4 + sin(TAU * hz * t) * exp(-t / 0.5) * 0.7, 1500, 0.8, 0) * 1.3); } },
  flute: { d: 2.6, z: 3, make: (sr, hz) => { const o = phasor(sr), f = filt(sr), g = filt(sr); return t => { const v = min(1, max(0, t - 0.22) / 0.3), p = TAU * o(hz * (1 + 0.0055 * v * sin(TAU * 5.1 * t) - 0.02 * exp(-t / 0.018))), e = min(1, t / 0.055) * (1 + 0.1 * v * sin(TAU * 5.1 * t)), n = wh(); return (sin(p) + 0.42 * sin(2 * p) + 0.16 * sin(3 * p) + 0.07 * sin(4 * p) + 0.03 * sin(5 * p)) * e + f(n, hz * 2, 3, 1) * 0.1 * e + g(n, 3400, 1, 1) * 0.35 * ad(t, 0.01, 0.03); }; } },
  fiddle: { d: 2.6, z: 3, make: (sr, hz) => { const o = saw(sr), a = filt(sr), b = filt(sr), c = filt(sr), l = filt(sr); return t => { const v = min(1, max(0, t - 0.16) / 0.25), s = o(hz * (1 + 0.0075 * v * sin(TAU * 5.7 * t) - 0.012 * exp(-t / 0.03))) + wh() * (0.05 + 0.35 * exp(-t / 0.025)); return l(s * 0.4 + a(s, 290, 2.5, 1) * 0.7 + b(s, 520, 3, 1) * 0.6 + c(s, 2600, 1.8, 1) * 0.7, 5200, 0.8, 0) * min(1, t / 0.05) * (1 + 0.14 * v * sin(TAU * 5.7 * t + 0.6)); }; } },
  strings: { d: 4.4, z: 4, sr: 32000, make: (sr, hz) => { const o = [0.9958, 0.9987, 1.0013, 1.0045].map((d, i) => [saw(sr, i * 0.23), d]), l = filt(sr), b = filt(sr); return t => { let s = 0; for (let i = 0; i < 4; i++) s += o[i][0](hz * o[i][1] * (1 + 0.003 * sin(TAU * (4.6 + i * 0.4) * t + i))); return l(s * 0.3 + b(s, 480, 1.5, 1) * 0.2, 700 + hz * 3.2, 0.7, 0) * min(1, t / 0.22); }; } },
  spic: { d: 0.4, z: 4, sr: 32000, make: (sr, hz) => { const a = saw(sr), b = saw(sr, 0.4), c = saw(sr, 0.7), l = filt(sr); return t => l((a(hz * 0.997) + b(hz) + c(hz * 1.004)) * 0.35 + wh() * 0.5 * exp(-t / 0.012), 500 + 3800 * exp(-t / 0.07), 1, 0) * ad(t, 0.007, 0.1); } },
  choir: { d: 4.4, z: 4, sr: 32000, make: (sr, hz) => { const o = [0.994, 1, 1.0055].map((d, i) => [saw(sr, i * 0.3), d]), a = filt(sr), b = filt(sr), c = filt(sr), l = filt(sr); return t => { let s = 0; for (let i = 0; i < 3; i++) s += o[i][0](hz * o[i][1] * (1 + 0.006 * sin(TAU * (4.9 + i * 0.5) * t + i * 2))); s += wh() * 0.12; return l(a(s, 640, 5, 1) + b(s, 1080, 7, 1) * 0.6 + c(s, 2650, 8, 1) * 0.3 + s * 0.05, 4000, 0.7, 0) * min(1, t / 0.28); }; } },
  brass: { d: 2.4, z: 3, sr: 32000, make: (sr, hz) => { const a = saw(sr), b = saw(sr, 0.5), l = filt(sr); return t => { const e = min(1, t / 0.045), br = exp(-t / 0.35), v = 1 + 0.004 * min(1, t) * sin(TAU * 5 * t) - 0.02 * exp(-t / 0.02); return tanh(l((a(hz * v) + b(hz * 1.003 * v)) * 0.6, 420 + hz * (2.2 + 4 * br) * e, 1, 0) * 1.5) * e; }; } },
  bell: { d: 1.9, z: 4, make: (sr, hz) => { const p = partials(hz, [[1, 1], [2.004, 0.4], [4.07, 0.3], [6.9, 0.12]], 0.75); return t => p(t) * min(1, t * 400); } },
  marimba: { d: 0.7, z: 4, make: (sr, hz) => { const p = partials(hz, [[1, 1], [3.93, 0.28], [9.4, 0.1]], 0.2), f = filt(sr); return t => p(t) * min(1, t * 500) + f(wh(), 1400, 1, 1) * ad(t, 0.001, 0.006) * 0.4; } },
  // drums ignore pitch
  doum: { d: 0.6, make: sr => { const o = sine(sr), f = filt(sr); return t => tanh((o(sweep(150, 64, t / 0.07)) * ad(t, 0.002, 0.15) + f(wh(), 900, 0.8, 0) * ad(t, 0.001, 0.014)) * 1.6); } },
  tek: { d: 0.2, make: sr => { const f = filt(sr), o = sine(sr); return t => f(wh(), 2500, 1.4, 1) * ad(t, 0.001, 0.028) * 1.5 + o(sweep(480, 330, t / 0.03)) * ad(t, 0.001, 0.03) * 0.6; } },
  taiko: { d: 1.3, make: sr => { const o = sine(sr), p = sine(sr), f = filt(sr); return t => tanh((o(sweep(128, 58, t / 0.09)) * ad(t, 0.002, 0.3) + p(sweep(210, 101, t / 0.06)) * ad(t, 0.002, 0.09) * 0.5 + f(wh(), sweep(2600, 300, t / 0.06), 0.8, 0) * ad(t, 0.001, 0.03)) * 1.9); } },
  tom: { d: 0.7, make: sr => { const o = sine(sr), f = filt(sr); return t => tanh((o(sweep(230, 118, t / 0.07)) * ad(t, 0.002, 0.15) + f(wh(), 1500, 0.8, 0) * ad(t, 0.001, 0.018)) * 1.6); } },
  snare: { d: 0.35, make: sr => { const o = sine(sr), f = filt(sr), g = filt(sr); return t => o(sweep(290, 185, t / 0.03)) * ad(t, 0.001, 0.05) * 0.8 + f(wh(), 1900, 0.7, 1) * ad(t, 0.001, 0.075) * 1.2 + g(wh(), 6000, 0.7, 2) * ad(t, 0.001, 0.05) * 0.5; } },
  shaker: { d: 0.12, make: sr => { const f = filt(sr); return t => f(wh(), 6400, 1.2, 1) * bell(t, 0.03, 0.018); } },
  tamb: { d: 0.4, make: sr => { const f = filt(sr), m = ring([[5230, 1], [6890, 0.9], [8420, 0.8], [10100, 0.6]], 0.12); return t => f(wh(), 7600, 0.9, 2) * ad(t, 0.002, 0.035) + m(t) * 0.22; } },
  crash: { d: 2.6, make: sr => { const f = filt(sr), g = filt(sr), m = ring([[3170, 1], [4410, 0.9], [5870, 0.8], [7230, 0.7]], 0.9); return t => f(wh(), 5200, 0.7, 2) * ad(t, 0.002, 0.45) + g(wh(), 2600, 1, 1) * ad(t, 0.002, 0.12) * 0.7 + m(t) * 0.07; } },
  riser: { d: 2.0, make: sr => { const f = filt(sr); return t => f(wh(), sweep(900, 7500, t / 1.9), 1, 1) * min(1, t / 1.9) ** 2.6 * (t < 1.9 ? 1 : exp((1.9 - t) / 0.02)); } },
};

/* ---------- rendering, a slice at a time ---------- */
export const instBase = (n, m) => { const z = INST[n].z; return z ? Math.round(m / z) * z : 0; };
export class Job {
  constructor(key) {
    this.key = key; const [k, name, v] = key.split(':');
    const def = k === 'i' ? INST[name] : null, src = k === 's' ? SFX[name] : k === 'l' ? LOOPS[name] : null;
    if (!def && !src) throw new Error('unknown sound ' + key);
    this.sr = def?.sr || SR; this.n = floor((def ? def.d : src[0]) * this.sr); this.xf = k === 'l' ? floor(this.sr * 0.5) : 0;
    this.fn = def ? def.make(this.sr, midiHz(+v)) : src[1](this.sr); this.data = new Float32Array(this.n + this.xf); this.i = 0;
  }
  run(until) { // returns true when finished
    const { data, fn, sr } = this, N = data.length;
    while (this.i < N) { const e = min(N, this.i + 1024); for (let i = this.i; i < e; i++) data[i] = fn(i / sr); this.i = e; if (performance.now() > until) break; }
    return this.i >= N;
  }
  samples() { // finished sound: seam blended, level evened out
    let { data } = this; const { n, xf, sr } = this;
    if (xf) { for (let i = 0; i < xf; i++) { const k = i / xf; data[i] = data[i] * Math.sqrt(k) + data[n + i] * Math.sqrt(1 - k); } data = data.slice(0, n); }
    let p = 1e-6; for (let i = 0; i < n; i++) { if (!(abs(data[i]) < 1e3)) data[i] = 0; p = max(p, abs(data[i])); }
    const g = 0.9 / p, fo = xf ? 0 : floor(sr * 0.02); for (let i = 0; i < n; i++) data[i] *= i > n - fo ? g * (n - i) / fo : g;
    return data;
  }
}
export function toBuffer(data, sr) { const b = new AudioBuffer({ length: data.length, numberOfChannels: 1, sampleRate: sr }); b.copyToChannel(data, 0); return b; }
// village-square reverb: a short burst of darkening, stereo noise
export function reverbBuffer(ctx) {
  const sr = ctx.sampleRate, n = floor(sr * 2.1), b = ctx.createBuffer(2, n, sr);
  for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let l = 0; const pre = floor(sr * 0.014); for (let i = pre; i < n; i++) { const t = (i - pre) / sr; l += (wh() - l) * (0.75 * exp(-t / 0.55) + 0.07); d[i] = l * exp(-t / 0.42) * (t < 0.01 ? t / 0.01 : 1); } }
  return b;
}
