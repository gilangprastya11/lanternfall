// The number of people who have played any of the games, and the button that copies the link.
const players = document.getElementById('players');

async function showPlayers() {
  try {
    const { players: n } = await (await fetch('/players')).json();
    players.querySelector('strong').textContent = n.toLocaleString('en');
    players.querySelector('span').textContent = n === 1 ? 'person has played' : 'people have played';
    players.hidden = false;
  } catch {
    /* no number is better than a wrong one */
  }
}
showPlayers();
addEventListener('pageshow', e => e.persisted && showPlayers()); // back from a game

const copy = document.getElementById('copy');
copy.addEventListener('click', async () => {
  const says = copy.querySelector('span');
  try {
    await navigator.clipboard.writeText(location.origin);
    says.textContent = 'Link copied';
  } catch {
    says.textContent = location.host;
  }
  setTimeout(() => (says.textContent = ''), 2000);
});
