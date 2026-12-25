// Rendering core: quality tiers, post-processing, shared materials, model kit, time-of-day.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export function mulberry(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------- tileable noise texture: r soft fbm, g fine fbm, b cell edges, a cell id ---------- */
export const NOISE = (() => {
  const N = 256, rng = mulberry(5), data = new Uint8Array(N * N * 4);
  const lat = c => { const a = new Float32Array(c * c); for (let i = 0; i < a.length; i++) a[i] = rng(); return a; };
  const fbm = (c0, oct) => {
    const out = new Float32Array(N * N); let amp = 1, tot = 0;
    for (let o = 0, c = c0; o < oct; o++, c *= 2, amp *= 0.5) {
      const L = lat(c); tot += amp;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const fx = x / N * c, fy = y / N * c, ix = fx | 0, iy = fy | 0; let u = fx - ix, v = fy - iy; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
        const jx = (ix + 1) % c, jy = (iy + 1) % c;
        out[y * N + x] += amp * lerp(lerp(L[iy * c + ix], L[iy * c + jx], u), lerp(L[jy * c + ix], L[jy * c + jx], u), v);
      }
    }
    for (let i = 0; i < out.length; i++) out[i] /= tot;
    return out;
  };
  const a = fbm(4, 5), b = fbm(16, 4), C = 14, px = lat(C), py = lat(C), id = lat(C);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const fx = x / N * C, fy = y / N * C, ix = fx | 0, iy = fy | 0; let d1 = 9, d2 = 9, best = 0;
    for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) {
      const cx = (ix + i + C) % C, cy = (iy + j + C) % C, k = cy * C + cx, d = Math.hypot(ix + i + px[k] - fx, iy + j + py[k] - fy);
      if (d < d1) { d2 = d1; d1 = d; best = id[k]; } else if (d < d2) d2 = d;
    }
    const q = (y * N + x) * 4;
    data[q] = clamp((a[y * N + x] - 0.5) * 1.9 + 0.5, 0, 1) * 255; data[q + 1] = clamp((b[y * N + x] - 0.5) * 1.8 + 0.5, 0, 1) * 255; data[q + 2] = clamp(d2 - d1, 0, 1) * 255; data[q + 3] = best * 255;
  }
  const t = new THREE.DataTexture(data, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
  return t;
})();

/* ---------- shared uniforms ---------- */
export const U = {
  uTime: { value: 0 }, uNoise: { value: NOISE }, uNight: { value: 0 }, uHero: { value: new THREE.Vector3() }, uCenter: { value: new THREE.Vector2() },
  uFocus: { value: new THREE.Vector4(0, 0, 0, 0) }, uRim: { value: new THREE.Color(0.5, 0.6, 0.8) }, uCloud: { value: 0.35 }, uPx: { value: 1 },
};

/* ---------- renderer & scene ---------- */
export const canvas = document.getElementById('c');
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.info.autoReset = false;
export const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xa8d8f0, 40, 120);
export const camera = new THREE.PerspectiveCamera(36, 1, 1, 260);
export const hemi = new THREE.HemisphereLight(0xffffff, 0x5d7a3a, 1); scene.add(hemi);
export const sun = new THREE.DirectionalLight(0xffffff, 3); sun.castShadow = true;
Object.assign(sun.shadow.camera, { left: -27, right: 27, top: 27, bottom: -27, near: 1, far: 110 });
sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.05; sun.shadow.radius = 2.2;
scene.add(sun, sun.target);

/* point lights: a fixed pool, so shaders never recompile mid-fight */
export const lamps = [];           // {x,y,z} of every lantern in the world
const heroLight = new THREE.PointLight(0xffb45e, 0, 13, 1.5); scene.add(heroLight);
const lampLights = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xffa64a, 0, 12, 1.5); scene.add(l); return l; });
const fxLights = [0, 1].map(() => { const l = new THREE.PointLight(0xffffff, 0, 12, 1.6); l.userData = { t: 0, d: 1, i: 0 }; scene.add(l); return l; });
export function flashLight(x, y, z, color, intensity = 60, dur = 0.3) {
  const l = fxLights[0].userData.t / fxLights[0].userData.d <= fxLights[1].userData.t / fxLights[1].userData.d ? fxLights[0] : fxLights[1];
  l.position.set(x, y, z); l.color.set(color); l.userData = { t: dur, d: dur, i: intensity };
}

/* ---------- environment reflections ---------- */
{
  const s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.SphereGeometry(10, 24, 12), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;void main(){float h=normalize(p).y;vec3 c=mix(vec3(.95,.9,.8),vec3(.42,.62,.95),smoothstep(0.,.6,h));c=mix(c,vec3(.30,.33,.2),smoothstep(.02,-.15,h));c+=vec3(3.,2.5,1.8)*smoothstep(.9,.99,dot(normalize(p),normalize(vec3(.5,.7,.4))));gl_FragColor=vec4(c,1.);}' })));
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(s, 0.03).texture; pm.dispose();
}

