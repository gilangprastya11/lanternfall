// The camera of a scene: it cuts to a place, or glides there. Always looks at a point, and breathes a little.
import { camera } from '../gfx.js';
import { lerp } from '../core/util.js';
import { S } from '../core/state.js';

const FOV = 36; // of the game
export const lens = { from: [0, 3, 8], at: [0, 1.5, 0], fov: FOV, shake: 0, roll: 0, focus: 5 };
let move = null;
let follow = null;
let speed = 5; // how closely it follows

const smooth = t => t * t * (3 - 2 * t);
const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));

/** shot: { from: [x,y,z], at: [x,y,z], fov, roll } */
export function cut(shot) {
  move = follow = null;
  Object.assign(lens, { fov: FOV, roll: 0 }, shot);
}
export function glide(shot, secs) {
  follow = null;
  move = { t: 0, secs, a: { ...lens }, b: { fov: lens.fov, roll: lens.roll, ...shot } };
}
/** Goes along with somebody: shot(actor) gives the place for every moment. pull: glides there from where it is, this quickly. */
export function goAlong(shot, pull) {
  if (!pull) cut(shot());
  move = null;
  follow = shot;
  speed = pull || 5;
}

/** A shot of a person. a: angle from their front, d: distance, y: height of the camera, ly: height it looks at, side: shifts the picture. */
export function of(p, { a = 0, d = 4, y = 1.7, ly = 1.5, side = 0, fov = FOV, roll = 0, face = p.want ?? p.face } = {}) {
  const q = face + a;
  const [sx, sz] = [Math.sin(q), Math.cos(q)];
  const [ox, oz] = [sz * side, -sx * side];
  return { from: [p.x + sx * d + ox, y, p.z + sz * d + oz], at: [p.x + ox, ly, p.z + oz], fov, roll };
}
export function stepCamera(dt) {
  if (move) {
    move.t = Math.min(move.secs, move.t + dt);
    const k = smooth(move.t / move.secs);
    const { a, b } = move;
    Object.assign(lens, {
      from: mix(a.from, b.from, k),
      at: mix(a.at, b.at, k),
      fov: lerp(a.fov, b.fov, k),
      roll: lerp(a.roll, b.roll, k),
    });
    if (move.t >= move.secs) move = null;
  } else if (follow) {
    const to = follow();
    const k = 1 - Math.exp(-speed * dt);
    Object.assign(lens, { from: mix(lens.from, to.from, k), at: mix(lens.at, to.at, k), fov: lerp(lens.fov, to.fov ?? FOV, k) });
  }
  lens.shake = Math.max(0, lens.shake - dt * 0.8);
}

let shown = FOV;
const setFov = f => {
  if (Math.abs(shown - f) < 0.01) return;
  shown = camera.fov = f;
  camera.updateProjectionMatrix();
};
/** Puts the real camera there. still: no swaying, for people who do not like movement. */
export function placeCamera(still) {
  const t = S.titleT;
  const [x, y, z] = lens.from;
  const sway = still ? 0 : 0.018;
  const shake = still ? 0 : lens.shake * lens.shake * 0.5;
  camera.position.set(
    x + Math.sin(t * 0.7) * sway + Math.sin(t * 47) * shake,
    y + Math.sin(t * 0.93 + 1) * sway + Math.sin(t * 61) * shake,
    z + Math.cos(t * 0.61) * sway + Math.cos(t * 42) * shake,
  );
  camera.lookAt(...lens.at);
  if (lens.roll) camera.rotateZ(lens.roll);
  setFov(lens.fov);
  camera.updateMatrixWorld();
}
export const resetCamera = () => setFov(FOV);
