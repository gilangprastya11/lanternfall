// Which sound and song belongs to what.
import { audio } from '../audio.js';
import { S, P } from '../core/state.js';
import { WAVES } from '../data/waves.js';
import { VOICES, WEAPON_EDGE, MAGIC_EDGE } from '../data/voices.js';
import { inFight } from '../hero/player.js';
import { inAbyss } from '../world/realms.js';
import { living } from '../combat/damage.js';
import { camTarget } from './camera.js';

export const sfx = (name, x, z, o) => audio.play(name, x === undefined ? o : { x, z, ...o });

/* enemies: each kind has its own voice, and big ones are deeper */
const BIG = 0.9; // metres
const depth = e => (VOICES[e.type].deep || 1) * (e.elite ? 0.85 : 1);
/** what: 'tell', 'strike' or 'die'. */
export function foeSfx(e, what, o = {}) {
  const name = VOICES[e.type][what];
  if (name) sfx(name, e.x, e.z, { ...o, rate: depth(e) * (o.rate || 1) });
}
/** A blow that lands: what is hit, what it is hit with, and a crack when it counts double. */
export function hitSfx(e, { crit, kind, weapon, plate }) {
  const [x, z] = [e.x, e.z];
  const edge = weapon ? WEAPON_EDGE[P.weapon.type] : MAGIC_EDGE[kind];
  sfx(plate ? 'hitPlate' : VOICES[e.type].hit, x, z, { rate: e.r > BIG ? 0.8 : 1, vol: weapon ? 1 : 0.6 });
  if (edge) sfx(edge, x, z);
  if (crit) sfx('crit', x, z, { vol: weapon ? 1 : 0.7 });
}

/* light that is gathered quickly climbs a scale, and starts again after a rest */
const CLIMB = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4, 5 / 2, 3];
const REST = 0.9; // seconds
let step = 0;
let gatheredAt = -9;
export function cellSfx() {
  step = Math.abs(S.titleT - gatheredAt) < REST ? Math.min(step + 1, CLIMB.length - 1) : 0;
  gatheredAt = S.titleT;
  sfx('cell', undefined, 0, { rate: CLIMB[step] });
}

// each boss has its own song; the ordinary waves change song as the night goes on
const SONGS = [
  [1, 'day'],
  [6, 'dusk'],
  [8, 'night'],
  [11, 'mist'],
  [13, 'storm'],
  [16, 'ember'],
  [21, 'abyss'],
];
/** A duel starts with the ordinary song: the boss brings his own when he comes. */
export const waveSong = w => (!WAVES[w - 1]?.duel && WAVES[w - 1]?.boss) || SONGS.findLast(([from]) => w >= from)[1];
const onStone = (x, z) => Math.hypot(x, z) < 6.9; // the plaza
export const stepSfx = (x, z) => sfx(inAbyss() ? 'stepAsh' : onStone(x, z) ? 'stepStone' : 'stepGrass');

// the band follows the fight: calm between waves, everyone in when the square is full
let beatT = 0,
  moodNow = '';
export function updateSound(dt) {
  const fight = inFight() && !S.paused,
    low = fight && P.hp > 0 && P.hp / P.maxHp < 0.3;
  audio.ear(camTarget.x, camTarget.z);
  audio.muffle('menu', S.paused || S.phase === 'boon');
  audio.muffle('still', S.stillT > 0 && inFight() && !S.paused);
  audio.muffle('danger', low);
  audio.intensity(
    !fight || S.phase === 'cleared'
      ? 0
      : S.boss
        ? 1
        : S.phase === 'intro'
          ? 0.2
          : 0.2 + Math.min(1, living().length / (6 + S.wave * 1.4)) * 0.8,
  );
  const mood =
    S.phase === 'title' ? 'lantern' : S.phase === 'won' ? 'dawn' : WAVES[Math.max(1, Math.min(S.wave, WAVES.length)) - 1].mood;
  if (mood !== moodNow) {
    moodNow = mood;
    audio.mood(mood);
  }
  if (low) {
    beatT -= dt;
    if (beatT <= 0) {
      beatT = 0.55 + (1.6 * P.hp) / P.maxHp;
      sfx('heartbeat');
    }
  } else beatT = 0;
}
