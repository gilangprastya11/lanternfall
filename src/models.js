// Characters, weapons, projectiles and pickups. Every limb is one merged mesh; every creature shares one material.
import * as THREE from 'three';
import { Kit, lit, MAT, scene } from './gfx.js';
import { glow } from './fx.js';

const TAU = Math.PI * 2;
const geos = new Map();
const geo = (key, fn) => { let g = geos.get(key); if (!g) { const K = new Kit(key.length * 7 + 3); fn(K); g = K.geo(); geos.set(key, g); } return g; };
export const pivot = (x, y, z, parent) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.order = 'YXZ'; parent.add(g); return g; };
const put = (parent, g, mat, cast = true) => { const m = new THREE.Mesh(g, mat); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; };

/* creature materials are pooled: no shader or GPU churn during a fight */
const pool = [];
export function takeMat() { const m = pool.pop() || lit({ char: true }); const u = m.userData.u; u.uFlash.value = 0; u.uDis.value = 0; u.uGlowC.value.setRGB(0, 0, 0); u.uTint.value.setRGB(1, 1, 1); return m; }
export function giveMat(m) { pool.push(m); }

const STEEL = { metal: 0.75, rough: 0.32 }, GOLD = { metal: 0.8, rough: 0.3 }, BONE = 0xeae2cc;
const spikes = (K, n, r, y, len, w, c, o = {}) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + (o.a || 0); K.cone(w, len, 5, c, Math.sin(a) * r, y, Math.cos(a) * r, { ...o, r: [Math.cos(a) * 1.57, 0, -Math.sin(a) * 1.57] }); } };

/* =========================================================
   WEAPONS — tiers: steel, frost-blue (Lv 3), sun-gold (Lv 6). They point along -y from the grip.
   ========================================================= */
function weaponGeo(type, tier) {
  const glowC = [0, 0x7fd8ff, 0xffb83d][tier], blade = [0xdfe7ee, 0xd8f0ff, 0xffeec2][tier], em = [0, 1.4, 1.7][tier], trim = [0x8a8f99, 0xc9d6e6, 0xf2c14e][tier], wrap = [0x5a3a24, 0x2f4a78, 0x7a2430][tier];
  return geo(`w-${type}-${tier}`, K => {
    switch (type) {
      case 'sword': {
        K.cyl(0.045, 0.05, 0.42, 8, wrap, 0, 0, 0); for (let i = 0; i < 5; i++) K.torus(0.052, 0.012, 0x2a1c14, 0, -0.16 + i * 0.08, 0, { r: [1.4, 0, 0], b2: 8, a: 4 });
        K.ball(0.09, trim, 0, 0.25, 0, { ...GOLD, d: 0 }); K.add(new THREE.OctahedronGeometry(0.05), tier ? glowC : 0xc0392f, 0, 0.25, 0.07, { em: 1 });
        K.plate([[-0.38, -0.02], [-0.42, 0.1], [-0.3, 0.05], [0, 0.09], [0.3, 0.05], [0.42, 0.1], [0.38, -0.02], [0.12, -0.12], [-0.12, -0.12]], 0.13, trim, 0, -0.26, 0, GOLD); K.add(new THREE.OctahedronGeometry(0.075), tier ? glowC : 0xd8433a, 0, -0.27, 0.07, { em: 1.2, rough: 0.2 });
        K.plate([[-0.115, 0], [-0.15, -0.16], [-0.125, -0.3], [-0.17, -1.35], [-0.12, -1.68], [0, -2.0], [0.12, -1.68], [0.17, -1.35], [0.125, -0.3], [0.15, -0.16], [0.115, 0]], 0.075, blade, 0, -0.34, 0, { ...STEEL, bs: 0.045, grad: 0 });
        K.box(0.075, 1.25, 0.1, tier ? glowC : 0x9aa6b2, 0, -1.08, 0, { ...(tier ? { em } : STEEL), b: 0.02, grad: 0 }); if (tier === 2) for (const s of [-1, 1]) K.plate([[0, 0], [s * 0.24, -0.12], [s * 0.05, -0.34]], 0.07, trim, s * 0.13, -0.42, 0, GOLD); break;
      }
      case 'bow': {
        const w = [0x8a5632, 0x3f6a9a, 0x9a3a2c][tier];
        for (const s of [-1, 1]) { K.tube([[0, -0.13, 0], [0, -0.14, s * 0.24], [0, -0.03, s * 0.52], [0, 0.17, s * 0.76], [0, 0.2, s * 0.92]], 0.045, w, { a: 6, seg: 12, jit: 0.08 }); K.cone(0.06, 0.2, 5, trim, 0, 0.16, s * 0.97, { r: [s * 1.2, 0, 0], ...GOLD }); K.torus(0.055, 0.02, trim, 0, -0.03, s * 0.5, { r: [0.4, 0, 0], b2: 8, ...GOLD }); K.box(0.012, 0.012, 0.93, 0xf6f0e0, 0, 0.2, s * 0.46, { em: tier ? 1.2 : 0.2, b: 0 }); if (tier) K.plate([[0, 0], [0.18, -0.16], [0.42, -0.02], [0.2, 0.03]], 0.03, glowC, 0, -0.14, s * 0.2, { r: [0, -s * Math.PI / 2, 0], em: em * 0.7, bev: 0 }); }
        K.cyl(0.058, 0.058, 0.24, 8, wrap, 0, -0.13, 0, { r: [Math.PI / 2, 0, 0] }); break;
      }
      case 'hammer': {
        K.cyl(0.05, 0.06, 1.35, 8, 0x7a4a2a, 0, -0.42, 0, { jit: 0.1 }); for (let i = 0; i < 4; i++) K.torus(0.06, 0.016, wrap, 0, 0.1 - i * 0.09, 0, { r: [1.5, 0, 0], b2: 8 }); K.ball(0.09, trim, 0, 0.28, 0, { d: 0, ...GOLD });
        K.box(0.62, 0.5, 0.5, blade, 0, -1.18, 0, { ...STEEL, b: 0.1, rough: 0.42 }); for (const s of [-1, 1]) { K.box(0.13, 0.62, 0.62, trim, s * 0.36, -1.18, 0, { ...GOLD, b: 0.07 }); K.cyl(0.2, 0.25, 0.09, 6, blade, s * 0.46, -1.18, 0, { r: [0, 0, Math.PI / 2], ...STEEL }); }
        K.cyl(0.16, 0.16, 0.54, 8, tier ? glowC : 0x5a626c, 0, -1.18, 0, { r: [Math.PI / 2, 0, 0], em, rough: 0.4 }); K.cone(0.09, 0.22, 4, trim, 0, -1.53, 0, { r: [Math.PI, 0, 0], ...GOLD }); break;
      }
      case 'daggers':
        K.cyl(0.036, 0.042, 0.22, 7, wrap, 0, 0, 0); K.ball(0.055, trim, 0, 0.13, 0, { d: 0, ...GOLD }); K.plate([[-0.17, 0.04], [0, 0.02], [0.17, 0.04], [0.12, -0.04], [-0.12, -0.04]], 0.07, trim, 0, -0.13, 0, GOLD);
        K.plate([[-0.06, 0], [-0.085, -0.2], [-0.03, -0.46], [0.07, -0.66], [0.08, -0.36], [0.055, 0]], 0.05, blade, 0, -0.17, 0, { ...STEEL, bs: 0.02 }); if (tier) K.box(0.028, 0.34, 0.07, glowC, 0.0, -0.38, 0, { em, b: 0 }); break;
      case 'staff': {
        const c = [0xff7a2a, 0xff5aa0, 0xffc83d][tier];
        K.tube([[0, 0.38, 0], [0.02, 0, 0.01], [-0.015, -0.6, 0], [0, -1.18, 0]], 0.05, 0x6b4226, { a: 6, seg: 12, jit: 0.12 }); K.torus(0.06, 0.02, trim, 0, -1.02, 0, { r: [1.57, 0, 0], b2: 8, ...GOLD }); K.torus(0.06, 0.02, trim, 0, 0.12, 0, { r: [1.57, 0, 0], b2: 8, ...GOLD });
        for (let i = 0; i < 4; i++) { const a = i / 4 * TAU, x = Math.sin(a), z = Math.cos(a); K.tube([[0, -1.12, 0], [x * 0.19, -1.27, z * 0.19], [x * 0.2, -1.5, z * 0.2], [x * 0.06, -1.76, z * 0.06]], 0.028, trim, { a: 5, seg: 8, ...GOLD }); }
        K.add(new THREE.OctahedronGeometry(0.17), c, 0, -1.48, 0, { em: 2.6, s: [1, 1.3, 1], jit: 0.2 }); break;
      }
      case 'spear':
        K.cyl(0.036, 0.042, 2.5, 7, [0x8a5a34, 0x3a5a86, 0x7a2430][tier], 0, -0.62, 0); for (let i = 0; i < 3; i++) K.torus(0.048, 0.016, trim, 0, -0.1 - i * 0.1, 0, { r: [1.57, 0, 0], b2: 8, ...GOLD }); K.cone(0.05, 0.2, 5, trim, 0, 0.72, 0, GOLD);
        K.plate([[-0.05, 0], [-0.19, -0.2], [-0.1, -0.42], [0, -0.78], [0.1, -0.42], [0.19, -0.2], [0.05, 0]], 0.07, blade, 0, -1.86, 0, { ...STEEL, bs: 0.03 }); K.box(0.045, 0.42, 0.09, tier ? glowC : 0x5ab0ff, 0, -2.2, 0, { em: tier ? em : 0.7, b: 0.01 });
        for (const s of [-1, 1]) K.plate([[0, 0], [s * 0.2, 0.05], [s * 0.26, -0.22], [s * 0.1, -0.1]], 0.05, trim, 0, -1.84, 0, GOLD); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; K.cone(0.03, 0.3, 4, 0xd8433a, Math.sin(a) * 0.06, -1.66, Math.cos(a) * 0.06, { r: [Math.cos(a) * 0.3, 0, -Math.sin(a) * 0.3] }); } break;
    }
  });
}
export const tierOf = lvl => lvl >= 6 ? 2 : lvl >= 3 ? 1 : 0;
export const TIER_COL = [0xc4e2ff, 0x8fdcff, 0xffc04d];
export function weaponMesh(type, lvl = 1) {
  const g = new THREE.Group(), t = tierOf(lvl); put(g, weaponGeo(type, t), MAT.prop);
  if (type === 'staff') { const s = glow([0xff7a2a, 0xff5aa0, 0xffc83d][t], 1.5, 0.8); s.position.y = -1.48; g.add(s); }
  return g;
}

