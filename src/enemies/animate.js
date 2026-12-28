// Moving the enemy models: appearing, being hit, dying. How each body type walks is in animate-kinds.js.
import { puff } from '../fx.js';
import { rand, clamp, easeOut } from '../core/util.js';
import { S, G } from '../core/state.js';
import { freeEnemy } from './spawn.js';
import { animateBody } from './animate-kinds.js';
import { drawPlate } from './plate.js';
import { bodyParticles } from './bodies.js';

const APPEAR = 0.35; // seconds
const isSlime = e => e.type === 'slime' || e.type === 'mother';

// topple back while burning away from the edges
function animateDying(e, dt) {
  const q = 1 - e.dying / e.dieT;
  const u = e.mat.userData.u;
  u.uFlash.value = Math.max(0, 0.8 - q * 4);
  u.uDis.value = clamp((q - 0.12) / 0.88, 0, 1) * 0.95 + 0.02;
  e.x += e.kx * dt * 0.6;
  e.z += e.kz * dt * 0.6;
  const y = e.def.flies ? -q * 0.8 : Math.sin(Math.min(1, q * 2) * Math.PI) * (e.boss ? 0 : 0.35);
  e.g.position.set(e.x, y, e.z);
  if (e.type === 'dragon')
    animateBody(e, dt, S.time); // sinks to the ground by itself
  else e.g.rotation.x = -easeOut(Math.min(1, q * 1.4)) * (isSlime(e) ? 0 : 1.25);
  const flat = isSlime(e) ? q * 0.6 : 0;
  e.g.scale.set(e.scale * (1 + flat), e.scale * (1 - flat), e.scale * (1 + flat));
  if (Math.random() < dt * (e.boss ? 60 : 16))
    puff(
      'spark',
      e.x + rand(-e.r, e.r),
      rand(0.1, e.h * 0.6),
      e.z + rand(-e.r, e.r),
      0xffa040,
      1,
      0.5,
      e.boss ? 0.26 : 0.13,
      0.8,
      1.8,
      -0.5,
    );
}

// grows out of its portal, squashes when hit
function place(e, hit) {
  const appear = e.spawnT > 0 ? 1 - e.spawnT / APPEAR : 1;
  const size = e.scale * Math.max(0.01, easeOut(appear));
  const squash = hit * (e.boss ? 0.03 : 0.14);
  const pop = appear < 1 ? 1 + Math.sin(appear * Math.PI) * 0.25 : 1;
  e.g.scale.set(size * (1 + squash), size * pop * (1 - squash), size * (1 + squash));
  e.g.position.set(e.x, e.lift || 0, e.z);
  e.g.rotation.y = e.face;
  e.g.rotation.x = -hit * (e.boss ? 0.02 : 0.16);
}

function rage(e, dt, t) {
  const g = 0.45 + 0.25 * Math.sin(t * 8);
  e.mat.userData.u.uGlowC.value.setRGB(g * 1.5, g * 0.2, g * 0.1);
  if (Math.random() < dt * 14)
    puff(
      'spark',
      e.x + rand(-1, 1) * e.r,
      rand(0.3, 1) * e.h * 0.7,
      e.z + rand(-1, 1) * e.r,
      0xff5a2a,
      1,
      0.4,
      0.2,
      0.9,
      1.8,
      -0.6,
    );
}

export function animateEnemies(dt, t) {
  for (let i = G.enemies.length - 1; i >= 0; i--) {
    const e = G.enemies[i];
    if (e.dying) {
      e.dying -= dt;
      if (e.dying <= 0) {
        freeEnemy(e);
        G.enemies.splice(i, 1);
      } else if (!S.sim) animateDying(e, dt);
      continue;
    }
    if (S.sim) continue;
    const hit = Math.max(0, e.flash) / 0.1;
    place(e, hit);
    const u = e.mat.userData.u;
    u.uFlash.value = hit * (e.boss ? 0.16 : e.elite || e.def.mass >= 3 ? 0.3 : 0.5);
    drawPlate(e);
    bodyParticles(e, dt);
    if (e.enraged) rage(e, dt, t);
    if (S.freezeT > 0 && !e.boss)
      u.uFlash.value = Math.max(u.uFlash.value, 0.22); // iced over
    else animateBody(e, dt, t);
    if (e.parts.head) e.parts.head.rotation.z = e.stun > 0 || e.state === 'dazed' ? Math.sin(t * 20) * 0.18 : 0;
    if ((e.stun > 0 || e.state === 'dazed') && Math.random() < dt * 10)
      puff('spark', e.x + rand(-0.4, 0.4), e.h + 0.2, e.z + rand(-0.4, 0.4), 0xffe060, 1, 0.8, 0.14, 0.5, 0.6);
  }
}