/* =========================================================
   MATERIAL — one patched PBR material for every solid object.
   Vertex attribute aFx = (emissive, sway, metalness, roughness); emissive < 0 means "only lit at night"
   ========================================================= */
const NOISE_GLSL = 'uniform sampler2D uNoise;uniform float uTime;';
export function lit({ char = false, sway = false, fade = false, instColor = false, side = THREE.FrontSide } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, side });
  m.defines = { ...m.defines, ...(char && { LF_CHAR: 1 }), ...(sway && { LF_SWAY: 1 }), ...(fade && { LF_FADE: 1 }) };
  const u = m.userData.u = char ? { uFlash: { value: 0 }, uDis: { value: 0 }, uGlowC: { value: new THREE.Color(0, 0, 0) }, uTint: { value: new THREE.Color(1, 1, 1) } } : {};
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
attribute vec4 aFx; varying vec4 vFx; varying vec3 vWP; varying vec3 vLP; uniform float uTime;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vFx = aFx; vLP = position;
mat4 lfM = modelMatrix;
#ifdef USE_INSTANCING
lfM = modelMatrix * instanceMatrix;
#endif
vWP = (lfM * vec4(transformed, 1.)).xyz;
#ifdef LF_SWAY
float lfA = aFx.y;
transformed.x += (sin(uTime*1.25 + vWP.x*.33 + vWP.z*.21)*.09 + sin(uTime*3.1 + vWP.x*1.9 + vWP.y*2.)*.022) * lfA;
transformed.z += (cos(uTime*1.05 + vWP.z*.37)*.06 + sin(uTime*3.7 + vWP.z*2.1)*.02) * lfA;
#endif`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec4 vFx; varying vec3 vWP; varying vec3 vLP; ${NOISE_GLSL} uniform float uNight; uniform float uCloud; uniform vec4 uFocus; uniform vec3 uRim;
#ifdef LF_CHAR
uniform float uFlash; uniform float uDis; uniform vec3 uGlowC; uniform vec3 uTint;
#endif
float bayer4(vec2 p){ivec2 i=ivec2(mod(p,4.));int k=i.x+i.y*4;float v[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);return (v[k]+.5)/16.;}`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
#ifdef LF_FADE
if (uFocus.z > 0. && vViewPosition.z < uFocus.w - 1.2) {
  float q = smoothstep(uFocus.z, uFocus.z*.55, distance(gl_FragCoord.xy, uFocus.xy));
  if (q*.8 > bayer4(gl_FragCoord.xy)) discard;
}
#endif
float lfEdge = 0.;
#ifdef LF_CHAR
if (uDis > 0.) { float n = texture2D(uNoise, vLP.xy*.55 + vLP.z*.37).g; if (n < uDis) discard; lfEdge = smoothstep(uDis + .16, uDis, n); }
#endif`)
      .replace('#include <color_fragment>', `#include <color_fragment>
#ifdef LF_CHAR
diffuseColor.rgb *= uTint;
#endif
diffuseColor.rgb *= .93 + .14 * texture2D(uNoise, vWP.xz*.21 + vWP.y*.17).g;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vFx.w;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vFx.z;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * (vFx.x >= 0. ? vFx.x : -vFx.x * uNight);`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
float lfCl = 1. - uCloud * smoothstep(.45,.75, texture2D(uNoise, vWP.xz*.011 + uTime*vec2(.0035,.002)).r);
reflectedLight.directDiffuse *= lfCl; reflectedLight.directSpecular = min(reflectedLight.directSpecular * lfCl, vec3(1.5));`)
      .replace('#include <opaque_fragment>', `
#ifdef LF_CHAR
float lfF = pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.);
outgoingLight += (uRim * .75 + uGlowC * 2.2) * lfF + uGlowC * .12;
outgoingLight = mix(outgoingLight, vec3(1.25,1.1,.95), uFlash);
outgoingLight += vec3(4.,1.5,.35) * lfEdge;
#endif
#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'lf' + +char + +sway + +fade;
  return m;
}
export const MAT = { solid: lit({ fade: true }), foliage: lit({ sway: true, fade: true, side: THREE.DoubleSide }), prop: lit() };

/* =========================================================
   MODEL KIT — collects coloured shapes and merges them into one flat-shaded mesh
   ========================================================= */
