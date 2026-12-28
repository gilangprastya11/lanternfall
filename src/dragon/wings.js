// Moves the wings from pose to pose. A pose is a direction for every bone, so the bones never get longer or shorter.
import * as THREE from 'three';
import { SHOULDER, CHAIN, WING_LEN, wingParent } from './bones.js';
import { WING_POSES, BEAT } from './wing-poses.js';
import { restDirs } from './shape-wing.js';

const REST = { 1: restDirs(1), [-1]: restDirs(-1) };
const chest = CHAIN.find(c => c[0] === 'chest')[2];
const FROM_CHEST = SHOULDER.clone().sub(chest);
const N = WING_LEN.length;

export const newWings = () => [...WING_POSES.idle];

const goal = new Float32Array(N * 3);
/** at: 0 to 1 within one beat, 0 is the top. */
function beatPose(at) {
  const f = (((at % 1) + 1) % 1) * BEAT.length;
  const i = Math.floor(f);
  const [a, b] = [BEAT[i], BEAT[(i + 1) % BEAT.length]];
  for (let k = 0; k < goal.length; k++) goal[k] = a[k] + (b[k] - a[k]) * (f - i);
}

/** pose: a name from WING_POSES, or a number for the moment within a beat. rate: how quickly the wings get there. */
export function moveWings(now, pose, rate, dt, breathe = 0) {
  if (typeof pose === 'number') beatPose(pose);
  else goal.set(WING_POSES[pose]);
  const k = 1 - Math.exp(-rate * dt);
  for (let i = 0; i < goal.length; i++) now[i] += (goal[i] + (i % 3 === 1 ? breathe : 0) - now[i]) * k;
}

const joints = Array.from({ length: N }, () => new THREE.Vector3());
const dir = Array.from({ length: N }, () => new THREE.Vector3());
/** Lays the wing bones, starting from the shoulders. */
export function layWings(bones, now, chestM, chestQ) {
  for (const s of [1, -1])
    for (let i = 0; i < N; i++) {
      const p = wingParent(i);
      dir[i].set(now[i * 3] * s, now[i * 3 + 1], now[i * 3 + 2]).normalize();
      const b = bones[`wing${s}_${i}`];
      b.quaternion.copy(chestQ).multiply(new THREE.Quaternion().setFromUnitVectors(REST[s][i], dir[i]));
      dir[i].applyQuaternion(chestQ);
      if (p < 0) joints[i].set(FROM_CHEST.x * s, FROM_CHEST.y, FROM_CHEST.z).applyMatrix4(chestM);
      else joints[i].copy(joints[p]).addScaledVector(dir[p], WING_LEN[p]);
      b.position.copy(joints[i]);
    }
}
