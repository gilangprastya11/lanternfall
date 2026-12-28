// Shapes on the ground: what is inside, and which way leads out. Used by attacks, warnings and the autopilot.
import { angTo, wrapA } from '../core/util.js';

/** A place looked at from (x, z) in direction a: how far along, and how far to the right. */
const along = (x, z, a, px, pz) => {
  const [dx, dz] = [px - x, pz - z];
  return [dx * Math.sin(a) + dz * Math.cos(a), dx * Math.cos(a) - dz * Math.sin(a)];
};

/**
 * shape: { x, z, r } a circle, { x, z, a, r, half } a wedge, { x, z, a, len, w } a lane,
 * { x, z, r, safe: [{x, z, r}] } a circle with safe places. pad: extra reach.
 */
export function inside(shape, px, pz, pad = 0) {
  if (shape.len) {
    const [f, side] = along(shape.x, shape.z, shape.a, px, pz);
    return f > -pad && f < shape.len + pad && Math.abs(side) < shape.w / 2 + pad;
  }
  const d = Math.hypot(px - shape.x, pz - shape.z);
  if (d > shape.r + pad) return false;
  if (shape.safe) return !shape.safe.some(s => Math.hypot(px - s.x, pz - s.z) < s.r);
  if (!shape.half || d < 0.5) return true;
  return Math.abs(wrapA(angTo(px - shape.x, pz - shape.z) - shape.a)) < shape.half + pad / d;
}

/** Direction of the shortest way out, as [x, z]. */
export function wayOut(shape, px, pz) {
  if (shape.safe) {
    const s = shape.safe.reduce((a, b) => (Math.hypot(px - a.x, pz - a.z) < Math.hypot(px - b.x, pz - b.z) ? a : b));
    const d = Math.hypot(s.x - px, s.z - pz) || 1;
    return [(s.x - px) / d, (s.z - pz) / d];
  }
  if (shape.len) {
    const side = along(shape.x, shape.z, shape.a, px, pz)[1] < 0 ? -1 : 1;
    return [Math.cos(shape.a) * side, -Math.sin(shape.a) * side];
  }
  const d = Math.hypot(px - shape.x, pz - shape.z) || 1;
  return [(px - shape.x) / d, (pz - shape.z) / d];
}
