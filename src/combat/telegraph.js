// Red warnings on the ground before an attack lands.
import { scene } from '../gfx.js';
import { setP, releaseAll, teleLane, teleCone, telegraph as teleMesh } from '../fx.js';
import { G } from '../core/state.js';
import { sfx } from '../ui/sound.js';

const RED = 0xff3b30;
const SAFE = 0x6fe8ff;

const draw = (s, color) =>
  s.len
    ? teleLane(s.x, s.z, s.a, s.len, s.w, color)
    : s.half
      ? teleCone(s.x, s.z, s.a, s.r, s.half, color)
      : teleMesh(s.x, s.z, s.r, color);

/** shape: see areas.js. onDone is called when the time is up. Returns the warning. */
export function warn(shape, dur, onDone = null, color = RED) {
  const g = draw(shape, color);
  scene.add(g);
  const t = { g, shape, t: 0, dur, onDone };
  G.teles.push(t);
  return t;
}
export function telegraph(x, z, r, dur, onDone, color) {
  sfx('warn', x, z, { rate: 1 / dur }); // rises to a peak exactly when the hit lands
  return warn({ x, z, r }, dur, onDone, color);
}
export const teleLine = (x, z, a, len, w, dur, color) => warn({ x, z, a, len, w }, dur, null, color);
export function teleWedge(x, z, a, r, half, dur, onDone) {
  sfx('warn', x, z, { rate: 1 / dur });
  return warn({ x, z, a, r, half }, dur, onDone);
}
/** Everything within r burns, except the safe places. */
export function teleSafe(x, z, r, safe, dur, onDone) {
  sfx('warn', x, z, { rate: 1 / dur });
  safe.forEach(s => warn({ ...s, calm: true }, dur, null, SAFE));
  return warn({ x, z, r, safe }, dur, onDone);
}

/** Moves a warning along with an enemy that is still aiming. */
export function moveWarning(t, shape) {
  t.shape = shape;
  t.g.position.x = shape.x;
  t.g.position.z = shape.z;
  if (shape.a !== undefined) t.g.rotation.y = shape.a;
}
export function endWarning(t) {
  const i = G.teles.indexOf(t);
  if (i < 0) return;
  scene.remove(t.g);
  releaseAll(t.g);
  G.teles.splice(i, 1);
}

/** Warnings with an owner follow the clock of its attack; the others have their own. */
export function updateTeles(dt) {
  for (const t of [...G.teles]) {
    if (t.owner) {
      if (t.owner.dying || t.owner.atk?.tele !== t) endWarning(t);
      else setP(t.g, Math.min(1, t.t / t.dur));
      continue;
    }
    t.t += dt;
    setP(t.g, Math.min(1, t.t / t.dur));
    if (t.t < t.dur) continue;
    endWarning(t);
    t.onDone?.();
  }
}
