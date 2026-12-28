// The Demon King fights in steps: every blow is warned about, lands, and leads to the next. A chain of steps is one attack.
import { slashFX, thrustFX, slamFX, burst, puff } from '../../../fx.js';
import { rand, turnTo, clamp } from '../../../core/util.js';
import { S, P } from '../../../core/state.js';
import { collide } from '../../../core/collide.js';
import { hurtPlayer } from '../../../hero/player.js';
import { warn, moveWarning, endWarning } from '../../../combat/telegraph.js';
import { inside } from '../../../combat/areas.js';
import { sfx } from '../../../ui/sound.js';
import { share, toHero } from '../common.js';

const AIMS = 0.6; // share of the warning in which he still turns
const HIT = 0.16; // seconds a blow lasts

/**
 * step: pose: name in animate-king.js, wait: seconds of warning, after: seconds until the next step, mul: share of his damage,
 * area(e, a): the dangerous shape, turn: angle away from the hero, lunge: metres he moves with the blow,
 * land(e, shape): anything else that happens, spin: turns all the way around, hit: how long the blow lasts
 */
export function fight(e, steps, rest = 0.7) {
  e.state = 'duel';
  e.st = 99; // ends by itself
  e.chain = { steps, i: -1, rest };
  next(e);
}

const faster = e => [1, 0.94, 0.86][e.phase - 1];

function next(e) {
  const c = e.chain;
  const step = c.steps[++c.i];
  if (!step) {
    e.state = 'chase';
    e.chain = null;
    return;
  }
  Object.assign(c, { step, t: 0, phase: 'wind', wait: step.wait * faster(e), hit: step.hit || HIT });
  e.lockA = toHero(e) + (step.turn || 0);
  if (!step.area) return;
  c.shape = step.area(e, e.lockA);
  c.tele = warn(c.shape, c.wait);
  c.shape.safe?.forEach(s => warn({ ...s, calm: true }, c.wait, null, 0x6fe8ff));
  sfx('warn', e.x, e.z, { rate: 1 / c.wait, vol: 0.8 });
}

function draw(e, s) {
  const color = e.def.slamCol;
  if (s.len) thrustFX(s.x, s.z, s.a, s.len, color);
  else if (s.half) slashFX(s.x, s.z, s.a, s.r, s.half * 2, color, 1.5, e.chain.i % 2 ? -1 : 1);
  else {
    slamFX(s.x, s.z, s.r, color);
    burst(s.x, 0.3, s.z, [color, 0x3a303c], 16, 8, 0.24, 0.6, 5);
  }
  S.shake = Math.max(S.shake, s.half || s.len ? 0.25 : 0.55);
}

function strike(e, c) {
  const { step } = c;
  c.phase = 'hit';
  c.t = 0;
  if (c.tele) endWarning(c.tele);
  c.tele = null;
  if (step.area) {
    c.shape = step.area(e, e.lockA);
    if (!step.quiet) draw(e, c.shape);
    sfx('swingBoss', e.x, e.z, { rate: step.pitch || 1 });
    if (inside(c.shape, P.x, P.z, 0.25)) hurtPlayer(share(e, step.mul), e.x, e.z, e);
  }
  step.land?.(e, c.shape);
}

/** Runs the chain. Every frame. */
export function updateChain(e, dt) {
  const c = e.chain;
  if (e.state !== 'duel' || !c) return;
  const { step } = c;
  c.t += dt;
  if (c.phase === 'wind') {
    if (c.t < c.wait * AIMS) e.lockA = turnTo(e.lockA, toHero(e) + (step.turn || 0), 12, 6, dt);
    e.face = e.lockA - (step.turn || 0) * 0.5;
    if (c.tele) {
      moveWarning(c.tele, step.area(e, e.lockA));
      c.tele.t = Math.min(c.t, c.wait);
    }
    if (c.t >= c.wait) strike(e, c);
    return;
  }
  if (c.phase === 'hit') {
    if (step.lunge) {
      const v = (step.lunge / c.hit) * dt;
      e.x += Math.sin(e.lockA) * v;
      e.z += Math.cos(e.lockA) * v;
      collide(e, e.r * 0.8);
      if (!S.sim) puff('smoke', e.x, 0.3, e.z, 0x6a5060, 2, 1.4, 1.2, 0.5, 0.5, 0, 0.8);
    }
    if (step.spin) e.face += clamp(dt / c.hit, 0, 1) * Math.PI * 2;
    if (c.t < c.hit) return;
    c.phase = 'rest';
    c.t = 0;
    return;
  }
  if (c.t >= (c.i === c.steps.length - 1 ? c.rest : step.after || 0.12)) next(e);
}

/* the shapes he uses most */
export const arc = (r, half) => (e, a) => ({ x: e.x, z: e.z, a, r, half });
export const lane = (len, w) => (e, a) => ({ x: e.x, z: e.z, a, len, w });
export const round = r => e => ({ x: e.x, z: e.z, r });
export const spot = (r, far) => (e, a) => ({ x: e.x + Math.sin(a) * far, z: e.z + Math.cos(a) * far, r });
export const near = (r, d) => {
  const a = rand(0, Math.PI * 2);
  const far = Math.sqrt(Math.random()) * d;
  return [P.x + P.vx * 0.25 + Math.sin(a) * far, P.z + P.vz * 0.25 + Math.cos(a) * far, r];
};
