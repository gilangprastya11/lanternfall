// Ways of walking that several kinds share. see: distance and direction to the hero, go: the heading, which they change.
// Each returns how fast to walk: 0 stands still, 1 is normal.
import { P } from '../core/state.js';
import { clearLine } from './path.js';

/** Walks in snaking lines. */
export function weave(e, t, go, amount = 0.7) {
  const w = Math.sin(t * 3 + e.seed) * amount;
  const c = Math.cos(w);
  const s = Math.sin(w);
  [go.x, go.z] = [go.x * c - go.z * s, go.x * s + go.z * c];
}
/** For shooters: backs off when close, circles at a good distance, otherwise comes closer. */
export function keepDistance(e, t, see, go, near, far) {
  if (see.d < near) {
    go.x = -see.dx;
    go.z = -see.dz;
  } else if (see.d < far && clearLine(e.x, e.z, P.x, P.z, 0.3)) {
    const side = Math.sin(e.seed + t * 0.5) < 0 ? -0.5 : 0.5;
    go.x = -see.dz * side;
    go.z = see.dx * side;
  }
  return 1;
}
/** For fighters: waits its turn a step away from the hero, moving around it. */
export function holdOff(e, see, go, hold, pace = 0.45) {
  const room = see.d - e.r - hold;
  if (room > 0.5) return 1;
  const side = e.seed % 2 < 1 ? -1 : 1;
  const back = room < -0.3 ? 0.9 : 0;
  go.x = -see.dz * side - see.dx * back;
  go.z = see.dx * side - see.dz * back;
  return pace;
}
