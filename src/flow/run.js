// Starting, ending and saving a run.
import { setMood, flashLight } from '../gfx.js';
import { audio } from '../audio.js';
import { burst, puff, glowFX, clearFx, clearParticles } from '../fx.js';
import { rand, pick, $ } from '../core/util.js';
import { S, P, G, later, freshPlayer } from '../core/state.js';
import { recalc } from '../core/stats.js';
import { arena, radiusFor } from '../core/arena.js';
import { makeWeapon } from '../data/weapons.js';
import { LEVELS } from '../data/difficulty.js';
import { BANK, bankCells, bought, loseCells, openLevel } from '../meta/cells.js';
import { flaskSize } from '../hero/flask.js';
import { showBank } from '../ui/collector.js';
import { WAVES } from '../data/waves.js';
import { equipHeroWeapon, wearArmor } from '../hero/hero.js';
import { inFight } from '../hero/player.js';
import { syncMagic, resetPets, hideMagic } from '../magic/index.js';
import { resetTimers } from '../magic/timer.js';
import { hidePets } from '../pets/index.js';
import { removeProj } from '../combat/projectiles.js';
import { removeZone } from '../combat/zones.js';
import { removeRing } from '../combat/rings.js';
import { endWarning } from '../combat/telegraph.js';
import { freeEnemy, dropPending } from '../enemies/spawn.js';
import { removePickup } from '../loot/pickups.js';
import { clearChests } from '../loot/chests.js';
import { growArena } from '../world/edge.js';
import { enterRealm, realmOf } from '../world/realms.js';
import { villagePortal } from '../world/portal.js';
import { clearStage } from '../story/stage.js';
import { cut, resetCamera } from '../story/camera.js';
import { cheerAround } from '../story/crowd.js';
import { storyTold } from './begin.js';
import { nextWave } from './waves.js';
import { loadCheckpoint, restoreHealth } from './checkpoint.js';
import { nums } from '../ui/labels.js';
import { showScreen, renderSkills, fmtTime } from '../ui/hud.js';
import { updateGear, gearList } from '../ui/gear-panel.js';
import { statsHTML } from '../ui/summary.js';
import { sfx } from '../ui/sound.js';
import { played } from './played.js';

/** from: a checkpoint to continue from. */
export function startRun(weapon, from) {
  played();
  resetWorld();
  S.run++;
  S.startWeapon = weapon;
  Object.assign(P, freshPlayer(weapon));
  Object.assign(S, {
    wave: 0,
    time: 0,
    kills: 0,
    dmgDealt: 0,
    paused: false,
    boss: null,
    hitStop: 0,
    shake: 0,
    freezeT: 0,
    stillT: 0,
    foeTurn: false,
  });
  S.level = BANK.level;
  P.sips = flaskSize();
  P.weapon = makeWeapon(weapon, 1 + bought('forge'));
  if (from) loadCheckpoint(from);
  recalc();
  if (from) restoreHealth(from);
  arena.r = radiusFor(S.wave + 1);
  enterRealm(realmOf(S.wave + 1));
  villagePortal().open(1, true);
  growArena(true);
  dressHero();
  resetTimers();
  resetPets();
  renderSkills();
  showScreen(null);
  nextWave();
}
// weapon, armour, spells and icons all match the player again
function dressHero() {
  equipHeroWeapon();
  wearArmor();
  syncMagic();
  updateGear();
}

const empty = (list, remove) => {
  for (let i = list.length - 1; i >= 0; i--) remove(list, i);
};
/** Nothing is left lying around or flying through the air. */
export function clearGround() {
  empty(G.pproj, removeProj);
  empty(G.eproj, removeProj);
  empty(G.zones, (_, i) => removeZone(i));
  empty(G.pickups, (list, i) => removePickup(list[i]));
  clearChests();
  clearFx();
  [...G.teles].forEach(endWarning);
  empty(G.waves, (_, i) => removeRing(i));
  G.near = null;
}
export function resetWorld() {
  G.enemies.forEach(freeEnemy);
  G.enemies = [];
  G.pending.forEach(dropPending);
  G.pending = [];
  G.timers = [];
  clearGround();
  clearStage();
  resetCamera();
  nums.forEach(n => {
    n.life = 0;
    n.el.style.display = 'none';
  });
  clearParticles();
  $('boss').hidden = true;
}

