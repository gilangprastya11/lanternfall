// A patch of land with its own centre. Things are placed by their distance from that centre.
import { scene, MAT, Kit, lamps } from '../gfx.js';
import { obstacles, yards, anim } from '../world.js';

/** angle and dist: where it is, seen from the village square. r: kept free of trees. */
export function yard(angle, dist, r) {
  const cx = Math.sin(angle) * dist;
  const cz = Math.cos(angle) * dist;
  yards.push({ x: cx, z: cz, r });
  return {
    x: cx,
    z: cz,
    /** Starts a model that is drawn around the centre. */
    kit(seed, dx = 0, dz = 0, turn = 0, size = 1) {
      return new Kit(seed).at(cx + dx, 0, cz + dz, turn, size);
    },
    show(K, mat = MAT.solid) {
      const m = K.mesh(mat);
      scene.add(m);
      return m;
    },
    /** Something you cannot walk through. */
    block: (dx, dz, size) => obstacles.push({ x: cx + dx, z: cz + dz, r: size }),
    lamp: (dx, y, dz) => lamps.push({ x: cx + dx, y, z: cz + dz }),
    animate: fn => anim.push(fn),
  };
}
export const TAU = Math.PI * 2;
