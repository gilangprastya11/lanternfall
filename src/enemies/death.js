// What happens when an enemy dies.
import { flashLight } from '../gfx.js';
import { audio } from '../audio.js';
import { burst, puff, ringFX, glowFX, slamFX, boomFX } from '../fx.js';
import { TAU, rand } from '../core/util.js';
import { S, P, L, later } from '../core/state.js';
import { hasRelic, magicMul } from '../core/stats.js';
import { drain, hurtPlayer } from '../hero/player.js';
import { chargeUp } from '../hero/lantern.js';
import { countForRush } from '../hero/rush.js';
import { countForCurse } from '../hero/curse.js';
import { explode } from '../combat/projectiles.js';
import { telegraph } from '../combat/telegraph.js';
import { spawnEnemy } from './spawn.js';
import { dropWards } from './bosses/wards.js';
import { rollDrops } from '../loot/drops.js';
import { banner } from '../ui/hud.js';
import { sfx, foeSfx } from '../ui/sound.js';

const EMBER_CHANCE = 0.25;

// a slime mother falls apart into small slimes
function split(e) {
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + rand(0, 1);
    const child = spawnEnemy('slime', e.x + Math.sin(a), e.z + Math.cos(a), { size: 0.85, hp: 0.7 });
    child.kx = Math.sin(a) * 9;
    child.kz = Math.cos(a) * 9;
  }
}
// a volatile elite leaves a bomb behind
function blowUp(e) {
  const { x, z, dmg } = e;
  telegraph(x, z, 3.2, 0.9, () => {
    boomFX(x, z, 3.2);
    sfx('boom', x, z);
    if (Math.hypot(P.x - x, P.z - z) < 3.4) hurtPlayer(dmg, x, z);
  });
}

function bossFalls(e) {
  S.hitStop = 0.25;
  S.shake = 0.9;
  S.boss = null;
  sfx('bigBoom', e.x, e.z);
  audio.dip(0.15, 1.6);
  slamFX(e.x, e.z, 8, 0xffd166);
  glowFX(e.x, 2, e.z, 0xffd166, 16, 0.9);
  flashLight(e.x, 3, e.z, 0xffc060, 260, 1);
  banner(e.def.name.replace('The ', '') + ' falls!', '', 2);
}

export function killEnemy(e) {
  e.dying = e.dieT = e.def.dieT || (e.boss ? 1.3 : 0.55);
  if (!e.def.still) S.kills++;
  burst(e.x, e.h * 0.5, e.z, e.def.bits, e.boss ? 60 : e.elite ? 22 : 9, e.boss ? 10 : 6, e.boss ? 0.4 : 0.18, 0.7, 5);
  puff('smoke', e.x, e.h * 0.3, e.z, 0x8a7a86, e.boss ? 14 : 3, e.r * 2, e.r * 2.2, 0.7, 1, -0.5, e.r * 0.6);
  foeSfx(e, 'die');
  chargeUp(e.boss ? 1 : e.elite ? 0.12 : 0.02);
  countForRush();
  countForCurse();
  if (L('vamp')) drain(L('vamp'));
  if (e.elite) {
    S.hitStop = 0.06;
    ringFX(e.x, e.z, 2.5, 0xffc23d, 0.4);
    if (e.trait === 'volatile') blowUp(e);
  }
  if (e.type === 'mother') later(0.12, () => split(e));
  if (hasRelic('ember') && !e.boss && Math.random() < EMBER_CHANCE)
    later(0.15, () => explode(e.x, e.z, 2.6, (18 + 4 * S.wave) * magicMul(), 4, { col: 'fire' }));
  if (e.boss) {
    dropWards(e);
    bossFalls(e);
  }
  if (!e.def.still) rollDrops(e);
}