/* 44-triangle bevelled box: 6 faces, 12 edge strips, 8 corners */
function bevelBox(w, h, d, r) {
  const v = [], X = w / 2, Y = h / 2, Z = d / 2, tri = (a, b, c) => { // wind outwards from the centre
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], wx = c[0] - a[0], wy = c[1] - a[1], wz = c[2] - a[2];
    const o = (uy * wz - uz * wy) * a[0] + (uz * wx - ux * wz) * a[1] + (ux * wy - uy * wx) * a[2]; v.push(...a, ...(o > 0 ? b : c), ...(o > 0 ? c : b)); };
  const quad = (a, b, c, e) => { tri(a, b, c); tri(a, c, e); };
  const px = (x, y, z) => [x * X, y * (Y - r), z * (Z - r)], py = (x, y, z) => [x * (X - r), y * Y, z * (Z - r)], pz = (x, y, z) => [x * (X - r), y * (Y - r), z * Z];
  for (const s of [-1, 1]) {
    quad(px(s, -1, -1), px(s, 1, -1), px(s, 1, 1), px(s, -1, 1)); quad(py(-1, s, -1), py(1, s, -1), py(1, s, 1), py(-1, s, 1)); quad(pz(-1, -1, s), pz(1, -1, s), pz(1, 1, s), pz(-1, 1, s));
    for (const t of [-1, 1]) {
      quad(px(s, t, -1), px(s, t, 1), py(s, t, 1), py(s, t, -1)); quad(px(s, -1, t), px(s, 1, t), pz(s, 1, t), pz(s, -1, t)); quad(py(-1, s, t), py(1, s, t), pz(1, s, t), pz(-1, s, t));
      for (const u of [-1, 1]) tri(px(s, t, u), py(s, t, u), pz(s, t, u));
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); return g;
}
const boxCache = new Map();
function chamfer(w, h, d, r) {
  const k = [w, h, d, r].map(v => v.toFixed(3)).join();
  let g = boxCache.get(k);
  if (!g) { g = r > 0.004 ? bevelBox(w, h, d, r) : new THREE.BoxGeometry(w, h, d); boxCache.set(k, g); }
  return g;
}
const _o = new THREE.Object3D(), _c = new THREE.Color(), _c2 = new THREE.Color();
export class Kit {
  constructor(seed = 1) { this.g = []; this.rng = mulberry(seed); this.base = null; }
  /** o: r rotation[x,y,z], s scale, em, sway (number|fn(y)), metal, rough, grad (0..1 darken at the bottom), jit colour jitter, smooth, top (second colour towards the top) */
  add(geo, color, x = 0, y = 0, z = 0, o = {}) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    if (!o.smooth) g.deleteAttribute('normal');
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    g.computeBoundingBox(); const y0 = g.boundingBox.min.y, yh = Math.max(1e-4, g.boundingBox.max.y - y0), n = g.attributes.position.count;
    const col = new Float32Array(n * 3), fx = new Float32Array(n * 4), P = g.attributes.position;
    _c.set(color); const has2 = o.top !== undefined; if (has2) _c2.set(o.top);
    const grad = o.grad ?? 0.18, jit = o.jit ?? 0.06; const ts = [];
    for (let i = 0; i < n; i++) ts.push((P.getY(i) - y0) / yh);
    for (let i = 0; i < n; i += 3) {
      const j = 1 + (this.rng() - 0.5) * 2 * jit;
      for (let k = 0; k < 3 && i + k < n; k++) {
        const t = ts[i + k], q = (1 - grad * (1 - t)) * j, a = (i + k) * 3;
        col[a] = (has2 ? lerp(_c.r, _c2.r, t) : _c.r) * q; col[a + 1] = (has2 ? lerp(_c.g, _c2.g, t) : _c.g) * q; col[a + 2] = (has2 ? lerp(_c.b, _c2.b, t) : _c.b) * q;
      }
    }
    _o.position.set(x, y, z); _o.rotation.set(...(o.r || [0, 0, 0])); const s = o.s ?? 1; Array.isArray(s) ? _o.scale.set(...s) : _o.scale.setScalar(s); _o.updateMatrix();
    g.applyMatrix4(_o.matrix); if (this.base) g.applyMatrix4(this.base);
    if (!o.smooth) g.computeVertexNormals();
    const sw = o.sway || 0, em = o.em || 0, me = o.metal || 0, ro = o.rough ?? 0.82, W = g.attributes.position;
    for (let i = 0; i < n; i++) { fx[i * 4] = em; fx[i * 4 + 1] = typeof sw === 'function' ? sw(W.getY(i)) : sw; fx[i * 4 + 2] = me; fx[i * 4 + 3] = ro; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aFx', new THREE.BufferAttribute(fx, 4));
    this.g.push(g); return this;
  }
  box(w, h, d, c, x, y, z, o = {}) { return this.add(chamfer(w, h, d, o.b ?? Math.min(0.07, Math.min(w, h, d) * 0.22)), c, x, y, z, o); }
  cyl(r0, r1, h, seg, c, x, y, z, o) { return this.add(new THREE.CylinderGeometry(r0, r1, h, seg), c, x, y, z, o); }
  cone(r, h, seg, c, x, y, z, o) { return this.add(new THREE.ConeGeometry(r, h, seg), c, x, y, z, o); }
  ball(r, c, x, y, z, o = {}) { return this.add(new THREE.IcosahedronGeometry(r, o.d ?? 1), c, x, y, z, o); }
  rock(r, c, x, y, z, o = {}) { const g = new THREE.DodecahedronGeometry(r, 0), p = g.attributes.position, sd = this.rng() * 9; for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), e = p.getZ(i), k = 1 + Math.sin(a * 5 / r + sd) * Math.cos(e * 4 / r + b * 3 / r + sd) * 0.13; p.setXYZ(i, a * k, b * k, e * k); } return this.add(g, c, x, y, z, o); }
  torus(r, t, c, x, y, z, o = {}) { return this.add(new THREE.TorusGeometry(r, t, o.a ?? 5, o.b2 ?? 14, o.arc ?? TAU), c, x, y, z, o); }
  /** extruded outline in the XY plane, thickness along z, bevelled like a forged blade */
  plate(pts, t, c, x, y, z, o = {}) {
    const sh = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1]))), b = o.bev ?? t * 0.5;
    const g = new THREE.ExtrudeGeometry(sh, { depth: Math.max(0.001, t - b), bevelEnabled: b > 0, bevelThickness: b / 2, bevelSize: o.bs ?? b * 0.8, bevelSegments: 1, curveSegments: 3 }); g.translate(0, 0, -(t - b) / 2);
    return this.add(g, c, x, y, z, o);
  }
  /** tube through points */
  tube(pts, r, c, o = {}) { return this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), o.seg ?? pts.length * 3, r, o.a ?? 5), c, 0, 0, 0, o); }
  at(x, y, z, ry = 0, s = 1) { const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(s, s, s)); this.base = m; return this; }
  geo() { const g = mergeGeometries(this.g); this.g = []; g.computeBoundingSphere(); g.userData.shared = true; return g; }
  mesh(mat = MAT.solid, shadow = true) { const m = new THREE.Mesh(this.geo(), mat); m.castShadow = shadow; m.receiveShadow = true; return m; }
}

