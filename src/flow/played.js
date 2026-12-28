// Tells game.brainmelter.org once per browser that somebody played. All games there share the same number.
const KEY = 'brainmelter.played';
let told = false;

export async function played() {
  if (told || location.hostname !== 'game.brainmelter.org') return;
  told = true;
  try {
    if (localStorage.getItem(KEY)) return;
    const answer = await fetch('/players', { method: 'POST' });
    if (answer.ok) localStorage.setItem(KEY, '1');
  } catch (e) {
    /* offline or no storage: the game goes on */
  }
}
