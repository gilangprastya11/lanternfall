// Guardian Ward: the bubble shown while a block is ready. The blocking itself is in hero/player.js.
import { scene } from '../gfx.js';
import { K, fxMesh } from '../fx.js';
import { S, P, L } from '../core/state.js';

const bubble = fxMesh(K.WARD, 0x5fdce8, 0.6);
bubble.visible = false;
scene.add(bubble);
// the same bubble in gold while Stone Skin holds
const stone = fxMesh(K.WARD, 0xe8c070, 0.7);
stone.visible = false;
scene.add(stone);

function show(m, on, size, dt, t) {
  m.visible = on && !S.sim;
  if (!m.visible) return;
  m.position.set(P.x, 1.15, P.z);
  m.rotation.y += dt * 0.4;
  m.scale.setScalar(size + Math.sin(t * 4) * 0.03);
}
export function ward(dt, t) {
  show(bubble, L('shield') > 0 && P.shieldReady, 1.45, dt, t);
  show(stone, P.barrier > 0, 1.3, -dt, t);
}
