// The two places a run can be in: the village, and the demon realm behind the portal. Only one is there at a time;
// everything that asks for walls, lamps or smoke gets those of the place the hero is in.
import * as THREE from 'three';
import { scene, lamps, U } from '../gfx.js';
import { obstacles, chimneys } from '../world.js';
import { VILLAGE_WAVES } from '../data/waves.js';
import { gridInit } from '../core/collide.js';
import { buildAbyss } from './abyss/index.js';
import { edgeLook, edgeLights } from './edge.js';

const places = {}; // name: { group, walls, lights, smoke }
export const realm = { now: 'village' };
/** Where a wave is fought. */
export const realmOf = wave => (wave > VILLAGE_WAVES ? 'abyss' : 'village');
export const inAbyss = () => realm.now === 'abyss';

const swap = (list, items) => list.splice(0, list.length, ...items);

/** Remembers what is standing now as a place with this name. objects: what belongs to it. */
export function keepPlace(name, objects) {
  const group = new THREE.Group();
  scene.add(group);
  group.add(...objects);
  const lights = lamps.filter(l => !edgeLights.includes(l));
  places[name] = { group, walls: [...obstacles], lights, smoke: [...chimneys] };
}

// built the first time somebody goes there
function build(name) {
  swap(obstacles, []);
  swap(lamps, []);
  swap(chimneys, []);
  const first = scene.children.length;
  buildAbyss();
  keepPlace(name, scene.children.slice(first));
}

export function enterRealm(name) {
  if (realm.now === name) return;
  if (!places[name]) build(name);
  realm.now = name;
  for (const [key, p] of Object.entries(places)) p.group.visible = key === name;
  const { walls, lights, smoke } = places[name];
  swap(obstacles, walls);
  swap(lamps, [...lights, ...edgeLights]);
  swap(chimneys, smoke);
  U.uPond.value = name === 'village' ? 1 : 0;
  gridInit();
  edgeLook(name);
}
