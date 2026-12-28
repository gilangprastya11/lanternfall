// How hard is the game? The autopilot plays whole runs in which it can really die, and tries a wave again until it gets through.
// node qa/balance.js [level 0-3] [runs per weapon]     about a minute; prints averages per wave
const { serve } = require('./server');
const { launch, openGame } = require('./browser');

const LEVEL = +process.argv[2] || 0;
const RUNS = +process.argv[3] || 3;
const WEAPONS = (process.env.WEAPONS || 'sword,bow,daggers,staff').split(',');
const PLAYERS = { careful: 0.15, sloppy: 0.45 }; // the share of warnings each of them does not see
const AT_ONCE = 6;
const GIVES_UP = 8; // deaths in one wave

/** Runs inside the page: one whole run. */
function playRun({ weapon, misses, level, givesUp }) {
  const g = __game;
  const { S, P } = g;
  const STEP = 1 / 60;
  const rows = [];
  const phases = new WeakMap();
  window.requestAnimationFrame = () => 0;
  g.BANK.level = level;
  // who gets this far has been to the Collector
  for (const k in g.UPGRADES) g.BANK.bought[k] = Math.min(level, g.UPGRADES[k].cost.length);
  g.start(weapon);
  let row;
  let saved;
  while (S.phase !== 'won') {
    if (S.phase === 'over') {
      if (++row.deaths >= givesUp) return { rows, stuck: S.wave };
      g.start(weapon, { ...saved, share: 1, falls: 0 });
    }
    if (row?.wave !== S.wave)
      rows.push((row = { wave: S.wave, secs: 0, lost: 0, won: 0, hits: 0, deaths: 0, blows: 0, stopped: 0, boss: 0 }));
    if (S.checkpoint) saved = S.checkpoint;
    const before = P.hp;
    g.sim(STEP, { god: false });
    for (const t of g.teles) if (t.missed === undefined) t.missed = Math.random() < misses;
    const change = (P.hp - before) / P.maxHp;
    if (S.phase === 'boon' || S.phase === 'won') continue;
    if (change < 0) {
      row.lost -= change;
      row.hits++;
    } else row.won += change;
    if (S.phase !== 'fight') continue;
    row.secs += STEP;
    if (S.boss) row.boss += STEP;
    for (const e of g.enemies) {
      const phase = e.dying ? 'dead' : e.atk?.phase;
      if (phases.get(e) === 'wind') {
        if (phase === 'hit') row.blows++;
        else if (!phase) row.stopped++;
      }
      phases.set(e, phase);
    }
  }
  return { rows };
}

function report(name, runs) {
  const waves = Math.max(...runs.map(r => r.rows.length));
  const line = (label, key, digits) => {
    const per = Array.from({ length: waves }, (_, i) => {
      const there = runs.map(r => r.rows[i]).filter(Boolean);
      return there.reduce((sum, r) => sum + r[key], 0) / there.length;
    });
    console.log(label.padEnd(13) + per.map(v => v.toFixed(digits).padStart(5)).join(''));
  };
  const all = runs.flatMap(r => r.rows);
  const total = key => all.reduce((sum, r) => sum + r[key], 0);
  const twice = runs.filter(r => !r.stuck && r.rows.every(w => w.deaths < 3)).length;
  console.log(
    `\n${name}: ${runs.length} runs, ${(total('deaths') / runs.length).toFixed(1)} deaths each, saved the village with two retries a wave: ${twice}`,
  );
  console.log(
    `won back ${Math.round((100 * total('won')) / total('lost'))}% of lost health, stopped ${Math.round((100 * total('stopped')) / (total('stopped') + total('blows')))}% of attacks, ${Math.round(total('secs') / runs.length / 60)} minutes of fighting`,
  );
  line('wave', 'wave', 0);
  line('deaths', 'deaths', 1);
  line('health lost', 'lost', 1);
  line('hits', 'hits', 0);
  line('attacks', 'blows', 0);
  line('seconds', 'secs', 0);
  line('boss seconds', 'boss', 0);
}

(async () => {
  const server = await serve();
  const browser = await launch();
  const jobs = [];
  for (let i = 0; i < RUNS; i++)
    for (const [player, misses] of Object.entries(PLAYERS)) for (const weapon of WEAPONS) jobs.push({ player, weapon, misses });
  const done = [];
  const worker = async () => {
    for (let job; (job = jobs.shift());) {
      const { page, errors } = await openGame(browser, server.url, { width: 640, height: 360 });
      const run = await page.evaluate(playRun, { ...job, level: LEVEL, givesUp: GIVES_UP });
      done.push({ ...job, ...run });
      if (errors.length) console.log(job.weapon, errors[0]);
      await page.close();
    }
  };
  await Promise.all(Array.from({ length: AT_ONCE }, worker));
  for (const player in PLAYERS)
    report(
      player,
      done.filter(r => r.player === player),
    );
  const byWeapon = WEAPONS.map(w => {
    const runs = done.filter(r => r.weapon === w);
    return `${w} ${(runs.flatMap(r => r.rows).reduce((sum, r) => sum + r.deaths, 0) / runs.length).toFixed(1)}`;
  });
  console.log(`\ndeaths by weapon: ${byWeapon.join(', ')}`);
  await browser.close();
  server.close();
})();
