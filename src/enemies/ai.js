// How enemies move. What each kind does on top of walking is in moves.js, bosses are in bosses/.
import { burst } from '../fx.js';
import { angTo, turnTo } from '../core/util.js';
import { S, P, G } from '../core/state.js';
import { collide, nearWalls } from '../core/collide.js';
import { arena } from '../core/arena.js';
import { updateStatus } from '../combat/status.js';
import { findSpawn } from './spawn.js';
import { ffDir, clearLine } from './path.js';
import { MOVES } from './moves.js';
import { stopAttack } from './attack.js';
import { touchHero } from './bodies.js';
import { wallSlam } from '../combat/openings.js';
import { bossAI } from './bosses/index.js';

const LOST = 36; // an enemy left this far behind reappears near the hero
const KEEPS_FACING = ['dash', 'wind', 'hold', 'fly', 'dazed', 'leap', 'sweep', 'gather', 'rush', 'duel']; // what a boss does without turning to the hero
const STUCK_AFTER = 5; // seconds without getting closer

/** Where the hero is, seen from the enemy: distance and direction. */
function look(e) {
  const dx = P.x - e.x;
  const dz = P.z - e.z;
  const d = Math.hypot(dx, dz) || 0.001;
  return { d, dx: dx / d, dz: dz / d };
}

// turns a heading along any wall it runs into
function steerAround(e, go) {
  for (const o of nearWalls(e.x, e.z)) {
    const ox = e.x - o.x;
    const oz = e.z - o.z;
    const od = Math.hypot(ox, oz);
    if (od >= o.r + e.r + 1 || od < 0.001) continue;
    const nx = ox / od;
    const nz = oz / od;
    if (go.x * nx + go.z * nz >= 0) continue;
    const side = -nz * go.x + nx * go.z < 0 ? -1 : 1;
    go.x += -nz * side * 0.9;
    go.z += nx * side * 0.9;
  }
}

function reappear(e) {
  burst(e.x, 0.5, e.z, [0xb05cff, 0x7a2cff], 8, 3, 0.15, 0.4, 3);
  [e.x, e.z] = findSpawn(e.boss ? 9 : 10, e.boss ? 12 : 15);
  e.kx = e.kz = 0;
  e.stuckT = 0;
  e.bestD = 1e9;
  e.spawnT = 0.35;
}
function checkStuck(e, d, dt) {
  if (e.def.still || e.atk || e.spawnT > 0 || e.stun > 0 || e.state !== 'chase') return;
  if (d > LOST) return reappear(e);
  const closeEnough = e.def.sight || e.r + 1.5;
  if (d < closeEnough || d < (e.bestD ?? 1e9) - 1) {
    e.bestD = d;
    e.stuckT = 0;
  } else if ((e.stuckT = (e.stuckT || 0) + dt) > STUCK_AFTER) reappear(e);
}

function turn(e, go, see, walking, dt) {
  if (e.atk || e.def.still) return; // looks where it attacks
  const aiming = see.d < (e.def.sight || 5); // close to the hero nobody looks away
  const max = e.def.turn || Infinity;
  if (walking) e.face = turnTo(e.face, aiming ? angTo(see.dx, see.dz) : angTo(go.x, go.z), 10, max, dt);
  else if (aiming || (e.boss && !KEEPS_FACING.includes(e.state))) e.face = turnTo(e.face, angTo(see.dx, see.dz), 6, max, dt);
}

function step(e, dt, t) {
  e.flash -= dt;
  e.orbCd -= dt;
  if (e.spawnT > 0) e.spawnT -= dt;
  updateStatus(e, dt);
  if (e.dying) return;
  const see = look(e);
  const go = { x: see.dx, z: see.dz };
  if (!e.def.ghost && see.d > 2.5 && !clearLine(e.x, e.z, P.x, P.z, e.r * 0.8)) {
    const f = ffDir(e.x, e.z);
    if (f) [go.x, go.z] = f;
  }
  let move = 1;
  const frozen = S.freezeT > 0;
  if (e.plate > 0) e.stun = 0;
  if (e.stun > 0 || (frozen && !e.boss)) {
    if (e.stun > 0) stopAttack(e);
    e.stun -= dt;
    move = 0;
  } else if (e.boss) move = bossAI(e, frozen ? dt * 0.3 : dt, see) * (frozen ? 0.3 : 1);
  else if (MOVES[e.type]) move = MOVES[e.type](e, dt, t, see, go) ?? 1;
  if (move) {
    if (!e.def.ghost) steerAround(e, go);
    const l = Math.hypot(go.x, go.z) || 1;
    go.x /= l;
    go.z /= l;
  }
  const spd = e.spawnT > 0 ? 0 : e.spd * (1 - e.slow) * (e.enraged ? 1.2 : 1) * (e.hasteT > 0 ? 1.35 : 1) * move;
  if (e.hasteT > 0) e.hasteT -= dt;
  e.x += (go.x * spd + e.kx) * dt;
  e.z += (go.z * spd + e.kz) * dt;
  const calm = Math.exp(-7 * dt);
  e.kx *= calm;
  e.kz *= calm;
  e.slow = 0;
  if (!frozen) {
    turn(e, go, see, spd > 0, dt);
    e.ph += dt * (spd * 2.2 + 1);
    if (!e.boss) touchHero(e);
  }
  if (!frozen) checkStuck(e, see.d, dt);
}

// enemies push each other apart, the lighter one gives way
function separate() {
  const list = G.enemies;
  for (let i = 0; i < list.length; i++) {
    const a = list[i];
    if (a.dying || a.aloft) continue;
    for (let j = i + 1; j < list.length; j++) {
      const b = list[j];
      const m = a.r + b.r;
      const dx = b.x - a.x;
      if (dx > m || dx < -m) continue;
      const dz = b.z - a.z;
      if (dz > m || dz < -m || b.dying || b.aloft) continue;
      const d = Math.hypot(dx, dz);
      if (d >= m) continue;
      if (a.def.still && b.def.still) continue;
      if (d <= 1e-4) {
        b.x += 0.05;
        continue;
      }
      const push = (m - d) / d / (a.mass + b.mass);
      a.x -= dx * push * b.mass;
      a.z -= dz * push * b.mass;
      b.x += dx * push * a.mass;
      b.z += dz * push * a.mass;
    }
  }
}

function settle(e) {
  const dx = e.x - P.x;
  const dz = e.z - P.z;
  const d = Math.hypot(dx, dz);
  const m = e.r + 0.42;
  if (d < m && d > 1e-4 && !(e.lift > 0.5) && e.atk?.phase !== 'hit' && e.state !== 'leap' && e.state !== 'dash') {
    e.x = P.x + (dx / d) * m;
    e.z = P.z + (dz / d) * m;
  }
  if (e.def.ghost) {
    const far = Math.hypot(e.x, e.z);
    if (far > arena.r) {
      e.x *= arena.r / far;
      e.z *= arena.r / far;
    }
  } else {
    const [x, z] = [e.x, e.z];
    collide(e, e.r * 0.9);
    if (e.kx || e.kz) wallSlam(e, e.x - x, e.z - z);
  }
  if (!Number.isFinite(e.x) || !Number.isFinite(e.z)) {
    [e.x, e.z] = findSpawn();
    S.errors++;
  }
}

export function updateEnemies(dt, t) {
  if (S.freezeT > 0) S.freezeT -= dt;
  const n = G.enemies.length;
  for (let i = 0; i < n; i++) if (!G.enemies[i].dying) step(G.enemies[i], dt, t);
  separate();
  for (const e of G.enemies) if (!e.dying && !e.aloft) settle(e);
}
