// Models of the six newer weapons. They hang along -y from the grip, like the ones in models.js.
import * as THREE from 'three';

const TAU = Math.PI * 2;
const STEEL = { metal: 0.75, rough: 0.32 };
const GOLD = { metal: 0.8, rough: 0.3 };

const grip = (K, c, y0, n, step = 0.09) => {
  for (let i = 0; i < n; i++) K.torus(0.056, 0.016, c.wrap, 0, y0 - i * step, 0, { r: [1.5, 0, 0], b2: 8 });
};
// the bright gem or edge that shows a weapon's level
const shine = c => ({ em: c.tier ? c.em : 0.5, b: 0.01, grad: 0 });

function axe(K, c) {
  K.cyl(0.045, 0.055, 1.6, 8, 0x74462a, 0, -0.5, 0, { jit: 0.1 });
  grip(K, c, 0.14, 4);
  K.ball(0.085, c.trim, 0, 0.32, 0, { d: 0, ...GOLD });
  for (const s of [-1, 1]) {
    const edge = [
      [0.05, 0.16],
      [0.3, 0.24],
      [0.52, 0.5],
      [0.6, 0],
      [0.5, -0.46],
      [0.26, -0.2],
      [0.05, -0.14],
    ];
    K.plate(
      edge.map(p => [p[0] * s, p[1]]),
      0.09,
      c.blade,
      0,
      -1.12,
      0,
      { ...STEEL, bs: 0.05 },
    );
    K.box(0.05, 0.5, 0.11, c.glowC || 0x9aa6b2, s * 0.34, -1.12, 0, shine(c));
  }
  K.box(0.2, 0.34, 0.2, c.trim, 0, -1.12, 0, GOLD);
  K.cone(0.07, 0.3, 5, c.trim, 0, -1.42, 0, { r: [Math.PI, 0, 0], ...GOLD });
}

function scythe(K, c) {
  K.tube(
    [
      [0, 0.75, 0],
      [0.05, 0.2, 0],
      [-0.03, -0.6, 0],
      [0, -1.4, 0],
    ],
    0.045,
    [0x4a3040, 0x2f4a78, 0x5a2030][c.tier],
    { a: 7, seg: 14, jit: 0.1 },
  );
  grip(K, c, 0.1, 3);
  const blade = [
    [0, 0.06],
    [0.45, 0.16],
    [0.95, 0.02],
    [1.35, -0.42],
    [0.92, -0.2],
    [0.45, -0.1],
    [0, -0.14],
  ];
  K.plate(blade, 0.07, c.blade, 0, -1.4, 0, { ...STEEL, bs: 0.035 });
  K.plate(
    [
      [0.1, 0.05],
      [0.5, 0.11],
      [0.92, -0.02],
      [0.5, 0.03],
      [0.1, -0.02],
    ],
    0.1,
    c.glowC || 0xa070e0,
    0,
    -1.4,
    0,
    shine(c),
  );
  K.box(0.18, 0.26, 0.18, c.trim, 0, -1.4, 0, GOLD);
  K.add(new THREE.OctahedronGeometry(0.09), c.glowC || 0xa070e0, 0, -1.4, 0.1, { em: 1.6 });
  K.cone(0.06, 0.24, 5, c.trim, 0, 0.85, 0, GOLD);
}

function katana(K, c) {
  K.cyl(0.04, 0.044, 0.44, 8, c.wrap, 0, 0.02, 0);
  for (let i = 0; i < 4; i++) K.box(0.05, 0.05, 0.1, 0xf2e4c6, 0, 0.16 - i * 0.095, 0, { r: [0, 0, 0.78], b: 0 });
  K.cyl(0.13, 0.13, 0.04, 10, c.trim, 0, -0.22, 0, GOLD);
  const edge = [
    [-0.05, 0],
    [-0.07, -0.7],
    [-0.02, -1.3],
    [0.1, -1.72],
    [0.12, -1.3],
    [0.05, -0.7],
    [0.045, 0],
  ];
  K.plate(edge, 0.045, c.blade, 0, -0.24, 0, { ...STEEL, bs: 0.02, grad: 0 });
  K.plate(
    [
      [-0.055, -0.1],
      [-0.07, -0.7],
      [-0.02, -1.3],
      [0, -1.3],
      [-0.04, -0.7],
      [-0.03, -0.1],
    ],
    0.055,
    c.glowC || 0x8fe8c8,
    0,
    -0.24,
    0,
    shine(c),
  );
  K.box(0.03, 0.26, 0.03, 0xd8433a, 0.07, 0.3, 0.02, { r: [0, 0, 0.5], b: 0 });
}

