// Lantern Burst: the light breaks out in a great ring of fire.
import { flashLight } from '../../gfx.js';
import { audio } from '../../audio.js';
import { ringFX, glowFX, burst as sparks, puff } from '../../fx.js';
import { S, P, G, later } from '../../core/state.js';
import { artPower } from './power.js';
import { hitCircle } from '../../combat/damage.js';
import { setOnFire } from '../../combat/status.js';
import { removeProj } from '../../combat/projectiles.js';
import { sfx } from '../../ui/sound.js';

const RADIUS = 11;

export function burst() {
  P.inv = Math.max(P.inv, 1);
  S.shake = Math.max(S.shake, 0.6);
  S.hitStop = 0.08;
  flashLight(P.x, 2.5, P.z, 0xffd070, 300, 0.8);
  glowFX(P.x, 3.2, P.z, 0xffd070, 10, 0.6); // high enough that the glow is not cut off by the ground
  sparks(P.x, 1.2, P.z, [0xffd166, 0xfff0c0, 0xffa030], 50, 14, 0.22, 0.9, 6);
  puff('spark', P.x, 1, P.z, 0xffc860, 60, 16, 0.24, 0.9, 3);
  [0, 0.09, 0.18].forEach((t, i) => later(t, () => ringFX(P.x, P.z, RADIUS * (1 - i * 0.2), i ? 0xfff0c0 : 0xffc860, 0.6)));
  sfx('lightBurst');
  audio.dip(0.4, 0.4);
  const dmg = artPower();
  hitCircle(P.x, P.z, RADIUS, dmg, 16, {
    stun: 1.6,
    col: 'fire',
    pcol: [0xffd166, 0xfff0c0],
    onHit: e => setOnFire(e, dmg * 0.4, 3),
  });
  // the light also burns away everything flying at you
  for (let i = G.eproj.length - 1; i >= 0; i--) removeProj(G.eproj, i);
}