/* =========================================================
   QUALITY
   ========================================================= */
export const TIERS = {
  low: { dpr: 1, post: false, ao: false, msaa: 0, shadow: 1024, grass: 5000, lights: 1 },
  medium: { dpr: 1.5, post: true, ao: false, msaa: 2, shadow: 2048, grass: 9000, lights: 3 },
  high: { dpr: 2, post: true, ao: true, msaa: 4, shadow: 2048, grass: 17000, lights: 6 },
  ultra: { dpr: 2, post: true, ao: true, msaa: 4, shadow: 4096, grass: 30000, lights: 6 },
};
// without float render targets (very old devices) fall back to direct rendering
if (!renderer.extensions.has('EXT_color_buffer_float') && !renderer.extensions.has('EXT_color_buffer_half_float')) for (const k in TIERS) Object.assign(TIERS[k], { post: false, ao: false });
const ORDER = ['low', 'medium', 'high', 'ultra'];
const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
export const Q = { mode: 'auto', tier: coarse ? 'medium' : 'high', onChange: [] };
try { const s = localStorage.getItem('lanternfall.gfx'); if (s === 'auto' || TIERS[s]) Q.mode = s; } catch (e) { /* storage unavailable */ }
if (Q.mode !== 'auto') Q.tier = Q.mode;
export function setQuality(mode) {
  Q.mode = mode; Q.tier = mode === 'auto' ? (coarse ? 'medium' : 'high') : mode; gov.t = gov.n = 0; gov.wait = 2;
  try { localStorage.setItem('lanternfall.gfx', mode); } catch (e) { /* storage unavailable */ }
  applyTier();
}
function applyTier() {
  const T = TIERS[Q.tier];
  renderer.toneMapping = T.post ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
  if (sun.shadow.mapSize.x !== T.shadow) { sun.shadow.mapSize.set(T.shadow, T.shadow); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
  const all = [heroLight, fxLights[0], lampLights[0], fxLights[1], lampLights[1], lampLights[2]]; all.forEach((l, i) => { l.visible = i < T.lights; });
  resize(); Q.onChange.forEach(f => f(T));
}
/* auto mode: step down one tier when frames stay slow */
const gov = { t: 0, n: 0, wait: 3 };
export function govern(ms) {
  if (Q.mode !== 'auto' || Q.tier === 'low') return;
  if (gov.wait > 0) { gov.wait -= Math.min(ms, 250) / 1000; return; }
  gov.t += ms; gov.n++;
  if (gov.t < 2500) return;
  if (gov.t / gov.n > 25) { Q.tier = ORDER[ORDER.indexOf(Q.tier) - 1]; applyTier(); gov.wait = 2; }
  gov.t = gov.n = 0;
}

/* =========================================================
   POST — scene (HDR, MSAA, depth) → AO → blur pyramid → bloom → grade
   ========================================================= */
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsScene = new THREE.Scene();
const fsGeo = new THREE.BufferGeometry(); fsGeo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
const fsQuad = new THREE.Mesh(fsGeo); fsQuad.frustumCulled = false; fsScene.add(fsQuad);
const pass = (frag, uniforms, o = {}) => new THREE.ShaderMaterial({ uniforms, vertexShader: 'varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 vUv;\n' + frag, depthTest: false, depthWrite: false, toneMapped: false, ...o });
function blit(mat, target) { fsQuad.material = mat; renderer.setRenderTarget(target); renderer.render(fsScene, fsCam); }
const v2 = () => ({ value: new THREE.Vector2() }), tx = () => ({ value: null });

// a single invalid pixel would be smeared into a black and white blot by the glow, so every sample is checked bit by bit
const OK = 'vec3 ok(vec3 c){uvec3 e=floatBitsToUint(c)&0x7f800000u;return any(equal(e,uvec3(0x7f800000u)))?vec3(0.):c;}\n';
const downMat = pass(OK + `uniform sampler2D t;uniform vec2 px;uniform float th;
void main(){vec3 c=ok(texture2D(t,vUv).rgb)*4.;vec2 h=px;
c+=ok(texture2D(t,vUv+vec2(-h.x,-h.y)).rgb)+ok(texture2D(t,vUv+vec2(h.x,-h.y)).rgb)+ok(texture2D(t,vUv+vec2(-h.x,h.y)).rgb)+ok(texture2D(t,vUv+h).rgb);c/=8.;
if(th>0.){c=min(c,vec3(14.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.2,l);}
gl_FragColor=vec4(c,1.);}`, { t: tx(), px: v2(), th: { value: 0 } });
const upMat = pass(`uniform sampler2D t;uniform vec2 px;uniform float k;
void main(){vec2 h=px;vec3 c=texture2D(t,vUv).rgb*4.;
c+=2.*(texture2D(t,vUv+vec2(h.x,0.)).rgb+texture2D(t,vUv-vec2(h.x,0.)).rgb+texture2D(t,vUv+vec2(0.,h.y)).rgb+texture2D(t,vUv-vec2(0.,h.y)).rgb);
c+=texture2D(t,vUv+h).rgb+texture2D(t,vUv-h).rgb+texture2D(t,vUv+vec2(h.x,-h.y)).rgb+texture2D(t,vUv+vec2(-h.x,h.y)).rgb;
gl_FragColor=vec4(c/16.*k,1.);}`, { t: tx(), px: v2(), k: { value: 1 } }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true });
const DEPTH = `uniform sampler2D d;uniform vec2 nf;uniform vec2 pj;
float vz(vec2 u){float z=texture2D(d,u).r;return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}
vec3 vp(vec2 u){float z=vz(u);return vec3((u*2.-1.)*pj*z,z);}`;
const depthU = () => ({ d: tx(), nf: v2(), pj: v2() });
const aoMat = pass(DEPTH + `uniform vec2 px;
void main(){vec3 p=vp(vUv);if(p.z>120.){gl_FragColor=vec4(1.,p.z,0.,1.);return;}
vec3 a=vp(vUv+vec2(px.x,0.))-p,b=p-vp(vUv-vec2(px.x,0.)),c=vp(vUv+vec2(0.,px.y))-p,e=p-vp(vUv-vec2(0.,px.y));
vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));if(n.z>0.)n=-n;
float r=.75/(p.z*pj.y*2.),ang=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283,o=0.;
for(int i=0;i<12;i++){float f=(float(i)+.5)/12.;ang+=2.4;vec2 u=vUv+vec2(cos(ang)*pj.y/pj.x,sin(ang))*r*sqrt(f);vec3 v=vp(u)-p;float dd=dot(v,v);o+=max(0.,dot(v,n)-.03)/(dd+.06)*step(dd,1.6);}
gl_FragColor=vec4(clamp(1.-o*.115,0.,1.),p.z,0.,1.);}`, { ...depthU(), px: v2() });
const aoBlur = pass(`uniform sampler2D t;uniform vec2 px;
void main(){vec2 c=texture2D(t,vUv).rg;float s=0.,w=0.;for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 q=texture2D(t,vUv+(vec2(x,y)-.5)*px).rg;float k=1./(1.+8.*abs(q.g-c.g));s+=q.r*k;w+=k;}gl_FragColor=vec4(s/w,c.g,0.,1.);}`, { t: tx(), px: v2() });
export const GRADE = { exposure: { value: 1 }, sat: { value: 1.1 }, lift: { value: new THREE.Color(0, 0, 0) }, gain: { value: new THREE.Color(1, 1, 1) }, bloom: { value: 0.9 }, vig: { value: 0.35 }, hurt: { value: 0 }, dof: { value: new THREE.Vector3(22, 9, 1) } };
const finalMat = pass(DEPTH + OK + `uniform sampler2D t,b,h1,h2,ao;uniform float exposure,sat,bloom,vig,hurt,uTime,useAo;uniform vec3 lift,gain,dof;
vec3 aces(vec3 x){const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=A*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(B*x,0.,1.);}
void main(){vec2 q=vUv-.5;float z=vz(vUv);
vec3 c=texture2D(t,vUv).rgb;if(any(equal(floatBitsToUint(c)&0x7f800000u,uvec3(0x7f800000u))))c=ok(texture2D(h1,vUv).rgb);
if(useAo>.5){float o=clamp(texture2D(ao,vUv).r,0.,1.);c*=mix(vec3(.16,.13,.24),vec3(1.),o);}
float co=max(smoothstep(dof.y*.55,dof.y*1.6,abs(z-dof.x)),smoothstep(.30,.56,abs(q.y))*.75)*dof.z;
c=mix(c,mix(texture2D(h1,vUv).rgb,texture2D(h2,vUv).rgb,smoothstep(.4,1.,co)),smoothstep(0.,.45,co));
c+=texture2D(b,vUv).rgb*bloom;
c*=exposure*gain;c=aces(c*1.45);
float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c+=lift*(1.-l)*(1.-l);c=mix(c,c*c*(3.-2.*c),.22);
float v=dot(q,q);c*=1.-vig*smoothstep(.12,.62,v);c=mix(c,vec3(.75,.03,.02),hurt*smoothstep(.08,.5,v));
c=max(c,0.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
c+=(fract(sin(dot(gl_FragCoord.xy+uTime,vec2(12.9898,78.233)))*43758.5453)-.5)*.012;
gl_FragColor=vec4(c,1.);}`, { ...depthU(), t: tx(), b: tx(), h1: tx(), h2: tx(), ao: tx(), useAo: { value: 0 }, uTime: U.uTime, ...GRADE });

