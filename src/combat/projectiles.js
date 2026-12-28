// Moving everything that flies, and deciding what it hits.
import { scene } from '../gfx.js';
import { shotMesh } from '../models/shots.js';
import { K, fxMesh, releaseAll, burst, puff, boomFX, ringFX } from '../fx.js';
import { rand, angTo, wrapA, clamp } from '../core/util.js';
import { arena } from '../core/arena.js';
import { S, P, G } from '../core/state.js';
import { nearWalls } from '../core/collide.js';
import { SHOTS, TRAILS } from '../data/projectiles.js';
import { hurtPlayer } from '../hero/player.js';
import { dmgEnemy, hitCircle, nearest } from './damage.js';
import { sfx } from '../ui/sound.js';

const CATCH = 1.1; // how close a returning chakram must come

/**
 * o: dmg, life, r (size), pierce, aoe, kb, col, opts (for dmgEnemy)
 *    turn: how sharply it chases, in radians a second
 *    back: seconds until it turns around and flies home
 *    slow: seconds the hero is slowed when hit
 */
export function makeProj(kind, x, y, z, ang, speed, o) {
  const mesh = shotMesh(kind, o.col);
  mesh.position.set(x, y, z);
  mesh.rotation.y = ang;
  const look = SHOTS[kind];
  if (look.streak) {
    const [w, len, col] = look.streak;
    const s = fxMesh(K.STREAK, o.glow || col, 0.85);
    s.scale.set(w, 1, len);
    s.position.z = 0.35 - len;
    mesh.add(s);
  }
  scene.add(mesh);
  return {
    kind,
    look,
    mesh,
    x,
    y,
    z,
    speed,
    vx: Math.sin(ang) * speed,
    vz: Math.cos(ang) * speed,
    life: o.life ?? 1,
    r: o.r ?? 0.35,
    dmg: o.dmg,
    pierce: o.pierce ?? 0,
    aoe: o.aoe || 0,
    kb: o.kb ?? 3,
    turn: o.turn || 0,
    back: o.back || 0,
    slow: o.slow || 0,
    opts: o.opts || {},
    home: false,
    hit: new Set(),
  };
}

export function removeProj(list, i) {
  const p = list[i];
  scene.remove(p.mesh);
  releaseAll(p.mesh);
  list.splice(i, 1);
}

export function explode(x, z, r, dmg, kb, opts) {
  hitCircle(x, z, r, dmg, kb, { pcol: [0xff8a3d, 0xffd166], ...opts });
  boomFX(x, z, r);
  burst(x, 0.6, z, [0x3a3230, 0x5a4a40, 0xffb04a], 9, 6, 0.18, 0.6, 5);
  sfx('boom', x, z);
}

function steer(p, target, dt) {
  const now = angTo(p.vx, p.vz);
  const want = angTo(target.x - p.x, target.z - p.z);
  const a = now + clamp(wrapA(want - now), -p.turn * dt, p.turn * dt);
  p.vx = Math.sin(a) * p.speed;
  p.vz = Math.cos(a) * p.speed;
  p.mesh.rotation.y = a;
}

function fly(p, dt) {
  p.x += p.vx * dt;
  p.z += p.vz * dt;
  p.life -= dt;
  p.mesh.position.set(p.x, p.y, p.z);
  if (S.sim) return;
  const body = p.mesh.children[0];
  if (p.look.roll) body.rotation.z += dt * p.look.roll;
  if (p.look.spin) p.mesh.rotation.y += dt * p.look.spin;
  if (p.look.tumble) body.rotation.x += dt * p.look.tumble;
  const t = p.look.trail && TRAILS[p.look.trail];
  if (t && Math.random() < dt * t[2])
    puff(t[0], p.x + rand(-0.1, 0.1), p.y, p.z, t[1], 1, 0.35, t[3], t[4], t[5], t[0] === 'fire' ? -1 : 0);
}

const gone = p => p.life <= 0 || Math.hypot(p.x, p.z) > arena.r + 4;
const hitsWall = p => nearWalls(p.x, p.z).some(o => o.r > 1.2 && Math.hypot(p.x - o.x, p.z - o.z) < o.r - 0.3);

// true when the shot is used up
function strike(p) {
  for (const e of [...G.enemies]) {
    if (e.dying || e.aloft || p.hit.has(e)) continue;
    if (Math.hypot(e.x - p.x, e.z - p.z) >= e.r + p.r) continue;
    if (p.aoe) return true;
    p.hit.add(e);
    dmgEnemy(e, p.dmg, p.kb, p.vx, p.vz, p.opts);
    if (p.hit.size > p.pierce) return true;
  }
  return false;
}

function flyHome(p, dt) {
  p.back -= dt;
  if (!p.home && p.back <= 0) {
    p.home = true;
    p.hit.clear(); // it may cut everyone again on the way back
    p.turn = 40;
  }
  if (p.home) steer(p, P, dt);
  return p.home && Math.hypot(P.x - p.x, P.z - p.z) < CATCH;
}

export function updatePlayerProj(dt) {
  for (let i = G.pproj.length - 1; i >= 0; i--) {
    const p = G.pproj[i];
    let done = false;
    if (p.back || p.home) done = flyHome(p, dt);
    else if (p.turn) {
      const t = nearest(p.x, p.z, 9, p.hit);
      if (t) steer(p, t, dt);
    }
    fly(p, dt);
    done ||= gone(p) || (!p.home && hitsWall(p)) || strike(p);
    if (!done) continue;
    if (p.aoe) explode(p.x, p.z, p.aoe, p.dmg, p.kb, p.opts);
    else if (p.kind === 'shard') burst(p.x, p.y, p.z, [0xbfeeff, 0xffffff], 4, 3, 0.1, 0.3, 2);
    removeProj(G.pproj, i);
  }
}

function shatter(p) {
  if (p.kind === 'rock' || p.kind === 'snow') {
    sfx(p.kind === 'rock' ? 'rock' : 'frost', p.x, p.z);
    burst(p.x, p.y, p.z, p.kind === 'rock' ? [0x7c8296, 0x5a6076] : [0xbfeaff, 0xffffff], 8, 4, 0.2, 0.5, 3);
    puff('smoke', p.x, p.y, p.z, 0x9a9088, 3, 1.2, 0.8, 0.6, 0.6);
  } else if (p.aoe) {
    boomFX(p.x, p.z, p.aoe);
    sfx('boom', p.x, p.z, { vol: 0.7 });
    if (Math.hypot(P.x - p.x, P.z - p.z) < p.aoe) hurtPlayer(p.dmg, p.x, p.z);
  }
}

export function updateEnemyProj(dt) {
  for (let i = G.eproj.length - 1; i >= 0; i--) {
    const p = G.eproj[i];
    if (S.freezeT > 0) continue; // a Frozen Hourglass stops shots in the air too
    if (p.turn) steer(p, P, dt);
    fly(p, dt);
    let done = gone(p) || (p.turn && hitsWall(p));
    if (!done && Math.hypot(P.x - p.x, P.z - p.z) < p.r + 0.45) {
      done = true;
      if (!p.aoe) hurtPlayer(p.dmg, p.x, p.z);
      if (p.slow && P.dashT <= 0) {
        P.webT = Math.max(P.webT, p.slow);
        ringFX(P.x, P.z, 1.6, 0xe8e8ff, 0.4);
      }
    }
    if (!done) continue;
    shatter(p);
    removeProj(G.eproj, i);
  }
}
