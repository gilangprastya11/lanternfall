// Moments in which a boss cannot be hurt: while it roars into its next phase, and while crystals or lanterns protect it.
// Breaking the last one leaves the boss dazed.
import { K, fxMesh, setP, puff, ringFX, thrustFX, burst } from '../../fx.js';
import { TAU, angTo } from '../../core/util.js';
import { S, P } from '../../core/state.js';
import { collide } from '../../core/collide.js';
import { spawnEnemy } from '../spawn.js';
import { killEnemy } from '../death.js';
import { banner } from '../../ui/hud.js';
import { sfx } from '../../ui/sound.js';

const LAST = 18; // seconds until they fade by themselves
const AWAY = 6.5; // metres from the boss
export const DAZED = 2.6; // seconds
export const OPEN = 1.3; // damage it takes while dazed

const standing = e => (e.wards || []).filter(w => !w.dying);

export function raiseWards(e, type, n, text) {
  const first = Math.random() * TAU;
  e.wards = Array.from({ length: n }, (_, k) => {
    const a = first + (k / n) * TAU;
    const o = { x: e.x + Math.sin(a) * AWAY, z: e.z + Math.cos(a) * AWAY };
    collide(o, 1.4);
    const w = spawnEnemy(type, o.x, o.z);
    ringFX(o.x, o.z, 2.5, e.def.slamCol, 0.5);
    return w;
  });
  e.wardT = LAST;
  banner('', text, 2.2, true);
  sfx('shieldUp', e.x, e.z, { rate: 0.6 });
}
export const wardsUp = e => standing(e).length > 0;

export const isProtected = e => !!e.boss && (e.immuneT > 0 || wardsUp(e));

/** True when a hit does nothing. */
export function wardBlocks(e) {
  if (!isProtected(e)) return false;
  if (S.time - (e.blockedAt ?? -9) > 0.35 || e.blockedAt > S.time) {
    e.blockedAt = S.time;
    sfx('block', e.x, e.z, { vol: 0.4, rate: 1.3 });
    ringFX(e.x, e.z, e.r + 1, e.def.slamCol, 0.25, 1.2);
  }
  return true;
}

export function dropWards(e) {
  standing(e).forEach(w => {
    w.hp = 0;
    killEnemy(w);
  });
  e.wards = [];
}

/** state for a boss that has to catch its breath: it stands still and is hurt more easily. */
export function daze(e, secs = DAZED) {
  e.state = 'dazed';
  e.st = secs;
  e.guard = OPEN;
  burst(e.x, e.h * 0.8, e.z, [0xffe060, 0xffffff], 18, 5, 0.18, 0.7, 4);
}

function drawShell(e, on) {
  if (on && !e.shell) {
    e.shell = fxMesh(K.WARD, e.def.slamCol, 0.8);
    e.shell.position.y = e.def.h * 0.5;
    e.shell.scale.set(e.def.r * 1.9, e.def.h * 0.66, e.def.r * 1.9);
    e.g.add(e.shell);
    setP(e.shell, 0);
  }
  if (e.shell) e.shell.visible = on;
}
function drawThreads(e, dt) {
  e.threadT = (e.threadT || 0) - dt;
  if (e.threadT > 0) return;
  e.threadT = 0.22;
  for (const w of standing(e)) {
    thrustFX(w.x, w.z, angTo(e.x - w.x, e.z - w.z), Math.hypot(e.x - w.x, e.z - w.z), e.def.slamCol);
    puff('spark', w.x, 1.6, w.z, e.def.slamCol, 3, 1, 0.16, 0.6, 1);
  }
}

/** Every frame. Returns true at the moment the last one breaks. */
export function updateWards(e, dt) {
  e.immuneT = Math.max(0, (e.immuneT || 0) - dt);
  const up = wardsUp(e);
  if (!S.sim) drawShell(e, up || e.immuneT > 0);
  if (up) {
    if (!S.sim) drawThreads(e, dt);
    e.wardT -= dt;
    if (e.wardT > 0) return false;
    dropWards(e);
    return false;
  }
  if (!e.wards?.length) return false;
  e.wards = [];
  return Math.hypot(P.x - e.x, P.z - e.z) < 60;
}
