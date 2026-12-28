// Everything about the dragon that moves on screen: body, neck, tail, wings, legs, fire and dust.
import * as THREE from 'three';
import { puff, setO, burst } from '../fx.js';
import { flashLight } from '../gfx.js';
import { rand, clamp } from '../core/util.js';
import { S, P } from '../core/state.js';
import { sfx } from '../ui/sound.js';
import { NECK, TAIL } from './bones.js';
import { walk, bendLegs, plantAll } from './legs.js';
import { moveWings, layWings } from './wings.js';
import { movePose } from './pose.js';

const hipsM = new THREE.Matrix4();
const chestM = new THREE.Matrix4();
const headM = new THREE.Matrix4();
const chestQ = new THREE.Quaternion();
const where = { hips: hipsM, chest: chestM };
const mouth = new THREE.Vector3();
const chin = new THREE.Vector3();
const gone = new THREE.Vector3();
const PUFF_RATE = 75; // fire per second

function onStep(e, x, z) {
  sfx('bossStep', x, z, { rate: 0.85, vol: 0.7 });
  puff('smoke', x, 0.15, z, 0xb8a27c, 3, 1.4, 0.9, 0.55, 0.4, 0, 0.5);
  if (Math.hypot(P.x - x, P.z - z) < 11) S.shake = Math.max(S.shake, 0.08);
}

// neck, head, tail and trunk
function bendBody(e, n, t) {
  const b = e.parts.bones;
  const step = e.parts.legs.round * Math.PI * 2;
  const going = e.act || S.freezeT > 0 ? 0 : 1;
  b.hips.position.y = 2 + n.y + Math.sin(step * 2) * 0.05 * going + Math.sin(t * 1.7) * 0.025;
  b.hips.rotation.set(n.pitch, Math.sin(step) * 0.05 * going, n.roll + Math.sin(step + 0.6) * 0.045 * going);
  b.spine.rotation.set(-n.pitch * 0.12, -Math.sin(step) * 0.06 * going, 0);
  b.chest.rotation.set(-n.pitch * 0.1 + Math.sin(t * 1.7) * 0.012, Math.sin(step) * 0.05 * going, 0);
  let sum = n.pitch * 0.78;
  for (let i = 0; i < NECK; i++) {
    const wave = Math.sin(t * 1.3 - i * 0.6) * 0.02;
    const x = (i < NECK / 2 ? n.neck : n.curl) + wave;
    sum += x;
    b['neck' + i].rotation.set(x, n.look / (NECK + 1) + Math.sin(t * 0.9 - i * 0.5) * 0.02, 0);
  }
  b.head.rotation.set(n.head - sum, n.look / (NECK + 1), -n.look * 0.12);
  b.jaw.rotation.x = n.jaw * 0.62;
  for (let i = 0; i < TAIL; i++) {
    const loose = (i + 1) / TAIL;
    b['tail' + i].rotation.set(
      (i ? 0 : -n.pitch * 0.8) + n.lift * 0.5 + Math.sin(t * 1.2 - i * 0.55) * 0.035 + 0.02,
      n.tail * 0.3 + Math.sin(t * 1.5 - i * 0.6) * 0.1 * loose + Math.sin(step - i * 0.4) * 0.05 * going,
      0,
    );
  }
  hipsM.compose(b.hips.position, b.hips.quaternion, b.hips.scale);
  for (const k of ['spine', 'chest']) b[k].updateMatrix();
  chestM.copy(hipsM).multiply(b.spine.matrix).multiply(b.chest.matrix);
  chestQ.setFromRotationMatrix(chestM);
  headM.copy(chestM);
  for (let i = 0; i < NECK; i++) {
    b['neck' + i].updateMatrix();
    headM.multiply(b['neck' + i].matrix);
  }
  b.head.updateMatrix();
  headM.multiply(b.head.matrix);
}

function fire(e, n, dt) {
  const { throat, maw, rig } = e.parts;
  mouth.set(0, -0.1, 1.45).applyMatrix4(headM);
  maw.position.copy(mouth);
  throat.position
    .set(0, -0.45, 0.75)
    .applyMatrix4(chestM)
    .lerp(mouth, 0.35 * clamp(n.fire, 0, 1));
  setO(throat, n.fire * 0.55);
  setO(maw, n.maw * 0.9 + Math.max(0, n.fire - 0.6) * 0.4);
  const jet = e.jet;
  if (!jet) return;
  // from the mouth to the place on the ground that burns
  rig.updateWorldMatrix(true, false);
  mouth.applyMatrix4(rig.matrixWorld);
  gone.set(jet.x, 0.3, jet.z).sub(mouth);
  const life = 0.5;
  const drag = 1.9; // the air slows particles down
  const count = dt * PUFF_RATE;
  for (let i = 0; i < Math.floor(count) + (Math.random() < count % 1 ? 1 : 0); i++) {
    const q = Math.random();
    const color = jet.color && q < 0.7 ? jet.color : q < 0.15 ? 0xffa83a : q < 0.65 ? 0xf05a14 : 0xb82a0c;
    puff(
      'fire',
      mouth.x,
      mouth.y,
      mouth.z,
      color,
      1,
      1.6,
      rand(0.6, 1.15),
      life,
      (gone.y / life) * 1.3,
      0,
      0.15,
      (gone.x / life) * drag,
      (gone.z / life) * drag,
    );
    if (Math.random() < 0.3) puff('fire', jet.x, 0.3, jet.z, color, 1, 5, rand(0.7, 1.2), 0.5, 2.2, -1, 0.9);
  }
  chin.copy(mouth).addScaledVector(gone, 0.5);
  if (Math.random() < dt * 14) flashLight(chin.x, 2, chin.z, 0xff7a2a, 60, 0.22);
  if (Math.random() < dt * 16) burst(jet.x, 0.2, jet.z, [0xffb040, 0xff5a1a, 0x3a2620], 2, 6, 0.13, 0.5, 4);
}

function embers(e, dt) {
  if (Math.random() < dt * (e.enraged ? 26 : 9))
    puff('spark', e.x + rand(-2, 2), (e.alt || 0) + rand(0.8, 3.6), e.z + rand(-2, 2), 0xff8a30, 1, 0.5, 0.16, 1, 1.4, -0.5);
}

export function animateDragon(e, dt, t) {
  const { pose, rig, legs, bones } = e.parts;
  const want = movePose(e, dt, t);
  const n = pose.now;
  rig.position.y = e.alt || 0;
  rig.rotation.y = n.spin;
  if (e.aloft || n.spin) legs.set = false;
  else if (S.freezeT <= 0 && !e.dying) walk(e, dt, (x, z) => onStep(e, x, z));
  if (!legs.set) plantAll(e);
  bendBody(e, n, t);
  moveWings(pose.wings, want.wings, typeof want.wings === 'number' ? 22 : want.quick, dt, Math.sin(t * 1.7) * 0.04);
  layWings(bones, pose.wings, chestM, chestQ);
  bendLegs(e, where, n);
  fire(e, n, dt);
  if (!e.dying) embers(e, dt);
}
