// The Ember Dragon, the last boss. It bites, claws, breathes a sweeping fire, stomps, whips its tail, beats waves of flame
// off its wings, calls fire from the sky, and at the end sets everything ablaze but a few spots. Now and then it takes off, burns lanes across the village and crashes back down;
// after that it needs a moment to catch its breath, and is hurt more easily.
// Every act has a name, for which pose.js knows the movement.
import * as THREE from 'three';
import { flashLight } from '../gfx.js';
import { boomFX, slamFX, slashFX, thrustFX, ringFX, pillarFX, burst, puff, addFx, glow } from '../fx.js';
import { TAU, rand, angTo, adiff, clamp, turnTo } from '../core/util.js';
import { S, P, later } from '../core/state.js';
import { collide } from '../core/collide.js';
import { arena } from '../core/arena.js';
import { hurtPlayer } from '../hero/player.js';
import { telegraph, teleLine, teleWedge, teleSafe } from '../combat/telegraph.js';
import { inside } from '../combat/areas.js';
import { addZone } from '../combat/zones.js';
import { banner } from '../ui/hud.js';
import { sfx } from '../ui/sound.js';
import { shootAngle } from '../enemies/shoot.js';
import { slam, summon, toHero, share, heroNear } from '../enemies/bosses/common.js';
import { HEAVY } from '../data/heavy.js';
import { takeShare } from '../combat/heavy.js';
import { announce } from '../enemies/bosses/heavy.js';
import { living } from '../combat/damage.js';

/** state 'cast' keeps turning towards the hero, 'hold' keeps looking at lockA, 'fly' moves by itself. */
function act(e, name, dur, state = 'cast', more = {}) {
  e.act = { name, t: 0, dur, ...more };
  e.state = state;
  e.st = state === 'fly' ? 99 : dur;
}

/* ---------- on the ground ---------- */
function roar(e, dur = 1.6) {
  act(e, 'roar', dur);
  sfx(e.def.roar, e.x, e.z, { delay: 0.3 });
  later(0.35, () => !e.dying && (S.shake = Math.max(S.shake, 0.45)));
}

const REACH = 13.5;
const SWEEP = 0.85; // to each side
function breath(e) {
  const wait = 0.95;
  const sweep = e.enraged ? 3 : 1.9; // the angry dragon sweeps back again
  e.lockA = toHero(e);
  const side = Math.random() < 0.5 ? -1 : 1;
  const from = e.lockA - side * SWEEP;
  act(e, 'breath', wait + sweep + 0.3, 'hold', { wait, sweep, side, from, spot: 0 });
  e.fireA = from;
  for (let i = 0; i < 4; i++) teleLine(e.x, e.z, from + (side * SWEEP * 2 * i) / 3, REACH, 1.5, wait);
  sfx('fireBreath', e.x, e.z, { delay: wait - 0.1 });
}
function burnSweep(e, a, dt) {
  const t = a.t - a.wait;
  if (t < 0 || t > a.sweep) return void (e.jet = null);
  const p = t / a.sweep;
  e.fireA = a.from + a.side * SWEEP * 2 * (e.enraged ? 1 - Math.abs(1 - p * 2) : p);
  const long = REACH * Math.min(1, 0.45 + t * 2.5);
  const d = Math.hypot(P.x - e.x, P.z - e.z);
  if (d < long && adiff(toHero(e), e.fireA) < 0.09 + 0.9 / d) hurtPlayer(share(e, 0.8), e.x, e.z, e);
  const tip = long * 0.78;
  e.jet = { x: e.x + Math.sin(e.fireA) * tip, z: e.z + Math.cos(e.fireA) * tip };
  a.spot -= dt;
  if (a.spot > 0) return;
  a.spot = 0.2;
  const at = rand(6, long);
  addZone({
    kind: 'fire',
    x: e.x + Math.sin(e.fireA) * at,
    z: e.z + Math.cos(e.fireA) * at,
    r: 1.5,
    dur: 2.6,
    hurts: share(e, 0.35),
  });
}

