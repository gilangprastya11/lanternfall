// Adds up everything that makes the hero stronger: skills, armour, set bonuses, relics and power-ups.
import { P, L } from './state.js';
import { SETS, SLOTS } from '../data/armor.js';
import { RELICS } from '../data/relics.js';
import { WEAPONS } from '../data/weapons.js';
import { RARITY } from '../data/rarity.js';
import { UPGRADES, UPGRADE_KEYS } from '../data/upgrades.js';
import { bought } from '../meta/cells.js';

const ZERO = {
  armor: 0,
  hp: 0,
  hpMul: 0,
  dmg: 0,
  magic: 0,
  aspd: 0,
  crit: 0,
  critDmg: 0,
  move: 0,
  dashCd: 0,
  cdr: 0,
  regen: 0,
  thorns: 0,
  luck: 0,
};
const BASE_HP = 100;
const FURY = 1.6;

/** The hero's current totals. Read these; call recalc() after anything changes. */
export const ST = { ...ZERO };

const add = stats => {
  for (const [k, v] of Object.entries(stats || {})) ST[k] += v;
};
export const hasRelic = k => P.relics.includes(k);
export const hasDuo = k => P.duos.includes(k);
export const setCount = set => SLOTS.filter(s => P.gear[s]?.set === set).length;
export const activeSets = () => Object.keys(SETS).filter(s => setCount(s) >= 2);

export function recalc() {
  Object.assign(ST, ZERO);
  for (const slot of SLOTS) add(P.gear[slot]?.stats);
  for (const set of activeSets()) {
    add(SETS[set].two);
    if (setCount(set) >= 4) add(SETS[set].four);
  }
  for (const r of P.relics) add(RELICS[r].stats);
  for (const k of UPGRADE_KEYS) for (let i = 0; i < bought(k); i++) add(UPGRADES[k].stats);
  const maxHp = Math.round((BASE_HP + 20 * L('vital') + ST.hp) * (1 + ST.hpMul));
  const gained = maxHp - P.maxHp;
  P.maxHp = maxHp;
  P.hp = Math.min(maxHp, P.hp + Math.max(0, gained)); // new health arrives filled
}

/** Perfect Flow: the part of extra damage for the seconds without a hit. */
export const flow = () => (hasDuo('flow') ? Math.min(0.3, 0.01 * P.flowT) : 0);
const might = () => (1 + 0.15 * L('might')) * (1 + flow()) * (P.furyT > 0 ? FURY : 1);
export const dmgMul = () => might() * (1 + ST.dmg);
export const magicMul = () => might() * (1 + ST.magic);
/** Spell and pet cooldowns, shortened by gear. */
export const cooldown = secs => secs * (1 - Math.min(0.5, ST.cdr));
export const moveSpeed = () => 6.4 * (1 + 0.08 * L('swift') + ST.move);
export const dashCooldown = () => 1.1 * (1 - Math.min(0.5, ST.dashCd));

export const hasPerk = k => P.weapon.perks?.includes(k) || false;

/** The weapon in hand with level, rarity, skills and gear counted in. */
export function wStats() {
  const { type, lvl, rarity = 0 } = P.weapon;
  const W = WEAPONS[type];
  const speed = 1 + 0.1 * L('swift') + ST.aspd + (hasPerk('quick') ? 0.15 : 0);
  return {
    W,
    lvl,
    dmg: W.dmg * (1 + 0.22 * (lvl - 1)) * RARITY[rarity].power * dmgMul(),
    cd: (W.cd * (1 - 0.03 * (lvl - 1))) / speed,
    reach: (1 + 0.03 * (lvl - 1)) * (hasPerk('long') ? 1.2 : 1),
    crit: (W.crit ?? 0.08) + ST.crit + (hasPerk('keen') ? 0.15 : 0),
  };
}
