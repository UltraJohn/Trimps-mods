# Spire row rewards in Spirelight (parked 2027-01-01)

Show that the last cell of each Spire row gives a bigger reward. Parked as too much: the torches already light when
a row is finished, which is when its reward comes. Nothing is in Spirelight.

Mockup: `mockups/spire-row-rewards.html` (copy the game's `css/` and `fonts/` beside it to see it properly).

## Options in the mockup

- Marker on the unfinished rows' last cells: none, red and gold like the boss, a gold ring, dark stone with a thin
  gold edge, or gems on the wall in place of the right torches.
- Hover text on the cell, on the stone title (all ten rows), or both.
- Least intrusive if it comes back: hover text on the cell, no marker.

## Notes (Trimps 5.10.1)

- The game only mentions the rewards in the popup when entering the first Spire (`tooltip('The Spire')`), without
  naming them. After that they show up in the Story log and as "Spire Rows" in the helium breakdown.
- Rewards are fixed: `rewardSpire1` for the first Spire, `giveSpireReward` for the later Universe 1 ones, and
  `rewardU2Spire` in Universe 2. Each finished Universe 1 row also gives +2% loot until the portal (3% with Still Rowing).
- No record of finished rows is needed (John does not want one): `lastClearedCell` covers this run and
  `spiresCompleted` covers Spires cleared before. Call a reward unknown until one of them says it is known.
- The mockup names only the first two rewards, to avoid spoilers.
