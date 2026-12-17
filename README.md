# Lanternfall

A 3D low-poly roguelite survivor game for the browser, built with three.js.

Defend a village square for 10 waves. Each wave brings more and bigger enemies, with an Ogre Chieftain boss on wave 5 and the Golem King on wave 10. Enemies drop weapons (Greatsword, Hunter Bow, War Hammer, Twin Daggers, Ember Staff, Storm Spear) and skills (Multi-Slash, Dragon Pet, Fire Orbs, Thunder Call, Frost Aura and more).

## Controls
- WASD / arrow keys: move (drag anywhere on touch screens)
- Space: dash
- Attacks are automatic
- Esc / P: pause, M: sound

## Build
```sh
npm install
./build.sh          # bundles src/main.js into dist/game.js and copies index.html
cd dist && python3 -m http.server 8765
```
Open http://localhost:8765.

## QA
With the dist server running on port 8765:
```sh
node qa/qa.js [screenshot-dir]
```
Runs 43 automated checks in headless Chromium (Playwright): every weapon and skill, pickups, full 10-wave runs with each weapon, bosses, pause, game over and retry, touch controls, and error and leak checks.

## Credits
- [three.js](https://github.com/mrdoob/three.js) for rendering
- Design reference: [DarkRewar/SurvivorsStarterKit](https://github.com/DarkRewar/SurvivorsStarterKit)
