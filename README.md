# Graffiti Writing

A mobile-first street-art runner and graffiti creator prototype.

## Run locally

Serve the repository over HTTP (do not open `index.html` as a `file://` URL because the 3D engine and local textures use browser module and asset loading).

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in a modern browser.

## Current prototype

- Writer Run: three-lane endless runner, 1,200 m level target, two-hit game over, coins, rare bonus coins, four rotating objectives, combos and near-miss rewards.
- 3D scene: original procedural streetwear skater and police pursuer, procedural station/tunnel/city environments, detailed train scenery and train-obstacle front.
- Compatibility: 2D fallback when WebGL/Three.js is unavailable or the WebGL context is lost.
- Progression: outfits, upgrades, locations, generator unlocks, persistent career statistics and local save data.
- Controls: touch buttons, swipe gestures and keyboard.

## On-device smoke test

1. Open the game in Android Chrome.
2. Open Writer Run, then **Come si gioca → Test tecnico**.
3. Check Canvas 2D, WebGL and local save. Audio may be unavailable until the user interacts with the page.
4. Wait for 3D asset statuses to settle. A status of `fallback` means the game should use its built-in geometry instead of the remote GLB.
5. Start a run. Test left/right lane changes, jump, slide, coin collection and the purple bonus coins.
6. Hit an obstacle once: one heart should remain and the police should close in. A second hit should end the run.
7. Pause and resume; verify distance, coins, score and combo continue correctly.
8. Complete a level and verify the reward. On later repeated unlocks, the game should award 100 duplicate-reward coins.
9. Buy an outfit, an upgrade, a location and a generator item if enough coins are available. Close and reopen Writer Run; ownership and selections should persist.
10. Switch to another browser tab and return; the run should pause rather than continue invisibly.

## Current release limitations

- The GitHub Pages build can succeed without proving device-level rendering, touch controls, collision feel or frame rate. Those still require real-device testing.
- Four environment GLBs are downloaded from the Mint CDN at runtime. Their listings report CC0, but dated evidence of the exact license terms and redistribution permission must be retained before public release. The game has procedural fallbacks.
- The procedural 3D characters and several scene assets are original project geometry. Do not reintroduce the removed third-party skateboarder model without license clearance.
- No Play Store package, monetization, privacy policy, analytics consent flow or final legal review is included yet.
