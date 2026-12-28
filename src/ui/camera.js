// The camera and drawing each frame.
import * as THREE from 'three';
import { canvas, camera, draw, stepGfx, GRADE } from '../gfx.js';
import { obstacles } from '../world.js';
import { setPointScale } from '../fx.js';
import { clamp, lerp } from '../core/util.js';
import { S, P } from '../core/state.js';
import { updateMarker } from '../hero/marker.js';
import { inFight } from '../hero/player.js';
import { lens, placeCamera } from '../story/camera.js';
import { updateLabels } from './labels.js';
import { updateHUD } from './hud.js';
import { updateSound } from './sound.js';

export const CAM_OFF = new THREE.Vector3(0, 17.5, 13.5);
/** The view widens as the waves, and the crowds, get bigger. */
const zoomFor = wave => Math.min(1.25, 1 + 0.015 * Math.max(0, wave - 1));
let zoom = 1;
export const camTarget = new THREE.Vector3(0, 0, 8);
export const calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

export const camPos = new THREE.Vector3(),
  camLook = new THREE.Vector3(),
  tPos = new THREE.Vector3(),
  tLook = new THREE.Vector3();
// title orbit: pick the direction with the clearest view of the hero
let titleAngle = null;
const titleA = () =>
  (titleAngle ??= (() => {
    let best = 0,
      bs = -1;
    for (let a = -0.9; a <= 0.9; a += 0.1) {
      let m = 9;
      for (const o of obstacles)
        for (let w = -0.3; w <= 0.31; w += 0.15)
          for (let d = 2; d <= 10; d++)
            m = Math.min(
              m,
              Math.hypot(Math.sin(a + w) * d - 1.5 - o.x, 8 + Math.cos(a + w) * d - o.z) - o.r * (o.r < 1.3 ? 2.6 : 1),
            );
      m -= Math.abs(a) * 0.5;
      if (m > bs) {
        bs = m;
        best = a;
      }
    }
    return best;
  })());
let camBlend = 1; // 1 = title shot, 0 = play view
function renderStory(dt) {
  placeCamera(calm);
  const [ax, ay, az] = lens.at;
  camTarget.set(ax, 0, az);
  camBlend = 0;
  stepGfx(dt, P, camTarget, false, camera.position.distanceTo(tLook.set(ax, ay, az)));
  GRADE.hurt.value = 0;
  setPointScale(canvas.height);
  updateLabels(dt);
  updateMarker(dt);
  updateSound(dt);
  draw();
}
export function render(dt) {
  if (S.phase === 'story' || S.phase === 'won') return renderStory(dt);
  const title = S.phase === 'title',
    asp = camera.aspect;
  if (!title) {
    const k = 1 - Math.exp(-8 * dt);
    camTarget.x = lerp(camTarget.x, P.x, k);
    camTarget.z = lerp(camTarget.z, P.z, k);
  } else {
    camTarget.set(P.x, 0, P.z);
  }
  const portrait = asp < 0.9 ? 1.45 : asp < 1.3 ? 1.15 : 1;
  zoom = lerp(zoom, zoomFor(S.wave), 1 - Math.exp(-0.8 * dt));
  camPos.copy(camTarget).addScaledVector(CAM_OFF, portrait * zoom);
  camLook.set(camTarget.x, 0.8, camTarget.z);
  camBlend = clamp(camBlend + ((title ? 1 : -1) * dt) / 1.3, 0, 1);
  if (S.phase !== 'intro' && !title) camBlend = 0;
  if (camBlend > 0) {
    // low cinematic orbit around the hero, framed clear of the menu
    const a = Math.sin(S.titleT * 0.11) * 0.2 + titleA(),
      d = asp < 0.9 ? 10.5 : 7.6,
      side = asp < 0.9 ? 0 : -1.75 * Math.min(1.25, asp / 1.6),
      dy = asp < 0.9 ? -1.1 : 0;
    const sn = Math.sin(a),
      cs = Math.cos(a),
      e = camBlend * camBlend * (3 - 2 * camBlend);
    tPos.set(P.x + sn * d + cs * side, 2.3 + Math.sin(S.titleT * 0.17) * 0.25, P.z + cs * d - sn * side);
    tLook.set(P.x + cs * side, 1.65 + dy, P.z - sn * side);
    camPos.lerp(tPos, e);
    camLook.lerp(tLook, e);
  }
  camera.position.copy(camPos);
  if (S.shake > 0) {
    S.shake = Math.max(0, S.shake - dt * 1.8);
    if (!calm) {
      const k = S.shake * S.shake * 0.8,
        q = S.titleT * 47;
      camera.position.x += Math.sin(q) * k;
      camera.position.y += Math.sin(q * 1.3 + 1) * k;
      camera.position.z += Math.cos(q * 0.9) * k;
    }
  }
  camera.lookAt(camLook);
  camera.updateMatrixWorld();
  stepGfx(S.paused ? 0 : dt, P, camTarget, camBlend < 0.5);
  GRADE.hurt.value = lerp(GRADE.hurt.value, inFight() && P.hp / P.maxHp < 0.3 ? 0.28 + Math.sin(S.titleT * 5) * 0.1 : 0, 0.1);
  setPointScale(canvas.height);
  updateLabels(dt);
  updateMarker(dt);
  if (!title) updateHUD(dt);
  updateSound(dt);
  draw();
}
