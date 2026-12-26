# Bought upgrades list (parked 2026-12-26)

Not decided whether this gets built. Nothing is in Toolbelt.

Mockup: `mockups/upgrades-list.html` (copy the game's `css/` and `fonts/` beside it to see it properly).
Request: https://steamcommunity.com/app/1877960/discussions/0/603037248743555581/ (bought an upgrade by accident
before reading it; bought upgrades vanish from the tab, and their description goes with them).

## Picks from the mockup

- Counter button next to the Upgrades title, opening a popup like Story so far.
- Tiles like the game's; hover for what it does in plain words, the game's own text, and the total so far.
- Last 5 bought on top (AutoUpgrade's purchases too), then by kind. Equipment prestiges listed like the rest,
  Golden Upgrades included.

## New unlocks (the most important part)

Not in the mockup yet. One-time upgrades bought for the first time ever go in a "New unlocks" group above
"Last bought", with the game's yellow "!" on the tile and on the counter. Repeatable upgrades don't count.

- The game's own `alert` flag can't be used: it comes back every run, and hovering clears it (you hover to click).
- Remember per upgrade in the save, with a hidden Mod Loader option each. Tested: survives save, import and portal.
  A key of our own in `game.global` does not: `load` only copies keys the new game object already has.
- The first time it runs, everything already unlocked by the highest Zone counts as seen.
- Hovering the tile in the popup clears the mark, hovering in the shop does not. Keep the tile in place until the
  popup closes. An upgrade seen in Universe 1 is not new in Universe 2.

## Data

- `game.upgrades[x].done` and `.tooltip` have the counts and descriptions. The order and Zone of purchases are not
  saved; that needs a `buyUpgrade` wrapper and starts when the mod is installed.
- Several descriptions are only jokes (Miners, Scientists, Egg), so the mockup has plain ones for the upgrades on
  the test save. The Universe 2 ones, Rage, Shieldblock and Magmamancers still need writing.
