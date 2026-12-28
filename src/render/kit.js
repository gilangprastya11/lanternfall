// The model kit: collects coloured shapes and joins them into one mesh.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mulberry } from './noise.js';
import { box, rock } from './shapes.js';
import { guessSurface, layerOf, tileOf } from './surfaces.js';
import { MAT } from './material.js';

const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;
const place = new THREE.Object3D();
const low = new THREE.Color();
const high = new THREE.Color();
const ALONG_V = ['wood', 'bark', 'hair']; // on a round post the grain runs up, not around

/** Lays the texture over a shape as if it came from six sides; grain follows the longest side. */
function wrapTexture(g, scale, offset, layer, tile, round) {
  const P = g.attributes.position;
  const uv = g.attributes.uv;
  const n = P.count;
  const out = new Float32Array(n * 3);
  const size = g.boundingBox.getSize(new THREE.Vector3()).multiply(scale).toArray();
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  for (let i = 0; i < n; i += 3) {
    let U = 0;
    let V = 1;
    if (!round) {
      a.fromBufferAttribute(P, i);
      b.fromBufferAttribute(P, i + 1).sub(a);
      c.fromBufferAttribute(P, i + 2).sub(a);
      const face = b.cross(c).toArray().map(Math.abs);
      const axis = face.indexOf(Math.max(...face));
      [U, V] = [0, 1, 2].filter(k => k !== axis).sort((k, l) => size[l] - size[k]);
    }
    for (let k = i; k < i + 3 && k < n; k++) {
      const at = [P.getX(k) * scale.x, P.getY(k) * scale.y, P.getZ(k) * scale.z];
      const u = round ? uv.getX(k) * round[0] : at[U];
      const v = round ? uv.getY(k) * round[1] : at[V];
      out[k * 3] = (round?.[2] ? v : u) / tile + offset;
      out[k * 3 + 1] = (round?.[2] ? u : v) / tile + offset * 1.7;
      out[k * 3 + 2] = layer;
    }
  }
  return new THREE.BufferAttribute(out, 3);
}

