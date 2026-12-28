// Rewards for good footwork: hitting from behind, striking out of a dash, and knocking enemies into walls.
import { burst, ringFX } from '../fx.js';
import { angTo, adiff } from '../core/util.js';
import { S, P } from '../core/state.js';
import { dmgEnemy } from './damage.js';
import { sfx } from '../ui/sound.js';

const BEHIND = 1.05; // radians to each side
const BACKSTAB = 1.25;
const DASH_STRIKE = 1.4;
const DASH_WINDOW = 0.7; // seconds after the start of a dash

/** How much more a weapon hit does. nx, nz: the direction the blow travels in. */
export function opening(e, nx, nz) {
  let k = 1;
  if (adiff(angTo(nx, nz), e.face) < BEHIND) k *= BACKSTAB;
  if (P.dashedAt <= S.time && S.time - P.dashedAt < DASH_WINDOW) k *= DASH_STRIKE;
  return k;
}

const FAST = 4.2; // metres a second
/** Called when a wall pushed an enemy back. dx, dz: how far. */
export function wallSlam(e, dx, dz) {
  if (e.boss || !e.lastHit || e.dying) return;
  const d = Math.hypot(dx, dz);
  if (d < 0.02 || Math.hypot(e.kx, e.kz) < FAST) return;
  if (e.kx * dx + e.kz * dz >= 0) return; // it was not flying into the wall
  const pain = e.lastHit * 0.5;
  e.lastHit = 0;
  e.kx = e.kz = 0;
  dmgEnemy(e, pain, 0, dx, dz, { crit: 0, stun: 0.9 });
  ringFX(e.x, e.z, 1.5, 0xffe0a0, 0.3);
  burst(e.x, 0.8, e.z, [0xc9b48a, 0xffffff], 7, 5, 0.15, 0.4, 4);
  sfx('rock', e.x, e.z, { rate: 1.2 });
}
