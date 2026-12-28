// Keyboard, mouse, touch and buttons.
import * as THREE from 'three';
import { canvas, camera } from '../gfx.js';
import { audio } from '../audio.js';
import { $ } from '../core/util.js';
import { S, P } from '../core/state.js';
import { makeWeapon } from '../data/weapons.js';
import { equipHeroWeapon } from '../hero/hero.js';
import { tryDash, inFight } from '../hero/player.js';
import { stepLevel } from '../meta/cells.js';
import { drink } from '../hero/flask.js';
import { useLantern } from '../hero/lantern.js';
import { castCircle } from '../hero/circle.js';
import { botDir } from '../hero/bot.js';
import { swapGear } from '../loot/pickups.js';
import { startRun, togglePause, toTitle, renderTitle } from '../flow/run.js';
import { begin } from '../flow/begin.js';
import { inStory, skipScene } from '../story/stage.js';
import { nextLine } from './dialog.js';
import { chooseBoon } from './boons.js';
import { collectorOpen, closeCollector } from './collector.js';
import { soundLabels, toggleMute } from './settings.js';
import { sfx } from './sound.js';

export const keys = new Set();
export const joy = { active: false, id: null, ox: 0, oy: 0, dx: 0, dy: 0 };

export function inputDir() {
  let x = 0,
    z = 0;
  if (keys.has('KeyW') || keys.has('ArrowUp')) z -= 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) z += 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) x -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) x += 1;
  if (joy.active) {
    x += joy.dx;
    z += joy.dy;
  }
  if (S.bot) [x, z] = botDir();
  const l = Math.hypot(x, z);
  return l > 1 ? [x / l, z / l] : [x, z];
}

/* the mouse: hold the left button to aim by hand, right button dashes */
const mouse = { down: false, right: false, x: 0, y: 0 };
/** Is a dash button still held down? Then the hero sprints. */
export const dashHeld = () => !S.bot && (mouse.right || DASH_KEYS.some(k => keys.has(k)));
const ray = new THREE.Raycaster();
const chestHigh = new THREE.Plane(new THREE.Vector3(0, 1, 0), -1);
const hit = new THREE.Vector3();
/** Where the player points while holding the mouse button, or null. */
export function aimPoint() {
  if (!mouse.down || S.bot) return null;
  ray.setFromCamera(new THREE.Vector2((mouse.x / window.innerWidth) * 2 - 1, 1 - (mouse.y / window.innerHeight) * 2), camera);
  return ray.ray.intersectPlane(chestHigh, hit);
}
const trackMouse = e => {
  if (e.pointerType !== 'mouse') return;
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  if (e.type === 'pointerdown' && e.button === 0) mouse.down = true;
  if (e.type === 'pointerdown' && e.button === 2) {
    mouse.right = true;
    tryDash();
  }
  if (e.type === 'pointerup' && e.button === 0) mouse.down = false;
  if (e.type === 'pointerup' && e.button === 2) mouse.right = false;
};
canvas.addEventListener('pointerdown', trackMouse);
window.addEventListener('pointermove', trackMouse);
window.addEventListener('pointerup', trackMouse);
canvas.addEventListener('contextmenu', e => e.preventDefault());

function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen?.()
      .then(() => navigator.keyboard?.lock?.(['Escape'])) // Esc skips and pauses here too, holding it leaves full screen
      .catch(() => {});
}
const DASH_KEYS = ['Space', 'ShiftLeft', 'ShiftRight'];
const ACTIONS = {
  KeyE: swapGear,
  KeyQ: useLantern,
  KeyC: castCircle,
  KeyR: drink,
  KeyF: toggleFullscreen,
  Space: tryDash,
  ShiftLeft: tryDash,
  ShiftRight: tryDash,
};

window.addEventListener('keydown', e => {
  if (inStory()) {
    if (e.repeat) return;
    if (e.code === 'Escape') skipScene();
    else if (e.code === 'KeyM') toggleMute();
    else if (['Space', 'Enter', 'KeyE', 'ArrowRight'].includes(e.code)) {
      e.preventDefault();
      nextLine();
    }
    return;
  }
  if (collectorOpen()) {
    if (e.code === 'Escape') closeCollector();
    return;
  }
  if (e.code === 'Escape' || e.code === 'KeyP') {
    if (!e.repeat) togglePause(); // still held down from skipping the story
    return;
  }
  if (e.code === 'KeyM') {
    toggleMute();
    return;
  }
  if (S.phase === 'boon' && ['Digit1', 'Digit2', 'Digit3'].includes(e.code)) {
    chooseBoon(+e.code.slice(-1) - 1);
    return;
  }
  if (S.phase === 'title' && e.code === 'Enter' && document.activeElement === document.body) {
    begin();
    return;
  }
  if (ACTIONS[e.code] && inFight() && !S.paused && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    if (DASH_KEYS.includes(e.code)) keys.add(e.code);
    if (!e.repeat) ACTIONS[e.code]();
  }
  if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
    keys.add(e.code);
    if (inFight()) e.preventDefault();
  }
});
window.addEventListener('keyup', e => keys.delete(e.code));
window.addEventListener('blur', () => {
  keys.clear();
  mouse.down = mouse.right = false;
  joy.active = false;
  $('stick').hidden = true;
  if (inFight() && !S.sim) togglePause(true);
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && inFight() && !S.sim) togglePause(true);
});

