// The player: moving, dashing, getting hurt and healing.
import { flashLight } from '../gfx.js';
import { audio } from '../audio.js';
import { burst, puff, ringFX, glowFX } from '../fx.js';
import { lerp, angTo, angLerp, $ } from '../core/util.js';
import { S, P, L } from '../core/state.js';
import { LEVELS } from '../data/difficulty.js';
import { ST, hasRelic, wStats, moveSpeed, dashCooldown } from '../core/stats.js';
import { collide } from '../core/collide.js';
import { doAttack } from './attacks.js';
import { nearest, dmgEnemy, hitCircle } from '../combat/damage.js';
import { fall } from '../flow/falls.js';
import { dmgNumber } from '../ui/labels.js';
import { toast } from '../ui/hud.js';
import { DRINK_SLOW, drinking, updateFlask } from './flask.js';
import { lastStand, openWound, updateGrit } from './grit.js';
import { updatePoison } from './poison.js';
import { RUSH_SPEED, updateRush } from './rush.js';
import { SPRINT_SPEED, sprinting, tryStart, updateSprint } from './sprint.js';
import { updateCircle } from './circle.js';
import { updateLantern } from './lantern.js';
import { fly } from './arts/leap.js';
import { breakWard } from '../magic/duos/index.js';
import { inputDir, aimPoint } from '../ui/input.js';
import { sfx } from '../ui/sound.js';

const DASH_TIME = 0.2;
const DASH_SPEED = 21;
const WEB_SLOW = 0.5;

export const inFight = () => S.phase === 'intro' || S.phase === 'fight' || S.phase === 'cleared';

function wardBlocks() {
  if (!P.shieldReady) return false;
  P.shieldReady = false;
  P.shieldT = 12 - 1.5 * L('shield');
  P.inv = 0.5;
  ringFX(P.x, P.z, 2.6, 0x6ff0f0, 0.45, 1);
  flashLight(P.x, 1.5, P.z, 0x6ff0f0, 60, 0.3);
  burst(P.x, 1.2, P.z, [0x6ff0f0, 0xffffff], 14, 5, 0.15, 0.4, 3);
  sfx('block');
  toast('Ward blocked a hit', 'shield');
  breakWard();
  return true;
}

function rise() {
  P.revived = true;
  P.hp = Math.round(P.maxHp / 2);
  P.inv = 2.5;
  P.curse = P.wound = 0;
  toast('The Phoenix Feather brings you back', 'phoenix', '#ff8a3d');
  flashLight(P.x, 2, P.z, 0xff8a3a, 260, 1);
  glowFX(P.x, 1.5, P.z, 0xffa040, 12, 0.8);
  puff('fire', P.x, 0.6, P.z, 0xff7a22, 40, 7, 1.1, 0.8, 3);
  hitCircle(P.x, P.z, 7, 60 + 20 * S.wave, 18, { stun: 1.5, col: 'fire' });
  sfx('rise');
}

/**
 * from: the enemy that did it, when there is one (thorns hurt it back).
 * fixed: works out how much a heavy blow takes; armour and barriers do not help against it
 */
export function hurtPlayer(dmg, sx, sz, from, fixed) {
  if (P.inv > 0 || P.dashT > 0 || ['down', 'over', 'won', 'story'].includes(S.phase)) return;
  if (wardBlocks()) return;
  if (S.god) {
    P.inv = 0.4;
    return;
  }
  if (from && ST.thorns > 0) dmgEnemy(from, dmg * ST.thorns * (1 + 0.2 * S.wave), 6, from.x - P.x, from.z - P.z, { crit: 0 });
  let hit = fixed ? fixed() : Math.max(1, Math.round((dmg * 100) / (100 + ST.armor)));
  if (P.barrier > 0 && !fixed) {
    const soaked = Math.min(P.barrier, hit);
    P.barrier -= soaked;
    hit -= soaked;
    ringFX(P.x, P.z, 2, 0xe8c880, 0.35, 1);
    sfx('block', undefined, 0, { rate: 0.8 });
  }
  P.inv = 0.65;
  if (!hit) return;
  S.untouched = false;
  P.flowT = 0;
  hit = P.curse ? P.hp : lastStand(hit); // the curse makes every hit deadly
  P.hp -= hit;
  const dx = P.x - sx;
  const dz = P.z - sz;
  const d = Math.hypot(dx, dz) || 1;
  P.vx += (dx / d) * 9;
  P.vz += (dz / d) * 9;
  S.shake = Math.max(S.shake, fixed ? 0.9 : 0.35);
  dmgNumber(P.x, 2.3, P.z, Math.round(hit), false, 'hurt');
  burst(P.x, 1.2, P.z, [0xff3b30, 0xb8322a], 10, 5, 0.15, 0.5, 3);
  sfx('hurt');
  audio.dip(0.6, 0.12);
  const v = $('vignette');
  v.classList.remove('on');
  void v.offsetWidth;
  v.classList.add('on');
  if (P.hp > 0) return openWound(hit);
  if (hasRelic('phoenix') && !P.revived) return rise();
  P.hp = 0;
  fall();
}

