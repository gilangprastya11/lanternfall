// Moves the people of a scene: the pose they are in, and their legs when they walk.
import { lerp, clamp, angLerp } from '../core/util.js';
import { puff } from '../fx.js';
import { stepSfx } from '../ui/sound.js';
import { POSES } from './poses.js';

const LEG = 0.84;
const NONE = [0, 0];

const lean = (o, v, k) => o.rotation.set(lerp(o.rotation.x, v[0], k), lerp(o.rotation.y, v[1], k), lerp(o.rotation.z, v[2], k));
const bendAt = (joint, x, k) => (joint.rotation.x = lerp(joint.rotation.x, x, k));

// feet cover exactly the ground that is walked, so nobody slides
function stride(a, dt) {
  const v = a.speed || 0;
  a.stride = lerp(a.stride || 0, v ? clamp(0.24 + v * 0.1, 0.3, 0.85) : 0, 1 - Math.exp(-9 * dt));
  if (v) a.ph += (dt * Math.PI * v) / (2 * LEG * (a.size || 1) * Math.sin(Math.max(0.25, a.stride)));
}
function footstep(a, before) {
  if (a.stride < 0.15 || Math.floor(before / Math.PI) === Math.floor(a.ph / Math.PI)) return;
  puff('smoke', a.x, 0.1, a.z, 0xc8b48a, 1, 0.4, 0.35, 0.4, 0.3);
  if (a.loud) stepSfx(a.x, a.z);
}

export function animatePerson(a, dt, t) {
  const p = a.parts;
  const pose = POSES[a.pose](t, a.seed);
  const k = 1 - Math.exp(-(a.quick || 9) * dt);
  const before = a.ph;
  stride(a, dt);
  footstep(a, before);
  const s = Math.sin(a.ph);
  const c = Math.cos(a.ph);
  const m = a.stride;
  const limp = a.limp ? 0.45 : 1; // the right leg hardly bends
  const bend = (pose.bend || 0) + m * 0.14; // from the hips: the legs stay where they are
  const far = m > 0.05 ? clamp(m * 4, 0, 1) : 0;
  const [tl, kl] = pose.legL || NONE;
  const [tr, kr] = pose.legR || NONE;
  bendAt(p.legL, lerp(tl, s * m, far) - bend, far ? 0.6 : k);
  bendAt(p.legR, lerp(tr, -s * m * limp, far) - bend, far ? 0.6 : k);
  bendAt(p.legL.userData.kn, lerp(kl, Math.max(0, -c) * 1.35 * m + 0.05, far), far ? 0.6 : k);
  bendAt(p.legR.userData.kn, lerp(kr, Math.max(0, c) * 1.35 * m * limp + 0.05, far), far ? 0.6 : k);
  // arms swing against the legs, unless the pose needs them
  const swing = (a.pose === 'stand' ? 1 : a.pose === 'carry' ? 0 : 0.18) * m;
  const run = a.pose === 'stand' ? -0.9 * Math.max(0, m - 0.45) : 0;
  for (const [arm, v, side] of [
    [p.armL, pose.aL, -1],
    [p.armR, pose.aR, 1],
  ]) {
    lean(arm, [v[0] + side * s * swing, v[1], v[2]], k);
    bendAt(arm.userData.el, v[3] + run * 1.4, k);
  }
  const drop = a.limp ? Math.max(0, s) * 0.12 * far : 0;
  p.body.position.y = lerp(p.body.position.y, (pose.y || 0) + Math.abs(c) * 0.07 * m - drop, k);
  p.body.rotation.x = lerp(p.body.rotation.x, bend, k);
  p.body.position.z = -Math.sin(p.body.rotation.x) * LEG;
  p.body.rotation.y = lerp(p.body.rotation.y, (pose.turn || 0) - s * 0.1 * m, k);
  p.body.rotation.z = lerp(p.body.rotation.z, (pose.roll || 0) + s * 0.04 * m + drop * 0.5, k);
  const [nod, turn] = pose.look || NONE;
  bendAt(p.head, nod - m * 0.06, k);
  p.head.rotation.y = lerp(p.head.rotation.y, turn, k);
  a.face = angLerp(a.face, a.want ?? a.face, 1 - Math.exp(-8 * dt));
  p.root.rotation.set(lerp(p.root.rotation.x, pose.tilt || 0, a.quick ? k : k * 0.7), a.face, 0);
  p.root.position.set(a.x, lerp(p.root.position.y, pose.up || 0, k), a.z);
  p.cape?.forEach((q, i) => {
    const g = 0.09 + m * (0.5 - i * 0.12) - (i || pose.tilt ? 0 : p.body.rotation.x * 0.7);
    q.rotation.x = lerp(
      q.rotation.x,
      pose.tilt ? 0 : g + Math.sin(t * (2.4 + m * 5) - i * 0.9) * (0.035 + m * 0.06),
      1 - Math.exp(-7 * dt),
    );
  });
  if (p.lan)
    p.lan.rotation.x =
      -(a.lanternHand ? p.armL.rotation.x + p.armL.userData.el.rotation.x : 0) -
      p.body.rotation.x +
      Math.sin(t * 2.6 + a.seed) * 0.08;
}