export function gameOver() {
  S.phase = 'over';
  const cursed = P.curse > 0;
  const lost = loseCells();
  S.checkpoint = null; // nobody gets up a third time
  audio.song('defeat', { wait: 3.2, fade: 0.5 });
  audio.jingle('lose');
  saveBest();
  const run = S.run;
  setTimeout(() => {
    if (S.phase !== 'over' || S.run !== run) return;
    $('overTitle').textContent = 'You have fallen';
    $('overSub').textContent =
      (cursed ? `The curse took you on wave ${S.wave}.` : `The horde broke through on wave ${S.wave}.`) +
      (lost ? ` You lost ${lost} ${lost > 1 ? 'cells' : 'cell'}.` : '');
    showBank();
    $('overStats').innerHTML = statsHTML();
    $('over').classList.remove('win');
    showScreen('over');
    $('hud').hidden = true;
  }, 1100);
}
// back in the village, by the fountain, with everybody around
function goHome() {
  if (S.sim) return;
  enterRealm('village');
  villagePortal().open(0, true);
  arena.r = radiusFor(1);
  growArena(true);
  Object.assign(P, { x: 0.3, z: 11.4, vx: 0, vz: 0, face: 0, moveAmt: 0 });
  cheerAround(P.x, P.z);
  // the crowd on the left, room for the result on the right
  cut({ from: [P.x + 2.6, 2.3, P.z + 8.2], at: [P.x + 2.2, 1.35, P.z], fov: 38 });
  sfx('cheer');
}
export function victory() {
  S.phase = 'won';
  goHome();
  bankCells();
  const opened = openLevel(S.level);
  setMood('dawn');
  audio.song('dawn', { wait: 3.6, fade: 0.4 });
  audio.jingle('win');
  S.checkpoint = null;
  saveBest(true);
  for (let i = 0; i < 6; i++)
    later(i * 0.25, () =>
      burst(P.x + rand(-4, 4), 3, P.z + rand(-4, 4), [0xffd166, 0xff8fb1, 0x7fd3ff, 0x7ce0a3], 30, 7, 0.18, 1.4, 8, 9),
    );
  for (let i = 0; i < 9; i++)
    later(0.2 + i * 0.28, () => {
      const x = P.x + rand(-7, 7),
        z = P.z - rand(1, 8),
        y = rand(5, 8),
        c = pick([0xffd166, 0xff6fa0, 0x6fc8ff, 0x7ce0a3]);
      puff('spark', x, y, z, c, 46, 9, 0.26, 1.3, 2.5, 5);
      sfx('firework', x, z);
      glowFX(x, y, z, c, 7, 0.3);
      flashLight(x, y, z, c, 120, 0.5);
    });
  const run = S.run;
  setTimeout(() => {
    if (S.phase !== 'won' || S.run !== run) return;
    $('overTitle').textContent = 'The village is saved';
    $('overSub').textContent =
      'The Demon King is dead, the portal is closed, and every lamp in Lanternfall is burning.' +
      (opened ? ` You unlocked a harder level: ${opened}.` : '');
    $('overStats').innerHTML = statsHTML();
    showBank();
    $('over').classList.add('win');
    showScreen('over');
    $('hud').hidden = true;
  }, 1800);
}
export function togglePause(force) {
  if (!inFight()) return;
  S.paused = force ?? !S.paused;
  if (S.paused) sfx('open');
  if (S.paused) {
    $('pauseBuild').innerHTML = statsHTML() + gearList();
    showScreen('pause');
  } else showScreen(null);
}
export function toTitle() {
  resetWorld();
  enterRealm('village');
  villagePortal().open(0, true);
  setMood('lantern');
  audio.song('title');
  S.run++;
  S.phase = 'title';
  S.paused = false;
  $('hud').hidden = true;
  Object.assign(P, freshPlayer(S.startWeapon), { face: 0, moveAmt: 0 });
  recalc();
  arena.r = radiusFor(1);
  growArena(true);
  dressHero();
  hidePets();
  hideMagic();
  renderTitle();
  showScreen('title');
}

// a win counts more than any wave, and a win on a harder level more than that
const rank = r => (r.won ? 100 * (1 + (r.level || 0)) : r.wave);

/* persistence: best result + checkpoint (hot reload) */
export function saveBest(won) {
  const cur = { level: S.level, wave: Math.min(S.wave, WAVES.length), won: !!won, kills: S.kills, time: Math.round(S.time) };
  const b = S.best;
  if (!b || rank(cur) > rank(b) || (won && rank(cur) === rank(b) && cur.time < b.time)) S.best = cur;
  try {
    localStorage.setItem('lanternfall.best', JSON.stringify(S.best));
  } catch (e) {
    /* storage unavailable */
  }
}
export function renderTitle() {
  $('storyBtn').hidden = !storyTold();
  showBank();
  $('levelBtn').hidden = !BANK.open;
  $('levelBtn').lastElementChild.textContent = LEVELS[BANK.level].name;
  $('levelNote').textContent = $('levelBtn').title = (BANK.open && LEVELS[BANK.level].note) || '';
  const b = S.best;
  $('bestTxt').textContent = b
    ? b.won
      ? `Best: village saved in ${fmtTime(b.time)}${b.level ? ` on ${LEVELS[b.level].name}` : ''}`
      : `Best: reached wave ${b.wave}`
    : '';
  const cp = S.checkpoint;
  $('continueBtn').hidden = !(cp && cp.wave > 1);
  if (cp) $('continueBtn').textContent = `Continue from wave ${cp.wave}`;
  document.querySelectorAll('.wpick').forEach(b2 => b2.classList.toggle('on', b2.dataset.w === S.startWeapon));
}
