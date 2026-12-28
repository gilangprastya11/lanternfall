// The two times the hero gets up again. The first time a stone does it, the second time a child at a window.
import { setMood, flashLight } from '../../gfx.js';
import { audio } from '../../audio.js';
import { burst, puff, ringFX, glowFX } from '../../fx.js';
import { sfx } from '../../ui/sound.js';
import { S, P } from '../../core/state.js';
import { WAVES } from '../../data/waves.js';
import { inAbyss } from '../../world/realms.js';
import { enter, heroActor, armed, say, wait, fade, during, place, eachFrame, clearStage } from '../stage.js';
import { cut, glide, of, lens } from '../camera.js';
import { mendingStone, windowWall, sparksAround } from '../props.js';

const GREEN = 0x5affb0;
const seen = { stone: 0, child: 0 };
const quietPlace = () => (inAbyss() ? [0, 3] : [0, 7.4]);

/** 100%: the mending stone. */
export async function stoneScene() {
  const first = !seen.stone++;
  await fade(1, 0);
  setMood(WAVES[S.wave - 1].mood, true);
  const you = heroActor(...quietPlace(), 0.4, { pose: 'lie' });
  cut({ from: [you.x + 2.5, 0.7, you.z + 2.6], at: [you.x, 0.45, you.z - 0.4] });
  fade(0, 1.2);
  await wait(1.1);
  you.quick = 4;
  you.pose = 'kneel';
  await wait(0.9);
  armed(false);
  const stone = place(mendingStone());
  you.parts.handR.add(stone);
  stone.position.set(-0.13, -0.12, 0.12);
  you.pose = 'stone';
  glide(of(you, { d: 5, a: 0.55, y: 1.3, ly: 1.05 }), 1.8);
  sfx('heal', undefined, 0, { rate: 0.7 });
  await say(you, first ? 'Mira’s stone… it is warm. She did not lie.' : 'Once more. Come on, wake up.');
  if (first) await say(you, 'Give it back. All of it.');
  sfx('shieldUp');
  const hum = during(1.3, q => {
    stone.userData.shine(1.1 + q * 4.5, 0.7 + q * 0.3);
    sparksAround(you, GREEN, Math.random() < 0.7 ? 1 : 0);
  });
  await hum;
  flashLight(you.x, 1.4, you.z, GREEN, 240, 1.2);
  glowFX(you.x, 1.2, you.z, GREEN, 9, 0.9);
  ringFX(you.x, you.z, 5, GREEN, 0.8);
  burst(you.x, 1.2, you.z, [GREEN, 0xffffff], 40, 6, 0.14, 1, 5);
  sfx('rise');
  stone.visible = false;
  lens.shake = 0.5;
  armed(true);
  you.quick = 10;
  you.pose = 'raise';
  glide({ from: [you.x + 3.2, 0.6, you.z + 4.8], at: [you.x, 1.75, you.z] }, 0.8);
  audio.jingle('levelup');
  await wait(1.3);
  await fade(1, 0.45);
}

const FAR = [0, 150]; // the window stands where nobody ever goes

/** 50%: somebody is watching. */
export async function childScene() {
  const first = !seen.child++;
  const [x, z] = quietPlace();
  await fade(1, 0);
  setMood(WAVES[S.wave - 1].mood, true);
  const you = heroActor(x, z, 2.7, { pose: 'faceDown' });
  cut({ from: [x + 3.9, 1.3, z - 5.2], at: [x + 0.4, 0.4, z - 0.6] });
  fade(0, 0.9);
  await wait(0.8);
  await say(you, first ? 'I cannot… There are too many of them.' : 'Not again…');
  await fade(1, 0.5);

  /* the window */
  const wall = place(windowWall(), () => {
    // the fight outside flickers on the wall
    if (Math.random() < 0.12) flashLight(FAR[0] + 1.5, 2.4, FAR[1] + 3.4, 0xff7a3a, 18, 0.3);
    if (Math.random() < 0.2)
      puff('spark', FAR[0] + (Math.random() - 0.5) * 5, 0.2, FAR[1] + 1 + Math.random(), 0xff9a4a, 1, 0.3, 0.08, 1.6, 1.4, -0.4);
  });
  wall.position.set(FAR[0], 0, FAR[1]);
  Object.assign(P, { x: FAR[0], z: FAR[1] + 1.5 }); // light and shadow follow the hero
  you.parts.root.visible = false;
  const pip = enter('pip', FAR[0] - 0.02, FAR[1] - 0.62, 0, { pose: 'fear', size: 0.66 });
  eachFrame(() => (pip.parts.root.position.y = 0.58));
  cut({ from: [FAR[0] + 1.3, 1.5, FAR[1] + 5.6], at: [FAR[0], 1.6, FAR[1]] });
  glide({ from: [FAR[0] + 0.3, 1.62, FAR[1] + 2.9], at: [FAR[0], 1.6, FAR[1] - 0.4] }, first ? 5 : 3);
  audio.dip(0.3, 4);
  await fade(0, 0.7);
  await wait(0.5);
  if (first && !inAbyss())
    await say(
      pip,
      'Bram says you are only a traveller. That you could have just walked on.',
      'You did not walk on. So please… get up.',
    );
  else if (first) await say(pip, 'You said you would leave the light on.', 'It is still on. I am watching it. Please get up.');
  else await say(pip, 'Get up. Please. I know you can.');
  await fade(1, 0.45);

  /* and up */
  clearStage();
  const up = heroActor(x, z, 2.7, { pose: 'faceDown' });
  up.parts.root.visible = true;
  cut({ from: [x + 3.5, 0.8, z - 5.8], at: [x + 0.2, 0.95, z - 0.2] });
  await fade(0, 0.5);
  up.quick = 5;
  up.pose = 'pushUp';
  await say(up, first ? 'They are still watching. So I am not done.' : 'Still here.');
  up.pose = 'kneel';
  await wait(0.5);
  up.quick = 7;
  up.pose = 'ready';
  glide({ from: [x + 2.7, 0.9, z - 5], at: [x, 1.35, z] }, 1);
  sfx('grunt', undefined, 0, { rate: 1.7, vol: 0.5 });
  puff('spark', x, 1, z, 0xffc060, 22, 3, 0.16, 0.9, 2, -0.4, 0.5);
  await wait(1.1);
  await fade(1, 0.4);
}
