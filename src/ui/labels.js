// Damage numbers and labels that float over the world.
import * as THREE from 'three';
import { camera } from '../gfx.js';
import { $ } from '../core/util.js';
import { S, G } from '../core/state.js';

export const labelsEl = $('labels');
export const nums = [];
for (let i = 0; i < 60; i++) {
  const d = document.createElement('div');
  d.className = 'num';
  d.style.display = 'none';
  labelsEl.appendChild(d);
  nums.push({ el: d, life: 0, x: 0, y: 0, z: 0 });
}
let numNext = 0;
export function dmgNumber(x, y, z, v, crit, color, owner = null) {
  if (S.sim) return;
  if (owner && owner.num && owner.num.owner === owner && owner.num.life > 0.3) {
    // rapid hits add up in one number
    const n = owner.num;
    n.sum += v;
    n.el.textContent = n.sum;
    if (crit) n.el.className = 'num crit';
    n.life = 0.6;
    n.x = x;
    n.z = z;
    n.y = Math.min(n.y, y + 0.7);
    return;
  }
  const n = nums[numNext];
  numNext = (numNext + 1) % nums.length;
  n.el.textContent = v;
  n.el.className = 'num' + (crit ? ' crit' : '') + (color ? ' ' + color : '');
  n.el.style.display = 'block';
  n.life = 0.75;
  n.x = x;
  n.y = y;
  n.z = z;
  n.sum = v;
  n.owner = owner;
  if (owner) owner.num = n;
}
export const _p = new THREE.Vector3();
export function toScreen(x, y, z) {
  _p.set(x, y, z).project(camera);
  return [((_p.x + 1) / 2) * window.innerWidth, ((1 - _p.y) / 2) * window.innerHeight, _p.z < 1];
}
export function updateLabels(dt) {
  for (const n of nums) {
    if (n.life <= 0) continue;
    n.life -= dt;
    n.y += dt * 1.6;
    if (n.life <= 0) {
      n.el.style.display = 'none';
      continue;
    }
    const [sx, sy, vis] = toScreen(n.x, n.y, n.z);
    n.el.style.transform = `translate(${sx | 0}px,${sy | 0}px) translate(-50%,-50%) scale(${0.8 + Math.min(1, (0.75 - n.life) * 8) * 0.3})`;
    n.el.style.opacity = vis ? Math.min(1, n.life * 3) : 0;
  }
  for (const pk of [...G.pickups, ...G.chests]) {
    if (!pk.label) continue;
    const [sx, sy, vis] = toScreen(pk.x, 2.3, pk.z);
    pk.label.style.transform = `translate(${sx | 0}px,${sy | 0}px) translate(-50%,-100%)`;
    pk.label.style.opacity = vis ? 1 : 0;
  }
}
