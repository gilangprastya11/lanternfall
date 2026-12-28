// The blows that belong to two skills at once. When they may be offered is decided here too.
import { flashLight } from '../../gfx.js';
import { ringFX, glowFX, puff, boltFX, burst } from '../../fx.js';
import { TAU } from '../../core/util.js';
import { S, P, L } from '../../core/state.js';
import { hasDuo, magicMul } from '../../core/stats.js';
import { DUOS, DUO_KEYS, DUO_LEVEL } from '../../data/duos.js';
import { SKILLS, SKILL_KEYS } from '../../data/skills.js';
import { living, dmgEnemy, hitCircle } from '../../combat/damage.js';
import { fireSpirit } from '../../combat/shots.js';
import { sfx } from '../../ui/sound.js';

const strongPets = () => SKILL_KEYS.filter(k => SKILLS[k].kind === 'pet' && L(k) >= DUO_LEVEL);
/** The two skills behind a duo, or null when the hero does not have them yet. */
export function parentsOf(key) {
  const { needs } = DUOS[key];
  const have = needs[0] === 'pet' ? strongPets().slice(0, 2) : needs.filter(k => L(k) >= DUO_LEVEL);
  return have.length === 2 ? have : null;
}
export const openDuos = () => DUO_KEYS.filter(k => !hasDuo(k) && parentsOf(k));

/* Scalding Steam */
const STEAM_REST = 0.35; // seconds, for all orbs together
let steamAt = -9;
export function steam(e, dmg) {
  if (!hasDuo('steam') || !(e.frosted > S.time) || Math.abs(S.time - steamAt) < STEAM_REST) return;
  steamAt = S.time;
  puff('smoke', e.x, 0.8, e.z, 0xf0f4f8, 9, 3, 1.2, 0.7, 1.4);
  ringFX(e.x, e.z, 2.6, 0xffd8c8, 0.35);
  hitCircle(e.x, e.z, 2.6, dmg * 1.5, 2, { col: 'fire', crit: 0, quiet: true });
  sfx('steam', e.x, e.z);
}

/* Toxic Tempest: runs in every venom cloud */
export function tempest(zone, dt) {
  if (!hasDuo('tempest')) return;
  zone.boltT = (zone.boltT ?? 0.4) - dt;
  if (zone.boltT > 0) return;
  zone.boltT = 0.8;
  const inside = living().filter(e => Math.hypot(e.x - zone.x, e.z - zone.z) < zone.r + e.r);
  const e = inside[Math.floor(Math.random() * inside.length)];
  if (!e) return;
  boltFX(e.x, e.z, 0xc8ff7a);
  burst(e.x, 0.5, e.z, [0xc8ff7a, 0xffffff], 8, 6, 0.12, 0.35, 5);
  dmgEnemy(e, (26 + 7 * L('lightning')) * magicMul(), 2, 0, 1, { stun: 0.25, col: 'zap' });
  sfx('zap', e.x, e.z, { vol: 0.7 });
}

/* Blade Storm: with every nova */
export function bladeStorm() {
  if (!hasDuo('bladestorm')) return;
  const n = 4 + L('blades');
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU;
    fireSpirit(P.x + Math.sin(a), P.z + Math.cos(a), a, (14 + 4 * L('blades')) * magicMul(), 2);
  }
}

/* Breaking Ward */
export function breakWard() {
  if (!hasDuo('bulwark')) return;
  const r = 6;
  hitCircle(P.x, P.z, r, (40 + 14 * S.wave) * magicMul(), 14, { stun: 1.2, col: 'zap', pcol: [0x8ff0e8, 0xffffff] });
  ringFX(P.x, P.z, r * 1.1, 0x8ff0e8, 0.5);
  glowFX(P.x, 1.4, P.z, 0x8ff0e8, 9, 0.4);
  flashLight(P.x, 2, P.z, 0x8ff0e8, 140, 0.4);
  sfx('wardBreak');
}