// a white-hot ray after a very long breath: a fixed share of the hero's health
const RAY = { wait: 2, len: 24, w: 4.4 };
function sear(e) {
  e.lockA = e.fireA = toHero(e);
  act(e, 'sear', RAY.wait + 1.9, 'hold', { wait: RAY.wait, sweep: 0.8 });
  announce('The dragon draws a very deep breath');
  teleLine(e.x, e.z, e.lockA, RAY.len, RAY.w, RAY.wait, HEAVY.color);
  sfx('gather', e.x, e.z, { rate: 1 / RAY.wait });
  sfx('fireBreath', e.x, e.z, { delay: RAY.wait - 0.1, rate: 0.8 });
}
function searing(e, a, dt) {
  const t = a.t - a.wait;
  if (t > a.sweep) e.guard = TIRED;
  if (t < 0 || t > a.sweep) return void (e.jet = null);
  const [sx, sz] = [Math.sin(e.lockA), Math.cos(e.lockA)];
  const far = RAY.len * Math.min(1, 0.3 + t * 4);
  e.jet = { x: e.x + sx * far * 0.8, z: e.z + sz * far * 0.8, color: HEAVY.color };
  a.draw = (a.draw || 0) - dt;
  if (a.draw <= 0) {
    a.draw = 0.09;
    thrustFX(e.x, e.z, e.lockA, far, HEAVY.color);
    S.shake = Math.max(S.shake, 0.4);
  }
  if (a.hit || !inside({ x: e.x, z: e.z, a: e.lockA, len: far, w: RAY.w }, P.x, P.z, 0.2)) return;
  a.hit = P.inv <= 0 && P.dashT <= 0;
  hurtPlayer(0, e.x, e.z, e, takeShare);
}

function stomp(e) {
  slam(e, 6.2, 1.05, 1.2);
  act(e, 'stomp', 1.3, 'slam');
}

// a quick snap of the jaws straight ahead
const BITE = 0.55;
function bite(e) {
  e.lockA = toHero(e);
  act(e, 'bite', BITE + 0.55, 'hold', { wait: BITE });
  const lane = { x: e.x, z: e.z, a: e.lockA, len: 7.4, w: 2.8 };
  teleLine(lane.x, lane.z, lane.a, lane.len, lane.w, BITE);
  sfx('grunt', e.x, e.z, { rate: 1.1 });
  later(BITE, () => {
    if (e.dying) return;
    e.kx += Math.sin(lane.a) * 9;
    e.kz += Math.cos(lane.a) * 9;
    thrustFX(e.x, e.z, lane.a, lane.len, 0xffb070);
    sfx('rock', e.x, e.z, { rate: 0.7, vol: 1.6 });
    if (inside(lane, P.x, P.z, 0.25)) hurtPlayer(share(e, 1), e.x, e.z, e);
  });
}

// left claw, right claw; the second one waits a little longer
const CLAW = { r: 6.6, half: 0.95 };
export const CLAW_AT = [0.6, 1.35];
function claws(e) {
  e.lockA = toHero(e);
  act(e, 'claws', CLAW_AT[1] + 0.5, 'hold');
  CLAW_AT.forEach((at, k) => {
    const wait = k ? 0.6 : CLAW_AT[0];
    later(at - wait, () => {
      if (e.dying) return;
      const side = k ? -1 : 1;
      const a = (e.lockA = toHero(e)) + side * 0.35;
      const shape = { x: e.x, z: e.z, a, ...CLAW };
      teleWedge(e.x, e.z, a, CLAW.r, CLAW.half, wait, () => {
        if (e.dying) return;
        slashFX(e.x, e.z, a, CLAW.r, CLAW.half * 2, 0xffc890, 1.2, side);
        sfx('swingBoss', e.x, e.z, { rate: 1.2 });
        if (inside(shape, P.x, P.z, 0.3)) hurtPlayer(share(e, 0.9), e.x, e.z, e);
      });
    });
  });
}

