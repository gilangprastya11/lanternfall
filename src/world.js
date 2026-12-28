// The village: ground, grass, water, buildings, trees, props, sky, ambient life.
import * as THREE from 'three';
import { farm } from './world/farm.js';
import { graveyard } from './world/graveyard.js';
import { ruins } from './world/ruins.js';
import { fairground } from './world/fairground.js';
import { buildEdge } from './world/edge.js';
import { keepPlace } from './world/realms.js';
import { buildVillagePortal } from './world/portal.js';
import { weather } from './world/weather.js';
import { rain } from './world/rain.js';
import { ground } from './world/ground.js';
import { grass } from './world/grass.js';
import { water } from './world/water.js';
import { house } from './world/house.js';
import { scatter } from './world/scatter.js';
import { pineGeo, roundGeo, bushGeo } from './world/trees.js';
import { heightAt, onRoad, RINGS, ROADS, ROAD_END, POND } from './world/terrain.js';
import { scene, U, NOISE, MAT, Kit, lit, mulberry, lamps, sky, setQuality, noMirror } from './gfx.js';

export { heightAt, onRoad, house };

export const obstacles = [];
const TAU = Math.PI * 2;
const wrapA = a => ((a + Math.PI) % TAU + TAU) % TAU - Math.PI;
export const anim = []; // fn(dt, t)
const smokers = [];
export const chimneys = smokers;

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const CELL = 26; // big groups are split into squares, so the ones off screen are not drawn
export function inst(geo, list, mat = MAT.solid, shadow = true, mirrored = true) {
  if (list.length <= 40) return [inst1(geo, list, mat, shadow, mirrored)];
  const cells = new Map();
  for (const l of list) { const k = `${Math.floor(l.x / CELL)},${Math.floor(l.z / CELL)}`; if (!cells.has(k)) cells.set(k, []); cells.get(k).push(l); }
  return [...cells.values()].map(part => inst1(geo, part, mat, shadow, mirrored));
}
function inst1(geo, list, mat, shadow, mirrored) {
  if (!list.length) return null;
  const im = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(), c = new THREE.Color();
  list.forEach((l, i) => { o.position.set(l.x, l.y ?? 0, l.z); o.rotation.set(l.rx || 0, l.ry || 0, l.rz || 0); const s = l.s ?? 1; Array.isArray(s) ? o.scale.set(...s) : o.scale.setScalar(s); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.set(l.c ?? 0xffffff)); });
  im.castShadow = shadow; im.receiveShadow = true; if (!mirrored) noMirror(im); scene.add(im); return im;
}

/* ---------- small prop builders (into a Kit) ---------- */
export const WOOD = 0x8a5a34, WOODD = 0x5e3a22, WOODL = 0xb0783f, IRON = 0x3a3742;
export function crate(K, x, y, z, s = 0.9, ry = 0) {
  K.box(s * 0.94, s * 0.94, s * 0.94, 0xa8703a, x, y + s / 2, z, { r: [0, ry, 0], jit: 0.1 });
  const e = s * 0.13, h = s / 2; const put = (w, hh, d, a, b, c) => { const v = V(a, b, c).applyAxisAngle(V(0, 1, 0), ry); K.box(w, hh, d, 0x7a4c26, x + v.x, y + h + v.y, z + v.z, { r: [0, ry, 0] }); };
  for (const i of [-1, 1]) { for (const j of [-1, 1]) { put(e, s * 1.02, e, i * (h - e / 2), 0, j * (h - e / 2)); put(s * 1.02, e, e, 0, i * (h - e / 2), j * (h - e / 2)); put(e, e, s * 1.02, i * (h - e / 2), j * (h - e / 2), 0); } }
}
export function barrel(K, x, y, z, s = 1) {
  K.add(new THREE.LatheGeometry([[0.0, 0], [0.32, 0], [0.4, 0.24], [0.42, 0.48], [0.4, 0.72], [0.32, 0.96], [0.0, 0.96]].map(p => new THREE.Vector2(p[0] * s, p[1] * s)), 20), 0x8f5a2e, x, y, z, { jit: 0.08, m: 'wood', round: [2.5 * s, 1.1 * s] });
  for (const h of [0.08, 0.24, 0.72, 0.88]) K.cyl((h > 0.1 && h < 0.8 ? 0.412 : 0.36) * s, (h > 0.1 && h < 0.8 ? 0.412 : 0.36) * s, 0.055 * s, 12, IRON, x, y + h * s, z, { metal: 0.6, rough: 0.5 });
}
export function pumpkin(K, x, y, z, s) { for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; K.ball(0.2 * s, 0xe8772a, x + Math.sin(a) * 0.14 * s, y + 0.17 * s, z + Math.cos(a) * 0.14 * s, { s: [0.75, 0.9, 0.75], top: 0xf59a3a }); } K.cyl(0.025 * s, 0.04 * s, 0.14 * s, 5, 0x5a7a30, x, y + 0.39 * s, z); }
export function lantern(K, x, y, z, s = 1) {
  K.box(0.3 * s, 0.36 * s, 0.3 * s, 0xffc060, x, y, z, { em: 1.1, b: 0.02 }); K.box(0.2 * s, 0.26 * s, 0.2 * s, 0xffe0a0, x, y, z, { em: 2.5 });
  for (const i of [-1, 1]) for (const j of [-1, 1]) K.box(0.05 * s, 0.42 * s, 0.05 * s, IRON, x + i * 0.16 * s, y, z + j * 0.16 * s, { metal: 0.5, rough: 0.5 });
  K.cone(0.33 * s, 0.24 * s, 4, IRON, x, y + 0.33 * s, z, { r: [0, Math.PI / 4, 0], metal: 0.5, rough: 0.5 }); K.box(0.4 * s, 0.06 * s, 0.4 * s, IRON, x, y - 0.22 * s, z, { metal: 0.5, rough: 0.5 }); K.ball(0.05 * s, IRON, x, y + 0.48 * s, z, { d: 0 });
}
function bench(K) { for (const i of [-1, 0, 1]) K.box(1.7, 0.08, 0.17, WOODL, 0, 0.5, i * 0.19); for (const i of [0, 1]) K.box(1.7, 0.15, 0.07, WOODL, 0, 0.78 + i * 0.2, -0.32 - i * 0.04, { r: [-0.15, 0, 0] }); for (const i of [-1, 1]) { K.box(0.1, 0.5, 0.5, IRON, i * 0.7, 0.25, 0); K.box(0.09, 0.6, 0.09, IRON, i * 0.7, 0.8, -0.3, { r: [-0.15, 0, 0] }); } }
export function hay(K, x, z) { K.cyl(0.62, 0.62, 0.9, 12, 0xd9ab48, x, 0.62, z, { r: [0, 0, Math.PI / 2], jit: 0.1, m: 'hair' }); for (const i of [-0.25, 0.25]) K.cyl(0.635, 0.635, 0.05, 12, 0x9a6a2a, x + i, 0.62, z, { r: [0, 0, Math.PI / 2] }); }