let RT = null;
const HF = { type: THREE.HalfFloatType, depthBuffer: false };
function buildTargets(w, h, T) {
  if (RT) { [RT.main, RT.ao, RT.ao2, ...RT.mips].forEach(t => t && t.dispose()); RT.main.depthTexture.dispose(); RT = null; }
  if (!T.post) return;
  const main = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: T.msaa, depthTexture: new THREE.DepthTexture(w, h) });
  const mips = []; let a = w, b = h; for (let i = 0; i < 7; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); mips.push(new THREE.WebGLRenderTarget(a, b, HF)); }
  const aw = Math.max(2, w >> 1), ah = Math.max(2, h >> 1);
  RT = { main, mips, ao: T.ao ? new THREE.WebGLRenderTarget(aw, ah, HF) : null, ao2: T.ao ? new THREE.WebGLRenderTarget(aw, ah, HF) : null };
}
export function resize() {
  const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight), T = TIERS[Q.tier], dpr = Math.min(window.devicePixelRatio || 1, T.dpr);
  renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); U.uPx.value = dpr;
  camera.aspect = w / h; camera.updateProjectionMatrix();
  buildTargets(Math.floor(w * dpr), Math.floor(h * dpr), T);
}
window.addEventListener('resize', resize);

export function draw() {
  renderer.info.reset();
  if (!RT) { renderer.toneMappingExposure = GRADE.exposure.value * 1.05; renderer.setRenderTarget(null); renderer.render(scene, camera); return; }
  const { main, mips } = RT;
  renderer.setRenderTarget(main); renderer.render(scene, camera);
  const pjx = Math.tan(camera.fov * Math.PI / 360) * camera.aspect, pjy = Math.tan(camera.fov * Math.PI / 360);
  for (const m of [aoMat, finalMat]) { m.uniforms.d.value = main.depthTexture; m.uniforms.nf.value.set(camera.near, camera.far); m.uniforms.pj.value.set(pjx, pjy); }
  const ac = renderer.autoClear; renderer.autoClear = false;
  if (RT.ao) {
    aoMat.uniforms.px.value.set(1 / main.width, 1 / main.height); blit(aoMat, RT.ao);
    aoBlur.uniforms.t.value = RT.ao.texture; aoBlur.uniforms.px.value.set(1 / RT.ao.width, 1 / RT.ao.height); blit(aoBlur, RT.ao2);
  }
  let src = main; // mips 0,1 = plain blur for focus; 2.. = bloom pyramid
  for (let i = 0; i < mips.length; i++) { downMat.uniforms.t.value = src.texture; downMat.uniforms.px.value.set(1 / src.width, 1 / src.height); downMat.uniforms.th.value = i === 2 ? 0.95 : 0; blit(downMat, mips[i]); src = mips[i]; }
  for (let i = mips.length - 1; i > 2; i--) { upMat.uniforms.t.value = mips[i].texture; upMat.uniforms.px.value.set(1 / mips[i].width, 1 / mips[i].height); upMat.uniforms.k.value = 0.8; blit(upMat, mips[i - 1]); }
  const f = finalMat.uniforms; f.t.value = main.texture; f.b.value = mips[2].texture; f.h1.value = mips[0].texture; f.h2.value = mips[1].texture; f.useAo.value = RT.ao ? 1 : 0; f.ao.value = RT.ao ? RT.ao2.texture : null;
  blit(finalMat, null); renderer.autoClear = ac;
}

