# Trimps mods

Mods for the Steam version of [Trimps](https://store.steampowered.com/app/1877960/).

### [Trimps Mod Loader](Trimps%20Mod%20Loader/mods.js) <a href="https://github.com/UltraJohn/Trimps-mods/releases/latest/download/trimps-mod-loader.zip"><img src="images/download.svg" height="26" align="absmiddle" alt="Download Trimps Mod Loader"></a>

Required to load mods. Unpack `trimps-mod-loader.zip` into the `mods` folder of your Trimps install, so that `mods.js` and `mod-settings.js` are both in there. Then add the `.js` file of each mod you want next to them, and restart the game.

- Adds a Mods tab to the game's Settings, with a box for each mod's options
- Mod authors can set a load order, require another mod and add their own settings
- Uninstall a mod by deleting or renaming it, for example to `toolbelt.js.off` (requires showing file extensions in your OS)

Settings: none of its own. The other mods' settings are in Settings > Mods, where their features are on by default.

## Quality of life and visuals

Extra info, tools and looks.

### [Farmhand](Farmhand/farmhand.js) <a href="https://github.com/UltraJohn/Trimps-mods/releases/latest/download/farmhand.js"><img src="images/download.svg" height="26" align="absmiddle" alt="Download Farmhand"></a>

Finds the map level that gives the most loot for your current army. Universe 1 only.

Settings:
- **Map Farming:** adds a calculator icon next to the map presets, which opens the farming line. Turn it off to hide both

*Credits: based on the idea and method of [zFarm](https://grimy.github.io/zfarm) by Grimy. Rebuilt from scratch.*

### [Graphs](Graphs%20Only) <a href="https://github.com/UltraJohn/Trimps-mods/releases/latest/download/graphs-only.zip"><img src="images/download.svg" height="26" align="absmiddle" alt="Download Graphs"></a>

Adds a Graphs button with charts of your progress. This is the graphs script from AutoTrimps, without the automation. Download `graphs-only.zip` and unpack it into your `mods` folder, so that `graphs-only.js` and the `graphs-only` folder are both in there.

Features:
- Graphs per Zone and per Portal, for both universes
- Compare your current run with earlier ones
- Keeps your graph history between sessions

Settings:
- **Graphs Button:** shows or hides the button. Your progress is still recorded while it is hidden

*Credits: the graphs script from [Quia's AutoTrimps](https://github.com/Quiaaaa/AutoTrimps), a fork of [Zorn192's AutoTrimps](https://github.com/Zorn192/AutoTrimps).*

### [Loomsmith](Loomsmith/loomsmith.js) <a href="https://github.com/UltraJohn/Trimps-mods/releases/latest/download/loomsmith.js"><img src="images/download.svg" height="26" align="absmiddle" alt="Download Loomsmith"></a>

Adds an Optimize button to the Heirlooms window that finds the best upgrades for the selected Heirloom.

Features:
- Pick a goal, such as Balanced, Damage, Void Maps, Pet Exp, Metal or Runestones, or set your own weights
- Only upgrades mods. Never adds or replaces them

Settings:
- **Heirloom Optimizer:** shows or hides the Optimize button

*Credits: based on [Heirlooms](https://omsi6.github.io/heirlooms/) by omsi, built on nsheetz's spreadsheet with work by GhostFrog, surströmming, swaq and bhad. The maths is adapted from [SadAugust's AutoTrimps](https://github.com/SadAugust/AutoTrimps).*

### [MazIO](MazIO/mazio.js) <a href="https://github.com/UltraJohn/Trimps-mods/releases/latest/download/mazio.js"><img src="images/download.svg" height="26" align="absmiddle" alt="Download MazIO"></a>

Adds Import and Export buttons to the Map at Zone window.

Settings:
- **MaZ Import/Export:** shows or hides the two buttons

*Credits: a new version of the [MazIO](https://github.com/stellar-demesne/Trimps-QWUI) browser add-on by Quia and stellar-demesne. Rebuilt from scratch.*

### [Nightshade](Nightshade/nightshade.js) <a href="https://github.com/UltraJohn/Trimps-mods/releases/latest/download/nightshade.js"><img src="images/download.svg" height="26" align="absmiddle" alt="Download Nightshade"></a>

A dark theme for the whole game.

<a href="Nightshade/screenshots/nightshade.png"><img src="Nightshade/screenshots/nightshade.png" width="450" alt="Trimps with the Nightshade theme"></a>

Settings:
- **Theme:** the game's own button in Settings > General. Click it until it shows Nightshade

### [Perkalator](Perkalator/perkalator.js) <a href="https://github.com/UltraJohn/Trimps-mods/releases/latest/download/perkalator.js"><img src="images/download.svg" height="26" align="absmiddle" alt="Download Perkalator"></a>

Adds an Optimize button to the Portal and View Perks windows that works out the best perks for you.

Features:
- Uses Perky in Universe 1 and Surky in Universe 2
- Presets for normal runs, challenges, respecs and feats

Settings:
- **Perk Optimizer:** shows or hides the preset list and the Optimize button
- **Perk Change Colors:** shows perk levels going up in green and going down in red while you change perks

*Credits: [Perky](https://github.com/Grimy/Grimy.github.io) by Grimy and Surky by surströmming, both as adapted in [SadAugust's AutoTrimps](https://github.com/SadAugust/AutoTrimps).*

### [RunetrinketInfo](RunetrinketInfo/runetrinket-info.js) <a href="https://github.com/UltraJohn/Trimps-mods/releases/latest/download/runetrinket-info.js"><img src="images/download.svg" height="26" align="absmiddle" alt="Download RunetrinketInfo"></a>

Shows your Runetrinkets in a small box on the Wood panel. Universe 2 only, once you have the Observation perk.

Features:
- Your Runetrinkets and their cap
- Hover for the bonus they give, the chance to find one and the guaranteed ones
- Estimates how many a run will bring, and how many runs until you reach the cap

Settings:
- **Runetrinket Info:** shows or hides the box

*Credits: a new version of the [Runetrinket Counter](https://github.com/stellar-demesne/Trimps-RunetrinketCounter) browser add-on by stellar-demesne. Rebuilt from scratch.*

### [SeedsInfo](SeedsInfo/seeds-info.js) <a href="https://github.com/UltraJohn/Trimps-mods/releases/latest/download/seeds-info.js"><img src="images/download.svg" height="26" align="absmiddle" alt="Download SeedsInfo"></a>

Shows the Mutated Seeds left in the current Zone, in a small box on the Metal panel. Universe 2 only, from Zone 201.

Features:
- Seeds left to win, out of the Zone's total
- Hover for a list of mutated enemies by kind, with how many are left and the Seeds they give

Settings:
- **Mutated Seed Info:** shows or hides the box

*Credits: a new version of the [Mutation Counter](https://github.com/stellar-demesne/Trimps-MutationCounter) browser add-on by stellar-demesne. Rebuilt from scratch.*

### [Spirelight](Spirelight/spirelight.js) <a href="https://github.com/UltraJohn/Trimps-mods/releases/latest/download/spirelight.js"><img src="images/download.svg" height="26" align="absmiddle" alt="Download Spirelight"></a>

Makes a Spire look like one. It only changes the look, and each part has its own setting.

<a href="Spirelight/screenshots/spirelight-full.png"><img src="Spirelight/screenshots/spirelight.png" width="450" alt="The World grid in a Spire, with a stone border and lit torches"></a>

Settings:
- **Spire Border:** stone wall, tower, turrets, arcane frame, glow or off
- **Torches:** two per row on the border, which light when you finish the row
- **Stone:** the colour of the border and title: auto, grey, violet or obsidian
- **Spire Title:** your row and how many groups of Trimps you have left
- **Holiday Colours:** show or hide holiday event colours on the Spire cells
- **Mark Boss:** makes the last cell red and gold

### [Toolbelt](Toolbelt/toolbelt.js) <a href="https://github.com/UltraJohn/Trimps-mods/releases/latest/download/toolbelt.js"><img src="images/download.svg" height="26" align="absmiddle" alt="Download Toolbelt"></a>

A collection of interface extras. Each one can be turned off in Settings > Mods.

Settings:

**Grid**

- **Grid Icons:** colours for the item icons: vanilla, only one-time unlocks, dimmed or bright
- **Grid Imp Icons:** icons for exotic imps and Skeletimps
- **Cache Badge:** a chest on the last cell of cache maps, in the corner or the middle
- **Cache Resource:** adds the resource the cache gives to the chest
- **Double Books:** marks prestige books that give two levels, as a pair or with x2

**Bonus Panel**

- **Bonus Panel:** a panel under the battle buttons with your exotic imp bonuses, Void Maps and more
- **Imp Click:** clicking an imp row switches between its bonus and kill count, for that row or all rows
- **Imp Count:** how kill counts are written: 134, x134 or 134 Kills
- **Void Drops:** your progress towards the next Void Map drop, and the chances
- **Essence Left:** the Dark Essence left in the Zone, in the panel and optionally on the Scryer button

**Under the Grid**

- **Nature Forecast:** the upcoming Nature empowerments
- **Heirloom Swap:** your carried Shields and Staffs, with one click to equip. A second setting puts them on one or two lines
- **Story Button:** lists the story so far
- **Presimpt Box:** what the next Presimpt gives, during the Snowy event
- **Active Challenge:** your challenge and its progress, under the grid or beside it

**Upgrades & Popups**

- **Heirloom List:** lists every Heirloom that dropped while the popup was open, compact or detailed
- **Prestige Warnings:** marks prestiges that start weaker than your current equipment
- **New Upgrades:** AutoUpgrade waits for you to buy new upgrades yourself the first time, or buys everything
- **Best Housing:** highlights the best housing to buy. Hidden while AutoStructure is on, unless you set it to On

**Keys & Mouse**

- **Mod Hotkeys:** Q, W, E and R pick map presets
- **Right-Click:** right-click a job to fire workers, or a perk to remove levels
- **Shift for Max:** hold Shift to buy Max
- **Alt for Custom:** hold left Alt to buy your Custom amount

*Credits: the idea for Void Drops comes from the [Void Map Clarifier](https://github.com/stellar-demesne/Trimps-VoidMapClarifier) browser add-on by stellar-demesne. Rebuilt from scratch.*

## Gameplay changes

These change how the game itself plays.

### [Bone Ledger](Bone%20Ledger/bone-ledger.js) <a href="https://github.com/UltraJohn/Trimps-mods/releases/latest/download/bone-ledger.js"><img src="images/download.svg" height="26" align="absmiddle" alt="Download Bone Ledger"></a>

Helps new saves catch up on early bones, and stops Skeletimp time going to waste.

Settings:
- **Fast Skeletimps:** one every 10 minutes instead of 45 (35 with the talent), for the first 500 bones.
- **Skeletimp Banking:** time spent in maps or slow Zones banks up to 6 Skeletimps, which appear in later Zones
