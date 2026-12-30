# Lanternfall

![Lanternfall title screen: the hero in the village square](docs/title.jpg)

A 3D low-poly roguelite survivor game for the browser, built with three.js. Made for PC.

A traveller stops in a small village, buys a green stone, and then somebody screams: a portal has opened by the north road. Defend the village for 20 waves while the map grows out to a farm, a graveyard, old ruins and a fairground. Then walk through the portal and end it: 5 harder waves in the demon realm, and a duel with the Demon King.

- **A story in five scenes**, told with dialogue you click through. No voices. Every new game starts with the intro. Skip any scene with Esc

- **17 kinds of enemies** (wolves, bombers, shamans, shield knights, wraiths, spiders, imps, trolls, thornbacks, hell hounds, fiends...), each with its own attacks, and five elite traits
- **5 bosses**, each with its own attacks, three phases and its own music: the Ogre Chieftain (wave 5), the Golem King (10), the Hollow Lich (15), the Ember Dragon (20), which burns lanes from the air and crashes back down, and the Demon King (25), who fights alone and switches between a sword, a spear and a hammer
- **12 weapons** in four rarities, with perks on the better ones
- **Armour**: helm, chest, gloves and boots from three sets, with set bonuses, shown on the hero
- **8 spells, 5 pets, 8 strengths, 7 duo boons, 10 relics and 5 power-ups**
- **A lantern that fills with every kill**, and four arts to spend it on
- **A health flask** you drink when you choose: 2 sips, each restoring 60% of your health, refilled by bosses, every second wave and potions on the ground
- Gear you leave on the ground fades away after 20 seconds (40 for boss drops). Treasure chests are marked on the minimap

## How enemies fight
Enemies only hurt you when they attack. You can walk into most of them.

- **Every attack warns first**: it shows on the ground or in the pose, then the enemy strikes where it aimed, then it rests. The rest is your chance
- **They take turns**, so a crowd does not strike all at once
- **Some bodies hurt to touch**: thornbacks (spikes), imps (fire) and spiders (venom, which keeps hurting for 3 seconds but never kills)
- **Elites wear armour**: a golden shell. They cannot be stunned until it breaks, and then they are dazed
- **Openings**: +25% weapon damage from behind, +40% just after a dash, and an enemy knocked into a wall is hurt again and stunned
- **Heavy attacks** glow purple on the ground, and armour does not help. When a boss's heavy attack hits you, it takes 70% of your full health, however much you have left. The Demon King's charge leaves you with 15%
- **Bosses change at 70% and 35% health**. The Ogre knocks himself out if his charge hits a wall. Crystals protect the Golem King and soul lanterns the Lich until you break them. The Dragon sets everything on fire except a few bright circles

