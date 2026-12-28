// What you carry: the row of icons under the health bar, and the panel that compares gear on the ground.
import { $, esc } from '../core/util.js';
import { P, G } from '../core/state.js';
import { activeSets, setCount } from '../core/stats.js';
import { WEAPONS, PERKS } from '../data/weapons.js';
import { RARITY } from '../data/rarity.js';
import { SLOTS, SETS, armorName, describe } from '../data/armor.js';
import { RELICS } from '../data/relics.js';
import { ARTS } from '../data/arts.js';
import { DUOS } from '../data/duos.js';
import { icon } from '../data/icons.js';
import { isUpgrade } from '../loot/gear.js';

const rarityOf = item => RARITY[item.rarity || 0];
const chip = (ic, color, text, title) =>
  `<div class="chip" title="${esc(title)}" style="--c:${color}">${icon(ic)}${text === '' ? '' : `<b>${text}</b>`}</div>`;

export const gearName = ({ kind, item }) => (kind === 'weapon' ? WEAPONS[item.type].name : armorName(item));
/** One line that says what a piece of gear does. */
export function gearText({ kind, item }) {
  if (kind === 'armor') return describe(item.stats);
  const perks = (item.perks || []).map(p => `${PERKS[p].name}: ${PERKS[p].desc}`);
  return [WEAPONS[item.type].desc, ...perks].join(' ');
}

/** Redraws the icons. Call after anything you wear or hold changes. */
export function updateGear() {
  const { type, lvl } = P.weapon;
  $('weaponCard').innerHTML = chip(type, rarityOf(P.weapon).css, lvl, WEAPONS[type].name);
  $('gear').innerHTML = SLOTS.map(slot => {
    const item = P.gear[slot];
    if (!item) return `<div class="chip empty">${icon(slot)}</div>`;
    return chip(slot, rarityOf(item).css, activeSets().includes(item.set) ? setCount(item.set) : '', armorName(item));
  }).join('');
  $('relics').innerHTML = P.relics.map(k => chip(k, RELICS[k].color, '', RELICS[k].name)).join('');
}

let shown = null;
/** Shows what the gear at your feet would change. */
export function updateGearPrompt() {
  const pk = G.near;
  if (pk === shown) return;
  shown = pk;
  const box = $('swap');
  box.hidden = !pk;
  if (!pk) return;
  const { item, kind } = pk;
  const worn = kind === 'weapon' ? P.weapon : P.gear[item.slot];
  const better = isUpgrade(pk);
  const level = kind === 'weapon' ? ` Lv ${item.lvl}` : '';
  const old = worn && { kind, item: worn };
  box.innerHTML = `
    <kbd class="kbd-only">E</kbd>
    <i style="color:${rarityOf(item).css}">${icon(kind === 'weapon' ? item.type : item.slot)}</i>
    <div>
      <b style="color:${rarityOf(item).css}">${esc(gearName(pk))}${level}</b>
      <em class="${better ? 'up' : 'down'}">${better ? 'Stronger' : 'Weaker'}</em>
      <p>${esc(gearText(pk))}</p>
      ${old ? `<p class="old">Now: ${esc(gearName(old))}${kind === 'weapon' ? ` Lv ${worn.lvl}` : `, ${esc(describe(worn.stats))}`}</p>` : ''}
    </div>`;
}

/** The full list on the pause screen. */
export function gearList() {
  const row = (ic, color, name, text) =>
    `<li><i style="color:${color}">${icon(ic)}</i><div><b style="color:${color}">${esc(name)}</b><p>${esc(text)}</p></div></li>`;
  const rows = [
    row(
      P.weapon.type,
      rarityOf(P.weapon).css,
      `${WEAPONS[P.weapon.type].name} Lv ${P.weapon.lvl}`,
      gearText({ kind: 'weapon', item: P.weapon }),
    ),
  ];
  for (const slot of SLOTS) {
    const item = P.gear[slot];
    if (item) rows.push(row(slot, rarityOf(item).css, armorName(item), describe(item.stats)));
  }
  for (const set of activeSets()) {
    const four = setCount(set) >= 4 ? `, ${describe(SETS[set].four)}` : '';
    rows.push(row('chest', '#ffe9b0', `${SETS[set].name} set (${setCount(set)} of 4)`, describe(SETS[set].two) + four));
  }
  rows.push(row(P.art, ARTS[P.art].color, `Lantern: ${ARTS[P.art].name}`, ARTS[P.art].desc));
  for (const k of P.duos) rows.push(row(k, DUOS[k].color, `Duo: ${DUOS[k].name}`, DUOS[k].desc));
  for (const k of P.relics) rows.push(row(k, RELICS[k].color, RELICS[k].name, RELICS[k].desc));
  return `<ul class="gearlist">${rows.join('')}</ul>`;
}
