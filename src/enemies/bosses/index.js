// The boss brain: walk, pick an attack, do it, sometimes go straight on to the next one.
// At 70% and at 35% of its health a boss shouts and changes: new attacks, and something that has to be dealt with first.
// Each boss's attacks are in its own file.
import { audio } from '../../audio.js';
import { burst, puff, ringFX } from '../../fx.js';
import { pick } from '../../core/util.js';
import { S, P } from '../../core/state.js';
import { collide } from '../../core/collide.js';
import { banner } from '../../ui/hud.js';
import { sfx } from '../../ui/sound.js';
import { ogre } from './ogre.js';
import { golem } from './golem.js';
import { lich } from './lich.js';
import { emberDragon } from '../../dragon/fight.js';
import { king } from './king/index.js';
import { updateWards, wardsUp, daze } from './wards.js';
import { heavyDue, updateHeavy } from './heavy.js';
import { heroNear, share } from './common.js';
import { hurtPlayer } from '../../hero/player.js';

/**
 * rest: seconds between attacks, choose(e, see): names of the attacks that fit now, attacks: what they do;
 * combos: { attack: [the one that may follow, chance] }, from the second phase on;
 * phases: [what happens at 70%, at 35%];
 * heavy: name of the attack that takes a fixed amount of health, see heavy.js;
 * enter(e): how it arrives, pace(e): how fast it walks, tick(e, dt): every frame, crash(e): it ran into a wall
 */
export const BOSSES = { ogre, golem, lich, dragon: emberDragon, king };
const AT = [0.7, 0.35]; // share of its health
const SHOUT = 1.5;
const FASTER = [1, 0.85, 0.66]; // rests, by phase
const DASH_SPEED = 15;

// pushes the hero away without hurting
function shout(e) {
  e.state = 'cast';
  e.st = SHOUT;
  e.immuneT = SHOUT;
  sfx(e.def.roar, e.x, e.z, { rate: 1.05 });
  ringFX(e.x, e.z, 9, e.def.slamCol, 0.7);
  S.shake = Math.max(S.shake, 0.5);
  const [dx, dz] = [P.x - e.x, P.z - e.z];
  const d = Math.hypot(dx, dz) || 1;
  if (d > 8) return;
  P.vx += (dx / d) * 26;
  P.vz += (dz / d) * 26;
}
function nextPhase(e, boss) {
  e.phase++;
  e.next = null;
  shout(e);
  if (e.phase === 3) {
    e.enraged = true;
    banner(e.def.name.replace('The ', '') + ' is enraged!', 'It holds nothing back', 2);
    audio.enrage();
    audio.dip(0.4, 1);
  }
  boss.phases[e.phase - 2]?.(e);
  e.cd = 0.8;
}

function dash(e, dt) {
  const v = e.dashV || DASH_SPEED;
  e.x += Math.sin(e.lockA) * v * dt;
  e.z += Math.cos(e.lockA) * v * dt;
  e.face = e.lockA;
  // hits the hero once and throws them aside
  if (!e.struck && heroNear(e.x, e.z, e.r + 0.7)) {
    e.struck = P.inv <= 0 && P.dashT <= 0;
    hurtPlayer(share(e, 1.1), e.x, e.z, e);
  }
  const crash = BOSSES[e.type].crash;
  if (crash) {
    const o = { x: e.x, z: e.z };
    collide(o, e.r * 0.9);
    if (Math.hypot(o.x - e.x, o.z - e.z) > 0.12) {
      [e.x, e.z] = [o.x, o.z];
      crash(e);
      return daze(e, 2);
    }
  }
  if (S.sim || Math.random() > 0.5) return;
  puff('smoke', e.x, 0.4, e.z, 0xc0a880, 2, 1.5, 1.6, 0.7, 0.8, 0, 0.8);
  burst(e.x, 0.2, e.z, 0xc9b48a, 1, 3, 0.25, 0.5, 4);
}

function nextAttack(e, see, boss) {
  let name = e.next;
  e.next = null;
  if (!name && boss.heavy && heavyDue(e)) name = boss.heavy;
  if (!name) {
    const fits = boss.choose(e, see);
    const fresh = fits.filter(a => a !== e.last && a !== e.before);
    name = pick(fresh.length ? fresh : fits);
  }
  e.before = e.last;
  e.last = name;
  boss.attacks[name](e, see);
  e.cd = boss.rest * FASTER[e.phase - 1];
  const [then, chance] = boss.combos?.[name] || [];
  if (e.phase > 1 && then && Math.random() < chance * (e.phase === 3 ? 1.4 : 1)) {
    e.next = then;
    e.cd = 0.15;
  }
}

/** Returns how fast the boss walks this frame. */
export function bossAI(e, dt, see) {
  const boss = BOSSES[e.type];
  if (!e.met) {
    e.met = true;
    e.phase = 1;
    boss.enter?.(e);
  }
  if (updateWards(e, dt)) {
    banner('', 'Its protection is gone', 1.6, true);
    if (e.state === 'chase' || e.state === 'cast') daze(e);
  }
  updateHeavy(e, dt);
  boss.tick?.(e, dt);
  e.st -= dt;
  if (e.state === 'chase') {
    if (e.phase < 3 && e.hp < e.maxHp * AT[e.phase - 1] && !wardsUp(e)) {
      nextPhase(e, boss);
      return 0;
    }
    e.cd -= dt * (wardsUp(e) ? 0.7 : 1);
    if (e.cd <= 0) nextAttack(e, see, boss);
    return e.state === 'chase' ? (boss.pace?.(e) ?? 1) : 0;
  }
  if (e.state === 'dash') dash(e, dt);
  if (e.state === 'wind' || e.state === 'sweep') e.face = e.lockA;
  if (e.st > 0) return 0;
  if (e.state === 'dazed') e.guard = 1;
  if (e.state === 'wind') {
    e.state = 'dash';
    e.st = e.dashT || 0.8;
    sfx('swingBoss', e.x, e.z);
  } else e.state = 'chase';
  return 0;
}
