import * as THREE from 'three';

/* =========================================================
   Lanternfall — a low-poly roguelite survivor in 10 waves
   ========================================================= */

/* ---------- utils ---------- */
const TAU = Math.PI * 2;
const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const randi = (a, b) => Math.floor(rand(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const angTo = (dx, dz) => Math.atan2(dx, dz);
const wrapA = a => ((a + Math.PI) % TAU + TAU) % TAU - Math.PI;
const adiff = (a, b) => Math.abs(wrapA(a - b));
const angLerp = (a, b, t) => a + wrapA(b - a) * t;
const easeOut = t => 1 - (1 - t) * (1 - t);
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function mulberry(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- renderer / scene ---------- */
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
const SKY = 0xa8d8f0;
scene.background = new THREE.Color(SKY);
scene.fog = new THREE.Fog(SKY, 48, 100);

const camera = new THREE.PerspectiveCamera(36, 1, 0.5, 220);
const CAM_OFF = new THREE.Vector3(0, 17.5, 13.5);
const camTarget = new THREE.Vector3(0, 0, 8);

scene.add(new THREE.HemisphereLight(0xe4f4ff, 0x5d7a3a, 1.15));
const sun = new THREE.DirectionalLight(0xfff0d6, 2.7);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 90 });
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.04;
scene.add(sun, sun.target);

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

/* ---------- geometry & materials ---------- */
const G = {
  box: new THREE.BoxGeometry(1, 1, 1),
  sph: new THREE.IcosahedronGeometry(1, 1),
  sph0: new THREE.IcosahedronGeometry(1, 0),
  cyl: new THREE.CylinderGeometry(1, 1, 1, 8),
  cyl6: new THREE.CylinderGeometry(1, 1, 1, 6),
  cone4: new THREE.ConeGeometry(1, 1, 4),
  cone8: new THREE.ConeGeometry(1, 1, 8),
  cone3: new THREE.ConeGeometry(1, 1, 3),
  oct: new THREE.OctahedronGeometry(1, 0),
  dode: new THREE.DodecahedronGeometry(1, 0),
  ring: new THREE.RingGeometry(0.86, 1, 48),
  disc: new THREE.CircleGeometry(1, 40),
  plane: new THREE.PlaneGeometry(1, 1),
};
G.disc.rotateX(-Math.PI / 2);
G.ring.rotateX(-Math.PI / 2);
G.plane.rotateX(-Math.PI / 2);

const matCache = new Map();
function M(color, o = {}) {
  const k = color + JSON.stringify(o);
  let m = matCache.get(k);
  if (!m) { m = new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.85, metalness: 0, ...o }); matCache.set(k, m); }
  return m;
}
function part(geo, mat, sx, sy, sz, x, y, z, parent, shadow = true) {
  const m = new THREE.Mesh(geo, mat);
  m.scale.set(sx, sy, sz);
  m.position.set(x, y, z);
  m.castShadow = shadow;
  m.receiveShadow = shadow;
  if (parent) parent.add(m);
  return m;
}
function pivot(x, y, z, parent) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.order = 'YXZ'; parent.add(g); return g; }

const GLOW = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
function glow(color, size, opacity = 1) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity, fog: false }));
  s.scale.set(size, size, 1);
  return s;
}
function basic(color, opacity = 1, additive = false) {
  return new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: false });
}

/* =========================================================
   WORLD
   ========================================================= */
const ARENA = 30;
const obstacles = [];
let ferris = null;
const waterMats = [];

function instanced(geo, mat, list, shadow = true) {
  if (!list.length) return null;
  const im = new THREE.InstancedMesh(geo, mat, list.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
  list.forEach((o, i) => {
    e.set(o.rx || 0, o.ry || 0, o.rz || 0); q.setFromEuler(e);
    p.set(o.x, o.y, o.z); s.set(o.sx, o.sy ?? o.sx, o.sz ?? o.sx);
    m.compose(p, q, s); im.setMatrixAt(i, m);
    if (o.c !== undefined) im.setColorAt(i, c.set(o.c));
  });
  im.castShadow = shadow; im.receiveShadow = true;
  scene.add(im);
  return im;
}

function buildWorld() {
  const rng = mulberry(11);
  const R = (a, b) => a + rng() * (b - a);

  // ground with vertex colour variation
  const gg = new THREE.PlaneGeometry(170, 170, 85, 85);
  gg.rotateX(-Math.PI / 2);
  const pos = gg.attributes.position, cols = [];
  const base = new THREE.Color(0x7cb24c), dark = new THREE.Color(0x5f9a3c), tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), r = Math.hypot(x, z);
    if (r > 34) pos.setY(i, (Math.sin(x * 0.31) + Math.cos(z * 0.27)) * 0.45 * Math.min(1, (r - 34) / 8));
    tmp.copy(base).lerp(dark, rng() * 0.45 + (r > 31 ? 0.25 : 0));
    cols.push(tmp.r, tmp.g, tmp.b);
  }
  gg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  gg.computeVertexNormals();
  const ground = new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 1 }));
  ground.receiveShadow = true;
  scene.add(ground);

  // paths
  const sand = new THREE.MeshStandardMaterial({ color: 0xdcc38c, roughness: 1, flatShading: true });
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(6.5, 28).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xcdb88f, roughness: 1 }));
  plaza.position.y = 0.03; plaza.receiveShadow = true; scene.add(plaza);
  const ringPath = new THREE.Mesh(new THREE.RingGeometry(17, 19.6, 64).rotateX(-Math.PI / 2), sand);
  ringPath.position.y = 0.02; ringPath.receiveShadow = true; scene.add(ringPath);
  [0.35, 1.95, 3.6, 5.1].forEach(a => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 26).rotateX(-Math.PI / 2), sand);
    p.position.set(Math.sin(a) * 18.5, 0.015, Math.cos(a) * 18.5); p.rotation.y = a; p.receiveShadow = true; scene.add(p);
  });
  const stones = [];
  for (let i = 0; i < 44; i++) { const a = i / 44 * TAU; stones.push({ x: Math.sin(a) * 6.6, y: 0.1, z: Math.cos(a) * 6.6, sx: 0.32, sy: 0.18, sz: 0.32, ry: rng() * 3, c: 0xb9ad98 }); }

  // fountain (centre)
  const stone = M(0xc9c1b2), stoneD = M(0x9d968a);
  part(G.cyl, stoneD, 2.0, 0.6, 2.0, 0, 0.3, 0, scene);
  const fw = part(G.disc, new THREE.MeshStandardMaterial({ color: 0x5fb8e6, roughness: 0.15, metalness: 0.1 }), 1.75, 1, 1.75, 0, 0.62, 0, scene, false);
  waterMats.push(fw.material);
  part(G.cyl, stone, 0.35, 1.6, 0.35, 0, 1.2, 0, scene);
  part(G.cyl, stone, 0.9, 0.25, 0.9, 0, 2.0, 0, scene);
  part(G.sph0, M(0x8fd4ff, { emissive: 0x3a8fc0, emissiveIntensity: 0.6 }), 0.3, 0.3, 0.3, 0, 2.35, 0, scene);
  obstacles.push({ x: 0, z: 0, r: 2.2 });

  // pond
  const pondX = -15, pondZ = -9;
  const pw = new THREE.Mesh(new THREE.CircleGeometry(4.5, 30).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x4aa6dd, roughness: 0.12, metalness: 0.15 }));
  pw.position.set(pondX, 0.05, pondZ); scene.add(pw); waterMats.push(pw.material);
  for (let i = 0; i < 36; i++) { const a = i / 36 * TAU; stones.push({ x: pondX + Math.sin(a) * 4.8, y: 0.15, z: pondZ + Math.cos(a) * 4.8, sx: R(0.35, 0.55), sy: R(0.2, 0.35), sz: R(0.35, 0.5), ry: rng() * 3, c: rng() < 0.5 ? 0xa9a294 : 0x8f897d }); }
  const pads = [];
  for (let i = 0; i < 6; i++) pads.push({ x: pondX + R(-3, 3), y: 0.07, z: pondZ + R(-3, 3), sx: R(0.35, 0.6), sy: 0.02, sz: R(0.35, 0.6), c: 0x5c9e3a });
  instanced(G.cyl, M(0xffffff), pads, false);
  obstacles.push({ x: pondX, z: pondZ, r: 4.9 });
  instanced(G.dode, M(0xffffff), stones);

  // houses
  const house = (x, z, ry, wall, roof, s = 1, collide = true) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; g.scale.setScalar(s); scene.add(g);
    part(G.box, M(wall), 4, 3, 4, 0, 1.5, 0, g);
    part(G.box, M(0x8a5a3a), 4.2, 0.3, 4.2, 0, 0.15, 0, g);
    const r = part(G.cone4, M(roof), 3.5, 2.4, 3.5, 0, 4.2, 0, g); r.rotation.y = Math.PI / 4;
    part(G.box, M(0x6b4127), 0.9, 1.6, 0.1, 0, 0.8, 2.02, g);
    const win = M(0xbfe6ff, { emissive: 0xffd27a, emissiveIntensity: 0.35 });
    part(G.box, win, 0.7, 0.7, 0.08, -1.2, 1.9, 2.02, g); part(G.box, win, 0.7, 0.7, 0.08, 1.2, 1.9, 2.02, g);
    part(G.box, win, 0.08, 0.7, 0.7, 2.02, 1.9, 0, g); part(G.box, win, 0.08, 0.7, 0.7, -2.02, 1.9, 0, g);
    part(G.box, M(0x8c4a3a), 0.5, 1.4, 0.5, 1.1, 4.6, -0.8, g);
    if (collide) obstacles.push({ x, z, r: 2.85 * s });
  };
  house(18.5, -10, -0.5, 0xf0e2c4, 0xc8443a);
  house(-18.5, 12.5, 2.4, 0xe9d2a8, 0x3f66a8);
  house(10.5, 20, 3.1, 0xf2e6cf, 0xc8443a, 0.9);
  house(-6, -22.5, 0.1, 0xdcc6a0, 0x3f8f8a, 0.95);
  const roofs = [0xc8443a, 0x3f66a8, 0x3f8f8a, 0xd8743a, 0x7a4fa0];
  const walls = [0xf0e2c4, 0xe9d2a8, 0xdcc6a0, 0xc98f62, 0xf2e6cf];
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * TAU + R(-0.1, 0.1), r = R(37, 44);
    if (Math.abs(wrapA(a - Math.PI)) < 0.35) continue; // ferris wheel gap
    house(Math.sin(a) * r, Math.cos(a) * r, a + Math.PI, pick2(walls, rng), pick2(roofs, rng), R(0.9, 1.25), false);
  }

  // market tents
  const tent = (x, z, col) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    const c = part(G.cone4, M(col), 2.3, 1.8, 2.3, 0, 3.0, 0, g); c.rotation.y = Math.PI / 4;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => part(G.cyl, M(0x6b4127), 0.07, 2.2, 0.07, a * 1.1, 1.1, b * 1.1, g));
    part(G.box, M(0x9a6a40), 1.6, 0.8, 0.9, 0, 0.4, 0, g);
    part(G.box, M(0xf2c14e), 0.3, 0.3, 0.3, -0.4, 0.95, 0, g); part(G.sph0, M(0xd8433a), 0.18, 0.18, 0.18, 0.3, 0.95, 0.1, g);
    obstacles.push({ x, z, r: 1.6 });
  };
  tent(10, 3.5, 0xc8443a); tent(-10.5, -1.5, 0x3f55b8); tent(5, -12, 0xc8443a);

  // trees (instanced)
  const pT = [], pL = [], rT = [], rL = [], greens = [0x2f7d3c, 0x37894a, 0x2a6f37, 0x3f9450], leafs = [0x5aa845, 0x6fb84e, 0x4e9a3e, 0xe3923a, 0xd96f2e];
  const addPine = (x, z, s) => {
    pT.push({ x, y: 0.6 * s, z, sx: 0.2 * s, sy: 1.2 * s, sz: 0.2 * s, c: 0x6b4127 });
    for (let k = 0; k < 3; k++) pL.push({ x, y: (1.5 + 0.85 * k) * s, z, sx: (1.35 - 0.33 * k) * s, sy: 1.5 * s, sz: (1.35 - 0.33 * k) * s, ry: rng() * 3, c: pick2(greens, rng) });
  };
  const addRound = (x, z, s, autumn) => {
    rT.push({ x, y: 0.8 * s, z, sx: 0.2 * s, sy: 1.6 * s, sz: 0.2 * s, c: 0x6b4127 });
    const c = autumn ? pick2(leafs.slice(3), rng) : pick2(leafs.slice(0, 3), rng);
    rL.push({ x, y: 2.2 * s, z, sx: 1.25 * s, ry: rng() * 3, c });
    rL.push({ x: x + 0.5 * s, y: 2.7 * s, z: z - 0.3 * s, sx: 0.8 * s, ry: rng() * 3, c });
  };
  const clearOf = (x, z, pad) => obstacles.every(o => Math.hypot(x - o.x, z - o.z) > o.r + pad);
  let placed = 0, tries = 0;
  while (placed < 16 && tries++ < 500) {
    const a = rng() * TAU, r = R(9, 27.5), x = Math.sin(a) * r, z = Math.cos(a) * r;
    if (!clearOf(x, z, 2.2) || Math.hypot(x, z - 8) < 5 || (r > 16.5 && r < 20)) continue;
    const s = R(0.85, 1.2);
    if (rng() < 0.55) addPine(x, z, s); else addRound(x, z, s, rng() < 0.3);
    obstacles.push({ x, z, r: 0.6 * s }); placed++;
  }
  for (let i = 0; i < 240; i++) {
    const a = rng() * TAU, r = R(32.5, 70), x = Math.sin(a) * r, z = Math.cos(a) * r;
    if (Math.abs(wrapA(a - Math.PI)) < 0.22 && r < 52) continue;
    const s = R(0.9, 1.6);
    if (rng() < 0.6) addPine(x, z, s); else addRound(x, z, s, rng() < 0.35);
  }
  const white = M(0xffffff);
  instanced(G.cyl6, white, pT); instanced(G.cone8, white, pL); instanced(G.cyl6, white, rT); instanced(G.sph0, white, rL);

  // fence ring
  const posts = [], rails = [];
  const N = 84;
  for (let i = 0; i < N; i++) {
    const a = i / N * TAU, x = Math.sin(a) * (ARENA + 0.9), z = Math.cos(a) * (ARENA + 0.9);
    posts.push({ x, y: 0.55, z, sx: 0.18, sy: 1.1, sz: 0.18, c: 0x8a5a3a });
    const a2 = (i + 0.5) / N * TAU, len = TAU * (ARENA + 0.9) / N;
    rails.push({ x: Math.sin(a2) * (ARENA + 0.9), y: 0.75, z: Math.cos(a2) * (ARENA + 0.9), sx: len, sy: 0.1, sz: 0.08, ry: a2 + Math.PI / 2, c: 0xa77a4f });
    rails.push({ x: Math.sin(a2) * (ARENA + 0.9), y: 0.4, z: Math.cos(a2) * (ARENA + 0.9), sx: len, sy: 0.1, sz: 0.08, ry: a2 + Math.PI / 2, c: 0xa77a4f });
  }
  instanced(G.box, white, posts); instanced(G.box, white, rails);

  // lamps
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * TAU + 0.18, x = Math.sin(a) * 20.4, z = Math.cos(a) * 20.4;
    if (!clearOf(x, z, 0.6)) continue;
    part(G.cyl, M(0x2e2a33), 0.07, 2.6, 0.07, x, 1.3, z, scene);
    part(G.box, M(0xffd98a, { emissive: 0xffb547, emissiveIntensity: 1.4 }), 0.3, 0.35, 0.3, x, 2.7, z, scene);
    part(G.cone4, M(0x2e2a33), 0.3, 0.25, 0.3, x, 3.0, z, scene).rotation.y = Math.PI / 4;
    const gl = glow(0xffc86b, 1.6, 0.55); gl.position.set(x, 2.7, z); scene.add(gl);
  }

  // rocks, crates, barrels
  const rocks = [];
  for (let i = 0; i < 7; i++) {
    const a = rng() * TAU, r = R(10, 27), x = Math.sin(a) * r, z = Math.cos(a) * r;
    if (!clearOf(x, z, 1.5) || Math.hypot(x, z - 8) < 5) continue;
    const s = R(0.6, 1.1);
    rocks.push({ x, y: 0.35 * s, z, sx: s, sy: 0.7 * s, sz: s * 0.9, ry: rng() * 3, c: 0x9a958c });
    obstacles.push({ x, z, r: s * 0.95 });
  }
  instanced(G.dode, white, rocks);
  const crates = [[16, -6.5], [-15, 16], [13.5, 17], [-3, -19.5]];
  crates.forEach(([x, z]) => { part(G.box, M(0xb07a45), 0.9, 0.9, 0.9, x, 0.45, z, scene).rotation.y = rng(); part(G.cyl, M(0x7a4a2a), 0.4, 0.9, 0.4, x + 1, 0.45, z + 0.3, scene); obstacles.push({ x: x + 0.5, z: z + 0.15, r: 1.05 }); });

  // grass tufts & flowers
  const tufts = [], flowers = [], fcol = [0xffffff, 0xffd34d, 0xf27aa3, 0xb08cff, 0xff8a5c];
  for (let i = 0; i < 700; i++) {
    const a = rng() * TAU, r = Math.sqrt(rng()) * 60, x = Math.sin(a) * r, z = Math.cos(a) * r;
    if ((r > 16.6 && r < 19.9) || r < 7 || Math.hypot(x - pondX, z - pondZ) < 5.2) continue;
    tufts.push({ x, y: 0.15, z, sx: 0.12, sy: R(0.25, 0.45), sz: 0.12, ry: rng() * 3, c: rng() < 0.5 ? 0x4f8f35 : 0x6aa845 });
    if (rng() < 0.35) flowers.push({ x: x + 0.3, y: 0.18, z: z + 0.2, sx: 0.09, c: pick2(fcol, rng) });
  }
  instanced(G.cone3, white, tufts, false); instanced(G.sph0, M(0xffffff, { emissive: 0x222222 }), flowers, false);

  // ferris wheel landmark (north, outside the fence)
  const fwg = new THREE.Group(); fwg.position.set(0, 0, -44); scene.add(fwg);
  const legM = M(0x4057a8);
  [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([sx, sz]) => { const l = part(G.box, legM, 0.35, 10.5, 0.35, sx * 2.2, 4.9, sz * 0.9, fwg); l.rotation.z = -sx * 0.22; });
  ferris = new THREE.Group(); ferris.position.y = 9.5; fwg.add(ferris);
  const rimM = M(0xe8c14a);
  for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; const s = part(G.box, rimM, 0.25, 0.25, 1.65, 0, Math.sin(a) * 6.3, Math.cos(a) * 6.3, ferris); s.rotation.x = -a; s.position.x = 0.5; const s2 = s.clone(); s2.position.x = -0.5; ferris.add(s2); }
  const cabCols = [0xd8433a, 0x3f66a8, 0xf2c14e, 0x3f8f8a];
  ferris.userData.cabs = [];
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU;
    const sp = part(G.box, M(0xdddddd), 0.12, 6.3, 0.12, 0, Math.sin(a) * 3.15, Math.cos(a) * 3.15, ferris); sp.rotation.x = -a;
    const cab = new THREE.Group(); cab.position.set(0, Math.sin(a) * 6.3, Math.cos(a) * 6.3); ferris.add(cab);
    part(G.box, M(cabCols[i % 4]), 1.2, 0.9, 0.9, 0, -0.7, 0, cab);
    part(G.cone4, M(0xf4efe4), 0.85, 0.45, 0.75, 0, -0.05, 0, cab).rotation.y = Math.PI / 4;
    ferris.userData.cabs.push(cab);
  }
  part(G.cyl, M(0x888888), 0.4, 1.6, 0.4, 0, 0, 0, ferris).rotation.z = Math.PI / 2;
}
function pick2(a, rng) { return a[Math.floor(rng() * a.length)]; }

