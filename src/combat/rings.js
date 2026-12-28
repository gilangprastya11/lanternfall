// Waves that run outwards over the ground. They hurt where they pass: dash through, or be far away.
import { scene } from '../gfx.js';
import { K, fxMesh, releaseAll, puff } from '../fx.js';
import { TAU } from '../core/util.js';
import { S, P, G } from '../core/state.js';
import { hurtPlayer } from '../hero/player.js';

const THICK = 0.5;

/** o: speed, far, dmg, color, wait (seconds before it starts) */
export function sendRing(x, z, o) {
  const mesh = fxMesh(K.RUNE, o.color || 0xffb060, 1);
  mesh.userData.u.uA.value.x = 40;
  mesh.position.set(x, 0.12, z);
  mesh.scale.setScalar(0.01);
  scene.add(mesh);
  G.waves.push({ x, z, r: 0, t: 0, hit: false, speed: 9, far: 12, ...o, mesh });
}
export function removeRing(i) {
  const [w] = G.waves.splice(i, 1);
  scene.remove(w.mesh);
  releaseAll(w.mesh);
}
export function updateRings(dt) {
  for (let i = G.waves.length - 1; i >= 0; i--) {
    const w = G.waves[i];
    w.r += w.speed * dt;
    w.mesh.scale.setScalar(w.r / 0.85);
    w.mesh.userData.u.uO.value = Math.min(1, (w.far - w.r) / 2.5);
    if (!S.sim && Math.random() < dt * 50) {
      const a = Math.random() * TAU;
      puff('smoke', w.x + Math.sin(a) * w.r, 0.2, w.z + Math.cos(a) * w.r, 0xb8a27c, 1, 0.5, 0.8, 0.4, 0.8);
    }
    if (!w.hit && Math.abs(Math.hypot(P.x - w.x, P.z - w.z) - w.r) < THICK) {
      w.hit = P.inv <= 0 && P.dashT <= 0;
      hurtPlayer(w.dmg, w.x, w.z);
    }
    if (w.r >= w.far) removeRing(i);
  }
}
