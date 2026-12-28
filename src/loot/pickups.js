// Things lying on the ground: putting them there, making gear fade away, and picking them up.
import * as THREE from 'three';
import { scene } from '../gfx.js';
import { K, fxMesh, releaseAll, puff, ringFX } from '../fx.js';
import { rand } from '../core/util.js';
import { S, P, G, L } from '../core/state.js';
import { collide } from '../core/collide.js';
import { labelsEl } from '../ui/labels.js';
import { sfx } from '../ui/sound.js';
import { collect } from './collect.js';
import { takesByItself, equip, isUpgrade } from './gear.js';

export const GEAR_LIFE = 20; // seconds a weapon or armour stays on the ground
export const GEAR_LIFE_BOSS = 40;
export const POWERUP_LIFE = 14;
const BLINK = 5; // the last seconds, when it flashes and counts down
const GEAR_REACH = 1.9;
const SPARKS = { heart: 0xff8fa8, power: 0xfff0c0, relic: 0xffe08a, sip: 0x7ce0a3, cell: 0x6fd8ff };
const CELL_REACH = 5; // cells come from further away

const isGear = pk => pk.kind === 'weapon' || pk.kind === 'armor';
export const fetchable = pk => !isGear(pk) && pk.delay <= 0;

/**
 * mesh: what lies there. o: item (its data), life (seconds, or nothing to stay), label (html), color (beam), lock (must step away first)
 */
export function addPickup(kind, item, x, z, mesh, o = {}) {
  const at = { x, z };
  collide(at, 0.4);
  const g = new THREE.Group();
  g.add(mesh);
  if (o.color) {
    const beam = fxMesh(K.PILLAR, o.color, 0.9);
    beam.scale.set(2, 6.5, 1);
    beam.position.y = -0.95;
    const ring = fxMesh(K.RUNE, o.color, 1);
    ring.userData.u.uA.value.x = 10;
    ring.scale.setScalar(1.15);
    ring.position.y = -0.92;
    g.add(beam, ring);
  }
  g.position.set(at.x, 1, at.z);
  scene.add(g);
  const pk = {
    kind,
    item,
    x: at.x,
    z: at.z,
    g,
    spin: mesh,
    t: Math.random() * 6,
    delay: o.lock ? 1.2 : 0.35,
    vy: 5,
    y: 0.2,
    life: o.life || 0,
    lock: !!o.lock,
    label: null,
  };
  if (o.label && !S.sim) {
    pk.label = document.createElement('div');
    pk.label.className = 'wlabel';
    pk.label.innerHTML = o.label + '<em></em>';
    labelsEl.appendChild(pk.label);
  }
  G.pickups.push(pk);
  return pk;
}

export function removePickup(pk) {
  scene.remove(pk.g);
  releaseAll(pk.g);
  pk.label?.remove();
  const i = G.pickups.indexOf(pk);
  if (i >= 0) G.pickups.splice(i, 1);
}

// counts down only while there is fighting, so nothing is lost while you choose a boon
function fade(pk, dt) {
  if (!pk.life) return false;
  pk.life -= dt;
  const left = Math.ceil(pk.life);
  if (pk.life <= BLINK) {
    pk.g.visible = Math.sin(pk.life * (pk.life < 2 ? 26 : 15)) > -0.35;
    if (pk.label && pk.shown !== left) {
      pk.shown = left;
      pk.label.lastChild.textContent = `${Math.max(0, left)}s`;
      pk.label.classList.add('going');
    }
  }
  if (pk.life > 0) return false;
  puff('smoke', pk.x, 0.8, pk.z, 0xb0a898, 8, 1.2, 0.8, 0.7, 1);
  puff('spark', pk.x, 0.8, pk.z, 0xffe2a0, 10, 1.6, 0.13, 0.8, 1.6);
  sfx('portal', pk.x, pk.z, { rate: 1.6, vol: 0.4 });
  removePickup(pk);
  return true;
}

function bounce(pk, dt) {
  pk.t += dt;
  pk.delay -= dt;
  if (pk.y < 1 || pk.vy > 0) {
    pk.vy -= 18 * dt;
    pk.y = Math.max(1, pk.y + pk.vy * dt);
    if (pk.y === 1) pk.vy = 0;
  }
  pk.g.position.set(pk.x, pk.y + Math.sin(pk.t * 3) * 0.12, pk.z);
  pk.spin.rotation.y += dt * 2;
  if (!S.sim && Math.random() < dt * 3)
    puff(
      'spark',
      pk.x + rand(-0.4, 0.4),
      pk.y + rand(-0.4, 0.5),
      pk.z + rand(-0.4, 0.4),
      SPARKS[pk.kind] || 0xffe2a0,
      1,
      0.2,
      0.12,
      0.9,
      0.9,
      -0.2,
    );
}

function drift(pk, d, reach, vacuum, dt) {
  if (pk.kind === 'cell') reach += CELL_REACH;
  if (isGear(pk) || pk.delay > 0 || !(d < reach || vacuum || pk.called)) return;
  const k = Math.min(1, ((vacuum || pk.called ? 20 : 12) * dt) / Math.max(d, 0.01));
  pk.x += (P.x - pk.x) * k;
  pk.z += (P.z - pk.z) * k;
}

function tryTake(pk, d) {
  if (pk.delay > 0 || P.hp <= 0) return;
  if (!isGear(pk)) {
    if (d < 0.9) {
      collect(pk);
      removePickup(pk);
    }
    return;
  }
  if (pk.lock) {
    if (d > 1.8) pk.lock = false;
    return;
  }
  if (d < 1.2 && (takesByItself(pk) || (S.bot && isUpgrade(pk)))) take(pk);
}
function take(pk) {
  removePickup(pk);
  equip(pk);
  ringFX(P.x, P.z, 1.8, 0xffd166, 0.4);
}

/** vacuum: everything but gear flies to the hero. resting: gear does not fade. */
export function updatePickups(dt, vacuum, resting = false) {
  const reach = 2 + 1.5 * L('magnet');
  let near = null;
  let best = GEAR_REACH;
  for (const pk of [...G.pickups]) {
    if (!resting && fade(pk, dt)) continue;
    const d = Math.hypot(P.x - pk.x, P.z - pk.z);
    drift(pk, d, reach, vacuum, dt);
    bounce(pk, dt);
    tryTake(pk, d);
    if (isGear(pk) && pk.delay <= 0 && d < best && G.pickups.includes(pk)) {
      best = d;
      near = pk;
    }
  }
  G.near = near;
}

/** The E key: swap to the gear you are standing on. */
export function swapGear() {
  if (G.near && !S.paused && P.hp > 0) take(G.near);
}
