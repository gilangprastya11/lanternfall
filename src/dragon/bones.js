// Where the dragon's bones are while it stands stretched out, and which bones each point of the skin follows.
// The bone layout and the wing lengths were measured on Sirocco, the dragon of Motion Lab (see README, credits).
import * as THREE from 'three';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const between = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a.clone().lerp(b, i / n));

export const TAIL = 9;
export const NECK = 6;
const HIPS = V(0, 2, -1.3);
const SPINE = V(0, 2.1, 0);
const CHEST = V(0, 2.15, 1.1);
const tail = between(V(0, 1.95, -1.9), V(0, 1.35, -7.2), TAIL);
const neck = between(V(0, 2.5, 1.8), V(0, 4.15, 3.6), NECK);
export const HEAD = neck[NECK];
export const JAW = HEAD.clone().add(V(0, -0.12, 0.3));

/** Bones that hang on each other: name, parent, place. */
export const CHAIN = [
  ['hips', null, HIPS],
  ['spine', 'hips', SPINE],
  ['chest', 'spine', CHEST],
  ...neck.slice(0, NECK).map((p, i) => ['neck' + i, i ? 'neck' + (i - 1) : 'chest', p]),
  ['head', 'neck' + (NECK - 1), HEAD],
  ['jaw', 'head', JAW],
  ...tail.slice(0, TAIL).map((p, i) => ['tail' + i, i ? 'tail' + (i - 1) : 'hips', p]),
];

/** The middle line of the body, from the tip of the tail to the head, with the bone that owns each piece. */
export const LINE = [
  ...tail
    .slice(0, TAIL)
    .map((p, i) => ({ bone: 'tail' + i, a: tail[i + 1], b: p }))
    .reverse(),
  { bone: 'hips', a: tail[0], b: V(0, 2.08, -0.5) },
  { bone: 'spine', a: V(0, 2.08, -0.5), b: V(0, 2.12, 0.6) },
  { bone: 'chest', a: V(0, 2.12, 0.6), b: neck[0] },
  ...neck.slice(0, NECK).map((p, i) => ({ bone: 'neck' + i, a: p, b: neck[i + 1] })),
];

/* legs: lengths of the upper, the lower and the foot; where they hang (from the hips or the chest) and where they stand */
export const LEGS = [
  { name: 'fl', s: 1, front: true },
  { name: 'fr', s: -1, front: true },
  { name: 'bl', s: 1, front: false },
  { name: 'br', s: -1, front: false },
].map(l => ({
  ...l,
  upper: l.front ? 1.0 : 1.12,
  lower: l.front ? 1.0 : 1.05,
  on: l.front ? 'chest' : 'hips',
  joint: l.front ? V(l.s * 0.88, -0.25, 0.45) : V(l.s * 0.8, 0, -0.05),
  home: l.front ? V(l.s * 1.05, 0, 1.68) : V(l.s * 1.05, 0, -1.25),
  ankle: l.front ? V(0, 0.38, -0.12) : V(0, 0.66, -0.46),
}));

/* wings: two arm bones and five fingers of two bones */
export const WING_LEN = [1.6, 1.4, 1.75, 2.45, 1.65, 2.6, 1.65, 2.25, 1.55, 1.55, 1.35, 1.1];
export const SHOULDER = V(0.55, 2.95, 1.35);
export const FINGERS = 5;
/** The bone that a wing bone starts from: the arm in a row, every finger from the wrist. */
export const wingParent = i => (i === 0 ? -1 : i < 2 ? 0 : i % 2 ? i - 1 : 1);

/** Weights for a point on the body: mostly the nearest bone, blending into its neighbour around each joint. */
const ab = V();
const ap = V();
export function bodyWeight(x, y, z) {
  let best = null;
  let bd = 1e9;
  LINE.forEach((seg, i) => {
    ab.subVectors(seg.b, seg.a);
    const t = ap.set(x, y, z).sub(seg.a).dot(ab) / ab.lengthSq();
    const c = Math.min(1, Math.max(0, t));
    const d = ap.set(x, y, z).sub(seg.a).addScaledVector(ab, -c).length();
    if (d < bd - 1e-6) {
      bd = d;
      best = { i, t: c };
    }
  });
  const { i, t } = best;
  const other = LINE[t < 0.5 ? i - 1 : i + 1];
  const own = other ? 1 - Math.abs(t - 0.5) : 1;
  return other
    ? [
        [LINE[i].bone, own],
        [other.bone, 1 - own],
      ]
    : [[LINE[i].bone, 1]];
}