Ideas borrowed from [Hades](https://hades.wiki.fextralife.com/) (armour, backstabs, wall slams, the bull that stuns himself on a wall) and Dead Cells (attack chains with pauses, protected moments, dashes shown by a line).

## Magic of the lantern
These ideas come from Hades II, rebuilt with our own numbers and effects.

- **Sprint**: keep holding the dash button after a dash to run 45% faster. You do not attack while you sprint
- **Binding Circle** (C): a ring of light for 3.5 seconds. Ordinary enemies inside cannot leave, bosses are slowed, and it ends in a blast
- **Lantern arts** (Q): after waves 3 and 13 you may change what a full lantern does
  - *Lantern Burst*: fire all around you, which also melts shots in the air
  - *Stillness*: for 5 seconds enemies, their attacks and their shots move at a quarter of their speed
  - *Moonbeam*: a pillar of light that hunts enemies down
  - *Skyfall*: leap out of danger and crash down on the crowd
- **Duo boons**: when two skills that belong together both reach level 2, a golden card may join them. Fire Orbs and Frost Aura make steam, Gravity Wells end with a falling star, two pets hunt faster together, and four more

### How hard it is
Enemies aim at where you are running to, not at where you are, so turn or dash once the warning stops moving. A hard blow stops an attack only early in its warning. The harder levels work like the vows of Hades II: faster enemies, more elites and weaker healing, not only bigger numbers.

## Staying alive
Several of these ideas come from [Dead Cells](https://deadcells.wiki.gg/), rebuilt for a game of waves.

- **Health flask**: drinking takes a moment. You are slow and do not attack, but a dash cancels it and saves the sip
- **Getting up again**: in every wave you can fall twice and try the same wave again. The first time the stone gives back all your health. The second time a child watches from a window, and you get up with half. The third fall ends the run
- **Recovery**: the orange part of the health bar can be won back by hitting enemies with your weapon, if you are quick
- **Last stand**: once per wave, a deadly hit leaves you with 1 health instead, if you had more than a quarter left
- **Cursed chests** (from wave 3): an epic or legendary item, a relic, a skill and cells, but until enough enemies have fallen, any hit kills you
- **Rush**: a quick streak of kills makes you run faster
- **Swift and flawless waves**: beat the clock, or lose no health, for extra loot. A flawless boss drops a legendary item
- **Cells**: fallen enemies leave them. They are safe once the wave is cleared, and lost if you fall before. The **Collector** (title, between waves, after a run) sells upgrades that last for every run
- **Difficulty**: saving the village unlocks Hard, then Brutal, then Nightmare. Enemies get faster and stronger, elites more common, and healing is worth less

## Screenshots
| Wave 7 at dusk | Ogre Chieftain (wave 5) | Golem King (wave 10) |
|---|---|---|
| ![Hero swinging a greatsword at skeletons at dusk](docs/wave-7.jpg) | ![The Ogre Chieftain attacking at sunset](docs/ogre-chieftain.jpg) | ![Three crystals protect the Golem King in his second phase](docs/golem-king.jpg) |

| Storm (wave 14) | Hollow Lich (wave 15) | Ember Dragon (wave 20) |
|---|---|---|
| ![Lightning strikes a crowd in the rain](docs/storm.jpg) | ![Skeletons and wraiths in green fog](docs/hollow-lich.jpg) | ![The Ember Dragon breathing fire at the hero](docs/ember-dragon.jpg) |

| The intro | The Demon King (wave 25) | The ending |
|---|---|---|
| ![The hero talks to a trader who holds a glowing green stone](docs/story-intro.jpg) | ![The Demon King aims his spear at the hero in the demon realm](docs/demon-king.jpg) | ![The wounded hero in the demon realm, seen from the ground](docs/story-ending.jpg) |

## Controls
| Key | What it does |
|---|---|
| WASD or arrows | Move |
| Space, Shift or right mouse button | Dash. Keep holding to sprint |
| R | Drink from the health flask |
| E | Swap to the gear you are standing on |
| C | Binding Circle |
| Q | The art of your lantern, when it is full |
| Hold left mouse button | Aim by hand (attacks are automatic) |
| 1, 2, 3 | Choose a boon |
| F | Full screen |
| Esc or P | Pause |
| M | All sound on or off |
| Space, Enter or click | Next line in a scene |
| Esc | Skip a scene |

- Music button (title and pause screens): High, Medium, Low or Off

## Build
```sh
npm install
./build-web.sh      # bundles src/main.js into dist/
cd dist && python3 -m http.server 8765
```
Open http://localhost:8765.

## Graphics
Everything is generated in code: there are no model or texture files.

- **Detailed models**: rounded edges, houses with bricks, dormers, ivy and gutters, ferns, pebbles, leaves and mushrooms
- **Surface textures** for 16 materials (wood, stone, cloth, metal...), painted by the graphics card at the start, each with its own bumps and shine
- **Reflections** of the world in the pond, puddles and wet paving
- **Glow** that comes only from real light: lanterns, windows, magic
- **Fog** with depth, lit by the lanterns and cut by shadows
- **Colours and weather** for every time of day: rain, ripples and wet ground come and go with the waves

| File | What it does |
| --- | --- |
| `src/gfx.js` | Draws a frame, step by step, from the parts in `src/render/` |
| `src/render/` | One file per effect: `surfaces.js`, `material.js`, `mirror.js`, `fog.js`, `bloom.js`, `ao.js`, `grade.js`, `lights.js`, and `quality.js` for the levels |
| `src/data/moods.js` | Light, colours, rain and fog for every time of day |
| `src/world.js`, `src/world/` | The village, the districts around it, the portal, the demon realm (`abyss/`), the growing edge, trees, grass, water, rain |
| `src/models.js`, `src/models/` | Hero, enemies, bosses, pets, weapons, armour, items |
| `src/fx.js` | Slashes, shockwaves, telegraphs, lightning, fire, smoke, debris |

The Graphics button (title and pause screens) switches between Auto, Low, Medium, High and Ultra. Auto starts at High and steps down if frames stay slow. Low leaves out reflections, fog, glow and the small plants.

## Code
One folder per part of the game, one file per feature. `src/main.js` only starts everything.

| Folder | What is in it |
| --- | --- |
| `src/data/` | The numbers: weapons, armour, enemies, waves, skills, relics, upgrades, difficulty. **Change the balance here** |
| `src/core/` | Game state, the main loop, the hero's totals, collisions, the size of the map |
| `src/hero/` | Movement, attacks, poses, `sprint.js`, `circle.js`, `lantern.js` with one file per art in `arts/`, `flask.js`, `grit.js` (recovery and last stand), `curse.js`, `rush.js`, the autopilot used by the tests |
| `src/meta/` | What stays between runs: cells, upgrades, unlocked levels |
| `src/data/attacks.js` | Every enemy attack: reach, warning time, damage, rest |
| `src/enemies/` | Spawning, walking, `attack.js` (warn, strike, rest), `kinds/` (what is special about each enemy), `bosses/` |
| `src/story/` | `scenes/` (one file per scene), `stage.js` (walk, say, wait, skip), `poses.js`, `act.js`, `camera.js`, `people.js`, `life.js` (hens and birds) |
| `src/dragon/` | The dragon: `fight.js` (its attacks), `bones.js`, `shape-body.js`, `shape-wing.js`, `legs.js` (feet stay where they are put down), `wings.js`, `pose.js` |
| `src/combat/` | Damage, projectiles, ground warnings, `openings.js` (backstab, dash strike, wall slam), burning and freezing |
| `src/magic/`, `src/pets/` | One file per spell and per pet, `magic/duos/` for what two skills do together |
| `src/loot/` | Drops, picking up, wearing, chests |
| `src/flow/` | Waves, `falls.js` (getting up again), rewards for swift and flawless ones, starting and ending a run, checkpoints |
| `src/ui/` | HUD, minimap, gear panel, boons, camera, input |
| `src/songs/` | Boss themes and the songs of the later waves |

## Sound
All music and effects are original and generated in code, so there are no audio files to load or license.

| File | What it does |
|---|---|
| `src/sounds/` | The recipes, one file per group: swings, hits, enemy voices, bosses, blasts, the hero and the lantern, things and menus, nature, instruments. 121 effects with up to 8 versions each, 5 ambience loops and 27 instruments |
| `src/sounds/tools.js` | What the recipes are built from: struck bone, stone, steel and glass, tearing air, fire, throats, falling pieces |
| `src/sounds/effects.js` | Plays the effects: four groups (hero, foes, world, screen) with a limited number of voices, stereo, distance, ripples through a crowd, stepping back for big moments, and the slow world of Stillness |
| `src/data/voices.js` | What every enemy is made of and how it sounds before a strike, and the sound of each weapon when it lands |
| `src/synth.js` | Turns the recipes into samples, in a background thread (`src/synth-worker.js`) |
| `src/music.js`, `src/songs/` | The score: 15 songs, most of them built on one four-note tune. Every boss has its own theme, which jumps to a heavier second half when the boss gets angry |
| `src/sounds/mixer.js` | The desk: music layers that follow the fight, echo of the village or the demon realm, ducking, ambience, short jingles |
| `src/audio.js` | Starts the sound, keeps it running, and holds the Music and Sound settings |

`__game.audio.bounce(seconds, m => m.song('day'))` renders any sound to memory, which is how the QA measures it.

## QA
```sh
node qa/smoke.js                  # does it start? a few seconds
node qa/qa.js [screenshot-dir]    # everything, about a minute and a half
node qa/parts/gear.js             # one feature
node qa/balance.js [level]        # how hard is it? the autopilot plays 24 runs in which it can die
```
The tests need Playwright and start their own server. `qa/parts/` has one file per feature: gear, enemies and their attacks, bosses, their moves and music, the dragon, magic, the lantern powers, duo boons, the map, controls, survival, the Collector, the story, heavy attacks and the king, graphics, background sounds, sound effects. The numbered parts in `qa/qa.js` cover full runs with each weapon, pause, game over, every graphics tier, every song and sound effect, and leaks.

## Credits
- [three.js](https://github.com/mrdoob/three.js) for rendering
- Motion Lab by blendi (MIT) as the reference for the dragon's wing poses and the rhythm of its walk. The dragon itself is built in code here
- Attack timing (warn, commit, strike, rest, taking turns) follows the game combat guides in [MengTo/Skills](https://github.com/MengTo/Skills)
- The rules for the sound effects (what is hit times what it is hit with, a voice before every strike, groups that step back for each other) follow what Hades II does. No sound of it is used
- Design reference: [DarkRewar/SurvivorsStarterKit](https://github.com/DarkRewar/SurvivorsStarterKit)

## Online

https://game.brainmelter.org is the page where you pick a game. It lives in `hub/`:

| File | What it does |
| --- | --- |
| `hub/page/` | the page itself, one link per game |
| `hub/players.py`, `hub/players.service` | counts how many people have played any game. The number is in `/var/lib/brainmelter/players.txt` on the server |
| `hub/games.caddy` | web server settings: which game is served in which folder |
| `hub/update.sh` | run on the server, gets the newest version from GitHub and puts it online |

After a push, run on the server `bash /opt/games/lanternfall/hub/update.sh` for the page and Lanternfall, or the same with `tennis` behind it for Tennis Yuk, or `racecar` for Apex Five. To add a game, add a link in `hub/page/index.html` and its folder in `hub/games.caddy`, and call `played()` from `src/flow/played.js` when somebody starts to play.
