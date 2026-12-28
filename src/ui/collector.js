// The Collector: a screen where cells buy upgrades that stay for good. Opens from the title, between waves and after a run.
import { audio } from '../audio.js';
import { $, esc } from '../core/util.js';
import { S } from '../core/state.js';
import { recalc } from '../core/stats.js';
import { UPGRADES, UPGRADE_KEYS } from '../data/upgrades.js';
import { icon } from '../data/icons.js';
import { BANK, bought, buy, canBuy, priceOf } from '../meta/cells.js';
import { refillFlask } from '../hero/flask.js';
import { showScreen } from './hud.js';
import { sfx } from './sound.js';

let cameFrom = 'title';
export const collectorOpen = () => !$('collector').hidden;

function rowHTML(k) {
  const u = UPGRADES[k];
  const have = bought(k);
  const price = priceOf(k);
  const pips = u.cost.map((_, i) => `<s class="${i < have ? 'on' : ''}"></s>`).join('');
  const tag = price ? `${icon('cell')}${price}` : 'Complete';
  return `<button class="card" data-up="${k}" style="--c:${u.color}" ${canBuy(k) ? '' : 'aria-disabled="true"'}>
    <i>${icon(k)}</i><b>${esc(u.name)}<span class="pips">${pips}</span></b><em>${tag}</em>
    <p>${esc(u.desc(Math.min(have + 1, u.cost.length)))}</p></button>`;
}
function draw() {
  $('cellCount').innerHTML = `${icon('cell')}${BANK.cells}`;
  $('upgrades').innerHTML = UPGRADE_KEYS.map(rowHTML).join('');
  showBank();
}
/** The number of saved cells on every button that leads here. */
export function showBank() {
  document.querySelectorAll('.bank').forEach(b => (b.innerHTML = `${icon('cell')}${BANK.cells}`));
}

function purchase(k) {
  if (!buy(k)) return sfx('tap', undefined, 0, { rate: 0.6 });
  if (S.phase === 'boon') {
    recalc(); // in the middle of a run it counts at once
    if (k === 'flask') refillFlask(1);
  }
  audio.jingle('pick');
  draw();
  document.querySelector(`[data-up="${k}"]`)?.focus({ preventScroll: true });
}

export function openCollector(from) {
  cameFrom = from;
  sfx('open');
  draw();
  showScreen('collector');
}
export function closeCollector() {
  sfx('tap');
  showScreen(cameFrom);
}

$('upgrades').addEventListener('click', e => {
  const card = e.target.closest('[data-up]');
  if (card) purchase(card.dataset.up);
});
document.querySelectorAll('.collectorBtn').forEach(b => b.addEventListener('click', () => openCollector(b.dataset.from)));
$('collectorBack').addEventListener('click', closeCollector);
