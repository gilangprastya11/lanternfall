// The beginning: a traveller comes to a village, buys a stone, and somebody screams.
// The camera keeps its distance: people are seen whole, with the village around them.
import { setMood, flashLight } from '../../gfx.js';
import { audio } from '../../audio.js';
import { burst, puff, ringFX, slamFX } from '../../fx.js';
import { spawnEnemy } from '../../enemies/spawn.js';
import { animateEnemies } from '../../enemies/animate.js';
import { enterRealm } from '../../world/realms.js';
import { villagePortal, VILLAGE_PORTAL } from '../../world/portal.js';
import { growArena } from '../../world/edge.js';
import { sfx } from '../../ui/sound.js';
import { S, G } from '../../core/state.js';
import {
  enter,
  heroActor,
  armed,
  walk,
  say,
  wait,
  until,
  all,
  turnTo,
  fade,
  card,
  during,
  eachFrame,
  place,
  removeProp,
} from '../stage.js';
import { cut, glide, goAlong, of, lens } from '../camera.js';
import { anvil, backpack, basket, broom, hammer, mendingStone, purse } from '../props.js';
import { flock, hens } from '../life.js';

const PLACE = VILLAGE_PORTAL;
const [FX, FZ] = [Math.sin(PLACE.face), Math.cos(PLACE.face)];
/** In front of the portal: how far away, how far to the side, how high. */
const before = (far, side = 0, y = 0) => [PLACE.x + FX * far + FZ * side, y, PLACE.z + FZ * far - FX * side];

const inHand = (a, thing, x = 0, y = 0, z = 0) => {
  a.parts.handR.add(place(thing));
  thing.position.set(x, y, z);
  return thing;
};

/* everybody is busy with something */
function villagers() {
  const people = {
    bram: enter('bram', -1.1, 5.0, 1.1),
    mira: enter('mira', 10.5, 3.05, 0),
    smith: enter('smith', -4.6, 1.9, 1.9, { pose: 'hammer' }),
    odda: enter('granny', 5.1, 2.6, -0.6, { pose: 'sweep' }),
    sela: enter('weaver', -7.4, 1.6, -2.3, { pose: 'carry' }),
    tam: enter('farmer', 6.3, 12.7, -1.4, { pose: 'carry' }),
    pip: enter('pip', 1.4, 9.6, 0),
    wren: enter('girl', 0.4, 10.6, 0),
  };
  const { smith, odda, sela, tam } = people;
  inHand(smith, hammer(), 0, -0.02, 0.05);
  const block = place(anvil());
  block.position.set(-3.75, 0.05, 1.65);
  block.rotation.y = 0.5;
  inHand(odda, broom(), 0, 0.1, 0.1).rotation.x = 0.55;
  for (const [who, food] of [
    [sela, [0xd8a860, 0xb87a3a]],
    [tam, undefined],
  ]) {
    const b = basket(food);
    who.parts.body.add(place(b));
    b.position.set(0, 1.12, 0.52);
    who.load = b;
  }
  let struck = 0;
  eachFrame((dt, t) => {
    // sparks from the anvil, whenever the hammer comes down
    const beat = Math.floor((t * 4.4 + smith.seed) / (Math.PI * 2) - 0.5);
    if (smith.pose !== 'hammer' || beat === struck) return;
    struck = beat;
    puff('spark', -3.75, 0.95, 1.65, 0xffa040, 6, 2.6, 0.12, 0.35, 1.8, 6);
  });
  return people;
}

/** What lies in somebody's arms falls down. */
function letGo(who) {
  if (!who.load) return;
  removeProp(who.load);
  burst(
    who.x + Math.sin(who.face) * 0.5,
    1,
    who.z + Math.cos(who.face) * 0.5,
    [0xd8433a, 0xf2a53a, 0x8fbf3a],
    9,
    2.4,
    0.16,
    1.1,
    2,
  );
  who.load = null;
}
const hop = async (e, x, z, secs) => {
  const [x0, z0] = [e.x, e.z];
  e.face = Math.atan2(x - x0, z - z0);
  await during(secs, q => {
    e.x = x0 + (x - x0) * q;
    e.z = z0 + (z - z0) * q;
    e.ph += 0.14;
  });
};