buildWorld();
queueMicrotask(() => ffInit());

/* =========================================================
   AUDIO (tiny WebAudio synth)
   ========================================================= */
const AC = { ctx: null, master: null, noise: null, muted: false, last: {} };
function audioInit() {
  if (AC.ctx) { if (AC.ctx.state === 'suspended') AC.ctx.resume().catch(() => {}); return; }
  try {
    AC.ctx = new (window.AudioContext || window.webkitAudioContext)();
    AC.master = AC.ctx.createGain(); AC.master.gain.value = AC.muted ? 0 : 0.32; AC.master.connect(AC.ctx.destination);
    const len = AC.ctx.sampleRate; const b = AC.ctx.createBuffer(1, len, AC.ctx.sampleRate); const d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    AC.noise = b;
  } catch (e) { AC.ctx = null; }
}
function throttle(k, ms) { const n = performance.now(); if (AC.last[k] && n - AC.last[k] < ms) return false; AC.last[k] = n; return true; }
function tone(f, dur, type = 'square', vol = 0.15, slide = 0, delay = 0) {
  if (!AC.ctx || AC.muted || S.sim) return;
  const t = AC.ctx.currentTime + delay, o = AC.ctx.createOscillator(), g = AC.ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g); g.connect(AC.master); o.start(t); o.stop(t + dur + 0.02);
}
function noise(dur, vol, freq, ftype = 'lowpass', to = 0, delay = 0) {
  if (!AC.ctx || AC.muted || !AC.noise || S.sim) return;
  const t = AC.ctx.currentTime + delay, s = AC.ctx.createBufferSource(), f = AC.ctx.createBiquadFilter(), g = AC.ctx.createGain();
  s.buffer = AC.noise; f.type = ftype; f.frequency.setValueAtTime(freq, t); if (to) f.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  s.connect(f); f.connect(g); g.connect(AC.master); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
}
const sfx = {
  swing: () => throttle('sw', 60) && noise(0.14, 0.3, 3000, 'bandpass', 700),
  bow: () => throttle('bw', 60) && (tone(520, 0.08, 'triangle', 0.12, -300), noise(0.08, 0.15, 4000, 'highpass')),
  hit: () => throttle('hit', 45) && tone(180 + Math.random() * 60, 0.07, 'square', 0.07, -90),
  crit: () => throttle('crit', 60) && tone(880, 0.08, 'square', 0.06, 400),
  boom: () => throttle('boom', 70) && noise(0.35, 0.4, 900, 'lowpass', 80),
  zap: () => throttle('zap', 80) && (noise(0.18, 0.3, 6000, 'highpass'), tone(1200, 0.15, 'sawtooth', 0.05, -900)),
  pickup: () => [660, 880, 1320].forEach((f, i) => tone(f, 0.09, 'triangle', 0.12, 0, i * 0.05)),
  heal: () => [520, 780].forEach((f, i) => tone(f, 0.12, 'sine', 0.15, 0, i * 0.07)),
  hurt: () => throttle('hurt', 120) && (tone(140, 0.2, 'sawtooth', 0.18, -80), noise(0.15, 0.2, 1200)),
  dash: () => noise(0.18, 0.25, 1800, 'bandpass', 400),
  die: () => throttle('die', 40) && tone(300, 0.12, 'triangle', 0.08, -200),
  roar: () => { tone(90, 1.1, 'sawtooth', 0.25, -40); noise(1.0, 0.25, 500, 'lowpass', 120); },
  wave: () => [392, 523, 659, 784].forEach((f, i) => tone(f, 0.16, 'square', 0.08, 0, i * 0.09)),
  win: () => [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, 0.22, 'triangle', 0.14, 0, i * 0.14)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.3, 'triangle', 0.14, 0, i * 0.2)),
  shield: () => tone(1000, 0.2, 'sine', 0.12, -500),
  click: () => tone(700, 0.05, 'triangle', 0.1),
};

/* =========================================================
   DATA
   ========================================================= */
const WEAPONS = {
  sword: { name: 'Greatsword', desc: 'Wide cleaving arcs with heavy knockback.', cd: 0.72, dmg: 24, range: 3.3, arc: 2.5, aim: 5.2, kb: 7, anim: 0.3 },
  bow: { name: 'Hunter Bow', desc: 'Long-range arrows that pierce.', cd: 0.5, dmg: 15, aim: 17, kb: 2.5, speed: 30, anim: 0.25 },
  hammer: { name: 'War Hammer', desc: 'Slow ground slams that stun everything nearby.', cd: 1.15, dmg: 40, range: 3.4, aim: 4.8, kb: 10, anim: 0.42 },
  daggers: { name: 'Twin Daggers', desc: 'Lightning-fast stabs with high critical chance.', cd: 0.21, dmg: 8, range: 2.5, arc: 1.5, aim: 3.6, kb: 1.2, crit: 0.25, anim: 0.16 },
  staff: { name: 'Ember Staff', desc: 'Fire bolts that explode on impact.', cd: 0.85, dmg: 20, aoe: 2.3, aim: 15, kb: 4, speed: 17, anim: 0.3 },
  spear: { name: 'Storm Spear', desc: 'Long thrusts that pierce a whole line.', cd: 0.5, dmg: 27, range: 5.4, width: 1.1, aim: 5.6, kb: 5, anim: 0.24 },
};
const WEAPON_KEYS = Object.keys(WEAPONS);
const W_MAX = 8;

const SKILL_MAX = 5;
const SKILLS = {
  multi: { name: 'Multi-Slash', color: '#ffd166', desc: l => `Every attack strikes ${l} extra time${l > 1 ? 's' : ''}.` },
  dragon: { name: 'Dragon Pet', color: '#c86bff', desc: l => `A baby dragon spits ${l >= 5 ? 3 : l >= 3 ? 2 : 1} fireball${l >= 3 ? 's' : ''} every ${(1.8 - 0.2 * l).toFixed(1)}s.` },
  orbs: { name: 'Fire Orbs', color: '#ff7a33', desc: l => `${l + 1} fireballs circle you, burning whatever they touch.` },
  lightning: { name: 'Thunder Call', color: '#7fd3ff', desc: l => `Every ${(3.4 - 0.4 * l).toFixed(1)}s lightning strikes ${l} enem${l > 1 ? 'ies' : 'y'}.` },
  frost: { name: 'Frost Aura', color: '#a8ecff', desc: l => `Enemies within ${(2.4 + 0.45 * l).toFixed(1)}m are slowed ${30 + 5 * l}% and take ${8 * l} damage/s.` },
  swift: { name: 'Swiftness', color: '#7ce0a3', desc: l => `+${8 * l}% move speed and +${10 * l}% attack speed.` },
  might: { name: 'Might', color: '#ff5d5d', desc: l => `+${15 * l}% damage on everything.` },
  vital: { name: 'Vitality', color: '#ff8fb1', desc: l => `+${20 * l} max health.` },
  vamp: { name: 'Bloodthirst', color: '#d6334a', desc: l => `Heal ${l} health on every kill.` },
  magnet: { name: 'Magnet', color: '#9aa7ff', desc: l => `Collect drops from ${(2 + 1.5 * l).toFixed(1)}m away.` },
  shield: { name: 'Guardian Ward', color: '#5ee0e0', desc: l => `A barrier blocks one hit, recharging every ${(12 - 1.5 * l).toFixed(1)}s.` },
};
const SKILL_KEYS = Object.keys(SKILLS);