// everything burns, except a few cool spots: get to one of them
const BLAZE = 17;
const UNDER = 7.5;
function inferno(e) {
  const wait = 2.3;
  act(e, 'inferno', wait + 0.7, 'hold', { wait });
  e.lockA = e.face;
  sfx(e.def.roar, e.x, e.z, { rate: 0.85 });
  banner('', 'Everything will burn: stand in a bright circle', 1.8, true);
  const first = rand(0, TAU);
  const safe = [0, 1, 2].map(k => {
    const a = first + (k / 3) * TAU + rand(-0.4, 0.4);
    const o = { x: P.x + Math.sin(a) * 5.5, z: P.z + Math.cos(a) * 5.5, r: 2.4 };
    // never under the dragon
    const off = Math.hypot(o.x - e.x, o.z - e.z) || 1;
    if (off < UNDER) [o.x, o.z] = [e.x + ((o.x - e.x) / off) * UNDER, e.z + ((o.z - e.z) / off) * UNDER];
    collide(o, 1.2);
    pillarFX(o.x, o.z, 0x6fe8ff, wait);
    return o;
  });
  const { x, z } = e;
  teleSafe(x, z, BLAZE, safe, wait, () => {
    if (e.dying) return;
    S.shake = 0.9;
    flashLight(x, 3, z, 0xff6a1a, 260, 0.6);
    ringFX(x, z, BLAZE, 0xff7a2a, 0.7);
    sfx('bigBoom', x, z);
    sfx('fireBreath', x, z);
    for (let i = 0; i < 26; i++) {
      const a = i * 2.4;
      const d = Math.sqrt(i / 26) * BLAZE;
      const [bx, bz] = [x + Math.sin(a) * d, z + Math.cos(a) * d];
      if (safe.every(o => Math.hypot(o.x - bx, o.z - bz) > o.r + 1))
        puff('fire', bx, 0.5, bz, 0xff6a1a, 9, 3, 1.5, 0.7, 4, 0, 1.6);
    }
    if (inside({ x, z, r: BLAZE, safe }, P.x, P.z)) hurtPlayer(share(e, 1.4), x, z, e);
  });
}

const WHIP_R = 7.8;
function whip(e) {
  const wait = 0.8;
  e.lockA = toHero(e);
  act(e, 'whip', wait + 0.75, 'hold', { wait });
  sfx('grunt', e.x, e.z, { rate: 0.8 });
  telegraph(e.x, e.z, WHIP_R, wait + 0.2, () => {
    if (e.dying) return;
    slamFX(e.x, e.z, WHIP_R, 0xffb070);
    sfx('swingBoss', e.x, e.z, { rate: 0.85 });
    sfx('slam', e.x, e.z);
    S.shake = Math.max(S.shake, 0.4);
    if (heroNear(e.x, e.z, WHIP_R + 0.3)) hurtPlayer(share(e, 1.1), e.x, e.z, e);
  });
}

// each beat of the wings sends out a ring of flames with a gap to slip through
function gust(e) {
  const rings = e.enraged ? 3 : 2;
  const [wait, every] = [0.65, 0.8];
  act(e, 'gust', wait + rings * every, 'cast', { wait, every });
  for (let k = 0; k < rings; k++)
    later(wait + k * every, () => {
      if (e.dying) return;
      sfx('wingBeat', e.x, e.z);
      flashLight(e.x, 2, e.z, 0xff6a2a, 110, 0.35);
      puff('smoke', e.x, 0.3, e.z, 0xc0a080, 10, 9, 1.6, 0.6, 0.3, 0, 2);
      const n = 26;
      const gap = Math.floor(rand(0, n));
      for (let i = 0; i < n; i++)
        if ((i - gap + n) % n > 4) shootAngle(e, 'flame', (i / n) * TAU, 9, share(e, 0.55), { life: 3, r: 0.35, y: 1.1 });
    });
}

const FALL = 1.05;
function meteor(e, x, z, r) {
  if (!S.sim) {
    const g = new THREE.Group();
    g.add(glow(0xff7a2a, 4, 1));
    addFx(g, FALL, (o, p) => o.position.set(x + (1 - p) * 5, (1 - p) * 20 + 0.5, z - (1 - p) * 5));
  }
  telegraph(x, z, r, FALL, () => {
    boomFX(x, z, r);
    sfx('boom', x, z);
    S.shake = Math.max(S.shake, 0.2);
    if (heroNear(x, z, r + 0.3)) hurtPlayer(share(e, 0.8), x, z);
    if (!e.dying && Math.random() < 0.4) addZone({ kind: 'fire', x, z, r: r * 0.7, dur: 3.5, hurts: share(e, 0.35) });
  });
}
function firefall(e) {
  roar(e, 1.5);
  const n = e.enraged ? 14 : 9;
  for (let i = 0; i < n; i++)
    later(0.35 + i * 0.13, () => {
      if (e.dying) return;
      const onHero = i % 3 === 0;
      meteor(e, P.x + (onHero ? P.vx * 0.4 : rand(-8, 8)), P.z + (onHero ? P.vz * 0.4 : rand(-8, 8)), rand(1.9, 2.7));
    });
}

