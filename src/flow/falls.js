// Falling is not the end yet: in every wave the hero gets up twice, first with full health, then with half of it.
import { audio } from '../audio.js';
import { S } from '../core/state.js';
import { playScene } from '../story/stage.js';
import { stoneScene, childScene } from '../story/scenes/falls.js';
import { banner } from '../ui/hud.js';
import { gameOver, resetWorld, startRun } from './run.js';

const LIE_DOWN = 1.25; // seconds before the scene
const RISES = [
  { scene: stoneScene, share: 1, text: 'Full health. The stone is spent' },
  { scene: childScene, share: 0.5, text: 'Half your health. This is the last chance' },
];

/** The hero has no health left. */
export function fall() {
  if (S.falls >= Math.min(S.retries, RISES.length) || !S.checkpoint) return gameOver();
  S.phase = 'down';
  S.phaseT = LIE_DOWN;
  audio.dip(0.2, 1.6);
  audio.jingle('lose');
}

function rise() {
  const { scene, share, text } = RISES[S.falls];
  const from = { ...S.checkpoint, falls: S.falls + 1, share, curse: 0 };
  S.checkpoint = from;
  resetWorld();
  playScene(scene, () => {
    startRun(from.weapon.type, from);
    banner(`Wave ${S.wave}`, text, 2.4);
  });
}
export function updateFall(dt) {
  S.phaseT -= dt;
  if (S.phaseT <= 0) rise();
}
