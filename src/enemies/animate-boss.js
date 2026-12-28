// Boss poses while attacking, their steps, and what circles around them.
import { puff } from '../fx.js';
import { rand, lerp, easeOut } from '../core/util.js';
import { S, P } from '../core/state.js';
import { sfx } from '../ui/sound.js';

const CAST_COL = 0xffb040;
const HEAVY = { golem: 0.8 }; // lower footsteps

function slam(e, pose) {
  const q = 1 - Math.max(0, e.st) / e.slamT;
  const up = q < 0.85 ? -3.0 * easeOut(Math.min(1, q * 1.35)) : lerp(-3.0, -0.5, (q - 0.85) / 0.15);
  pose.armL = [up, 0, 0.12];
  pose.armR = [up, 0, -0.12];
  pose.bend = q < 0.85 ? -0.28 * q : 0.4;
}
function cast(e, pose, dt, t) {
  const shake = Math.sin(t * 9) * 0.1;
  pose.armL = [-2.6 + shake, 0, -0.5];
  pose.armR = [-2.6 - shake, 0, 0.5];
  pose.bend = -0.18;
  if (Math.random() < dt * 30)
    puff(
      'spark',
      e.x + rand(-2, 2),
      rand(1, 5),
      e.z + rand(-2, 2),
      e.parts.glowCol || (e.type === 'golem' ? 0x6fe8ff : CAST_COL),
      1,
      0.6,
      0.24,
      0.6,
      2.4,
      -1,
    );
}

// winds the club up on one side and swings it to the other
function sweep(e, pose) {
  const q = 1 - Math.max(0, e.st) / e.sweepT;
  const hit = q > 0.74;
  pose.turn = e.side * (hit ? -0.95 : 0.8 * easeOut(Math.min(1, q * 1.8)));
  pose.armR = hit ? [-1.45, 0.6 * e.side, 0.2] : [-1.5, -0.5 * e.side, 0.75];
  pose.armL = [-1.1, 0.3 * e.side, -0.3];
  pose.bend = 0.18;
}

// a heavy blow: bends low, everything drawn back, and trembles more and more
function gather(e, pose, t) {
  const q = Math.min(1, e.heavy.t / e.heavy.wait);
  const shake = Math.sin(t * 46) * 0.07 * q;
  pose.bend = 0.12 + 0.42 * easeOut(q) + shake * 0.4;
  pose.turn = 0.75 * easeOut(q);
  pose.armR = [0.5 + 0.5 * q + shake, -0.3, 0.55];
  pose.armL = [-1.3 - 0.3 * q - shake, 0.3, -0.35];
}

export function bossPose(e, dt, t, pose) {
  if (e.state === 'gather' && e.heavy) return gather(e, pose, t);
  if (e.state === 'rush') return Object.assign(pose, { bend: 0.75, turn: -0.35, armR: [-1.7, 0.1, 0.1], armL: [0.8, 0, -0.4] });
  if (e.state === 'slam') slam(e, pose);
  else if (e.state === 'sweep') sweep(e, pose);
  else if (e.state === 'dazed') {
    pose.bend = 0.42 + Math.sin(t * 3) * 0.06;
    pose.armL = [0.25, 0, -0.2];
    pose.armR = [0.25, 0, 0.2];
  } else if (e.state === 'leap') {
    const up = e.lift > 0.1;
    pose.bend = up ? -0.2 : 0.5;
    pose.armL = up ? [-2.9, 0, 0.1] : [0.5, 0, -0.3];
    pose.armR = up ? [-2.9, 0, -0.1] : [0.5, 0, 0.3];
  } else if (e.state === 'hold') {
    pose.bend = 0.35; // the lich leans into his cut
    pose.armR = [-1.9, -0.7, 0.4];
    pose.armL = [-1.2, 0.3, -0.2];
  } else if (e.state === 'cast') cast(e, pose, dt, t);
  else if (e.state === 'wind') {
    pose.bend = 0.38;
    pose.armR = [-2.3, 0.3, 0.2];
  } else if (e.state === 'dash') {
    pose.bend = 0.55;
    pose.armR = [-1.5, 0.2, 0];
    pose.armL = [-1.2, -0.2, 0];
  } else if (e.type === 'lich') pose.armR = [-0.35, 0, 0.35]; // holds its staff out
}

function heavyStep(e) {
  sfx('bossStep', e.x, e.z, { rate: HEAVY[e.type] || 1 });
  puff('smoke', e.x, 0.2, e.z, 0xb8a27c, 4, 1.8, 1.1, 0.6, 0.5, 0, e.r * 0.7);
  if (Math.hypot(P.x - e.x, P.z - e.z) < 12) S.shake = Math.max(S.shake, 0.13);
}

/** Everything about a boss that keeps moving whatever it is doing. */
export function bossAlive(e, dt, t, still) {
  const p = e.parts;
  if (p.core) {
    p.core.rotation.y += dt * 2;
    p.core.scale.setScalar(1 + Math.sin(t * 5) * 0.08);
  }
  if (p.orbit) {
    p.orbit.rotation.y += dt * (e.enraged ? 1.8 : 0.7);
    p.orbit.children.forEach((c, j) => (c.position.y = Math.sin(t * 1.6 + j * 1.3) * 0.7));
  }
  if (e.type === 'lich' && Math.random() < dt * 16)
    puff('spark', e.x + rand(-1, 1), rand(0.1, 1), e.z + rand(-1, 1), 0x5aff9a, 1, 0.4, 0.2, 1, 0.8, -0.3);
  if (p.floats) return;
  const step = Math.floor(e.ph / Math.PI);
  if (step === e.step || e.state !== 'chase' || !still) return;
  e.step = step;
  heavyStep(e);
}