/* ---------- in the air ---------- */
const HIGH = 13;
const LOW = 4.6; // while it crosses the field
const HALF = 26; // it comes from this far, which is outside the picture
const LANE = 15; // the part that burns, to each side of the hero
const LANE_W = 4.6;
const SPEED = 31;

function flight(e) {
  e.lockA = e.face;
  act(e, 'rise', 1.35, 'fly', { passes: e.enraged ? 3 : 2 });
  sfx(e.def.roar, e.x, e.z, { rate: 1.2, vol: 0.6 });
  sfx('wingBeat', e.x, e.z, { delay: 0.45 });
  sfx('wingBeat', e.x, e.z, { delay: 1.05 });
}
function rise(e, a, dt) {
  const q = clamp((a.t - 0.45) / 0.9, 0, 1);
  if (q > 0 && !e.aloft) {
    e.aloft = true;
    slamFX(e.x, e.z, 5, 0xffd0a0);
    puff('smoke', e.x, 0.3, e.z, 0xb8a27c, 16, 8, 1.8, 0.8, 0.6, 0, 2);
  }
  e.alt = q * q * HIGH;
  e.x += Math.sin(e.face) * q * 16 * dt;
  e.z += Math.cos(e.face) * q * 16 * dt;
  if (a.t >= a.dur) startPass(e, a.passes);
}
function startPass(e, passes) {
  const dir = rand(0, TAU);
  const [x, z] = [P.x + P.vx * 0.35, P.z + P.vz * 0.35];
  const wait = e.enraged ? 0.85 : 1.05;
  act(e, 'pass', wait + (HALF * 2) / SPEED, 'fly', { passes: passes - 1, wait, x, z, dir, burnt: -LANE });
  teleLine(x - Math.sin(dir) * LANE, z - Math.cos(dir) * LANE, dir, LANE * 2, LANE_W, wait + (HALF - LANE) / SPEED);
  sfx('warn', x, z, { rate: 1 / wait });
  sfx('fireBreath', x, z, { delay: wait, rate: 1.15 });
}
function pass(e, a) {
  const along = -HALF + Math.max(0, a.t - a.wait) * SPEED;
  const [sx, sz] = [Math.sin(a.dir), Math.cos(a.dir)];
  e.face = a.dir;
  e.x = a.x + sx * along;
  e.z = a.z + sz * along;
  e.alt = LOW + (along / HALF) ** 4 * 5;
  const fireAt = along + 4;
  e.jet = Math.abs(fireAt) < LANE ? { x: a.x + sx * (fireAt + 2), z: a.z + sz * (fireAt + 2) } : null;
  // the fire runs along the lane, whatever the length of a frame
  while (a.burnt < Math.min(LANE, fireAt)) {
    const [x, z] = [a.x + sx * a.burnt, a.z + sz * a.burnt];
    if (heroNear(x, z, LANE_W / 2 + 0.2)) hurtPlayer(share(e, 0.95), x, z, e);
    if (Math.round(a.burnt / 1.5) % 2) addZone({ kind: 'fire', x, z, r: 1.8, dur: 2.4, hurts: share(e, 0.35) });
    else boomFX(x, z, 2);
    a.burnt += 1.5;
  }
  if (a.t < a.dur) return;
  if (a.passes > 0) startPass(e, a.passes);
  else land(e, P.x + P.vx * 0.3, P.z + P.vz * 0.3, 6.6, 1.2);
}

