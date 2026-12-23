# Manual test checklist

Record device/browser, date, and pass/fail for each item. This is a manual test plan, not a claim that the tests have already passed.

| Area | Test | Expected result |
|---|---|---|
| Startup | Open Writer Run | Menu appears; 3D initializes or 2D fallback is announced |
| Diagnostics | Run Test tecnico | Canvas, storage and WebGL status are reported |
| Touch | Swipe left/right/up/down | Lane change, jump and slide respond |
| Controls | Tap the four on-screen controls | Same actions as swipe |
| Coins | Collect standard and purple coins | Standard = 1; purple = 5 |
| Upgrades | Buy coin magnet / double coins / score boost | Effects apply to subsequent runs |
| Obstacles | Jump barriers/cones; slide gates; change lane for trains | Correct avoidance; collision otherwise |
| Lives | Collide once, then again | First hit removes one heart; second ends run |
| Near miss | Pass close to an obstacle without collision | Near-miss feedback and points appear |
| Mission | Complete each of the four objective types | Mission reward is paid on level completion |
| Pause | Pause, resume, switch tabs and return | State is retained; no hidden background run |
| Progress | Complete a level and repeat an unlock | New unlock once; duplicate unlock pays 100 coins |
| Shop | Purchase and equip items | Balance, inventory and selection update |
| Persistence | Reload page after purchases and progress | Local save is restored |
| Compatibility | Disable WebGL / use unsupported browser | 2D fallback remains playable |
| Performance | Play for 5 minutes on target Android phone | No persistent freeze, runaway memory or severe frame drops |

## Before public release

- Complete the matrix on at least one low/mid-range Android phone and one desktop browser.
- Verify every external model's license and save dated evidence.
- Check keyboard/touch accessibility and small-screen/landscape layouts.
- Review all external font, texture, model and sound sources.
- Add privacy, terms, support and store listing material if distributing publicly.
