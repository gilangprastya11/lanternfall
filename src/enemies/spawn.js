// Bringing enemies into the world.
import * as THREE from 'three';
import { scene } from '../gfx.js';
import { BUILD, takeMat, giveMat } from '../models.js';
import { FOES } from '../models/foes.js';
import { NEW_BOSSES } from '../models/bosses-new.js';
import { dragon } from '../dragon/model.js';
import { demonKing } from '../models/demon-king.js';
import { K, fxMesh, setP, releaseAll, puff, ringFX, slamFX } from '../fx.js';
import { TAU, rand, randi, pick, angTo } from '../core/util.js';
import { arena } from '../core/arena.js';
import { nearWalls } from '../core/collide.js';
import { S, P, G } from '../core/state.js';
import { LEVELS } from '../data/difficulty.js';
import { ENEMIES, TRAITS, TRAIT_KEYS } from '../data/enemies.js';
import { wearPlate } from './plate.js';
import { WARDS } from '../models/wards.js';
import { sfx } from '../ui/sound.js';

const MODELS = { ...BUILD, ...FOES, ...NEW_BOSSES, ...WARDS, dragon, king: demonKing };
const PORTAL_TIME = 0.75;
const PORTAL_TIME_BOSS = 1.4;

// how much tougher enemies get each wave
const HP_EARLY = 1.18; // extra per wave from 4 to 12, while the hero grows fastest
const HP_LATE = 1.08;
export const hpScale = w => (1.4 + 0.3 * (w - 1)) * HP_EARLY ** Math.max(0, Math.min(w, 12) - 4) * HP_LATE ** Math.max(0, w - 12);
// blows are rare and can be dodged, so each one counts
export const dmgScale = w => 2.1 + 0.37 * (w - 1);
const bossDmg = w => 1.7 + 0.085 * (w - 5);
const sizeScale = w => 1 + Math.min(0.16, 0.012 * (w - 1));

function makeElite(e, opts) {
  const trait = TRAITS[(e.trait = opts.trait || pick(TRAIT_KEYS))];
  e.elite = true;
  e.scale *= e.def.r > 0.9 ? 1.22 : 1.45; // the big ones are big enough
  e.maxHp *= 3.2;
  e.dmg *= 1.35;
  e.mass *= 2.5;
  e.spd *= (trait.spd || 1) * 0.92;
  e.guard = trait.guard || 1;
  e.mat.userData.u.uGlowC.value.setRGB(...trait.glow);
  const ring = fxMesh(K.RUNE, trait.ring, 0.7);
  ring.userData.u.uA.value.x = 16;
  ring.position.y = 0.08;
  ring.scale.setScalar(e.def.r * 1.9);
  e.g.add(ring);
}

/** opts: elite, trait, hp (multiplier), size (multiplier) */
export function spawnEnemy(type, x, z, opts = {}) {
  const def = ENEMIES[type];
  const w = Math.max(1, S.wave);
  const e = {
    type,
    def,
    x,
    z,
    g: new THREE.Group(),
    mat: takeMat(),
    parts: {},
    kx: 0,
    kz: 0,
    ph: Math.random() * 10,
    seed: Math.random() * 100,
    flash: 0,
    slow: 0,
    stun: 0,
    orbCd: 0,
    atkCd: rand(0.4, 1.2),
    atk: null, // the attack under way, see attack.js
    lift: 0, // height of a jump
    dying: 0,
    boss: !!def.boss,
    elite: false,
    guard: 1,
    shield: def.shield || 0,
    mass: def.mass,
    face: angTo(P.x - x, P.z - z),
    state: 'chase',
    st: 0,
    cd: 2.2, // bosses
    enraged: false,
    spawnT: 0.35,
    scale: (def.boss ? 1 : sizeScale(w)) * (opts.size || 1),
    maxHp: def.hp * (def.boss ? 1 : hpScale(w)) * (opts.hp || 1) * LEVELS[S.level].hp,
    dmg: def.dmg * (def.boss ? bossDmg(w) : dmgScale(w)) * LEVELS[S.level].dmg,
    haste: LEVELS[S.level].haste,
    spd: def.spd * LEVELS[S.level].haste * rand(0.92, 1.08) * (def.boss ? 1 : 1.06 + 0.008 * (w - 1)),
  };
  if (opts.elite) makeElite(e, opts);
  e.hp = e.maxHp = Math.round(e.maxHp);
  if (e.elite) wearPlate(e);
  e.dmg = Math.round(e.dmg);
  e.r = def.r * e.scale;
  e.h = def.h * e.scale;
  MODELS[type](e, randi(0, 5));
  const tint = 1 + rand(-0.1, 0.1);
  e.mat.userData.u.uTint.value.setRGB(tint * rand(0.94, 1.06), tint, tint * rand(0.92, 1.06));
  e.g.scale.setScalar(e.scale * 0.01);
  e.g.position.set(x, 0, z);
  e.g.rotation.y = e.face;
  scene.add(e.g);
  if (e.boss) S.boss = e;
  G.enemies.push(e);
  return e;
}

