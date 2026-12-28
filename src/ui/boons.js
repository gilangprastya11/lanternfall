// The choice of three between waves: skills, sometimes a duo, and after a few waves first a new art for the lantern.
import { audio } from '../audio.js';
import { shuffle, $, esc } from '../core/util.js';
import { S, P, L } from '../core/state.js';
import { WEAPONS, W_MAX } from '../data/weapons.js';
import { SKILLS } from '../data/skills.js';
import { ARTS, ART_KEYS, ART_WAVES } from '../data/arts.js';
import { DUOS } from '../data/duos.js';
import { icon } from '../data/icons.js';
import { equipHeroWeapon } from '../hero/hero.js';
import { learnArt } from '../hero/lantern.js';
import { openDuos, parentsOf } from '../magic/duos/index.js';
import { availSkills } from '../loot/drops.js';
import { gainSkill, gainDuo } from '../loot/collect.js';
import { goOn } from '../flow/waves.js';
import { showScreen, toast } from './hud.js';
import { showBank } from './collector.js';
import { updateGear } from './gear-panel.js';
import { sfx } from './sound.js';

const TEMPER_CHANCE = 0.35;
const DUO_CHANCE = 0.6; // when one is open
const KIND = { body: 'Strength', magic: 'Magic', pet: 'Pet' };

export function boonOptions() {
  const list = shuffle(availSkills())
    .slice(0, 3)
    .map(key => ({ kind: 'skill', key }));
  if (P.weapon.lvl < W_MAX && (list.length < 3 || Math.random() < TEMPER_CHANCE)) {
    if (list.length >= 3) list.pop();
    list.push({ kind: 'temper' });
  }
  while (list.length < 3) list.push({ kind: 'feast' });
  const duos = shuffle(openDuos());
  if (duos.length && Math.random() < DUO_CHANCE) list[0] = { kind: 'duo', key: duos[0] };
  return shuffle(list);
}
/** The art you carry, and two others. */
const artOptions = () => [
  { kind: 'art', key: P.art },
  ...shuffle(ART_KEYS.filter(k => k !== P.art))
    .slice(0, 2)
    .map(key => ({ kind: 'art', key })),
];

const CARDS = {
  skill({ key }) {
    const s = SKILLS[key];
    const l = L(key);
    return {
      name: s.name,
      desc: s.desc(l + 1),
      note: l ? `Lv ${l} → ${l + 1}` : `New ${KIND[s.kind].toLowerCase()}`,
      color: s.color,
      ic: key,
    };
  },
  duo({ key }) {
    const names = parentsOf(key).map(k => SKILLS[k].name);
    return { ...DUOS[key], note: 'Duo', desc: `${names.join(' + ')}. ${DUOS[key].desc}`, ic: key, special: 'duo' };
  },
  art: ({ key }) => ({ ...ARTS[key], note: key === P.art ? 'Keep' : 'New art', ic: key }),
  temper: () => ({
    name: 'Temper ' + WEAPONS[P.weapon.type].name,
    desc: `+22% weapon damage and faster attacks (Lv ${P.weapon.lvl} → ${P.weapon.lvl + 1}).`,
    note: 'Weapon',
    color: '#f2c14e',
    ic: 'temper',
  }),
  feast: () => ({ name: 'Feast', desc: 'Fully restore your health.', note: 'Heal', color: '#ff8fb1', ic: 'feast' }),
};
function cardHTML(choice, i) {
  const { name, desc, note, color, ic, special = '' } = CARDS[choice.kind](choice);
  return `<button class="card ${special}" id="boon${i}" style="--c:${color}"><i>${icon(ic)}</i><b>${esc(name)}</b><em>${esc(note)}</em><p>${esc(desc)}</p></button>`;
}

function offer(title, choices) {
  S.boonChoices = choices;
  if (S.sim) return;
  $('boonCards').innerHTML = S.boonChoices.map(cardHTML).join('');
  S.boonChoices.forEach((c, i) => ($('boon' + i).onclick = () => chooseBoon(i)));
  audio.jingle('boon');
  showBank();
  $('boonTitle').textContent = title;
  showScreen('boon');
  if (!document.body.classList.contains('touch')) setTimeout(() => $('boon0')?.focus({ preventScroll: true }), 50);
}
const offerSkills = () => offer('Choose a boon', boonOptions());

export function showBoon() {
  S.phase = 'boon';
  if (ART_WAVES.includes(S.wave)) offer('What should your lantern do?', artOptions());
  else offerSkills();
}

const TAKE = {
  skill: ({ key }) => gainSkill(key),
  duo: ({ key }) => gainDuo(key),
  art: ({ key }) => learnArt(key),
  temper() {
    P.weapon.lvl = Math.min(W_MAX, P.weapon.lvl + 1);
    equipHeroWeapon();
    updateGear();
    toast(`${WEAPONS[P.weapon.type].name} Lv ${P.weapon.lvl}`, P.weapon.type);
  },
  feast() {
    P.hp = P.maxHp;
    sfx('heal');
  },
};
export function chooseBoon(i) {
  const choice = S.phase === 'boon' && S.boonChoices[i];
  if (!choice) return;
  sfx('tap');
  TAKE[choice.kind](choice);
  if (choice.kind === 'art') return offerSkills();
  showScreen(null);
  goOn();
}
