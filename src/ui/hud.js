// The bars, banners and messages on screen.
import { $, esc } from '../core/util.js';
import { S, P, G, L } from '../core/state.js';
import { dashCooldown } from '../core/stats.js';
import { circleRest } from '../hero/circle.js';
import { SKILLS, SKILL_KEYS } from '../data/skills.js';
import { ARTS } from '../data/arts.js';
import { DUOS } from '../data/duos.js';
import { icon } from '../data/icons.js';
import { WAVES, VILLAGE_WAVES } from '../data/waves.js';
import { BARRIER_MAX } from '../data/powerups.js';
import { swiftLeft } from '../flow/trials.js';
import { living } from '../combat/damage.js';
import { updateGearPrompt } from './gear-panel.js';
import { updateMinimap } from './minimap.js';

export const screens = ['title', 'boon', 'pause', 'over', 'collector'];
export function showScreen(id) {
  document.body.classList.toggle('modal', !!id);
  screens.forEach(s => {
    $(s).hidden = s !== id;
  });
}
let bannerT = 0;
export function banner(title, sub, dur = 2, small = false) {
  if (S.sim) return;
  const b = $('banner');
  b.innerHTML = (title ? `<h2>${esc(title)}</h2>` : '') + (sub ? `<p>${esc(sub)}</p>` : '');
  b.className = small ? 'small show' : 'show';
  bannerT = dur;
}
/** ms: how long it stays */
export function toast(text, ic, color, ms = 1500) {
  if (S.sim) return;
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<i style="color:${color || '#f2c14e'}">${icon(ic)}</i><span>${esc(text)}</span>`;
  const box = $('toasts');
  box.appendChild(t);
  while (box.children.length > 2) box.firstChild.remove();
  setTimeout(() => t.classList.add('out'), ms);
  setTimeout(() => t.remove(), ms + 400);
}
export function renderSkills() {
  const duos = P.duos.map(
    k => `<div class="chip duo" title="${esc(`${DUOS[k].name}: ${DUOS[k].desc}`)}" style="--c:${DUOS[k].color}">${icon(k)}</div>`,
  );
  const skills = SKILL_KEYS.filter(k => L(k)).map(
    k =>
      `<div class="chip" ${k === 'shield' ? 'id="ward"' : ''} title="${esc(SKILLS[k].name)}" style="--c:${SKILLS[k].color}">${icon(k)}<b>${L(k)}</b></div>`,
  );
  $('skills').innerHTML = [...duos, ...skills].join('');
}
export const hudCache = {};
export function setText(id, v) {
  if (hudCache[id] !== v) {
    hudCache[id] = v;
    $(id).textContent = v;
  }
}
export function setW(id, v) {
  const s = (v * 100).toFixed(1) + '%';
  if (hudCache[id] !== s) {
    hudCache[id] = s;
    $(id).style.width = s;
  }
}
export function fmtTime(t) {
  t = Math.floor(t);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
}

// a round or square button whose ring fills up
function setReady(id, part) {
  const v = part.toFixed(2);
  if (hudCache[id] === v) return;
  hudCache[id] = v;
  document.querySelectorAll(`.${id}`).forEach(b => {
    b.style.setProperty('--p', v);
    b.classList.toggle('wait', part < 1);
  });
}

// time left for a swift wave, and the curse
function updateTrials() {
  const t = Math.ceil(swiftLeft());
  setText('trialTxt', t ? `Swift ${fmtTime(t)}` : '');
  setText('curseTxt', P.curse ? `Cursed: ${P.curse} to go` : '');
  setText('cellTxt', P.cells);
  $('curse').hidden = $('curseEdge').hidden = !P.curse;
}
function updateFlaskKey() {
  setReady('flaskKey', P.drinkT > 0 ? 0.5 : P.sips > 0 ? 1 : 0);
  if (hudCache.sips === P.sips) return;
  hudCache.sips = P.sips;
  document.querySelectorAll('.sips').forEach(b => (b.textContent = P.sips));
}

function updateBars() {
  setW('hpFill', P.hp / P.maxHp);
  setText('hpTxt', `${Math.ceil(P.hp)} / ${P.maxHp}`);
  setW('woundFill', P.wound > 0 ? (P.hp + P.wound) / P.maxHp : 0);
  setW('barrierFill', P.barrier / BARRIER_MAX);
  setText('waveTxt', `Wave ${Math.max(1, S.wave)} / ${S.wave > VILLAGE_WAVES ? WAVES.length : VILLAGE_WAVES}`);
  const left = S.queue.length + G.pending.length + living().length + (S.bossSpawned ? 0 : 1);
  setW('waveFill', S.waveTotal ? 1 - left / S.waveTotal : 0);
  setText('leftTxt', S.phase === 'fight' ? `${left} left` : '');
  updateTrials();
  updateFlaskKey();
  setReady('dashKey', P.dashes > 0 ? 1 : 1 - P.dashCd / dashCooldown());
  setReady('burstKey', P.charge);
  setReady('circleKey', 1 - P.circleT / circleRest());
  setText('artTxt', ARTS[P.art].name);
  $('stillEdge').hidden = S.stillT <= 0;
  $('ward')?.classList.toggle('ready', P.shieldReady);
  $('hud').classList.toggle('poisoned', P.poisonT > 0);
  $('hud').classList.toggle('low', P.hp / P.maxHp < 0.3);
}
function updateBoss() {
  const b = S.boss && !S.boss.dying ? S.boss : null;
  $('boss').hidden = !b || bannerT > 0; // the announcement and the bar never share the screen
  if (!b) return;
  setText('bossName', b.def.name);
  setW('bossFill', Math.max(0, b.hp / b.maxHp));
}
export function updateHUD(dt) {
  updateBars();
  updateBoss();
  updateGearPrompt();
  updateMinimap(dt);
  if (bannerT <= 0) return;
  bannerT -= dt;
  if (bannerT <= 0) $('banner').className = '';
}
