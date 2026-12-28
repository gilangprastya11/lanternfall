// Binding Circle (C): a ring of light on the ground. Ordinary enemies inside cannot leave, bosses are slowed, and it ends in a blast.
import { flashLight } from '../gfx.js';
import { ringFX, glowFX, burst } from '../fx.js';
import { S, P, L } from '../core/state.js';
import { magicMul, cooldown } from '../core/stats.js';
import { collide } from '../core/collide.js';
import { living, nearest, hitCircle } from '../combat/damage.js';
import { addZone } from '../combat/zones.js';
import { aimPoint } from '../ui/input.js';
import { sfx } from '../ui/sound.js';
import { inFight } from './player.js';

const REST = 10; // seconds
const LASTS = 3.5;
const REACH = 9;
const BOSS_SLOW = 0.3;
const LIGHT = 0xffd890;

export const circleRest = () => cooldown(REST - 0.7 * L('circle'));
const radius = () => 3.4 + 0.4 * L('circle');
const power = () => (26 + 9 * S.wave) * (1 + 0.3 * L('circle')) * magicMul();

function hold(zone, dt) {
  for (const e of living()) {
    if (e.aloft) continue;
    const dx = e.x - zone.x;
    const dz = e.z - zone.z;
    const d = Math.hypot(dx, dz) || 0.01;
    if (e.boss) {
      if (d < zone.r + e.r) e.slow = Math.max(e.slow, BOSS_SLOW);
      continue;
    }
    if (d < zone.r) zone.held.add(e);
    if (!zone.held.has(e)) continue;
    e.slow = Math.max(e.slow, 0.55);
    const edge = zone.r - 0.15;
    if (d <= edge) continue;
    if (d > zone.r + 4) {
      zone.held.delete(e); // it was moved by something else, such as walking out of the world and back
      continue;
    }
    e.x = zone.x + (dx / d) * edge;
    e.z = zone.z + (dz / d) * edge;
    collide(e, e.r * 0.9);
  }
}
function blast(zone) {
  hitCircle(zone.x, zone.z, zone.r, power(), 9, { col: 'fire', stun: 0.4, pcol: [LIGHT, 0xffffff] });
  ringFX(zone.x, zone.z, zone.r * 1.15, LIGHT, 0.5);
  glowFX(zone.x, 1, zone.z, LIGHT, zone.r * 2, 0.4);
  burst(zone.x, 0.6, zone.z, [LIGHT, 0xffffff], 24, 8, 0.18, 0.6, 5);
  flashLight(zone.x, 2, zone.z, LIGHT, 120, 0.4);
  S.shake = Math.max(S.shake, 0.2);
  sfx('circleBlast', zone.x, zone.z);
}

// where the mouse points, else at the nearest enemy, else at your feet
function place() {
  const goal = aimPoint() || nearest(P.x, P.z, REACH) || P;
  const d = Math.hypot(goal.x - P.x, goal.z - P.z) || 1;
  const far = Math.min(d, REACH) / d;
  return { x: P.x + (goal.x - P.x) * far, z: P.z + (goal.z - P.z) * far };
}
export function castCircle() {
  if (!inFight() || S.paused || P.leapT > 0) return;
  if (P.circleT > 0) return sfx('deny');
  P.circleT = circleRest();
  const { x, z } = place();
  addZone({ kind: 'bind', x, z, r: radius(), dur: LASTS, held: new Set(), each: hold, end: blast });
  ringFX(x, z, radius() * 1.3, LIGHT, 0.4);
  sfx('circleCast', x, z);
}
export const updateCircle = dt => (P.circleT = Math.max(0, P.circleT - dt));
