# Writer Run — 3D asset sources

The game loads selected GLB models at runtime from external publisher/CDN URLs. The source models are not copied into this repository; the browser downloads them when the 3D runner starts.

| Asset | In-game use | Source page | License status |
|---|---|---|---|
| Blue Metro Train Car | Metro carriage on station segments | https://mint.gg/free-3d-models/blue-metro-train-car | CC0 1.0 Universal; source page explicitly permits commercial use and redistribution without attribution (checked 2026-12-23) |
| Subway Station Entrance | Exterior station scenery | https://mint.gg/free-3d-models/subway-station-entrance | Reported as CC0 on the source listing; retain a dated copy/screenshot of the license terms before release |
| Subway Turnstile | Station props | https://mint.gg/free-3d-models/subway-turnstile | CC0 1.0 Universal; source page explicitly permits commercial use and redistribution without attribution (checked 2026-12-23) |
| Railway Platform Bench | Station props | https://mint.gg/free-3d-models/railway-platform-bench | Reported as CC0 on the source listing; verify that this asset is actually used before release |
| Animated skateboarder | Not used in the current build | — | Removed from runtime; the player is an original procedural model built in the project. |

Additional sources reviewed for future environment work:

- Quaternius animated character packs: https://quaternius.com/packs/ultimatedanimatedcharacter
- Quaternius Universal Base Characters: https://quaternius.com/packs/universalbasecharacters
- ambientCG Graffiti Set 001 (CC0 PBR maps): https://ambientcg.com/view?id=GraffitiSet001
- Kenney / city and public-transport packs: https://kenney.nl/assets

## Technical note

The four Mint model pages were rechecked on 2026-12-23. Each page identifies the downloadable GLB and embedded textures as CC0 1.0 Universal, including commercial use and redistribution without attribution. Keep this source register with the project and recheck the license pages again before a store release.

The imported Mint GLB models are static meshes. The current runner uses a separate animated streetwear character so its cap, oversized shirt, baggy trousers, skate shoes, and running motion are preserved. External GLBs add 3D trains and station objects; procedural geometry remains available as a fallback.

Runtime loading depends on publisher CDNs and browser network access. If a remote model fails to load, procedural scenery remains visible.

## Release checklist

- Save dated screenshots or PDF copies of the four Mint CC0 1.0 license pages in the release archive, so the exact terms checked on 2026-12-23 remain documented.
- Recheck that the hosted GLB URLs still resolve to the same files before release.
- The skateboarder GLB listed above is not used by the current build and must not be reintroduced unless its license is documented.
- Remove unused asset entries and URLs from the shipped build.
