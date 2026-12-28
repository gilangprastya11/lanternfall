// What stands in the demon realm: black spires, broken pillars with runes, fires in iron bowls, bones of giants.

const TAU = Math.PI * 2;
const ROCK = 0x2c2430;
const EDGE = 0x5a4658;
const BONE = 0xcfc2a8;
const IRON = 0x34303a;
const RUNE = 0xff5a2a;
const METAL = { metal: 0.6, rough: 0.45 };

/** A cluster of sharp black stones, leaning away from each other. */
export function spire(K, x, z, s) {
  const n = 4 + Math.floor(K.rng() * 3);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + K.rng();
    const far = i ? 0.55 * s : 0;
    const h = (i ? 1.4 + K.rng() * 1.6 : 4.2) * s;
    const lean = i ? 0.22 + K.rng() * 0.25 : 0.06;
    K.cone((i ? 0.42 : 0.72) * s, h, 5, ROCK, x + Math.sin(a) * far, h / 2 - 0.15, z + Math.cos(a) * far, {
      r: [Math.cos(a) * lean, K.rng() * 3, -Math.sin(a) * lean],
      flat: true,
      top: EDGE,
      jit: 0.16,
      rough: 0.35,
      m: 'stone',
    });
  }
}

/** An old pillar with burning runes. broken: only a stump is left. */
export function pillar(K, x, z, s, broken) {
  const h = (broken ? 2.1 : 5.4) * s;
  K.box(2.3 * s, 0.4 * s, 2.3 * s, ROCK, x, 0.2 * s, z, { r: [0, 0.3, 0], jit: 0.12, m: 'stone' });
  K.box(1.8 * s, 0.35 * s, 1.8 * s, EDGE, x, 0.55 * s, z, { r: [0, 0.3, 0], jit: 0.12, m: 'stone' });
  K.cyl(0.62 * s, 0.74 * s, h, 8, 0x3a303e, x, h / 2 + 0.6 * s, z, { m: 'stone', jit: 0.12, top: EDGE });
  for (const y of [0.25, 0.8]) K.cyl(0.78 * s, 0.78 * s, 0.16 * s, 8, IRON, x, 0.6 * s + h * y, z, METAL);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + 0.3;
    const [dx, dz] = [Math.sin(a) * 0.68 * s, Math.cos(a) * 0.68 * s];
    for (let k = 0; k < (broken ? 1 : 3); k++) {
      const y = 0.6 * s + h * (0.4 + k * 0.13);
      K.box(0.09 * s, 0.42 * s, 0.05, RUNE, x + dx, y, z + dz, { r: [0, a, k % 2 ? 0.7 : 0], em: 2.4, b: 0 });
      K.box(0.26 * s, 0.07 * s, 0.05, RUNE, x + dx, y + 0.1 * s, z + dz, { r: [0, a, k % 2 ? -0.5 : 0.35], em: 2.4, b: 0 });
    }
  }
  if (broken) {
    K.rock(0.6 * s, 0x3a303e, x + 1.2 * s, 0.35 * s, z + 0.7 * s, { jit: 0.15 });
    K.cyl(0.6 * s, 0.66 * s, 1.7 * s, 8, 0x3a303e, x - 1.4 * s, 0.6 * s, z + 0.9 * s, { r: [1.5, 0, 0.7], m: 'stone' });
    return;
  }
  K.box(1.7 * s, 0.4 * s, 1.7 * s, EDGE, x, h + 0.75 * s, z, { r: [0, 0.3, 0], m: 'stone', jit: 0.12 });
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + 0.3;
    K.cone(0.17 * s, 0.9 * s, 4, IRON, x + Math.sin(a) * 0.75 * s, h + 1.3 * s, z + Math.cos(a) * 0.75 * s, METAL);
  }
}

/** A bowl of fire on three legs. */
export function brazier(K, x, z, s = 1) {
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU;
    K.cyl(0.05 * s, 0.08 * s, 1.5 * s, 5, IRON, x + Math.sin(a) * 0.36 * s, 0.7 * s, z + Math.cos(a) * 0.36 * s, {
      r: [Math.cos(a) * 0.25, 0, -Math.sin(a) * 0.25],
      ...METAL,
    });
    K.cone(0.09 * s, 0.4 * s, 4, IRON, x + Math.sin(a) * 0.62 * s, 1.75 * s, z + Math.cos(a) * 0.62 * s, METAL);
  }
  K.cyl(0.66 * s, 0.34 * s, 0.42 * s, 10, IRON, x, 1.42 * s, z, METAL);
  K.cyl(0.54 * s, 0.54 * s, 0.06, 10, 0xff8a2a, x, 1.64 * s, z, { em: 3 });
  for (let i = 0; i < 5; i++)
    K.rock(0.15 * s, 0x4a1a10, x + Math.sin(i * 1.3) * 0.3 * s, 1.68 * s, z + Math.cos(i * 1.3) * 0.3 * s, { em: 0.7 });
}