/* =========================================================
   HERO — a lantern keeper: scarf, steel, and a light on the hip
   ========================================================= */
export function buildHero() {
  const mat = lit({ char: true }), root = new THREE.Group(); scene.add(root);
  const body = new THREE.Group(); root.add(body);
  const skin = 0xf3c9a2, red = 0xb93a2c, redD = 0x8c2620, cream = 0xf2e4c6, lea = 0x5c3a24, boot = 0x3a261a, hair = 0x6a3a20;
  const leg = s => { const p = pivot(s * 0.18, 0.84, 0, body); put(p, geo('h-th', K => K.box(0.29, 0.46, 0.32, 0x54443a, 0, -0.18, 0).box(0.33, 0.14, 0.36, red, 0, -0.02, 0)), mat); const kn = pivot(0, -0.4, 0, p); put(kn, geo('h-sh', K => K.box(0.25, 0.34, 0.28, boot, 0, -0.14, 0).box(0.31, 0.12, 0.34, lea, 0, -0.03, 0).box(0.29, 0.17, 0.45, boot, 0, -0.35, 0.07).box(0.31, 0.06, 0.48, 0x20140e, 0, -0.42, 0.07).box(0.2, 0.18, 0.08, 0xc9d1d9, 0, 0.02, 0.17, STEEL)), mat); p.userData.kn = kn; return p; };
  const legL = leg(-1), legR = leg(1);
  put(body, geo('h-torso', K => {
    K.add(new THREE.CylinderGeometry(0.4, 0.33, 0.72, 8, 1).rotateY(Math.PI / 8), red, 0, 1.26, 0, { s: [1, 1, 0.74] });
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; if (Math.cos(a) > 0.92) continue; K.box(0.27, 0.36, 0.07, i % 2 ? red : redD, Math.sin(a) * 0.36, 0.78, Math.cos(a) * 0.27, { r: [Math.cos(a) * -0.22, a * 0.9, Math.sin(a) * 0.2] }); }
    K.box(0.72, 0.13, 0.52, lea, 0, 0.94, 0); K.box(0.17, 0.17, 0.07, 0xf0c050, 0, 0.94, 0.27, GOLD); for (const s of [-1, 1]) K.box(0.16, 0.18, 0.13, 0x7a4e30, s * 0.27, 0.86, 0.24);
    K.plate([[-0.3, 0.26], [-0.33, -0.06], [-0.16, -0.28], [0.16, -0.28], [0.33, -0.06], [0.3, 0.26], [0.12, 0.2], [-0.12, 0.2]], 0.11, 0xd3dbe4, 0, 1.33, 0.27, STEEL); K.add(new THREE.OctahedronGeometry(0.085), 0xffb83d, 0, 1.33, 0.36, { em: 1.6 });
    K.box(0.1, 0.9, 0.05, lea, 0.02, 1.28, -0.28, { r: [0, 0, 0.7] });
    // scarf
    K.torus(0.25, 0.1, 0xf2b13a, 0, 1.63, 0.01, { r: [1.45, 0, 0], a: 6, b2: 12, s: [1.1, 0.95, 1], jit: 0.08 }); K.box(0.15, 0.4, 0.07, 0xf2b13a, 0.16, 1.42, 0.35, { r: [-0.12, 0, 0.12] }); K.box(0.13, 0.28, 0.06, 0xe09a2a, 0.02, 1.47, 0.36, { r: [-0.1, 0, -0.1] });
  }), mat);
  const head = pivot(0, 1.63, 0, body);
  put(head, geo('h-head', K => {
    K.box(0.6, 0.56, 0.54, skin, 0, 0.32, 0.01, { b: 0.13, grad: 0.1 }); K.box(0.09, 0.09, 0.09, 0xe8b48c, 0, 0.27, 0.29); for (const s of [-1, 1]) { K.box(0.085, 0.13, 0.04, 0x1c1410, s * 0.145, 0.33, 0.275, { b: 0.02, rough: 0.2 }); K.box(0.03, 0.035, 0.02, 0xffffff, s * 0.145 + 0.02, 0.37, 0.297, { em: 0.6, b: 0 }); K.box(0.13, 0.035, 0.04, hair, s * 0.15, 0.435, 0.28, { r: [0, 0, -s * 0.12] }); K.box(0.07, 0.03, 0.02, 0xf09a80, s * 0.21, 0.23, 0.278, { b: 0 }); K.box(0.1, 0.15, 0.13, skin, s * 0.32, 0.29, 0); }
    K.box(0.12, 0.025, 0.03, 0xa85a48, 0.01, 0.16, 0.28, { b: 0 });
    // chunky swept hair
    const h = (w, hh, d, x, y, z, r, c = hair) => K.box(w, hh, d, c, x, y, z, { r, b: 0.05, jit: 0.1 }); h(0.68, 0.26, 0.62, 0, 0.61, -0.03, [-0.08, 0, 0]); h(0.68, 0.46, 0.2, 0, 0.42, -0.27, [0.05, 0, 0]);
    h(0.26, 0.2, 0.2, -0.22, 0.56, 0.24, [0.3, 0.2, 0.35]); h(0.28, 0.22, 0.2, 0.04, 0.6, 0.27, [0.35, 0, -0.2]); h(0.22, 0.2, 0.18, 0.25, 0.54, 0.22, [0.3, -0.2, -0.5]); h(0.12, 0.3, 0.26, -0.32, 0.42, -0.08, [0, 0, 0.06]); h(0.12, 0.3, 0.26, 0.32, 0.42, -0.08, [0, 0, -0.06]); h(0.2, 0.3, 0.2, 0.05, 0.77, -0.1, [-0.7, 0, -0.3], 0x7d4828); h(0.18, 0.24, 0.18, -0.16, 0.74, -0.06, [-0.6, 0, 0.5], 0x7d4828); h(0.24, 0.24, 0.24, 0, 0.62, -0.38, [-0.6, 0, 0]);
  }), mat);
  // three-piece cape
  const cape = []; let par = pivot(0, 1.57, -0.27, body); cape.push(par);
  for (let i = 0; i < 3; i++) { const w = 0.66 + i * 0.13; put(par, geo('h-cape' + i, K => { K.box(w, 0.42, 0.055, [0xa52d23, 0x982820, 0x8a231c][i], 0, -0.19, 0, { jit: 0.03, grad: 0.12 }); if (i === 2) for (let k = 0; k < 5; k++) K.box(w / 5 - 0.012, 0.07, 0.066, 0xf2c14e, (k - 2) * w / 5, -0.36, 0, { jit: 0.05 }); }), mat); if (i < 2) { par = pivot(0, -0.38, 0, par); cape.push(par); } }
  const arm = s => {
    const a = pivot(s * 0.47, 1.5, 0, body); put(a, geo('h-ua' + s, K => { K.box(0.23, 0.38, 0.25, cream, 0, -0.16, 0); K.add(new THREE.SphereGeometry(0.25, 8, 4, 0, TAU, 0, 1.5), 0xd3dbe4, s * 0.03, 0, 0, { s: [1.05, 0.95, 1.15], ...STEEL }); K.torus(0.25, 0.03, 0xf0c050, s * 0.03, -0.01, 0, { r: [1.57, 0, 0], b2: 10, s: [1.05, 1.12, 1], ...GOLD }); }), mat);
    const f = pivot(0, -0.34, 0, a); put(f, geo('h-fa', K => K.box(0.22, 0.28, 0.24, lea, 0, -0.12, 0).box(0.255, 0.07, 0.275, 0xf0c050, 0, -0.02, 0, GOLD).box(0.2, 0.2, 0.22, skin, 0, -0.31, 0.01, { b: 0.06 }).box(0.07, 0.12, 0.08, skin, 0, -0.29, 0.13)), mat); a.userData.el = f; a.userData.hand = pivot(0, -0.33, 0, f); return a;
  };
  const armL = arm(-1), armR = arm(1);
  const lan = pivot(-0.42, 0.98, 0.06, body);
  put(lan, geo('h-lan', K => { K.box(0.15, 0.17, 0.15, 0xffc860, 0, -0.17, 0, { em: 2.2, b: 0.02 }); K.cone(0.14, 0.09, 4, 0x3a3742, 0, -0.04, 0, { r: [0, 0.785, 0], ...STEEL }); K.box(0.19, 0.035, 0.19, 0x3a3742, 0, -0.27, 0, STEEL); for (const i of [-1, 1]) for (const j of [-1, 1]) K.box(0.025, 0.2, 0.025, 0x3a3742, i * 0.08, -0.17, j * 0.08, STEEL); K.torus(0.05, 0.012, 0x3a3742, 0, 0.03, 0, { b2: 8 }); }), mat, false); const lg = glow(0xffb04a, 1.3, 0.55); lg.position.y = -0.17; lan.add(lg);
  return { root, body, legL, legR, armL, armR, head, cape, lan, lg, handL: armL.userData.hand, handR: armR.userData.hand, mat, wpn: [] };
}

