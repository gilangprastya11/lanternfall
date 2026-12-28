// Pressing Play: the first time the story is told, afterwards the fight starts at once.
import { S } from '../core/state.js';
import { playScene } from '../story/stage.js';
import { intro } from '../story/scenes/intro.js';
import { startRun } from './run.js';

const KEY = 'lanternfall.story';
let told = false;
export function storyTold() {
  try {
    return told || localStorage.getItem(KEY) === '1';
  } catch (e) {
    return told; // storage unavailable
  }
}
export function tellStory() {
  told = true;
  try {
    localStorage.setItem(KEY, '1');
  } catch (e) {
    /* storage unavailable */
  }
  playScene(intro, () => startRun(S.startWeapon));
}
export const begin = () => (storyTold() ? startRun(S.startWeapon) : tellStory());
