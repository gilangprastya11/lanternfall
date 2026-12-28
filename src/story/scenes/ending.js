// The end: seen from the ground, a hero who can hardly stand. Then somebody in a hood, and then the village.
import { setMood, flashLight } from '../../gfx.js';
import { audio } from '../../audio.js';
import { burst, glowFX, puff } from '../../fx.js';
import { rand } from '../../core/util.js';
import { P } from '../../core/state.js';
import { wearArmor } from '../../hero/hero.js';
import { sfx } from '../../ui/sound.js';
import { enterRealm } from '../../world/realms.js';
import { growArena } from '../../world/edge.js';
import { arena, radiusFor } from '../../core/arena.js';
import { abyssPortal, ABYSS_PORTAL, villagePortal, VILLAGE_PORTAL } from '../../world/portal.js';
import { enter, leave, heroActor, armed, walk, say, wait, all, turnTo, fade, eyes, card, eachFrame } from '../stage.js';
import { cut, glide, goAlong, of, lens } from '../camera.js';
import { wounds, closedEyes, breathe } from '../props.js';

const flat = ([x, z], y) => [x, y, z];

export async function ending() {
  const helm = P.gear.helm;
  let hurt = [];
  try {
    P.gear.helm = null; // the face has to be seen
    wearArmor();
    await fade(1, 0);
    const { x, z, face } = ABYSS_PORTAL;
    const [fx, fz] = [Math.sin(face), Math.cos(face)];
    const at = (d, side = 0) => [x + fx * d + fz * side, z + fz * d - fx * side];
    setMood('abyss', true);
    audio.song('defeat', { fade: 1.5 });
    abyssPortal().open(1, true);
    const you = heroActor(...at(13), face + Math.PI, { pose: 'hurt', limp: true });
    hurt = wounds(you.parts);
    const lids = closedEyes(you.parts);
    hurt.push(lids);
    lids.visible = false;
    eachFrame(dt => !lids.visible && breathe(you, dt));

    /* from the ground up: boots, wounds, face */
    const low = (d, side, y) => flat([you.x - fx * d + fz * side, you.z - fz * d - fx * side], y);
    cut({ from: low(1.5, 0.55, 0.14), at: [you.x, 0.5, you.z], fov: 48 });
    fade(0, 2);
    await wait(1.6);
    glide({ from: low(2.3, 0.5, 0.16), at: [you.x, 1.62, you.z], fov: 48 }, 4.5);
    sfx('heartbeat');
    await wait(1.4);
    sfx('heartbeat');
    await wait(1.6);
    sfx('heartbeat');
    await say(null, 'The King is dead. The realm holds its breath.');
    await say(you, 'It is… over.');
    glide({ from: low(2.3, -0.45, 0.35), at: [you.x, 1.72, you.z], fov: 42 }, 3);
    await say(you, 'Now just… walk. One foot. Then the other.');

    /* towards the light */
    const steps = walk(you, 0.95, at(6.2, 0.3));
    goAlong(() => of(you, { d: 3.1, a: -0.4, y: 0.22, ly: 1.5, fov: 44 }));
    await wait(5);
    cut({ from: flat(at(12.4, -0.9), 0.25), at: flat(at(2), 1.7), fov: 42 });
    await steps;
    await wait(0.4);
    sfx('hurt', undefined, 0, { vol: 0.5, rate: 0.8 });
    you.limp = false;
    you.quick = 5;
    you.pose = 'kneel';
    await wait(1);
    await say(you, 'So close…');
    you.quick = 4;
    you.pose = 'faceDown';
    await wait(0.45);
    sfx('slam', undefined, 0, { vol: 0.5, rate: 0.9 });
    lens.shake = 0.35;
    puff('smoke', you.x, 0.2, you.z, 0x6a5a66, 9, 1.8, 0.9, 0.8, 0.5, 0, 0.6);
    await wait(0.9);

    /* the eyes close */
    you.parts.root.visible = false; // seen with their eyes
    cut({ from: flat(at(5.4, 0.3), 0.3), at: flat(at(0), 1.6), fov: 42, roll: 0.22 });
    await eyes(0.72, 1.4);
    await eyes(0.25, 0.7);
    const stranger = enter('stranger', ...at(0.6), face);
    glowFX(x, 2, z, 0xc080ff, 8, 0.8);
    sfx('portal');
    const coming = walk(stranger, 1.4, at(3.1, -0.25));
    await wait(1.3);
    await eyes(0.85, 1.2);
    await eyes(0.4, 0.8);
    await coming;
    glide({ from: flat(at(5.4, 0.3), 0.3), at: flat(at(3.1, -0.15), 1.95), fov: 44, roll: 0.12 }, 1.4);
    await wait(0.8);
    await say(stranger, 'Not yet, lantern bearer. Not here.');
    lids.visible = true;
    await eyes(1, 1.3);
    await fade(1, 0.1);
    await eyes(0, 0);

    /* through the portal, two people, one of them walking */
    [you.x, you.z] = at(4.4, 0.36);
    [stranger.x, stranger.z] = at(4.4, -0.42);
    armed(false);
    you.parts.root.visible = true;
    for (const a of [you, stranger]) {
      a.want = a.face = face + Math.PI;
      a.quick = 0;
    }
    you.pose = 'lean';
    you.limp = true;
    stranger.pose = 'support';
    await wait(0.3);
    cut({ from: flat(at(8.6, 0.9), 0.5), at: flat(at(2), 1.7), fov: 40 });
    fade(0, 0.8);
    const both = all(walk(you, 0.9, at(0.9, 0.36)), walk(stranger, 0.9, at(0.9, -0.42)));
    await say(stranger, 'You have done my work for me. The least I can do is carry you home.');
    await both;
    glowFX(x, 2, z, 0xd8b0ff, 16, 0.8);
    sfx('portalBig');
    await fade(1, 0.8, '#fff');

    /* home */
    enterRealm('village');
    setMood('dawn', true);
    arena.r = radiusFor(1);
    growArena(true);
    audio.song('dawn', { wait: 1, fade: 1 });
    const v = VILLAGE_PORTAL;
    const [vx, vz] = [Math.sin(v.face), Math.cos(v.face)];
    const home = (d, side = 0) => [v.x + vx * d + vz * side, v.z + vz * d - vx * side];
    villagePortal().open(1, true);
    you.limp = false;
    you.pose = 'lie';
    you.quick = 60;
    [you.x, you.z] = home(3.4);
    you.want = you.face = v.face;
    stranger.pose = 'crouch';
    [stranger.x, stranger.z] = home(3, -1.05);
    turnTo(stranger, you);
    stranger.face = stranger.want;
    cut({ from: flat(home(6.4, 2.7), 0.9), at: flat(home(2.7, -0.3), 0.95), fov: 40 });
    await wait(0.5);
    you.quick = 0;
    await fade(0, 1.4);
    await wait(0.8);
    stranger.pose = 'stand';
    await wait(0.9);
    cut(of(stranger, { d: 2.4, a: 0.3, y: 1.3, ly: 1.75 }));
    await say(stranger, 'They will ask who brought you. Tell them it was nobody.');
    cut({ from: flat(home(6.2, 1.7), 0.7), at: flat(home(0.8), 1.7), fov: 42 });
    await walk(stranger, 1.7, home(0.7));
    leave(stranger);
    burst(v.x, 1.8, v.z, [0xc080ff, 0xffffff], 40, 6, 0.16, 0.8, 4);
    sfx('portalBig');
    villagePortal().open(0);
    await wait(1.5);

    /* everybody */
    // [who, angle around the hero, distance, how fast they run]
    const crowd = [
      ['pip', -0.22, 2, 5.2],
      ['elin', 0.36, 2.2, 4.6],
      ['bram', -0.85, 2.2, 3.4],
      ['mira', 0.95, 2.2, 4.4],
      ['smith', -0.55, 3.1, 4.4],
      ['farmer', 0.68, 3.1, 4.6],
      ['granny', 1.5, 2.3, 3.3],
      ['weaver', -1.45, 2.4, 4.5],
      ['girl', 1.25, 3, 5],
    ].map(([who, a, d, speed]) => ({
      a: enter(who, ...home(13 + rand(0, 2), Math.sin(a) * 4.5), v.face + Math.PI, { pose: 'stand' }),
      to: home(3.4 + Math.cos(a) * d, Math.sin(a) * d),
      speed,
    }));
    const [pip, elin, bram, mira] = crowd.map(c => c.a);
    cut({ from: flat(home(1.4, -1.5), 1.1), at: flat(home(9), 1.1), fov: 42 });
    await all(...crowd.map(c => walk(c.a, c.speed, c.to)));
    crowd.forEach(c => turnTo(c.a, you));
    // looking up at them
    you.parts.root.visible = false;
    cut({ from: flat(home(3), 0.5), at: flat(home(5.6), 1.6), fov: 58 });
    await eyes(1, 0);
    lids.visible = false;
    await eyes(0.35, 1.2);
    await eyes(0.8, 0.5);
    await eyes(0, 0.9);
    pip.pose = 'fear';
    await say(pip, 'Are you… Elin! The eyes are open!');
    await say(elin, 'You came back. Nobody comes back, and you came back!');
    you.parts.root.visible = true;
    cut({ from: flat(home(1.2, -2.6), 1.5), at: flat(home(4), 1.05), fov: 40 });
    you.quick = 4;
    you.pose = 'kneel';
    await wait(1);
    you.quick = 5;
    you.pose = 'hurt';
    await wait(0.8);
    turnTo(you, bram);
    cut(of(you, { d: 2.7, a: -0.4, y: 1.6, ly: 1.5, fov: 54 })); // the crowd stands close, so a wide lens
    await say(you, 'I said I would leave the light on.');

    crowd.forEach(({ a }, i) => (a.pose = i % 3 === 2 ? 'clap' : 'cheer'));
    sfx('cheer');
    const lit = [0xffd166, 0xff6fa0, 0x6fc8ff, 0x7ce0a3];
    const firework = async i => {
      await wait(i * 0.45);
      const [sx, sz] = home(rand(8, 13), rand(-5, 5));
      puff('spark', sx, rand(4.5, 6.5), sz, lit[i % 4], 40, 8, 0.24, 1.3, 2.5, 5);
      flashLight(sx, 6, sz, lit[i % 4], 90, 0.5);
      sfx('firework', sx, sz);
    };
    for (let i = 0; i < 9; i++) firework(i).catch(() => {});
    // from behind the hero: everybody's faces
    cut({ from: flat(home(-1.4, -1.6), 2.5), at: flat(home(5), 1.5), fov: 42 });
    glide({ from: flat(home(-0.6, 1.7), 2.2), at: flat(home(5), 1.5), fov: 42 }, 8);
    await wait(2.4);
    sfx('cheer', undefined, 0, { rate: 1.08 });
    await say(bram, 'The lamps burned all night. Every one of them. Eat, sleep, stay as long as you like!');
    await say(mira, 'And the next stone is free!');
    crowd.forEach(({ a }) => (a.pose = 'clap'));
    pip.pose = 'stand';
    you.parts.root.visible = false; // seen through the hero's eyes
    cut(of(pip, { d: 3, a: 0.1, y: 1.45, ly: 0.95 }));
    await say(pip, 'I saw who carried you. They had a hood. And their lantern was the same as yours.');
    turnTo(you, { x: v.x, z: v.z });
    you.parts.root.visible = true;
    crowd.forEach(({ a }) => (a.parts.root.visible = false)); // the camera stands where they are
    cut({ from: flat(home(7.4, -2.6), 2.3), at: flat(home(0.5), 1.5), fov: 34 });
    glide({ from: flat(home(6.4, -1.8), 2.1), at: flat(home(0), 1.6), fov: 34 }, 5);
    await wait(2);
    await fade(1, 1.6, '#000');
    await card('Who they were is another story.', 3);
  } finally {
    P.gear.helm = helm;
    wearArmor();
    hurt.forEach(m => m.parent?.remove(m));
  }
}
