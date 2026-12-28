// Weapon numbers. cd: seconds between attacks, aim: how close an enemy must be before the hero attacks,
// kb: knockback, anim: length of the swing.
import { pick } from '../core/util.js';

export const WEAPONS = {
  sword: { name: 'Greatsword', desc: 'Wide cleaving arcs with heavy knockback.', cd: 0.72, dmg: 28, range: 3.3, arc: 2.5, aim: 5.2, kb: 7, anim: 0.3 },
  bow: { name: 'Hunter Bow', desc: 'Long-range arrows that pierce.', cd: 0.5, dmg: 17, aim: 17, kb: 2.5, speed: 30, anim: 0.25 },
  hammer: { name: 'War Hammer', desc: 'Slow ground slams that stun everything nearby.', cd: 1.15, dmg: 40, range: 3.4, aim: 4.8, kb: 10, anim: 0.42 },
  daggers: { name: 'Twin Daggers', desc: 'Lightning-fast stabs with high critical chance.', cd: 0.21, dmg: 8, range: 2.5, arc: 1.5, aim: 3.6, kb: 1.2, crit: 0.25, anim: 0.16 },
  staff: { name: 'Ember Staff', desc: 'Fire bolts that explode on impact.', cd: 0.85, dmg: 20, aoe: 2.3, aim: 15, kb: 4, speed: 17, anim: 0.3 },
  spear: { name: 'Storm Spear', desc: 'Long thrusts that pierce a whole line.', cd: 0.5, dmg: 23, range: 5.4, width: 1.1, aim: 5.6, kb: 5, anim: 0.24 },
  axe: { name: 'Whirlwind Axe', desc: 'Spins right around, hitting everything beside you.', cd: 0.92, dmg: 34, range: 3.2, aim: 4.2, kb: 6, anim: 0.4 },
  scythe: { name: 'Reaper Scythe', desc: 'Huge sweeps that heal you for every enemy cut.', cd: 0.9, dmg: 30, range: 4.1, arc: 3.3, aim: 5.4, kb: 2, anim: 0.36 },
  katana: { name: 'Wind Katana', desc: 'Quick cuts. Every third one throws a blade of wind.', cd: 0.42, dmg: 15, range: 3.1, arc: 1.9, aim: 6, kb: 2.5, crit: 0.16, speed: 22, anim: 0.2 },
  crossbow: { name: 'Siege Crossbow', desc: 'Heavy bolts that go through everything in a line.', cd: 1.0, dmg: 46, aim: 19, kb: 8, speed: 38, anim: 0.3 },
  chakram: { name: 'Moon Chakram', desc: 'Flies out and back, cutting enemies both ways.', cd: 0.78, dmg: 16, aim: 11, kb: 1.5, speed: 19, anim: 0.26 },
  wand: { name: 'Frost Wand', desc: 'Ice shards that chase enemies and slow them.', cd: 0.4, dmg: 12, aim: 14, kb: 1, speed: 19, anim: 0.22 },
};
export const WEAPON_KEYS = Object.keys(WEAPONS);
export const W_MAX = 12;

// Extra powers found on rare and better weapons.
export const PERKS = {
  burn: { name: 'Burning', desc: 'sets enemies on fire' },
  chill: { name: 'Freezing', desc: 'slows enemies' },
  leech: { name: 'Draining', desc: 'heals you as you hit' },
  keen: { name: 'Keen', desc: '+15% critical chance' },
  quick: { name: 'Quick', desc: '+15% attack speed' },
  long: { name: 'Mighty', desc: '+20% reach and blast size' },
};
const PERKS_BY_RARITY = [0, 1, 1, 2];
export function rollPerks(rarity) {
  const left = Object.keys(PERKS);
  const got = [];
  for (let i = 0; i < PERKS_BY_RARITY[rarity]; i++) {
    const p = pick(left);
    got.push(p);
    left.splice(left.indexOf(p), 1);
  }
  return got;
}
/** A weapon as the hero carries it. */
export const makeWeapon = (type, lvl = 1, rarity = 0, perks = rollPerks(rarity)) => ({ type, lvl, rarity, perks });