/** Comes down on a place, from behind and above. */
function land(e, x, z, r, mul) {
  const spot = { x, z };
  collide(spot, e.r * 0.9);
  const out = Math.hypot(spot.x, spot.z);
  const edge = arena.r - 3;
  if (out > edge) {
    spot.x *= edge / out;
    spot.z *= edge / out;
  }
  const dir = angTo(P.x - spot.x || 0.01, P.z - spot.z + 0.01);
  const dur = 1.5;
  act(e, 'land', dur, 'fly', { ...spot, dir, r, mul });
  e.aloft = true;
  telegraph(spot.x, spot.z, r, dur);
  sfx('wingBeat', spot.x, spot.z, { delay: 0.75 });
}
function comeDown(e, a) {
  const q = clamp(a.t / a.dur, 0, 1);
  const left = (1 - q) ** 1.6;
  e.face = a.dir;
  e.x = a.x - Math.sin(a.dir) * left * 17;
  e.z = a.z - Math.cos(a.dir) * left * 17;
  e.alt = left * HIGH;
  if (q < 1) return;
  e.alt = 0;
  e.aloft = false;
  e.kx = e.kz = 0;
  slamFX(e.x, e.z, a.r, e.def.slamCol);
  burst(e.x, 0.3, e.z, [0xc9b48a, 0xa58a5c, 0x8a8fa0], 34, 10, 0.3, 0.7, 6);
  puff('smoke', e.x, 0.3, e.z, 0xb8a27c, 18, 9, 2, 0.9, 0.6, 0, 2);
  S.shake = Math.max(S.shake, 0.75);
  sfx('bigBoom', e.x, e.z);
  if (heroNear(e.x, e.z, a.r + 0.3)) hurtPlayer(share(e, a.mul), e.x, e.z, e);
  if (a.mul < 1) return roar(e); // the first landing of the fight
  act(e, 'tired', 2.4, 'hold');
  e.lockA = e.face;
  e.guard = TIRED;
}
const TIRED = 1.4; // damage it takes while it catches its breath

const EVERY_FRAME = { breath: burnSweep, sear: searing, rise, pass, land: comeDown };

/** Called every frame before anything else the boss does. */
function tick(e, dt) {
  e.see = toHero(e);
  if (!e.act) return;
  const a = e.act;
  a.t += dt;
  EVERY_FRAME[a.name]?.(e, a, dt);
  if (e.state === 'hold') e.face = turnTo(e.face, e.lockA, 9, 3.6, dt);
  if (e.act !== a || a.t < a.dur) return;
  e.act = e.jet = null;
  e.guard = 1;
}

let sinceFlight = 0; // attacks
/** Flies in when the fight begins. */
function enter(e) {
  sinceFlight = 0;
  e.alt = HIGH;
  land(e, e.x, e.z, 5.5, 0.6);
  e.cd = 1.2;
}

const CLOSE = ['bite', 'bite', 'claws', 'claws', 'stomp', 'whip', 'breath', 'gust'];
const DISTANT = ['breath', 'firefall', 'gust'];
const CROWD = 30; // it only calls its brood when fewer than this are left
const callBrood = (e, n) => summon(e, n, ['imp', 'imp', 'goblin', 'brute'], 'The dragon calls its brood');

export const emberDragon = {
  rest: 1.8,
  heavy: 'sear',
  pace: e => clamp(Math.cos(adiff(e.see, e.face)), 0.2, 1), // slow until it faces the hero
  enter,
  tick,
  combos: {
    bite: ['claws', 0.45],
    claws: ['stomp', 0.45],
    breath: ['bite', 0.35],
    gust: ['firefall', 0.4],
    stomp: ['whip', 0.35],
  },
  phases: [
    e => {
      roar(e, 1.5);
      callBrood(e, 6);
      sinceFlight = 9; // and up it goes
    },
    e => {
      roar(e, 1.5);
      e.next = 'inferno';
    },
  ],
  // it takes off after every fourth attack or so
  choose: (e, see) => {
    if (sinceFlight++ >= 4) {
      sinceFlight = 0;
      return ['flight'];
    }
    const more = e.enraged ? ['inferno'] : [];
    if (see.d < 7.5) return [...CLOSE, ...more];
    return [...DISTANT, ...more, ...(living().length < CROWD ? ['summon'] : [])];
  },
  attacks: {
    bite,
    claws,
    breath,
    sear,
    stomp,
    whip,
    gust,
    firefall,
    inferno,
    flight,
    summon: e => {
      roar(e, 1.3);
      callBrood(e, e.enraged ? 7 : 5);
    },
  },
};
