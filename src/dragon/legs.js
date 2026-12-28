// The dragon's legs. A foot on the ground stays exactly where it was put down; the leg bends to reach it.
import * as THREE from 'three';
import { LEGS } from './bones.js';
import { angLerp } from '../core/util.js';

const STRIDE = 2.2; // metres per round of four steps
const SWING = 0.25; // part of the round that a foot is in the air, so three feet stand in an even walk
const ORDER = { fl: 0, br: 0.25, fr: 0.5, bl: 0.75 }; // measured on the walk of the Motion Lab dragon
const LIFT = 0.55;
const FAR = 0.5; // a standing dragon corrects a foot that is further off than this
const STRETCH = 1.05; // no leg reaches further than this from its place
const LOST = 3.5;

export const newLegs = () => ({
  round: 0,
  feet: LEGS.map(l => ({ l, x: 0, z: 0, fx: 0, fz: 0, a: 0, fa: 0, up: 0, q: 0, moving: false })),
  set: false,
});

const inWorld = (e, x, z) => {
  const [s, c] = [Math.sin(e.face), Math.cos(e.face)];
  return [e.x + (x * c + z * s) * e.scale, e.z + (z * c - x * s) * e.scale];
};
const inBody = (e, x, z) => {
  const [s, c] = [Math.sin(e.face), Math.cos(e.face)];
  const [dx, dz] = [(x - e.x) / e.scale, (z - e.z) / e.scale];
  return [dx * c - dz * s, dx * s + dz * c];
};

function plant(e, f) {
  [f.x, f.z] = inWorld(e, f.l.home.x, f.l.home.z);
  f.a = e.face;
  f.up = 0;
  f.moving = false;
}
/** Puts all four feet under the body, after landing or appearing somewhere else. */
export const plantAll = e => e.parts.legs.feet.forEach(f => plant(e, f));

/** Moves the feet. onStep(x, z) is called when one comes down. */
export function walk(e, dt, onStep) {
  const L = e.parts.legs;
  const jumped = L.set && Math.hypot(e.x - L.px, e.z - L.pz) > 0.4; // faster than any walk
  if (!L.set || !dt || jumped) {
    plantAll(e);
    Object.assign(L, { set: true, px: e.x, pz: e.z, vx: 0, vz: 0 });
    return;
  }
  const k = 1 - Math.exp(-10 * dt);
  L.vx += ((e.x - L.px) / dt - L.vx) * k;
  L.vz += ((e.z - L.pz) / dt - L.vz) * k;
  L.px = e.x;
  L.pz = e.z;
  const speed = Math.min(9, Math.hypot(L.vx, L.vz));
  const off = Math.max(...L.feet.map(f => Math.hypot(...inWorld(e, f.l.home.x, f.l.home.z).map((v, i) => v - [f.x, f.z][i]))));
  if (off > LOST * e.scale) return plantAll(e);
  const pace = Math.max(speed / STRIDE, off > FAR || L.feet.some(f => f.moving) ? 0.95 : 0);
  L.round = (L.round + pace * dt) % 1;
  const ahead = pace ? (1 - SWING) / 2 / pace : 0; // seconds until the body is above the middle of the step
  for (const f of L.feet) {
    const at = (L.round - ORDER[f.l.name] + 1) % 1;
    const [hx, hz] = inWorld(e, f.l.home.x, f.l.home.z);
    if (at >= SWING) f.done = false;
    const mine = at < SWING && pace && !f.done;
    const late = Math.hypot(hx - f.x, hz - f.z) > STRETCH; // cannot wait for its turn
    const steady = L.feet.filter(o => !o.moving).length > 2; // two feet always stay down
    if (!f.moving && steady && (mine || late)) Object.assign(f, { moving: true, q: 0, fx: f.x, fz: f.z, fa: f.a, hurry: !mine });
    if (!f.moving) continue;
    f.q = Math.min(1, f.q + (dt * Math.max(pace, f.hurry ? 1.5 : 0.5)) / SWING);
    const s = f.q * f.q * (3 - 2 * f.q);
    f.x = f.fx + (hx + L.vx * ahead - f.fx) * s;
    f.z = f.fz + (hz + L.vz * ahead - f.fz) * s;
    f.a = angLerp(f.fa, e.face, s);
    f.up = Math.sin(f.q * Math.PI) * LIFT;
    if (f.q < 1) continue;
    Object.assign(f, { moving: false, done: at > SWING * 0.3 && at < SWING, up: 0 });
    onStep(f.x, f.z);
  }
}

