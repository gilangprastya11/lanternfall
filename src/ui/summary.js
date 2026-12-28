// The numbers and the build shown on the pause and end screens.
import { S, P, L } from '../core/state.js';
import { SKILLS, SKILL_KEYS } from '../data/skills.js';
import { SLOTS } from '../data/armor.js';
import { RARITY } from '../data/rarity.js';
import { RELICS } from '../data/relics.js';
import { ARTS } from '../data/arts.js';
import { DUOS } from '../data/duos.js';
import { WAVES } from '../data/waves.js';
import { icon } from '../data/icons.js';
import { fmtTime } from './hud.js';

const chip = (ic, color, text = '') =>
  `<span class="chip" style="--c:${color}">${icon(ic)}${text ? `<b>${text}</b>` : ''}</span>`;
const stat = (value, name) => `<div><b>${value}</b><span>${name}</span></div>`;

export function statsHTML() {
  const build = [
    chip(P.weapon.type, RARITY[P.weapon.rarity || 0].css, P.weapon.lvl),
    ...SLOTS.filter(s => P.gear[s]).map(s => chip(s, RARITY[P.gear[s].rarity].css)),
    ...P.relics.map(k => chip(k, RELICS[k].color)),
    chip(P.art, ARTS[P.art].color),
    ...P.duos.map(k => chip(k, DUOS[k].color)),
    ...SKILL_KEYS.filter(k => L(k)).map(k => chip(k, SKILLS[k].color, L(k))),
  ];
  return `<div class="stats">${stat(Math.min(S.wave, WAVES.length), 'wave')}${stat(S.kills, 'kills')}${stat(fmtTime(S.time), 'time')}${stat(S.dmgDealt.toLocaleString(), 'damage')}</div>
  <div class="build">${build.join('')}</div>`;
}
