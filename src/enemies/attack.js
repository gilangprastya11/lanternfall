// How an ordinary enemy attacks: warn, strike, rest. The numbers are in data/attacks.js;
// what is special about a kind (its shots, its puddles) is in kinds/.
import { slashFX, slamFX, puff } from '../fx.js';
import { rand, pick, angTo, clamp, turnTo } from '../core/util.js';
import { S, P } from '../core/state.js';
import { collide } from '../core/collide.js';
import { ATTACKS } from '../data/attacks.js';
import { hurtPlayer } from '../hero/player.js';
import { warn, moveWarning, endWarning } from '../combat/telegraph.js';
import { inside } from '../combat/areas.js';
import { sfx, foeSfx } from '../ui/sound.js';
import { mayAttack, tookTurn } from './turns.js';
import { clearLine } from './path.js';

const HERO = 0.4; // size of the hero
const AIM = 0.5;

// Enemies aim at where a running hero will be when the blow lands, later waves more exactly. Turning or dashing after the aim
// is fixed gets you out.
const skill = () => Math.min(1, 0.4 + 0.04 * S.wave);
const FASTEST = 9; // a dash does not count as running
/** left: seconds until the blow lands. */
function heroSoon(left) {
  const v = Math.hypot(P.vx, P.vz);
  const k = left * skill() * Math.min(1, FASTEST / (v || 1));
  return { x: P.x + P.vx * k, z: P.z + P.vz * k };
}
/** Seconds until this move lands, t seconds into its warning. */
function landsIn(e, move, t) {
  const way = move.rush ? Math.hypot(P.x - e.x, P.z - e.z) / move.rush : move.area?.land ? move.hit : 0;
  return move.wind - t + way;
}
function aimAt(e, move, t) {
  const o = heroSoon(landsIn(e, move, t));
  return angTo(o.x - e.x, o.z - e.z);
}

/** The dangerous shape of a move for an enemy that looks in direction a. */
function shapeOf(e, move, a, spot) {
  const { cone, ring, spot: ahead, lane, land } = move.area || {};
  const k = 0.5 + e.scale * 0.5; // big ones reach further
  const [x, z] = [e.x, e.z];
  if (cone) return { x, z, a, r: cone[0] * k + e.r * 0.3, half: cone[1] };
  if (ring) return { x, z, r: ring * k };
  if (ahead) return { x: x + Math.sin(a) * ahead[1] * k, z: z + Math.cos(a) * ahead[1] * k, r: ahead[0] * k };
  if (lane) return { x, z, a, len: lane[0], w: lane[1] * k };
  if (land) return { x: spot.x, z: spot.z, r: land * k };
  return null;
}

// a jump goes to the hero, but no further than the move allows
function landing(e, move, t) {
  const goal = heroSoon(landsIn(e, move, t));
  const d = Math.hypot(goal.x - e.x, goal.z - e.z) || 1;
  const far = Math.min(d, move.far + 0.5);
  const o = { x: e.x + ((goal.x - e.x) / d) * far, z: e.z + ((goal.z - e.z) / d) * far };
  collide(o, e.r * 0.9);
  return o;
}

const fits = (e, move, d) =>
  !move.chain &&
  d >= (move.near || 0) &&
  d <= move.far + e.r * 0.5 &&
  S.wave >= (move.from || 0) &&
  (!move.shield || e.shield > 0) &&
  (!move.bare || !(e.shield > 0));

/** Starts a move. special: { start, strike, during, end } for this move, all called with (enemy, attack, dt). */
export function begin(e, name, special = {}) {
  const move = ATTACKS[e.type].moves[name];
  const a = { name, move, special, t: 0, phase: 'wind', a: aimAt(e, move, 0), done: false };
  e.atk = a;
  e.aim = move.wind;
  if (move.area?.land) a.spot = landing(e, move, 0);
  foeSfx(e, 'tell');
  special.start?.(e, a);
  const shape = shapeOf(e, move, a.a, a.spot);
  if (shape) {
    a.tele = warn(shape, move.wind);
    a.tele.owner = e;
  }
}

export function stopAttack(e, wait = 0.6) {
  if (!e.atk) return;
  if (e.atk.tele) endWarning(e.atk.tele);
  e.atk = null;
  e.aim = 0;
  e.lift = 0;
  e.fade = 0;
  e.atkCd = Math.max(e.atkCd, wait);
}

/** An enemy that was interrupted a moment ago holds its ground in its next attack. */
export const steady = e => !!e.atk && e.steady > S.time;
const STEADY = 3.5; // seconds in which blows do not interrupt it again, so nobody can be held helpless forever
const COMMITTED = 0.5; // after this part of the warning a blow comes too late, only a stun still stops it
/** A hard blow or a stun breaks off an attack, unless the enemy is heavy or armoured. */
export function flinch(e, push, stunned) {
  if (e.boss || e.atk?.phase !== 'wind' || e.plate > 0) return;
  if (stunned) return stopAttack(e, 0.8);
  if (push <= 6 || steady(e) || e.atk.t > e.atk.move.wind * COMMITTED) return;
  e.steady = S.time + STEADY;
  stopAttack(e, 0.8);
}