/** Potions, hearts, pets and life-steal. The harder levels make all of it worth less. */
export function heal(n, show = true) {
  if (P.hp <= 0) return;
  n *= LEVELS[S.level].heal;
  const before = P.hp;
  P.hp = Math.min(P.maxHp, P.hp + n);
  if (show && P.hp > before) dmgNumber(P.x, 2.4, P.z, '+' + Math.round(P.hp - before), false, 'heal');
}

// Health taken from enemies comes per enemy, so in a crowd it would have no end: only so much of it counts per second.
const DRAIN_RATE = 0.015; // of full health per second
const DRAIN_STORE = 0.04; // of full health, saved up while nothing drains
export function drain(n) {
  const got = Math.min(n, P.drainLeft);
  P.drainLeft -= got;
  heal(got, false);
}
const refillDrain = dt => (P.drainLeft = Math.min(P.maxHp * DRAIN_STORE, P.drainLeft + P.maxHp * DRAIN_RATE * dt));

const maxDashes = () => (hasRelic('wings') ? 2 : 1);

export function tryDash() {
  if (P.dashes < 1 || P.dashT > 0 || P.leapT > 0 || !inFight()) return;
  let [x, z] = inputDir();
  if (!x && !z) {
    x = Math.sin(P.face);
    z = Math.cos(P.face);
  }
  const l = Math.hypot(x, z);
  P.dx = x / l;
  P.dz = z / l;
  P.dashT = DASH_TIME;
  P.dashedAt = S.time;
  P.dashes--;
  if (P.dashCd <= 0) P.dashCd = dashCooldown();
  P.webT = 0; // a dash tears you free
  sfx('dash');
  puff('smoke', P.x, 0.3, P.z, 0xd8c8a0, 7, 2.2, 0.9, 0.55, 0.6, 0, 0.3);
  ringFX(P.x, P.z, 1.5, 0xcfe8ff, 0.3);
}
function refillDash(dt) {
  if (P.dashes >= maxDashes()) return;
  P.dashCd -= dt;
  if (P.dashCd > 0) return;
  P.dashes++;
  P.dashCd = P.dashes < maxDashes() ? dashCooldown() : 0;
  sfx('dashReady');
}

const speed = () =>
  moveSpeed() *
  (P.webT > 0 ? WEB_SLOW : 1) *
  (drinking() ? DRINK_SLOW : 1) *
  (P.rushT > 0 ? 1 + RUSH_SPEED : 1) *
  (sprinting() ? 1 + SPRINT_SPEED : 1);

function move(dt) {
  if (P.leapT > 0) return fly(dt);
  const [ix, iz] = inputDir();
  const moving = Math.hypot(ix, iz) > 0.1;
  updateSprint(dt, moving);
  const spd = speed();
  if (P.dashT > 0) {
    P.dashT -= dt;
    P.vx = P.dx * DASH_SPEED;
    P.vz = P.dz * DASH_SPEED;
    if (P.dashT <= 0) tryStart(moving);
    if (!S.sim) {
      puff('smoke', P.x, 0.3, P.z, 0xd8c8a0, 1, 0.6, 0.8, 0.45, 0.5);
      puff('spark', P.x, 0.5 + Math.random(), P.z, 0xffc860, 1, 0.5, 0.16, 0.4, 0.2);
    }
  } else {
    const k = 1 - Math.exp(-14 * dt);
    P.vx = lerp(P.vx, ix * spd, k);
    P.vz = lerp(P.vz, iz * spd, k);
  }
  P.x += P.vx * dt;
  P.z += P.vz * dt;
  collide(P, 0.45);
  P.moveAmt = Math.min(1, Math.hypot(P.vx, P.vz) / spd);
  if (P.animT < P.animDur + 0.08) P.face = angLerp(P.face, P.animDir, 1 - Math.exp(-30 * dt));
  else if (moving) P.face = angLerp(P.face, angTo(ix, iz), 1 - Math.exp(-14 * dt));
}

// attacks by itself; holding the mouse button aims by hand
function attack(dt) {
  P.atkT -= dt;
  if (P.atkT > 0 || S.phase === 'cleared' || drinking() || sprinting() || P.leapT > 0) return;
  const { W, cd, reach } = wStats();
  const target = aimPoint() || nearest(P.x, P.z, W.aim * reach);
  if (!target) return;
  doAttack(target);
  P.atkT = cd;
}

function rechargeWard(dt) {
  if (!L('shield') || P.shieldReady) return;
  P.shieldT -= dt;
  if (P.shieldT > 0) return;
  P.shieldReady = true;
  sfx('shieldUp');
}

export function updatePlayer(dt) {
  move(dt);
  P.inv = Math.max(0, P.inv - dt);
  P.webT = Math.max(0, P.webT - dt);
  P.furyT = Math.max(0, P.furyT - dt);
  P.flowT += dt;
  P.animT += dt;
  if (ST.regen && P.hp > 0) P.hp = Math.min(P.maxHp, P.hp + ST.regen * dt);
  if (P.furyT > 0 && !S.sim && Math.random() < dt * 24) puff('fire', P.x, 0.8, P.z, 0xff4a22, 1, 0.8, 0.5, 0.4, 1.5, -1, 0.4);
  updateFlask(dt);
  updateCircle(dt);
  updateLantern(dt);
  updateGrit(dt);
  updatePoison(dt);
  refillDrain(dt);
  updateRush(dt);
  refillDash(dt);
  attack(dt);
  rechargeWard(dt);
}
