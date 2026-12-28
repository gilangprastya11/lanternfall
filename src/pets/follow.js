// How pets move along with the hero.
import { lerp, angTo, angLerp } from '../core/util.js';
import { P } from '../core/state.js';

/** Glides a flying pet to its place beside the hero. */
export function hover(pet, dx, dz, y, dt, quick = 4) {
  const k = 1 - Math.exp(-quick * dt);
  pet.x = lerp(pet.x, P.x + dx, k);
  pet.z = lerp(pet.z, P.z + dz, k);
  pet.y = y;
}
/** Walks a pet on the ground towards a point. Returns how fast it goes, 0 to 1. */
export function trot(pet, x, z, speed, dt, stop = 0.6) {
  const dx = x - pet.x;
  const dz = z - pet.z;
  const d = Math.hypot(dx, dz);
  if (d > 16) {
    pet.x = x; // left behind: catches up at once
    pet.z = z;
  }
  if (d < stop) return 0;
  const go = Math.min(1, (d - stop) / 2 + 0.25);
  pet.x += (dx / d) * speed * go * dt;
  pet.z += (dz / d) * speed * go * dt;
  face(pet, dx, dz, dt);
  return go;
}
export function face(pet, dx, dz, dt) {
  pet.face = angLerp(pet.face, angTo(dx, dz), 1 - Math.exp(-9 * dt));
}
export function place(pet, scale) {
  pet.g.position.set(pet.x, pet.y, pet.z);
  pet.g.rotation.y = pet.face;
  pet.g.scale.setScalar(scale);
}
