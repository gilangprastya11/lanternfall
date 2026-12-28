// The people who cheer at the end.
import { rand } from '../core/util.js';
import { enter, clearStage } from './stage.js';

const WHO = ['pip', 'elin', 'bram', 'mira', 'smith', 'farmer', 'granny', 'weaver', 'girl'];

/** Everybody stands around a place and is happy, for as long as the result is on the screen. */
export function cheerAround(x, z) {
  clearStage();
  WHO.forEach((who, i) => {
    const a = 0.75 + (i / (WHO.length - 1)) * (Math.PI * 2 - 1.5); // the side of the camera stays free
    const d = rand(2.2, 2.9);
    enter(who, x + Math.sin(a) * d, z + Math.cos(a) * d, a + Math.PI, { pose: i % 3 === 2 ? 'clap' : 'cheer' });
  });
}