const hip = new THREE.Vector3();
const sole = new THREE.Vector3();
const ankle = new THREE.Vector3();
const knee = new THREE.Vector3();
const dir = new THREE.Vector3();
const pole = new THREE.Vector3();
const X = new THREE.Vector3();
const Y = new THREE.Vector3();
const Z = new THREE.Vector3();
const m = new THREE.Matrix4();
const turn = new THREE.Quaternion();
const tilt = new THREE.Quaternion();
const UP = new THREE.Vector3(0, 1, 0);
const SIDE = new THREE.Vector3(1, 0, 0);
const MAX_LIFT = 1.3; // radians

/** Lays a bone from a to b (it was modelled pointing down), with its front towards `front`. */
function lay(bone, a, b, front) {
  Y.subVectors(a, b).normalize();
  Z.copy(front).addScaledVector(Y, -front.dot(Y)).normalize();
  X.crossVectors(Y, Z);
  bone.position.copy(a);
  bone.quaternion.setFromRotationMatrix(m.makeBasis(X, Y, Z));
}

/**
 * Bends the legs. where: matrices of the hips and the chest, air: 0 on the ground to 1 hanging below the body,
 * reach: 0 to 1, front feet lifted while rearing up; spin: the body turned on the spot
 */
export function bendLegs(e, where, { air, rear, spin }) {
  const { bones, legs } = e.parts;
  for (const f of legs.feet) {
    const { l } = f;
    hip.copy(l.joint).applyMatrix4(where[l.on]);
    const [x, z] = inBody(e, f.x, f.z);
    sole.set(x, f.up, z);
    let yaw = f.a - e.face;
    if (spin) {
      sole.set(l.home.x, 0.12, l.home.z);
      yaw = 0;
    }
    const free = Math.max(air, l.front ? rear : 0);
    if (free > 0) {
      // tucked under the body; the toes hang down
      pole.set(hip.x * 1.05, hip.y - (l.front ? 1.25 : 1.05), hip.z + (l.front ? 0.35 + rear * 0.5 : -1.0));
      sole.lerp(pole, free);
    }
    turn.setFromAxisAngle(UP, yaw);
    // the heel comes off the ground as far as needed for the leg to reach
    const foot = bones[l.name + 'foot'];
    foot.position.copy(sole);
    for (let lift = free * (l.front ? 0.5 : 0.9); ; lift += 0.1) {
      foot.quaternion.copy(turn).multiply(tilt.setFromAxisAngle(SIDE, lift));
      ankle.copy(l.ankle).applyQuaternion(foot.quaternion).add(sole);
      if (lift > MAX_LIFT || ankle.distanceTo(hip) < l.upper + l.lower - 0.01) break;
    }
    // still too far: the foot is dragged along, a leg never comes apart
    const missing = ankle.distanceTo(hip) - (l.upper + l.lower - 0.01);
    if (missing > 0) {
      dir.subVectors(hip, ankle).normalize().multiplyScalar(missing);
      ankle.add(dir);
      foot.position.add(dir);
    }
    // two bones and the angle between them, from the three side lengths
    dir.subVectors(ankle, hip);
    const d = Math.min(l.upper + l.lower - 0.01, Math.max(0.3, dir.length()));
    dir.normalize();
    pole.set(l.s * 0.35, 0, l.front ? -1 : 1);
    pole.addScaledVector(dir, -pole.dot(dir)).normalize();
    const cos = (l.upper ** 2 + d * d - l.lower ** 2) / (2 * l.upper * d);
    knee
      .copy(hip)
      .addScaledVector(dir, l.upper * cos)
      .addScaledVector(pole, l.upper * Math.sqrt(Math.max(0, 1 - cos * cos)));
    const front = pole.clone().multiplyScalar(l.front ? -1 : 1);
    lay(bones[l.name + 'upper'], hip, knee, front);
    lay(bones[l.name + 'lower'], knee, ankle, front);
  }
}
