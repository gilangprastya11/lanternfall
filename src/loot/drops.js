// What falls when something dies.
import * as THREE from 'three';
import { weaponMesh, heartMesh, gemMesh } from '../models.js';
import { armorMesh, cellMesh, flaskMesh, powerupMesh, relicMesh } from '../models/items.js';
import { rand, pick, esc } from '../core/util.js';
import { S, P, L } from '../core/state.js';
import { ST, hasRelic } from '../core/stats.js';
import { WEAPONS, WEAPON_KEYS, W_MAX, makeWeapon } from '../data/weapons.js';
import { RARITY, rollRarity } from '../data/rarity.js';
import { SETS, armorName, makeArmor } from '../data/armor.js';
import { SKILLS, SKILL_KEYS, SKILL_MAX } from '../data/skills.js';
import { RELICS, RELIC_KEYS } from '../data/relics.js';
import { LEVELS } from '../data/difficulty.js';
import { POWERUPS, POWERUP_KEYS } from '../data/powerups.js';
import { icon } from '../data/icons.js';
import { addPickup, GEAR_LIFE, GEAR_LIFE_BOSS, POWERUP_LIFE } from './pickups.js';

export const availSkills = () => SKILL_KEYS.filter(k => L(k) < SKILL_MAX);
const hex = css => new THREE.Color(css).getHex();
const label = (ic, name, extra, color) =>
  `${icon(ic)}<span style="color:${color}">${esc(name)}${extra ? ` <b>${extra}</b>` : ''}</span>`;

export const dropHeart = (x, z) => addPickup('heart', null, x, z, heartMesh());

/** A sip for the health flask. */
export const dropSip = (x, z) =>
  addPickup('sip', null, x, z, flaskMesh(), { color: 0x7ce0a3, label: label('flask', 'Potion', '', '#7ce0a3') });
/** Many cells fall as a few bigger ones. */
export function dropCells(x, z, n) {
  const pieces = Math.min(n, 5);
  for (let i = 0; i < pieces; i++) {
    const worth = Math.floor(n / pieces) + (i < n % pieces ? 1 : 0);
    addPickup('cell', worth, x + rand(-1, 1) * (pieces > 1), z + rand(-1, 1) * (pieces > 1), cellMesh());
  }
}

export function dropSkill(x, z, key) {
  const left = availSkills();
  if (!left.length) return dropHeart(x, z);
  key ||= pick(left);
  return addPickup('skill', key, x, z, gemMesh(hex(SKILLS[key].color)));
}

export function dropPower(x, z, key = pick(POWERUP_KEYS)) {
  const p = POWERUPS[key];
  return addPickup('power', key, x, z, powerupMesh(key, p.hex), { life: POWERUP_LIFE, label: label(key, p.name, '', p.color) });
}

export function dropRelic(x, z, key) {
  const left = RELIC_KEYS.filter(k => !hasRelic(k));
  key ||= pick(left);
  if (!key) return dropSkill(x, z);
  const r = RELICS[key];
  return addPickup('relic', key, x, z, relicMesh(hex(r.color)), { color: hex(r.color), label: label(key, r.name, '', r.color) });
}

// how a weapon hangs in the air, point up
const HANG = { spear: -1, staff: -0.6, axe: -0.6, scythe: -0.7, wand: -0.4, chakram: -0.4, crossbow: -0.45 };
function hangingWeapon({ type, lvl }) {
  const g = new THREE.Group();
  const w = weaponMesh(type, lvl);
  w.rotation.x = type === 'bow' ? Math.PI / 2 : Math.PI;
  w.position.y = type === 'bow' ? 0.1 : (HANG[type] ?? -0.55);
  w.scale.setScalar(0.9);
  g.add(w);
  return g;
}

/** item: from makeWeapon. o: life, lock */
export function dropWeapon(x, z, item, o = {}) {
  const r = RARITY[item.rarity || 0];
  S.waveGear = true;
  return addPickup('weapon', item, x, z, hangingWeapon(item), {
    life: GEAR_LIFE,
    color: r.hex,
    label: label(item.type, WEAPONS[item.type].name, `Lv ${item.lvl}`, r.css),
    ...o,
  });
}
export function dropArmor(x, z, item, o = {}) {
  const r = RARITY[item.rarity];
  S.waveGear = true;
  return addPickup('armor', item, x, z, armorMesh(item.slot, SETS[item.set].color), {
    life: GEAR_LIFE,
    color: r.hex,
    label: label(item.slot, armorName(item), '', r.css),
    ...o,
  });
}

const gearLevel = () => Math.min(W_MAX, 1 + Math.floor((S.wave - 1) / 2.2));
/** A random weapon or piece of armour that suits the wave. bonus lifts the rarity, o.rarity decides it. */
export function dropGear(x, z, bonus = 0, o = {}) {
  const rarity = o.rarity ?? rollRarity(S.wave, ST.luck, bonus);
  if (Math.random() < 0.55) return dropArmor(x, z, makeArmor(rarity, gearLevel()), o);
  const type = Math.random() < 0.25 ? P.weapon.type : pick(WEAPON_KEYS.filter(k => k !== P.weapon.type));
  return dropWeapon(x, z, makeWeapon(type, gearLevel(), rarity), o);
}

function bossDrops(x, z) {
  dropGear(x + 2.2, z, 0.5, { life: GEAR_LIFE_BOSS });
  dropGear(x - 2.2, z + 0.4, 0.5, { life: GEAR_LIFE_BOSS });
  dropRelic(x, z + 2.2);
  dropSkill(x - 1.4, z - 1.4);
  dropSkill(x + 1.4, z - 1.4);
  dropHeart(x, z - 2);
  dropHeart(x - 0.8, z - 0.8);
}
function eliteDrops(x, z, golden) {
  if (golden) {
    dropGear(x + 1, z, 0.35);
    dropPower(x - 1, z);
  } else if (Math.random() < 0.4) dropGear(x + 1, z, 0.15);
  else if (Math.random() < 0.3) dropSip(x + 0.8, z);
  else dropHeart(x + 0.8, z);
  if (Math.random() < Math.max(0.06, 0.4 - 0.04 * S.wave)) dropSkill(x, z);
}

/** Chances per kill. Skill orbs get rarer as the waves get bigger. */
const chances = () => {
  const luck = 1 + ST.luck;
  return [
    [(S.wave < 8 ? 0.026 : 0.018) * luck, dropGear],
    [(0.07 / (1 + 0.5 * S.wave)) * luck, dropSkill],
    [S.wave < 8 ? 0.02 : 0.012, dropHeart],
    [0.017 * luck, dropPower],
  ];
};
const CELL_CHANCE = 0.12;
export function rollDrops(e) {
  if (e.boss) dropCells(e.x, e.z, Math.round((8 + S.wave) * LEVELS[S.level].cells));
  else if (e.elite) dropCells(e.x, e.z, 2);
  else if (Math.random() < CELL_CHANCE * LEVELS[S.level].cells) dropCells(e.x, e.z, 1);
  if (e.boss) return bossDrops(e.x, e.z);
  if (e.elite) return eliteDrops(e.x, e.z, e.trait === 'greedy');
  let r = Math.random();
  for (const [chance, drop] of chances()) {
    if (r < chance) {
      drop(e.x + rand(-0.2, 0.2), e.z + rand(-0.2, 0.2));
      return;
    }
    r -= chance;
  }
}