/* =========================================================
   TIME OF DAY — the run starts at noon and ends under a red moon
   ========================================================= */
const MOODS = {
  day: { az: 0.9, el: 0.95, sun: 0xfff0d0, si: 3.5, sky: 0xcfe8ff, gnd: 0x7a8a48, hi: 0.95, env: 0.42, fog: 0xbfe0ee, top: 0x3f8fdc, ex: 0.98, night: 0.0, sat: 1.12, lift: [0.0, 0.004, 0.014], gain: [1.02, 1, 0.98], rim: [0.55, 0.62, 0.7], cloud: 0.4, bloom: 0.6 },
  golden: { az: 1.25, el: 0.62, sun: 0xffcf8a, si: 3.9, sky: 0xffe2c0, gnd: 0x7a6a40, hi: 0.85, env: 0.36, fog: 0xf6d2a0, top: 0x6aa0d0, ex: 1.0, night: 0.25, sat: 1.14, lift: [0.012, 0.004, 0.02], gain: [1.05, 1, 0.92], rim: [0.9, 0.62, 0.35], cloud: 0.3, bloom: 0.75 },
  sunset: { az: 1.45, el: 0.42, sun: 0xff9a55, si: 3.9, sky: 0xe8b0c8, gnd: 0x6a4a48, hi: 0.85, env: 0.3, fog: 0xec9f7c, top: 0x5a5aa8, ex: 1.02, night: 0.65, sat: 1.15, lift: [0.02, 0.0, 0.035], gain: [1.05, 0.97, 0.95], rim: [1.1, 0.5, 0.3], cloud: 0.2, bloom: 0.9 },
  dusk: { az: -0.9, el: 0.6, sun: 0xa9a0ff, si: 1.7, sky: 0x9a90e0, gnd: 0x4a4468, hi: 1.15, env: 0.26, fog: 0x7468a8, top: 0x2c2c6a, ex: 1.12, night: 0.9, sat: 1.12, lift: [0.012, 0.004, 0.04], gain: [1, 0.97, 1.05], rim: [0.7, 0.55, 1.1], cloud: 0.1, bloom: 1.0 },
  night: { az: -0.7, el: 0.85, sun: 0x9fc4ff, si: 1.75, sky: 0x6f8fd8, gnd: 0x2c3a58, hi: 1.05, env: 0.2, fog: 0x2c4478, top: 0x0c1638, ex: 1.02, night: 1, sat: 1.12, lift: [0.0, 0.008, 0.035], gain: [0.96, 1, 1.07], rim: [0.45, 0.7, 1.3], cloud: 0.25, bloom: 1.05 },
  blood: { az: -1.1, el: 0.6, sun: 0xff8f7a, si: 2.1, sky: 0x8a6ac0, gnd: 0x40284a, hi: 1.05, env: 0.2, fog: 0x4c2450, top: 0x1c0c30, ex: 1.04, night: 1, sat: 1.15, lift: [0.022, 0.0, 0.03], gain: [1.06, 0.95, 1], rim: [1.4, 0.4, 0.5], cloud: 0.3, bloom: 1.1 },
  dawn: { az: 1.3, el: 0.5, sun: 0xffc9a0, si: 3.7, sky: 0xffd9e6, gnd: 0x7a6a58, hi: 1.0, env: 0.4, fog: 0xffd8c8, top: 0x7ab0e8, ex: 1.06, night: 0.3, sat: 1.12, lift: [0.018, 0.006, 0.02], gain: [1.04, 1, 0.98], rim: [1, 0.7, 0.6], cloud: 0.2, bloom: 0.85 },
};
export const WAVE_MOOD = ['golden', 'day', 'day', 'golden', 'golden', 'sunset', 'dusk', 'dusk', 'night', 'night', 'blood'];
const C = h => new THREE.Color(h);
const parse = m => ({ ...m, sun: C(m.sun), sky: C(m.sky), gnd: C(m.gnd), fog: C(m.fog), top: C(m.top) });
for (const k in MOODS) MOODS[k] = parse(MOODS[k]);
const cur = parse(MOODS.golden); cur.lift = [...cur.lift]; cur.gain = [...cur.gain]; cur.rim = [...cur.rim]; for (const k of ['sun', 'sky', 'gnd', 'fog', 'top']) cur[k] = MOODS.golden[k].clone();
let goal = MOODS.golden;
export const sky = { top: { value: cur.top }, hor: { value: cur.fog }, sunC: { value: cur.sun }, sunD: { value: new THREE.Vector3() }, uNight: U.uNight, uTime: U.uTime, uNoise: U.uNoise };
export function setMood(name, instant) { goal = MOODS[name] || goal; if (instant) stepMood(1e3); }
function stepMood(dt) {
  const k = 1 - Math.exp(-0.9 * dt);
  for (const key in goal) { const g = goal[key]; if (g.isColor) cur[key].lerp(g, k); else if (Array.isArray(g)) for (let i = 0; i < 3; i++) cur[key][i] = lerp(cur[key][i], g[i], k); else cur[key] = lerp(cur[key], g, k); }
  sun.color.copy(cur.sun); sun.intensity = cur.si; hemi.color.copy(cur.sky); hemi.groundColor.copy(cur.gnd); hemi.intensity = cur.hi;
  scene.environmentIntensity = cur.env; scene.fog.color.copy(cur.fog); U.uNight.value = cur.night; U.uCloud.value = cur.cloud; U.uRim.value.setRGB(...cur.rim);
  GRADE.exposure.value = cur.ex; GRADE.sat.value = cur.sat; GRADE.lift.value.setRGB(...cur.lift); GRADE.gain.value.setRGB(...cur.gain); GRADE.bloom.value = cur.bloom;
  sky.sunD.value.set(Math.sin(cur.az) * Math.cos(cur.el), Math.sin(cur.el), Math.cos(cur.az) * Math.cos(cur.el));
}
stepMood(1e3);

