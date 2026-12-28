// Pressing Play or New run: every new game starts with the story. Esc or the Skip button goes straight to the fight.
import { S } from '../core/state.js';
import { playScene } from '../story/stage.js';
import { intro } from '../story/scenes/intro.js';
import { startRun } from './run.js';

export const begin = () => playScene(intro, () => startRun(S.startWeapon));
