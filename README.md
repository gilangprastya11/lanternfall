# Lanternfall

![Lanternfall title screen: the hero in the village square](docs/title.jpg)

A 3D low-poly roguelite survivor game for the browser, built with three.js.

Defend a village square for 10 waves. Each wave brings more and bigger enemies, with an Ogre Chieftain boss on wave 5 and the Golem King on wave 10. Enemies drop weapons (Greatsword, Hunter Bow, War Hammer, Twin Daggers, Ember Staff, Storm Spear) and skills (Multi-Slash, Dragon Pet, Fire Orbs, Thunder Call, Frost Aura and more).

## Screenshots
| Wave 7 at dusk | Ogre Chieftain (wave 5) | Golem King (wave 10) |
|---|---|---|
| ![Hero and dragon fighting goblins and skeletons at dusk](docs/wave-7.jpg) | ![The Ogre Chieftain attacking at sunset](docs/ogre-chieftain.jpg) | ![The Golem King under a red sky](docs/golem-king.jpg) |

On a phone:

<img src="docs/phone-title.jpg" alt="Title screen on a phone" width="240"> <img src="docs/phone-fight.jpg" alt="A fight on a phone" width="240">

## Controls
- WASD / arrow keys: move (drag anywhere on touch screens)
- Space: dash
- Attacks are automatic
- Esc / P: pause, M: all sound on or off

## Build
```sh
npm install
./build.sh          # bundles src/main.js into dist/ (and syncs the iOS project)
cd dist && python3 -m http.server 8765
```
Open http://localhost:8765.

## Graphics
Everything is generated in code: there are no model or texture files.

| File | What it does |
| --- | --- |
| `src/gfx.js` | Renderer, quality tiers, ambient occlusion, bloom, depth blur, colour grading, day-to-night moods, the model kit |
| `src/world.js` | The village: ground, wind-blown grass, water, houses, trees, props, sky |
| `src/models.js` | Hero, enemies, dragon, weapons, pickups |
| `src/fx.js` | Slashes, shockwaves, telegraphs, lightning, fire, smoke, debris |
| `src/main.js` | Game rules, input, camera, HUD |

The Graphics button (title and pause screens) switches between Auto, Low, Medium, High and Ultra. Auto starts at Medium on touch devices and High elsewhere, and steps down if frames stay slow.

## Sound
All music and effects are original and generated in code, so there are no audio files to load or license.

| File | What it does |
|---|---|
| `src/synth.js` | The recipes: 48 effects with variations, 3 ambience loops and 20 instruments, prepared in a background thread (`src/synth-worker.js`) |
| `src/music.js` | The score: eight songs built on one four-note tune (title, day, dusk, night, boss, final boss, victory, defeat) |
| `src/audio.js` | The mixer: stereo placement, reverb, music layers that follow the fight, ducking, ambience, and the Music and Sound settings |

`__game.audio.bounce(seconds, m => m.song('day'))` renders any sound to memory, which is how the QA measures it.

## iPhone / iPad app (Capacitor)

The `ios/` folder is a native Xcode project (Capacitor 9, Swift Package Manager, no CocoaPods) that wraps the game in a full-screen app with its own icon. It works offline.

You need a **Mac with Xcode 16 or newer**.

```sh
npm install
./build.sh               # builds the game and copies it into ios/App/App/public
npx cap open ios         # opens the project in Xcode
```

Then in Xcode:
1. Plug in your iPhone (or pick a simulator) at the top of the window.
2. Select the **App** target, open **Signing & Capabilities**, and choose your Team. A free Apple ID works for your own phone. If the bundle ID `app.lanternfall.game` is taken, change it to something unique.
3. Press **Run**. The first time, approve the developer on the phone under Settings, General, VPN & Device Management.

With a free Apple ID the app stops opening after 7 days; press Run again to renew it. To keep it permanently, use TestFlight, or publish to the App Store, you need the Apple Developer Program ($99/year).

**No Mac?** A cloud build service with macOS machines (for example Codemagic or GitHub Actions macOS runners) can build and upload it to TestFlight, but that also needs the paid Apple Developer Program.

App icon and splash sources are in `design/`.

## QA
With the dist server running on port 8765:
```sh
node qa/qa.js [screenshot-dir]
```
Runs its checks in six parallel headless Chromium windows (Playwright): every weapon and skill, pickups, full 10-wave runs with each weapon, bosses, pause, game over and retry, touch controls, every graphics tier, every song and sound effect, and error and leak checks. Pass a part number (1-6) after the screenshot folder to run one part.

## Credits
- [three.js](https://github.com/mrdoob/three.js) for rendering
- Design reference: [DarkRewar/SurvivorsStarterKit](https://github.com/DarkRewar/SurvivorsStarterKit)