const _p = new THREE.Vector3();
/** per-frame: lights, shared uniforms, focus. hero = {x,z} */
export function stepGfx(dt, hero, center, playing) {
  U.uTime.value += dt; stepMood(dt);
  const t = U.uTime.value, n = U.uNight.value;
  const texel = 54 / sun.shadow.mapSize.x * 8, cx = Math.round(center.x / texel) * texel, cz = Math.round(center.z / texel) * texel;
  sun.target.position.set(cx, 0, cz); sun.position.copy(sky.sunD.value).multiplyScalar(48).add(sun.target.position);
  U.uHero.value.set(hero.x, 0, hero.z); U.uCenter.value.set(center.x, center.z - 3);
  heroLight.position.set(hero.x - 0.6, 3.1, hero.z + 1.7); heroLight.intensity = n * n * (13 + Math.sin(t * 9) * 0.8 + Math.sin(t * 23) * 0.5);
  if (lamps.length) { const near = lamps.map(l => [(l.x - center.x) ** 2 + (l.z - center.z) ** 2, l]).sort((a, b) => a[0] - b[0]);
    lampLights.forEach((L, i) => { const e = near[i]; if (!e) return; L.position.set(e[1].x, e[1].y, e[1].z); L.intensity = n * 13 * clamp(1 - (Math.sqrt(e[0]) - 15) / 5, 0, 1) * (1 + Math.sin(t * 7 + i * 3) * 0.04); }); }
  for (const l of fxLights) { const u = l.userData; if (u.t > 0) { u.t = Math.max(0, u.t - dt); l.intensity = u.i * (u.t / u.d) ** 1.5; } else l.intensity = 0; }
  if (playing) {
    _p.set(hero.x, 1, hero.z); const d = -_p.clone().applyMatrix4(camera.matrixWorldInverse).z; _p.project(camera);
    const W = canvas.width, H = canvas.height; U.uFocus.value.set((_p.x * 0.5 + 0.5) * W, (_p.y * 0.5 + 0.5) * H, H * 0.17, d); GRADE.dof.value.set(d, 13, 0.85);
  } else { U.uFocus.value.z = 0; const d = camera.position.distanceTo(_p.set(hero.x, 1, hero.z)); GRADE.dof.value.set(d, 9, 1); }
}
export const initTier = applyTier;
