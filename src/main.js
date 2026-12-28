// Lanternfall: a low-poly roguelite survivor. This file starts the game and keeps it running.
import { govern, initTier, prepare, scene } from './gfx.js';
import { takeMat } from './models.js';
import { boneWarmup, dragonSkin } from './dragon/model.js';
import { buildWorld } from './world.js';
import { audio } from './audio.js';
import { $ } from './core/util.js';
import { S, P } from './core/state.js';
import { openLevel, BANK } from './meta/cells.js';
import { update } from './core/loop.js';
import { gridInit } from './core/collide.js';
import { WEAPONS, makeWeapon } from './data/weapons.js';
import { equipHeroWeapon } from './hero/hero.js';
import { renderTitle } from './flow/run.js';
import { showScreen } from './ui/hud.js';
import { soundLabels } from './ui/settings.js';
import { render } from './ui/camera.js';
import './ui/input.js';
import { hooks } from './qa-hooks.js';

const LONGEST_STEP = 0.05; // seconds; slower frames slow the game down instead of skipping ahead

let last = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const raw = now - last;
  const dt = Math.min(LONGEST_STEP, Math.max(0, raw / 1000));
  last = now;
  if (S.sim || document.hidden) return;
  govern(raw);
  try {
    let gameDt = dt;
    if (S.hitStop > 0) {
      S.hitStop -= dt;
      gameDt *= 0.1;
    }
    update(gameDt);
    render(dt);
  } catch (err) {
    S.errors++;
    console.error(err);
  }
}

function loadBest() {
  try {
    const best = JSON.parse(localStorage.getItem('lanternfall.best') || 'null');
    if (best) S.best = best;
    if (best?.won && !BANK.open) openLevel(0); // won before there were levels
  } catch (e) {
    /* storage unavailable */
  }
}

function showSoundProblem(why) {
  $('soundNote').hidden = !why;
  $('soundNote').textContent = why ? `Sound is blocked here (${why}). Click again to retry.` : '';
}

function boot(data) {
  loadBest();
  if (data?.checkpoint?.wave) S.checkpoint = data.checkpoint;
  if (WEAPONS[data?.startWeapon]) S.startWeapon = data.startWeapon;
  P.weapon = makeWeapon(S.startWeapon);
  equipHeroWeapon();
  renderTitle();
  showScreen('title');
  soundLabels();
  audio.onState = showSoundProblem;
  audio.init(() => S.sim);
  initTier();
  scene.add(boneWarmup(takeMat())); // keeps the program for skin over bones alive
  prepare();
  setTimeout(dragonSkin, 1500); // shaped once, while the title is showing
  $('loading').remove();
  requestAnimationFrame(t => {
    last = t;
    frame(t);
  });
}

buildWorld();
gridInit();
window.__game = hooks;

// hot reload keeps the checkpoint when the page is updated while playing
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ checkpoint: S.phase === 'won' ? null : S.checkpoint, startWeapon: S.startWeapon }));
if (hot?.ready) hot.ready(boot);
else boot(hot?.data ?? {});
