// Poses of the ordinary attacks: wind up, strike, recover. The names are in data/attacks.js (pose).
import { easeOut, lerp } from '../core/util.js';

// arms as [forward (negative is up), turn, out]
const POSES = {
  stab: {
    wind: { armR: [0.7, -0.3, 0.35], armL: [-0.6, 0, -0.2], turn: -0.5, bend: -0.05 },
    hit: { armR: [-1.6, 0.25, 0], armL: [0.4, 0, -0.3], turn: 0.55, bend: 0.32 },
  },
  cut: {
    wind: { armR: [-1.5, -0.9, 0.9], armL: [-0.5, 0, -0.4], turn: -0.9, bend: 0 },
    hit: { armR: [-1.35, 0.9, -0.2], armL: [0.3, 0, -0.5], turn: 0.9, bend: 0.22 },
  },
  overhead: {
    wind: { armR: [-3, 0, 0.1], armL: [-2.8, 0, -0.1], turn: 0, bend: -0.3 },
    hit: { armR: [-0.55, 0, 0], armL: [-0.5, 0, 0], turn: 0, bend: 0.55 },
  },
  throw: {
    wind: { armR: [-2.8, 0.2, 0.3], armL: [-0.7, 0, -0.3], turn: -0.35, bend: -0.22 },
    hit: { armR: [-0.7, 0, 0], armL: [0.2, 0, -0.2], turn: 0.35, bend: 0.3 },
  },
  cast: {
    wind: { armR: [-2.7, 0, 0.5], armL: [-2.7, 0, -0.5], turn: 0, bend: -0.18 },
    hit: { armR: [-1.3, 0, 0.2], armL: [-1.3, 0, -0.2], turn: 0, bend: 0.2 },
  },
  bash: {
    wind: { armR: [0.5, 0, 0.3], armL: [-0.7, 0.5, 0.2], turn: 0.5, bend: 0.1 },
    hit: { armR: [0.6, 0, 0.3], armL: [-1.6, 0.2, 0.1], turn: -0.35, bend: 0.4 },
  },
  draw: {
    wind: { armR: [-1.4, -0.55, 0], armL: [-1.5, 0.15, 0], turn: 0.35, bend: 0 },
    hit: { armR: [-0.8, -0.9, 0], armL: [-1.5, 0.15, 0], turn: 0.35, bend: -0.06 },
  },
};

/** Sets the pose of a two-legged enemy that is attacking. Returns how quickly to move there. */
export function walkerAttack(e, pose) {
  const { move, phase, t } = e.atk;
  const p = POSES[move.pose || 'throw'];
  if (!p || !p[phase === 'wind' ? 'wind' : 'hit']) return 0;
  if (phase === 'rest' && t > move.rest * 0.45) return 8; // straightens up again
  Object.assign(pose, phase === 'wind' ? p.wind : p.hit);
  return phase === 'wind' ? 9 : 34;
}

/** Slimes press themselves flat, then stretch in the jump. */
export function squash(e, dt) {
  const { phase, t, move } = e.atk;
  const b = e.parts.body;
  const flat =
    phase === 'wind' ? 0.45 * easeOut(Math.min(1, (t / move.wind) * 1.3)) : phase === 'hit' ? -0.28 : 0.3 * Math.exp(-t * 6);
  const k = 1 - Math.exp(-18 * dt);
  b.scale.set(lerp(b.scale.x, 1 + flat * 0.6, k), lerp(b.scale.y, 1 - flat, k), lerp(b.scale.z, 1 + flat * 0.6, k));
  b.position.y = 0;
  b.rotation.x = 0;
}

/** Bats and imps rear up, then shoot forward with the wings folded. */
export function dive(e) {
  const p = e.parts;
  const { phase } = e.atk;
  if (phase === 'wind') p.body.rotation.x = -0.75;
  if (phase !== 'hit') return;
  p.body.rotation.x = 1.0;
  p.body.position.y = 1;
  p.wl.rotation.z = -0.9;
  p.wr.rotation.z = 0.9;
}
