// Runs the scenes of the story. A scene is an async function that waits for people to walk, cameras to move and lines to be read.
// Skipping a scene stops it wherever it is: every wait ends with SKIP, and what comes after the scene starts.
import { scene } from '../gfx.js';
import { giveMat } from '../models.js';
import { releaseAll, updateFx, updateParticles } from '../fx.js';
import { buildPerson } from '../models/people.js';
import { hero } from '../hero/hero.js';
import { $, angTo } from '../core/util.js';
import { S, P } from '../core/state.js';
import { showScreen } from '../ui/hud.js';
import { openLine, closeDialog, updateDialog, speaking } from '../ui/dialog.js';
import { animatePerson } from './act.js';
import { stepCamera, resetCamera } from './camera.js';
import { PEOPLE } from './people.js';
import { showEdge } from '../world/edge.js';

const SKIP = new Error('scene skipped');
let tasks = []; // what the scene is waiting for: { step(dt) => done, resolve, reject }
let actors = [];
let props = [];
let over = null; // what happens after the scene

export const inStory = () => S.phase === 'story';

/* waiting */
function task(step) {
  const p = new Promise((resolve, reject) => tasks.push({ step, resolve, reject }));
  p.catch(() => {}); // a walk nobody waits for may be skipped as well
  return p;
}
/** Waits for something that somebody else does. */
export const until = done => task(done);
export const wait = secs => task(dt => (secs -= dt) <= 0);
const quiet = p => (p.catch(() => {}), p);
export const all = (...list) => quiet(Promise.all(list));
/** Calls each(share from 0 to 1) every frame for that long. */
export const during = (secs, each) => {
  let t = 0;
  return task(dt => {
    t = Math.min(secs, t + dt);
    each(t / secs);
    return t >= secs;
  });
};

/* people */
function join(parts, more) {
  const a = { parts, pose: 'stand', ph: 0, stride: 0, speed: 0, seed: Math.random() * 9, size: 1, face: 0, ...more };
  actors.push(a);
  return a;
}
/** Brings somebody from people.js onto the stage. */
export function enter(name, x, z, face = 0, more = {}) {
  const look = PEOPLE[name];
  const parts = buildPerson({ key: name, ...look });
  scene.add(parts.root);
  const a = join(parts, {
    who: name,
    name: look.name,
    color: look.color,
    size: look.size || 1,
    lanternHand: !!look.lantern,
    x,
    z,
    face,
    want: face,
    pose: look.pose || 'stand',
    ...more,
  });
  animatePerson(a, 1, S.titleT);
  return a;
}
/** The hero plays too. Where they stand is where the game thinks they are, so light and shadow follow. */
export function heroActor(x, z, face, more = {}) {
  Object.assign(P, { x, z, face, vx: 0, vz: 0, dashT: 0, inv: 0 });
  hero.root.rotation.order = 'YXZ';
  const a = join(hero, { who: 'hero', name: 'You', color: '#ffd27a', loud: true, want: face });
  for (const k of ['x', 'z', 'face']) Object.defineProperty(a, k, { get: () => P[k], set: v => (P[k] = v) });
  const u = hero.mat.userData.u;
  u.uFlash.value = 0;
  u.uGlowC.value.setRGB(0, 0, 0);
  Object.assign(a, more);
  animatePerson(a, 1, S.titleT);
  return a;
}
export const armed = on => hero.wpn.forEach(w => (w.visible = on));
export function leave(a) {
  actors = actors.filter(o => o !== a);
  if (a.parts === hero) return;
  scene.remove(a.parts.root);
  releaseAll(a.parts.root);
  giveMat(a.parts.mat);
}
export const turnTo = (a, to) => (a.want = typeof to === 'number' ? to : angTo(to.x - a.x, to.z - a.z));
/** Walks to a place, through the points given one after another. */
export const walk = (a, speed, ...points) => quiet(goThere(a, speed, points));
async function goThere(a, speed, points) {
  const trip = (a.trip = {}); // a new walk ends the one before
  for (const [x, z] of points)
    await task(dt => {
      if (a.trip !== trip) return true;
      const [dx, dz] = [x - a.x, z - a.z];
      const d = Math.hypot(dx, dz);
      const step = speed * dt;
      a.speed = speed;
      if (d <= step) {
        [a.x, a.z] = [x, z];
        return true;
      }
      a.want = angTo(dx, dz);
      a.x += (dx / d) * step;
      a.z += (dz / d) * step;
      return false;
    });
  if (a.trip === trip) a.speed = 0;
}
/** Says one or more lines, one after another. who: a person, or null for the story itself. */
export const say = (who, ...lines) => quiet(speak(who, lines));
async function speak(who, lines) {
  const before = who?.pose;
  for (const text of lines) {
    let read = false;
    if (who && ['stand', 'hips', 'shy'].includes(before)) who.pose = 'talk';
    openLine(who?.name || '', who?.color || '', text, () => (read = true));
    await task(() => {
      if (who?.pose === 'talk' && !speaking()) who.pose = before;
      return read;
    });
  }
  if (who?.pose === 'talk') who.pose = before;
}

