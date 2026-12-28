// Moonbeam: a pillar of light that hunts the nearest crowd, or follows the mouse while you aim by hand.
import { scene, flashLight } from '../../gfx.js';
import { K, fxMesh, setO, releaseAll, ringFX, glowFX } from '../../fx.js';
import { S, P } from '../../core/state.js';
import { thickest } from '../../combat/damage.js';
import { addZone } from '../../combat/zones.js';
import { aimPoint } from '../../ui/input.js';
import { sfx } from '../../ui/sound.js';
import { artPower } from './power.js';

const LASTS = 5;
const RADIUS = 2.5;
const SPEED = 8.5;
const EVERY = 0.25; // seconds between hits
const HIT = 0.2; // of the power of an art, each time
const PALE = 0xd8e4ff;

function pillar() {
  const m = fxMesh(K.PILLAR, PALE, 0);
  m.scale.set(RADIUS * 2.6, 15, 1);
  return m;
}
function hunt(zone, dt) {
  if (!zone.goal || zone.goal.dying || (zone.pickT -= dt) <= 0) {
    zone.goal = thickest(zone.x, zone.z, 16, RADIUS);
    zone.pickT = 0.6;
  }
  const to = aimPoint() || zone.goal;
  if (to) {
    const d = Math.hypot(to.x - zone.x, to.z - zone.z);
    const step = Math.min(1, (SPEED * dt) / (d || 1));
    zone.x += (to.x - zone.x) * step;
    zone.z += (to.z - zone.z) * step;
  }
  zone.mesh.position.set(zone.x, 0.1, zone.z);
  zone.light.position.set(zone.x, 0, zone.z);
  setO(zone.light, Math.min(1, zone.t * 5, (zone.dur - zone.t) * 4));
  if (!S.sim && Math.random() < dt * 8) flashLight(zone.x, 2, zone.z, PALE, 70, 0.25);
}

export function beam() {
  const start = aimPoint() || thickest(P.x, P.z, 14, RADIUS) || P;
  const light = pillar();
  scene.add(light);
  addZone({
    kind: 'moon',
    x: start.x,
    z: start.z,
    r: RADIUS,
    dur: LASTS,
    every: EVERY,
    dmg: artPower() * HIT,
    opts: { col: 'zap' },
    light,
    pickT: 0,
    each: hunt,
    gone: () => {
      scene.remove(light);
      releaseAll(light);
    },
  });
  ringFX(start.x, start.z, RADIUS * 2, PALE, 0.6);
  glowFX(start.x, 1.5, start.z, PALE, 8, 0.6);
  sfx('moonbeam');
}
