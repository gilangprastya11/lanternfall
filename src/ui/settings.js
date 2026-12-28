// Music, sound and graphics buttons.
import { setQuality, Q } from '../gfx.js';
import { audio } from '../audio.js';
import { sfx } from './sound.js';

export function soundLabels() {
  document.querySelectorAll('.muteBtn').forEach(b => {
    b.lastElementChild.textContent = audio.opt.sfx ? 'On' : 'Off';
    b.setAttribute('aria-pressed', String(audio.opt.sfx));
  });
  document.querySelectorAll('.musicBtn').forEach(b => {
    b.lastElementChild.textContent = audio.opt.music ? cap(audio.opt.musicVol) : 'Off';
  });
}
export function toggleMute() {
  const v = !(audio.opt.sfx || audio.opt.music);
  audio.set('sfx', v);
  audio.set('music', v);
  soundLabels();
} // M key: everything

/* graphics quality */
export const GFX = ['auto', 'low', 'medium', 'high', 'ultra'],
  cap = s2 => s2[0].toUpperCase() + s2.slice(1);
export function gfxLabel() {
  document.querySelectorAll('.gfxBtn').forEach(b => {
    b.lastElementChild.textContent = cap(Q.mode);
  });
}
Q.onChange.push(gfxLabel);
document.querySelectorAll('.gfxBtn').forEach(b =>
  b.addEventListener('click', () => {
    sfx('tap');
    setQuality(GFX[(GFX.indexOf(Q.mode) + 1) % GFX.length]);
  }),
);
