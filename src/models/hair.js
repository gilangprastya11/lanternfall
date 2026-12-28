// Hair: a round cap with swept locks. The hero's is hidden while a helm is worn.
import * as THREE from 'three';

const HERO = { dark: 0x5e3219, mid: 0x6e3d20, light: 0x8a5230 };

/** One lock: a tapered, flattened curl from the crown outwards. a: direction, out and down: where the tip ends. */
function lock(K, a, out, down, wide, color, light) {
  const [s, c] = [Math.sin(a), Math.cos(a)];
  const at = (r, y) => [s * r, y, c * r - 0.03];
  const path = new THREE.CatmullRomCurve3(
    [at(0.06, 0.72), at(out * 0.62, 0.74 - down * 0.18), at(out, 0.6 - down * 0.62), at(out * 1.12, 0.6 - down)].map(
      p => new THREE.Vector3(...p),
    ),
  );
  const g = new THREE.TubeGeometry(path, 7, wide, 7);
  const P = g.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const t = Math.floor(i / 8) / 7;
    const mid = path.getPointAt(t);
    const slim = 1 - 0.92 * t ** 2.2;
    P.setXYZ(
      i,
      mid.x + (P.getX(i) - mid.x) * slim,
      mid.y + (P.getY(i) - mid.y) * slim * 0.75,
      mid.z + (P.getZ(i) - mid.z) * slim,
    );
  }
  g.computeVertexNormals();
  K.add(g, color, 0, 0, 0, { m: 'hair', top: light, jit: 0.1, grad: 0.3, rough: 0.6 });
}

/**
 * dark, mid, light: colours. How long the locks are: front, side, back (in metres).
 * wide: thickness of a lock, n: how many, top: a second row, swept to one side
 */
export function hairdo(K, { dark, mid, light, front = 0.14, side = 0.38, back = 0.5, wide = 0.12, n = 13, top = true }) {
  K.ball(0.35, dark, 0, 0.43, -0.05, { s: [1.0, 0.92, 0.88], m: 'hair', rough: 0.65, grad: 0.3 });
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const c = Math.cos(a);
    const long = side + (c > 0 ? (front - side) * c : (side - back) * c);
    lock(K, a + (K.rng() - 0.5) * 0.2, 0.32 + 0.03 * Math.max(0, c), long, wide, i % 3 ? dark : mid, light);
  }
  if (top) for (let i = 0; i < 7; i++) lock(K, i * 0.9 + 0.35, 0.25, 0.02 - (i % 2) * 0.12, 0.105, i % 2 ? light : mid, light);
}
export const hair = K => hairdo(K, HERO);
