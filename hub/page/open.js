// Opens the chosen game: its picture fills the screen while the game loads. Without this file the links still work.
const games = document.querySelectorAll('.game');

/** Starts loading the big file of a game as soon as somebody shows interest in it. */
async function loadEarly(game) {
  if (!('early' in game.dataset)) return;
  delete game.dataset.early;
  const page = await (await fetch(game.href)).text(); // knows the address of its newest file
  const file = page.match(/<script src="([^"]+)"/)?.[1];
  if (!file) return;
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = new URL(file, game.href);
  document.head.append(link);
}

for (const game of games) {
  game.addEventListener('pointerenter', () => loadEarly(game).catch(() => {}));
  game.addEventListener('focus', () => loadEarly(game).catch(() => {}));
  game.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return; // a new tab: this page stays as it is
    game.classList.add('open');
  });
}
// coming back with the Back button shows the choice again
addEventListener('pageshow', () => games.forEach(g => g.classList.remove('open')));