export function tent(x, z, col, seed) {
  const K = new Kit(seed), rng = K.rng; K.at(x, 0, z, rng() * 0.6 - 0.3);
  const seg = 16, white = 0xf6ecd8, h = 1.45, R0 = 2.0;
  for (let i = 0; i < seg; i++) { // striped canopy with a sag, plus scalloped valance
    const a0 = i / seg * TAU, a1 = (i + 1) / seg * TAU, c = i % 2 ? white : col, sq = a => { const q = Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))); return 1 + (1 / q - 1) * 0.55; };
    const P = (a, r, y) => [Math.sin(a) * r * sq(a), y, Math.cos(a) * r * sq(a)], v = [], q = (A, B, C, D) => v.push(...A, ...B, ...C, ...A, ...C, ...D);
    q(P(a0, R0, 2.2), P(a1, R0, 2.2), P(a1, R0 * 0.5, 2.2 + h * 0.38), P(a0, R0 * 0.5, 2.2 + h * 0.38)); v.push(...P(a0, R0 * 0.5, 2.2 + h * 0.38), ...P(a1, R0 * 0.5, 2.2 + h * 0.38), 0, 2.2 + h, 0);
    const m = (a0 + a1) / 2; q(P(a0, R0, 1.98), P(a1, R0, 1.98), P(a1, R0, 2.2), P(a0, R0, 2.2)); v.push(...P(a0, R0, 1.98), ...P(m, R0 * 1.01, 1.82), ...P(a1, R0, 1.98));
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); K.add(g, c, 0, 0, 0, { jit: 0.03, grad: 0.12, m: 'cloth' });
  }
  K.ball(0.13, 0xf2c14e, 0, 2.2 + h + 0.08, 0, { metal: 0.7, rough: 0.35 });
  for (const i of [-1, 1]) for (const j of [-1, 1]) K.cyl(0.07, 0.08, 2.3, 7, WOODD, i * 1.25, 1.1, j * 1.25);
  K.box(2.1, 0.12, 1.1, WOODL, 0, 0.92, 0.35); K.box(1.95, 0.85, 0.9, WOOD, 0, 0.44, 0.35, { jit: 0.1 }); for (let i = 0; i < 6; i++) K.box(0.05, 0.8, 0.05, WOODD, -0.85 + i * 0.34, 0.45, 0.82);
  const fr = [0xd8433a, 0xf2a53a, 0x8fbf3a, 0xf2d04e, 0x9a4fb0];
  for (let b = 0; b < 3; b++) { K.box(0.56, 0.16, 0.7, 0x7a4c26, -0.66 + b * 0.66, 1.06, 0.35); for (let i = 0; i < 9; i++) K.ball(0.1, fr[(b + seed) % 5], -0.84 + b * 0.66 + (i % 3) * 0.18, 1.17 + rng() * 0.04, 0.15 + Math.floor(i / 3) * 0.2, { rough: 0.45, jit: 0.1 }); }
  crate(K, -0.7, 0, -0.75, 0.7, 0.2); barrel(K, 0.6, 0, -0.75, 0.8); pumpkin(K, -1.1, 0, 1.2, 1.1); pumpkin(K, 1.2, 0, 1.15, 0.8); lantern(K, 0, 1.72, 0.9, 0.55);
  const m = K.mesh(lit({ fade: true, side: THREE.DoubleSide })); scene.add(m); obstacles.push({ x, z, r: 1.6 }); lamps.push({ x, y: 1.8, z: z + 0.9 });
}

