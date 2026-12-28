// Bodies that hurt when touched: spikes, fire, venom. Every other enemy is safe to walk into.
import { puff } from '../fx.js';
import { rand } from '../core/util.js';
import { P } from '../core/state.js';
import { BODIES } from '../data/attacks.js';
import { hurtPlayer } from '../hero/player.js';
import { poison } from '../hero/poison.js';

const REACH = 0.5;

export function touchHero(e) {
  const body = BODIES[e.def.body];
  if (!body || e.spawnT > 0 || e.lift > 0.5) return;
  if (Math.hypot(P.x - e.x, P.z - e.z) > e.r + REACH) return;
  if (P.inv > 0 || P.dashT > 0) return;
  hurtPlayer(Math.round(e.dmg * body.mul), e.x, e.z, e);
  if (body.poison) poison(e.dmg * body.poison);
}

// what shows that a body is dangerous. Spikes show by themselves.
const LOOKS = {
  fire: [16, () => ['fire', 0xff7a22, 1, 0.3, 0.42, 0.45, 1.5, -1]],
  venom: [9, () => ['spark', 0xb8ff5a, 1, 0.2, 0.17, 0.7, -0.4, 2]],
};
export function bodyParticles(e, dt) {
  const look = LOOKS[e.def.body];
  if (!look || Math.random() > dt * look[0]) return;
  const [kind, ...rest] = look[1]();
  puff(kind, e.x + rand(-1, 1) * e.r, (e.lift || 0) + rand(0.3, 0.8) * e.h, e.z + rand(-1, 1) * e.r, ...rest);
}
