// Things that linger on an enemy: burning, poison, being slowed and being frozen.
import { puff } from '../fx.js';
import { rand } from '../core/util.js';
import { S } from '../core/state.js';
import { dmgEnemy } from './damage.js';

const TICK = 0.5;

/** total damage spread over `secs`; a stronger fire replaces a weaker one. */
export function setOnFire(e, total, secs) {
  const dps = total / secs;
  if (e.burnT > 0 && e.burnDps > dps) return;
  e.burnT = secs;
  e.burnDps = dps;
}
export function chill(e, amount, secs) {
  e.chillAmt = Math.max(e.chillT > 0 ? e.chillAmt : 0, amount * (e.boss ? 0.5 : 1));
  e.chillT = Math.max(e.chillT || 0, secs);
}
export function freeze(e, secs) {
  if (e.boss) chill(e, 0.4, secs);
  else e.stun = Math.max(e.stun, secs);
}

export function updateStatus(e, dt) {
  if (e.chillT > 0) {
    e.chillT -= dt;
    e.slow = Math.max(e.slow, e.chillAmt);
    if (!S.sim && Math.random() < dt * 6)
      puff('spark', e.x + rand(-e.r, e.r), rand(0.2, e.h), e.z + rand(-e.r, e.r), 0xbfeeff, 1, 0.2, 0.12, 0.7, 0.4);
  }
  if (e.burnT > 0) {
    e.burnT -= dt;
    e.burnTick = (e.burnTick || 0) - dt;
    if (!S.sim && Math.random() < dt * 12)
      puff(
        'fire',
        e.x + rand(-e.r, e.r) * 0.7,
        rand(0.3, e.h * 0.8),
        e.z + rand(-e.r, e.r) * 0.7,
        0xff7a22,
        1,
        0.3,
        0.4,
        0.4,
        1.4,
        -1,
      );
    if (e.burnTick <= 0) {
      e.burnTick = TICK;
      dmgEnemy(e, e.burnDps * TICK, 0, 0, 1, { crit: 0, col: 'fire', quiet: true });
    }
  }
}
