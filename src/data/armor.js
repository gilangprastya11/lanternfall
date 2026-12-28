// Armour: four slots, three sets. Wearing two or four pieces of one set gives a bonus.
import { pick } from '../core/util.js';
import { RARITY } from './rarity.js';

export const SLOTS = ['helm', 'chest', 'gloves', 'boots'];

export const SETS = {
  guardian: {
    name: 'Guardian',
    color: 0x8fb4d8,
    names: { helm: 'Guardian Helm', chest: 'Guardian Plate', gloves: 'Guardian Gauntlets', boots: 'Guardian Greaves' },
    stats: {
      helm: { armor: 9, hp: 12 },
      chest: { armor: 16, hp: 25 },
      gloves: { armor: 7, dmg: 0.06 },
      boots: { armor: 7, hp: 10, regen: 0.3 },
    },
    two: { armor: 18 },
    four: { hp: 60, thorns: 0.5 },
  },
  ranger: {
    name: 'Ranger',
    color: 0x6fae4e,
    names: { helm: 'Ranger Hood', chest: 'Ranger Jerkin', gloves: 'Ranger Grips', boots: 'Ranger Boots' },
    stats: {
      helm: { armor: 4, crit: 0.05 },
      chest: { armor: 8, aspd: 0.08 },
      gloves: { armor: 3, crit: 0.04, critDmg: 0.15 },
      boots: { armor: 3, move: 0.08, dashCd: 0.1 },
    },
    two: { crit: 0.1 },
    four: { aspd: 0.2, critDmg: 0.5 },
  },
  arcane: {
    name: 'Arcane',
    color: 0x9a6ae0,
    names: { helm: 'Arcane Circlet', chest: 'Arcane Robe', gloves: 'Arcane Wraps', boots: 'Arcane Slippers' },
    stats: {
      helm: { armor: 3, magic: 0.12 },
      chest: { armor: 7, magic: 0.16, hp: 10 },
      gloves: { armor: 2, magic: 0.08, cdr: 0.05 },
      boots: { armor: 3, move: 0.04, cdr: 0.07 },
    },
    two: { magic: 0.15 },
    four: { magic: 0.25, cdr: 0.15 },
  },
};

// how each stat is written on a label, and how much it counts when two pieces are compared
export const STAT_TEXT = {
  armor: [v => `+${Math.round(v)} armour`, 1],
  hp: [v => `+${Math.round(v)} health`, 0.5],
  dmg: [v => `+${Math.round(v * 100)}% weapon damage`, 100],
  magic: [v => `+${Math.round(v * 100)}% magic and pets`, 90],
  aspd: [v => `+${Math.round(v * 100)}% attack speed`, 110],
  crit: [v => `+${Math.round(v * 100)}% critical chance`, 130],
  critDmg: [v => `+${Math.round(v * 100)}% critical damage`, 30],
  move: [v => `+${Math.round(v * 100)}% move speed`, 90],
  dashCd: [v => `${Math.round(v * 100)}% faster dash`, 40],
  cdr: [v => `${Math.round(v * 100)}% faster spells`, 120],
  regen: [v => `+${v.toFixed(1)} health per second`, 20],
  thorns: [v => `returns ${Math.round(v * 100)}% of damage taken`, 20],
};
export const describe = stats =>
  Object.entries(stats)
    .map(([k, v]) => STAT_TEXT[k][0](v))
    .join(', ');

export function makeArmor(rarity, lvl, slot = pick(SLOTS), set = pick(Object.keys(SETS))) {
  const power = RARITY[rarity].power * (1 + 0.07 * (lvl - 1));
  const stats = {};
  for (const [k, v] of Object.entries(SETS[set].stats[slot])) stats[k] = v * power;
  return { slot, set, rarity, lvl, stats };
}
export const armorName = a => SETS[a.set].names[a.slot];
export const armorScore = a => (a ? Object.entries(a.stats).reduce((s, [k, v]) => s + v * STAT_TEXT[k][1], 0) : 0);
