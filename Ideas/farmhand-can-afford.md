# Farmhand: "Can afford" (best settings for your fragments)

Status: parked 2026-12-31, nothing built.

## The idea

Farmhand 1.0.1 ranks every level up to the current Zone whatever the map costs, like zFarm. When fragments are short,
that answer can be out of reach. Checking only whether each level is affordable with the current settings is not enough
(1.0.0 did that): a higher level with cheaper settings usually beats a much lower level with expensive ones.

A "Can afford" checkbox on the farming line, off by default and remembered in the save:

- **Off:** as now, the best level with the settings you have picked.
- **On:** the best level *and* settings you can pay for. Use fills in everything (level, sliders, Perfect, cache, biome)
  without touching the saved presets, and never presses Create. If a map you own is better, it selects that one.

## Trial on a real save

Zone 187, 92.3Qa fragments, 796T per second, owning a level 177 Perfect Large Metal Cache Gardens map. Metal per second
compared with that map, estimated for average map rolls:

| Map | Cache | Biome | Loot / Size / Difficulty | Cost | Metal |
|---|---|---|---|---|---|
| 181 in S | Large Metal | Random | 0 / 9 / 0 | 87.3Qa | 1.39x |
| 186 in S | Small Metal | Random | 2 / 9 / 0 | 87.7Qa | 1.38x |
| 184 in S | Large Metal | Random | 0 / 4 / 0 | 90.1Qa | 1.35x |
| 187 in S | None | Gardens | 8 / 0 / 8 | 89.0Qa | 1.11x |
| 186 in S (not affordable) | Large Metal | Gardens | Perfect | 5.84Qi | about 2.9x |

Rough numbers: the trial used Gardens enemies for the Random biome too, short simulations, and a fixed cache value.

## How to build it

- **Cost** only depends on the sum of the three sliders, Perfect, special, biome and level (Farmhand's `mapCost`).
- **Simulate** only what changes the fights: level, difficulty, size, Fast Attacks, stance and biome (enemies). Everything
  else (price, Loot slider, cache size) is arithmetic on top, so one fight serves many variants. The trial ran every
  combination in several seconds; skip levels that can not win and run longer simulations for the last candidates.
- **Cache against cells must be worked out fresh on each Calculate**, never fixed. On this save a Large Metal Cache paid as
  much metal as about 40 cells (measured with the game's own `cacheReward` and `addResCheckMax`, exotic imps included).
  Caches are seconds of production (`simpleSeconds`: jobs, Motivation, staff speed); cells use total Trimps and Zone
  (`rewardResource`), so the balance shifts during a run.
- **Shorter maps pay a cache more often**, so Farmhand's current cache handling (loot counted per cell, size fixed) is not
  enough to compare sizes.
- Without Perfect Sliders the game rolls loot, size and difficulty in a range, so only averages can be ranked.

## Open questions

- May it change the cache size and biome, or only level, sliders and Perfect? Suggested: everything, but keep the
  picked cache's resource. The two best results above both needed the Random biome.
- Also show each map's cost ("Owned" for maps you have) in Details?
- Room on the line: the runner-up text may need shortening.
