// How the hero holds and swings each weapon.
// Arms are [forward, turn, side, elbow]. A swing gets p: 0 to 1 through the attack, e: the same but fast first, sp: up and back down.
import { lerp, easeOut } from '../core/util.js';

/** Resting arms. s: the walking swing (-1 to 1), m: how fast the hero walks (0 to 1). */
export const HOLD = {
  sword: (s, m) => ({ aR: [-0.35 + s * 0.25 * m, 0.1, 0.18, -0.55] }),
  bow: () => ({ aL: [-0.75, 0.2, -0.1, -0.35] }),
  hammer: (s, m) => ({ aR: [-0.3 + s * 0.18 * m, 0, 0.12, -0.55] }),
  staff: (s, m) => ({ aR: [-0.65 + s * 0.12 * m, 0, 0.18, 0.6] }),
  spear: (s, m) => ({ aR: [-0.8 + s * 0.1 * m, 0.1, 0.12, -0.35] }),
  daggers: (s, m) => ({ aL: [-0.4 - s * 0.35 * m, 0.15, -0.15, -0.9], aR: [-0.4 + s * 0.35 * m, -0.15, 0.15, -0.9] }),
  axe: (s, m) => ({ aR: [-0.5 + s * 0.2 * m, 0.1, 0.3, -0.8], aL: [-0.3 - s * 0.4 * m, 0, -0.1, -0.7] }),
  scythe: (s, m) => ({ aR: [-0.7 + s * 0.12 * m, 0.2, 0.25, 0.3], aL: [-0.45, -0.3, 0, -0.9] }),
  katana: (s, m) => ({ aR: [0.35 + s * 0.2 * m, 0, 0.3, -0.2], aL: [-0.35 - s * 0.3 * m, 0, -0.1, -0.8] }),
  crossbow: () => ({ aR: [-1.05, -0.1, 0.05, -0.35], aL: [-1.0, -0.5, 0, -0.5] }),
  chakram: (s, m) => ({ aR: [-0.3 + s * 0.4 * m, 0, 0.35, -0.5] }),
  wand: (s, m) => ({ aR: [-0.9 + s * 0.15 * m, 0, 0.15, -0.4] }),
};

/** During an attack. by and bx turn and bend the body, lift raises it, spin turns the whole hero. */
export const SWING = {
  sword: (p, e) => ({ aR: [-1.5, lerp(1.6, -1.8, e), 0, 0], aL: [-0.5, 0.4, -0.5, -0.8], by: lerp(0.7, -0.75, e), bx: 0.12 }),
  bow: p => ({ aL: [-1.57, 0.05, 0, 0], aR: [-1.45, -0.15 - 0.35 * (1 - p), 0.1, -1.7 * (1 - p)], by: 0.35 }),
  hammer(p) {
    const u = p < 0.4 ? easeOut(p / 0.4) : 1 - ((p - 0.4) / 0.6) ** 0.6;
    return {
      aR: [lerp(-0.75, -3.0, u), 0, 0, -0.35 * u],
      aL: [lerp(-0.75, -2.9, u), 0, 0.45, -0.5],
      bend: p > 0.4 ? 0.42 * (1 - (p - 0.4) / 0.6) : -0.24 * u,
      lift: p < 0.4 ? u * 0.12 : 0,
    };
  },
  daggers(p, e, sp, alt) {
    const stab = [-0.6 - 1.05 * sp, 0, 0, -0.9 * (1 - sp)];
    return alt ? { aR: stab, by: -0.45 * sp, bx: 0.15 } : { aL: stab, by: 0.45 * sp, bx: 0.15 };
  },
  staff: (p, e, sp) => ({ aR: [lerp(-2.7, -1.35, e), 0, 0, lerp(-0.4, 0.5, e)], by: -0.2, bx: 0.12 * sp }),
  spear: (p, e, sp) => ({
    aR: [-1.57, 0, 0, 0],
    aL: [-1.0, -0.3, 0, -0.8],
    by: lerp(0.35, -0.35, sp),
    bx: 0.1,
    reach: sp * 0.75,
  }),
  axe: (p, e) => ({ aR: [-1.5, 0.1, 0.9, 0], aL: [-1.2, 0.3, -0.7, -0.5], bx: 0.1, spin: Math.PI * 2 * e }),
  scythe: (p, e) => ({
    aR: [-1.45, lerp(1.9, -2.0, e), 0, 0],
    aL: [-1.3, lerp(1.0, -0.9, e), 0, -0.4],
    by: lerp(1.0, -1.0, e),
    bx: 0.22,
  }),
  katana(p, e, sp, alt) {
    const from = alt ? 1.5 : -1.6;
    return {
      aR: [lerp(-2.3, -1.0, alt ? e : 1 - e), lerp(from, -from, e), 0, 0],
      aL: [-0.4, 0, -0.4, -0.9],
      by: lerp(from * 0.4, -from * 0.4, e),
      bx: 0.16,
    };
  },
  crossbow: p => ({ aR: [-1.55 - 0.3 * (1 - p), 0, 0, 0], aL: [-1.4, -0.55, 0, -0.35], bend: -0.16 * (1 - p) }),
  chakram: (p, e) => ({
    aR: [-1.4, lerp(1.7, -1.2, e), 0.2, lerp(-1.2, 0, e)],
    aL: [-0.6, 0.3, -0.4, -0.5],
    by: lerp(0.9, -0.7, e),
  }),
  wand: (p, e, sp) => ({ aR: [lerp(-2.4, -1.5, e), lerp(0.4, -0.2, e), 0, lerp(-0.9, 0, e)], by: -0.15, bx: 0.08 * sp }),
};
