// The heavy blow every boss has: it gathers its strength for about two seconds while a violet warning follows the hero,
// then the warning stops moving, and the blow lands. Dash through it or get out. Afterwards the boss is worn out.
import { audio } from '../../audio.js';
import { burst, puff, ringFX, slamFX, slashFX, thrustFX } from '../../fx.js';
import { TAU, rand, turnTo } from '../../core/util.js';
import { S, P } from '../../core/state.js';
import { collide } from '../../core/collide.js';
import { arena } from '../../core/arena.js';
import { HEAVY } from '../../data/heavy.js';
import { takeShare } from '../../combat/heavy.js';
import { hurtPlayer } from '../../hero/player.js';
import { warn, moveWarning, endWarning } from '../../combat/telegraph.js';
import { inside } from '../../combat/areas.js';
import { banner } from '../../ui/hud.js';
import { sfx } from '../../ui/sound.js';
import { toHero } from './common.js';
import { daze } from './wards.js';

const LOCK = 0.55; // the last seconds, in which it no longer aims
const TIRED = 1.9; // seconds it needs afterwards

/** Is it time for one? Called when a boss picks its next attack. */
export function heavyDue(e) {
  e.heavyAt ??= S.time + HEAVY.first;
  if (S.time < e.heavyAt) return false;
  e.heavyAt = S.time + rand(...HEAVY.every);
  return true;
}
export function announce(text) {
  banner('', text, 1.5, true);
  sfx('curse', P.x, P.z, { rate: 0.7, vol: 0.8 });
  audio.dip(0.5, 0.8);
}

/**
 * area(e, a): the dangerous shape when it looks in direction a; wait: seconds of warning;
 * land(e, shape): what the blow looks like; rush: metres per second along the lane, for a charge; takes: how much health it costs
 */
export function heavy(e, { area, wait, land, rush = 0, takes = takeShare, text }) {
  const a = (e.lockA = toHero(e));
  e.state = 'gather';
  e.st = 99; // ends by itself, see below
  e.heavy = { t: 0, wait, area, land, rush, takes, tele: warn(area(e, a), wait + 0.1, null, HEAVY.color) };
  announce(text);
  sfx('gather', e.x, e.z, { rate: 1 / wait });
}

function gather(e, h, dt) {
  h.t += dt;
  if (h.t < h.wait - LOCK) e.lockA = turnTo(e.lockA, toHero(e), 12, 4, dt);
  e.face = e.lockA;
  h.shape = h.area(e, e.lockA);
  moveWarning(h.tele, h.shape);
  h.tele.t = Math.min(h.t, h.wait);
  if (!S.sim && Math.random() < dt * 50) {
    // light is drawn in from all around
    const [q, far] = [rand(0, TAU), rand(3, 6)];
    const [x, z] = [e.x + Math.sin(q) * far, e.z + Math.cos(q) * far];
    puff('spark', x, rand(0.5, 3), z, HEAVY.color, 1, 0.3, 0.26, 0.45, 0.5, 0, 0.3, (e.x - x) * 2, (e.z - z) * 2);
  }
  if (h.t < h.wait) return;
  endWarning(h.tele);
  if (h.rush) {
    Object.assign(h, { going: true, left: h.shape.len });
    e.state = 'rush';
    sfx('swingBoss', e.x, e.z, { rate: 0.8 });
    return;
  }
  h.land(e, h.shape);
  S.shake = Math.max(S.shake, 0.8);
  if (inside(h.shape, P.x, P.z, 0.25)) hurtPlayer(0, e.x, e.z, e, h.takes);
  over(e);
}
function rush(e, h, dt) {
  const step = Math.min(h.left, h.rush * dt);
  h.left -= step;
  const [sx, sz] = [Math.sin(e.lockA), Math.cos(e.lockA)];
  // the whole way of this step counts, however long the frame was
  const along = Math.max(0, Math.min(step, (P.x - e.x) * sx + (P.z - e.z) * sz));
  e.x += sx * step;
  e.z += sz * step;
  e.face = e.lockA;
  const near = Math.hypot(P.x - (e.x - sx * (step - along)), P.z - (e.z - sz * (step - along)));
  if (!h.struck && near < h.shape.w / 2 + 0.3) {
    h.struck = P.inv <= 0 && P.dashT <= 0;
    hurtPlayer(0, e.x, e.z, e, h.takes);
  }
  if (!S.sim) {
    puff('smoke', e.x, 0.4, e.z, 0x8a6aa0, 3, 2, 1.8, 0.7, 0.8, 0, 1);
    puff('spark', e.x, rand(0.5, 3), e.z, HEAVY.color, 3, 2, 0.3, 0.6, 1, 0, 1.2);
  }
  const o = { x: e.x, z: e.z };
  collide(o, e.r * 0.9);
  const blocked = Math.hypot(o.x - e.x, o.z - e.z) > 0.12;
  if (blocked) [e.x, e.z] = [o.x, o.z];
  if (!blocked && h.left > 0) return;
  h.land?.(e, h.shape, blocked);
  over(e, blocked && Math.hypot(e.x, e.z) < arena.r - e.r - 1 ? 1.4 : 0); // a wall or a pillar hurts
}
function over(e, more = 0) {
  e.heavy = null;
  daze(e, TIRED + more);
}

/** Every frame, before anything else a boss does. */
export function updateHeavy(e, dt) {
  const h = e.heavy;
  if (!h) return;
  if (h.going) rush(e, h, dt);
  else gather(e, h, dt);
}

/* what the blows look like */
export const blast = (e, s) => {
  slamFX(s.x, s.z, s.r, HEAVY.color);
  ringFX(s.x, s.z, s.r, 0xffffff, 0.5);
  burst(s.x, 0.4, s.z, [HEAVY.color, 0xffffff, e.def.slamCol], 40, 12, 0.3, 0.8, 7);
  sfx('bigBoom', s.x, s.z, { rate: 0.8 });
};
export const reaping = (e, s) => {
  for (const y of [0.8, 1.8]) slashFX(s.x, s.z, s.a, s.r, s.half * 2, HEAVY.color, y, e.side || 1);
  ringFX(s.x, s.z, s.r, HEAVY.color, 0.5);
  sfx('swingBoss', s.x, s.z, { rate: 0.75, vol: 1.1 });
  sfx('zap', s.x, s.z, { rate: 0.6 });
};
export const ray = (e, s) => {
  thrustFX(s.x, s.z, s.a, s.len, HEAVY.color);
  sfx('zap', s.x, s.z, { rate: 0.5 });
};
