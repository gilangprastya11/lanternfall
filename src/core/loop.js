// One step of the game: everything that moves, in the order it has to happen.
import { animateWorld, chimneys } from '../world.js';
import { puff, updateFx, updateParticles } from '../fx.js';
import { pick } from './util.js';
import { S, G } from './state.js';
import { foeTime } from '../hero/arts/still.js';
import { animateHero } from '../hero/hero.js';
import { updatePlayer } from '../hero/player.js';
import { updateSkills } from '../magic/index.js';
import { updatePlayerProj, updateEnemyProj } from '../combat/projectiles.js';
import { updateTeles } from '../combat/telegraph.js';
import { updateZones } from '../combat/zones.js';
import { updateRings } from '../combat/rings.js';
import { updatePending } from '../enemies/spawn.js';
import { FF, ffCompute } from '../enemies/path.js';
import { updateEnemies } from '../enemies/ai.js';
import { animateEnemies } from '../enemies/animate.js';
import { updatePickups } from '../loot/pickups.js';
import { updateChests } from '../loot/chests.js';
import { updateEdge } from '../world/edge.js';
import { updateFlow, updateTimers } from '../flow/waves.js';
import { updateFall } from '../flow/falls.js';
import { updateStory, updateVeil, animateActors } from '../story/stage.js';
import { camTarget } from '../ui/camera.js';

const PATH_EVERY = 0.2; // seconds between path updates

function chimneySmoke(dt) {
  if (Math.random() > dt * 5) return;
  const c = pick(chimneys);
  if (Math.hypot(c.x - camTarget.x, c.z - camTarget.z) > 34) return;
  puff('smoke', c.x, c.y, c.z, 0xcfc8c4, 1, 0.12, 1.3, 3.2, 1.0, 0, 0, 0.7, 0);
}

function updateEffects(dt) {
  updateFx(dt);
  updateParticles(dt);
}

// between waves and after the run: no fight, but the world stays alive
function updateResting(dt) {
  if (G.enemies.length) animateEnemies(dt, S.titleT); // let the last deaths finish
  updateEffects(dt);
  if (S.phase === 'won') {
    updateTimers(dt);
    animateActors(dt);
  }
  animateHero(dt);
  if (S.phase !== 'over' && S.phase !== 'down') updatePickups(dt, true, true);
}

function updateFight(dt) {
  const t = S.time;
  S.time += dt;
  const foeDt = foeTime(dt); // enemies and all they do
  updateTimers(dt, foeDt);
  updatePlayer(dt);
  updateSkills(dt, t);
  updatePending(foeDt);
  FF.t -= dt;
  if (FF.t <= 0) {
    FF.t = PATH_EVERY;
    ffCompute();
  }
  S.foeTurn = true;
  updateEnemies(foeDt, t);
  updateEnemyProj(foeDt);
  updateTeles(foeDt);
  updateRings(foeDt);
  S.foeTurn = false;
  updatePlayerProj(dt);
  updateZones(dt);
  updatePickups(dt, S.phase === 'cleared', S.phase !== 'fight');
  updateChests(dt);
  updateFlow(dt);
  animateEnemies(foeDt, t);
  if (S.sim) return;
  animateHero(dt);
  updateEffects(dt);
}

export function update(dt) {
  S.titleT += dt;
  if (!S.sim) {
    animateWorld(dt, S.titleT);
    chimneySmoke(dt);
    updateEdge(dt, S.titleT);
    updateVeil(dt);
  }
  if (S.phase === 'title') {
    animateHero(dt);
    updateEffects(dt);
    return;
  }
  if (S.phase === 'story') return updateStory(dt);
  if (S.paused) return;
  if (S.phase === 'down') updateFall(dt);
  if (S.phase === 'boon' || S.phase === 'over' || S.phase === 'won' || S.phase === 'down') updateResting(dt);
  else updateFight(dt);
}
