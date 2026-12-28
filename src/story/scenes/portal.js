// After the dragon: the portal is still open, and somebody has to go and see why.
import { setMood } from '../../gfx.js';
import { audio } from '../../audio.js';
import { burst, glowFX } from '../../fx.js';
import { sfx } from '../../ui/sound.js';
import { villagePortal, VILLAGE_PORTAL } from '../../world/portal.js';
import { enter, heroActor, walk, say, wait, until, turnTo, fade } from '../stage.js';
import { cut, glide, lens } from '../camera.js';

const flat = ([x, z], y) => [x, y, z];

export async function portalScene() {
  const { x, z, face } = VILLAGE_PORTAL;
  const [fx, fz] = [Math.sin(face), Math.cos(face)];
  const at = (d, side = 0) => [x + fx * d + fz * side, z + fz * d - fx * side];
  await fade(1, 0);
  setMood('blood', true);
  villagePortal().open(1, true);
  audio.song('defeat', { fade: 0.8 });
  const you = heroActor(...at(10.5, -0.9), face + Math.PI);
  const bram = enter('bram', ...at(4, 2.9), face + Math.PI);
  const elin = enter('elin', ...at(7, -3.5), face + Math.PI);

  cut({ from: flat(at(17, -5.4), 3.4), at: flat(at(1, 0.4), 2), fov: 34 });
  glide({ from: flat(at(14, -4.8), 2.2), at: flat(at(1.5, 0.4), 1.9), fov: 34 }, 6);
  fade(0, 1.4);
  walk(you, 1.7, at(5, -0.2));
  await wait(1.6);
  await say(null, 'The dragon is dead. The fires go out, one by one. The portal does not.');
  await until(() => !you.speed);
  turnTo(you, elin);
  turnTo(elin, you);
  turnTo(bram, you);
  cut({ from: flat(at(9.4, 7.6), 2.1), at: flat(at(5.6, -0.5), 1.15), fov: 32 });
  glide({ from: flat(at(8.6, 7), 1.9), at: flat(at(5.6, -0.4), 1.15), fov: 32 }, 7);
  await say(elin, 'Why is it still open? You killed everything that came through!');
  await say(you, 'Everything that came through. Not the one who sends them.');
  turnTo(you, bram);
  await say(bram, 'Nobody has ever come back out of a door like that.');
  turnTo(you, { x, z });
  cut({ from: flat(at(13.4, -3.2), 1.2), at: flat(at(1.6, -0.3), 1.95), fov: 32 });
  await wait(0.6);
  await say(you, 'If I walk away, it starts again tomorrow. And the day after that.', 'It has to end now.');
  glide({ from: flat(at(10.4, -2.2), 1.3), at: flat(at(0.8, -0.1), 2.1), fov: 32 }, 3.4);
  await wait(0.5);
  sfx('portalBig');
  await walk(you, 2.1, at(0.7));
  burst(x, 1.8, z, [0xc080ff, 0xffffff, 0xff7a4a], 60, 8, 0.18, 0.9, 5);
  glowFX(x, 2, z, 0xc080ff, 14, 0.7);
  you.parts.root.visible = false;
  lens.shake = 0.6;
  sfx('zap', undefined, 0, { rate: 0.6 });
  glide({ from: flat(at(4), 1.9), at: [x, 2, z] }, 1.2);
  await fade(1, 0.9, '#fff');
  await wait(0.2);
}