const ICONS = {
  multi: '<path d="M4 20L14 4M9 21L19 7M3 12L9 3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  dragon: '<path d="M2 15c5 0 8-3 9-9 1 4 3 6 6 6l5-3-1 5-4 3c-4 3-10 3-15-2z" fill="currentColor"/><circle cx="17" cy="11" r="1" fill="#000"/>',
  orbs: '<circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 3"/><circle cx="12" cy="4" r="2.4" fill="currentColor"/><circle cx="19" cy="16" r="2.4" fill="currentColor"/><circle cx="5" cy="16" r="2.4" fill="currentColor"/>',
  lightning: '<path d="M13 2L4 14h6l-2 8 10-13h-6z" fill="currentColor"/>',
  frost: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  swift: '<path d="M4 5l7 7-7 7M12 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  might: '<path d="M12 3l3 6 6 1-4.5 4 1 6.5L12 17l-5.5 3.5 1-6.5L3 10l6-1z" fill="currentColor"/>',
  vital: '<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.6A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" fill="currentColor"/>',
  vamp: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z" fill="currentColor"/>',
  magnet: '<path d="M5 3h4v9a3 3 0 0 0 6 0V3h4v9a7 7 0 0 1-14 0z" fill="currentColor"/>',
  shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="currentColor"/>',
  temper: '<path d="M3 9h13l3-3 2 2-3 3v2H3zM8 13h6v3h3v4H5v-4h3z" fill="currentColor"/>',
  feast: '<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.6A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" fill="currentColor"/><path d="M12 8v7M8.5 11.5h7" stroke="#000" stroke-width="2"/>',
  sword: '<path d="M20 2h2v2L9 17l-2-2zM5 13l6 6-1.5 1.5-1.5-1.5-3 3-2-2 3-3-1.5-1.5z" fill="currentColor"/>',
  bow: '<path d="M5 3c9 2 14 7 16 16" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M5 3l16 16M3 21l12-12M12 8l3 1 1 3" fill="none" stroke="currentColor" stroke-width="1.5"/>',
  hammer: '<path d="M10 3h9v7h-9zM13 10h3v11h-3z" fill="currentColor"/>',
  daggers: '<path d="M4 3l9 9-2 2-9-9zM20 3l-9 9 2 2 9-9z" fill="currentColor"/><path d="M8 15l-4 4M16 15l4 4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  staff: '<path d="M6 21L16 8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="18" cy="6" r="4" fill="currentColor"/>',
  spear: '<path d="M3 21L16 8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M21 3l-2 8-6-6z" fill="currentColor"/>',
};
const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] || ''}</svg>`;

const ENEMIES = {
  slime: { name: 'Slime', hp: 20, spd: 3.0, dmg: 7, r: 0.5, h: 1.1, mass: 0.8 },
  goblin: { name: 'Goblin', hp: 32, spd: 3.7, dmg: 9, r: 0.5, h: 1.7, mass: 1 },
  bat: { name: 'Bat', hp: 14, spd: 5.0, dmg: 6, r: 0.42, h: 1.8, mass: 0.6 },
  archer: { name: 'Skeleton Archer', hp: 28, spd: 2.9, dmg: 8, r: 0.5, h: 1.9, mass: 1 },
  brute: { name: 'Orc Brute', hp: 140, spd: 2.35, dmg: 17, r: 0.95, h: 2.9, mass: 3 },
  ogre: { name: 'The Ogre Chieftain', hp: 1800, spd: 2.7, dmg: 22, r: 1.7, h: 4.6, mass: 18, boss: true },
  golem: { name: 'The Golem King', hp: 5400, spd: 2.15, dmg: 26, r: 2.3, h: 6.2, mass: 40, boss: true },
};
const WAVES = [
  { mix: { slime: 10 }, sub: 'Slimes ooze out of the woods' },
  { mix: { slime: 8, goblin: 8 }, sub: 'Goblins smell your lantern' },
  { mix: { slime: 6, goblin: 10, bat: 6 }, sub: 'Bats darken the sky' },
  { mix: { goblin: 12, bat: 8, archer: 5 }, sub: 'Skeleton archers take aim' },
  { mix: { slime: 10, goblin: 10, archer: 6 }, boss: 'ogre', sub: 'The Ogre Chieftain approaches' },
  { mix: { goblin: 14, bat: 10, archer: 6, brute: 3 }, sub: 'Orc brutes join the raid' },
  { mix: { goblin: 14, bat: 12, archer: 8, brute: 5 }, sub: 'The horde grows bolder' },
  { mix: { slime: 14, goblin: 14, archer: 10, brute: 7 }, sub: 'No end in sight' },
  { mix: { goblin: 18, bat: 14, archer: 10, brute: 10 }, sub: 'The ground trembles' },
  { mix: { goblin: 14, bat: 10, archer: 8, brute: 6 }, boss: 'golem', sub: 'The Golem King awakens' },
];

/* =========================================================
   STATE
   ========================================================= */
const S = { run: 0, phase: 'title', paused: false, wave: 0, time: 0, kills: 0, dmgDealt: 0, god: false, bot: false, sim: false, hitStop: 0, shake: 0, phaseT: 0, queue: [], spawnT: 0, bossSpawned: false, boss: null, waveWeaponDrop: false, boonChoices: [], startWeapon: 'sword', checkpoint: null, best: null, titleT: 0, errors: 0 };
const P = { x: 0, z: 8, vx: 0, vz: 0, face: 0, hp: 100, maxHp: 100, inv: 0, dashT: 0, dashCd: 0, dx: 0, dz: 0, atkT: 0, animT: 9, animDur: 0.3, animDir: 0, animAlt: false, weapon: { type: 'sword', lvl: 1 }, skills: {}, shieldT: 0, shieldReady: false, walkPh: 0, moveAmt: 0, orbA: 0, lightT: 2, frostT: 0, dragonT: 1 };
let enemies = [], pproj = [], eproj = [], pickups = [], fxs = [], timers = [], pending = [], teles = [];
const L = k => P.skills[k] || 0;
const dmgMul = () => 1 + 0.15 * L('might');
const later = (t, fn) => timers.push({ t, fn });

/* =========================================================
   HERO
   ========================================================= */
const hero = (() => {
  const own = c => new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.8 });
  const skin = own(0xf1c7a0), red = own(0xb8322a), cape = own(0x8e1f1a), dark = own(0x3d2c22), boot = own(0x2a1d16), steel = new THREE.MeshStandardMaterial({ color: 0xc9d1d9, flatShading: true, metalness: 0.55, roughness: 0.35 }), gold = own(0xe0b040), hair = own(0x5a3420), black = own(0x15100c);
  const root = new THREE.Group(); scene.add(root);
  const body = new THREE.Group(); root.add(body);
  const legL = pivot(-0.19, 0.85, 0, body), legR = pivot(0.19, 0.85, 0, body);
  [legL, legR].forEach(l => { part(G.box, dark, 0.26, 0.75, 0.3, 0, -0.38, 0, l); part(G.box, boot, 0.3, 0.22, 0.4, 0, -0.76, 0.04, l); });
  part(G.box, red, 0.74, 0.72, 0.46, 0, 1.22, 0, body);
  part(G.box, gold, 0.78, 0.1, 0.5, 0, 0.9, 0, body);
  part(G.box, steel, 0.56, 0.42, 0.06, 0, 1.3, 0.24, body);
  part(G.box, steel, 0.36, 0.2, 0.5, -0.44, 1.55, 0, body); part(G.box, steel, 0.36, 0.2, 0.5, 0.44, 1.55, 0, body);
  const head = pivot(0, 1.58, 0, body);
  part(G.box, skin, 0.56, 0.54, 0.5, 0, 0.28, 0, head);
  part(G.box, hair, 0.62, 0.2, 0.56, 0, 0.56, -0.02, head);
  part(G.box, hair, 0.62, 0.42, 0.14, 0, 0.36, -0.22, head);
  part(G.box, black, 0.08, 0.1, 0.04, -0.13, 0.3, 0.26, head, false); part(G.box, black, 0.08, 0.1, 0.04, 0.13, 0.3, 0.26, head, false);
  const capeP = pivot(0, 1.58, -0.25, body);
  part(G.box, cape, 0.7, 1.15, 0.06, 0, -0.56, -0.02, capeP);
  const armL = pivot(-0.5, 1.5, 0, body), armR = pivot(0.5, 1.5, 0, body);
  [armL, armR].forEach(a => { part(G.box, red, 0.22, 0.62, 0.24, 0, -0.28, 0, a); part(G.box, skin, 0.2, 0.2, 0.2, 0, -0.66, 0, a); });
  const handL = pivot(0, -0.68, 0, armL), handR = pivot(0, -0.68, 0, armR);
  const shadowDisc = new THREE.Mesh(G.disc, basic(0x000000, 0.18)); shadowDisc.scale.setScalar(0.6); shadowDisc.position.y = 0.04; root.add(shadowDisc);
  const mats = [skin, red, cape, dark, boot, steel, gold, hair];
  return { root, body, legL, legR, armL, armR, head, capeP, handL, handR, mats, wpn: [] };
})();

function weaponMesh(type, lvl = 1) {
  const g = new THREE.Group();
  const steel = M(0xd3dbe3, { metalness: 0.6, roughness: 0.3 }), wood = M(0x7a4a2a), gold = M(0xe0b040), leather = M(0x4a2f1f);
  const glowCol = lvl >= 6 ? 0xffc04d : lvl >= 3 ? 0x8fd8ff : null;
  const bladeM = glowCol ? M(0xe6f4ff, { metalness: 0.5, roughness: 0.3, emissive: glowCol, emissiveIntensity: 0.55 }) : steel;
  switch (type) {
    case 'sword':
      part(G.box, leather, 0.09, 0.36, 0.09, 0, -0.02, 0, g); part(G.box, gold, 0.5, 0.09, 0.14, 0, -0.24, 0, g);
      part(G.box, bladeM, 0.2, 1.6, 0.06, 0, -1.08, 0, g); part(G.cone4, bladeM, 0.14, 0.3, 0.05, 0, -2.02, 0, g).rotation.z = Math.PI;
      part(G.sph0, gold, 0.08, 0.08, 0.08, 0, 0.2, 0, g); break;
    case 'bow': {
      const up = part(G.box, wood, 0.07, 0.07, 0.8, 0, -0.06, 0.4, g); up.rotation.x = 0.35;
      const lo = part(G.box, wood, 0.07, 0.07, 0.8, 0, -0.06, -0.4, g); lo.rotation.x = -0.35;
      part(G.box, M(0xf4efe4), 0.015, 0.015, 1.5, 0, 0.12, 0, g, false);
      part(G.box, glowCol ? bladeM : M(0xb08a5a), 0.03, 0.9, 0.03, 0, -0.3, 0, g); break;
    }
    case 'hammer':
      part(G.box, wood, 0.09, 1.25, 0.09, 0, -0.45, 0, g); part(G.box, bladeM, 0.62, 0.38, 0.38, 0, -1.12, 0, g); part(G.box, gold, 0.66, 0.08, 0.42, 0, -0.9, 0, g); break;
    case 'daggers':
      part(G.box, leather, 0.07, 0.18, 0.07, 0, 0, 0, g); part(G.box, gold, 0.22, 0.05, 0.08, 0, -0.1, 0, g); part(G.box, bladeM, 0.08, 0.5, 0.03, 0, -0.38, 0, g); break;
    case 'staff': {
      part(G.box, wood, 0.08, 1.7, 0.08, 0, -0.55, 0, g);
      part(G.sph0, M(0xff8a3d, { emissive: 0xff5a1a, emissiveIntensity: 1.6 }), 0.2, 0.2, 0.2, 0, -1.5, 0, g);
      const gl = glow(0xff7a2a, 1.1, 0.8); gl.position.y = -1.5; g.add(gl); break;
    }
    case 'spear':
      part(G.box, wood, 0.07, 2.3, 0.07, 0, -0.75, 0, g); part(G.oct, bladeM, 0.13, 0.36, 0.06, 0, -2.0, 0, g); part(G.box, M(0x5ab0ff), 0.12, 0.12, 0.12, 0, -1.75, 0, g); break;
  }
  return g;
}
function equipHeroWeapon() {
  hero.wpn.forEach(m => m.parent && m.parent.remove(m));
  hero.wpn = [];
  const { type, lvl } = P.weapon;
  if (type === 'bow') { const b = weaponMesh('bow', lvl); hero.handL.add(b); hero.wpn.push(b); }
  else if (type === 'daggers') { const a = weaponMesh('daggers', lvl), b = weaponMesh('daggers', lvl); hero.handR.add(a); hero.handL.add(b); hero.wpn.push(a, b); }
  else { const w = weaponMesh(type, lvl); hero.handR.add(w); hero.wpn.push(w); }
}

/* skill visuals */
const orbGroup = new THREE.Group(); scene.add(orbGroup);
const orbMeshes = [];
function syncOrbs() {
  const n = L('orbs') ? L('orbs') + 1 : 0;
  while (orbMeshes.length < n) {
    const g = new THREE.Group();
    part(G.sph, M(0xffa04a, { emissive: 0xff5a00, emissiveIntensity: 1.8 }), 0.26, 0.26, 0.26, 0, 0, 0, g, false);
    g.add(glow(0xff6a1a, 1.5, 0.9));
    orbGroup.add(g); orbMeshes.push(g);
  }
  while (orbMeshes.length > n) orbGroup.remove(orbMeshes.pop());
}
const frostRing = new THREE.Mesh(G.ring, basic(0xa8ecff, 0.35, true)); frostRing.visible = false; frostRing.position.y = 0.06; scene.add(frostRing);
const frostDisc = new THREE.Mesh(G.disc, basic(0x8fe0ff, 0.08, true)); frostDisc.visible = false; frostDisc.position.y = 0.05; scene.add(frostDisc);
const shieldBubble = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 1), new THREE.MeshBasicMaterial({ color: 0x6ff0f0, transparent: true, opacity: 0.18, wireframe: true, depthWrite: false })); shieldBubble.visible = false; scene.add(shieldBubble);

const dragon = (() => {
  const g = new THREE.Group(); g.visible = false; scene.add(g);
  const pur = M(0x8a4fd8), belly = M(0xf2c14e), horn = M(0xf4efe4), wingM = M(0xb07cff);
  const body = new THREE.Group(); g.add(body);
  part(G.box, pur, 0.42, 0.38, 0.62, 0, 0, 0, body); part(G.box, belly, 0.3, 0.1, 0.5, 0, -0.2, 0.02, body);
  part(G.box, pur, 0.36, 0.32, 0.36, 0, 0.2, 0.42, body); part(G.box, pur, 0.24, 0.18, 0.22, 0, 0.14, 0.66, body);
  part(G.cone4, horn, 0.05, 0.18, 0.05, -0.1, 0.44, 0.38, body); part(G.cone4, horn, 0.05, 0.18, 0.05, 0.1, 0.44, 0.38, body);
  part(G.box, M(0xffe066, { emissive: 0xffaa00, emissiveIntensity: 1 }), 0.06, 0.06, 0.03, -0.1, 0.26, 0.6, body, false); part(G.box, M(0xffe066, { emissive: 0xffaa00, emissiveIntensity: 1 }), 0.06, 0.06, 0.03, 0.1, 0.26, 0.6, body, false);
  const tail = part(G.cone4, pur, 0.14, 0.6, 0.14, 0, 0, -0.55, body); tail.rotation.x = -Math.PI / 2;
  const wl = pivot(-0.2, 0.15, 0, body), wr = pivot(0.2, 0.15, 0, body);
  part(G.box, wingM, 0.7, 0.04, 0.42, -0.35, 0, 0, wl); part(G.box, wingM, 0.7, 0.04, 0.42, 0.35, 0, 0, wr);
  return { g, body, wl, wr, x: 0, y: 2.4, z: 0, face: 0 };
})();

/* =========================================================
   FX: particles, slashes, rings, numbers, labels
   ========================================================= */
const PN = 900;
const pMesh = new THREE.InstancedMesh(G.box, new THREE.MeshBasicMaterial({ toneMapped: false }), PN);
pMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
pMesh.frustumCulled = false;
scene.add(pMesh);
const pa = { x: new Float32Array(PN), y: new Float32Array(PN), z: new Float32Array(PN), vx: new Float32Array(PN), vy: new Float32Array(PN), vz: new Float32Array(PN), life: new Float32Array(PN), max: new Float32Array(PN), s: new Float32Array(PN), g: new Float32Array(PN) };
let pNext = 0;
{ const c = new THREE.Color(1, 1, 1), m = new THREE.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < PN; i++) { pMesh.setMatrixAt(i, m); pMesh.setColorAt(i, c); } }
const _c = new THREE.Color();
function burst(x, y, z, color, n = 10, spd = 5, size = 0.18, life = 0.6, up = 4, grav = 14) {
  if (S.sim) return;
  for (let k = 0; k < n; k++) {
    const i = pNext; pNext = (pNext + 1) % PN;
    const a = Math.random() * TAU, s = spd * (0.4 + Math.random() * 0.6);
    pa.x[i] = x; pa.y[i] = y; pa.z[i] = z; pa.vx[i] = Math.sin(a) * s; pa.vz[i] = Math.cos(a) * s; pa.vy[i] = up * (0.5 + Math.random());
    pa.life[i] = pa.max[i] = life * (0.6 + Math.random() * 0.6); pa.s[i] = size * (0.6 + Math.random() * 0.8); pa.g[i] = grav;
    pMesh.setColorAt(i, _c.set(Array.isArray(color) ? pick(color) : color));
  }
  pMesh.instanceColor.needsUpdate = true;
}
const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _e = new THREE.Euler();
function updateParticles(dt) {
  for (let i = 0; i < PN; i++) {
    if (pa.life[i] <= 0) continue;
    pa.life[i] -= dt;
    if (pa.life[i] <= 0) { pMesh.setMatrixAt(i, _m4.makeScale(0, 0, 0)); continue; }
    pa.vy[i] -= pa.g[i] * dt; pa.x[i] += pa.vx[i] * dt; pa.y[i] += pa.vy[i] * dt; pa.z[i] += pa.vz[i] * dt;
    if (pa.y[i] < 0.05) { pa.y[i] = 0.05; pa.vy[i] *= -0.35; pa.vx[i] *= 0.6; pa.vz[i] *= 0.6; }
    const k = pa.s[i] * Math.min(1, pa.life[i] / pa.max[i] * 2);
    _e.set(pa.life[i] * 7, pa.life[i] * 5, 0); _q.setFromEuler(_e);
    _m4.compose(_v.set(pa.x[i], pa.y[i], pa.z[i]), _q, _s.set(k, k, k));
    pMesh.setMatrixAt(i, _m4);
  }
  pMesh.instanceMatrix.needsUpdate = true;
}

const slashGeo = new Map();
function getSlashGeo(radius, arc, thick) {
  const k = `${radius.toFixed(2)}|${arc.toFixed(2)}|${thick.toFixed(2)}`;
  let g = slashGeo.get(k);
  if (!g) { g = new THREE.RingGeometry(Math.max(0.05, radius - thick), radius, 28, 1, -Math.PI / 2 - arc / 2, arc); g.rotateX(-Math.PI / 2); slashGeo.set(k, g); }
  return g;
}
function addFx(obj, dur, upd) { if (S.sim) { return; } scene.add(obj); fxs.push({ obj, t: 0, dur, upd }); }
function slashFX(x, z, ang, radius, arc, color = 0xffffff, thick = 1.1, y = 1.0, sweep = 0.9) {
  if (S.sim) return;
  const g = new THREE.Group(); g.position.set(x, y, z);
  const m = new THREE.Mesh(getSlashGeo(radius, arc, thick), basic(color, 0.9, true));
  const m2 = new THREE.Mesh(getSlashGeo(radius * 0.97, arc * 0.9, thick * 0.35), basic(0xffffff, 1, true));
  g.add(m, m2);
  addFx(g, 0.2, (o, p) => { o.rotation.y = ang + sweep * (0.5 - easeOut(p)); o.scale.setScalar(0.85 + 0.25 * p); m.material.opacity = 0.9 * (1 - p); m2.material.opacity = 1 - p; });
}
function ringFX(x, z, r, color, dur = 0.4, y = 0.08, from = 0.2) {
  const m = new THREE.Mesh(G.ring, basic(color, 0.9, true)); m.position.set(x, y, z);
  addFx(m, dur, (o, p) => { o.scale.setScalar(r * (from + (1 - from) * easeOut(p))); o.material.opacity = 0.9 * (1 - p); });
}
function beamFX(x, z, color, h = 16, w = 0.35, dur = 0.25) {
  const m = new THREE.Mesh(G.box, basic(color, 1, true)); m.position.set(x, h / 2, z); m.scale.set(w, h, w);
  const gl = glow(color, 4, 1); gl.position.set(x, 0.6, z);
  const grp = new THREE.Group(); grp.add(m, gl);
  addFx(grp, dur, (o, p) => { m.material.opacity = 1 - p; gl.material.opacity = 1 - p; m.scale.x = m.scale.z = w * (1 - p * 0.7); });
}
function thrustFX(x, z, ang, len, color) {
  const g = new THREE.Group(); g.position.set(x, 1.0, z); g.rotation.y = ang;
  const m = new THREE.Mesh(G.plane, basic(color, 0.85, true)); m.scale.set(0.5, 1, len); m.position.z = len / 2; g.add(m);
  addFx(g, 0.16, (o, p) => { m.material.opacity = 0.85 * (1 - p); m.scale.x = 0.5 * (1 - p) + 0.05; });
}
function glowFX(x, y, z, color, size, dur) {
  const s = glow(color, size, 1); s.position.set(x, y, z);
  addFx(s, dur, (o, p) => { o.material.opacity = 1 - p; o.scale.setScalar(size * (1 + p * 0.5)); });
}
function spikeFX(x, z, r) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; const c = part(G.cone4, M(0x8b8fa0), 0.35, 1.6, 0.35, Math.sin(a) * r * 0.55, 0, Math.cos(a) * r * 0.55, g); c.userData.h = rand(1, 1.8); }
  part(G.cone4, M(0x9aa0b4), 0.5, 2.2, 0.5, 0, 0, 0, g).userData.h = 2.2;
  addFx(g, 0.7, (o, p) => { const k = p < 0.2 ? p / 0.2 : p > 0.75 ? 1 - (p - 0.75) / 0.25 : 1; o.children.forEach(c => { c.position.y = c.userData.h * 0.5 * k - 0.2; c.scale.y = c.userData.h * k + 0.01; }); });
}

const labelsEl = $('labels');
const nums = [];
for (let i = 0; i < 60; i++) { const d = document.createElement('div'); d.className = 'num'; d.style.display = 'none'; labelsEl.appendChild(d); nums.push({ el: d, life: 0, x: 0, y: 0, z: 0 }); }
let numNext = 0;
function dmgNumber(x, y, z, v, crit, color) {
  if (S.sim) return;
  const n = nums[numNext]; numNext = (numNext + 1) % nums.length;
  n.el.textContent = v; n.el.className = 'num' + (crit ? ' crit' : '') + (color ? ' ' + color : '');
  n.el.style.display = 'block'; n.life = 0.75; n.x = x + rand(-0.3, 0.3); n.y = y; n.z = z + rand(-0.3, 0.3);
}
const _p = new THREE.Vector3();
function toScreen(x, y, z) { _p.set(x, y, z).project(camera); return [(_p.x + 1) / 2 * window.innerWidth, (1 - _p.y) / 2 * window.innerHeight, _p.z < 1]; }
function updateLabels(dt) {
  for (const n of nums) {
    if (n.life <= 0) continue;
    n.life -= dt; n.y += dt * 1.6;
    if (n.life <= 0) { n.el.style.display = 'none'; continue; }
    const [sx, sy, vis] = toScreen(n.x, n.y, n.z);
    n.el.style.transform = `translate(${sx | 0}px,${sy | 0}px) translate(-50%,-50%) scale(${0.8 + Math.min(1, (0.75 - n.life) * 8) * 0.3})`;
    n.el.style.opacity = vis ? Math.min(1, n.life * 3) : 0;
  }
  for (const pk of pickups) {
    if (!pk.label) continue;
    const [sx, sy, vis] = toScreen(pk.x, 2.3, pk.z);
    pk.label.style.transform = `translate(${sx | 0}px,${sy | 0}px) translate(-50%,-100%)`;
    pk.label.style.opacity = vis ? 1 : 0;
  }
}

/* telegraphs */
function telegraph(x, z, r, dur, onDone, color = 0xff3b30) {
  const g = new THREE.Group(); g.position.set(x, 0.07, z);
  const fill = new THREE.Mesh(G.disc, basic(color, 0.12)); fill.scale.setScalar(r);
  const edge = new THREE.Mesh(G.ring, basic(color, 0.8)); edge.scale.setScalar(r);
  const grow = new THREE.Mesh(G.disc, basic(color, 0.28)); grow.scale.setScalar(0.01); grow.position.y = 0.01;
  g.add(fill, edge, grow);
  scene.add(g);
  teles.push({ g, t: 0, dur, onDone, upd: p => { grow.scale.setScalar(Math.max(0.01, r * p)); edge.material.opacity = 0.5 + 0.4 * Math.sin(p * 30); } });
}
function teleLine(x, z, ang, len, w, dur, color = 0xff3b30) {
  const g = new THREE.Group(); g.position.set(x, 0.07, z); g.rotation.y = ang;
  const m = new THREE.Mesh(G.plane, basic(color, 0.22)); m.scale.set(w, 1, len); m.position.z = len / 2; g.add(m);
  scene.add(g);
  teles.push({ g, t: 0, dur, onDone: null, upd: p => { m.material.opacity = 0.15 + 0.25 * p; } });
}

/* =========================================================
   ENEMIES
   ========================================================= */
function EM(e, color, emissive = 0x000000, ei = 0) {
  const m = new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.8, emissive, emissiveIntensity: ei });
  m.userData.e = emissive; m.userData.ei = ei;
  e.mats.push(m);
  return m;
}
function humanoid(e, o) {
  const g = e.g, k = o.k;
  const body = new THREE.Group(); g.add(body);
  const mSkin = EM(e, o.skin), mCloth = EM(e, o.cloth), mDark = EM(e, o.dark ?? 0x3a2a1e);
  const legH = 0.8 * k, bw = 0.72 * k, bh = 0.75 * k * (o.tall || 1);
  const legL = pivot(-bw * 0.27, legH, 0, body), legR = pivot(bw * 0.27, legH, 0, body);
  [legL, legR].forEach(l => part(G.box, o.legSkin ? mSkin : mDark, bw * 0.32, legH, bw * 0.36, 0, -legH / 2, 0, l));
  part(G.box, mCloth, bw, bh, bw * 0.64, 0, legH + bh / 2, 0, body);
  const head = pivot(0, legH + bh, 0, body);
  const hs = o.hs * k;
  part(G.box, mSkin, hs, hs, hs * 0.9, 0, hs / 2, 0, head);
  const eyeM = o.eye ? EM(e, o.eye, o.eye, 1.4) : EM(e, 0x111111);
  part(G.box, eyeM, hs * 0.16, hs * 0.14, 0.04, -hs * 0.22, hs * 0.55, hs * 0.46, head, false);
  part(G.box, eyeM, hs * 0.16, hs * 0.14, 0.04, hs * 0.22, hs * 0.55, hs * 0.46, head, false);
  const ax = bw / 2 + 0.13 * k;
  const armL = pivot(-ax, legH + bh * 0.92, 0, body), armR = pivot(ax, legH + bh * 0.92, 0, body);
  [armL, armR].forEach(a => part(G.box, mSkin, 0.22 * k, bh * 0.95, 0.24 * k, 0, -bh * 0.45, 0, a));
  const handR = pivot(0, -bh * 0.95, 0, armR), handL = pivot(0, -bh * 0.95, 0, armL);
  e.parts = { body, legL, legR, armL, armR, head, handR, handL, mSkin, mCloth, mDark, k, hs };
  return e.parts;
}
const BUILD = {
  slime(e) {
    const col = pick([0x6cc24a, 0x58b8d8, 0x9be05a]);
    const body = part(G.sph, EM(e, col), 0.6, 0.5, 0.6, 0, 0.46, 0, e.g);
    const eye = EM(e, 0x111111);
    const head = new THREE.Group(); e.g.add(head);
    part(G.box, eye, 0.1, 0.14, 0.05, -0.17, 0.6, 0.5, head, false); part(G.box, eye, 0.1, 0.14, 0.05, 0.17, 0.6, 0.5, head, false);
    e.parts = { body, head };
  },
  goblin(e) {
    const p = humanoid(e, { k: 0.8, skin: 0x7bb04a, cloth: 0x8a5a3a, dark: 0x4a3222, hs: 0.62 });
    part(G.cone4, p.mSkin, 0.12, 0.38, 0.08, -0.32, 0.36, 0, p.head).rotation.z = 1.3;
    part(G.cone4, p.mSkin, 0.12, 0.38, 0.08, 0.32, 0.36, 0, p.head).rotation.z = -1.3;
    const club = part(G.box, EM(e, 0x6b4127), 0.14, 0.7, 0.14, 0, -0.3, 0.1, p.handR); club.rotation.x = 0.4;
  },
  bat(e) {
    const m = EM(e, 0x4a3560), w = EM(e, 0x6a4c86);
    const body = new THREE.Group(); body.position.y = 1.3; e.g.add(body);
    part(G.sph0, m, 0.32, 0.3, 0.36, 0, 0, 0, body);
    const red = EM(e, 0xff4040, 0xff2020, 1.5);
    part(G.box, red, 0.07, 0.07, 0.04, -0.1, 0.08, 0.3, body, false); part(G.box, red, 0.07, 0.07, 0.04, 0.1, 0.08, 0.3, body, false);
    part(G.cone4, m, 0.07, 0.2, 0.07, -0.13, 0.3, 0, body); part(G.cone4, m, 0.07, 0.2, 0.07, 0.13, 0.3, 0, body);
    const wl = pivot(-0.25, 0, 0, body), wr = pivot(0.25, 0, 0, body);
    part(G.box, w, 0.7, 0.04, 0.4, -0.35, 0, 0, wl); part(G.box, w, 0.7, 0.04, 0.4, 0.35, 0, 0, wr);
    e.parts = { body, wl, wr };
  },
  archer(e) {
    const p = humanoid(e, { k: 0.85, skin: 0xe8e2d0, cloth: 0x6b6a70, dark: 0xcfc8b5, hs: 0.58, legSkin: true, eye: 0x63d4ff });
    const bow = new THREE.Group(); p.handL.add(bow);
    const up = part(G.box, EM(e, 0x5a3a24), 0.06, 0.06, 0.6, 0, -0.05, 0.3, bow); up.rotation.x = 0.35;
    const lo = part(G.box, EM(e, 0x5a3a24), 0.06, 0.06, 0.6, 0, -0.05, -0.3, bow); lo.rotation.x = -0.35;
  },
  brute(e) {
    const p = humanoid(e, { k: 1.35, skin: 0x6f8f5a, cloth: 0x5a4636, dark: 0x3a2a1e, hs: 0.55, tall: 1.1 });
    const tusk = EM(e, 0xf4efe4);
    part(G.cone4, tusk, 0.05, 0.16, 0.05, -0.12, 0.12, 0.36, p.head).rotation.x = -0.3; part(G.cone4, tusk, 0.05, 0.16, 0.05, 0.12, 0.12, 0.36, p.head).rotation.x = -0.3;
    const pad = EM(e, 0x8a8f99);
    part(G.box, pad, 0.42, 0.22, 0.5, 0, 0.05, 0, p.armL); part(G.box, pad, 0.42, 0.22, 0.5, 0, 0.05, 0, p.armR);
    part(G.box, EM(e, 0x6b4127), 0.15, 1.1, 0.15, 0, -0.45, 0.1, p.handR).rotation.x = 0.3;
    part(G.box, pad, 0.6, 0.35, 0.12, 0, -1.0, 0.25, p.handR).rotation.x = 0.3;
  },
  ogre(e) {
    const p = humanoid(e, { k: 2.3, skin: 0xb0714c, cloth: 0x6a3b2a, dark: 0x3a2418, hs: 0.5, tall: 1.05 });
    const gold = EM(e, 0xf2c14e, 0x6a4a00, 0.4);
    for (let i = 0; i < 5; i++) part(G.cone4, gold, 0.08, 0.3, 0.08, -0.25 + i * 0.125, p.hs + 0.12, 0, p.head);
    part(G.box, gold, p.hs * 1.02, 0.1, p.hs * 0.95, 0, p.hs, 0, p.head);
    const tusk = EM(e, 0xf4efe4);
    part(G.cone4, tusk, 0.08, 0.28, 0.08, -0.22, 0.2, 0.56, p.head).rotation.x = -0.4; part(G.cone4, tusk, 0.08, 0.28, 0.08, 0.22, 0.2, 0.56, p.head).rotation.x = -0.4;
    const wood = EM(e, 0x5a3a24);
    part(G.box, wood, 0.26, 2.0, 0.26, 0, -0.85, 0.15, p.handR);
    const head = part(G.sph0, wood, 0.55, 0.7, 0.55, 0, -1.9, 0.15, p.handR);
    const spike = EM(e, 0xc9c1b2);
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; const s = part(G.cone4, spike, 0.08, 0.3, 0.08, Math.sin(a) * 0.5, -1.9, 0.15 + Math.cos(a) * 0.5, p.handR); s.rotation.set(Math.cos(a) * 1.57, 0, -Math.sin(a) * 1.57); }
    void head;
  },
  golem(e) {
    const p = humanoid(e, { k: 3.0, skin: 0x8a8fa0, cloth: 0x767b8c, dark: 0x5c6070, hs: 0.5, eye: 0x6ff0ff });
    const core = part(G.oct, EM(e, 0x7ff6ff, 0x30d0ff, 2.2), 0.4, 0.5, 0.2, 0, p.k * 0.8 + 0.75 * p.k * 0.55, 0.75 * p.k * 0.33, p.body, false);
    const gl = glow(0x5fe8ff, 3.5, 0.8); gl.position.copy(core.position); gl.position.z += 0.3; p.body.add(gl);
    const moss = EM(e, 0x5f9a3c);
    part(G.box, moss, 1.0, 0.25, 1.0, 0, 0.12, 0, p.armL); part(G.box, moss, 1.0, 0.25, 1.0, 0, 0.12, 0, p.armR);
    part(G.box, moss, p.hs * 3.1, 0.2, p.hs * 2.8, 0, p.hs * 3, 0, p.head);
    const rock = EM(e, 0x6c7080);
    part(G.dode, rock, 0.55, 0.55, 0.55, 0, -0.1, 0, p.handL); part(G.dode, rock, 0.55, 0.55, 0.55, 0, -0.1, 0, p.handR);
    e.parts.core = core;
  },
};

function spawnEnemy(type, x, z, opts = {}) {
  const def = ENEMIES[type];
  const w = Math.max(1, S.wave);
  const e = { type, def, g: new THREE.Group(), mats: [], parts: {}, x, z, kx: 0, kz: 0, ph: Math.random() * 10, seed: Math.random() * 100, flash: 0, slow: 0, stun: 0, orbCd: 0, frostCd: 0, atkCd: rand(1, 2.5), dying: 0, boss: !!def.boss, elite: !!opts.elite, mass: def.mass, face: angTo(P.x - x, P.z - z), state: 'chase', st: 0, cd: 2.5, enraged: false, spawnT: 0.35 };
  let scale = def.boss ? 1 : 1 + 0.045 * (w - 1);
  let hp = def.hp * (def.boss ? 1 : 1 + 0.27 * (w - 1));
  let dmg = def.dmg * (1 + 0.1 * (w - 1));
  if (e.elite) { scale *= 1.5; hp *= 4.2; dmg *= 1.4; e.mass *= 2.5; }
  e.scale = scale; e.hp = e.maxHp = Math.round(hp); e.dmg = Math.round(dmg); e.r = def.r * scale; e.h = def.h * scale;
  e.spd = def.spd * (e.elite ? 0.92 : 1) * rand(0.92, 1.08);
  BUILD[type](e);
  if (e.elite) {
    e.mats.forEach(m => { m.emissive.setHex(0x6a4800); m.emissiveIntensity = 0.55; m.userData.e = 0x6a4800; m.userData.ei = 0.55; });
    const gl = glow(0xffc23d, 2.4, 0.55); gl.position.y = def.h * 0.5; e.g.add(gl);
    const ring = new THREE.Mesh(G.ring, basic(0xffc23d, 0.6, true)); ring.position.y = 0.05; ring.scale.setScalar(def.r * 1.5); e.g.add(ring); e.eliteRing = ring;
  }
  const sh = new THREE.Mesh(G.disc, basic(0x000000, 0.18)); sh.scale.setScalar(def.r * 1.1); sh.position.y = 0.04; e.g.add(sh);
  e.g.scale.setScalar(scale * 0.01);
  e.g.position.set(x, 0, z);
  e.g.rotation.y = e.face;
  scene.add(e.g);
  if (e.boss) { S.boss = e; e.cd = 2.2; }
  enemies.push(e);
  return e;
}

function freeEnemy(e) {
  scene.remove(e.g);
  e.mats.forEach(m => m.dispose());
  e.g.traverse(o => { if (o.isSprite || (o.material && o.material.isMeshBasicMaterial)) o.material.dispose(); });
}

/* spawn placement */
function findSpawn(minD = 11, maxD = 18) {
  for (let i = 0; i < 25; i++) {
    const a = Math.random() * TAU, d = rand(minD, maxD);
    let x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d;
    const r = Math.hypot(x, z);
    if (r > ARENA - 1.5) { x *= (ARENA - 1.5) / r; z *= (ARENA - 1.5) / r; }
    if (Math.hypot(x - P.x, z - P.z) < Math.min(8, minD - 0.5)) continue;
    if (obstacles.some(o => Math.hypot(x - o.x, z - o.z) < o.r + 1.2)) continue;
    return [x, z];
  }
  // fallback: point on the far side of the arena
  const a = angTo(-P.x, -P.z) + rand(-0.6, 0.6);
  return [Math.sin(a) * (ARENA - 3), Math.cos(a) * (ARENA - 3)];
}
function queueSpawn(type, x, z, opts = {}) {
  const r = (ENEMIES[type].r) * (opts.elite ? 1.5 : 1) * 1.4;
  const ring = new THREE.Mesh(G.ring, basic(opts.elite ? 0xffc23d : 0xb05cff, 0.9, true)); ring.position.set(x, 0.07, z); ring.scale.setScalar(r);
  const disc = new THREE.Mesh(G.disc, basic(0x7a2cff, 0.25, true)); disc.position.set(x, 0.06, z); disc.scale.setScalar(r);
  scene.add(ring, disc);
  pending.push({ type, x, z, opts, t: ENEMIES[type].boss ? 1.4 : 0.75, ring, disc, r });
}

/* =========================================================
   COMBAT — player attacks
   ========================================================= */
function wStats() {
  const w = P.weapon, W = WEAPONS[w.type];
  return { W, dmg: W.dmg * (1 + 0.22 * (w.lvl - 1)) * dmgMul(), cd: W.cd * (1 - 0.04 * (w.lvl - 1)) / (1 + 0.1 * L('swift')), lvl: w.lvl };
}
function living() { return enemies.filter(e => !e.dying); }
function nearest(x, z, maxR, exclude) {
  let best = null, bd = maxR * maxR;
  for (const e of enemies) {
    if (e.dying || (exclude && exclude.has(e))) continue;
    const d = (e.x - x) ** 2 + (e.z - z) ** 2 - e.r * e.r;
    if (d < bd) { bd = d; best = e; }
  }
  return best;
}
function dmgEnemy(e, base, kb, dx, dz, opts = {}) {
  if (e.dying || e.hp <= 0) return;
  const crit = Math.random() < (opts.crit ?? 0.08);
  const d = Math.max(1, Math.round(base * (crit ? 2 : 1) * rand(0.9, 1.1)));
  e.hp -= d; S.dmgDealt += d; e.flash = 0.1;
  const len = Math.hypot(dx, dz) || 1;
  e.kx += dx / len * kb / e.mass; e.kz += dz / len * kb / e.mass;
  if (opts.stun) e.stun = Math.max(e.stun, opts.stun * (e.boss ? 0.12 : 1));
  dmgNumber(e.x, e.h + 0.2, e.z, d, crit, opts.col);
  if (crit) sfx.crit(); else sfx.hit();
  if (!S.sim) burst(e.x, e.h * 0.5, e.z, opts.pcol || [0xffffff, 0xffe9a8], 4, 4, 0.12, 0.35, 3);
  if (e.hp <= 0) killEnemy(e);
}
function hitCone(x, z, ang, range, arc, dmg, kb, opts) {
  let n = 0;
  for (const e of enemies) {
    if (e.dying) continue;
    const dx = e.x - x, dz = e.z - z, d = Math.hypot(dx, dz);
    if (d > range + e.r) continue;
    if (d > 0.6 + e.r && adiff(angTo(dx, dz), ang) > arc / 2 + Math.atan2(e.r, d)) continue;
    dmgEnemy(e, dmg, kb, dx || Math.sin(ang), dz || Math.cos(ang), opts); n++;
  }
  return n;
}
function hitCircle(x, z, r, dmg, kb, opts) {
  for (const e of enemies) {
    if (e.dying) continue;
    const dx = e.x - x, dz = e.z - z;
    if (Math.hypot(dx, dz) <= r + e.r) dmgEnemy(e, dmg, kb, dx || 0.01, dz, opts);
  }
}

function doAttack(target) {
  const { W, dmg, lvl } = wStats();
  const ang = angTo(target.x - P.x, target.z - P.z);
  P.animT = 0; P.animDur = W.anim; P.animDir = ang; P.face = ang; P.animAlt = !P.animAlt;
  const extra = L('multi');
  const col = lvl >= 6 ? 0xffd166 : lvl >= 3 ? 0x9fe0ff : 0xffffff;
  switch (P.weapon.type) {
    case 'sword': {
      const offs = [0, Math.PI, 0.8, -0.8, Math.PI / 2, -Math.PI / 2];
      const range = W.range * (1 + 0.04 * (lvl - 1));
      for (let i = 0; i <= extra; i++) {
        const a = ang + offs[i % offs.length];
        later(i * 0.1, () => {
          hitCone(P.x, P.z, a, range, W.arc, dmg * (i ? 0.8 : 1), W.kb, {});
          slashFX(P.x, P.z, a, range, W.arc, i ? 0xffd166 : col, 1.2, 1.0, (i % 2 ? -1 : 1) * 1.0);
          if (i) sfx.swing();
        });
      }
      sfx.swing(); break;
    }
    case 'bow': {
      const n = 1 + extra;
      for (let i = 0; i < n; i++) fireArrow(ang + (i - (n - 1) / 2) * 0.13, dmg, 1 + Math.floor(lvl / 3), col);
      sfx.bow(); break;
    }
    case 'hammer': {
      later(0.17, () => {
        for (let i = 0; i <= extra; i++) later(i * 0.17, () => {
          const d = 1.5 + i * 1.6, cx = P.x + Math.sin(ang) * d, cz = P.z + Math.cos(ang) * d, r = W.range * (1 + 0.05 * (lvl - 1)) * (1 + i * 0.12);
          hitCircle(cx, cz, r, dmg * (i ? 0.75 : 1), W.kb, { stun: 0.7 });
          ringFX(cx, cz, r, i ? 0xffd166 : 0xfff2c8, 0.45); ringFX(cx, cz, r * 0.7, 0xffffff, 0.3);
          burst(cx, 0.2, cz, [0xc9b48a, 0xa58a5c, 0xffffff], 18, 7, 0.22, 0.6, 5);
          S.shake = Math.max(S.shake, 0.28); sfx.boom();
        });
      });
      sfx.swing(); break;
    }
    case 'daggers': {
      const used = new Set([target]);
      const stab = (a) => { hitCone(P.x, P.z, a, W.range, W.arc, dmg, W.kb, { crit: W.crit }); slashFX(P.x, P.z, a, W.range, W.arc, col, 0.5, 1.0, P.animAlt ? 0.6 : -0.6); };
      stab(ang);
      for (let i = 1; i <= extra; i++) {
        const t = nearest(P.x, P.z, W.aim + 1, used); if (t) used.add(t);
        const a = t ? angTo(t.x - P.x, t.z - P.z) : ang + rand(-1, 1);
        later(i * 0.06, () => stab(a));
      }
      sfx.swing(); break;
    }
    case 'staff': {
      const used = new Set();
      for (let i = 0; i <= extra; i++) {
        const t = i === 0 ? target : nearest(P.x, P.z, W.aim, used);
        if (t) used.add(t);
        const a = t ? angTo(t.x - P.x, t.z - P.z) : ang + (i % 2 ? 1 : -1) * 0.3 * Math.ceil(i / 2);
        later(i * 0.08, () => fireBolt(a, dmg, W.aoe * (1 + 0.05 * (lvl - 1))));
      }
      sfx.bow(); break;
    }
    case 'spear': {
      const len = W.range * (1 + 0.04 * (lvl - 1));
      for (let i = 0; i <= extra; i++) {
        const a = ang + (i ? (i % 2 ? 1 : -1) * 0.32 * Math.ceil(i / 2) : 0);
        later(i * 0.08, () => {
          const dx = Math.sin(a), dz = Math.cos(a);
          for (const e of enemies) {
            if (e.dying) continue;
            const rx = e.x - P.x, rz = e.z - P.z, t = rx * dx + rz * dz, perp = Math.abs(rx * dz - rz * dx);
            if (t > -0.3 && t < len + e.r && perp < W.width / 2 + e.r) dmgEnemy(e, dmg * (i ? 0.8 : 1), W.kb, dx, dz, {});
          }
          thrustFX(P.x, P.z, a, len, i ? 0xffd166 : 0x9fd8ff);
          burst(P.x + dx * len, 1, P.z + dz * len, 0x9fd8ff, 5, 3, 0.1, 0.3, 1, 2);
        });
      }
      sfx.swing(); break;
    }
  }
}

function makeProj(kind, x, y, z, ang, speed, o) {
  const pr = { kind, x, y, z, vx: Math.sin(ang) * speed, vz: Math.cos(ang) * speed, life: o.life ?? 1, r: o.r ?? 0.35, dmg: o.dmg, pierce: o.pierce ?? 0, aoe: o.aoe || 0, hit: new Set(), mesh: null, kb: o.kb ?? 3, col: o.col };
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ang;
  if (kind === 'arrow' || kind === 'earrow') {
    part(G.box, M(kind === 'earrow' ? 0x3a2a2a : 0x8a5a3a), 0.05, 0.05, 0.9, 0, 0, 0, g, false);
    part(G.cone4, M(kind === 'earrow' ? 0x9a2a2a : 0xd3dbe3), 0.08, 0.22, 0.08, 0, 0, 0.5, g, false).rotation.x = Math.PI / 2;
    part(G.box, M(0xf4efe4), 0.14, 0.02, 0.2, 0, 0, -0.4, g, false);
    if (kind === 'arrow' && o.col !== 0xffffff) { const gl = glow(o.col, 0.9, 0.7); g.add(gl); }
    if (kind === 'earrow') g.add(glow(0xff3b30, 0.9, 0.6));
  } else if (kind === 'fire' || kind === 'bolt') {
    part(G.sph, M(0xffb04a, { emissive: 0xff5a00, emissiveIntensity: 2 }), kind === 'bolt' ? 0.26 : 0.2, kind === 'bolt' ? 0.26 : 0.2, kind === 'bolt' ? 0.26 : 0.2, 0, 0, 0, g, false);
    g.add(glow(0xff6a1a, kind === 'bolt' ? 1.8 : 1.4, 0.95));
  } else if (kind === 'rock') {
    part(G.dode, M(0x7a7f90), 0.42, 0.42, 0.42, 0, 0, 0, g);
    g.add(glow(0xff3b30, 1.2, 0.35));
  }
  pr.mesh = g;
  scene.add(g);
  return pr;
}
function fireArrow(a, dmg, pierce, col) {
  const W = WEAPONS.bow;
  pproj.push(makeProj('arrow', P.x + Math.sin(a) * 0.6, 1.25, P.z + Math.cos(a) * 0.6, a, W.speed, { dmg, pierce, life: 0.75, r: 0.35, kb: W.kb, col }));
}
function fireBolt(a, dmg, aoe) {
  pproj.push(makeProj('bolt', P.x + Math.sin(a) * 0.8, 1.3, P.z + Math.cos(a) * 0.8, a, WEAPONS.staff.speed, { dmg, aoe, life: 1.0, r: 0.4, kb: WEAPONS.staff.kb }));
}
function explode(x, z, r, dmg, kb) {
  hitCircle(x, z, r, dmg, kb, { pcol: [0xff8a3d, 0xffd166] });
  ringFX(x, z, r, 0xff8a3d, 0.35); glowFX(x, 0.8, z, 0xff7a2a, r * 2.4, 0.3);
  burst(x, 0.6, z, [0xff5a1a, 0xffb04a, 0xffe066, 0x555555], 14, 6, 0.2, 0.5, 4);
  sfx.boom();
}
function removeProj(list, i) { const p = list[i]; if (p.mesh) { scene.remove(p.mesh); p.mesh.traverse(o => { if (o.isSprite) o.material.dispose(); }); } list.splice(i, 1); }

function updatePlayerProj(dt) {
  for (let i = pproj.length - 1; i >= 0; i--) {
    const p = pproj[i];
    p.x += p.vx * dt; p.z += p.vz * dt; p.life -= dt;
    if (p.mesh) { p.mesh.position.set(p.x, p.y, p.z); if (p.kind !== 'arrow') p.mesh.rotation.x += dt * 10; }
    if (!S.sim && (p.kind === 'bolt' || p.kind === 'fire') && Math.random() < 0.5) burst(p.x, p.y, p.z, [0xff7a2a, 0xffd166], 1, 0.6, 0.1, 0.25, 0.5, -2);
    let dead = p.life <= 0 || Math.hypot(p.x, p.z) > ARENA + 4;
    if (!dead && obstacles.some(o => o.r > 1.2 && Math.hypot(p.x - o.x, p.z - o.z) < o.r - 0.3)) dead = true;
    if (!dead) {
      for (const e of enemies) {
        if (e.dying || p.hit.has(e)) continue;
        if (Math.hypot(e.x - p.x, e.z - p.z) < e.r + p.r) {
          if (p.aoe) { dead = true; break; }
          p.hit.add(e);
          dmgEnemy(e, p.dmg, p.kb, p.vx, p.vz, {});
          if (p.hit.size > p.pierce) { dead = true; break; }
        }
      }
    }
    if (dead) {
      if (p.aoe) explode(p.x, p.z, p.aoe, p.dmg, p.kb);
      removeProj(pproj, i);
    }
  }
}
function updateEnemyProj(dt) {
  for (let i = eproj.length - 1; i >= 0; i--) {
    const p = eproj[i];
    p.x += p.vx * dt; p.z += p.vz * dt; p.life -= dt;
    if (p.mesh) { p.mesh.position.set(p.x, p.y, p.z); if (p.kind === 'rock') { p.mesh.rotation.x += dt * 6; } }
    let dead = p.life <= 0 || Math.hypot(p.x, p.z) > ARENA + 4;
    if (!dead && Math.hypot(P.x - p.x, P.z - p.z) < p.r + 0.45) { hurtPlayer(p.dmg, p.x, p.z); dead = true; }
    if (dead) removeProj(eproj, i);
  }
}

/* =========================================================
   PLAYER
   ========================================================= */
const keys = new Set();
const joy = { active: false, id: null, ox: 0, oy: 0, dx: 0, dy: 0 };

function hurtPlayer(dmg, sx, sz) {
  if (P.inv > 0 || P.dashT > 0 || S.phase === 'over' || S.phase === 'won') return;
  if (P.shieldReady) {
    P.shieldReady = false; P.shieldT = 12 - 1.5 * L('shield'); P.inv = 0.5;
    ringFX(P.x, P.z, 2.2, 0x6ff0f0, 0.4, 1.0); burst(P.x, 1.2, P.z, [0x6ff0f0, 0xffffff], 14, 5, 0.15, 0.4, 3);
    sfx.shield(); toast('Ward blocked a hit', 'shield'); return;
  }
  if (S.god) { P.inv = 0.4; return; }
  P.hp -= dmg; P.inv = 0.65;
  const dx = P.x - sx, dz = P.z - sz, d = Math.hypot(dx, dz) || 1;
  P.vx += dx / d * 9; P.vz += dz / d * 9;
  S.shake = Math.max(S.shake, 0.35);
  dmgNumber(P.x, 2.3, P.z, dmg, false, 'hurt');
  burst(P.x, 1.2, P.z, [0xff3b30, 0xb8322a], 10, 5, 0.15, 0.5, 3);
  sfx.hurt();
  const v = $('vignette'); v.classList.remove('on'); void v.offsetWidth; v.classList.add('on');
  if (P.hp <= 0) { P.hp = 0; gameOver(); }
}
function heal(n, show = true) {
  const before = P.hp; P.hp = Math.min(P.maxHp, P.hp + n);
  if (show && P.hp > before) dmgNumber(P.x, 2.4, P.z, '+' + Math.round(P.hp - before), false, 'heal');
}

function inputDir() {
  let x = 0, z = 0;
  if (keys.has('KeyW') || keys.has('ArrowUp')) z -= 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) z += 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) x -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) x += 1;
  if (joy.active) { x += joy.dx; z += joy.dy; }
  if (S.bot) [x, z] = botDir();
  const l = Math.hypot(x, z);
  return l > 1 ? [x / l, z / l] : [x, z];
}
function botDir() {
  // QA autopilot: kite away from the crowd, stay inside the arena, grab drops
  let ax = 0, az = 0;
  for (const e of enemies) { if (e.dying) continue; const dx = P.x - e.x, dz = P.z - e.z, d2 = dx * dx + dz * dz + 0.1; if (d2 < 64) { ax += dx / d2; az += dz / d2; } }
  const r = Math.hypot(P.x, P.z); ax += -P.x / Math.max(r, 1) * (r / ARENA) * 0.6; az += -P.z / Math.max(r, 1) * (r / ARENA) * 0.6;
  // like a player: close in on the nearest enemy unless crowded
  const tgt = nearest(P.x, P.z, 60);
  if (tgt) {
    let crowd = 0; for (const e of enemies) if (!e.dying && Math.hypot(e.x - P.x, e.z - P.z) < 3.5) crowd++;
    const dx = tgt.x - P.x, dz = tgt.z - P.z, d = Math.hypot(dx, dz) || 1, want = WEAPONS[P.weapon.type].aim * 0.7;
    if (crowd < 4 && d > want) { const f = clearLine(P.x, P.z, tgt.x, tgt.z, 0.5) ? [dx / d, dz / d] : (ffDirFrom(tgt.x, tgt.z) || [dx / d, dz / d]); ax = ax * 0.3 + f[0]; az = az * 0.3 + f[1]; }
  }
  const pk = pickups.find(p => p.kind !== 'weapon' || Math.random() < 0.002);
  if (pk) { const dx = pk.x - P.x, dz = pk.z - P.z, d = Math.hypot(dx, dz) || 1; ax += dx / d * 0.25; az += dz / d * 0.25; }
  const t = S.time; ax += Math.cos(t * 0.7) * 0.1; az += Math.sin(t * 0.7) * 0.1;
  const l = Math.hypot(ax, az) || 1; return [ax / l, az / l];
}
function tryDash() {
  if (P.dashCd > 0 || P.dashT > 0 || !inFight()) return;
  let [x, z] = inputDir();
  if (!x && !z) { x = Math.sin(P.face); z = Math.cos(P.face); }
  const l = Math.hypot(x, z); P.dx = x / l; P.dz = z / l;
  P.dashT = 0.2; P.dashCd = 1.1; sfx.dash();
  burst(P.x, 0.3, P.z, [0xffffff, 0xdcc38c], 8, 3, 0.15, 0.4, 1.5);
}
const inFight = () => S.phase === 'intro' || S.phase === 'fight' || S.phase === 'cleared';

function collide(o, r) {
  for (const ob of obstacles) {
    const dx = o.x - ob.x, dz = o.z - ob.z, d = Math.hypot(dx, dz), m = ob.r + r;
    if (d < m) { if (d < 1e-4) { o.x += m; continue; } o.x = ob.x + dx / d * m; o.z = ob.z + dz / d * m; }
  }
  const d = Math.hypot(o.x, o.z), lim = ARENA - r;
  if (d > lim) { o.x *= lim / d; o.z *= lim / d; }
}

function updatePlayer(dt) {
  const [ix, iz] = inputDir();
  const spd = 6.4 * (1 + 0.08 * L('swift'));
  if (P.dashT > 0) {
    P.dashT -= dt; P.vx = P.dx * 21; P.vz = P.dz * 21;
    if (!S.sim && Math.random() < 0.6) burst(P.x, 0.2, P.z, 0xe8d8b0, 1, 1, 0.14, 0.3, 0.5);
  } else {
    const k = 1 - Math.exp(-14 * dt);
    P.vx = lerp(P.vx, ix * spd, k); P.vz = lerp(P.vz, iz * spd, k);
  }
  P.x += P.vx * dt; P.z += P.vz * dt;
  collide(P, 0.45);
  P.moveAmt = Math.min(1, Math.hypot(P.vx, P.vz) / spd);
  P.inv = Math.max(0, P.inv - dt); P.dashCd = Math.max(0, P.dashCd - dt);
  P.animT += dt;
  if (P.animT < P.animDur + 0.08) P.face = angLerp(P.face, P.animDir, 1 - Math.exp(-30 * dt));
  else if (Math.hypot(ix, iz) > 0.1) P.face = angLerp(P.face, angTo(ix, iz), 1 - Math.exp(-14 * dt));
  // auto attack
  const { W, cd } = wStats();
  P.atkT -= dt;
  if (P.atkT <= 0 && S.phase !== 'cleared') {
    const t = nearest(P.x, P.z, W.aim);
    if (t) { doAttack(t); P.atkT = cd; }
  }
  // shield recharge
  if (L('shield') && !P.shieldReady) { P.shieldT -= dt; if (P.shieldT <= 0) { P.shieldReady = true; sfx.shield(); } }
}

function animateHero(dt) {
  const h = hero, m = P.moveAmt;
  h.root.position.set(P.x, 0, P.z); h.root.rotation.y = P.face;
  P.walkPh += dt * (4 + 8 * m);
  const s = Math.sin(P.walkPh);
  h.legL.rotation.x = s * 0.75 * m; h.legR.rotation.x = -s * 0.75 * m;
  h.body.position.y = Math.abs(Math.cos(P.walkPh)) * 0.08 * m + (1 - m) * Math.sin(S.titleT * 2) * 0.015;
  h.body.rotation.x = P.dashT > 0 ? 0.45 : m * 0.08;
  h.body.rotation.y = 0;
  h.capeP.rotation.x = 0.12 + m * 0.55 + Math.sin(P.walkPh * 0.5) * 0.06 + (P.dashT > 0 ? 0.5 : 0);
  h.head.rotation.x = 0;
  // defaults
  let aL = { x: -s * 0.6 * m, y: 0, z: 0.08 }, aR = { x: s * 0.6 * m, y: 0, z: -0.08 };
  const type = P.weapon.type, p = clamp(P.animT / P.animDur, 0, 1), atk = P.animT < P.animDur;
  // idle holds
  if (type === 'sword') aR = { x: -0.55 + s * 0.2 * m, y: 0.15, z: -0.1 };
  if (type === 'bow') aL = { x: -0.9, y: 0.2, z: 0.1 };
  if (type === 'hammer') aR = { x: -0.5 + s * 0.15 * m, y: 0, z: -0.1 };
  if (type === 'staff') aR = { x: -0.7, y: 0, z: -0.15 };
  if (type === 'spear') aR = { x: -1.1, y: 0.15, z: -0.1 };
  if (type === 'daggers') { aL = { x: -0.7 - s * 0.2 * m, y: -0.2, z: 0.1 }; aR = { x: -0.7 + s * 0.2 * m, y: 0.2, z: -0.1 }; }
  if (atk) {
    const e = easeOut(p);
    switch (type) {
      case 'sword': aR = { x: -1.45, y: lerp(1.5, -1.7, e), z: 0 }; h.body.rotation.y = lerp(0.5, -0.6, e); break;
      case 'bow': aL = { x: -1.57, y: 0.05, z: 0 }; aR = { x: -1.45, y: -0.2 + 0.4 * Math.sin(p * Math.PI), z: 0.2 }; h.body.rotation.y = 0.25; break;
      case 'hammer': { const up = p < 0.4 ? p / 0.4 : 1 - (p - 0.4) / 0.6; aR = { x: lerp(-0.9, -3.0, up), y: 0, z: 0 }; aL = { x: lerp(-0.9, -3.0, up), y: 0, z: 0.4 }; h.body.rotation.x = p > 0.4 ? 0.25 * (1 - p) : -0.15 * up; break; }
      case 'daggers': if (P.animAlt) aR = { x: lerp(-0.6, -1.8, Math.sin(p * Math.PI)), y: 0.1, z: 0 }; else aL = { x: lerp(-0.6, -1.8, Math.sin(p * Math.PI)), y: -0.1, z: 0 }; break;
      case 'staff': aR = { x: lerp(-2.6, -1.4, e), y: 0, z: 0 }; break;
      case 'spear': aR = { x: -1.57, y: 0, z: 0 }; h.body.rotation.y = -0.2 * Math.sin(p * Math.PI); break;
    }
  }
  h.armL.rotation.set(aL.x, aL.y, aL.z); h.armR.rotation.set(aR.x, aR.y, aR.z);
  h.armR.position.z = type === 'spear' && atk ? Math.sin(p * Math.PI) * 0.6 : 0;
  h.root.visible = !(P.inv > 0 && P.dashT <= 0 && Math.floor(P.inv * 18) % 2 === 0) || S.phase === 'title';
}

/* =========================================================
   SKILLS update
   ========================================================= */
function updateSkills(dt, t) {
  // fire orbs
  const lo = L('orbs');
  if (lo) {
    P.orbA += dt * 2.7;
    const n = orbMeshes.length, R = 2.3 + 0.12 * lo, dmg = 12 * (1 + 0.25 * (lo - 1)) * dmgMul();
    for (let i = 0; i < n; i++) {
      const a = P.orbA + i / n * TAU, x = P.x + Math.sin(a) * R, z = P.z + Math.cos(a) * R;
      orbMeshes[i].position.set(x, 1.0 + Math.sin(t * 3 + i) * 0.12, z);
      for (const e of enemies) {
        if (e.dying || e.orbCd > 0) continue;
        if (Math.hypot(e.x - x, e.z - z) < e.r + 0.45) { e.orbCd = 0.45; dmgEnemy(e, dmg, 3, e.x - P.x, e.z - P.z, { col: 'fire', pcol: [0xff7a2a, 0xffd166] }); }
      }
    }
  }
  // dragon pet
  const ld = L('dragon');
  dragon.g.visible = ld > 0 && !S.sim;
  if (ld) {
    const tx = P.x - 1.5 + Math.sin(t * 0.8) * 0.25, tz = P.z - 0.9;
    const k = 1 - Math.exp(-4 * dt);
    dragon.x = lerp(dragon.x, tx, k); dragon.z = lerp(dragon.z, tz, k); dragon.y = 2.6 + Math.sin(t * 3) * 0.18;
    const tgt = nearest(dragon.x, dragon.z, 14);
    const fa = tgt ? angTo(tgt.x - dragon.x, tgt.z - dragon.z) : P.face;
    dragon.face = angLerp(dragon.face, fa, 1 - Math.exp(-8 * dt));
    dragon.g.position.set(dragon.x, dragon.y, dragon.z); dragon.g.rotation.y = dragon.face;
    const sc = 0.9 + 0.06 * ld; dragon.g.scale.setScalar(sc);
    dragon.wl.rotation.z = Math.sin(t * 14) * 0.6; dragon.wr.rotation.z = -Math.sin(t * 14) * 0.6;
    P.dragonT -= dt;
    if (P.dragonT <= 0 && tgt) {
      P.dragonT = 1.8 - 0.2 * ld;
      const shots = ld >= 5 ? 3 : ld >= 3 ? 2 : 1, used = new Set();
      for (let i = 0; i < shots; i++) {
        const tg = i === 0 ? tgt : nearest(dragon.x, dragon.z, 14, used) || tgt; used.add(tg);
        later(i * 0.12, () => {
          if (!L('dragon')) return;
          const a = angTo(tg.x - dragon.x, tg.z - dragon.z);
          pproj.push(makeProj('fire', dragon.x + Math.sin(a) * 0.5, dragon.y, dragon.z + Math.cos(a) * 0.5, a, 15, { dmg: (16 + 7 * ld) * dmgMul(), aoe: 1.5 + 0.12 * ld, life: 1.1, r: 0.35, kb: 3 }));
          sfx.bow();
        });
      }
    }
  }
  // lightning
  const ll = L('lightning');
  if (ll) {
    P.lightT -= dt;
    if (P.lightT <= 0) {
      const cands = living().filter(e => Math.hypot(e.x - P.x, e.z - P.z) < 14);
      if (cands.length) {
        P.lightT = 3.4 - 0.4 * ll;
        shuffle(cands).slice(0, ll).forEach((e, i) => later(i * 0.07, () => {
          if (e.dying) return;
          beamFX(e.x, e.z, 0x9fe4ff); ringFX(e.x, e.z, 1.6, 0x9fe4ff, 0.3);
          burst(e.x, 0.5, e.z, [0x9fe4ff, 0xffffff], 10, 6, 0.12, 0.35, 5);
          dmgEnemy(e, (30 + 8 * ll) * dmgMul(), 2, e.x - P.x, e.z - P.z, { stun: 0.35, col: 'zap' });
          sfx.zap();
        }));
      } else P.lightT = 0.3;
    }
  }
  // frost aura
  const lf = L('frost');
  frostRing.visible = frostDisc.visible = lf > 0 && !S.sim;
  if (lf) {
    const R = 2.4 + 0.45 * lf;
    frostRing.position.set(P.x, 0.06, P.z); frostRing.scale.setScalar(R); frostRing.rotation.y += dt;
    frostDisc.position.set(P.x, 0.05, P.z); frostDisc.scale.setScalar(R);
    P.frostT -= dt;
    const tick = P.frostT <= 0; if (tick) P.frostT = 0.5;
    for (const e of enemies) {
      if (e.dying) continue;
      if (Math.hypot(e.x - P.x, e.z - P.z) < R + e.r) {
        e.slow = Math.max(e.slow, (0.3 + 0.05 * lf) * (e.boss ? 0.5 : 1));
        if (tick) dmgEnemy(e, 4 * lf * dmgMul(), 0, 0, 0, { col: 'ice', crit: 0, pcol: [0xa8ecff, 0xffffff] });
      }
    }
    if (!S.sim && Math.random() < 0.3) { const a = Math.random() * TAU, r = Math.random() * R; burst(P.x + Math.sin(a) * r, 0.2, P.z + Math.cos(a) * r, 0xdff8ff, 1, 0.3, 0.08, 0.6, 1.5, 1); }
  }
  // shield bubble
  shieldBubble.visible = L('shield') > 0 && P.shieldReady && !S.sim;
  if (shieldBubble.visible) { shieldBubble.position.set(P.x, 1.1, P.z); shieldBubble.rotation.y += dt * 0.8; shieldBubble.scale.setScalar(1 + Math.sin(t * 4) * 0.03); }
}


/* =========================================================
   FLOW FIELD — BFS from the hero so enemies path around obstacles
   ========================================================= */
const FF = { N: 64, off: 32, dist: new Int32Array(64 * 64), block: new Uint8Array(64 * 64), queue: new Int32Array(64 * 64), t: 0 };
function ffInit() {
  const { N, off } = FF;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i - off + 0.5, z = j - off + 0.5;
    let b = Math.hypot(x, z) > ARENA - 0.4;
    if (!b) for (const o of obstacles) if (Math.hypot(x - o.x, z - o.z) < o.r + 0.45) { b = true; break; }
    FF.block[j * N + i] = b ? 1 : 0;
  }
}
const ffCell = (x, z) => { const i = Math.floor(x + FF.off), j = Math.floor(z + FF.off); return i < 0 || j < 0 || i >= FF.N || j >= FF.N ? -1 : j * FF.N + i; };
const NB = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
function ffCompute() {
  const { N, dist, block, queue } = FF;
  dist.fill(-1);
  let start = ffCell(P.x, P.z); if (start < 0) return;
  let head = 0, tail = 0;
  dist[start] = 0; queue[tail++] = start;
  while (head < tail) {
    const c = queue[head++], ci = c % N, cj = (c / N) | 0, d = dist[c];
    for (let k = 0; k < 8; k++) {
      const ni = ci + NB[k][0], nj = cj + NB[k][1];
      if (ni < 0 || nj < 0 || ni >= N || nj >= N) continue;
      const n = nj * N + ni;
      if (dist[n] !== -1 || block[n]) continue;
      if (k >= 4 && (block[cj * N + ni] || block[nj * N + ci])) continue; // no corner cutting
      dist[n] = d + 1; queue[tail++] = n;
    }
  }
}
// returns [dx,dz] toward the hero along the field, or null to go straight
function ffDir(x, z) {
  const c = ffCell(x, z); if (c < 0) return null;
  const { N, dist } = FF, ci = c % N, cj = (c / N) | 0;
  let best = dist[c] >= 0 ? dist[c] : 1e9, bi = -1, bj = -1;
  for (let k = 0; k < 8; k++) {
    const ni = ci + NB[k][0], nj = cj + NB[k][1];
    if (ni < 0 || nj < 0 || ni >= N || nj >= N) continue;
    const d = dist[nj * N + ni];
    if (d >= 0 && d < best) { best = d; bi = ni; bj = nj; }
  }
  if (bi < 0) return null;
  const tx = bi - FF.off + 0.5 - x, tz = bj - FF.off + 0.5 - z, l = Math.hypot(tx, tz) || 1;
  return [tx / l, tz / l];
}
// bot helper: hero heads toward the neighbour cell that is one step further along the target's path
function ffDirFrom(tx, tz) {
  const c = ffCell(P.x, P.z), t = ffCell(tx, tz); if (c < 0 || t < 0 || FF.dist[t] < 0) return null;
  const { N, dist } = FF, ci = c % N, cj = (c / N) | 0;
  let best = -1, bi = -1, bj = -1;
  for (let k = 0; k < 8; k++) { const ni = ci + NB[k][0], nj = cj + NB[k][1]; if (ni < 0 || nj < 0 || ni >= N || nj >= N) continue; const d = dist[nj * N + ni]; if (d < 0 || d > dist[t]) continue;
    const sc = -Math.hypot(ni - FF.off + 0.5 - tx, nj - FF.off + 0.5 - tz); if (bi < 0 || sc > best) { best = sc; bi = ni; bj = nj; } }
  if (bi < 0) return null;
  const x = bi - FF.off + 0.5 - P.x, z = bj - FF.off + 0.5 - P.z, l = Math.hypot(x, z) || 1; return [x / l, z / l];
}
function clearLine(x0, z0, x1, z1, pad) {
  const dx = x1 - x0, dz = z1 - z0, L2 = dx * dx + dz * dz || 1;
  for (const o of obstacles) {
    const t = clamp(((o.x - x0) * dx + (o.z - z0) * dz) / L2, 0, 1), px = x0 + dx * t - o.x, pz = z0 + dz * t - o.z;
    if (px * px + pz * pz < (o.r + pad) ** 2) return false;
  }
  return true;
}
/* =========================================================
   ENEMY AI
   ========================================================= */
function enemyAttackPlayer(e) {
  if (e.dying || e.spawnT > 0) return;
  const d = Math.hypot(P.x - e.x, P.z - e.z);
  if (d < e.r + 0.5) hurtPlayer(e.dmg, e.x, e.z);
}
function shootAt(e, kind, speed, dmg, spread = 0, lead = true) {
  const d = Math.hypot(P.x - e.x, P.z - e.z), tt = lead ? d / speed : 0;
  const tx = P.x + P.vx * tt * 0.6, tz = P.z + P.vz * tt * 0.6;
  const a = angTo(tx - e.x, tz - e.z) + spread;
  eproj.push(makeProj(kind, e.x + Math.sin(a) * e.r, kind === 'rock' ? 2.2 : 1.3, e.z + Math.cos(a) * e.r, a, speed, { dmg, life: 3, r: kind === 'rock' ? 0.55 : 0.3 }));
}
function bossAI(e, dt, d, dirx, dirz) {
  const enr = e.hp < e.maxHp * 0.5;
  if (enr && !e.enraged) { e.enraged = true; banner(e.def.name.replace('The ', '') + ' is enraged!', 'Attacks come faster', 2); sfx.roar(); S.shake = 0.5; }
  const cdMul = enr ? 0.68 : 1;
  let move = 1;
  e.st -= dt;
  switch (e.state) {
    case 'chase':
      e.cd -= dt;
      if (e.cd <= 0) {
        if (e.type === 'ogre') {
          if (d < 7 || Math.random() < 0.4) { e.state = 'slam'; e.st = 0.95; telegraph(e.x, e.z, 5, 0.95, () => { if (e.dying) return; bossSlam(e, 5, 1.25); }); }
          else { e.state = 'wind'; e.st = 0.65; e.lockA = angTo(P.x - e.x, P.z - e.z); teleLine(e.x, e.z, e.lockA, 13, e.r * 1.6, 0.65); }
        } else {
          const opts = ['slam', 'volley', 'spikes', 'summon'].filter(o => o !== e.last);
          const c = d < 6 ? 'slam' : pick(opts); e.last = c;
          if (c === 'slam') { e.state = 'slam'; e.st = 1.1; telegraph(e.x, e.z, 6.5, 1.1, () => { if (e.dying) return; bossSlam(e, 6.5, 1.3); }); }
          else if (c === 'volley') { e.state = 'cast'; e.st = 0.8; later(0.8, () => { if (e.dying) return; const n = enr ? 18 : 14, off = Math.random(); for (let i = 0; i < n; i++) eproj.push(makeProj('rock', e.x, 2.2, e.z, (i + off) / n * TAU, 8.5, { dmg: Math.round(e.dmg * 0.6), life: 4, r: 0.55 })); for (let k = 0; k < 3; k++) later(k * 0.25, () => { if (!e.dying) shootAt(e, 'rock', 13, Math.round(e.dmg * 0.6)); }); S.shake = 0.3; sfx.boom(); }); }
          else if (c === 'spikes') { e.state = 'cast'; e.st = 1.2; for (let k = 0; k < (enr ? 4 : 3); k++) later(k * 0.42, () => { if (e.dying) return; const x = P.x + P.vx * 0.3, z = P.z + P.vz * 0.3; telegraph(x, z, 2.2, 0.75, () => { if (e.dying) return; spikeFX(x, z, 2.2); if (Math.hypot(P.x - x, P.z - z) < 2.6) hurtPlayer(Math.round(e.dmg * 0.8), x, z); sfx.boom(); }); }); }
          else { e.state = 'cast'; e.st = 0.9; for (let k = 0; k < (enr ? 6 : 4); k++) { const a = k / 4 * TAU + Math.random(); let x = e.x + Math.sin(a) * (e.r + 2.5), z = e.z + Math.cos(a) * (e.r + 2.5); const o = { x, z }; collide(o, 0.6); queueSpawn(pick(['goblin', 'slime', 'bat']), o.x, o.z); } banner('', 'The Golem King calls for help', 1.4, true); }
        }
        e.cd = (e.type === 'ogre' ? 3.0 : 2.9) * cdMul;
      }
      break;
    case 'slam': case 'cast': move = 0; if (e.st <= 0) e.state = 'chase'; break;
    case 'wind': move = 0; e.face = e.lockA; if (e.st <= 0) { e.state = 'dash'; e.st = 0.8; sfx.dash(); } break;
    case 'dash': move = 0; e.x += Math.sin(e.lockA) * 15 * dt; e.z += Math.cos(e.lockA) * 15 * dt; e.face = e.lockA; if (!S.sim && Math.random() < 0.5) burst(e.x, 0.2, e.z, 0xc9b48a, 2, 2, 0.25, 0.4, 1); if (e.st <= 0) e.state = 'chase'; break;
  }
  return move;
}
function bossSlam(e, r, mul) {
  ringFX(e.x, e.z, r, 0xffd166, 0.5); ringFX(e.x, e.z, r * 0.6, 0xffffff, 0.35);
  burst(e.x, 0.3, e.z, [0xc9b48a, 0xa58a5c, 0x8a8fa0], 30, 9, 0.3, 0.7, 6);
  S.shake = Math.max(S.shake, 0.6); sfx.boom();
  if (Math.hypot(P.x - e.x, P.z - e.z) < r + 0.4) hurtPlayer(Math.round(e.dmg * mul), e.x, e.z);
}

function updateEnemies(dt, t) {
  const n = enemies.length;
  for (let i = 0; i < n; i++) {
    const e = enemies[i];
    if (e.dying) continue;
    e.flash -= dt; e.orbCd -= dt;
    if (e.spawnT > 0) e.spawnT -= dt;
    const dx = P.x - e.x, dz = P.z - e.z, d = Math.hypot(dx, dz) || 0.001, dirx = dx / d, dirz = dz / d;
    let mx = dirx, mz = dirz, move = 1;
    if (d > 2.5 && !clearLine(e.x, e.z, P.x, P.z, e.r * 0.8)) { const f = ffDir(e.x, e.z); if (f) { mx = f[0]; mz = f[1]; } }
    if (e.stun > 0) { e.stun -= dt; move = 0; }
    else if (e.boss) move = bossAI(e, dt, d, dirx, dirz);
    else if (e.type === 'archer') {
      if (d < 6) { mx = -dirx; mz = -dirz; } else if (d < 10.5 && clearLine(e.x, e.z, P.x, P.z, 0.3)) { mx = -dirz * 0.5; mz = dirx * 0.5; if (Math.sin(e.seed + t * 0.5) < 0) { mx = -mx; mz = -mz; } }
      e.atkCd -= dt;
      if (e.atkCd <= 0 && d < 13) { e.atkCd = rand(2.1, 2.9); e.aim = 0.35; later(0.35, () => { if (!e.dying && e.stun <= 0) { shootAt(e, 'earrow', 12, e.dmg); sfx.bow(); } }); }
      if (e.aim > 0) { e.aim -= dt; move = 0; }
    } else if (e.type === 'bat') {
      const w = Math.sin(t * 3 + e.seed) * 0.7; const c = Math.cos(w), s = Math.sin(w);
      const bx = mx, bz = mz; mx = bx * c - bz * s; mz = bx * s + bz * c;
    }
    // obstacle steering
    if (move) {
      for (const o of obstacles) {
        const ox = e.x - o.x, oz = e.z - o.z, od = Math.hypot(ox, oz);
        if (od < o.r + e.r + 1.0 && od > 0.001) {
          const nx = ox / od, nz = oz / od;
          if (mx * nx + mz * nz < 0) { let tx = -nz, tz = nx; if (tx * mx + tz * mz < 0) { tx = -tx; tz = -tz; } mx += tx * 0.9; mz += tz * 0.9; }
        }
      }
      const ml = Math.hypot(mx, mz) || 1; mx /= ml; mz /= ml;
    }
    const spd = e.spd * (1 - e.slow) * (e.enraged ? 1.2 : 1) * move * (e.spawnT > 0 ? 0 : 1);
    e.x += (mx * spd + e.kx) * dt; e.z += (mz * spd + e.kz) * dt;
    const kd = Math.exp(-7 * dt); e.kx *= kd; e.kz *= kd;
    e.slow = 0;
    if (move && spd > 0) e.face = angLerp(e.face, e.type === 'archer' && d < 13 ? angTo(dx, dz) : angTo(mx, mz), 1 - Math.exp(-10 * dt));
    else if (e.type === 'archer' || (e.boss && e.state !== 'dash' && e.state !== 'wind')) e.face = angLerp(e.face, angTo(dx, dz), 1 - Math.exp(-6 * dt));
    e.ph += dt * (spd * 2.2 + 1);
    enemyAttackPlayer(e);
    // stuck safety net: no progress toward the hero for 5s -> reappear nearby
    if (e.spawnT <= 0 && e.stun <= 0 && e.state === 'chase') {
      const want = e.type === 'archer' ? 12 : e.r + 1.5;
      if (d < want || d < (e.bestD ?? 1e9) - 1) { e.bestD = d; e.stuckT = 0; }
      else if ((e.stuckT = (e.stuckT || 0) + dt) > 5) {
        burst(e.x, 0.5, e.z, [0xb05cff, 0x7a2cff], 8, 3, 0.15, 0.4, 3);
        const [nx, nz] = findSpawn(e.boss ? 9 : 7, e.boss ? 12 : 10); e.x = nx; e.z = nz; e.kx = e.kz = 0;
        e.stuckT = 0; e.bestD = 1e9; e.spawnT = 0.35;
      }
    }
  }
  // separation (pairwise; n is capped)
  for (let i = 0; i < n; i++) {
    const a = enemies[i]; if (a.dying) continue;
    for (let j = i + 1; j < n; j++) {
      const b = enemies[j]; if (b.dying) continue;
      const dx = b.x - a.x, dz = b.z - a.z, m = a.r + b.r;
      if (Math.abs(dx) > m || Math.abs(dz) > m) continue;
      const d = Math.hypot(dx, dz);
      if (d < m && d > 1e-4) {
        const push = (m - d), tm = a.mass + b.mass, nx = dx / d, nz = dz / d;
        a.x -= nx * push * (b.mass / tm); a.z -= nz * push * (b.mass / tm);
        b.x += nx * push * (a.mass / tm); b.z += nz * push * (a.mass / tm);
      } else if (d <= 1e-4) { b.x += 0.05; }
    }
  }
  for (const e of enemies) {
    if (e.dying) continue;
    // keep off the player
    const dx = e.x - P.x, dz = e.z - P.z, d = Math.hypot(dx, dz), m = e.r + 0.42;
    if (d < m && d > 1e-4) { e.x = P.x + dx / d * m; e.z = P.z + dz / d * m; }
    collide(e, e.r * 0.9);
    if (!Number.isFinite(e.x) || !Number.isFinite(e.z)) { e.x = 0; e.z = -20; S.errors++; }
  }
}

function animateEnemies(dt, t) {
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    if (e.dying) {
      e.dying -= dt;
      const k = Math.max(0.01, e.dying / 0.3);
      e.g.scale.setScalar(e.scale * (k * 0.9 + 0.1)); e.g.rotation.y += dt * 12; e.g.position.y = (1 - k) * 0.6;
      if (e.dying <= 0) { freeEnemy(e); enemies.splice(i, 1); }
      continue;
    }
    if (S.sim) continue;
    const appear = e.spawnT > 0 ? 1 - e.spawnT / 0.35 : 1;
    e.g.scale.setScalar(e.scale * Math.max(0.01, easeOut(appear)));
    e.g.position.set(e.x, 0, e.z); e.g.rotation.y = e.face;
    const fl = e.flash > 0;
    if (fl !== e.wasFlash) { e.wasFlash = fl; e.mats.forEach(m => { if (fl) { m.emissive.setHex(0xffffff); m.emissiveIntensity = 0.85; } else { m.emissive.setHex(m.userData.e); m.emissiveIntensity = m.userData.ei; } }); }
    const p = e.parts, s = Math.sin(e.ph);
    if (e.type === 'slime') {
      const h = Math.abs(Math.sin(e.ph * 0.9));
      p.body.scale.set(0.6 * (1.1 - 0.2 * h), 0.5 * (0.8 + 0.4 * h), 0.6 * (1.1 - 0.2 * h)); p.body.position.y = 0.4 + h * 0.35; p.head.position.y = h * 0.35;
    } else if (e.type === 'bat') {
      p.wl.rotation.z = Math.sin(t * 18 + e.seed) * 0.8; p.wr.rotation.z = -Math.sin(t * 18 + e.seed) * 0.8; p.body.position.y = 1.3 + Math.sin(t * 4 + e.seed) * 0.2;
    } else if (p.legL) {
      const st = e.stun > 0 ? 0 : 1;
      p.legL.rotation.x = s * 0.7 * st; p.legR.rotation.x = -s * 0.7 * st;
      p.armL.rotation.x = -s * 0.5 * st; p.armR.rotation.x = s * 0.5 * st;
      p.body.position.y = Math.abs(Math.cos(e.ph)) * 0.06 * p.k;
      p.body.rotation.x = 0;
      if (e.type === 'archer') { p.armL.rotation.x = -1.4; if (e.aim > 0) p.armR.rotation.x = -1.3; }
      if (e.boss) {
        if (e.state === 'slam') { const q = 1 - Math.max(0, e.st) / (e.type === 'ogre' ? 0.95 : 1.1); p.armR.rotation.x = p.armL.rotation.x = -3.0 * Math.min(1, q * 1.3); p.body.rotation.x = -0.15 * q; }
        else if (e.state === 'cast') { p.armR.rotation.x = p.armL.rotation.x = -2.6; p.armL.rotation.z = 0.4; p.armR.rotation.z = -0.4; }
        else if (e.state === 'wind') { p.body.rotation.x = 0.35; p.armR.rotation.x = -2.2; }
        else if (e.state === 'dash') { p.body.rotation.x = 0.5; p.armR.rotation.x = -1.6; p.armL.rotation.x = -1.6; }
        else { p.armL.rotation.z = 0; p.armR.rotation.z = 0; }
        if (p.core) p.core.rotation.y += dt * 2;
      }
    }
    if (e.stun > 0) p.head && (p.head.rotation.z = Math.sin(t * 20) * 0.15); else if (p.head) p.head.rotation.z = 0;
    if (e.eliteRing) e.eliteRing.rotation.y += dt * 2;
  }
}

function killEnemy(e) {
  e.dying = 0.3; S.kills++;
  const col = e.type === 'slime' ? [0x6cc24a, 0x9be05a] : e.type === 'bat' ? [0x4a3560, 0x6a4c86] : e.type === 'archer' ? [0xe8e2d0, 0xcfc8b5] : e.type === 'golem' ? [0x8a8fa0, 0x6ff0ff] : [0x7bb04a, 0x8a5a3a, 0xb0714c];
  burst(e.x, e.h * 0.5, e.z, col, e.boss ? 60 : e.elite ? 26 : 12, e.boss ? 10 : 6, e.boss ? 0.4 : 0.2, 0.7, 5);
  sfx.die();
  if (L('vamp')) heal(L('vamp'), false);
  if (e.elite) { S.hitStop = 0.06; ringFX(e.x, e.z, 2.5, 0xffc23d, 0.4); }
  if (e.boss) {
    S.hitStop = 0.25; S.shake = 0.9; S.boss = null; sfx.boom(); sfx.roar();
    ringFX(e.x, e.z, 8, 0xffd166, 0.8); glowFX(e.x, 2, e.z, 0xffd166, 14, 0.8);
    banner(e.def.name.replace('The ', '') + ' falls!', '', 2);
    // cancel its pending telegraphs is handled by e.dying checks
  }
  rollDrops(e);
}

/* =========================================================
   PICKUPS
   ========================================================= */
function availSkills() { return SKILL_KEYS.filter(k => L(k) < SKILL_MAX); }
function dropHeart(x, z) {
  const g = new THREE.Group();
  const hm = M(0xff4d6d, { emissive: 0xc0102a, emissiveIntensity: 0.6 });
  part(G.sph0, hm, 0.2, 0.2, 0.2, -0.13, 0.1, 0, g, false); part(G.sph0, hm, 0.2, 0.2, 0.2, 0.13, 0.1, 0, g, false);
  const c = part(G.cone4, hm, 0.27, 0.36, 0.2, 0, -0.12, 0, g, false); c.rotation.z = Math.PI;
  g.add(glow(0xff4d6d, 1.1, 0.6));
  addPickup('heart', null, x, z, g);
}
function dropSkill(x, z, key) {
  const av = availSkills(); if (!av.length) { dropHeart(x, z); return; }
  key = key || pick(av);
  const col = new THREE.Color(SKILLS[key].color);
  const g = new THREE.Group();
  part(G.oct, M(col.getHex(), { emissive: col.getHex(), emissiveIntensity: 0.9 }), 0.3, 0.42, 0.3, 0, 0, 0, g, false);
  g.add(glow(col.getHex(), 1.6, 0.85));
  addPickup('skill', key, x, z, g);
}
function dropWeapon(x, z, type, lvl, lock = false) {
  if (!type) { const others = WEAPON_KEYS.filter(k => k !== P.weapon.type); type = Math.random() < 0.8 ? pick(others) : P.weapon.type; }
  lvl = lvl || Math.max(1, 1 + Math.floor((S.wave - 1) / 3));
  const g = new THREE.Group();
  const w = weaponMesh(type, lvl); w.rotation.x = Math.PI; w.position.y = type === 'spear' ? -1.0 : type === 'staff' ? -0.6 : -0.55; w.scale.setScalar(0.85);
  const holder = new THREE.Group(); holder.add(w); g.add(holder);
  const beam = new THREE.Mesh(G.cyl, basic(0xffe9a8, 0.22, true)); beam.scale.set(0.5, 5, 0.5); beam.position.y = 1.6; g.add(beam);
  const ring = new THREE.Mesh(G.ring, basic(0xffd166, 0.7, true)); ring.scale.setScalar(0.9); ring.position.y = -0.85; g.add(ring);
  const pk = addPickup('weapon', type, x, z, g);
  pk.lvl = lvl; pk.lock = lock; pk.delay = lock ? 1.2 : 0.4;
  if (!S.sim) {
    const lab = document.createElement('div'); lab.className = 'wlabel';
    lab.innerHTML = `${icon(type)}<span>${esc(WEAPONS[type].name)} <b>Lv ${lvl}</b></span>`;
    labelsEl.appendChild(lab); pk.label = lab;
  }
  S.waveWeaponDrop = true;
}
function addPickup(kind, key, x, z, g) {
  const o = { x, z }; collide(o, 0.4);
  const pk = { kind, key, x: o.x, z: o.z, g, t: Math.random() * 6, delay: 0.3, vy: 5, y: 0.2, label: null };
  g.position.set(pk.x, 1, pk.z);
  scene.add(g);
  pickups.push(pk);
  return pk;
}
function removePickup(i) { const pk = pickups[i]; scene.remove(pk.g); pk.g.traverse(o => { if (o.isSprite || (o.material && o.material.isMeshBasicMaterial)) o.material.dispose(); }); if (pk.label) pk.label.remove(); pickups.splice(i, 1); }
function rollDrops(e) {
  const x = e.x, z = e.z;
  if (e.boss) {
    dropWeapon(x + 1.5, z);
    dropSkill(x - 1.4, z + 0.5); dropSkill(x, z + 1.6); dropHeart(x, z - 1.5); dropHeart(x - 1, z - 1);
    return;
  }
  if (e.elite) { dropSkill(x, z); if (Math.random() < 0.4) dropWeapon(x + 1, z); else if (Math.random() < 0.5) dropHeart(x + 0.8, z); return; }
  const r = Math.random();
  if (r < 0.022) dropWeapon(x, z);
  else if (r < 0.022 + 0.05) dropSkill(x, z);
  else if (r < 0.022 + 0.05 + 0.045) dropHeart(x, z);
}
function collect(pk) {
  if (pk.kind === 'heart') { heal(22); sfx.heal(); burst(P.x, 1.2, P.z, [0xff4d6d, 0xffb3c1], 8, 3, 0.12, 0.5, 3); }
  else if (pk.kind === 'skill') { gainSkill(pk.key); }
  else if (pk.kind === 'weapon') {
    const cur = P.weapon;
    if (pk.key === cur.type) {
      if (cur.lvl < W_MAX) { cur.lvl = Math.min(W_MAX, Math.max(cur.lvl + 1, pk.lvl)); toast(`${WEAPONS[cur.type].name} upgraded to Lv ${cur.lvl}`, cur.type); }
      else { heal(30); toast(`${WEAPONS[cur.type].name} is maxed. Healed instead`, cur.type); }
    } else {
      const old = { ...cur };
      P.weapon = { type: pk.key, lvl: pk.lvl };
      dropWeapon(P.x, P.z, old.type, old.lvl, true);
      toast(`Equipped ${WEAPONS[pk.key].name} Lv ${pk.lvl}`, pk.key);
    }
    P.atkT = 0.1;
    equipHeroWeapon(); updateWeaponCard();
    sfx.pickup(); ringFX(P.x, P.z, 1.8, 0xffd166, 0.4);
    burst(P.x, 1.2, P.z, [0xffd166, 0xffffff], 14, 4, 0.14, 0.5, 4);
  }
}
function gainSkill(key) {
  if (L(key) >= SKILL_MAX) { heal(20); return; }
  P.skills[key] = L(key) + 1;
  if (key === 'vital') { P.maxHp += 20; heal(20, false); }
  if (key === 'shield' && L('shield') === 1) { P.shieldReady = true; }
  if (key === 'dragon' && L('dragon') === 1) { dragon.x = P.x; dragon.z = P.z; }
  syncOrbs(); renderSkills();
  toast(`${SKILLS[key].name} Lv ${L(key)}`, key, SKILLS[key].color);
  sfx.pickup();
  burst(P.x, 1.2, P.z, [SKILLS[key].color, '#ffffff'].map(c => new THREE.Color(c).getHex()), 14, 4, 0.14, 0.5, 4);
}
function updatePickups(dt, vacuum) {
  const mag = 2 + 1.5 * L('magnet');
  for (let i = pickups.length - 1; i >= 0; i--) {
    const pk = pickups[i];
    pk.t += dt; pk.delay -= dt;
    if (pk.y < 1 || pk.vy > 0) { pk.vy -= 18 * dt; pk.y = Math.max(1, pk.y + pk.vy * dt); if (pk.y === 1) pk.vy = 0; }
    const dx = P.x - pk.x, dz = P.z - pk.z, d = Math.hypot(dx, dz);
    if (pk.kind !== 'weapon' && pk.delay <= 0 && (d < mag || vacuum)) { const sp = (vacuum ? 18 : 12) * dt; const k = Math.min(1, sp / Math.max(d, 0.01)); pk.x += dx * k; pk.z += dz * k; }
    if (pk.kind === 'weapon' && pk.lock && d > 1.8) pk.lock = false;
    pk.g.position.set(pk.x, pk.y + Math.sin(pk.t * 3) * 0.12, pk.z);
    pk.g.rotation.y += dt * 2;
    if (pk.delay <= 0 && !pk.lock && d < (pk.kind === 'weapon' ? 1.1 : 0.9) && P.hp > 0) { collect(pk); removePickup(i); }
  }
}

/* =========================================================
   WAVES & FLOW
   ========================================================= */
function buildQueue(w) {
  const q = [];
  for (const [k, n] of Object.entries(WAVES[w - 1].mix)) for (let i = 0; i < n; i++) q.push(k);
  return shuffle(q);
}
function startRun(weapon, from) {
  resetWorld(); S.run++;
  S.startWeapon = weapon;
  Object.assign(P, { x: 0, z: 8, vx: 0, vz: 0, face: Math.PI, hp: 100, maxHp: 100, inv: 0, dashT: 0, dashCd: 0, atkT: 0.5, animT: 9, skills: {}, shieldReady: false, shieldT: 0, orbA: 0, lightT: 2, frostT: 0, dragonT: 1, weapon: { type: weapon, lvl: 1 } });
  Object.assign(S, { wave: 0, time: 0, kills: 0, dmgDealt: 0, paused: false, boss: null, hitStop: 0, shake: 0 });
  if (from) {
    P.weapon = { ...from.weapon }; P.skills = { ...from.skills }; P.maxHp = from.maxHp; P.hp = Math.max(1, from.hp);
    S.wave = from.wave - 1; S.kills = from.kills; S.time = from.time; S.dmgDealt = from.dmg || 0;
    if (L('shield')) P.shieldReady = true;
  }
  dragon.x = P.x; dragon.z = P.z;
  equipHeroWeapon(); syncOrbs(); renderSkills(); updateWeaponCard();
  showScreen(null); $('hud').hidden = false;
  nextWave();
}
function resetWorld() {
  enemies.forEach(freeEnemy); enemies = [];
  for (let i = pproj.length - 1; i >= 0; i--) removeProj(pproj, i);
  for (let i = eproj.length - 1; i >= 0; i--) removeProj(eproj, i);
  for (let i = pickups.length - 1; i >= 0; i--) removePickup(i);
  fxs.forEach(f => scene.remove(f.obj)); fxs = [];
  teles.forEach(t => scene.remove(t.g)); teles = [];
  pending.forEach(p => scene.remove(p.ring, p.disc)); pending = [];
  timers = [];
  nums.forEach(n => { n.life = 0; n.el.style.display = 'none'; });
  for (let i = 0; i < PN; i++) pa.life[i] = 0;
  updateParticles(0);
  $('boss').hidden = true;
}
function nextWave() {
  S.wave++;
  if (S.wave > WAVES.length) { victory(); return; }
  const W = WAVES[S.wave - 1];
  S.queue = buildQueue(S.wave); S.waveTotal = S.queue.length + (W.boss ? 1 : 0); S.spawnT = 0.6; S.bossSpawned = !W.boss; S.waveWeaponDrop = false;
  S.phase = 'intro'; S.phaseT = 2.0;
  banner(`Wave ${S.wave}`, W.sub, 2.0);
  sfx.wave();
  S.checkpoint = { wave: S.wave, weapon: { ...P.weapon }, skills: { ...P.skills }, hp: Math.round(P.hp), maxHp: P.maxHp, kills: S.kills, time: Math.round(S.time), dmg: S.dmgDealt };
  saveBest();
}
function updateFlow(dt) {
  if (S.phase === 'intro') { S.phaseT -= dt; if (S.phaseT <= 0) { S.phase = 'fight'; S.phaseT = 0; } }
  if (S.phase === 'fight') {
    S.phaseT += dt;
    const W = WAVES[S.wave - 1];
    if (!S.bossSpawned && S.phaseT > 1.2) {
      S.bossSpawned = true;
      const [x, z] = findSpawn(10, 13);
      queueSpawn(W.boss, x, z);
      banner(ENEMIES[W.boss].name, 'Boss', 2.4); sfx.roar(); S.shake = 0.5;
    }
    const alive = living().length;
    const maxAlive = Math.min(60, 20 + 4 * S.wave);
    S.spawnT -= dt;
    if (S.queue.length && S.spawnT <= 0 && alive + pending.length < maxAlive) {
      S.spawnT = Math.max(0.3, 1.15 - 0.09 * S.wave);
      const pack = Math.min(S.queue.length, 1 + Math.floor(Math.random() * (1 + S.wave / 3)));
      const [cx, cz] = findSpawn();
      for (let i = 0; i < pack; i++) {
        const type = S.queue.pop();
        const o = { x: cx + rand(-1.6, 1.6), z: cz + rand(-1.6, 1.6) }; collide(o, 0.8);
        const elite = S.wave >= 3 && type !== 'bat' && Math.random() < 0.03 * S.wave;
        queueSpawn(type, o.x, o.z, { elite });
      }
    }
    if (!S.queue.length && !pending.length && alive === 0 && S.bossSpawned) {
      S.phase = 'cleared'; S.phaseT = 2.0;
      eproj.slice().forEach(() => removeProj(eproj, eproj.length - 1));
      banner(`Wave ${S.wave} cleared`, S.wave === WAVES.length ? '' : 'The village holds', 1.8);
      heal(Math.round(P.maxHp * 0.12));
      if (!S.waveWeaponDrop && S.wave % 2 === 0 && S.wave < WAVES.length) { const a = rand(0, TAU); dropWeapon(P.x + Math.sin(a) * 2.5, P.z + Math.cos(a) * 2.5); }
      sfx.wave();
    }
  } else if (S.phase === 'cleared') {
    S.phaseT -= dt;
    if (S.phaseT <= 0) { if (S.wave >= WAVES.length) victory(); else showBoon(); }
  }
}
function updatePending(dt) {
  for (let i = pending.length - 1; i >= 0; i--) {
    const p = pending[i]; p.t -= dt;
    if (!S.sim) { p.ring.rotation.y += dt * 4; p.ring.scale.setScalar(p.r * (0.6 + 0.4 * Math.abs(Math.sin(p.t * 6)))); if (Math.random() < 0.3) burst(p.x + rand(-p.r, p.r) * 0.6, 0.1, p.z + rand(-p.r, p.r) * 0.6, [0xb05cff, 0x7a2cff], 1, 0.5, 0.12, 0.5, 2.5, 0); }
    if (p.t <= 0) {
      scene.remove(p.ring, p.disc); p.ring.material.dispose(); p.disc.material.dispose();
      pending.splice(i, 1);
      spawnEnemy(p.type, p.x, p.z, p.opts);
      if (!S.sim) burst(p.x, 0.4, p.z, [0xb05cff, 0xffffff], 8, 3, 0.15, 0.4, 3);
    }
  }
}
function updateTeles(dt) {
  for (let i = teles.length - 1; i >= 0; i--) {
    const t = teles[i]; t.t += dt;
    const p = Math.min(1, t.t / t.dur); t.upd(p);
    if (p >= 1) { scene.remove(t.g); t.g.traverse(o => o.material && o.material.dispose()); teles.splice(i, 1); if (t.onDone) t.onDone(); }
  }
}
function updateTimers(dt) {
  for (let i = 0; i < timers.length; i++) { const t = timers[i]; t.t -= dt; }
  const due = timers.filter(t => t.t <= 0); if (!due.length) return;
  timers = timers.filter(t => t.t > 0);
  due.forEach(t => t.fn());
}
function updateFx(dt) {
  for (let i = fxs.length - 1; i >= 0; i--) {
    const f = fxs[i]; f.t += dt;
    const p = Math.min(1, f.t / f.dur); f.upd(f.obj, p);
    if (p >= 1) { scene.remove(f.obj); f.obj.traverse(o => { if (o.material && (o.material.isMeshBasicMaterial || o.isSprite)) o.material.dispose(); }); fxs.splice(i, 1); }
  }
}

/* =========================================================
   UI
   ========================================================= */
const screens = ['title', 'boon', 'pause', 'over'];
function showScreen(id) { screens.forEach(s => { $(s).hidden = s !== id; }); }
let bannerT = 0;
function banner(title, sub, dur = 2, small = false) {
  if (S.sim) return;
  const b = $('banner');
  b.innerHTML = (title ? `<h2>${esc(title)}</h2>` : '') + (sub ? `<p>${esc(sub)}</p>` : '');
  b.className = small ? 'small show' : 'show'; bannerT = dur;
}
function toast(text, ic, color) {
  if (S.sim) return;
  const t = document.createElement('div'); t.className = 'toast';
  t.innerHTML = `<i style="color:${color || '#f2c14e'}">${icon(ic)}</i><span>${esc(text)}</span>`;
  const box = $('toasts'); box.appendChild(t);
  while (box.children.length > 4) box.firstChild.remove();
  setTimeout(() => t.classList.add('out'), 2200); setTimeout(() => t.remove(), 2700);
}
function renderSkills() {
  $('skills').innerHTML = SKILL_KEYS.filter(k => L(k)).map(k => `<div class="chip" title="${esc(SKILLS[k].name)}" style="--c:${SKILLS[k].color}">${icon(k)}<b>${L(k)}</b></div>`).join('');
}
function updateWeaponCard() {
  const { type, lvl } = P.weapon;
  $('weaponCard').innerHTML = `<i>${icon(type)}</i><div><b>${esc(WEAPONS[type].name)}</b><span>Lv ${lvl}${lvl >= W_MAX ? ' (max)' : ''}</span></div>`;
}
const hudCache = {};
function setText(id, v) { if (hudCache[id] !== v) { hudCache[id] = v; $(id).textContent = v; } }
function setW(id, v) { const s = (v * 100).toFixed(1) + '%'; if (hudCache[id] !== s) { hudCache[id] = s; $(id).style.width = s; } }
function fmtTime(t) { t = Math.floor(t); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; }
function updateHUD(dt) {
  setW('hpFill', P.hp / P.maxHp); setText('hpTxt', `${Math.ceil(P.hp)} / ${P.maxHp}`);
  setText('waveTxt', `Wave ${Math.max(1, S.wave)} / ${WAVES.length}`);
  const left = S.queue.length + pending.length + living().length + (S.bossSpawned ? 0 : 1);
  setW('waveFill', S.waveTotal ? 1 - left / S.waveTotal : 0);
  setText('leftTxt', S.phase === 'cleared' ? 'Cleared' : `${left} left`);
  setText('timeTxt', fmtTime(S.time)); setText('killTxt', `${S.kills} kills`);
  const sh = $('ward'); const showWard = L('shield') > 0; sh.hidden = !showWard;
  if (showWard) { sh.classList.toggle('ready', P.shieldReady); }
  setW('dashFill', 1 - P.dashCd / 1.1);
  const b = S.boss && !S.boss.dying ? S.boss : null;
  $('boss').hidden = !b;
  if (b) { setText('bossName', b.def.name); setW('bossFill', Math.max(0, b.hp / b.maxHp)); }
  if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) $('banner').className = ''; }
  $('hud').classList.toggle('low', P.hp / P.maxHp < 0.3);
}

function boonOptions() {
  const av = shuffle(availSkills()).slice(0, 3).map(k => ({ kind: 'skill', key: k }));
  if (P.weapon.lvl < W_MAX && (av.length < 3 || Math.random() < 0.35)) { if (av.length >= 3) av.pop(); av.push({ kind: 'temper' }); }
  while (av.length < 3) av.push({ kind: 'feast' });
  return shuffle(av);
}
function showBoon() {
  S.phase = 'boon';
  S.boonChoices = boonOptions();
  if (S.sim) return;
  $('boonCards').innerHTML = S.boonChoices.map((c, i) => {
    let name, desc, lv, color, ic;
    if (c.kind === 'skill') { const k = c.key, l = L(k); name = SKILLS[k].name; desc = SKILLS[k].desc(l + 1); lv = l ? `Lv ${l} → ${l + 1}` : 'New'; color = SKILLS[k].color; ic = k; }
    else if (c.kind === 'temper') { name = 'Temper ' + WEAPONS[P.weapon.type].name; desc = `+22% weapon damage and faster attacks (Lv ${P.weapon.lvl} → ${P.weapon.lvl + 1}).`; lv = 'Weapon'; color = '#f2c14e'; ic = 'temper'; }
    else { name = 'Feast'; desc = 'Fully restore your health.'; lv = 'Heal'; color = '#ff8fb1'; ic = 'feast'; }
    return `<button class="card" id="boon${i}" style="--c:${color}"><span class="k">${i + 1}</span><i>${icon(ic)}</i><b>${esc(name)}</b><em>${esc(lv)}</em><p>${esc(desc)}</p></button>`;
  }).join('');
  S.boonChoices.forEach((c, i) => { $('boon' + i).onclick = () => chooseBoon(i); });
  $('boonTitle').textContent = `Wave ${S.wave} cleared. Choose a boon`;
  showScreen('boon');
  setTimeout(() => $('boon0') && $('boon0').focus({ preventScroll: true }), 50);
}
function chooseBoon(i) {
  if (S.phase !== 'boon') return;
  const c = S.boonChoices[i]; if (!c) return;
  sfx.click();
  if (c.kind === 'skill') gainSkill(c.key);
  else if (c.kind === 'temper') { P.weapon.lvl = Math.min(W_MAX, P.weapon.lvl + 1); equipHeroWeapon(); updateWeaponCard(); toast(`${WEAPONS[P.weapon.type].name} Lv ${P.weapon.lvl}`, P.weapon.type); }
  else { heal(P.maxHp); sfx.heal(); }
  showScreen(null);
  nextWave();
}
function statsHTML() {
  const build = SKILL_KEYS.filter(k => L(k)).map(k => `<span class="chip" style="--c:${SKILLS[k].color}">${icon(k)}<b>${L(k)}</b></span>`).join('');
  return `<div class="stats"><div><b>${Math.min(S.wave, WAVES.length)}</b><span>wave</span></div><div><b>${S.kills}</b><span>kills</span></div><div><b>${fmtTime(S.time)}</b><span>time</span></div><div><b>${S.dmgDealt.toLocaleString()}</b><span>damage</span></div></div>
  <div class="build"><span class="chip wide">${icon(P.weapon.type)}<b>${esc(WEAPONS[P.weapon.type].name)} Lv ${P.weapon.lvl}</b></span>${build}</div>`;
}
function gameOver() {
  S.phase = 'over'; S.checkpoint = S.checkpoint || null;
  sfx.lose(); saveBest();
  const run = S.run;
  setTimeout(() => {
    if (S.phase !== 'over' || S.run !== run) return;
    $('overTitle').textContent = 'You have fallen';
    $('overSub').textContent = `The horde broke through on wave ${S.wave}.`;
    $('overStats').innerHTML = statsHTML();
    $('retryWave').hidden = !S.checkpoint || S.checkpoint.wave <= 1;
    if (S.checkpoint) $('retryWave').textContent = `Retry wave ${S.checkpoint.wave}`;
    $('over').classList.remove('win'); showScreen('over'); $('hud').hidden = true;
  }, 1100);
}
function victory() {
  S.phase = 'won'; sfx.win(); S.checkpoint = null; saveBest(true);
  for (let i = 0; i < 6; i++) later(i * 0.25, () => burst(P.x + rand(-4, 4), 3, P.z + rand(-4, 4), [0xffd166, 0xff8fb1, 0x7fd3ff, 0x7ce0a3], 30, 7, 0.18, 1.4, 8, 9));
  const run = S.run;
  setTimeout(() => {
    if (S.phase !== 'won' || S.run !== run) return;
    $('overTitle').textContent = 'The village is saved';
    $('overSub').textContent = 'All ten waves defeated, Golem King included.';
    $('overStats').innerHTML = statsHTML();
    $('retryWave').hidden = true;
    $('over').classList.add('win'); showScreen('over'); $('hud').hidden = true;
  }, 1800);
}
function togglePause(force) {
  if (!inFight()) return;
  S.paused = force ?? !S.paused;
  if (S.paused) { $('pauseBuild').innerHTML = statsHTML(); showScreen('pause'); } else showScreen(null);
}
function toTitle() {
  resetWorld(); S.run++; S.phase = 'title'; S.paused = false; $('hud').hidden = true;
  P.x = 0; P.z = 8; P.face = 0; P.moveAmt = 0; P.skills = {}; syncOrbs(); P.weapon = { type: S.startWeapon, lvl: 1 }; equipHeroWeapon();
  renderTitle(); showScreen('title');
}

/* persistence: best result + checkpoint (hot reload) */
function saveBest(won) {
  const cur = { wave: Math.min(S.wave, WAVES.length), won: !!won, kills: S.kills, time: Math.round(S.time) };
  const b = S.best;
  if (!b || cur.won > b.won || (cur.won === b.won && cur.wave > b.wave) || (won && b.won && cur.time < b.time)) S.best = cur;
  try { localStorage.setItem('lanternfall.best', JSON.stringify(S.best)); } catch (e) { /* storage unavailable */ }
}
function renderTitle() {
  const b = S.best;
  $('bestTxt').textContent = b ? (b.won ? `Best: village saved in ${fmtTime(b.time)}` : `Best: reached wave ${b.wave}`) : 'Ten waves stand between the horde and the village.';
  const cp = S.checkpoint;
  $('continueBtn').hidden = !(cp && cp.wave > 1);
  if (cp) $('continueBtn').textContent = `Continue from wave ${cp.wave}`;
  document.querySelectorAll('.wpick').forEach(b2 => b2.classList.toggle('on', b2.dataset.w === S.startWeapon));
}

/* =========================================================
   INPUT
   ========================================================= */
window.addEventListener('keydown', e => {
  audioInit();
  if (e.code === 'Escape' || e.code === 'KeyP') { togglePause(); return; }
  if (e.code === 'KeyM') { toggleMute(); return; }
  if (S.phase === 'boon' && ['Digit1', 'Digit2', 'Digit3'].includes(e.code)) { chooseBoon(+e.code.slice(-1) - 1); return; }
  if (S.phase === 'title' && e.code === 'Enter' && document.activeElement === document.body) { startRun(S.startWeapon); return; }
  if ((e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') && inFight() && !S.paused) { e.preventDefault(); tryDash(); }
  if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) { keys.add(e.code); if (inFight()) e.preventDefault(); }
});
window.addEventListener('keyup', e => keys.delete(e.code));
window.addEventListener('blur', () => { keys.clear(); joy.active = false; $('stick').hidden = true; if (inFight() && !S.sim) togglePause(true); });
document.addEventListener('visibilitychange', () => { if (document.hidden && inFight() && !S.sim) togglePause(true); });

const stick = $('stick'), knob = $('knob');
canvas.addEventListener('pointerdown', e => {
  audioInit();
  if (e.pointerType === 'mouse' || joy.active || !inFight()) return;
  joy.active = true; joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; joy.dx = joy.dy = 0;
  stick.hidden = false; stick.style.left = e.clientX + 'px'; stick.style.top = e.clientY + 'px'; knob.style.transform = 'translate(-50%,-50%)';
  try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
});
canvas.addEventListener('pointermove', e => {
  if (!joy.active || e.pointerId !== joy.id) return;
  let dx = e.clientX - joy.ox, dy = e.clientY - joy.oy; const d = Math.hypot(dx, dy), max = 48;
  if (d > max) { dx *= max / d; dy *= max / d; }
  joy.dx = dx / max; joy.dy = dy / max;
  knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
});
const endJoy = e => { if (e.pointerId !== joy.id) return; joy.active = false; joy.dx = joy.dy = 0; stick.hidden = true; };
canvas.addEventListener('pointerup', endJoy); canvas.addEventListener('pointercancel', endJoy);
$('dashBtn').addEventListener('pointerdown', e => { e.preventDefault(); audioInit(); tryDash(); });

function toggleMute() {
  AC.muted = !AC.muted;
  if (AC.master) AC.master.gain.value = AC.muted ? 0 : 0.32;
  document.querySelectorAll('.muteBtn').forEach(b => { b.textContent = AC.muted ? 'Sound off' : 'Sound on'; b.setAttribute('aria-pressed', String(!AC.muted)); });
}
document.querySelectorAll('.wpick').forEach(b => b.addEventListener('click', () => { audioInit(); sfx.click(); S.startWeapon = b.dataset.w; P.weapon = { type: b.dataset.w, lvl: 1 }; equipHeroWeapon(); renderTitle(); }));
$('startBtn').addEventListener('click', () => { audioInit(); startRun(S.startWeapon); });
$('continueBtn').addEventListener('click', () => { audioInit(); const cp = S.checkpoint; startRun(cp.weapon.type, cp); });
$('resumeBtn').addEventListener('click', () => togglePause(false));
$('restartBtn').addEventListener('click', () => { S.paused = false; startRun(S.startWeapon); });
$('quitBtn').addEventListener('click', () => toTitle());
$('pauseBtn').addEventListener('click', () => togglePause());
$('againBtn').addEventListener('click', () => startRun(S.startWeapon));
$('retryWave').addEventListener('click', () => { const cp = S.checkpoint; if (cp) startRun(cp.weapon.type, cp); });
$('titleBtn').addEventListener('click', () => toTitle());
document.querySelectorAll('.muteBtn').forEach(b => b.addEventListener('click', toggleMute));
if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');

/* =========================================================
   MAIN LOOP
   ========================================================= */
function update(dt) {
  S.titleT += dt;
  if (ferris) { ferris.rotation.x += dt * 0.15; ferris.userData.cabs.forEach(c => { c.rotation.x = -ferris.rotation.x; }); }
  waterMats.forEach((m, i) => { m.color.setHSL(0.56, 0.6, 0.6 + Math.sin(S.titleT * 1.5 + i) * 0.03); });
  if (S.phase === 'title') { animateHero(dt); return; }
  if (S.paused) return;
  if (S.phase === 'boon' || S.phase === 'over' || S.phase === 'won') {
    updateFx(dt); updateParticles(dt); updateTimers(S.phase === 'won' ? dt : 0); animateHero(dt);
    if (S.phase !== 'over') updatePickups(dt, true);
    return;
  }
  const t = S.time;
  S.time += dt;
  updateTimers(dt);
  updatePlayer(dt);
  updateSkills(dt, t);
  updatePending(dt);
  FF.t -= dt; if (FF.t <= 0) { FF.t = 0.2; ffCompute(); }
  updateEnemies(dt, t);
  updatePlayerProj(dt);
  updateEnemyProj(dt);
  updateTeles(dt);
  updatePickups(dt, S.phase === 'cleared');
  updateFlow(dt);
  if (!S.sim) { animateEnemies(dt, t); animateHero(dt); updateFx(dt); updateParticles(dt); }
  else animateEnemies(dt, t);
}
function render(dt) {
  if (S.phase === 'title') {
    const a = S.titleT * 0.08;
    camTarget.lerp(new THREE.Vector3(Math.sin(a) * 4, 0, 8 + Math.cos(a) * 2), 0.05);
  } else {
    camTarget.x = lerp(camTarget.x, P.x, 1 - Math.exp(-8 * dt));
    camTarget.z = lerp(camTarget.z, P.z, 1 - Math.exp(-8 * dt));
  }
  const portrait = camera.aspect < 0.9 ? 1.45 : camera.aspect < 1.3 ? 1.15 : 1;
  camera.position.copy(camTarget).addScaledVector(CAM_OFF, portrait);
  if (S.shake > 0) { S.shake = Math.max(0, S.shake - dt * 1.8); const k = S.shake * S.shake * 0.9; camera.position.x += rand(-k, k); camera.position.y += rand(-k, k); camera.position.z += rand(-k, k); }
  camera.lookAt(camTarget.x, 0.8, camTarget.z);
  const sx = Math.round(camTarget.x), sz = Math.round(camTarget.z);
  sun.position.set(sx + 14, 30, sz + 10); sun.target.position.set(sx, 0, sz);
  updateLabels(dt);
  if (S.phase !== 'title') updateHUD(dt);
  renderer.render(scene, camera);
}
let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  let dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
  if (S.sim) return;
  try {
    let gdt = dt;
    if (S.hitStop > 0) { S.hitStop -= dt; gdt *= 0.1; }
    update(gdt);
    render(dt);
  } catch (err) { S.errors++; console.error(err); }
}

/* boot (with hot-reload state) */
function boot(data) {
  try { const b = JSON.parse(localStorage.getItem('lanternfall.best') || 'null'); if (b) S.best = b; } catch (e) { /* storage unavailable */ }
  if (data && data.checkpoint && data.checkpoint.wave) S.checkpoint = data.checkpoint;
  if (data && data.startWeapon && WEAPONS[data.startWeapon]) S.startWeapon = data.startWeapon;
  P.weapon = { type: S.startWeapon, lvl: 1 };
  equipHeroWeapon(); renderTitle(); showScreen('title');
  $('loading').remove();
  requestAnimationFrame(t => { last = t; frame(t); });
}
window.claude?.hot?.snapshot?.(() => ({ checkpoint: S.phase === 'won' ? null : S.checkpoint, startWeapon: S.startWeapon }));
if (window.claude?.hot?.ready) window.claude.hot.ready(boot); else boot(window.claude?.hot?.data ?? {});

/* =========================================================
   QA hooks (used by the automated test harness)
   ========================================================= */
window.__game = {
  S, P, WAVES, WEAPONS, SKILLS,
  get enemies() { return enemies; }, get pickups() { return pickups; }, get pproj() { return pproj; }, get eproj() { return eproj; }, get fxs() { return fxs; }, get teles() { return teles; }, get pending() { return pending; }, get timers() { return timers; },
  sceneCount: () => scene.children.length,
  start: (w = 'sword', from) => startRun(w, from),
  sim(seconds, { bot = true, god = true, autoBoon = true, step = 1 / 60, fx = false } = {}) {
    S.bot = bot; S.god = god; S.sim = !fx;
    const steps = Math.round(seconds / step); let i = 0;
    try {
      for (; i < steps; i++) {
        if (S.phase === 'boon' && autoBoon) chooseBoon(Math.floor(Math.random() * S.boonChoices.length));
        if (S.phase === 'won' || S.phase === 'over' || S.phase === 'title') break;
        update(step);
      }
    } finally { S.sim = false; S.bot = false; }
    return { phase: S.phase, wave: S.wave, steps: i, enemies: enemies.length, hp: P.hp };
  },
  give(k, n = 1) { for (let i = 0; i < n; i++) gainSkill(k); },
  giveWeapon(type, lvl = 1) { P.weapon = { type, lvl }; equipHeroWeapon(); updateWeaponCard(); },
  dropWeapon: (type) => dropWeapon(P.x + 1.5, P.z, type),
  dropSkill: (k) => dropSkill(P.x + 1.2, P.z, k),
  spawn: (type, elite = false) => { const [x, z] = findSpawn(5, 7); return spawnEnemy(type, x, z, { elite }); },
  jumpWave(n) { S.boss = null; S.wave = n - 1; S.queue = []; pending.forEach(p => scene.remove(p.ring, p.disc)); pending = []; enemies.forEach(freeEnemy); enemies = []; nextWave(); },
  killAll() { living().forEach(e => dmgEnemy(e, 1e9, 0, 0, 1)); },
  chooseBoon, togglePause, tryDash, update, render: () => render(1 / 60), hurt: hurtPlayer,
};
