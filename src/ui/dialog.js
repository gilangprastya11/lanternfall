// The box at the bottom in which people speak. The first press shows the whole line, the next one goes on.
import { $ } from '../core/util.js';
import { sfx } from './sound.js';

const LETTERS = 46; // a second
let line = null; // { text, shown, done }

export const speaking = () => !!line && line.shown < line.text.length;

/** name: '' for the story itself. color: of the name. Resolves when the player goes on. */
export function openLine(name, color, text, onDone) {
  line = { text, shown: 0, onDone, blip: 0 };
  $('dialog').hidden = false;
  $('dialog').classList.toggle('told', !name);
  $('who').textContent = name;
  $('who').style.color = color;
  $('says').textContent = '';
  $('nextHint').classList.remove('on');
}
export function closeDialog() {
  line = null;
  $('dialog').hidden = true;
}
function showAll() {
  line.shown = line.text.length;
  $('says').textContent = line.text;
  $('nextHint').classList.add('on');
}
export function nextLine() {
  if (!line) return;
  if (speaking()) return showAll();
  const { onDone } = line;
  closeDialog();
  sfx('tap');
  onDone();
}
export function updateDialog(dt) {
  if (!speaking()) return;
  const before = Math.floor(line.shown);
  line.shown = Math.min(line.text.length, line.shown + LETTERS * dt);
  const now = Math.floor(line.shown);
  if (now === before) return;
  $('says').textContent = line.text.slice(0, now);
  line.blip -= now - before;
  if (line.blip <= 0 && /\w/.test(line.text[now - 1])) {
    line.blip = 3;
    sfx('blip');
  }
  if (!speaking()) showAll();
}
