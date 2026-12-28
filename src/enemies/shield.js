// Skeleton knights hide behind a shield: hits from the front do nothing until it breaks.
import { burst, glowFX, ringFX } from '../fx.js';
import { angTo, adiff } from '../core/util.js';
import { sfx } from '../ui/sound.js';

const COVER = 1.15; // how far round the shield reaches, in radians to each side
const BOLTS = ['zap', 'fire', 'venom', 'ice']; // magic goes around a shield

/** nx, nz: the direction the blow travels in. True when the shield took it. */
export function shieldBlocks(e, nx, nz, opts) {
  if (!(e.shield > 0) || BOLTS.includes(opts.col)) return false;
  if (adiff(angTo(-nx, -nz), e.face) > COVER) return false;
  e.shield--;
  const x = e.x + Math.sin(e.face) * 0.7;
  const z = e.z + Math.cos(e.face) * 0.7;
  sfx('block', x, z, { vol: 0.5, rate: 1.2 });
  glowFX(x, 1.1, z, 0xcfe4ff, 2, 0.15);
  burst(x, 1.1, z, [0xffffff, 0xb8c0ca], 5, 4, 0.1, 0.3, 3);
  if (e.shield > 0) return true;
  if (e.parts.shield) e.parts.shield.visible = false;
  burst(x, 1.1, z, [0x8a5a34, 0xb8c0ca], 16, 6, 0.22, 0.7, 5);
  ringFX(x, z, 1.8, 0xcfe4ff, 0.3);
  e.stun = Math.max(e.stun, 0.8);
  return true;
}
