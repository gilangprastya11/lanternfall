// Planar reflections. The world is drawn a second time by a camera below the ground, looking up; puddles, wet paving and
// the pond show that picture. It is only drawn when there is water to see it in.
import * as THREE from 'three';
import { renderer, scene, camera, U, BLANK } from './core.js';
import { pass, blit, tex, HALF_FLOAT } from './fullscreen.js';
import { OK } from './bloom.js';
import { POND } from '../world/terrain.js';

const LEVEL = 0.04; // height of the water
const FAR = 90;
const POND_SEEN = 27; // metres from the middle of the view

const below = new THREE.PerspectiveCamera();
const look = new THREE.Vector3();
const up = new THREE.Vector3();
const plane = new THREE.Plane();
const clip = new THREE.Vector4();
const q = new THREE.Vector4();
const TO_TEXTURE = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
// broken pixels are taken out before the smaller, blurred versions are made, or they would spread
const clean = pass(`${OK}uniform sampler2D t;void main(){gl_FragColor=vec4(ok(texture2D(t,vUv).rgb),1.);}`, { t: tex() });
let raw = null;
let target = null;

/** scale: size of the picture compared to the screen; 0 turns reflections off. */
export const mirrorPasses = () => [clean];
export function sizeMirror(w, h, scale) {
  raw?.dispose();
  target?.dispose();
  raw = target = null;
  U.uMirror.value = BLANK;
  U.uMirrorOn.value = 0;
  if (!scale) return;
  raw = new THREE.WebGLRenderTarget(Math.ceil(w * scale), Math.ceil(h * scale), { ...HALF_FLOAT, depthBuffer: true });
  target = new THREE.WebGLRenderTarget(raw.width, raw.height, HALF_FLOAT);
  Object.assign(target.texture, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
}

function aim() {
  const p = camera.position;
  below.fov = camera.fov;
  below.aspect = camera.aspect;
  below.near = camera.near;
  below.far = FAR;
  below.updateProjectionMatrix();
  below.position.set(p.x, 2 * LEVEL - p.y, p.z);
  camera.getWorldDirection(look);
  up.set(0, 1, 0).applyQuaternion(camera.quaternion);
  below.up.set(up.x, -up.y, up.z);
  below.lookAt(below.position.x + look.x, below.position.y - look.y, below.position.z + look.z);
  below.updateMatrixWorld();
  U.uMirrorM.value.multiplyMatrices(TO_TEXTURE, below.projectionMatrix).multiply(below.matrixWorldInverse);
  cutAtWater(below.projectionMatrix.elements);
}
/** Moves the near side of the view onto the water, so nothing below it is drawn (method by Eric Lengyel). */
function cutAtWater(m) {
  plane.set(up.set(0, 1, 0), -LEVEL).applyMatrix4(below.matrixWorldInverse);
  clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant);
  q.set((Math.sign(clip.x) + m[8]) / m[0], (Math.sign(clip.y) + m[9]) / m[5], -1, (1 + m[10]) / m[14]);
  clip.multiplyScalar(2 / clip.dot(q));
  m[2] = clip.x;
  m[6] = clip.y;
  m[10] = clip.z + 1;
  m[14] = clip.w;
}

export function drawMirror() {
  if (!target) return;
  const at = U.uCenter.value;
  const pond = U.uPond.value && Math.hypot(at.x - POND[0], at.y - POND[1]) < POND_SEEN;
  U.uMirrorOn.value = pond || U.uWet.value > 0.08 ? 1 : 0;
  if (!U.uMirrorOn.value) return;
  aim();
  const { x, y, z, w } = U.uFocus.value;
  const shadows = renderer.shadowMap.autoUpdate;
  U.uFocus.value.set(0, 0, 0, 0); // walls only open up for the real camera
  U.uInMirror.value = 1;
  U.uMirror.value = BLANK; // a picture cannot be drawn while it is being looked at
  renderer.shadowMap.autoUpdate = false;
  renderer.setRenderTarget(raw);
  renderer.render(scene, below);
  clean.uniforms.t.value = raw.texture;
  blit(clean, target);
  renderer.shadowMap.autoUpdate = shadows;
  U.uInMirror.value = 0;
  U.uMirror.value = target.texture;
  U.uFocus.value.set(x, y, z, w);
}