/* things */
/** Adds an object to the scene until it is over. every(dt, t): called each frame. */
export function place(object, every) {
  (object.parent || scene).add(object);
  props.push({ object, every });
  return object;
}
/** Something that has to happen every frame until the scene is over. */
export const eachFrame = every => void props.push({ every });
export function removeProp(object) {
  props = props.filter(p => p.object !== object);
  object.parent?.remove(object);
  releaseAll(object);
}

/* the dark, and eyelids */
const veil = { now: 0, to: 0, speed: 2, color: '#000' };
const lids = { now: 0, to: 0, speed: 2 };
export function fade(to, secs = 1, color = veil.color) {
  Object.assign(veil, { to, speed: 1 / Math.max(0.01, secs), color });
  if (secs <= 0) veil.now = to;
  return wait(secs);
}
/** 1 closes the eyes of whoever is looking. */
export function eyes(to, secs = 0.5) {
  Object.assign(lids, { to, speed: 1 / Math.max(0.01, secs) });
  if (secs <= 0) lids.now = to;
  return wait(secs);
}
const towards = (v, dt) => (v.now += Math.max(-v.speed * dt, Math.min(v.speed * dt, v.to - v.now)));
let drawn = '';
/** Every frame, also after a scene, so the dark can lift. */
export function updateVeil(dt) {
  towards(veil, dt);
  towards(lids, dt);
  const state = `${veil.now.toFixed(3)} ${veil.color} ${lids.now.toFixed(3)}`;
  if (state === drawn) return;
  drawn = state;
  $('veil').style.opacity = veil.now;
  $('veil').style.background = veil.color;
  $('lids').hidden = lids.now <= 0.001;
  $('lids').style.setProperty('--shut', lids.now);
}
/** Words in the middle of the dark. */
export async function card(text, secs = 2.4) {
  $('card').textContent = text;
  $('card').classList.add('on');
  try {
    await wait(secs);
  } finally {
    $('card').classList.remove('on');
  }
  await wait(0.5);
}

/* the scene itself */
/** Everybody and everything of the last scene leaves. */
export function clearStage() {
  actors.slice().forEach(leave);
  actors = [];
  props.forEach(p => p.object && removeProp(p.object));
  props = [];
}
function end() {
  tasks = [];
  closeDialog();
  $('card').classList.remove('on');
  document.body.classList.remove('story');
  showEdge(true);
  Object.assign(lids, { now: 0, to: 0 });
  const next = over;
  over = null;
  armed(true);
  hero.root.visible = true;
  hero.root.rotation.set(0, P.face, 0, 'XYZ');
  hero.root.position.y = hero.body.position.z = 0;
  resetCamera();
  clearStage();
  next?.();
  Object.assign(veil, { to: 0, speed: 1.4 });
}
/** play: the scene. after: what happens then, also when it is skipped. Tests that run without pictures go straight on. */
export function playScene(play, after) {
  if (S.sim) return after();
  over = after;
  S.phase = 'story';
  showScreen(null);
  $('hud').hidden = true;
  document.body.classList.add('story');
  showEdge(false);
  play().then(
    () => end(),
    err => {
      if (err !== SKIP) {
        S.errors++;
        console.error(err);
      }
      end();
    },
  );
}
export function skipScene() {
  if (!inStory()) return;
  const waiting = tasks;
  tasks = [];
  Object.assign(veil, { now: 1, to: 1, color: '#000' });
  waiting.forEach(t => t.reject(SKIP));
}

/** People go on moving after the last scene, while the result is shown. */
export function animateActors(dt) {
  for (const a of actors) if (S.phase === 'story' || a.parts !== hero) animatePerson(a, dt, S.titleT);
  for (const p of props) p.every?.(dt, S.titleT);
}
export function updateStory(dt) {
  updateDialog(dt);
  const now = tasks;
  tasks = [];
  const open = now.filter(t => {
    if (!t.step(dt)) return true;
    t.resolve();
    return false;
  });
  tasks = [...open, ...tasks];
  animateActors(dt);
  stepCamera(dt);
  updateFx(dt);
  updateParticles(dt);
}
