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
./build.sh          # bundles src/main.js into dist/ (and syncs the iOS project)
cd dist && python3 -m http.server 8765
```
Open http://localhost:8765.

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
Runs 43 automated checks in headless Chromium (Playwright): every weapon and skill, pickups, full 10-wave runs with each weapon, bosses, pause, game over and retry, touch controls, and error and leak checks.

## Credits
- [three.js](https://github.com/mrdoob/three.js) for rendering
- Design reference: [DarkRewar/SurvivorsStarterKit](https://github.com/DarkRewar/SurvivorsStarterKit)
