// Shapes the standard library does not have: boxes with rounded edges and weathered rocks.
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * A box with cut edges whose shading runs smoothly around them, so they look round and catch the light.
 * 44 triangles: 6 faces, 12 edges, 8 corners.
 */
function roundBox(w, h, d, r) {
  const pos = [];
  const nor = [];
  const [X, Y, Z] = [w / 2, h / 2, d / 2];
  // a corner of a face: where it is, and which way that face looks
  const px = (x, y, z) => ({ p: [x * X, y * (Y - r), z * (Z - r)], n: [x, 0, 0] });
  const py = (x, y, z) => ({ p: [x * (X - r), y * Y, z * (Z - r)], n: [0, y, 0] });
  const pz = (x, y, z) => ({ p: [x * (X - r), y * (Y - r), z * Z], n: [0, 0, z] });
  const tri = (a, b, c) => {
    const [u, v] = [b, c].map(q => q.p.map((k, i) => k - a.p[i]));
    const out =
      (u[1] * v[2] - u[2] * v[1]) * a.p[0] + (u[2] * v[0] - u[0] * v[2]) * a.p[1] + (u[0] * v[1] - u[1] * v[0]) * a.p[2];
    for (const q of out > 0 ? [a, b, c] : [a, c, b]) {
      pos.push(...q.p);
      nor.push(...q.n);
    }
  };
  const quad = (a, b, c, e) => {
    tri(a, b, c);
    tri(a, c, e);
  };
  for (const s of [-1, 1]) {
    quad(px(s, -1, -1), px(s, 1, -1), px(s, 1, 1), px(s, -1, 1));
    quad(py(-1, s, -1), py(1, s, -1), py(1, s, 1), py(-1, s, 1));
    quad(pz(-1, -1, s), pz(1, -1, s), pz(1, 1, s), pz(-1, 1, s));
    for (const t of [-1, 1]) {
      quad(px(s, t, -1), px(s, t, 1), py(s, t, 1), py(s, t, -1));
      quad(px(s, -1, t), px(s, 1, t), pz(s, 1, t), pz(s, -1, t));
      quad(py(-1, s, t), py(1, s, t), pz(1, s, t), pz(-1, s, t));
      for (const u of [-1, 1]) tri(px(s, t, u), py(s, t, u), pz(s, t, u));
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  return g;
}
const boxes = new Map();
export function box(w, h, d, r) {
  const key = [w, h, d, r].map(v => v.toFixed(3)).join();
  if (!boxes.has(key)) boxes.set(key, r > 0.004 ? roundBox(w, h, d, r) : new THREE.BoxGeometry(w, h, d).toNonIndexed());
  return boxes.get(key);
}

/** A boulder: a ball pushed in and out, then chipped flat in places. */
export function rock(r, seed) {
  const g = new THREE.IcosahedronGeometry(1, r > 0.25 ? 3 : r > 0.13 ? 1 : 0);
  g.deleteAttribute('uv');
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  const chips = Array.from({ length: 9 }, (_, i) => {
    const a = i * 2.4 + seed * 3;
    const y = 1 - (2 * (i + 0.5)) / 9;
    const q = Math.sqrt(1 - y * y);
    return { n: new THREE.Vector3(Math.sin(a) * q, y, Math.cos(a) * q), d: 0.8 + 0.13 * Math.sin(seed * 5 + i * 1.7) };
  });
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const bump =
      Math.sin(v.x * 5 + seed) * Math.cos(v.z * 4 + v.y * 3 + seed) * 0.1 + Math.sin(v.y * 11 + v.x * 9 + seed) * 0.025;
    v.multiplyScalar(1 + bump);
    for (const c of chips) {
      const over = v.dot(c.n) - c.d;
      if (over > 0) v.addScaledVector(c.n, -over * 0.92);
    }
    p.setXYZ(i, v.x * r, v.y * r, v.z * r);
  }
  g.deleteAttribute('normal');
  const joined = mergeVertices(g, r * 1e-3);
  joined.computeVertexNormals();
  return joined.toNonIndexed();
}
