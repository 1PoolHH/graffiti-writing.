# Writer Run — 3D asset sources

The game loads these CC0 GLB models at runtime from their publishers' CDN. The source models are not copied into this repository; the browser downloads them when the 3D runner starts.

| Asset | In-game use | Source | License |
|---|---|---|---|
| Blue Metro Train Car | Metro carriage on station segments | https://mint.gg/free-3d-models/blue-metro-train-car | CC0 1.0 |
| Subway Station Entrance | Exterior station scenery | https://mint.gg/free-3d-models/subway-station-entrance | CC0 1.0 |
| Subway Turnstile | Station props | https://mint.gg/free-3d-models/subway-turnstile | CC0 1.0 |
| Railway Platform Bench | Station props | https://mint.gg/free-3d-models/railway-platform-bench | CC0 1.0 |

Additional sources reviewed for future environment work:

- Quaternius animated character packs: https://quaternius.com/packs/ultimatedanimatedcharacter
- Quaternius Universal Base Characters: https://quaternius.com/packs/universalbasecharacters
- ambientCG Graffiti Set 001 (CC0 PBR maps): https://ambientcg.com/view?id=GraffitiSet001
- Kenney / city and public-transport packs: https://kenney.nl/assets

## Technical note

The imported Mint GLB models are static meshes. The current runner remains the in-game animated streetwear character so its cap, oversized shirt, baggy trousers, skate shoes, and running motion are preserved. The external GLBs add real 3D trains and station objects without replacing the existing gameplay fallback geometry.

Runtime loading depends on the publisher CDN and browser network access. If a remote model fails to load, the existing procedural scenery remains visible.
