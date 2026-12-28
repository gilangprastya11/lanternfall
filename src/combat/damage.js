// Finding targets and dealing damage.
import { burst, puff, glowFX } from '../fx.js';
import { rand, angTo, adiff } from '../core/util.js';
import { S, P, G } from '../core/state.js';
import { ST, hasRelic, hasPerk } from '../core/stats.js';
import { killEnemy } from '../enemies/death.js';
import { setOnFire, chill, freeze } from './status.js';
import { shieldBlocks } from '../enemies/shield.js';
import { wardBlocks, isProtected } from '../enemies/bosses/wards.js';
import { flinch, steady } from '../enemies/attack.js';
import { plateTakes } from '../enemies/plate.js';
import { opening } from './openings.js';
import { drain } from '../hero/player.js';
import { hitBack } from '../hero/grit.js';
import { dmgNumber } from '../ui/labels.js';
import { hitSfx } from '../ui/sound.js';

const SLAYER = 1.35; // Slayer's Oath against bosses and elites
const RIME_CHANCE = 0.2;
const LEECH = 0.02; // share of weapon damage returned as health

export function living() {
  return G.enemies.filter(e => !e.dying);
}

// attacks that pick their own target leave out who cannot be hurt right now
const canBeHurt = e => !e.dying && !e.aloft && !isProtected(e);

export function nearest(x, z, maxR, exclude) {
  let best = null;
  let bd = maxR * maxR;
  for (const e of G.enemies) {
    if (!canBeHurt(e) || exclude?.has(e)) continue;
    const d = (e.x - x) ** 2 + (e.z - z) ** 2 - e.r * e.r;
    if (d < bd) {
      bd = d;
      best = e;
    }
  }
  return best;
}

/** The enemy within reach of (x, z) that has the most others around it. */
export function thickest(x, z, reach, spread = 3) {
  const near = living().filter(e => canBeHurt(e) && Math.hypot(e.x - x, e.z - z) < reach);
  let best = null;
  let most = -1;
  for (const e of near) {
    const n = near.filter(o => Math.hypot(o.x - e.x, o.z - e.z) < spread).length + (e.boss ? 4 : 0) + Math.random();
    if (n > most) {
      most = n;
      best = e;
    }
  }
  return best;
}

function hitEffects(e, dx, dz, crit, colors) {
  const hx = e.x - dx * e.r * 0.6;
  const hz = e.z - dz * e.r * 0.6;
  burst(hx, e.h * 0.5, hz, colors || [0xffffff, 0xffe9a8], 3, 4, 0.1, 0.35, 3);
  puff('spark', hx, e.h * 0.5, hz, colors || 0xffe0a0, crit ? 9 : 4, crit ? 9 : 6, 0.1, 0.28, 2.5, 8);
  glowFX(hx, e.h * 0.55, hz, crit ? 0xffc24a : 0xfff0d0, crit ? 2.6 : 1.5, 0.12);
}

function onWeaponHit(e, d) {
  hitBack(d);
  if (hasPerk('burn')) setOnFire(e, d * 0.35, 2.5);
  if (hasPerk('chill')) chill(e, 0.35, 1.5);
  if (hasPerk('leech')) drain(Math.min(3, d * LEECH));
  if (hasRelic('rime') && Math.random() < RIME_CHANCE) freeze(e, 0.9);
}

/**
 * opts: crit (chance), stun (seconds), col ('fire', 'zap', 'ice', 'venom'), pcol (spark colours),
 * weapon (true when it comes from the weapon in hand), quiet (no sparks: damage over time),
 * onHit (called with the enemy)
 */
const FLASH_REST = -0.22;
export function dmgEnemy(e, base, kb, dx, dz, opts = {}) {
  if (e.dying || e.aloft || e.hp <= 0) return;
  const len = Math.hypot(dx, dz) || 1;
  const nx = dx / len;
  const nz = dz / len;
  if (wardBlocks(e) || shieldBlocks(e, nx, nz, opts)) return;
  const crit = Math.random() < (opts.crit ?? 0.08 + ST.crit);
  const foe = (hasRelic('slayer') && (e.boss || e.elite) ? SLAYER : 1) * (e.guard || 1) * (opts.weapon ? opening(e, nx, nz) : 1);
  const d = Math.max(1, Math.round(base * foe * (crit ? 2 + ST.critDmg : 1) * rand(0.9, 1.1)));
  const armoured = e.plate > 0;
  e.hp -= plateTakes(e, d);
  S.dmgDealt += d;
  if (e.flash < FLASH_REST) e.flash = 0.1; // a short rest between flashes, or a crowd under fire turns solid white
  if (!armoured) {
    const push = (kb / e.mass) * (steady(e) ? 0.25 : 1);
    e.kx += nx * push;
    e.kz += nz * push;
    if (kb) e.lastHit = d;
    if (opts.stun && !e.def.still) e.stun = Math.max(e.stun, opts.stun * (e.boss ? 0.12 : 1));
    flinch(e, kb / e.mass, !!opts.stun);
  }
  dmgNumber(e.x, e.h + 0.2, e.z, d, crit, armoured ? 'plate' : opts.col, e);
  if (!opts.quiet) {
    hitSfx(e, { crit, kind: opts.col, weapon: opts.weapon, plate: armoured });
    if (!S.sim && opts.crit !== 0) hitEffects(e, nx, nz, crit, opts.pcol);
  }
  if (opts.weapon) onWeaponHit(e, d);
  opts.onHit?.(e);
  if (e.hp <= 0) killEnemy(e);
}

/** Everything in a wedge in front of (x, z). Returns how many were hit. */
export function hitCone(x, z, ang, range, arc, dmg, kb, opts) {
  let n = 0;
  for (const e of [...G.enemies]) {
    if (e.dying) continue;
    const dx = e.x - x;
    const dz = e.z - z;
    const d = Math.hypot(dx, dz);
    if (d > range + e.r) continue;
    if (d > 0.6 + e.r && adiff(angTo(dx, dz), ang) > arc / 2 + Math.atan2(e.r, d)) continue;
    dmgEnemy(e, dmg, kb, dx || Math.sin(ang), dz || Math.cos(ang), opts);
    n++;
  }
  return n;
}

export function hitCircle(x, z, r, dmg, kb, opts) {
  let n = 0;
  for (const e of [...G.enemies]) {
    if (e.dying) continue;
    const dx = e.x - x;
    const dz = e.z - z;
    if (Math.hypot(dx, dz) > r + e.r) continue;
    dmgEnemy(e, dmg, kb, dx || 0.01, dz, opts);
    n++;
  }
  return n;
}

/** Everything along a straight thrust from the hero. */
export function hitLine(ang, len, width, dmg, kb, opts) {
  const dx = Math.sin(ang);
  const dz = Math.cos(ang);
  for (const e of [...G.enemies]) {
    if (e.dying) continue;
    const rx = e.x - P.x;
    const rz = e.z - P.z;
    const along = rx * dx + rz * dz;
    const aside = Math.abs(rx * dz - rz * dx);
    if (along > -0.3 && along < len + e.r && aside < width / 2 + e.r) dmgEnemy(e, dmg, kb, dx, dz, opts);
  }
}
