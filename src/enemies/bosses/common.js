// Attacks that several bosses share.
import { audio } from '../../audio.js';
import { burst, slamFX, spikeFX, slashFX } from '../../fx.js';
import { TAU, pick, angTo } from '../../core/util.js';
import { S, P, later } from '../../core/state.js';
import { collide } from '../../core/collide.js';
import { hurtPlayer } from '../../hero/player.js';
import { telegraph, teleWedge } from '../../combat/telegraph.js';
import { inside } from '../../combat/areas.js';
import { banner } from '../../ui/hud.js';
import { sfx } from '../../ui/sound.js';
import { queueSpawn } from '../spawn.js';

export const toHero = e => angTo(P.x - e.x, P.z - e.z);
export const share = (e, k) => Math.round(e.dmg * k);
export const heroNear = (x, z, r) => Math.hypot(P.x - x, P.z - z) < r;

/** Stand and cast for `secs`. */
export function cast(e, secs) {
  e.state = 'cast';
  e.st = secs;
  sfx('grunt', e.x, e.z, { rate: 0.7 });
}

/** The blow of a slam at a place. */
export function impact(e, x, z, r, mul) {
  slamFX(x, z, r, e.def.slamCol);
  burst(x, 0.3, z, [0xc9b48a, 0xa58a5c, 0x8a8fa0], 30, 9, 0.3, 0.7, 6);
  S.shake = Math.max(S.shake, 0.6);
  sfx('bigBoom', x, z);
  audio.dip(0.5, 0.25);
  if (heroNear(x, z, r + 0.3)) hurtPlayer(share(e, mul), x, z, e);
}
/** Warns on the ground, then slams everything within r. */
export function slam(e, r, wait, mul, after) {
  e.state = 'slam';
  e.st = e.slamT = wait;
  sfx('grunt', e.x, e.z);
  telegraph(e.x, e.z, r, wait, () => {
    if (e.dying) return;
    impact(e, e.x, e.z, r, mul);
    after?.();
  });
}
/** A wide blow to the front. turn: angle away from the hero, side: 1 or -1, which way it swings. */
export function sweep(e, { r, half, wait, mul, turn = 0, side = 1, state = 'sweep' }) {
  const a = (e.lockA = toHero(e) + turn);
  if (state) e.state = state;
  e.st = e.sweepT = wait + 0.25;
  e.side = side;
  const shape = { x: e.x, z: e.z, a, r, half };
  teleWedge(e.x, e.z, a, r, half, wait, () => {
    if (e.dying) return;
    slashFX(e.x, e.z, a, r, half * 2, e.def.slamCol, e.def.h * 0.3, side);
    sfx('swingBoss', e.x, e.z, { rate: 1.1 });
    S.shake = Math.max(S.shake, 0.25);
    if (inside(shape, P.x, P.z, 0.3)) hurtPlayer(share(e, mul), e.x, e.z, e);
  });
}

/** Calls helpers in a circle around a boss. */
export function summon(e, n, kinds, text) {
  for (let k = 0; k < n; k++) {
    const a = (k / n) * TAU + Math.random();
    const o = { x: e.x + Math.sin(a) * (e.r + 2.5), z: e.z + Math.cos(a) * (e.r + 2.5) };
    collide(o, 0.6);
    queueSpawn(pick(kinds), o.x, o.z);
  }
  banner('', text, 1.4, true);
}

function spikeAt(e, x, z, r, wait) {
  telegraph(x, z, r, wait, () => {
    if (e.dying) return;
    spikeFX(x, z, r);
    if (heroNear(x, z, r + 0.3)) hurtPlayer(share(e, 0.8), x, z);
    sfx('spikes', x, z);
  });
}
/** Spikes burst out under the hero, `n` times. */
export function spikes(e, n, gap = 0.42, r = 2.2) {
  for (let k = 0; k < n; k++) later(k * gap, () => !e.dying && spikeAt(e, P.x + P.vx * 0.3, P.z + P.vz * 0.3, r, 0.75));
}
/** Spikes run away from the boss in straight lines. angles: where to. */
export function spikeLines(e, angles, long = 14, r = 1.5) {
  const { x, z } = e;
  for (const a of angles)
    for (let d = e.r + 1.5, k = 0; d < long; d += r * 1.7, k++)
      later(k * 0.11, () => !e.dying && spikeAt(e, x + Math.sin(a) * d, z + Math.cos(a) * d, r, 0.8));
}