export function freeEnemy(e) {
  if (!e.mat) return;
  scene.remove(e.g);
  e.parts.dispose?.();
  releaseAll(e.g);
  giveMat(e.mat);
  e.mat = null;
}

/** A free spot between minD and maxD from the hero. */
export function findSpawn(minD = 12, maxD = 20) {
  const edge = arena.r - 1.5;
  for (let i = 0; i < 25; i++) {
    const a = Math.random() * TAU;
    const d = rand(minD, maxD);
    let x = P.x + Math.sin(a) * d;
    let z = P.z + Math.cos(a) * d;
    const r = Math.hypot(x, z);
    if (r > edge) {
      x *= edge / r;
      z *= edge / r;
    }
    if (Math.hypot(x - P.x, z - P.z) < Math.min(8, minD - 0.5)) continue;
    if (nearWalls(x, z).some(o => Math.hypot(x - o.x, z - o.z) < o.r + 1.2)) continue;
    return [x, z];
  }
  // nothing found: from the hero towards the middle of the field
  const a = angTo(-P.x, -P.z) + rand(-0.6, 0.6);
  return [P.x + Math.sin(a) * 12, P.z + Math.cos(a) * 12];
}

export function dropPending(p) {
  scene.remove(p.fx);
  releaseAll(p.fx);
}
export function queueSpawn(type, x, z, opts = {}) {
  const def = ENEMIES[type];
  const r = def.r * (opts.elite ? 1.5 : 1) * 1.4;
  const fx = fxMesh(K.PORTAL, opts.elite ? 0xffb02d : def.boss ? 0xff4a5a : 0xa44cff, 1);
  fx.position.set(x, 0.08, z);
  fx.scale.setScalar(r * 1.35);
  scene.add(fx);
  sfx(def.boss ? 'portalBig' : 'portal', x, z);
  const t = def.boss ? PORTAL_TIME_BOSS : PORTAL_TIME;
  G.pending.push({ type, x, z, opts, t, dur: t, fx, r });
}

function arrive(p) {
  spawnEnemy(p.type, p.x, p.z, p.opts);
  if (S.sim) return;
  ringFX(p.x, p.z, p.r * 1.8, 0xb05cff, 0.35);
  puff('smoke', p.x, 0.5, p.z, 0x6a4a90, 4, 1.4, 0.9, 0.6, 1);
  if (!ENEMIES[p.type].boss) return;
  slamFX(p.x, p.z, 5, 0xff6a5a);
  S.shake = 0.7;
}

export function updatePending(dt) {
  for (let i = G.pending.length - 1; i >= 0; i--) {
    const p = G.pending[i];
    p.t -= dt;
    if (!S.sim) {
      setP(p.fx, Math.min(1, (1 - p.t / p.dur) * 3));
      if (Math.random() < dt * 22) {
        const color = p.opts.elite ? 0xffb840 : 0xb060ff;
        puff('spark', p.x + rand(-p.r, p.r) * 0.7, 0.1, p.z + rand(-p.r, p.r) * 0.7, color, 1, 0.3, 0.16, 0.7, 2.6, -0.5);
      }
    }
    if (p.t > 0) continue;
    dropPending(p);
    G.pending.splice(i, 1);
    arrive(p);
  }
}
