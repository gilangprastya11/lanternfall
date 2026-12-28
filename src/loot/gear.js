// Wearing weapons and armour: what counts as better, and swapping.
import { audio } from '../audio.js';
import { burst } from '../fx.js';
import { S, P } from '../core/state.js';
import { recalc } from '../core/stats.js';
import { WEAPONS, W_MAX } from '../data/weapons.js';
import { RARITY } from '../data/rarity.js';
import { armorName, armorScore } from '../data/armor.js';
import { equipHeroWeapon, wearArmor } from '../hero/hero.js';
import { heal } from '../hero/player.js';
import { dropWeapon, dropArmor } from './drops.js';
import { toast } from '../ui/hud.js';
import { updateGear } from '../ui/gear-panel.js';
import { sfx } from '../ui/sound.js';

export const weaponScore = w => RARITY[w.rarity || 0].power * (1 + 0.22 * (w.lvl - 1)) * (1 + 0.06 * (w.perks?.length || 0));

export function isUpgrade({ kind, item }) {
  if (kind === 'weapon') return item.type === P.weapon.type || weaponScore(item) > weaponScore(P.weapon) * 1.05;
  return armorScore(item) > armorScore(P.gear[item.slot]) * 1.02;
}
/** Picked up just by touching it: the same weapon, an empty slot, or a better piece of the same set. */
export function takesByItself({ kind, item }) {
  if (kind === 'weapon') return item.type === P.weapon.type;
  const worn = P.gear[item.slot];
  return !worn || (worn.set === item.set && armorScore(item) > armorScore(worn));
}

function mergeWeapon(item) {
  const cur = P.weapon;
  const better = (item.rarity || 0) > (cur.rarity || 0);
  if (cur.lvl >= W_MAX && !better) {
    heal(30);
    toast(`${WEAPONS[cur.type].name} is maxed. Healed instead`, cur.type);
    return;
  }
  cur.lvl = Math.min(W_MAX, Math.max(cur.lvl + 1, item.lvl));
  if (better) {
    cur.rarity = item.rarity;
    cur.perks = item.perks;
  }
  toast(`${WEAPONS[cur.type].name} upgraded to Lv ${cur.lvl}`, cur.type, RARITY[cur.rarity || 0].css);
}

function equipWeapon(item) {
  if (item.type === P.weapon.type) return mergeWeapon(item);
  const old = P.weapon;
  P.weapon = { ...item };
  dropWeapon(P.x, P.z, old, { lock: true });
  toast(`Equipped ${WEAPONS[item.type].name} Lv ${item.lvl}`, item.type, RARITY[item.rarity || 0].css);
}
function equipArmor(item) {
  const old = P.gear[item.slot];
  P.gear[item.slot] = item;
  if (old) dropArmor(P.x, P.z, old, { lock: true });
  toast(`Wearing ${armorName(item)}`, item.slot, RARITY[item.rarity].css);
}

export function equip({ kind, item }) {
  if (kind === 'weapon') equipWeapon(item);
  else equipArmor(item);
  recalc();
  P.atkT = Math.min(P.atkT, 0.1);
  equipHeroWeapon();
  wearArmor();
  updateGear();
  sfx('equip');
  if (S.phase !== 'title') audio.jingle('levelup');
  burst(P.x, 1.2, P.z, [0xffd166, 0xffffff], 14, 4, 0.14, 0.5, 4);
}
