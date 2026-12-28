// Armour of the elites. While it holds they cannot be stunned, pushed around or stopped in an attack.
// When it breaks they stand dazed for a moment.
import { K, fxMesh, setP, burst, ringFX, glowFX } from '../fx.js';
import { stopAttack } from './attack.js';
import { sfx } from '../ui/sound.js';

const SHARE = 0.3; // of full health, on top of it
const DAZED = 1.6;

export function wearPlate(e) {
  e.plate = e.plateMax = Math.round(e.maxHp * SHARE);
}
/** Takes damage from the armour first. Returns what is left over: nothing, a break swallows the rest. */
export function plateTakes(e, d) {
  if (!(e.plate > 0)) return d;
  e.plate -= d;
  if (e.plate > 0) return 0;
  e.plate = 0;
  stopAttack(e, 0.5);
  e.stun = Math.max(e.stun, DAZED);
  burst(e.x, e.h * 0.5, e.z, [0xffd166, 0xc8b070, 0x8a7a50], 20, 7, 0.22, 0.7, 5);
  ringFX(e.x, e.z, 2.6, 0xffd166, 0.4);
  glowFX(e.x, e.h * 0.5, e.z, 0xffd166, 5, 0.25);
  sfx('block', e.x, e.z, { rate: 0.75 });
  sfx('kingArms', e.x, e.z, { rate: 1.5, vol: 0.5 });
  return 0;
}

/** A golden shell around the enemy that thins as the armour wears off. */
export function drawPlate(e) {
  if (!e.plateMax) return;
  if (!e.shell && e.plate > 0) {
    e.shell = fxMesh(K.WARD, 0xffc23d, 0.5);
    e.shell.position.y = e.def.h * 0.5;
    e.shell.scale.set(e.def.r * 1.7, e.def.h * 0.62, e.def.r * 1.7);
    e.g.add(e.shell);
  }
  if (!e.shell) return;
  e.shell.visible = e.plate > 0;
  setP(e.shell, 0);
  e.shell.userData.u.uO.value = 0.22 + 0.4 * Math.max(0, e.plate / e.plateMax);
}
