// Time of day and weather: fades light, fog, wetness and colours from one mood to the next.
import * as THREE from 'three';
import { MOODS } from '../data/moods.js';
import { U, scene, sun, hemi } from './core.js';
import { GRADE } from './grade.js';
import { MIST } from './fog.js';

const COLORS = ['sun', 'sky', 'gnd', 'fog', 'top'];
const SPEED = 0.9; // how quickly one mood turns into the next, per second
const lerp = (a, b, t) => a + (b - a) * t;

const read = m => ({ ...m, ...Object.fromEntries(COLORS.map(k => [k, new THREE.Color(m[k])])) });
const moods = Object.fromEntries(Object.entries(MOODS).map(([name, m]) => [name, read(m)]));
const copy = m =>
  Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v.isColor ? v.clone() : Array.isArray(v) ? [...v] : v]));

let name = 'lantern'; // the title screen
let goal = moods[name];
const now = copy(goal);

export const sky = {
  top: { value: now.top },
  hor: { value: now.fog },
  sunC: { value: now.sun },
  sunD: { value: new THREE.Vector3() },
  uNight: U.uNight,
  uTime: U.uTime,
  uNoise: U.uNoise,
  uInMirror: U.uInMirror,
};
export const currentMood = () => name;
export function setMood(to, instant) {
  if (!moods[to]) return;
  name = to;
  goal = moods[to];
  if (instant) stepMood(1e3);
}

export function stepMood(dt) {
  const k = 1 - Math.exp(-SPEED * dt);
  for (const [key, to] of Object.entries(goal)) {
    if (to.isColor) now[key].lerp(to, k);
    else if (Array.isArray(to)) to.forEach((v, i) => (now[key][i] = lerp(now[key][i], v, k)));
    else now[key] = lerp(now[key], to, k);
  }
  light();
  weather();
  grade();
}
function light() {
  sun.color.copy(now.sun);
  sun.intensity = now.si;
  hemi.color.copy(now.sky);
  hemi.groundColor.copy(now.gnd);
  hemi.intensity = now.hi;
  scene.environmentIntensity = now.env;
  U.uNight.value = now.night;
  U.uCloud.value = now.cloud;
  U.uRim.value.setRGB(...now.rim);
  const flat = Math.cos(now.el);
  sky.sunD.value.set(Math.sin(now.az) * flat, Math.sin(now.el), Math.cos(now.az) * flat);
}
function weather() {
  scene.fog.color.copy(now.fog);
  scene.fog.near = now.near;
  scene.fog.far = now.far;
  U.uWet.value = now.wet;
  U.uRain.value = now.rain;
  MIST.thick.value = now.mist;
  MIST.air.value.copy(now.fog).multiplyScalar(0.62);
  MIST.beam.value.copy(now.sun).multiplyScalar(now.si * 0.2);
  MIST.sunD.value.copy(sky.sunD.value);
}
function grade() {
  GRADE.exposure.value = now.ex;
  GRADE.sat.value = now.sat;
  GRADE.vib.value = now.vib;
  GRADE.con.value = now.con;
  GRADE.bloom.value = now.bloom;
  for (const k of ['lift', 'gain', 'dark', 'light']) GRADE[k].value.setRGB(...now[k]);
}
stepMood(1e3);