/* =========================================================
   ENEMIES
   ========================================================= */
function rig(e, key, d, f) {
  const m = e.mat, body = new THREE.Group(); body.rotation.order = 'YXZ'; e.g.add(body);
  put(body, geo(key + '-t', f.torso), m);
  const legL = pivot(-d.lx, d.hip, 0, body), legR = pivot(d.lx, d.hip, 0, body); put(legL, geo(key + '-l-1', K => f.leg(K, -1)), m); put(legR, geo(key + '-l1', K => f.leg(K, 1)), m);
  const head = pivot(0, d.neck, d.nz || 0, body); put(head, geo(key + '-h', f.head), m);
  const armL = pivot(-d.ax, d.sh, 0, body), armR = pivot(d.ax, d.sh, 0, body); put(armL, geo(key + '-a-1', K => f.arm(K, -1)), m); put(armR, geo(key + '-a1', K => f.arm(K, 1)), m);
  e.parts = { body, legL, legR, armL, armR, head, k: d.k || 1, bob: d.bob || 0.06 }; return e.parts;
}
const eyes = (K, x, y, z, r, c, em, sq = 1) => { for (const s of [-1, 1]) K.box(r * 2, r * 2 * sq, r, c, s * x, y, z, { em, b: r * 0.4, jit: 0, grad: 0, rough: 0.2 }); };

