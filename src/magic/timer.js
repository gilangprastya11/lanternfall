// Spells that go off every few seconds share this clock.
import { S, L } from '../core/state.js';
import { cooldown } from '../core/stats.js';

const left = {};
export const resetTimers = () => Object.keys(left).forEach(k => delete left[k]);

/** Calls cast(level) every `secs(level)` seconds while the skill is known. If cast returns false it tries again soon. */
export function every(key, dt, secs, cast) {
  const l = L(key);
  if (!l || S.phase === 'cleared') return;
  left[key] = (left[key] ?? 1) - dt;
  if (left[key] > 0) return;
  left[key] = cast(l) === false ? 0.3 : cooldown(secs(l));
}
