// Walls, trees and the edge of the field. Obstacles sit in a coarse grid, so a big map stays quick.
import { obstacles } from '../world.js';
import { arena } from './arena.js';

const CELL = 8;
const REACH = 6; // an obstacle is listed in every cell this close to its edge
const NONE = [];
const grid = new Map();
const key = (i, j) => i * 4096 + j;

/** Call once after the world is built. */
export function gridInit() {
  grid.clear();
  for (const o of obstacles) {
    const far = o.r + REACH;
    for (let i = Math.floor((o.x - far) / CELL); i <= Math.floor((o.x + far) / CELL); i++)
      for (let j = Math.floor((o.z - far) / CELL); j <= Math.floor((o.z + far) / CELL); j++) {
        const k = key(i, j);
        if (!grid.has(k)) grid.set(k, []);
        grid.get(k).push(o);
      }
  }
}
/** Every obstacle within a few metres of a point. */
export const nearWalls = (x, z) => grid.get(key(Math.floor(x / CELL), Math.floor(z / CELL))) || NONE;

/** Pushes o out of walls and back inside the field. r is its size. */
export function collide(o, r) {
  for (const ob of nearWalls(o.x, o.z)) {
    const dx = o.x - ob.x;
    const dz = o.z - ob.z;
    const d = Math.hypot(dx, dz);
    const m = ob.r + r;
    if (d >= m) continue;
    if (d < 1e-4) {
      o.x += m;
      continue;
    }
    o.x = ob.x + (dx / d) * m;
    o.z = ob.z + (dz / d) * m;
  }
  const d = Math.hypot(o.x, o.z);
  const lim = arena.r - r;
  if (d > lim) {
    o.x *= lim / d;
    o.z *= lim / d;
  }
}