export const BUILD = {
  slime(e, v) {
    const c = [[0x2f8a24, 0x86d848], [0x1a6fae, 0x52c4f0], [0x9a2f80, 0xf07cc0]][v % 3], k = 'slime' + v % 3, body = new THREE.Group(); e.g.add(body);
    put(body, geo(k, K => {
      const g = new THREE.IcosahedronGeometry(0.6, 4), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), a = Math.atan2(p.getX(i), p.getZ(i)), w = y < 0 ? 1 + 0.14 * (-y / 0.6) + Math.max(0, -y - 0.25) * 0.28 * Math.sin(a * 6) : 1; p.setXYZ(i, p.getX(i) * w, Math.max(y * 0.9, -0.4), p.getZ(i) * w); } g.computeVertexNormals();
      K.add(g, c[0], 0, 0.4, 0, { smooth: true, top: c[1], rough: 0.12, jit: 0, em: 0.12, grad: 0.1 });
      for (const [x, y, z, r] of [[0.3, 0.72, 0.28, 0.055], [-0.34, 0.5, 0.34, 0.04], [0.42, 0.45, 0.24, 0.035]]) K.ball(r, 0xffffff, x, y, z, { smooth: true, em: 0.3, rough: 0.1 });
      for (const s of [-1, 1]) { K.ball(0.085, 0x171420, s * 0.18, 0.52, 0.535, { smooth: true, s: [0.85, 1.25, 0.5], rough: 0.1, d: 2 }); K.ball(0.028, 0xffffff, s * 0.18 + 0.03, 0.57, 0.58, { em: 1 }); K.ball(0.05, 0xff8aa0, s * 0.33, 0.42, 0.5, { s: [1.2, 0.6, 0.4], em: 0.1 }); }
      K.torus(0.06, 0.02, 0x171420, 0, 0.42, 0.59, { r: [-0.1, 0, Math.PI], arc: Math.PI, b2: 7 });
      K.tube([[0, 0.92, 0], [0.02, 1.05, 0.02], [0.1, 1.14, 0.04]], 0.025, 0x4a7a2a, { a: 5 }); K.plate([[0, 0], [0.1, 0.09], [0.26, 0.06], [0.14, -0.05]], 0.03, 0x7fc04a, 0.08, 1.12, 0.03);
    }), e.mat); e.parts = { body, head: null };
  },
  goblin(e, v) {
    const s = 0x7dbb45, sd = 0x5a9432, helm = v % 2 === 1, k = 'gob' + v % 2;
    rig(e, k, { hip: 0.5, lx: 0.16, neck: 1.06, ax: 0.36, sh: 0.98, k: 0.8 }, {
      torso: K => { K.add(new THREE.CylinderGeometry(0.27, 0.33, 0.58, 8), 0x8a5a36, 0, 0.78, 0, { s: [1, 1, 0.78], jit: 0.08 }); K.box(0.2, 0.42, 0.08, s, 0, 0.84, 0.23); for (let i = 0; i < 3; i++) K.box(0.26, 0.03, 0.03, 0x4a2f1c, 0, 0.72 + i * 0.11, 0.285, { r: [0, 0, i % 2 ? 0.3 : -0.3] }); K.box(0.62, 0.11, 0.5, 0x4a2f1c, 0, 0.55, 0); K.box(0.13, 0.13, 0.06, 0xd8a840, 0, 0.55, 0.26, GOLD); K.box(0.26, 0.3, 0.05, 0x9a3a2c, 0, 0.38, 0.24, { r: [-0.08, 0, 0.03] }); K.box(0.32, 0.28, 0.05, 0x9a3a2c, 0, 0.4, -0.23, { r: [0.1, 0, 0] }); K.box(0.16, 0.2, 0.14, 0x6a4426, 0.3, 0.47, 0.08); },
      leg: K => K.box(0.18, 0.32, 0.2, s, 0, -0.13, 0).box(0.21, 0.1, 0.23, 0x5a3a24, 0, -0.2, 0).box(0.21, 0.15, 0.34, 0x4a2f1c, 0, -0.42, 0.06).box(0.07, 0.07, 0.1, 0x7dbb45, 0, -0.44, 0.25),
      arm: (K, sd1) => { K.box(0.16, 0.3, 0.18, s, 0, -0.12, 0); K.box(0.19, 0.2, 0.2, 0x6a4426, 0, -0.34, 0); K.box(0.18, 0.15, 0.18, s, 0, -0.48, 0.01, { b: 0.05 }); if (sd1 > 0) { K.box(0.3, 0.13, 0.3, 0x8a8f99, 0.03, 0.04, 0, STEEL); K.cone(0.06, 0.2, 5, BONE, 0.1, 0.18, 0, { r: [0, 0, -0.4] }); if (helm) { K.cyl(0.04, 0.045, 0.34, 7, 0x4a2f1c, 0, -0.5, 0.12, { r: [1.2, 0, 0] }); K.plate([[-0.03, 0], [-0.06, 0.62], [0.12, 0.7], [0.17, 0.3], [0.1, 0]], 0.05, 0xb8c0ca, 0, -0.42, 0.28, { r: [1.2, 0, 0], ...STEEL }); } else { K.cyl(0.13, 0.05, 0.85, 7, 0x7a4c2a, 0, -0.38, 0.38, { r: [1.2, 0, 0], jit: 0.12 }); for (let i = 0; i < 5; i++) { const a = i * 1.3; K.cone(0.03, 0.12, 4, 0xc9c1b2, Math.sin(a) * 0.13, -0.29 + Math.cos(a) * 0.12, 0.6 + (i % 2) * 0.12, { r: [Math.cos(a) * 0.3, 0, -a], ...STEEL }); } } } },
      head: K => { K.box(0.56, 0.44, 0.46, s, 0, 0.21, 0.03, { b: 0.12, top: 0x93cc55 }); K.box(0.4, 0.14, 0.4, sd, 0, 0.04, 0.07); K.cone(0.075, 0.24, 5, 0x6aa53a, 0, 0.2, 0.34, { r: [1.75, 0, 0] });
        for (const i of [-1, 1]) { K.plate([[0, -0.1], [i * 0.5, 0.17], [i * 0.1, 0.13], [0, 0.1]], 0.05, s, i * 0.25, 0.23, 0, { r: [0, i * 0.35, 0] }); K.plate([[0, -0.05], [i * 0.34, 0.1], [i * 0.06, 0.07]], 0.03, 0xd8907a, i * 0.27, 0.24, 0.03, { r: [0, i * 0.35, 0] }); K.box(0.17, 0.05, 0.08, sd, i * 0.13, 0.34, 0.26, { r: [0, 0, i * 0.35] }); K.cone(0.03, 0.1, 4, BONE, i * 0.11, 0.1, 0.29); }
        eyes(K, 0.13, 0.26, 0.255, 0.05, 0xffd23d, 1.5, 0.8); for (const i of [-1, 1]) K.box(0.03, 0.06, 0.02, 0x1a1208, i * 0.12, 0.26, 0.285, { b: 0 }); K.box(0.28, 0.035, 0.03, 0x2a2010, 0, 0.09, 0.275, { b: 0 });
        if (helm) { K.add(new THREE.SphereGeometry(0.34, 9, 4, 0, TAU, 0, 1.45), 0x8f98a4, 0, 0.33, 0.01, { s: [1, 0.8, 0.88], ...STEEL }); K.torus(0.335, 0.04, 0x6a4426, 0, 0.35, 0.01, { r: [1.57, 0, 0], s: [1, 0.88, 1], b2: 12 }); K.cone(0.05, 0.2, 5, 0xd8a840, 0, 0.67, 0, GOLD); } else for (let i = 0; i < 4; i++) K.cone(0.05, 0.2 + (i % 2) * 0.07, 4, 0x2a1c18, (i - 1.5) * 0.07, 0.47, -0.04 - i * 0.03, { r: [-0.4, 0, (1.5 - i) * 0.25] }); },
    });
  },
  bat(e) {
    const m = e.mat, body = new THREE.Group(); body.position.y = 1.3; e.g.add(body);
    put(body, geo('bat-b', K => { K.ball(0.32, 0x4a3468, 0, 0, 0, { s: [1, 0.95, 1.05], top: 0x7a5aa8, jit: 0.12 }); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; K.cone(0.09, 0.22, 4, 0x8a6ab8, Math.sin(a) * 0.23, -0.05, 0.12 + Math.cos(a) * 0.16, { r: [2.6, a, 0] }); }
      for (const s of [-1, 1]) { K.plate([[-0.08, 0], [s * 0.07, 0.34], [0.08, 0]], 0.05, 0x5a4080, s * 0.16, 0.22, 0, { r: [0, s * 0.3, -s * 0.2] }); K.plate([[-0.04, 0], [s * 0.04, 0.22], [0.04, 0]], 0.03, 0xe08aa8, s * 0.165, 0.25, 0.03, { r: [0, s * 0.3, -s * 0.2] }); K.cone(0.028, 0.12, 4, 0xffffff, s * 0.06, -0.1, 0.34, { r: [Math.PI, 0, 0] }); K.cone(0.03, 0.12, 4, 0x2a1c3a, s * 0.1, -0.33, 0, { r: [Math.PI, 0, 0] }); } K.box(0.09, 0.06, 0.05, 0xe08aa8, 0, 0.0, 0.35); eyes(K, 0.115, 0.08, 0.3, 0.05, 0xff3a2a, 3); }), m);
    const wing = s => { const w = pivot(s * 0.24, 0.05, 0, body); put(w, geo('bat-w' + s, K => { K.plate([[0, 0.13], [s * 0.5, 0.3], [s * 0.5, -0.2], [s * 0.3, -0.08], [0, -0.22]], 0.03, 0x8a5aa0, 0, 0, 0, { r: [-1.57, 0, 0], bev: 0, top: 0x5a3a78 }); K.cyl(0.022, 0.032, 0.55, 5, 0x3a2852, s * 0.26, 0.01, -0.21, { r: [0, s * 0.33, 1.57] }); }), m); const o = pivot(s * 0.5, 0, 0, w); put(o, geo('bat-o' + s, K => { K.plate([[0, 0.3], [s * 0.3, 0.32], [s * 0.72, -0.12], [s * 0.42, -0.04], [s * 0.3, -0.28], [s * 0.14, -0.1], [0, -0.2]], 0.03, 0x9a68b0, 0, 0, 0, { r: [-1.57, 0, 0], bev: 0 }); K.cyl(0.012, 0.025, 0.78, 5, 0x3a2852, s * 0.36, 0.01, -0.1, { r: [0, -s * 0.5, 1.57] }); K.cone(0.03, 0.12, 4, BONE, 0, 0.03, -0.35, { r: [-1.57, 0, 0] }); }), m); w.userData.o = o; return w; };
    e.parts = { body, wl: wing(-1), wr: wing(1) };
  },
  archer(e) {
    const b = BONE, bd = 0xcdc3a8;
    rig(e, 'skel', { hip: 0.66, lx: 0.14, neck: 1.28, ax: 0.35, sh: 1.2, k: 0.85 }, {
      torso: K => { K.cyl(0.055, 0.06, 0.62, 6, bd, 0, 0.94, -0.04); for (let i = 0; i < 4; i++) K.torus(0.24 - i * 0.025, 0.036, b, 0, 1.17 - i * 0.11, 0.01, { r: [1.5, 0, 0], s: [1, 0.72, 1], a: 4, b2: 10 }); K.box(0.07, 0.36, 0.05, b, 0, 1.03, 0.17); K.box(0.36, 0.13, 0.22, bd, 0, 0.66, 0); K.box(0.42, 0.09, 0.3, 0x5a3a24, 0, 0.7, 0); K.box(0.22, 0.32, 0.04, 0x3a5a6a, 0, 0.52, 0.15, { r: [-0.06, 0, 0] }); K.box(0.26, 0.32, 0.04, 0x3a5a6a, 0, 0.52, -0.14, { r: [0.08, 0, 0] });
        K.torus(0.24, 0.1, 0x3f6a7c, 0, 1.27, 0, { r: [1.5, 0, 0], b2: 10, a: 5, jit: 0.12 }); K.cyl(0.11, 0.09, 0.56, 7, 0x6a4226, 0.14, 1.06, -0.26, { r: [0.15, 0, -0.35] }); for (let i = 0; i < 4; i++) K.cone(0.04, 0.16, 3, i % 2 ? 0xd8433a : 0xf4efe4, 0.2 + i * 0.045, 1.42, -0.3 + (i % 2) * 0.07, { r: [0, 0, Math.PI - 0.35] }); },
      leg: K => K.cyl(0.05, 0.06, 0.34, 6, b, 0, -0.14, 0).ball(0.075, bd, 0, -0.32, 0.02, { d: 0 }).cyl(0.045, 0.05, 0.28, 6, b, 0, -0.46, 0).box(0.14, 0.09, 0.28, bd, 0, -0.61, 0.05),
      arm: (K, s) => { K.ball(0.1, bd, 0, 0, 0, { d: 0 }); K.cyl(0.045, 0.05, 0.28, 6, b, 0, -0.15, 0); K.ball(0.06, bd, 0, -0.3, 0, { d: 0 }); K.cyl(0.04, 0.045, 0.26, 6, b, 0, -0.42, 0); K.box(0.11, 0.12, 0.12, b, 0, -0.57, 0); if (s < 0) { K.box(0.13, 0.17, 0.14, 0x5a3a24, 0, -0.42, 0); for (const q of [-1, 1]) { K.tube([[0, -0.66, 0], [0, -0.66, q * 0.2], [0, -0.55, q * 0.46], [0, -0.38, q * 0.62]], 0.035, 0x5a3a28, { a: 5, seg: 9 }); K.box(0.012, 0.012, 0.62, 0xe8e0d0, 0, -0.38, q * 0.31, { b: 0 }); } } },
      head: K => { K.box(0.46, 0.36, 0.44, b, 0, 0.27, 0.02, { b: 0.11 }); K.box(0.3, 0.15, 0.3, b, 0, 0.08, 0.07); for (let i = 0; i < 4; i++) K.box(0.045, 0.06, 0.03, 0xffffff, (i - 1.5) * 0.06, 0.09, 0.225, { b: 0 }); for (const s of [-1, 1]) K.box(0.13, 0.13, 0.05, 0x1a1420, s * 0.105, 0.26, 0.228, { b: 0.02 }); eyes(K, 0.105, 0.26, 0.245, 0.032, 0x63e4ff, 4); K.box(0.05, 0.07, 0.03, 0x1a1420, 0, 0.17, 0.235, { b: 0 });
        K.add(new THREE.SphereGeometry(0.34, 9, 5, 0, TAU, 0, 1.75), 0x3f6a7c, 0, 0.27, -0.05, { s: [1, 1, 1], jit: 0.08, r: [-0.42, 0, 0] }); K.cone(0.16, 0.36, 6, 0x35596a, 0, 0.42, -0.36, { r: [-2.0, 0, 0] }); },
    });
  },
  brute(e) {
    const s = 0x6f9058, sd = 0x547040, ir = 0x7c838f;
    rig(e, 'brute', { hip: 0.86, lx: 0.34, neck: 2.05, nz: 0.18, ax: 0.8, sh: 1.86, k: 1.35, bob: 0.1 }, {
      torso: K => { K.add(new THREE.CylinderGeometry(0.72, 0.5, 1.1, 9), s, 0, 1.46, 0, { s: [1, 1, 0.74], top: 0x86a868 }); K.ball(0.5, s, 0, 1.22, 0.14, { s: [1.02, 0.85, 0.9] }); K.box(1.1, 0.24, 0.82, 0x4a2f1c, 0, 0.94, 0.02); K.box(0.34, 0.32, 0.12, BONE, 0, 0.95, 0.45); for (const q of [-1, 1]) K.box(0.08, 0.09, 0.05, 0x1a1208, q * 0.08, 0.98, 0.52, { b: 0 }); for (let i = 0; i < 5; i++) K.box(0.24, 0.46, 0.07, i % 2 ? 0x7a4a2c : 0x8a5836, (i - 2) * 0.22, 0.68, 0.36 - Math.abs(i - 2) * 0.05, { r: [-0.1, 0, 0] }); K.box(0.8, 0.5, 0.08, 0x6a4026, 0, 0.7, -0.36, { r: [0.12, 0, 0] });
        K.box(0.14, 1.35, 0.08, 0x4a2f1c, -0.02, 1.5, 0.52, { r: [-0.1, 0, 0.7] }); K.plate([[-0.3, 0.22], [-0.34, -0.12], [0, -0.3], [0.34, -0.12], [0.3, 0.22]], 0.12, ir, 0, 1.68, 0.53, { r: [-0.18, 0, 0], ...STEEL, rough: 0.5 }); for (let i = 0; i < 4; i++) K.box(0.05, 0.14, 0.05, 0xb03a2c, (i - 1.5) * 0.1, 1.24, 0.6, { b: 0 }); },
      leg: K => K.box(0.4, 0.5, 0.44, 0x5a4030, 0, -0.18, 0).box(0.36, 0.3, 0.38, sd, 0, -0.44, 0).box(0.44, 0.3, 0.6, 0x3a281c, 0, -0.71, 0.08).box(0.3, 0.26, 0.1, ir, 0, -0.42, 0.21, STEEL),
      arm: (K, q) => { K.ball(0.36, s, 0, -0.05, 0); K.box(0.36, 0.55, 0.4, s, 0, -0.4, 0, { b: 0.1 }); K.box(0.42, 0.5, 0.46, 0x5a3a26, 0, -0.82, 0, { b: 0.1 }); K.box(0.46, 0.08, 0.5, ir, 0, -0.68, 0, STEEL); K.box(0.46, 0.08, 0.5, ir, 0, -0.96, 0, STEEL); K.box(0.38, 0.32, 0.4, s, 0, -1.16, 0.02, { b: 0.1 });
        K.add(new THREE.SphereGeometry(0.47, 8, 4, 0, TAU, 0, 1.4), ir, q * 0.06, 0.02, 0, { ...STEEL, rough: 0.5 }); for (let i = 0; i < 3; i++) K.cone(0.09, 0.34, 5, BONE, q * (0.1 + i * 0.14), 0.52 - i * 0.13, 0, { r: [0, 0, -q * (0.2 + i * 0.35)] });
        if (q > 0) { K.cyl(0.055, 0.065, 1.9, 7, 0x6a4226, 0, -1.14, 0.42, { r: [1.25, 0, 0], jit: 0.1 }); for (const w of [-1, 1]) K.plate([[0.06, -0.14], [w * 0.55, -0.46], [w * 0.66, 0], [w * 0.55, 0.46], [0.06, 0.14]].map(p => [p[0] * (p[0] === 0.06 ? w : 1), p[1]]), 0.11, 0xaab2bd, 0, -0.93, 1.12, { r: [1.25, 0, 0], ...STEEL, bs: 0.05 }); K.box(0.2, 0.4, 0.22, ir, 0, -0.93, 1.12, { r: [1.25, 0, 0], ...STEEL }); } },
      head: K => { K.box(0.6, 0.5, 0.56, s, 0, 0.18, 0.12, { b: 0.13, top: 0x86a868 }); K.box(0.54, 0.24, 0.5, sd, 0, 0.0, 0.2, { b: 0.08 }); K.box(0.56, 0.12, 0.16, sd, 0, 0.3, 0.38); eyes(K, 0.14, 0.22, 0.41, 0.045, 0xffa03a, 3, 0.7); K.box(0.15, 0.13, 0.12, sd, 0, 0.13, 0.43); for (const q of [-1, 1]) { K.cone(0.065, 0.3, 5, BONE, q * 0.17, 0.12, 0.46, { r: [0.15, 0, -q * 0.12] }); K.plate([[0, -0.08], [q * 0.28, 0.1], [0, 0.1]], 0.06, s, q * 0.29, 0.22, 0.08); } K.torus(0.05, 0.016, 0xd8a840, 0, 0.06, 0.5, { b2: 8, ...GOLD }); for (let i = 0; i < 4; i++) K.box(0.13, 0.26 - i * 0.03, 0.16, 0x2a1a16, 0, 0.52 - i * 0.08, 0.14 - i * 0.15, { r: [-0.3 - i * 0.3, 0, 0] }); },
    });
  },
  ogre(e) {
    const s = 0xb8764e, sd = 0x935636;
    const p = rig(e, 'ogre', { hip: 1.4, lx: 0.58, neck: 3.42, nz: 0.35, ax: 1.35, sh: 3.12, k: 2.3, bob: 0.13 }, {
      torso: K => { K.add(new THREE.CylinderGeometry(1.2, 0.98, 1.75, 10), s, 0, 2.45, 0, { s: [1, 1, 0.8], top: 0xcf9064 }); K.ball(1.05, 0xc68a60, 0, 2.05, 0.3, { d: 2, s: [1.02, 0.86, 0.9], jit: 0.05 }); K.ball(0.07, sd, 0, 1.95, 1.24, { d: 0 });
        for (let i = 0; i < 3; i++) for (const q of [-1, 1]) K.box(0.4, 0.08, 0.05, 0xd8433a, q * 0.62, 2.85 - i * 0.17, 0.86 - i * -0.05, { r: [-0.1, q * 0.5, q * 0.25], b: 0 }); K.box(2.05, 0.36, 1.66, 0x4a2c1a, 0, 1.45, 0.08, { b: 0.1 }); K.cyl(0.3, 0.3, 0.14, 8, 0xe8b440, 0, 1.45, 0.96, { r: [1.57, 0, 0], ...GOLD }); K.ball(0.13, 0xd8332a, 0, 1.45, 1.04, { d: 0, em: 0.8 });
        for (let i = 0; i < 7; i++) K.box(0.36, 0.8, 0.12, i % 2 ? 0x7a4428 : 0x633620, (i - 3) * 0.31, 0.98, 0.78 - Math.abs(i - 3) * 0.1, { r: [-0.08, 0, (i - 3) * -0.03] }); K.box(1.7, 0.9, 0.14, 0x633620, 0, 1.0, -0.72, { r: [0.1, 0, 0] });
        for (let i = 0; i < 15; i++) { const a = i / 15 * TAU; K.cone(0.3, 0.62, 5, i % 2 ? 0x5a4334 : 0x6e5340, Math.sin(a) * 0.98, 3.2, Math.cos(a) * 0.72 - 0.05, { r: [2.55 * Math.cos(a) || 0.01, 0, -2.55 * Math.sin(a)].map((q, j) => j === 1 ? 0 : q), jit: 0.15 }); }
        K.box(1.5, 1.9, 0.14, 0x8c2620, 0, 2.2, -1.0, { r: [0.14, 0, 0], jit: 0.05 }); for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.34; K.ball(i === 2 ? 0.17 : 0.13, BONE, Math.sin(a) * 1.0, 2.82 - Math.cos(a) * 0.14, Math.cos(a) * 0.98 + 0.05, { d: 0 }); } },
      leg: K => K.box(0.72, 0.8, 0.8, s, 0, -0.32, 0, { b: 0.16 }).box(0.78, 0.4, 0.84, 0x4a2c1a, 0, -0.78, 0, { b: 0.1 }).box(0.8, 0.12, 0.88, 0xe8b440, 0, -0.62, 0, GOLD).box(0.8, 0.36, 1.12, s, 0, -1.2, 0.16, { b: 0.12 }).box(0.2, 0.16, 0.12, BONE, -0.25, -1.26, 0.72).box(0.2, 0.16, 0.12, BONE, 0.02, -1.26, 0.74).box(0.18, 0.16, 0.12, BONE, 0.27, -1.26, 0.7),
      arm: (K, q) => { K.ball(0.62, s, 0, -0.05, 0, { d: 1 }); K.box(0.62, 0.9, 0.68, s, 0, -0.7, 0, { b: 0.16 }); K.box(0.72, 0.78, 0.78, 0x5a3420, 0, -1.4, 0, { b: 0.14 }); for (const y of [-1.12, -1.68]) K.box(0.78, 0.12, 0.84, 0xe8b440, 0, y, 0, GOLD); spikes(K, 6, 0.46, -1.4, 0.24, 0.08, 0xc9c1b2, STEEL); K.box(0.66, 0.54, 0.7, s, 0, -1.98, 0.03, { b: 0.16 }); if (q < 0) { K.add(new THREE.SphereGeometry(0.72, 8, 4, 0, TAU, 0, 1.4), 0x6a727e, -0.08, 0.02, 0, { ...STEEL, rough: 0.5 }); for (let i = 0; i < 3; i++) K.cone(0.14, 0.55, 5, BONE, -0.15 - i * 0.2, 0.8 - i * 0.2, 0, { r: [0, 0, 0.2 + i * 0.35] }); }
        if (q > 0) { K.cyl(0.34, 0.12, 3.0, 8, 0x6a4428, 0, -1.6, 1.15, { r: [1.3, 0, 0], jit: 0.12 }); const c = (t, a) => [Math.sin(a) * 0.36, -1.98 + t * 0.268 + Math.cos(a) * 0.35, t * 0.964]; for (const t of [1.5, 2.25]) K.torus(0.32, 0.07, 0x5a626e, 0, -1.98 + t * 0.268, t * 0.964, { r: [-0.27, 0, 0], b2: 10, ...STEEL }); for (let i = 0; i < 12; i++) { const a = i * 2.4, t = 1.35 + (i % 4) * 0.34, k = c(t, a); K.cone(0.09, 0.4, 5, 0xd8d0c0, ...k, { r: [Math.cos(a) * 0.27, 0, -a], ...STEEL }); } } },
      head: K => { K.box(1.12, 0.94, 0.98, s, 0, 0.42, 0.08, { b: 0.22, top: 0xcf9064 }); K.box(1.02, 0.42, 0.9, sd, 0, 0.1, 0.24, { b: 0.15 }); K.box(0.98, 0.18, 0.24, sd, 0, 0.62, 0.52); eyes(K, 0.25, 0.48, 0.57, 0.075, 0xffc23d, 3.5, 0.75); K.box(0.32, 0.28, 0.28, sd, 0, 0.36, 0.64, { b: 0.09 }); K.torus(0.1, 0.03, 0xe8b440, 0, 0.2, 0.77, { b2: 10, ...GOLD }); K.box(0.66, 0.06, 0.05, 0x3a1c14, 0, 0.12, 0.69, { b: 0 }); for (const q of [-1, 1]) { K.cone(0.12, 0.56, 6, BONE, q * 0.34, 0.3, 0.68, { r: [0.1, 0, -q * 0.15] }); K.plate([[0, -0.16], [q * 0.5, 0.12], [0.02 * q, 0.2]], 0.1, s, q * 0.53, 0.44, 0.02); K.torus(0.09, 0.025, 0xe8b440, q * 0.82, 0.42, 0.02, { b2: 8, ...GOLD }); }
        K.cyl(0.56, 0.52, 0.24, 10, 0xe8b440, 0, 0.96, 0.05, GOLD); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; K.cone(0.13, 0.42, 4, 0xf2c860, Math.sin(a) * 0.5, 1.24, 0.05 + Math.cos(a) * 0.5, GOLD); K.ball(0.07, i % 2 ? 0xd8332a : 0x3fa0e8, Math.sin(a + 0.39) * 0.55, 0.97, 0.05 + Math.cos(a + 0.39) * 0.55, { d: 0, em: 1 }); } },
    }); void p;
  },
  golem(e) {
    const r1 = 0x868ca0, r2 = 0x6a7086, r3 = 0x9ea4b6, moss = 0x6a9f3e, C = 0x4fe4ff;
    const p = rig(e, 'golem', { hip: 1.75, lx: 0.85, neck: 4.7, nz: 0.45, ax: 2.05, sh: 4.25, k: 3, bob: 0.1 }, {
      torso: K => { K.rock(1.55, r1, 0, 3.55, 0, { s: [1.18, 0.92, 0.86], jit: 0.05, top: r3 }); K.rock(1.0, r2, 0, 2.3, 0, { s: [1.15, 0.8, 0.9] }); K.rock(0.7, r1, -0.95, 3.95, 0.3, {}); K.rock(0.7, r1, 0.95, 3.95, 0.3, {}); K.rock(0.45, r2, -0.55, 2.75, 0.72, {}); K.rock(0.45, r2, 0.55, 2.75, 0.72, {}); K.rock(0.8, r2, 0, 3.9, -0.9, {});
        for (const [x, y, z, a, l] of [[-0.62, 3.35, 1.16, 0.7, 0.7], [0.62, 3.35, 1.16, -0.7, 0.7], [-0.5, 3.95, 1.1, -0.6, 0.6], [0.5, 3.95, 1.1, 0.6, 0.6], [0, 2.9, 1.12, 0, 0.6], [-0.3, 2.35, 0.95, 0.4, 0.5], [0.34, 2.3, 0.95, -0.5, 0.5]]) K.box(0.09, l, 0.1, C, x, y, z, { r: [0, 0, a], em: 1.7, b: 0, jit: 0, grad: 0 });
        for (const [x, y, z, q] of [[-0.8, 4.65, -0.1, 0.8], [0.7, 4.7, -0.2, 0.75], [0, 4.6, -0.6, 0.8], [-0.4, 2.9, 0.95, 0.25]]) K.ball(q, moss, x, y, z, { s: [1, 0.3, 0.8], top: 0x9ac850, jit: 0.15 }); for (let i = 0; i < 5; i++) K.cone(0.16 + (i % 2) * 0.08, 1.0 + (i % 3) * 0.35, 5, C, (i - 2) * 0.42, 4.75, -0.95, { r: [-0.55, 0, -(i - 2) * 0.24], em: 0.7, top: 0xd8fbff, rough: 0.2 }); K.torus(0.62, 0.1, r2, 0, 3.62, 1.14, { b2: 8, r: [-0.05, 0, 0.4] }); },
      leg: K => { K.rock(0.72, r2, 0, -0.35, 0, { s: [0.95, 1.1, 0.95] }); K.rock(0.66, r1, 0, -1.0, 0.04, { s: [1, 0.9, 1] }); K.box(1.25, 0.52, 1.5, r2, 0, -1.5, 0.14, { b: 0.14 }); K.box(0.08, 0.5, 0.08, C, 0.1, -0.7, 0.68, { r: [0, 0, 0.4], em: 1.7, b: 0 }); K.ball(0.35, moss, 0.2, -1.22, 0.4, { s: [1.2, 0.3, 1] }); },
      arm: (K, q) => { K.rock(0.98, r1, q * 0.1, 0.1, 0, { top: r3 }); K.ball(0.8, moss, q * 0.1, 0.85, 0, { s: [1, 0.3, 0.9], top: 0x9ac850, jit: 0.15 }); K.rock(0.6, r2, q * 0.08, -0.95, 0, { s: [0.95, 1.15, 0.95] }); K.rock(0.82, r1, q * 0.08, -1.95, 0.05, { s: [0.95, 1.1, 1] }); K.box(1.25, 0.95, 1.2, r2, q * 0.08, -2.85, 0.1, { b: 0.24 }); for (let i = 0; i < 3; i++) K.box(0.36, 0.42, 0.42, r1, q * 0.08 + (i - 1) * 0.4, -3.2, 0.5, { b: 0.1 }); K.torus(0.74, 0.1, C, q * 0.08, -2.36, 0.08, { r: [1.57, 0, 0], b2: 9, em: 1.4, a: 4 }); for (let i = 0; i < 3; i++) K.cone(0.15, 0.7 - i * 0.12, 5, C, q * (0.5 + i * 0.24), 0.9 - i * 0.3, -0.1, { r: [0, 0, -q * (0.3 + i * 0.3)], em: 0.7, top: 0xd8fbff, rough: 0.2 }); },
      head: K => { K.box(1.35, 1.1, 1.15, r1, 0, 0.42, 0.12, { b: 0.24, top: r3 }); K.box(1.1, 0.4, 0.5, r2, 0, 0.02, 0.6, { b: 0.1 }); K.box(1.3, 0.28, 0.34, r2, 0, 0.78, 0.62, { b: 0.08 }); eyes(K, 0.32, 0.5, 0.69, 0.1, C, 3, 0.75); K.box(0.07, 0.34, 0.05, C, 0, 0.92, 0.8, { em: 1.7, b: 0 }); for (let i = 0; i < 5; i++) K.cone(0.15, 0.62 + (i === 2 ? 0.4 : 0), 5, C, (i - 2) * 0.28, 1.2, 0.05, { r: [0, 0, -(i - 2) * 0.2], em: 0.8, top: 0xe0fcff, rough: 0.2 }); K.ball(0.5, moss, -0.3, 0.98, -0.1, { s: [1.2, 0.3, 1] }); },
    });
    const core = pivot(0, 3.62, 1.16, p.body); put(core, geo('core', K => K.add(new THREE.OctahedronGeometry(0.42), 0x9ff6ff, 0, 0, 0, { em: 2.2, jit: 0.25, rough: 0.15 })), e.mat, false); const gl = glow(0x4fe0ff, 3.6, 0.4); core.add(gl); p.core = core;
    const orbit = pivot(0, 3.2, 0, p.body); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, m = put(orbit, geo('gr' + i % 3, K => K.rock(0.28 + (i % 3) * 0.08, r1, 0, 0, 0)), e.mat); m.position.set(Math.sin(a) * 3.1, Math.sin(i * 2.4) * 0.9, Math.cos(a) * 3.1); m.rotation.set(i, i * 2, 0); } p.orbit = orbit;
  },
};