export class Kit {
  /** creature: colours stand for skin, leather and cloth instead of wood and stone. */
  constructor(seed = 1, creature = false) {
    this.g = [];
    this.rng = mulberry(seed);
    this.tint = mulberry(seed + 9000); // its own numbers, so more detail never moves things around
    this.base = null;
    this.creature = creature;
  }
  /**
   * o: r rotation [x, y, z], s scale, em glow, sway (number or fn(y)), metal, rough, m surface (see surfaces.js),
   * grad (0 to 1, darker at the bottom), jit colour variation, top (second colour towards the top), flat (hard facets),
   * round ([around, along] in metres: use the shape's own texture coordinates)
   */
  add(geo, color, x = 0, y = 0, z = 0, o = {}) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    if (o.flat) g.deleteAttribute('normal');
    if (!g.attributes.normal) g.computeVertexNormals();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    g.computeBoundingBox();
    const s = o.s ?? 1;
    if (Array.isArray(s)) place.scale.set(...s);
    else place.scale.setScalar(s);
    place.position.set(x, y, z);
    place.rotation.set(...(o.r || [0, 0, 0]));
    place.updateMatrix();
    const surface = guessSurface(color, o, this.creature);
    const round = o.round && g.attributes.uv ? [...o.round, ALONG_V.includes(surface)] : null;
    g.setAttribute('aUv', wrapTexture(g, place.scale, this.tint() * 7, layerOf(surface), tileOf(surface), round));
    g.deleteAttribute('uv');
    this.#paint(g, color, o);
    g.applyMatrix4(place.matrix);
    if (this.base) g.applyMatrix4(this.base);
    this.#effects(g, o);
    this.g.push(g);
    return this;
  }
  #paint(g, color, o) {
    const P = g.attributes.position;
    const n = P.count;
    const y0 = g.boundingBox.min.y;
    const tall = Math.max(1e-4, g.boundingBox.max.y - y0);
    const col = new Float32Array(n * 3);
    low.set(color);
    high.set(o.top ?? color);
    const grad = o.grad ?? 0.18;
    const jit = o.jit ?? 0.06;
    const whole = 1 + (this.tint() - 0.5) * 1.6 * jit; // most of the variation is per piece, a little per triangle
    for (let i = 0; i < n; i += 3) {
      const j = whole * (1 + (this.tint() - 0.5) * (o.leafy ? 2 : 0.5) * jit);
      for (let k = i; k < i + 3 && k < n; k++) {
        const t = (P.getY(k) - y0) / tall;
        const q = (1 - grad * (1 - t)) * j;
        col[k * 3] = lerp(low.r, high.r, t) * q;
        col[k * 3 + 1] = lerp(low.g, high.g, t) * q;
        col[k * 3 + 2] = lerp(low.b, high.b, t) * q;
      }
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  }
  #effects(g, o) {
    const P = g.attributes.position;
    const fx = new Float32Array(P.count * 4);
    const sway = o.sway || 0;
    for (let i = 0; i < P.count; i++)
      fx.set([o.em || 0, typeof sway === 'function' ? sway(P.getY(i)) : sway, o.metal || 0, o.rough ?? 0.82], i * 4);
    g.setAttribute('aFx', new THREE.BufferAttribute(fx, 4));
  }
  box(w, h, d, c, x, y, z, o = {}) {
    return this.add(box(w, h, d, o.b ?? Math.min(0.07, Math.min(w, h, d) * 0.22)), c, x, y, z, o);
  }
  cyl(r0, r1, h, seg, c, x, y, z, o = {}) {
    const r = Math.max(r0, r1);
    const n = seg < 6 ? (r < 0.06 ? 6 : seg) : Math.min(28, r > 0.09 ? seg * 2 : seg + 2);
    return this.add(new THREE.CylinderGeometry(r0, r1, h, n), c, x, y, z, { round: [TAU * r, h], flat: n < 6, ...o });
  }
  cone(r, h, seg, c, x, y, z, o = {}) {
    const n = seg < 5 ? seg : Math.min(24, r > 0.09 ? seg * 2 : seg + 2);
    return this.add(new THREE.ConeGeometry(r, h, n, n > 5 && h > 0.3 ? 3 : 1), c, x, y, z, { flat: n < 5, ...o });
  }
  ball(r, c, x, y, z, o = {}) {
    const wish = o.d === undefined ? (r > 0.3 ? 3 : 2) : o.d + 1;
    const d = r < 0.05 ? 0 : r < 0.1 ? Math.min(wish, 1) : wish; // no detail that nobody can see
    return this.add(new THREE.IcosahedronGeometry(r, d), c, x, y, z, o);
  }
  rock(r, c, x, y, z, o = {}) {
    return this.add(rock(r, this.rng() * 9), c, x, y, z, { m: 'stone', ...o });
  }
  torus(r, t, c, x, y, z, o = {}) {
    const g = new THREE.TorusGeometry(r, t, Math.max(6, o.a ?? 6), Math.round((o.b2 ?? 14) * 1.5), o.arc ?? TAU);
    return this.add(g, c, x, y, z, { round: [r * (o.arc ?? TAU), TAU * t], ...o });
  }
  /** An outline in the XY plane, with thickness along z, cut at the edges like a forged blade. */
  plate(pts, t, c, x, y, z, o = {}) {
    const b = o.bev ?? t * 0.5;
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1]))), {
      depth: Math.max(0.001, t - b),
      bevelEnabled: b > 0,
      bevelThickness: b / 2,
      bevelSize: o.bs ?? b * 0.8,
      bevelSegments: 1,
      curveSegments: 3,
    });
    g.translate(0, 0, -(t - b) / 2);
    return this.add(g, c, x, y, z, o);
  }
  /** A tube through points. */
  tube(pts, r, c, o = {}) {
    const path = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
    const g = new THREE.TubeGeometry(path, o.seg ?? pts.length * 4, r, Math.max(o.a ?? 6, r > 0.03 ? 7 : 3));
    return this.add(g, c, 0, 0, 0, o);
  }
  /** Everything added from now on is placed around this point. */
  at(x, y, z, ry = 0, s = 1) {
    const turn = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0));
    this.base = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), turn, new THREE.Vector3(s, s, s));
    return this;
  }
  geo() {
    const g = mergeGeometries(this.g);
    this.g = [];
    g.computeBoundingSphere();
    g.userData.shared = true;
    return g;
  }
  mesh(mat = MAT.solid, shadow = true) {
    const m = new THREE.Mesh(this.geo(), mat);
    m.castShadow = shadow;
    m.receiveShadow = true;
    return m;
  }
}