function crossbow(K, c) {
  const wood = [0x7a4a2a, 0x37587c, 0x7a2a28][c.tier];
  // the stock runs forward, away from the hand
  K.box(0.13, 1.15, 0.16, wood, 0, -0.4, 0.02, { b: 0.04 });
  K.box(0.1, 0.3, 0.2, wood, 0, 0.18, -0.06, { r: [0.3, 0, 0] });
  K.box(0.05, 1.0, 0.05, c.glowC || 0xc9d1d9, 0, -0.45, 0.12, shine(c));
  for (const s of [-1, 1]) {
    K.tube(
      [
        [0, -0.86, 0.03],
        [s * 0.3, -0.92, 0.03],
        [s * 0.56, -0.76, 0.03],
        [s * 0.68, -0.52, 0.03],
      ],
      0.05,
      c.trim,
      { a: 6, seg: 10, ...STEEL },
    );
    K.box(0.014, 0.74, 0.014, 0xf6f0e0, s * 0.34, -0.36, 0.05, { r: [0, 0, s * 1.15], b: 0, em: 0.3 });
    K.cone(0.06, 0.16, 5, c.trim, s * 0.69, -0.46, 0.03, { r: [0, 0, -s * 0.4], ...GOLD });
  }
  K.torus(0.1, 0.022, c.trim, 0, -1.02, 0.02, { b2: 10, ...STEEL });
  K.cone(0.055, 0.2, 4, c.blade, 0, -1.08, 0.12, { r: [Math.PI, 0, 0], ...STEEL });
}

function chakram(K, c) {
  K.cyl(0.03, 0.035, 0.3, 7, c.wrap, 0, -0.02, 0, { r: [0, 0, 1.57] });
  chakramRing(K, c, 0, -0.4, 0);
}
/** The throwing ring, also used for the one in flight. */
export function chakramRing(K, c, x, y, z, o = {}) {
  K.torus(0.4, 0.055, c.blade, x, y, z, { ...STEEL, b2: 22, a: 4, ...o });
  K.torus(0.33, 0.03, c.glowC || 0xb8c8ff, x, y, z, { em: c.tier ? c.em : 1.1, b2: 20, ...o });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    K.cone(0.075, 0.26, 4, c.trim, x + Math.sin(a) * 0.5, y + Math.cos(a) * 0.5, z, { r: [0, 0, -a - 0.7], ...STEEL });
  }
}

function wand(K, c) {
  K.tube(
    [
      [0, 0.22, 0],
      [0.02, 0, 0],
      [-0.02, -0.4, 0],
      [0, -0.78, 0],
    ],
    0.04,
    0xe8eef6,
    { a: 6, seg: 10, jit: 0.08 },
  );
  grip(K, c, 0.08, 3, 0.08);
  const ice = [0x9fe8ff, 0x7fc8ff, 0xffe08a][c.tier];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    K.cone(0.055, 0.34, 4, ice, Math.sin(a) * 0.12, -0.9, Math.cos(a) * 0.12, {
      r: [Math.PI + Math.cos(a) * -0.5, 0, Math.sin(a) * 0.5],
      em: 1.2,
    });
  }
  K.add(new THREE.OctahedronGeometry(0.13), ice, 0, -1.04, 0, { em: 2.4, s: [1, 1.7, 1], jit: 0.2 });
}

export const NEW_WEAPONS = { axe, scythe, katana, crossbow, chakram, wand };
