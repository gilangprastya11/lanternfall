// The dragon's body, legs and head as coloured shapes.
import * as THREE from 'three';
import { LINE, LEGS } from './bones.js';

const TAU = Math.PI * 2;
export const COL = {
  scale: 0x9c2c22,
  back: 0x431a1e,
  belly: 0xdc9a48,
  horn: 0x2b1d1c,
  bone: 0xe2d0a8,
  skin: 0xc8461e,
  fire: 0xff7a22,
};
const HORN = { m: 'bone', rough: 0.45 };
const SCALY = { m: 'scale', rough: 0.55, grad: 0 };
const sides = [-1, 1];
const V = p => new THREE.Vector3(...p);

/** A horn, a claw or a finger: a tube that gets thinner. */
export function taper(K, points, r0, r1, color, o = {}) {
  const path = new THREE.CatmullRomCurve3(points.map(V));
  const seg = o.seg ?? 10;
  const around = o.a ?? 8;
  const g = new THREE.TubeGeometry(path, seg, 1, around);
  const p = g.attributes.position;
  const c = new THREE.Vector3();
  const v = new THREE.Vector3();
  for (let j = 0; j <= seg; j++) {
    path.getPointAt(j / seg, c);
    const r = r0 + (r1 - r0) * (j / seg);
    for (let k = 0; k <= around; k++) {
      const i = j * (around + 1) + k;
      v.fromBufferAttribute(p, i)
        .sub(c)
        .multiplyScalar(r * (o.rings ? 1 + 0.12 * (j % 2) : 1))
        .add(c);
      p.setXYZ(i, v.x, v.y, v.z);
    }
  }
  return K.add(g, color, 0, 0, 0, { round: [TAU * r0, path.getLength()], grad: 0, ...o });
}

/* ---------- body ---------- */
// how thick the body is along the middle line: distance from the tip of the tail, half width, half height
const THICK = [
  [0, 0.03, 0.03],
  [1.2, 0.15, 0.15],
  [3, 0.32, 0.33],
  [4.6, 0.56, 0.58],
  [5.5, 0.88, 0.84],
  [6.4, 0.92, 0.88],
  [7.2, 0.86, 0.9],
  [8.3, 1.06, 1.12],
  [9.0, 0.98, 1.0],
  [9.7, 0.64, 0.7],
  [10.6, 0.46, 0.5],
  [11.4, 0.38, 0.42],
  [12.4, 0.36, 0.38],
];
const line = new THREE.CatmullRomCurve3([LINE[0].a, ...LINE.map(l => l.b)], false, 'centripetal');
const LONG = line.getLength();
const smooth = t => t * t * (3 - 2 * t);
export function thickness(u) {
  const d = (u * THICK.at(-1)[0]) / 1;
  const i = Math.max(
    1,
    THICK.findIndex(t => t[0] >= d - 1e-6),
  );
  const [a, b] = [THICK[i - 1], THICK[i]];
  const k = smooth(Math.min(1, (d - a[0]) / (b[0] - a[0])));
  return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
}
/** A point on the skin: u along the body, angle 0 on top. grow: how far outside. */
export function onSkin(u, angle, grow = 0) {
  const c = line.getPointAt(u);
  const t = line.getTangentAt(u);
  const [w, h] = thickness(u);
  const n = new THREE.Vector3(0, t.z, -t.y); // straight up from the body
  const ridge = Math.max(0, Math.cos(angle)) ** 6 * 0.08;
  return c
    .addScaledVector(n, Math.cos(angle) * (h * (1 + ridge) + grow))
    .add(new THREE.Vector3(Math.sin(angle) * (w + grow), 0, 0));
}