/* =========================================================
   DRAGON PET
   ========================================================= */
export function buildDragon() {
  const mat = lit({ char: true }), g = new THREE.Group(); g.visible = false; scene.add(g);
  const body = new THREE.Group(); g.add(body); const c = 0x8a48dc, cl = 0xb47cff, bl = 0xf6d27a;
  put(body, geo('d-b', K => { K.ball(0.32, c, 0, 0, 0, { s: [0.9, 0.95, 1.2], top: cl }); K.ball(0.27, bl, 0, -0.09, 0.06, { s: [0.85, 0.85, 1.15] }); K.cyl(0.13, 0.19, 0.32, 7, c, 0, 0.2, 0.3, { r: [0.75, 0, 0], top: cl }); for (let i = 0; i < 4; i++) K.cone(0.055, 0.17, 4, 0xffb03a, 0, 0.32 - i * 0.025, 0.14 - i * 0.14, { r: [-0.4, 0, 0], em: 0.5 }); for (const s of [-1, 1]) { K.ball(0.12, c, s * 0.19, -0.2, 0.16, { s: [0.8, 1.1, 1] }); K.ball(0.14, c, s * 0.2, -0.18, -0.18, { s: [0.8, 1.1, 1.1] }); for (const z of [0.2, -0.13]) K.cone(0.035, 0.1, 4, BONE, s * 0.2, -0.33, z + 0.06, { r: [2, 0, 0] }); } }), mat);
  const head = pivot(0, 0.32, 0.44, body);
  put(head, geo('d-h', K => { K.box(0.4, 0.33, 0.38, c, 0, 0.06, 0.04, { b: 0.1, top: cl }); K.box(0.27, 0.18, 0.28, c, 0, 0.01, 0.3, { b: 0.06, top: cl }); K.box(0.24, 0.07, 0.24, bl, 0, -0.1, 0.27); for (const s of [-1, 1]) { K.cone(0.055, 0.32, 5, 0xfff0d0, s * 0.13, 0.28, -0.1, { r: [-0.75, 0, -s * 0.25] }); K.plate([[0, -0.05], [s * 0.2, 0.1], [0, 0.08]], 0.04, 0xffb03a, s * 0.19, 0.08, -0.06); K.ball(0.02, 0x2a1440, s * 0.06, 0.07, 0.44, { d: 0 }); K.ball(0.075, 0x1c1028, s * 0.185, 0.1, 0.13, { s: [0.5, 1.1, 0.9], rough: 0.1 }); K.ball(0.03, 0xffe45a, s * 0.215, 0.12, 0.15, { em: 2.5 }); } }), mat);
  const tail = []; let par = pivot(0, 0, -0.32, body); for (let i = 0; i < 4; i++) { tail.push(par); const r = 0.17 - i * 0.036; put(par, geo('d-t' + i, K => { K.cyl(r * 0.72, r, 0.25, 7, c, 0, 0, -0.1, { r: [-1.57, 0, 0], top: cl }); K.cone(0.04, 0.12, 4, 0xffb03a, 0, r + 0.02, -0.1, { r: [-0.4, 0, 0], em: 0.5 }); if (i === 3) K.plate([[0, 0.12], [0.15, -0.05], [0, -0.26], [-0.15, -0.05]], 0.05, 0xffb03a, 0, 0, -0.32, { r: [1.57, 0, 0], em: 0.8 }); }), mat); if (i < 3) par = pivot(0, 0, -0.21, par); }
  const wing = s => { const w = pivot(s * 0.2, 0.2, -0.02, body); put(w, geo('d-w' + s, K => { K.plate([[0, 0.14], [s * 0.48, 0.34], [s * 0.46, -0.22], [s * 0.24, -0.1], [0, -0.2]], 0.03, 0xffa04a, 0, 0, 0, { r: [-1.57, 0, 0], bev: 0, em: 0.25 }); K.cyl(0.025, 0.04, 0.54, 5, c, s * 0.25, 0.015, -0.24, { r: [0, s * 0.4, 1.57] }); }), mat); const o = pivot(s * 0.47, 0, 0, w); put(o, geo('d-o' + s, K => { K.plate([[0, 0.34], [s * 0.32, 0.34], [s * 0.78, -0.14], [s * 0.46, -0.05], [s * 0.32, -0.34], [s * 0.15, -0.12], [0, -0.22]], 0.03, 0xffb45a, 0, 0, 0, { r: [-1.57, 0, 0], bev: 0, em: 0.25 }); K.cyl(0.014, 0.03, 0.84, 5, c, s * 0.38, 0.015, -0.12, { r: [0, -s * 0.52, 1.57] }); }), mat); w.userData.o = o; return w; };
  return { g, body, head, tail, wl: wing(-1), wr: wing(1), mat, x: 0, y: 2.4, z: 0, face: 0 };
}

