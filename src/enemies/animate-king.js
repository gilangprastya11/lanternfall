// How the Demon King holds himself and his three weapons. wpn: how far the weapon is tilted in his hand.
import { lerp, easeOut } from '../core/util.js';

// arms as [forward (negative is up), turn, out]
const IDLE = {
  sword: { armR: [-0.25, 0, 0.3], armL: [-0.15, 0, -0.35], wpn: 0.4 },
  spear: { armR: [-0.75, 0, 0.35], armL: [-0.15, 0, -0.35], wpn: -0.75 },
  hammer: { armR: [-1.75, 0.2, 0.15], armL: [-0.2, 0, -0.35], wpn: -0.75 },
};
const BLOWS = {
  right: {
    wind: { armR: [-1.4, -0.8, 0.9], armL: [-0.6, 0, -0.5], turn: -1.15, bend: 0.05, wpn: 1.3 },
    hit: { armR: [-1.4, 0.8, 0], armL: [0.4, 0, -0.6], turn: 1.15, bend: 0.25, wpn: 1.5 },
  },
  left: {
    wind: { armR: [-1.5, 1.0, -0.2], armL: [0.3, 0, -0.5], turn: 1.15, bend: 0.1, wpn: 1.3 },
    hit: { armR: [-1.4, -0.7, 0.9], armL: [-0.8, 0, -0.4], turn: -1.1, bend: 0.22, wpn: 1.5 },
  },
  over: {
    wind: { armR: [-2.9, 0, 0.1], armL: [-2.6, 0, -0.1], turn: 0, bend: -0.28, wpn: -0.3 },
    hit: { armR: [-0.75, 0, 0], armL: [-0.7, 0, 0], turn: 0, bend: 0.55, wpn: 0.75 },
  },
  thrust: {
    wind: { armR: [0.75, 0, 0.25], armL: [-1.3, 0.2, 0], turn: -0.65, bend: 0.12, wpn: -0.72 },
    hit: { armR: [-1.55, 0, 0], armL: [0.6, 0, -0.4], turn: 0.12, bend: 0.3, wpn: 1.3 },
  },
  side: {
    wind: { armR: [-1.45, -1.0, 1.0], armL: [-0.9, 0.3, -0.4], turn: -0.9, bend: 0.2, wpn: 1.4 },
    hit: { armR: [-1.5, 0, 0.9], armL: [-1.2, 0, -0.9], turn: 0, bend: 0.12, wpn: 1.5 },
  },
};

function posed(e, pose) {
  const c = e.chain;
  if (e.state === 'duel' && c) {
    const blow = BLOWS[c.step.pose];
    Object.assign(pose, c.phase === 'wind' ? blow.wind : blow.hit);
    pose.quick = c.phase === 'wind' ? 10 : 34;
  } else if (e.state === 'leap') {
    const down = e.lift > 0.1 && e.jump?.t > 0.6;
    Object.assign(pose, {
      armR: [-2.6, 0, 0.1],
      armL: [-2.3, 0, -0.3],
      bend: down ? 0.5 : -0.2,
      turn: 0,
      wpn: down ? -2.4 : 0.6,
    });
    if (!e.jump) Object.assign(pose, { armR: [-0.9, 0, 0], bend: 0.6, wpn: 1.6, quick: 30 });
  } else if (e.state === 'cast') pose.wpn = -1.1;
  else if (e.state === 'rush') pose.wpn = 1.7;
  else if (e.state === 'gather') pose.wpn = -0.4;
  else if (e.state === 'dazed') pose.wpn = 0.95;
}

export function kingPose(e, dt, t, pose) {
  const p = e.parts;
  const idle = IDLE[e.weapon || 'sword'];
  if (e.state === 'chase') Object.assign(pose, { armR: idle.armR, wpn: idle.wpn, armL: [pose.armL[0], 0, -0.35] });
  posed(e, pose);
  const k = 1 - Math.exp(-(pose.quick || 12) * dt);
  p.hand.rotation.x = lerp(p.hand.rotation.x, pose.wpn ?? idle.wpn, k);
  // the cape swings with his speed
  const fast =
    e.state === 'rush' ? 0.75 : e.state === 'duel' && e.chain?.phase === 'hit' ? 0.5 : e.state === 'chase' ? 0.18 : 0.06;
  p.wind = lerp(p.wind || 0, fast, 1 - Math.exp(-6 * dt));
  p.cape.forEach((c, i) => {
    c.rotation.x =
      (i ? 0.12 : 0.1) +
      p.wind * easeOut(1 - i * 0.2) * 0.8 +
      Math.sin(t * 2.4 - i * 0.8) * (0.04 + p.wind * 0.12) -
      (i ? 0 : p.body.rotation.x * 0.6);
  });
}
