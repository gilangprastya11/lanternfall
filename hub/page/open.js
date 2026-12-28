// Opens the chosen game: its picture fills the screen while the game loads. Without this file the links still work.
const games = document.querySelectorAll('.game');

/** Starts loading the big file of a game as soon as somebody shows interest in it. */
function loadEarly(game) {
  if (!game.dataset.load) return;
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = game.dataset.load;
  document.head.append(link);
  delete game.dataset.load;
}

for (const game of games) {
  game.addEventListener('pointerenter', () => loadEarly(game));
  game.addEventListener('focus', () => loadEarly(game));
  game.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return; // a new tab: this page stays as it is
    game.classList.add('open');
  });
}
// coming back with the Back button shows the choice again
addEventListener('pageshow', () => games.forEach(g => g.classList.remove('open')));