/* ---------- strings of flags and bulbs ---------- */
export function strings(list) {
  const K = new Kit(4), cols = [0xd8433a, 0xf2c14e, 0x3f8f8a, 0xf6ecd8, 0x3f66b8]; let q = 0;
  for (const [a, b, sag, bulbs] of list) {
    const A = V(...a), B = V(...b), n = Math.max(4, Math.round(A.distanceTo(B) / 0.62)), at = t => { const p = A.clone().lerp(B, t); p.y -= sag * 4 * t * (1 - t); return p; };
    K.tube(Array.from({ length: 9 }, (_, i) => at(i / 8).toArray()), 0.018, 0x3a3030, { a: 3, seg: 16 });
    const dir = Math.atan2(B.x - A.x, B.z - A.z);
    for (let i = 1; i < n; i++) { const p = at(i / n); if (bulbs && i % 2 === 0) { K.ball(0.085, [0xffd070, 0xff9a6a, 0xffe6a8][q % 3], p.x, p.y - 0.1, p.z, { d: 0, em: 1.6, jit: 0 }); K.cyl(0.035, 0.035, 0.07, 5, IRON, p.x, p.y - 0.02, p.z); } else K.add(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.17, 0, 0, 0.17, 0, -0.38, 0], 3)), cols[q % 5], p.x, p.y, p.z, { r: [0, dir, 0], grad: 0, sway: 0.7 }); q++; }
  }
  const m = K.mesh(MAT.foliage); scene.add(m);
}

