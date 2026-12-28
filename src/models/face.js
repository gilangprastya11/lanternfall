// The face of everybody in the village, and of the hero: a soft block with big eyes.
import * as THREE from 'three';

const sides = [-1, 1];
const DARK = 0x1c1410;
const SOFT = 3.6; // 2 would be a ball, a high number a box

/** A block without corners, a little narrower at the chin. */
function skull(w, h, d) {
  const g = new THREE.SphereGeometry(1, 28, 20);
  const P = g.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const v = [P.getX(i), P.getY(i), P.getZ(i)];
    const k = v.reduce((sum, q) => sum + Math.abs(q) ** SOFT, 0) ** (-1 / SOFT);
    const [x, y, z] = v.map(q => q * k);
    const chin = 1 - 0.13 * Math.max(0, -y) ** 1.6;
    P.setXYZ(i, (x * chin * w) / 2, (y * h) / 2, (z * chin * d) / 2);
  }
  g.computeVertexNormals();
  return g;
}

/** o: skin, brow (colour), child (bigger eyes), old (no rosy cheeks), ears, mouth (false under a beard) */
export function face(K, { skin, brow, child, old, ears = true, mouth = true }) {
  const tone = new THREE.Color(skin);
  const nose = tone.clone().multiplyScalar(0.93).getHex();
  const cheek = tone.clone().lerp(new THREE.Color(0xf0705a), 0.34).getHex();
  const tall = child ? 1.18 : 1;
  K.add(skull(0.62, 0.58, 0.56), skin, 0, 0.32, 0.01, { grad: 0.08, jit: 0.01 });
  K.ball(0.05, nose, 0, 0.265, 0.288, { s: [0.95, 0.8, 0.75], d: 1, jit: 0 });
  for (const s of sides) {
    K.ball(0.07, DARK, s * 0.142, 0.335, 0.262, { s: [0.72, 1.12 * tall, 0.45], d: 2, rough: 0.15, jit: 0, grad: 0 });
    K.ball(0.02, 0xffffff, s * 0.142 + 0.018, 0.375, 0.291, { em: 0.9, d: 1, jit: 0, grad: 0 });
    K.ball(0.011, 0xffffff, s * 0.142 - 0.018, 0.305, 0.292, { em: 0.5, d: 1, jit: 0, grad: 0 });
    K.box(0.125, 0.028, 0.035, brow, s * 0.148, 0.447 + (child ? 0.015 : 0), 0.268, { r: [0, s * 0.14, -s * 0.1], b: 0.012 });
    if (!old) K.ball(0.05, cheek, s * 0.208, 0.225, 0.236, { s: [1, 0.6, 0.45], d: 2, jit: 0, grad: 0 });
    if (ears) K.ball(0.075, skin, s * 0.312, 0.29, 0, { s: [0.55, 1, 0.8], d: 2, jit: 0 });
  }
  if (mouth) K.torus(0.05, 0.0095, 0x9c5044, 0, 0.2, 0.277, { r: [0, 0, Math.PI + 0.45], arc: Math.PI - 0.9, b2: 8, jit: 0 });
}