function hurt(e, a) {
  if (a.done) return;
  a.done = true;
  hurtPlayer(Math.round(e.dmg * a.move.mul), e.x, e.z, e);
}

function aimFor(e, a, dt) {
  const { move } = a;
  e.aim = Math.max(0.01, move.wind - a.t);
  if (a.t < move.wind * (move.aim ?? AIM)) {
    a.a = turnTo(a.a, aimAt(e, move, a.t), 12, 7, dt);
    if (move.area?.land) a.spot = landing(e, move, a.t);
  }
  if (!a.tele) return;
  a.tele.t = a.t;
  moveWarning(a.tele, shapeOf(e, move, a.a, a.spot));
}

// the moment the warning ends
function strike(e, a) {
  const { move, special } = a;
  const shape = shapeOf(e, move, a.a, a.spot);
  a.shape = shape;
  a.from = { x: e.x, z: e.z };
  e.aim = 0;
  if (a.tele) endWarning(a.tele);
  a.tele = null;
  if (move.step) {
    e.kx += Math.sin(a.a) * move.step * 7;
    e.kz += Math.cos(a.a) * move.step * 7;
  }
  const { cone, ring, spot } = move.area || {};
  if (cone) {
    slashFX(e.x, e.z, a.a, shape.r, shape.half * 2, 0xffd0b0, e.h * 0.45, move.pose === 'stab' ? 1 : -1);
    foeSfx(e, 'strike');
  }
  if (ring || spot) {
    slamFX(shape.x, shape.z, shape.r, e.def.slamCol);
    sfx('slam', shape.x, shape.z, { rate: 1.1 });
  }
  if ((cone || ring || spot) && inside(shape, P.x, P.z, HERO * 0.7)) hurt(e, a);
  if (move.rush) sfx('foeHeavy', e.x, e.z, { rate: 1.25 });
  special.strike?.(e, a);
}

function during(e, a, dt) {
  const { move, special } = a;
  const q = clamp(a.t / move.hit, 0, 1);
  if (move.rush) {
    e.x += Math.sin(a.a) * move.rush * dt;
    e.z += Math.cos(a.a) * move.rush * dt;
    if (Math.hypot(P.x - e.x, P.z - e.z) < e.r + HERO + 0.15) hurt(e, a);
  }
  if (move.area?.land) {
    e.x = a.from.x + (a.spot.x - a.from.x) * q;
    e.z = a.from.z + (a.spot.z - a.from.z) * q;
    e.lift = Math.sin(q * Math.PI) * (1.2 + e.r);
  }
  special.during?.(e, a, dt);
}

function finish(e, a) {
  const { move, special, shape } = a;
  if (move.area?.land) {
    e.lift = 0;
    if (inside(shape, P.x, P.z, HERO * 0.7)) hurt(e, a);
    puff('smoke', e.x, 0.2, e.z, 0xb8a888, 5, 2.4, 0.8 * e.scale, 0.5, 0.4, 0, e.r);
    sfx('slam', e.x, e.z, { rate: 1.6 / e.scale, vol: 0.5 });
  }
  special.end?.(e, a);
}

/** Runs the attack under way. */
function run(e, dt, kind) {
  const a = e.atk;
  const { move } = a;
  a.t += dt;
  if (a.phase === 'wind') {
    aimFor(e, a, dt);
    if (a.t >= move.wind) {
      a.phase = 'hit';
      a.t = 0;
      strike(e, a);
    }
  } else if (a.phase === 'hit') {
    during(e, a, dt);
    if (a.t >= move.hit && e.atk === a) {
      a.phase = 'rest';
      a.t = 0;
      finish(e, a);
      const [next, chance] = move.then || [];
      a.next = next && Math.random() < chance ? next : null;
    }
  } else if (a.next && Math.hypot(P.x - e.x, P.z - e.z) < (ATTACKS[e.type].moves[a.next].far ?? 4) + 1)
    begin(e, a.next, kind[a.next]);
  else if (a.t >= move.rest) {
    stopAttack(e, 0);
    e.atkCd = rand(...ATTACKS[e.type].every);
  }
  if (e.atk && e.atk.phase !== 'rest') e.face = turnTo(e.face, e.atk.a, 16, 14, dt);
}

/** kind: the special parts of this enemy's moves, by name. Returns true while it is busy attacking. */
export function attack(e, dt, see, kind = {}) {
  if (e.atk) {
    run(e, dt * (e.haste || 1), kind);
    return true;
  }
  e.atkCd -= dt * (e.haste || 1);
  if (e.atkCd > 0 || e.spawnT > 0) return false;
  const { moves } = ATTACKS[e.type];
  const names = Object.keys(moves).filter(n => fits(e, moves[n], see.d));
  if (!names.length) return false;
  const fresh = names.filter(n => n !== e.lastAtk);
  const name = pick(fresh.length ? fresh : names);
  if (!mayAttack(!!moves[name].shot) || !(e.def.ghost || clearLine(e.x, e.z, P.x, P.z, 0.3))) {
    e.atkCd = rand(0.12, 0.45); // asks again soon
    return false;
  }
  tookTurn();
  e.lastAtk = name;
  begin(e, name, kind[name]);
  return true;
}