function sheet(rows, cols, at) {
  const pos = [];
  const uv = [];
  const index = [];
  for (let i = 0; i <= rows; i++)
    for (let j = 0; j <= cols; j++) {
      pos.push(...at(i / rows, j / cols).toArray());
      uv.push(j / cols, i / rows);
      if (i < rows && j < cols) {
        const k = i * (cols + 1) + j;
        index.push(k, k + cols + 1, k + 1, k + 1, k + cols + 1, k + cols + 2);
      }
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

const BELLY = 0.72; // half of the angle that the belly plates cover

export function body(K) {
  // scales: a dark band along the back, red on the flanks
  const strips = [
    [-0.62, 0.62, COL.back, 6],
    [0.62, Math.PI - BELLY, COL.scale, 6],
    [-(Math.PI - BELLY), -0.62, COL.scale, 6],
  ];
  for (const [from, to, color, cols] of strips)
    K.add(
      sheet(84, cols, (u, v) => onSkin(u, from + (to - from) * v)),
      color,
      0,
      0,
      0,
      { ...SCALY, round: [(to - from) * 0.9, LONG], jit: 0.12 },
    );
  // belly plates, each one tucked under the next
  const n = 34;
  for (let i = 0; i < n; i++) {
    const u0 = 0.1 + (0.89 * i) / n;
    const u1 = 0.1 + (0.89 * (i + 1.15)) / n;
    K.add(
      sheet(2, 6, (a, b) => onSkin(Math.min(0.999, u0 + (u1 - u0) * a), Math.PI - BELLY * 1.1 + BELLY * 2.2 * b, 0.01 + 0.1 * a)),
      COL.belly,
      0,
      0,
      0,
      { m: 'bone', rough: 0.55, grad: 0, em: 0.08, jit: 0.02, top: i % 2 ? 0xe8b060 : 0xcf8a3c },
    );
  }
  // spikes along the back
  for (let i = 0; i < 30; i++) {
    const u = 0.05 + (0.93 * i) / 30;
    const size = 0.2 + 0.36 * Math.sin(Math.min(1, u * 1.15) * Math.PI) ** 1.4;
    const p = onSkin(u, 0, -0.06);
    const t = line.getTangentAt(u);
    K.cone(size * 0.34, size * 1.5, 4, i % 2 ? COL.horn : 0x5a2422, p.x, p.y + size * 0.4, p.z - size * 0.3, {
      r: [-0.75 - Math.asin(t.y) * 0.8, 0.78, 0],
      ...HORN,
    });
  }
  // the blade at the end of the tail
  const tip = line.getPointAt(0);
  for (const s of sides)
    K.plate(
      [
        [0, 0.5],
        [0.5, -0.25],
        [0.1, -0.1],
        [0, -0.75],
      ],
      0.09,
      COL.horn,
      tip.x,
      tip.y,
      tip.z,
      { r: [Math.PI / 2, 0, 0], s: [s, 1, 1], ...HORN },
    );
}

/* ---------- legs: each piece hangs down from its own joint ---------- */
export function upperLeg(K, { front, upper: l }) {
  // a muscle that starts inside the body and gets thinner towards the knee
  const w = front ? 0.4 : 0.52;
  const outline = [
    [0.02, 0.5],
    [w * 0.72, 0.36],
    [w, 0.02],
    [w * 0.9, -l * 0.4],
    [w * 0.6, -l * 0.72],
    [0.21, -l * 0.98],
    [0.02, -l * 1.08],
  ];
  const curve = new THREE.SplineCurve(outline.map(p => new THREE.Vector2(...p)).reverse());
  K.add(new THREE.LatheGeometry(curve.getPoints(18), 14), COL.scale, 0, 0, 0, {
    s: [0.7, 1, 1.12],
    round: [2.4, l * 1.5],
    ...SCALY,
  });
  K.ball(0.2, COL.back, 0, -l, 0, SCALY);
}
export function lowerLeg(K, { front, lower: l }) {
  K.cyl(0.21, 0.15, l, 9, COL.scale, 0, -l / 2, 0, SCALY);
  K.ball(0.23, COL.scale, 0, -l * 0.28, front ? 0.03 : -0.08, { s: [0.8, 1.7, 1], ...SCALY });
  K.ball(0.18, COL.back, 0, -l, 0, SCALY);
  K.cone(0.09, 0.42, 5, COL.horn, 0, -0.02, front ? -0.24 : 0.2, { r: [front ? -1.9 : 1.2, 0, 0], ...HORN }); // elbow or knee
}
/** The foot is modelled standing on the ground; its origin is where it touches. */
export function foot(K, { front, ankle }) {
  taper(K, [ankle.toArray(), [0, ankle.y * 0.55, ankle.z * 0.5], [0, 0.15, 0.08]], 0.17, 0.2, COL.scale, { ...SCALY, seg: 5 });
  K.ball(0.27, COL.scale, 0, 0.14, 0.1, { s: [1.15, 0.6, 1.1], ...SCALY });
  const toes = front ? [-0.62, -0.2, 0.2, 0.62] : [-0.42, 0, 0.42];
  for (const a of toes) {
    const [x, z] = [Math.sin(a), Math.cos(a)];
    taper(
      K,
      [
        [x * 0.12, 0.17, 0.1 + z * 0.12],
        [x * 0.34, 0.21, 0.1 + z * 0.34],
        [x * 0.52, 0.1, 0.1 + z * 0.52],
      ],
      0.13,
      0.1,
      COL.back,
      { ...SCALY, seg: 5, a: 7 },
    );
    taper(
      K,
      [
        [x * 0.5, 0.13, 0.1 + z * 0.5],
        [x * 0.68, 0.13, 0.1 + z * 0.68],
        [x * 0.84, 0.01, 0.1 + z * 0.84],
      ],
      0.085,
      0.012,
      COL.bone,
      { ...HORN, seg: 5, a: 6 },
    );
  }
}
export const LEG_SHAPES = [upperLeg, lowerLeg, foot];
export const legKinds = LEGS;

/* ---------- head: the origin is where the neck ends, the snout points along +z ---------- */
export function head(K) {
  K.box(0.78, 0.6, 0.95, COL.scale, 0, 0.12, 0.28, { b: 0.2, ...SCALY });
  K.box(0.62, 0.16, 0.9, COL.back, 0, 0.42, 0.3, { b: 0.07, r: [0.08, 0, 0], ...SCALY });
  K.box(0.54, 0.34, 0.95, COL.scale, 0, 0.08, 1.0, { b: 0.13, r: [0.07, 0, 0], ...SCALY });
  K.box(0.26, 0.14, 0.95, COL.back, 0, 0.26, 0.98, { b: 0.05, r: [0.12, 0, 0], ...SCALY });
  K.box(0.46, 0.27, 0.34, COL.scale, 0, 0.05, 1.46, { b: 0.11, ...SCALY });
  K.cone(0.1, 0.4, 5, COL.horn, 0, 0.3, 1.42, { r: [-0.35, 0, 0], ...HORN });
  K.box(0.36, 0.05, 1.15, 0xff8a30, 0, -0.1, 0.92, { em: 1.1, b: 0 }); // the fire behind its teeth
  for (const s of sides) {
    K.ball(0.055, 0x140a0a, s * 0.15, 0.15, 1.6, { rough: 0.4 });
    // brow, eye and the bone under it
    K.box(0.2, 0.15, 0.56, COL.back, s * 0.34, 0.4, 0.56, { b: 0.05, r: [0.22, s * 0.12, -s * 0.35], ...SCALY });
    K.ball(0.115, 0xffc21a, s * 0.37, 0.25, 0.62, { em: 3.2, s: [0.55, 0.85, 1.25] });
    K.box(0.035, 0.2, 0.05, 0x1a0806, s * 0.437, 0.25, 0.66, { b: 0 });
    K.box(0.14, 0.12, 0.5, COL.scale, s * 0.36, 0.08, 0.6, { b: 0.05, r: [0, s * 0.18, 0], ...SCALY });
    // two pairs of horns sweeping back
    taper(
      K,
      [
        [s * 0.26, 0.42, 0.12],
        [s * 0.5, 0.78, -0.35],
        [s * 0.62, 0.86, -0.95],
        [s * 0.52, 1.12, -1.5],
      ],
      0.18,
      0.02,
      COL.horn,
      { ...HORN, seg: 18, a: 9, rings: true, top: COL.bone },
    );
    taper(
      K,
      [
        [s * 0.4, 0.12, 0.0],
        [s * 0.66, 0.2, -0.3],
        [s * 0.74, 0.12, -0.75],
      ],
      0.1,
      0.015,
      COL.horn,
      { ...HORN, seg: 9, rings: true },
    );
    // a fan of skin behind the jaw
    for (let i = 0; i < 3; i++)
      K.plate(
        [
          [0, 0.12],
          [0.62 - i * 0.08, 0.2 - i * 0.02],
          [0.44, -0.06],
          [0, -0.12],
        ],
        0.03,
        i % 2 ? COL.skin : 0xa8371c,
        s * 0.36,
        0.06 - i * 0.17,
        0.12,
        { r: [0, s > 0 ? 0.95 : Math.PI - 0.95, s * (0.3 - i * 0.38)], m: 'skin', em: 0.12 },
      );
    for (let i = 0; i < 6; i++)
      K.cone(0.042, i === 4 ? 0.26 : 0.16, 5, COL.bone, s * (0.25 - i * 0.012), -0.13, 0.66 + i * 0.165, {
        r: [Math.PI, 0, 0],
        ...HORN,
      });
  }
  for (let i = 0; i < 5; i++)
    K.cone(0.09, 0.42 - i * 0.04, 4, COL.horn, 0, 0.56 - i * 0.02, 0.02 + i * 0.17, { r: [-0.9, 0.78, 0], ...HORN });
}
export function jaw(K) {
  K.box(0.46, 0.15, 1.15, COL.scale, 0, -0.09, 0.55, { b: 0.06, ...SCALY });
  K.box(0.3, 0.1, 1.1, COL.belly, 0, -0.16, 0.52, { b: 0.04, m: 'leather' });
  K.box(0.24, 0.06, 0.85, 0xd8452a, 0, 0.0, 0.5, { em: 0.7, b: 0.03 });
  K.cone(0.07, 0.3, 5, COL.horn, 0, -0.24, 1.0, { r: [2.6, 0, 0], ...HORN });
  for (const s of sides)
    for (let i = 0; i < 5; i++)
      K.cone(0.038, i === 4 ? 0.22 : 0.14, 5, COL.bone, s * (0.2 - i * 0.01), 0.04, 0.36 + i * 0.165, HORN);
}
