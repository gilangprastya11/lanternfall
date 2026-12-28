// Treasure chests: a reason to explore the bigger map. Stand next to one to open it.
import { scene } from '../gfx.js';
import { chestMesh } from '../models/items.js';
import { releaseAll, burst, puff, ringFX } from '../fx.js';
import { TAU, rand } from '../core/util.js';
import { arena } from '../core/arena.js';
import { nearWalls } from '../core/collide.js';
import { S, P, G } from '../core/state.js';
import { WAVES } from '../data/waves.js';
import { icon } from '../data/icons.js';
import { labelsEl } from '../ui/labels.js';
import { curseHero, curseLength } from '../hero/curse.js';
import { flaskSize } from '../hero/flask.js';
import { dropCells, dropGear, dropPower, dropRelic, dropHeart, dropSip, dropSkill } from './drops.js';
import { sfx } from '../ui/sound.js';

const OPEN_TIME = 0.7; // seconds next to it
const REACH = 2;
const RELIC_CHANCE = 0.2;
const CURSED_FROM = 3; // wave
const CURSED_CHANCE = 0.4;
const CURSED_TIME = 1.8; // long enough to think again

function place() {
  for (let i = 0; i < 40; i++) {
    const a = rand(0, TAU);
    const r = rand(arena.r * 0.45, arena.r - 4);
    const x = Math.sin(a) * r;
    const z = Math.cos(a) * r;
    if (Math.hypot(x - P.x, z - P.z) < 14) continue;
    if (nearWalls(x, z).some(o => Math.hypot(x - o.x, z - o.z) < o.r + 1.6)) continue;
    return [x, z];
  }
  return null;
}

function removeChest(c) {
  scene.remove(c.g);
  releaseAll(c.g);
  c.label?.remove();
  G.chests.splice(G.chests.indexOf(c), 1);
}
export function clearChests() {
  for (const c of [...G.chests]) removeChest(c);
}
/** New chests at the start of a wave. The ones left behind are gone. */
export function placeChests(wave) {
  clearChests();
  const n = wave < 2 ? 0 : wave < 8 ? 1 : wave < 15 ? 2 : 3;
  for (let i = 0; i < n; i++) addChest(false);
  if (wave >= CURSED_FROM && !WAVES[wave - 1].boss && Math.random() < CURSED_CHANCE) addChest(true);
}
export function addChest(cursed, at = place()) {
  if (!at) return;
  const g = chestMesh(cursed);
  g.position.set(at[0], 0, at[1]);
  g.rotation.y = rand(0, TAU);
  scene.add(g);
  const c = { x: at[0], z: at[1], g, t: 0, open: 0, done: false, cursed };
  if (cursed && !S.sim) {
    c.label = document.createElement('div');
    c.label.className = 'wlabel cursed';
    c.label.innerHTML = `${icon('skull')}<span>Cursed chest</span><em></em>`;
    labelsEl.appendChild(c.label);
  }
  G.chests.push(c);
}
// close by, the label says what it costs
function warn(c) {
  if (!c.label) return;
  const text = Math.hypot(P.x - c.x, P.z - c.z) < 7 ? `Great loot, but any hit kills you for ${curseLength()} kills` : '';
  if (c.said !== text) c.label.lastChild.textContent = c.said = text;
}

function spillCursed(c) {
  dropGear(c.x + 1.6, c.z + 0.6, 0, { life: 40, rarity: Math.random() < 0.35 ? 3 : 2 });
  dropRelic(c.x - 1.6, c.z + 0.6);
  dropSkill(c.x, c.z + 1.7);
  dropCells(c.x, c.z - 1.6, 6);
  curseHero();
}
function spill(c) {
  c.done = true;
  c.label?.remove();
  c.label = null;
  sfx('chest', c.x, c.z);
  ringFX(c.x, c.z, 3, 0xffd070, 0.5);
  burst(c.x, 1, c.z, [0xffd166, 0xfff0c0], 26, 5, 0.16, 0.9, 7);
  if (c.cursed) return spillCursed(c);
  dropGear(c.x + 1.6, c.z + 0.6, 0.3, { life: 30 });
  dropPower(c.x - 1.6, c.z + 0.6);
  if (P.sips < flaskSize()) dropSip(c.x, c.z + 1.7);
  else dropHeart(c.x, c.z + 1.7);
  if (Math.random() < RELIC_CHANCE && S.wave >= 4) dropRelic(c.x, c.z - 1.8);
}

export function updateChests(dt) {
  for (const c of [...G.chests]) {
    if (c.done) {
      c.open = Math.min(1, c.open + dt * 3);
      c.g.userData.open(c.open);
      c.t += dt;
      if (c.t > 6) removeChest(c);
      continue;
    }
    const near = Math.hypot(P.x - c.x, P.z - c.z) < REACH;
    c.t = near ? c.t + dt : 0;
    warn(c);
    if (near && !S.sim && Math.random() < dt * 20)
      puff('spark', c.x + rand(-0.6, 0.6), 0.9, c.z + rand(-0.4, 0.4), c.cursed ? 0xc0306a : 0xffd070, 1, 0.5, 0.14, 0.6, 1.6);
    if (c.t < (c.cursed ? CURSED_TIME : OPEN_TIME)) continue;
    c.t = 0;
    spill(c);
  }
}
