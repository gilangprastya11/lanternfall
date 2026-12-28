// How each body type moves: slimes hop, wings flap, wolves run, wraiths float, spiders scuttle, the rest walk on two legs.
import { puff } from '../fx.js';
import { lerp } from '../core/util.js';
import { animateDragon } from '../dragon/animate.js';
import { bossPose, bossAlive } from './animate-boss.js';
import { kingPose } from './animate-king.js';
import { walkerAttack, squash, dive } from './animate-attacks.js';

const setLimb = (o, [x, y, z], k) => {
  o.rotation.x = lerp(o.rotation.x, x, k);
  o.rotation.y = lerp(o.rotation.y, y, k);
  o.rotation.z = lerp(o.rotation.z, z, k);
};

function slime(e, dt) {
  const p = e.parts;
  const c = Math.sin(e.ph * 0.9);
  const h = Math.abs(c);
  p.body.scale.set(1.16 - 0.24 * h, 0.78 + 0.42 * h, 1.16 - 0.24 * h);
  p.body.position.y = h * h * 0.42;
  p.body.rotation.x = Math.cos(e.ph * 1.8) * 0.12;
  if (e.atk) return squash(e, dt);
  if (h < 0.12 && !e.sq) {
    e.sq = true;
    puff('smoke', e.x, 0.1, e.z, e.type === 'mother' ? 0xe0a0d0 : 0x9ac070, 1, 0.6, 0.6 * e.scale, 0.4, 0.2);
  } else if (h > 0.5) e.sq = false;
}

function winged(e, dt, t) {
  const p = e.parts;
  const f = t * (e.type === 'imp' ? 13 : 17) + e.seed;
  p.wl.rotation.z = -Math.sin(f) * 0.75 - 0.1;
  p.wr.rotation.z = Math.sin(f) * 0.75 + 0.1;
  p.wl.userData.o.rotation.z = -Math.sin(f - 1) * 0.7;
  p.wr.userData.o.rotation.z = Math.sin(f - 1) * 0.7;
  p.body.position.y = 1.35 + Math.sin(t * 4 + e.seed) * 0.2 - Math.sin(f) * 0.05;
  p.body.rotation.x = e.aim > 0 ? -0.35 : 0.2;
  p.body.rotation.z = Math.sin(t * 3 + e.seed) * 0.25;
  if (e.atk?.move.pose === 'dive') dive(e);
}

function beast(e, dt, t) {
  const p = e.parts;
  const still = e.stun > 0 ? 0 : 1;
  const air = Math.min(1, (e.lift || 0) * 1.6);
  const crouch = e.atk?.phase === 'wind' && !air ? 1 : 0;
  p.legs.forEach(l => {
    const front = l.position.z > 0;
    const stride = Math.sin(e.ph * 1.25 + l.userData.i * Math.PI) * 0.75 * still; // opposite corners move together
    l.rotation.x = lerp(
      l.rotation.x,
      air ? (front ? -1.1 : 1.1) : crouch ? (front ? -0.7 : 0.6) : stride,
      1 - Math.exp(-20 * dt),
    );
  });
  p.body.position.y = Math.abs(Math.sin(e.ph * 1.25)) * 0.12 * still - crouch * 0.2;
  p.body.rotation.x = air ? -0.18 : Math.sin(e.ph * 1.25 + 1) * 0.08 * still + crouch * 0.12;
  p.head.rotation.x = -p.body.rotation.x + Math.sin(e.ph * 1.25) * 0.08 + crouch * 0.2;
  p.tail.rotation.y = Math.sin(t * 5 + e.seed) * 0.35;
}

function ghost(e, dt, t) {
  const p = e.parts;
  p.body.position.y = 0.25 + Math.sin(t * 2.2 + e.seed) * 0.16;
  p.body.rotation.x = 0.16;
  p.body.rotation.z = Math.sin(t * 1.7 + e.seed) * 0.1;
  const a = e.atk;
  const raised = a?.phase === 'wind' ? -2.2 * Math.min(1, a.t * 3) : a?.phase === 'hit' ? 0.5 : null;
  p.wa.forEach((arm, i) => {
    arm.rotation.x = lerp(
      arm.rotation.x,
      raised ?? Math.sin(t * 2.4 + i * 1.6) * 0.22,
      1 - Math.exp(-(raised === 0.5 ? 40 : 12) * dt),
    );
  });
  // half melted into the mist until it is close
  e.mat.userData.u.uGhost.value = 0.12 + (e.fade || 0) * 0.6;
}