/* =========================================================
   PROJECTILES, ORBS, PICKUPS
   ========================================================= */
export function projMesh(kind, col) {
  const g = new THREE.Group();
  if (kind === 'arrow' || kind === 'earrow') {
    const en = kind === 'earrow', t = col && col !== 0xffffff && col !== 0xc4e2ff ? (col === 0xffc04d ? 2 : 1) : 0;
    put(g, geo('p-' + kind + t, K => { K.cyl(0.025, 0.025, 0.95, 5, en ? 0x3a2430 : 0x9a6a40, 0, 0, 0, { r: [1.57, 0, 0] }); K.cone(0.075, 0.26, 4, en ? 0xff4a3a : [0xe6eef6, 0x9fe0ff, 0xffd166][t], 0, 0, 0.56, { r: [1.57, 0, 0], em: en ? 2.5 : t ? 2.2 : 0.5 }); for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; K.plate([[0.01, 0], [0.11, -0.05], [0.11, -0.24], [0.01, -0.2]], 0.012, en ? 0x9a2a2a : 0xf4efe4, 0, 0, -0.28, { r: [1.57, a, 0], bev: 0 }); } }), MAT.prop, false);
    g.add(glow(en ? 0xff3b30 : col && t ? col : 0xffe2b0, en ? 1.3 : 1.0, en ? 0.75 : 0.5));
  } else if (kind === 'rock') { put(g, geo('p-rock', K => { K.rock(0.46, 0x7c8296, 0, 0, 0); for (let i = 0; i < 4; i++) K.box(0.05, 0.5, 0.05, 0x4fe4ff, Math.sin(i * 1.6) * 0.38, 0, Math.cos(i * 1.6) * 0.38, { r: [i, 0, i], em: 1.7, b: 0 }); }), MAT.prop); g.add(glow(0xff4a30, 1.9, 0.6)); } else orbInto(g, kind === 'bolt' ? 0.27 : 0.21, kind === 'bolt' ? 2.0 : 1.6);
  return g;
}
function orbInto(g, r, s) { const m = put(g, geo('orb', K => { K.ball(1, 0xffb04a, 0, 0, 0, { em: 3.2, jit: 0.35 }); K.ball(0.7, 0xfff0b0, 0, 0, 0, { em: 5, d: 0 }); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; K.cone(0.35, 0.9, 4, 0xff6a1a, Math.sin(a) * 0.75, Math.cos(a) * 0.75, 0, { r: [0, 0, -a + 0.5], em: 2.5 }); } }), MAT.prop, false); m.scale.setScalar(r); g.add(glow(0xff6a1a, s, 0.9)); return m; }
export function orbMesh() { const g = new THREE.Group(); orbInto(g, 0.27, 2.0); return g; }