export async function intro() {
  enterRealm('village');
  setMood('afternoon', true);
  growArena(true);
  villagePortal().open(0, true);
  audio.song('title');
  await fade(1, 0);

  const you = heroActor(5.3, 19.4, 3.4);
  armed(false);
  const pack = place(backpack());
  you.parts.body.add(pack);
  pack.position.set(0, 1.28, -0.47);
  const folk = villagers();
  const { bram, mira, smith, odda, sela, tam, pip, wren } = folk;
  const birds = hens(8.6, 11.4, 4);

  // the children run around the fountain for as long as everything is well
  let playing = true;
  (async () => {
    while (playing) {
      await all(
        walk(pip, 3.1, [3.4, 5.2], [4.3, 0.6], [2.4, -3.6], [-2.6, -3.6], [-3.4, 3.8], [1.4, 8.6]),
        walk(wren, 3, [2.6, 6.4], [4.4, 1.8], [3.2, -2.8], [-1.6, -4], [-3.2, 2.6], [0.4, 8.8]),
      );
    }
  })().catch(() => {});

  /* from high above down to the road */
  cut({ from: [-7, 19, 42], at: [1, 1, 0], fov: 32 });
  flock([-26, 9, 14], [30, 15, -26], 11);
  walk(you, 2.3, [4.2, 15.2], [3.5, 12.6]);
  fade(0, 1.8);
  glide({ from: [-2.6, 5.2, 24.5], at: [2.6, 1.3, 9], fov: 32 }, 7.5);
  await card('Lanternfall', 3);
  await say(null, 'Nine days on the road. Then, in the last light of the afternoon, a village.');

  /* the first people */
  await until(() => !you.speed);
  turnTo(you, tam);
  turnTo(tam, you);
  cut({ from: [0.6, 2.5, 21], at: [4.7, 1.1, 12.6], fov: 32 });
  glide({ from: [1.6, 2.1, 19.8], at: [4.8, 1.05, 12.6], fov: 32 }, 6);
  await say(tam, 'Evening, stranger! You came over the pass? With those boots?');
  await say(you, 'With what is left of them.');
  await say(tam, 'Ha! Go and see the elder, by the fountain. He likes a new face.');

  /* the elder */
  walk(you, 2.5, [2.6, 9], [1.25, 6.1]);
  cut({ from: [-6.6, 2.7, 12.6], at: [1.4, 1.1, 5.6], fov: 32 });
  glide({ from: [-5.2, 2.2, 12.2], at: [0.4, 1.05, 5.5], fov: 30 }, 4.2);
  await wait(1.2);
  turnTo(bram, you);
  await until(() => !you.speed);
  turnTo(you, bram);
  await say(
    bram,
    'A traveller! We do not get many of those. Welcome to Lanternfall.',
    'Every lamp here has burned since the first house was built. As long as they burn, nothing bad finds us.',
  );
  cut({ from: [2.4, 1.9, 13.2], at: [0.1, 1.05, 5.5], fov: 30 });
  await say(you, 'I only need a bed for tonight, and something for the road.');
  turnTo(bram, mira);
  bram.pose = 'point';
  await say(bram, 'Then talk to Mira, at the red tent. She sells everything, and half of it even works.');
  bram.pose = 'cane';

  /* the stall */
  walk(you, 2.8, [4, 7], [7.2, 6.8], [8.6, 5.5]);
  cut({ from: [14.4, 3.4, 14.4], at: [8.6, 1.4, 4.6], fov: 33 });
  glide({ from: [11.6, 1.2, 12.6], at: [9.7, 1.4, 4.4], fov: 31 }, 4.4);
  await until(() => !you.speed);
  turnTo(you, mira);
  await say(mira, 'Apples, rope, dreams! What will it be?');
  await say(you, 'A red potion. And that green stone. What does it do?');
  const stone = inHand(mira, mendingStone(), 0, -0.08, 0.14);
  mira.pose = 'give';
  glide({ from: [11.5, 1.05, 11.5], at: [9.8, 1.45, 4.2], fov: 30 }, 2.6);
  await say(
    mira,
    'A mending stone. Hold it when you are more dead than alive, and it gives you everything back.',
    'It needs a while to wake up again afterwards. Ten coins, and I never saw you haggle.',
  );
  const coins = inHand(you, purse());
  you.pose = 'give';
  await wait(0.55);
  sfx('coins');
  await wait(0.35);
  mira.parts.handR.add(coins);
  you.parts.handR.add(stone);
  await wait(0.7);
  mira.pose = 'hips';
  you.pose = 'stand';
  removeProp(coins);
  await wait(0.3);
  removeProp(stone);
  await say(mira, 'Pleasure doing business. Mind the fountain, the children…');

  /* the scream */
  playing = false;
  audio.dip(0.05, 6);
  setMood('dread');
  cut({ from: [1.2, 6.2, 19.5], at: [1.6, 0.6, -1], fov: 36 });
  await wait(0.35);
  sfx('scream');
  lens.shake = 0.45;
  flock([-9, 3, -12], [18, 17, 10], 3.4, { n: 14, wild: true });
  birds.scare();
  const elin = enter('elin', -4.9, -10, 0.5, { pose: 'lanternUp' });
  for (const a of [you, mira, bram, smith, odda, sela, tam, pip, wren]) turnTo(a, elin);
  for (const a of [smith, odda]) a.pose = 'stand';
  mira.pose = 'fear';
  walk(pip, 3.6, [-3.9, 5.7]);
  walk(wren, 3.4, [-3.7, 4.8]);
  await wait(0.5);
  letGo(sela);
  letGo(tam);
  sela.pose = 'fear';
  tam.pose = 'stand';
  glide({ from: [1.6, 3, 15.6], at: [0.3, 1, 3.4], fov: 33 }, 3.6);
  const run = walk(elin, 5.4, [-3.4, -5.2], [-3.9, 0.4], [-2.4, 4], [-0.2, 5.3]);
  walk(bram, 2.2, [-2.7, 5.9]);
  walk(you, 4.4, [7.4, 6.8], [4.2, 7.2], [1.9, 6.1]);
  await run;
  await until(() => !you.speed);
  turnTo(elin, you);
  turnTo(you, elin);
  turnTo(bram, elin);
  cut({ from: [2.4, 2.1, 14.6], at: [0.2, 1.35, 5.4], fov: 31 });
  glide({ from: [1.7, 1.9, 13.4], at: [0.1, 1.35, 5.4], fov: 31 }, 7);
  await say(
    elin,
    'Help! Somebody, please! The air by the north road… it tore open!',
    'It is a door. A door to somewhere that is on fire. And things are climbing out of it!',
  );
  await say(you, 'How many?');
  await say(elin, 'I stopped counting.');

  /* the portal */
  audio.song('ogre', { fade: 0.6 });
  cut({ from: before(14.5, -4.6, 1.5), at: before(0, 0.4, 2.5), fov: 34 });
  await wait(0.5);
  villagePortal().open(1);
  sfx('portalBig');
  slamFX(PLACE.x, PLACE.z, 6, 0xb060ff);
  flashLight(PLACE.x, 3, PLACE.z, 0xb070ff, 500, 1.2);
  lens.shake = 0.9;
  burst(PLACE.x, 2, PLACE.z, [0xc080ff, 0xff7a4a, 0xffffff], 60, 11, 0.2, 1, 6);
  for (const [i, r] of [4, 8, 13].entries())
    wait(i * 0.18).then(
      () => ringFX(PLACE.x, PLACE.z, r, 0xb060ff, 0.8),
      () => {},
    );
  glide({ from: before(11, -3.4, 1.2), at: before(1, 0.3, 2), fov: 34 }, 5);
  await wait(1.2);
  S.wave = 1;
  eachFrame(dt => {
    for (const e of G.enemies) e.spawnT = Math.max(0, e.spawnT - dt);
    animateEnemies(dt, S.titleT);
  });
  const jumps = [-1.4, 0.2, 1.7, -0.5, 1].map(async (side, i) => {
    await wait(i * 0.34);
    const [x, , z] = before(0.3, side * 0.4);
    const e = spawnEnemy('slime', x, z);
    ringFX(x, z, 1.6, 0xb060ff, 0.4);
    sfx('portal');
    const [gx, , gz] = before(2.8 + (i % 3) * 1.1, side * 1.7);
    await hop(e, gx, gz, 1.5);
  });
  jumps.forEach(j => j.catch(() => {}));
  await all(...jumps);

  /* everybody runs, and one does not */
  for (const a of [smith, sela, tam, mira]) a.pose = 'stand';
  walk(smith, 5.5, [-8, 5], [-15, 9]);
  walk(sela, 5.2, [-9, 11], [-16, 13]);
  walk(odda, 4, [8, 0.6], [15, -3]);
  walk(tam, 5.6, [9, 12], [15, 9]);
  walk(mira, 5, [12.6, 4], [17, 5]);
  walk(pip, 5, [3.4, 9], [6, 19]);
  walk(wren, 5, [2.6, 9.6], [5, 20]);
  cut({ from: [4.5, 9.5, 21], at: [-0.8, 0.4, 0.6], fov: 34 });
  glide({ from: [3.2, 7.4, 18.5], at: [-0.6, 0.6, 1.6], fov: 34 }, 3);
  sfx('scream', 0, 0, { rate: 1.2, vol: 0.6 });
  await wait(2);
  walk(bram, 3.4, [-7.5, 6.6], [-14, 9]);
  turnTo(you, elin);
  cut({ from: [-1.4, 1.8, 13.6], at: [0.5, 1.25, 5.4], fov: 31 });
  await say(you, 'Get everyone inside, and bolt the doors.');
  await say(elin, 'Alone? Against all of them?');

  // the pack comes off, the weapon comes out
  you.pose = 'shrug';
  await wait(0.4);
  putDown(pack, you);
  sfx('stepGrass');
  turnTo(you, PLACE);
  cut(of(you, { d: 7.2, a: -0.75, y: 1.1, ly: 1.45, fov: 32, face: Math.atan2(PLACE.x - you.x, PLACE.z - you.z) }));
  await wait(0.35);
  armed(true);
  you.quick = 16;
  you.pose = 'raise';
  sfx('equip');
  flashLight(you.x, 2.6, you.z, 0xffe0a0, 60, 0.4);
  await wait(0.8);
  you.quick = 0;
  you.pose = 'stand';
  await say(you, 'I will leave the light on.');

  /* up to where the game is seen from */
  cut({ from: [3.6, 2.5, 13.8], at: [0.6, 1.2, 4], fov: 34 });
  walk(you, 6.6, [-3.1, 3.4], [-3.9, -1.5], [-4.4, -7.6]);
  await wait(0.7);
  goAlong(() => ({ from: [you.x, 17.5, you.z + 13.5], at: [you.x, 0.8, you.z], fov: 36 }), 1.6);
  await wait(1.5);
  await fade(1, 0.6);
}

/** Puts the pack down on the ground, next to whoever wore it. */
function putDown(pack, a) {
  removeProp(pack);
  const down = place(backpack());
  down.position.set(a.x + 1.05, 0.36, a.z - 0.75);
  down.rotation.set(-0.16, a.face + 0.6, 0);
  puff('smoke', down.position.x, 0.1, down.position.z, 0xc8b48a, 5, 0.8, 0.4, 0.5, 0.4);
}
