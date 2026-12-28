// One wing: arm, fingers and the skin between them. s is 1 for the left wing and -1 for the right one.
import * as THREE from 'three';
import { SHOULDER, WING_LEN, FINGERS, wingParent } from './bones.js';
import { WING_POSES } from './wing-poses.js';
import { COL, taper } from './shape-body.js';

const FLANK = new THREE.Vector3(0.62, 2.55, -1.1); // where the skin ends on the body
const HANG = 0.2; // how deep the edge is cut in between two fingers

/** Direction of each wing bone while the wing is stretched out flat. */
export const restDirs = s =>
  WING_LEN.map((_, i) => {
    const [x, , z] = WING_POSES.glide.slice(i * 3, i * 3 + 3);
    return new THREE.Vector3(x * s, 0, z).normalize();
  });
/** Where each wing bone starts while stretched out. */
export function restJoints(s) {
  const dirs = restDirs(s);
  const at = [];
  dirs.forEach((_, i) => {
    const p = wingParent(i);
    at[i] = p < 0 ? SHOULDER.clone().multiply(new THREE.Vector3(s, 1, 1)) : at[p].clone().addScaledVector(dirs[p], WING_LEN[p]);
  });
  return at;
}

const bend = t => Math.min(1, Math.max(0, (t - 0.42) / 0.16)); // from the first to the second bone of a finger

export function wing(s) {
  const dirs = restDirs(s);
  const at = restJoints(s);
  const name = i => `wing${s}_${i}`;
  const end = i => at[i].clone().addScaledVector(dirs[i], WING_LEN[i]);
  const firstOf = f => 2 + f * 2;
  const onFinger = (f, v) => {
    const i = firstOf(f);
    const [a, b] = [WING_LEN[i], WING_LEN[i + 1]];
    const d = v * (a + b);
    return d < a ? at[i].clone().addScaledVector(dirs[i], d) : at[i + 1].clone().addScaledVector(dirs[i + 1], d - a);
  };
  const fingerWeight = (f, v, w) => {
    const k = bend(v);
    return [
      [name(firstOf(f)), w * (1 - k)],
      [name(firstOf(f) + 1), w * k],
    ];
  };

  /** Grid of points with weights, drawn from both sides. */
  const skins = [];
  const grid = (rows, cols, at) => {
    const pts = [];
    for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) pts.push(at(i / rows, j / cols));
    for (const face of [1, -1]) {
      const order = [];
      for (let i = 0; i < rows; i++)
        for (let j = 0; j < cols; j++) {
          const k = i * (cols + 1) + j;
          const quad = [k, k + 1, k + cols + 1, k + 1, k + cols + 2, k + cols + 1];
          order.push(...(face * s > 0 ? quad : quad.reverse()));
        }
      const g = new THREE.BufferGeometry();
      g.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(
          order.flatMap(k => pts[k].p.toArray()),
          3,
        ),
      );
      g.setAttribute(
        'uv',
        new THREE.Float32BufferAttribute(
          order.flatMap(k => pts[k].uv),
          2,
        ),
      );
      g.computeVertexNormals();
      const up = g.attributes.normal.getY(0) > 0 ? 1 : -1;
      g.translate(0, up * 0.012, 0);
      skins.push({ g, weights: order.map(k => pts[k].w), back: up > 0 });
    }
  };
  // between the fingers
  for (let f = 0; f < FINGERS - 1; f++)
    grid(9, 6, (v, u) => {
      const q = v * (1 - HANG * Math.sin(u * Math.PI));
      return {
        p: onFinger(f, q).lerp(onFinger(f + 1, q), u),
        uv: [u, v],
        w: [...fingerWeight(f, q, 1 - u), ...fingerWeight(f + 1, q, u)],
      };
    });
  // between the last finger, the arm and the body
  const last = FINGERS - 1;
  const [shoulder, elbow, wrist] = [at[0], at[1], end(1)];
  const flank = FLANK.clone().multiply(new THREE.Vector3(s, 1, 1));
  grid(8, 10, (v, u) => {
    const top = u < 0.5 ? wrist.clone().lerp(elbow, u * 2) : elbow.clone().lerp(shoulder, u * 2 - 1);
    const q = v * (1 - HANG * 1.2 * Math.sin(u * Math.PI));
    const low = onFinger(last, 1).lerp(flank, u);
    const arm = bend(u); // forearm, then upper arm
    return {
      p: u === 0 ? onFinger(last, q) : top.lerp(low, q),
      uv: [u, v],
      w: [
        [name(1), (1 - q) * (1 - arm) * (u === 0 ? 0 : 1)],
        [name(0), (1 - q) * arm],
        [name(firstOf(last) + (q > 0.5 ? 1 : 0)), u === 0 ? 1 : q * (1 - u)],
        ['spine', q * u],
      ],
    };
  });

  /* bones you can see */
  const bones = [];
  const bar = (i, r0, r1, color, o = {}) =>
    bones.push([
      name(i),
      K =>
        taper(K, [at[i].toArray(), at[i].clone().lerp(end(i), 0.5).toArray(), end(i).toArray()], r0, r1, color, {
          m: 'scale',
          rough: 0.55,
          seg: 6,
          a: 8,
          ...o,
        }),
    ]);
  bar(0, 0.34, 0.2, COL.scale);
  bar(1, 0.21, 0.15, COL.scale);
  for (let f = 0; f < FINGERS; f++) {
    const thick = f ? 0.085 : 0.12;
    bar(firstOf(f), thick, thick * 0.75, COL.horn, { a: 6 });
    bar(firstOf(f) + 1, thick * 0.75, 0.02, COL.horn, { a: 6 });
  }
  bones.push([name(0), K => K.ball(0.24, COL.back, ...elbow.toArray(), { m: 'scale' })]);
  bones.push([name(1), K => K.ball(0.2, COL.back, ...wrist.toArray(), { m: 'scale' })]);
  // the hook on the wrist
  const w = wrist;
  bones.push([
    name(1),
    K =>
      taper(
        K,
        [
          [w.x, w.y + 0.05, w.z],
          [w.x + s * 0.1, w.y + 0.32, w.z + 0.18],
          [w.x + s * 0.12, w.y + 0.42, w.z + 0.55],
        ],
        0.12,
        0.015,
        COL.bone,
        { m: 'bone', rough: 0.45, seg: 8 },
      ),
  ]);
  return { skins, bones };
}