export const stick = $('stick'),
  knob = $('knob');
canvas.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse' || joy.active || !inFight()) return;
  joy.active = true;
  joy.id = e.pointerId;
  joy.ox = e.clientX;
  joy.oy = e.clientY;
  joy.dx = joy.dy = 0;
  stick.hidden = false;
  stick.style.left = e.clientX + 'px';
  stick.style.top = e.clientY + 'px';
  knob.style.transform = 'translate(-50%,-50%)';
  try {
    canvas.setPointerCapture(e.pointerId);
  } catch (err) {
    /* ignore */
  }
});
canvas.addEventListener('pointermove', e => {
  if (!joy.active || e.pointerId !== joy.id) return;
  let dx = e.clientX - joy.ox,
    dy = e.clientY - joy.oy;
  const d = Math.hypot(dx, dy),
    max = 48;
  if (d > max) {
    dx *= max / d;
    dy *= max / d;
  }
  joy.dx = dx / max;
  joy.dy = dy / max;
  knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
});
export const endJoy = e => {
  if (e.pointerId !== joy.id) return;
  joy.active = false;
  joy.dx = joy.dy = 0;
  stick.hidden = true;
};
canvas.addEventListener('pointerup', endJoy);
canvas.addEventListener('pointercancel', endJoy);
const onPress = (id, act) =>
  $(id).addEventListener('pointerdown', e => {
    e.preventDefault();
    act();
  });
onPress('dashBtn', tryDash);
onPress('burstBtn', useLantern);
onPress('flaskBtn', drink);
onPress('swap', swapGear);

// a soft tick when the mouse moves onto a button
let over = null;
document.addEventListener('pointerover', e => {
  const b = e.target.closest?.('button');
  if (b && b !== over && e.pointerType === 'mouse') sfx('hover');
  over = b;
});

document.querySelectorAll('.wpick').forEach(b =>
  b.addEventListener('click', () => {
    sfx('equip', undefined, 0, { vol: 0.6 });
    S.startWeapon = b.dataset.w;
    P.weapon = makeWeapon(b.dataset.w);
    equipHeroWeapon();
    renderTitle();
  }),
);
$('levelBtn').addEventListener('click', () => {
  sfx('tap');
  stepLevel();
  renderTitle();
});
$('startBtn').addEventListener('click', () => {
  sfx('tap');
  begin();
});
$('skipBtn').addEventListener('click', skipScene);
for (const el of [canvas, $('dialog')]) el.addEventListener('pointerdown', () => inStory() && nextLine());
$('continueBtn').addEventListener('click', () => {
  sfx('tap');
  const cp = S.checkpoint;
  startRun(cp.weapon.type, cp);
});
$('resumeBtn').addEventListener('click', () => {
  sfx('tap');
  togglePause(false);
});
$('restartBtn').addEventListener('click', () => {
  sfx('tap');
  S.paused = false;
  startRun(S.startWeapon);
});
$('quitBtn').addEventListener('click', () => {
  sfx('tap');
  toTitle();
});
$('pauseBtn').addEventListener('click', () => togglePause());
$('againBtn').addEventListener('click', () => {
  sfx('tap');
  begin();
});
$('titleBtn').addEventListener('click', () => {
  sfx('tap');
  toTitle();
});
document.querySelectorAll('.muteBtn').forEach(b =>
  b.addEventListener('click', () => {
    audio.set('sfx', !audio.opt.sfx);
    soundLabels();
    sfx('tap');
  }),
);
document.querySelectorAll('.musicBtn').forEach(b =>
  b.addEventListener('click', () => {
    sfx('tap');
    audio.stepMusic();
    soundLabels();
  }),
);
// some apps show this page in a frame taller than the screen: measure what is really visible and keep the controls inside it
if ('IntersectionObserver' in window) {
  const probe = $('probe');
  let cut = 0;
  const io = new IntersectionObserver(
    es => {
      const e = es[es.length - 1],
        r = e.intersectionRect;
      if (!r.height) return;
      const c = Math.round(Math.max(0, e.boundingClientRect.bottom - r.bottom)),
        v = c > 4 && c < window.innerHeight * 0.4 ? c : 0;
      if (v !== cut) {
        cut = v;
        document.documentElement.style.setProperty('--cut', v + 'px');
      }
    },
    { threshold: [...Array(101)].map((_, i) => i / 100) },
  );
  const look = () => {
    io.unobserve(probe);
    io.observe(probe);
  };
  look();
  window.addEventListener('resize', look);
  setInterval(look, 2000);
}
if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
