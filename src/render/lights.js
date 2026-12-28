// Moves the lights along with the hero, and tells fog and rain where the nearest lights are.
import { U, LAMPS, sun, lamps, heroLight, lampLights, fxLights } from './core.js';
import { sky } from './mood.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const SHADOW_WIDTH = 54;

// the shadow moves in whole steps of its own pixels, otherwise its edges would shimmer
function moveSun(center) {
  const step = (SHADOW_WIDTH / sun.shadow.mapSize.x) * 8;
  const snap = v => Math.round(v / step) * step;
  sun.target.position.set(snap(center.x), 0, snap(center.z));
  sun.position.copy(sky.sunD.value).multiplyScalar(48).add(sun.target.position);
}
function fade(l, dt) {
  const u = l.userData;
  u.t = Math.max(0, u.t - dt);
  l.intensity = u.t > 0 ? u.i * (u.t / u.d) ** 1.5 : 0;
}
export function stepLights(dt, hero, center) {
  const t = U.uTime.value;
  const night = U.uNight.value;
  moveSun(center);
  heroLight.position.set(hero.x - 0.6, 3.1, hero.z + 1.7);
  heroLight.intensity = night * night * (13 + Math.sin(t * 9) * 0.8 + Math.sin(t * 23) * 0.5);
  const near = lamps
    .map(lamp => ({ lamp, d: Math.hypot(lamp.x - center.x, lamp.z - center.z) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, LAMPS - fxLights.length);
  lampLights.forEach((l, i) => {
    if (!near[i]) return;
    l.position.copy(near[i].lamp);
    l.intensity = night * 13 * clamp(1 - (near[i].d - 15) / 5, 0, 1) * (1 + Math.sin(t * 7 + i * 3) * 0.04);
  });
  fxLights.forEach(l => fade(l, dt));
  fillMist(near, night, t);
}
/** The lights that shine in the fog: flashes first, then the nearest lanterns. */
function fillMist(near, night, t) {
  const at = U.uLamp.value;
  const col = U.uLampC.value;
  fxLights.forEach((l, i) => {
    at[i].set(l.position.x, l.position.y, l.position.z, l.intensity > 0.5 ? 9 : 0);
    col[i].copy(l.color).multiplyScalar(Math.min(l.intensity, 160) * 0.05);
  });
  for (let i = fxLights.length; i < LAMPS; i++) {
    const n = near[i - fxLights.length];
    if (!n) {
      at[i].w = 0;
      continue;
    }
    at[i].set(n.lamp.x, n.lamp.y, n.lamp.z, 6);
    const power = night * 4.2 * clamp(1 - (n.d - 20) / 8, 0, 1) * (1 + Math.sin(t * 7 + n.lamp.x) * 0.06);
    col[i].setRGB(1, 0.56, 0.2).multiplyScalar(power);
  }
}