function spider(e, dt, t) {
  const p = e.parts;
  const still = e.stun > 0 ? 0 : 1;
  p.legs.forEach(l => {
    const { i, s } = l.userData;
    const f = e.ph * 2.1 + i * Math.PI;
    l.rotation.z = s * Math.max(0, Math.sin(f)) * 0.42 * still;
    l.rotation.x = Math.cos(f) * 0.3 * still;
  });
  p.body.position.y = Math.abs(Math.sin(e.ph * 2.1)) * 0.05;
  p.body.rotation.x = e.aim > 0 ? -0.4 : Math.sin(t * 2 + e.seed) * 0.05;
}

function walker(e, dt, t) {
  const p = e.parts;
  const k = 1 - Math.exp(-16 * dt);
  const s = Math.sin(e.ph);
  const still = e.stun > 0 ? 0 : 1;
  const stride = e.boss ? 0.45 : 0.75;
  const pose = {
    armL: [-s * stride * 0.75 * still, 0, -0.12],
    armR: [s * stride * 0.75 * still, 0, 0.12],
    bend: e.type === 'goblin' || e.type === 'bomber' ? 0.16 : 0.05,
    turn: -s * 0.12 * still,
  };
  if (p.floats) p.body.position.y = 0.35 + Math.sin(t * 1.8) * 0.22;
  else {
    setLimb(p.legL, [s * stride * still, 0, 0], k);
    setLimb(p.legR, [-s * stride * still, 0, 0], k);
    p.body.position.y = Math.abs(Math.cos(e.ph)) * p.bob * still;
  }
  p.body.rotation.z = lerp(p.body.rotation.z, s * (p.floats ? 0.03 : 0.06) * still, k);
  if (e.type === 'archer') {
    pose.armL = [-1.45, 0.15, 0];
    pose.armR = e.aim > 0 ? [-1.4, -0.55, 0] : [-0.8, -0.3, 0];
    if (e.aim > 0) pose.turn = 0.35;
  }
  if (e.type === 'knight' && e.shield > 0) pose.armL = [-1.15, 0.45, 0.1]; // shield up
  let quick = e.atk ? walkerAttack(e, pose) : 0;
  if (e.boss) {
    bossPose(e, dt, t, pose);
    bossAlive(e, dt, t, still);
    if (e.type === 'king') kingPose(e, dt, t, pose);
    quick = pose.quick || 0;
  }
  const ka = quick ? 1 - Math.exp(-quick * dt) : k;
  setLimb(p.armL, pose.armL, ka);
  setLimb(p.armR, pose.armR, ka);
  p.body.rotation.x = lerp(p.body.rotation.x, pose.bend, ka);
  p.body.rotation.y = lerp(p.body.rotation.y, pose.turn, ka);
  p.head.rotation.x = -p.body.rotation.x * 0.7;
  p.head.rotation.y = Math.sin(t * 1.3 + e.seed) * 0.12;
}

// a hedgehog as big as a dog: trots, and rolls up into a ball
function hedgehog(e, dt) {
  const p = e.parts;
  const a = e.atk;
  const ball = a?.move.pose === 'roll' && a.phase !== 'rest' ? 1 : 0;
  p.curl = lerp(p.curl || 0, ball, 1 - Math.exp(-14 * dt));
  p.legs.forEach(l => {
    l.rotation.x = Math.sin(e.ph * 1.6 + l.userData.i * Math.PI) * 0.7 * (1 - p.curl);
    l.scale.setScalar(Math.max(0.01, 1 - p.curl));
  });
  p.head.position.z = 0.62 - p.curl * 0.5;
  p.head.scale.setScalar(Math.max(0.01, 1 - p.curl));
  p.body.scale.set(1, 1 + p.curl * 0.14, 1 - p.curl * 0.2);
  const speed = a?.phase === 'hit' ? 15 : 5 * p.curl; // shivers up to speed, then rolls
  p.roll = p.curl > 0.05 ? (p.roll || 0) + speed * dt : 0;
  p.body.rotation.x = p.roll;
  p.body.position.y = 0.62 + Math.abs(Math.sin(e.ph * 1.6)) * 0.05;
  p.body.rotation.z = a?.phase === 'rest' && a.move.pose === 'roll' ? Math.sin(a.t * 9) * 0.22 : 0; // dizzy
}
function still(e, dt, t) {
  const p = e.parts;
  p.body.rotation.y = t * 0.8 + e.seed;
  p.body.position.y = Math.sin(t * 2 + e.seed) * 0.12 + 0.1;
}

const KINDS = { beast, ghost, spider, hedgehog, still, dragon: animateDragon };

export function animateBody(e, dt, t) {
  const p = e.parts;
  if (p.kind) KINDS[p.kind](e, dt, t);
  else if (p.wl) winged(e, dt, t);
  else if (p.legL) walker(e, dt, t);
  else slime(e, dt);
}