export function heartMesh() { const g = new THREE.Group(); put(g, geo('heart', K => K.plate([[0, -0.3], [-0.29, 0.02], [-0.31, 0.17], [-0.21, 0.27], [-0.09, 0.25], [0, 0.14], [0.09, 0.25], [0.21, 0.27], [0.31, 0.17], [0.29, 0.02]], 0.17, 0xff3f62, 0, 0, 0, { bev: 0.12, em: 0.7, rough: 0.2, grad: 0.3 }).ball(0.04, 0xffffff, -0.17, 0.15, 0.13, { em: 1 })), MAT.prop); g.add(glow(0xff4d6d, 1.6, 0.6)); return g; }
export function gemMesh(col) {
  const g = new THREE.Group(), h = col.toString(16); put(g, geo('gem' + h, K => { K.add(new THREE.OctahedronGeometry(0.27), col, 0, 0, 0, { em: 1.6, s: [1, 1.4, 1], jit: 0.35, rough: 0.1 }); }), MAT.prop, false);
  const r = put(g, geo('gemr', K => K.torus(0.46, 0.035, 0xffd98a, 0, 0, 0, { ...GOLD, em: 0.5, b2: 22, r: [1.2, 0, 0] }).torus(0.52, 0.025, 0xffd98a, 0, 0, 0, { ...GOLD, em: 0.5, b2: 22, r: [1.9, 0.5, 0] })), MAT.prop, false); g.userData.ring = r; g.add(glow(col, 2.0, 0.8)); return g;
}
