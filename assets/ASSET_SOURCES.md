# Writer Run — 3D asset sources

The game loads selected GLB models at runtime from external publisher/CDN URLs. The source models are not copied into this repository; the browser downloads them when the 3D runner starts.

| Asset | In-game use | Source page | License status |
|---|---|---|---|
| Blue Metro Train Car | Metro carriage on station segments | https://mint.gg/free-3d-models/blue-metro-train-car | Reported as CC0 on the source listing; retain a dated copy/screenshot of the license terms before release |
| Subway Station Entrance | Exterior station scenery | https://mint.gg/free-3d-models/subway-station-entrance | Reported as CC0 on the source listing; retain a dated copy/screenshot of the license terms before release |
| Subway Turnstile | Station props | https://mint.gg/free-3d-models/subway-turnstile | Reported as CC0 on the source listing; verify that this asset is actually used before release |
| Railway Platform Bench | Station props | https://mint.gg/free-3d-models/railway-platform-bench | Reported as CC0 on the source listing; verify that this asset is actually used before release |
| Animated skateboarder | Main runner character | https://assets.stoicsoft.com/1designtool/3d/models/skateboarder/210760ebb5/model.glb | License/redistribution terms not yet documented; do not treat as cleared for public release |

Additional sources reviewed for future environment work:

- Quaternius animated character packs: https://quaternius.com/packs/ultimatedanimatedcharacter
- Quaternius Universal Base Characters: https://quaternius.com/packs/universalbasecharacters
- ambientCG Graffiti Set 001 (CC0 PBR maps): https://ambientcg.com/view?id=GraffitiSet001
- Kenney / city and public-transport packs: https://kenney.nl/assets

## Technical note

The imported Mint GLB models are static meshes. The current runner uses a separate animated streetwear character so its cap, oversized shirt, baggy trousers, skate shoes, and running motion are preserved. External GLBs add 3D trains and station objects; procedural geometry remains available as a fallback.

Runtime loading depends on publisher CDNs and browser network access. If a remote model fails to load, procedural scenery remains visible.

## Release checklist

- Re-open each publisher listing and save evidence of the exact license/version and attribution requirements.
- Confirm the license covers redistribution in a public game and any required modifications.
- Resolve the skateboarder model's license before public release; replace it with an original or clearly licensed model if terms cannot be confirmed.
- Remove unused asset entries and URLs from the shipped build.
