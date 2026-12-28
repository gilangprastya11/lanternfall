// Drawing. Each effect has its own file in render/; this one puts them in order and draws a frame.
//   reflections → the world → contact shadows → fog → bloom → colours
import * as THREE from 'three';
import { U, canvas, renderer, scene, camera, sun, heroLight, lampLights, fxLights } from './render/core.js';
import { TIERS, Q } from './render/quality.js';
import { buildAhead } from './render/fullscreen.js';
import { paintSurfaces } from './render/surfaces.js';
import { sizeMirror, drawMirror, mirrorPasses } from './render/mirror.js';
import { sizeFog, drawFog, fogPasses } from './render/fog.js';
import { sizeAo, drawAo, aoPasses } from './render/ao.js';
import { sizeBloom, drawBloom, bloomPasses } from './render/bloom.js';
import { GRADE, drawGrade, gradePasses } from './render/grade.js';
import { stepMood } from './render/mood.js';
import { stepLights } from './render/lights.js';

export { mulberry, NOISE } from './render/noise.js';
export { U, canvas, renderer, scene, camera, hemi, sun, lamps, flashLight, noMirror } from './render/core.js';
export { TIERS, Q, setQuality, govern, applyTier as initTier } from './render/quality.js';
export { lit, MAT, BUMP, TAME } from './render/material.js';
export { layerOf } from './render/surfaces.js';
export { Kit } from './render/kit.js';
export { GRADE } from './render/grade.js';
export { sky, setMood, currentMood } from './render/mood.js';

let picture = null; // the world in full brightness range, before fog and colours

export function resize() {
  const w = Math.max(1, window.innerWidth);
  const h = Math.max(1, window.innerHeight);
  const T = TIERS[Q.tier];
  const dpr = Math.min(window.devicePixelRatio || 1, T.dpr);
  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h, false);
  U.uPx.value = dpr;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  sizeTargets(Math.floor(w * dpr), Math.floor(h * dpr), T);
}
function sizeTargets(w, h, T) {
  picture?.depthTexture.dispose();
  picture?.dispose();
  picture = T.post
    ? new THREE.WebGLRenderTarget(w, h, {
        type: THREE.HalfFloatType,
        samples: T.msaa,
        depthTexture: new THREE.DepthTexture(w, h),
      })
    : null;
  sizeMirror(w, h, T.mirror);
  sizeFog(w, h, T.fog);
  sizeAo(w, h, T.ao);
  sizeBloom(w, h, T.post);
}
window.addEventListener('resize', resize);

Q.onChange.push(T => {
  renderer.toneMapping = T.post ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
  if (sun.shadow.mapSize.x !== T.shadow) {
    sun.shadow.mapSize.set(T.shadow, T.shadow);
    sun.shadow.map?.dispose();
    sun.shadow.map = null;
  }
  const byImportance = [heroLight, fxLights[0], lampLights[0], fxLights[1], lampLights[1], lampLights[2]];
  byImportance.forEach((l, i) => (l.visible = i < T.lights));
  resize();
});

/** Tells an effect how to turn the depth texture back into positions. */
function view(material) {
  const tall = Math.tan((camera.fov * Math.PI) / 360);
  const u = material.uniforms;
  u.d.value = picture.depthTexture;
  u.nf.value.set(camera.near, camera.far);
  u.pj.value.set(tall * camera.aspect, tall);
}
export function draw() {
  renderer.info.reset();
  drawMirror();
  renderer.setRenderTarget(picture);
  if (!picture) renderer.toneMappingExposure = GRADE.exposure.value * 1.05;
  renderer.render(scene, camera);
  if (!picture) return;
  renderer.autoClear = false;
  const ao = drawAo(view);
  const fog = drawFog(view);
  const bloom = drawBloom(picture);
  drawGrade(view, { picture, bloom, ao, fog });
  renderer.autoClear = true;
}

/** Gets everything ready before the first frame, so that nothing stutters when it first appears. */
export function prepare() {
  renderer.setRenderTarget(picture);
  renderer.compile(scene, camera);
  renderer.setRenderTarget(null);
  if (picture) {
    buildAhead([...mirrorPasses(), ...aoPasses(), ...fogPasses(), ...bloomPasses()], picture);
    buildAhead(gradePasses(), null);
  }
  paintSurfaces();
}

const p = new THREE.Vector3();
/** Per frame: light, weather and focus. hero: { x, z } */
/** focus: how far away the picture is sharp, when that is not where the hero stands. */
export function stepGfx(dt, hero, center, playing, focus) {
  U.uTime.value += dt;
  stepMood(dt);
  stepLights(dt, hero, center);
  U.uHero.value.set(hero.x, 0, hero.z);
  U.uCenter.value.set(center.x, center.z - 3);
  p.set(hero.x, 1, hero.z);
  if (!playing) {
    U.uFocus.value.z = 0;
    if (focus) GRADE.dof.value.set(focus, Math.max(4.5, focus * 1.3), 0.9);
    else GRADE.dof.value.set(camera.position.distanceTo(p), 9, 1);
    return;
  }
  const depth = -p.clone().applyMatrix4(camera.matrixWorldInverse).z;
  p.project(camera);
  const { width, height } = canvas;
  U.uFocus.value.set((p.x * 0.5 + 0.5) * width, (p.y * 0.5 + 0.5) * height, height * 0.17, depth);
  GRADE.dof.value.set(depth, 13, 0.85);
}
