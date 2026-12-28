// Who may attack now. A crowd takes turns, so there is always a way through.
import { S, G } from '../core/state.js';
import { TURNS } from '../data/attacks.js';

let last = 0; // when the last attack began
const busy = (e, shot) => e.atk && e.atk.phase !== 'rest' && !e.dying && !!e.atk.move.shot === shot;

export function mayAttack(shot) {
  if (last > S.time) last = 0; // a new run
  if (S.time - last < TURNS.gap(S.wave)) return false;
  const most = Math.ceil(TURNS[shot ? 'shots' : 'close'](S.wave) * (S.boss ? TURNS.withBoss : 1));
  return G.enemies.filter(e => busy(e, shot)).length < most;
}
export const tookTurn = () => (last = S.time);