/** The ribs of something enormous, half sunk into the ground. */
export function ribs(K, x, z, turn, s) {
  const [c, n] = [Math.cos(turn), Math.sin(turn)];
  const at = (u, y, v) => [x + (u * c + v * n) * s, y * s, z + (-u * n + v * c) * s];
  for (let i = 0; i < 6; i++) {
    const v = (i - 2.5) * 1.35;
    const tall = 3.6 - Math.abs(i - 2) * 0.45;
    for (const side of [-1, 1])
      K.tube(
        [
          at(side * 1.9, -0.3, v),
          at(side * 2.5, tall * 0.45, v + 0.1),
          at(side * 1.7, tall * 0.9, v + 0.25),
          at(side * 0.4, tall, v + 0.4),
        ],
        0.17 * s,
        BONE,
        { a: 7, seg: 14, jit: 0.1, m: 'stone' },
      );
  }
  for (let i = 0; i < 7; i++) K.rock(0.4 * s, BONE, ...at(0, 0.1, (i - 3) * 1.2), { jit: 0.1 });
}
export function skull(K, x, z, turn, s) {
  const [c, n] = [Math.cos(turn), Math.sin(turn)];
  const at = (u, y, v) => [x + (u * c + v * n) * s, y * s, z + (-u * n + v * c) * s];
  const r = [0, turn, 0];
  K.box(2.2 * s, 1.7 * s, 2.1 * s, BONE, ...at(0, 1.15, 0), { r, b: 0.5 * s, m: 'stone', jit: 0.08 });
  K.box(1.4 * s, 0.7 * s, 1.1 * s, BONE, ...at(0, 0.35, 0.95), { r, b: 0.2 * s, m: 'stone' });
  for (const side of [-1, 1]) {
    K.ball(0.36 * s, 0x120a0c, ...at(side * 0.5, 1.15, 1.0), { d: 2 });
    K.ball(0.11 * s, 0xff5a1a, ...at(side * 0.5, 1.15, 1.28), { em: 2.6 });
    K.tube([at(side * 0.95, 1.7, 0), at(side * 1.9, 2.1, 0.1), at(side * 2.3, 3.0, 0.5)], 0.24 * s, 0x5a4a44, {
      a: 7,
      seg: 12,
      m: 'stone',
    });
  }
  for (let i = 0; i < 6; i++) K.box(0.16 * s, 0.3 * s, 0.12 * s, 0xe8dcc0, ...at((i - 2.5) * 0.2, 0.12, 1.5), { r, b: 0 });
}

/** The king's castle, far away: only a shape with burning windows. */
export function castle(K, x, z) {
  const tower = (dx, dz, r, h) => {
    K.cyl(r * 0.85, r, h, 7, 0x1c1420, x + dx, h / 2 - 2, z + dz, { m: 'stone', jit: 0.15 });
    K.cone(r * 1.25, h * 0.34, 6, 0x120c16, x + dx, h - 2 + h * 0.16, z + dz, { flat: true });
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU;
      K.cone(r * 0.2, r * 1.1, 4, 0x120c16, x + dx + Math.sin(a) * r, h - 1.6, z + dz + Math.cos(a) * r);
      K.box(r * 0.16, r * 0.62, 0.4, 0xff6a22, x + dx + (i - 2) * r * 0.34, h * (0.35 + (i % 3) * 0.17) - 2, z + dz + r * 0.92, {
        em: 2.6,
        b: 0,
      });
    }
  };
  tower(0, 0, 7, 46);
  tower(-15, 4, 4.6, 31);
  tower(15, 3, 4.6, 34);
  tower(-27, 9, 3.4, 21);
  tower(28, 8, 3.4, 23);
  K.box(58, 13, 7, 0x18111c, x, 4, z + 6, { m: 'stone', jit: 0.1 });
  K.box(7, 9, 1, 0xff4a18, x, 2.5, z + 9.8, { em: 1.6, b: 0.5 });
}