/* ---------- landmarks ---------- */
function ferrisWheel() {
  const g = new THREE.Group(); g.position.set(3, heightAt(3, -44), -44); g.rotation.y = 0.5; scene.add(g);
  let K = new Kit(9); for (const sx of [-1, 1]) for (const sz of [-1, 1]) K.box(0.4, 10.8, 0.4, 0x3f57a8, sz * 0.95, 4.9, sx * 2.3, { r: [-sx * 0.23, 0, 0] });
  for (const sz of [-1, 1]) { K.box(0.3, 0.3, 3.2, 0x3f57a8, sz * 0.95, 4, 0); K.box(0.3, 0.3, 4.6, 0x3f57a8, sz * 0.95, 1.6, 0); } K.box(4, 0.5, 6.5, WOOD, 0, 0.2, 0, { jit: 0.1 }); g.add(K.mesh());
  const wheel = new THREE.Group(); wheel.position.y = 9.8; g.add(wheel); K = new Kit(10);
  for (const sx of [-0.55, 0.55]) { K.torus(6.4, 0.14, 0xe8c14a, sx, 0, 0, { r: [0, Math.PI / 2, 0], b2: 40, metal: 0.3, rough: 0.5 }); K.torus(3.4, 0.09, 0xf6ecd8, sx, 0, 0, { r: [0, Math.PI / 2, 0], b2: 32 }); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; K.box(0.13, 6.4, 0.13, i % 2 ? 0xf6ecd8 : 0xd8433a, sx, Math.cos(a) * 3.2, Math.sin(a) * 3.2, { r: [a, 0, 0] }); } for (let i = 0; i < 36; i++) { const a = i / 36 * TAU; K.ball(0.13, i % 2 ? 0xffd070 : 0xff8a6a, sx * 1.35, Math.cos(a) * 6.4, Math.sin(a) * 6.4, { d: 0, em: 2.2 }); } }
  K.cyl(0.55, 0.55, 2.2, 12, 0xf2c14e, 0, 0, 0, { r: [0, 0, Math.PI / 2], metal: 0.6, rough: 0.35 }); wheel.add(K.mesh());
  const cabs = [], cols = [0xd8433a, 0x3f66b8, 0xf2a53a, 0x3f8f8a];
  for (let i = 0; i < 12; i++) { const a = (i + 0.5) / 12 * TAU; K = new Kit(20 + i); K.box(1.05, 0.62, 1.05, cols[i % 4], 0, -1.15, 0); K.box(1.12, 0.1, 1.12, 0xf6ecd8, 0, -0.83, 0); K.cone(0.95, 0.5, 8, cols[i % 4], 0, -0.02, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) K.box(0.06, 0.75, 0.06, 0xf6ecd8, x * 0.46, -0.5, z * 0.46); K.ball(0.09, 0xffe0a0, 0, -0.35, 0, { em: 2.4 }); const m = K.mesh(); m.position.set(0, Math.cos(a) * 6.4, Math.sin(a) * 6.4); wheel.add(m); cabs.push(m); }
  obstacles.push({ x: 3, z: -44, r: 3.4 });
  anim.push(dt => { wheel.rotation.x += dt * 0.12; cabs.forEach(c => { c.rotation.x = -wheel.rotation.x; }); });
}
function windmill(x, z) {
  const y = heightAt(x, z), g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = Math.atan2(-x, -z) + 0.3; g.scale.setScalar(1.25); scene.add(g);
  const K = new Kit(14); for (let i = 0; i < 9; i++) K.cyl(1.95 - i * 0.13, 2.08 - i * 0.13, 0.82, 12, i < 2 ? 0x9a9184 : 0xf2e2c4, 0, 0.4 + i * 0.8, 0, { jit: 0.03, grad: 0.05, m: i < 2 ? 'stone' : 'plaster' }); K.cone(1.35, 1.7, 10, 0xc8443a, 0, 8.3, 0, { jit: 0.12, m: 'shingle' });
  K.box(1.1, 1.9, 0.3, WOODD, 0, 0.95, 1.95); for (const h of [3.2, 5.4]) { K.box(0.8, 0.9, 0.2, WOODD, 0, h, 1.72 - (h - 3) * 0.17); K.box(0.6, 0.7, 0.2, 0xffc46a, 0, h, 1.78 - (h - 3) * 0.17, { em: -2 }); } K.cyl(0.18, 0.18, 1.5, 8, WOODD, 0, 7.1, 1.4, { r: [Math.PI / 2, 0, 0] }); g.add(K.mesh());
  obstacles.push({ x, z, r: 2.8 });
  const B = new Kit(15); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU, c = Math.cos(a), s = Math.sin(a), put = (px, py, w, h, col, dz = 0) => B.box(w, h, 0.08, col, px * c - py * s, px * s + py * c, dz, { r: [0, 0, a] }); put(0, 2.2, 0.16, 4.4, WOODD); put(0.48, 2.5, 0.8, 3.4, 0xf6ecd8, -0.04); for (let k = 0; k < 6; k++) put(0.46, 1 + k * 0.62, 0.95, 0.07, WOOD, 0.03); } B.ball(0.3, 0xe0b040, 0, 0, 0.05, { metal: 0.6, rough: 0.4 });
  const m = B.mesh(); m.position.set(0, 7.1, 2.2); g.add(m); anim.push(dt => { m.rotation.z -= dt * 0.5; });
}
function skyDome() {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: sky, vertexShader: 'varying vec3 p;void main(){p=position;vec4 q=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=q.xyww;}',
    fragmentShader: `varying vec3 p;uniform vec3 top,hor,sunC,sunD;uniform float uNight,uTime,uInMirror;uniform sampler2D uNoise;
void main(){vec3 d=normalize(p);float h=max(d.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.75,h),.65));
float s=max(dot(d,sunD),0.);c+=sunC*(pow(s,6.)*.22+pow(s,60.)*.5+smoothstep(.9985,.9992,s)*7.);
vec2 q=d.xz/(d.y+.16);float n=texture2D(uNoise,q*.07+uTime*.0012).r*.65+texture2D(uNoise,q*.2+uTime*.002).g*.35;
float cl=smoothstep(.5,.75,n)*smoothstep(.02,.2,d.y);c=mix(c,mix(hor*1.1,sunC,.35)*(1.1-.5*uNight),cl*.75);
vec2 g=floor(d.xz/(d.y+.4)*90.);float st=fract(sin(dot(g,vec2(12.98,78.23)))*43758.5);c+=step(.9965,st)*(.5+.5*sin(uTime*2.+st*900.))*smoothstep(.8,1.,uNight)*(1.-cl)*smoothstep(.05,.3,d.y)*1.5;
c=mix(c,mix(mix(vec3(dot(top,vec3(.33))),top,.6)*.6,c*.55,.4),uInMirror); // darker in the water, so lanterns and houses stand out there
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
  const s = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), m); s.frustumCulled = false; s.renderOrder = -10; scene.add(s);
}
/* pollen by day, fireflies by night */
function motes() {
  const n = 260, g = new THREE.BufferGeometry(), a = new Float32Array(n * 3), rng = mulberry(6); for (let i = 0; i < a.length; i++) a[i] = rng(); g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: U,
    vertexShader: `uniform float uTime,uNight,uPx;uniform vec2 uCenter;varying float vA;varying vec3 vC;void main(){vec3 s=vec3(44.,5.,38.);vec3 p=position*s;p+=vec3(sin(uTime*.3+position.y*40.)*1.4+uTime*.25*(1.-uNight),sin(uTime*.5+position.x*50.)*.6,cos(uTime*.27+position.z*45.)*1.4);
vec2 lo=uCenter-s.xz*.5;p.xz=lo+mod(p.xz-lo,s.xz);p.y=mod(p.y,5.)+.25;vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
float bl=pow(.5+.5*sin(uTime*(1.+position.x*2.)+position.z*60.),3.);vA=mix(.28,bl*1.6,uNight)*smoothstep(0.,2.,-v.z-2.);vC=mix(vec3(1.,.95,.75),vec3(1.1,1.5,.35),uNight);gl_PointSize=uPx*mix(75.,190.,uNight)/-v.z;}`,
    fragmentShader: 'varying float vA;varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*7.)+smoothstep(.22,.1,d)*1.2;gl_FragColor=vec4(vC*a*vA*smoothstep(1.,.7,d),1.);}' });
  const p = new THREE.Points(g, m); p.frustumCulled = false; scene.add(noMirror(p));
}

/** Areas kept free of trees: x, z, r. */
export const yards = [];

/* =========================================================
   BUILD
   ========================================================= */
export function buildWorld() {
  yards.length = 0;
  const rng = mulberry(11), R = (a, b) => a + rng() * (b - a), pk = a => a[Math.floor(rng() * a.length)];
  skyDome();
  const first = scene.children.length;
  ground(); grass(); motes();

  // cobbled plaza and paving stones as real bevelled blocks
  const slab = new Kit(2).box(1, 1, 1, 0xffffff, 0, 0, 0, { b: 0.13, grad: 0.25, jit: 0.04, m: 'stone' }).geo(), st = [], sc = [0xc7b796, 0xb8a888, 0xd2c4a4, 0xa99b82, 0xbfae93];
  for (let k = 0; k < 7; k++) { const r = 2.55 + k * 0.64, n = Math.round(r * TAU / 0.86); for (let i = 0; i < n; i++) { const a = (i + (k % 2) * 0.5) / n * TAU + R(-0.012, 0.012); st.push({ x: Math.sin(a) * r, y: R(-0.02, 0.012), z: Math.cos(a) * r, ry: a, s: [r * TAU / n * 0.94, 0.14, 0.59], c: pk(sc) }); } }
  for (let i = 0; i < 46; i++) { const a = i / 46 * TAU; st.push({ x: Math.sin(a) * 6.88, y: 0.06, z: Math.cos(a) * 6.88, ry: a, s: [0.88, 0.3, 0.34], c: pk([0x9c9486, 0x8f877a, 0xaaa294]) }); }
  for (const a of ROADS) for (let t = 7.6; t < ROAD_END - 4; t += 0.62) for (let k = -1; k <= 1; k++) if (rng() < 0.46) { const o = k * 0.95 + R(-0.2, 0.2); st.push({ x: Math.sin(a) * t + Math.cos(a) * o, y: -0.025, z: Math.cos(a) * t - Math.sin(a) * o, ry: a + R(-0.3, 0.3), s: [R(0.5, 0.95), 0.12, R(0.4, 0.62)], c: pk(sc) }); }
  for (let i = 0; i < 150; i++) if (rng() < 0.55) { const a = i / 150 * TAU, r = 18.3 + R(-1, 1); st.push({ x: Math.sin(a) * r, y: -0.025, z: Math.cos(a) * r, ry: a + R(-0.4, 0.4), s: [R(0.5, 0.9), 0.12, R(0.4, 0.6)], c: pk(sc) }); }
  for (let i = 0; i < 400; i++) if (rng() < 0.5) { const a = i / 400 * TAU, r = RINGS[1] + R(-1, 1); st.push({ x: Math.sin(a) * r, y: -0.025, z: Math.cos(a) * r, ry: a + R(-0.4, 0.4), s: [R(0.5, 0.9), 0.12, R(0.4, 0.6)], c: pk(sc) }); }
  inst(slab, st, MAT.prop, false, false);

  // fountain
  { const K = new Kit(3), s0 = 0xcfc5b2, s1 = 0xa89f8e; K.cyl(2.12, 2.25, 0.16, 16, s1, 0, 0.08, 0);
    for (let i = 0; i < 16; i++) { const a = (i + 0.5) / 16 * TAU; K.box(0.8, 0.52, 0.34, i % 2 ? s0 : s1, Math.sin(a) * 1.92, 0.4, Math.cos(a) * 1.92, { r: [0, a, 0] }); K.box(0.84, 0.13, 0.46, s0, Math.sin(a) * 1.92, 0.7, Math.cos(a) * 1.92, { r: [0, a, 0] }); }
    K.add(new THREE.LatheGeometry([[0.62, 0], [0.5, 0.3], [0.26, 0.5], [0.24, 1.25], [0.4, 1.45], [1.02, 1.75], [1.08, 1.86], [0.98, 1.86], [0.3, 1.66], [0.16, 1.8], [0.15, 2.3], [0.26, 2.42], [0.5, 2.55], [0.54, 2.63], [0.46, 2.63], [0, 2.52]].map(p => new THREE.Vector2(...p)), 36), s0, 0, 0.1, 0, { jit: 0.03, m: 'stone' });
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; K.ball(0.09, s1, Math.sin(a) * 1.0, 1.84, Math.cos(a) * 1.0, { d: 1 }); K.box(0.07, 0.62, 0.07, s1, Math.sin(a) * 0.27, 0.95, Math.cos(a) * 0.27, { r: [0, a, 0] }); }
    K.add(new THREE.OctahedronGeometry(0.24), 0x7fe0ff, 0, 3.05, 0, { em: 1.5, s: [1, 1.5, 1] }); scene.add(K.mesh()); }
  water(0, 0.56, 0, 1.78, true); water(0, 1.9, 0, 0.98, true);
  { const jm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...U }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vUv;uniform float uTime,uNight;uniform sampler2D uNoise;void main(){float n=texture2D(uNoise,vec2(vUv.x*1.5,vUv.y*.35+uTime*.55)).g*.6+texture2D(uNoise,vec2(vUv.x*3.,vUv.y*.7+uTime*.9)).r*.5;float a=smoothstep(.42,.72,n)*.75+.12;gl_FragColor=vec4(mix(vec3(.75,.93,1.),vec3(.35,.55,.85),uNight*.6),a*smoothstep(0.,.08,vUv.y));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
    const fall = (r0, r1, y0, y1) => { const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(new THREE.Vector2(r0 + (r1 - r0) * Math.sqrt(t), y0 + (y1 - y0) * t * t)); } const m = new THREE.Mesh(new THREE.LatheGeometry(pts.reverse(), 28), jm); m.position.y = 0.1; scene.add(m); }; fall(1.06, 1.34, 1.82, 0.5); fall(0.52, 0.72, 2.6, 1.82); }
  obstacles.push({ x: 0, z: 0, r: 2.2 });

  // pond
  water(POND[0], 0.07, POND[1], 4.75, false);
  { const K = new Kit(21); for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, r = 4.95 + R(-0.12, 0.22); K.rock(R(0.32, 0.56), pk([0xa9a294, 0x918a7d, 0xb8b0a0, 0x857f74]), POND[0] + Math.sin(a) * r, 0.1, POND[1] + Math.cos(a) * r, { s: [1.1, 0.75, 1], r: [0, rng() * 6, 0], jit: 0.08 }); }
    for (let i = 0; i < 10; i++) { const a = rng() * TAU, r = R(1.2, 3.9), x = POND[0] + Math.sin(a) * r, z = POND[1] + Math.cos(a) * r, q = R(0.28, 0.55); K.add(new THREE.CircleGeometry(q, 11, 0.3, 5.7).rotateX(-Math.PI / 2), 0x4f9a3c, x, 0.1, z, { r: [0, rng() * 6, 0], jit: 0.1 }); if (i % 3 === 0) { for (let k = 0; k < 7; k++) { const b = k / 7 * TAU; K.cone(0.06, 0.24, 4, 0xff9ac0, x + Math.sin(b) * 0.1, 0.2, z + Math.cos(b) * 0.1, { r: [Math.cos(b) * 0.7, 0, -Math.sin(b) * 0.7], top: 0xffffff }); } K.ball(0.06, 0xffd34d, x, 0.2, z, { d: 0 }); } }
    scene.add(K.mesh(MAT.solid));
    const C = new Kit(22); for (let i = 0; i < 46; i++) { const a = pk([0.6, 2.4, 4.3]) + R(-0.35, 0.35), r = 4.4 + R(-0.4, 0.3), x = POND[0] + Math.sin(a) * r, z = POND[1] + Math.cos(a) * r, h = R(0.9, 1.7); C.cone(0.035, h, 3, 0x4f8a34, x, h / 2, z, { r: [R(-0.12, 0.12), 0, R(-0.12, 0.12)], top: 0x9ac25a, sway: y => y * 0.5 }); if (i % 4 === 0) C.cyl(0.055, 0.055, 0.3, 6, 0x7a4a2a, x, h * 0.95, z, { sway: h * 0.5 }); } scene.add(C.mesh(MAT.foliage)); }
  obstacles.push({ x: POND[0], z: POND[1], r: 4.9 });
  // ducks
  for (let i = 0; i < 3; i++) { const K = new Kit(30 + i), c = i ? 0xf6d04e : 0xffffff, k = i ? 0.6 : 1; K.ball(0.26 * k, c, 0, 0.12 * k, 0, { s: [0.85, 0.7, 1.25], smooth: true, d: 2 }); K.ball(0.15 * k, c, 0, 0.42 * k, 0.24 * k, { smooth: true, d: 2 }); K.cone(0.06 * k, 0.16 * k, 5, 0xf28a2a, 0, 0.4 * k, 0.42 * k, { r: [Math.PI / 2, 0, 0] }); K.cone(0.1 * k, 0.24 * k, 4, c, 0, 0.24 * k, -0.33 * k, { r: [-0.9, 0, 0] }); for (const s of [-1, 1]) { K.ball(0.025 * k, 0x111111, s * 0.09 * k, 0.46 * k, 0.34 * k, { d: 0 }); K.ball(0.16 * k, c, s * 0.18 * k, 0.17 * k, -0.02, { s: [0.4, 0.6, 1.2] }); }
    const d = K.mesh(MAT.prop); scene.add(d); anim.push((dt, t) => { const a = t * 0.16 - i * 0.28, r = 2.7 + Math.sin(t * 0.2) * 0.7, x = POND[0] + Math.sin(a) * r, z = POND[1] + Math.cos(a) * r; d.position.set(x, 0.07 + Math.sin(t * 2.2 + i) * 0.015, z); d.rotation.y = a + Math.PI / 2; }); }

  // houses (collision layout unchanged)
  house(18.5, -10, -0.5, 0xf4e6c8, 0xc0392f, 1, true, 41); house(-18.5, 12.5, 2.4, 0xeed8ae, 0x35599c, 1, true, 42); house(10.5, 20, 3.1, 0xf6ead4, 0xb8442c, 0.9, true, 43); house(-6, -22.5, 0.1, 0xe4cfa8, 0x2f7f7a, 0.95, true, 44);
  const roofs = [0xc0392f, 0x35599c, 0x2f7f7a, 0xc9662e, 0x6f4794], walls = [0xf4e6c8, 0xeed8ae, 0xe4cfa8, 0xd9a878, 0xf6ead4];
  for (let i = 0; i < 14; i++) {
    let a = i / 14 * TAU + R(-0.1, 0.1); const r = R(37, 43); if (Math.abs(wrapA(a - Math.PI)) < 0.35 || Math.abs(wrapA(a - 1.75)) < 0.3) continue;
    const free = () => { const x = Math.sin(a) * r, z = Math.cos(a) * r; return !onRoad(x, z, 2.6) && obstacles.every(o => Math.hypot(x - o.x, z - o.z) > o.r + 5); };
    for (let k = 0; k < 14 && !free(); k++) a += 0.03;
    if (free()) house(Math.sin(a) * r, Math.cos(a) * r, a + Math.PI, pk(walls), pk(roofs), R(0.95, 1.2), true, 50 + i);
  }
  tent(10, 3.5, 0xc8402f, 1); tent(-10.5, -1.5, 0x3555b0, 2); tent(5, -12, 0xd9822e, 3);

  // places to find further out
  ferrisWheel(); windmill(41, -8); farm(); graveyard(); ruins(); fairground();

  // trees
  const pines = [[], [], []], rounds = [[], []], greens = [0xffffff, 0xd8f0d0, 0xe8ffd8, 0xc8e8d8], leaf = [0x7fc04a, 0x93cc50, 0x68ad44, 0xf0953a, 0xe46a30, 0xf2a0bc];
  const addPine = (x, z, s) => pk(pines).push({ x, y: heightAt(x, z), z, ry: rng() * 6, s: s * 1.05, c: pk(greens) });
  const addRound = (x, z, s, au) => pk(rounds).push({ x, y: heightAt(x, z), z, ry: rng() * 6, s: s * 0.98, c: au ? pk(leaf.slice(3)) : pk(leaf.slice(0, 3)) });
  const clear = (x, z, pad) => obstacles.every(o => Math.hypot(x - o.x, z - o.z) > o.r + pad);
  let placed = 0, tries = 0;
  while (placed < 16 && tries++ < 500) { const a = rng() * TAU, r = R(9, 27.5), x = Math.sin(a) * r, z = Math.cos(a) * r; if (!clear(x, z, 2.2) || Math.hypot(x, z - 8) < 5 || (r > 16.3 && r < 20.3)) continue; const s = R(0.95, 1.25); rng() < 0.5 ? addPine(x, z, s) : addRound(x, z, s, rng() < 0.35); obstacles.push({ x, z, r: 0.6 * s }); placed++; }
  const wild = (n, r0, r1, solid) => { for (let i = 0; i < n; i++) { const a = rng() * TAU, r = Math.sqrt(R(r0 * r0, r1 * r1)), x = Math.sin(a) * r, z = Math.cos(a) * r, s = R(0.95, 1.7); if (solid && (onRoad(x, z, 1.2) || !clear(x, z, 1.8) || yards.some(y => Math.hypot(x - y.x, z - y.z) < y.r))) continue; rng() < 0.6 ? addPine(x, z, s) : addRound(x, z, s, rng() < 0.4); if (solid) obstacles.push({ x, z, r: 0.45 * s }); } };
  wild(330, 32, 82, true); wild(190, 83, 112, false);
  pines.forEach((l, i) => inst(pineGeo(60 + i), l, MAT.foliage)); rounds.forEach((l, i) => inst(roundGeo(70 + i), l, MAT.foliage));
  const bushes = []; for (let i = 0; i < 260; i++) { const a = rng() * TAU, r = Math.sqrt(R(26 * 26, 86 * 86)), x = Math.sin(a) * r, z = Math.cos(a) * r; if (onRoad(x, z, 0.6) || !clear(x, z, 0.5)) continue; bushes.push({ x, y: heightAt(x, z), z, ry: rng() * 6, s: R(0.7, 1.5), c: pk([0xffffff, 0xe8ffd0, 0xd0f0d0]) }); } inst(bushGeo(), bushes, MAT.foliage);

  // street lamps
  { const K = new Kit(83); for (let i = 0; i < 26; i++) { const outer = i >= 10, a = outer ? (i - 10) / 16 * TAU + 0.1 : i / 10 * TAU + 0.18, d = outer ? RINGS[1] + 2.4 : 20.4, x = Math.sin(a) * d, z = Math.cos(a) * d; if (!clear(x, z, 0.6)) continue; K.cyl(0.2, 0.26, 0.3, 8, 0x8f877a, x, 0.15, z); K.cyl(0.06, 0.09, 2.7, 8, IRON, x, 1.6, z, { metal: 0.5, rough: 0.5 }); K.cyl(0.12, 0.12, 0.09, 8, IRON, x, 0.9, z, { metal: 0.5, rough: 0.5 }); K.box(0.62, 0.06, 0.06, IRON, x, 2.55, z, { metal: 0.5 }); lantern(K, x, 3.15, z, 1.15); lamps.push({ x, y: 3.0, z }); } scene.add(K.mesh()); }

  // plaza poles, string lights and bunting
  { const n = 8, top = [], K = new Kit(84); for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * TAU, x = Math.sin(a) * 7.5, z = Math.cos(a) * 7.5; top.push([x, 3.5, z]); K.cyl(0.06, 0.09, 3.6, 7, i % 2 ? 0xf6ecd8 : 0xc8402f, x, 1.8, z, { grad: 0.3 }); K.ball(0.13, 0xf2c14e, x, 3.66, z, { metal: 0.7, rough: 0.35 }); K.cyl(0.22, 0.28, 0.24, 8, 0x8f877a, x, 0.12, z); K.ball(0.24, 0x3f8a34, x, 0.32, z, { top: 0x86c254 }); for (let k = 0; k < 6; k++) { const b = k / 6 * TAU; K.ball(0.075, [0xf0608c, 0xffc933, 0xffffff][k % 3], x + Math.sin(b) * 0.2, 0.42, z + Math.cos(b) * 0.2, { d: 0 }); } } scene.add(K.mesh());
    strings(top.map((p, i) => [p, top[(i + 1) % n], 0.55, true])); }

  // rocks, crates, clutter (same colliders as before)
  { const K = new Kit(85); for (let i = 0; i < 37; i++) { const a = rng() * TAU, r = i < 7 ? R(10, 27) : R(30, 80), x = Math.sin(a) * r, z = Math.cos(a) * r; if (!clear(x, z, 1.5) || Math.hypot(x, z - 8) < 5 || (i >= 7 && onRoad(x, z, 0.8))) continue; const s = R(0.7, 1.15); K.rock(s, 0x9f998e, x, 0.32 * s, z, { s: [1, 0.8, 0.95], r: [0, rng() * 6, 0.2], top: 0xbcb6a8 }); K.rock(s * 0.5, 0x8a857b, x + s * 0.8, 0.15 * s, z + s * 0.3, { r: [1, rng() * 6, 0] }); for (let m = 0; m < 5; m++) K.ball(s * (0.2 + (m % 3) * 0.07), 0x55803a, x + Math.sin(m * 1.9) * s * 0.36, (0.84 - (m % 2) * 0.07) * s, z + Math.cos(m * 1.9) * s * 0.32, { s: [1.25, 0.4, 1.1], m: 'turf', top: 0x86ac50, d: 1 }); for (let m = 0; m < 3; m++) { const mx = x - s * (0.7 + m * 0.16), mz = z + s * (0.65 - m * 0.3), h = 0.14 + m * 0.05; K.cyl(0.035, 0.05, h, 6, 0xf4ead4, mx, h / 2, mz); K.ball(0.1, 0xd8433a, mx, h, mz, { s: [1, 0.7, 1] }); } obstacles.push({ x, z, r: s * 0.95 }); }
    for (const [x, z] of [[16, -6.5], [-15, 16], [13.5, 17], [-3, -19.5]]) { crate(K, x, 0, z, 0.95, rng()); crate(K, x + 0.1, 0.95, z, 0.6, rng() * 2); barrel(K, x + 1.05, 0, z + 0.3, 0.95); pumpkin(K, x + 0.4, 0, z + 0.95, 1); obstacles.push({ x: x + 0.5, z: z + 0.15, r: 1.05 }); }
    for (let i = 0; i < 240; i++) { const a = rng() * TAU, r = R(8, 80); K.rock(R(0.05, 0.13), 0xa8a090, Math.sin(a) * r, 0.03, Math.cos(a) * r, {}); }
    scene.add(K.mesh()); }
  for (const a of [0.95, 2.75, 4.35, 5.75]) { const K = new Kit(90); K.at(Math.sin(a) * 32.3, 0, Math.cos(a) * 32.3, a + Math.PI); bench(K); scene.add(K.mesh()); obstacles.push({ x: Math.sin(a) * 32.3, z: Math.cos(a) * 32.3, r: 0.75 }); }

  scatter(inst, clear);
  buildVillagePortal();
  keepPlace('village', scene.children.slice(first));
  buildEdge(); weather(); anim.push(rain());
}
export function animateWorld(dt, t) { for (const f of anim) f(dt, t); }
export { NOISE, setQuality };
