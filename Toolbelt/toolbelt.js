// Trimps – Toolbelt 2.17.0 (Steam mod, formerly Nice Features)
//
// Steam port of the old "Trimps Visual Overhaul" userscript:
//  * Icons on the enemy grid showing where exotic imps (Magnimp, Goblimp, Chronoimp…) and
//    bone drops (Skeletimps) are in the current Zone or map. Hover a cell to see its enemy.
//  * A small panel under the battle buttons with your exotic imp bonuses, Blacksmithery zone,
//    Radortle (Universe 2), Void Map drops and Void Maps. Each row is the grid icon + value; hover it for details.
//    Each row waits for its unlock (an imp once bought from the Bone Trader, the Void Map rows once your
//    first Void Map drops), and the panel stays hidden until it has a row, so a fresh save shows none of it.
//    The Void Map drop row (Settings > Mods, on by default) shows the cells cleared since your last
//    Void Map over the average cells between drops with your setup; a left click switches it to the
//    cells left in the drop cooldown, then the chance per cell once drops can happen. Its tooltip has the cooldown, the
//    chance on the next cell, the cells to expect, what a better shield, no shield or Golden Void would
//    change, the next Bone Void Maps duplicate and the Void Maps found this run.
//    It replaces the old standalone VoidsInfo mod. It copies the game's drop formula from checkVoidMap, so it turns off with a warning if a Trimps update changes that function.
//    The idea comes from the VoidsInfo browser add-on (Void Map Clarifier) by stellar-demesne; none of
//    its code is used.
//    Left click a Magnimp, Venimp or Whipimp row to switch it between the bonus, the kill count and
//    both (Shift + click switches all three); the tooltip shows what the row hides. A green +N after
//    an imp row is how many of that imp are still ahead in the current Zone, and the value glows
//    when you kill one.
//    From Zone 181 (once you have cleared 180, which unlocks Masteries) a Dark Essence row shows the essence
//    left in the Zone and, in green, how many enemies hold it: the game's own count from the Scryer tooltip,
//    never which enemies. Settings > Mods can also put the number of drops on the Scryer button, or turn it
//    off. It fades at 0 and goes away once you need no more essence for Masteries.
//  * A strip under the grid with:
//      - the coming Nature empowerments (Universe 1 from Z236), with "More" for the next 100 Zones
//      - your carried Shields and Staffs: click one to equip it, hover for its mods. Both on one line
//        by default; Settings > Mods can put them on two lines
//      - "Story so far": every story message up to your highest Zone, newest first (from your first
//        Portal, with the challenge bar)
//      - during the Snowy event (Dec 15 to Jan 15), a Presimpt box under Story (Settings > Mods, on
//        by default): what the next Presimpt gives (the game rolls it when you open the one before)
//        and the time until a Presimpt can give a bone again (30 real minutes after the last one)
//  * Active challenge (Settings > Mods, Strip by default): the challenge you are running, on the main
//    screen, from your first Portal. Strip: a bar on the first line of the strip, next to Story, with the Zone that completes
//    the challenge and the map to clear there, if it ends on one (a Daily shows its bonus); it reads "No active
//    challenge." when none is running, so the strip never shifts. A C²/C³ shows your best Zone, what
//    abandoning now adds to the C²/C³ bonus (+1% (9%), the game's own portal sums), and a bar to the next
//    Zone that adds more. Side: a line in the Zone box left of the grid (a C²/C³ adds the gain and the bar
//    under it). Hover either for the challenge description (a C²/C³ also gets the sums). Off hides both.
//  * Map preset hotkeys: Q, W, E, R pick presets 1–4 while the map screen is open. (In that screen
//    they replace the game's own E shortcut.) Follows the game's Hotkeys setting.
//  * Shift for Max and Alt for Custom (Settings > Mods, on by default): while Shift is held, the
//    buy amount is Max, while the left Alt key is held your Custom amount (buy tabs, and the perk
//    tabs in the portal and View Perks); the key pressed last wins, letting go switches back.
//  * Map rewards on the map grid:
//      - Cache Badge (Settings > Mods, Corner by default): on a map with a cache modifier (Large, Huge,
//        Small or Large Savory, Wooden, Metal or Research Cache), a chest on the final cell, where the
//        cache pays out: in its top-left corner (Corner) or next to its item (Middle). Colored by its
//        resource (green for a random one, gold for a Huge Cache). Cache Resource (on by default) adds
//        a small resource icon on the chest's corner. Hover the cell for the cache.
//      - Double Books (Settings > Mods, Pair by default): with Scientist IV (Microchip 4 in
//        Universe 2) a prestige book gives two levels most of the time. Those books show as two books
//        side by side (Pair), or as a book with x2 (x2 mode). Both books of a Prestigious map are marked
//        on their own. It copies the game's rule from fight, so it turns off with a warning if a Trimps
//        update changes that function.
//  * Colored item icons on the grid, with a "Grid Icons" button in Settings > Mods that cycles:
//      - Vanilla: the game's own icons
//      - Unlocks (default): only the one-time unlocks (equipment, books, unique maps, buildings)
//        are colored
//      - Dimmed: one-time unlocks bright, repeating drops (food, wood, metal, gems, fragments,
//        Battle Territory Bonus) colored but faded
//      - Bright: every drop in its own color
//  * Prestige warnings (Settings > Mods, on by default) on equipment prestige upgrades you can
//    afford, when the next tier's level 1 is weaker than your current item:
//      - orange outline: you have the metal (wood for Supershield) to buy back past it right away
//      - orange fill: you can't buy back past it yet
//    A corner number shows the levels the next tier needs to pass the current item, and the
//    upgrade's tooltip gets a line with the total cost. Upgrades stronger even at level 1 are unchanged.
//  * New upgrades (Settings > Mods, Wait by default): in a Zone you have never cleared, AutoUpgrade leaves an
//    upgrade alone until you have bought it once this run, so new ones are not bought before you see them.
//    A yellow outline and a line in the tooltip show what is waiting. Prestiges are AutoPrestige's, so they
//    don't wait. Nothing is recorded: your highest Zone is always one behind while you are in new Zones.
//    Unique map upgrades (Bounty) don't wait if your last portal was at or past the map's level.
//  * Housing highlight (Settings > Mods, No Auto by default): the housing building with the lowest cost
//    per Trimp gets the same highlight as the game's Highlight Equipment. Compared by gems per Trimp
//    once gem housing is unlocked, by food per Trimp before that. No Auto hides it while
//    AutoStructure is on; On always shows it.
//  * Heirloom drops list (Settings > Mods: Heirloom List, Compact by default): the game's "You Found an Heirloom!"
//    popup shows only the newest drop. When more drop while it's open (Void Maps in a row), the
//    earlier ones are listed under it, newest first; hover one for its full tooltip. Follows the
//    game's Heirloom popup setting (Pop Highest Heirloom lists only top-tier drops) and clears when
//    the popup closes. Compact puts the mods on one line, Detailed on their own line, Off hides it.
//  * Right-click to remove (Settings > Mods, on by default): right-click a job to fire workers, or a
//    perk in the portal or View Perks to remove levels, without switching to Fire or Remove. Uses
//    your buy amount (so Shift for Max and Alt for Custom work too) and the game's own Fire and
//    Remove, with the same limits and confirmations.
//  * Settings > Mods also has an on/off toggle for the grid imp icons, the bonus panel, each part of
//    the strip under the grid (Nature, heirlooms, story, Presimpts) and the hotkeys (all on by default).
//  * The settings are in the Toolbelt box of Settings > Mods, which the Trimps Mod Loader
//    (mods.js) adds, and are kept in your save like the game's own settings. With loader 1.4.0 or
//    later they are grouped (Grid, Bonus Panel, Under the Grid, Upgrades & Popups, Keys & Mouse), and
//    the Bonus Panel and Heirloom Swap layout settings hide while the panel or Heirloom Swap is off.
//
// Works with any theme (matches Nightshade when it's on).
//
// The game files are never changed. At runtime seven game functions are wrapped (the wrapper
// calls the game's original, then adds one step): drawGrid (put the grid icons back after each
// redraw), mapsSwitch (hide the strip while the map chooser is open, and recheck the double book marks), updateButtonColor (mark
// prestige upgrades and the best housing after the game colours them) tooltip (the extra prestige line and the new upgrade line), autoBuyUpgrade (skip an upgrade that waits for you), displaySelectedHeirloom and closeHeirPopup (the heirloom drops list). Before wrapping, each
// is compared with a fingerprint of the version this mod was made for. If a Trimps update
// changed one, that part stays off and a warning names the function and its new fingerprint;
// set IGNORE_VERSION_CHECK = true below to wrap it anyway. (Without the mapsSwitch wrapper the
// strip still hides, from the once-a-second update.) The panel and strip values update once a
// second: they change in too many places in the game to hook each one.
//
// Other mods may wrap the same functions. Each wrapper here keeps the function it wrapped in
// `__original`, and the fingerprint check follows that chain back to the game's own function.
//
// Install: copy into  <Steam>\steamapps\common\Trimps\mods\  next to mods.js (the mod loader), and
// restart Trimps. Uninstall: delete or rename the file (for example to toolbelt.js.off) and restart.

(function () {
	'use strict';
	const PREFIX = 'nf';

	// true = wrap the game functions even if a Trimps update changed them (at your own risk).
	const IGNORE_VERSION_CHECK = false;

	// Fingerprints of the wrapped game functions, of checkVoidMap, whose formula the Void Map drop
	// row copies, and of fight, whose double prestige book rule the Double Books marks copy (Trimps 5.10.1).
	const FINGERPRINTS = {
		checkVoidMap: 'b5a9f088',
		fight: 'cf9acd1b',
		drawGrid: 'f59b109d',
		mapsSwitch: 'd1e6c1bd',
		updateButtonColor: '76eac7c6',
		tooltip: '6a625f44',
		autoBuyUpgrade: 'c8254604',
		displaySelectedHeirloom: '32cf1692',
		closeHeirPopup: '627615da',
	};

	/* ------------------------------------------------------------------ Styles */
	// Colours fall back to plain values when Nightshade isn't active.
	const CSS = String.raw`
.battleCell { position: relative; }
.nfCellIcon {
	position: absolute; top: 2px; right: 3px;
	font-size: 0.6em; line-height: 1; pointer-events: none;
	text-shadow: 0 0 2px #000, 0 0 3px #000;
}
.nfCellIcon.nfLasting { color: #68d391; }
.nfCellIcon.nfLoot    { color: #f6c445; }
.nfCellIcon.nfBones   { color: #ffffff; }
.cellColorBeaten .nfCellIcon { opacity: 0.35; }

/* Cache Badge: a chest on a cache map's final cell. Corner: top left, the size of the item icons (the imp
   icons use the right). Middle: next to the cell's item, like the drop icons. */
.nfCacheBadge {
	position: absolute; top: 2px; left: 3px;
	font-size: 1em; line-height: 1; white-space: nowrap; pointer-events: none;
	text-shadow: 0 0 2px #000, 0 0 3px #000;
}
/* Over the Grid Icons colors and fading, which would otherwise catch the resource icon. */
.battleCell .nfCacheBadge > span { color: inherit !important; opacity: 1 !important; text-shadow: inherit !important; }
.nfCacheBadge.nfCacheFood    { color: #fc8181; }
.nfCacheBadge.nfCacheWood    { color: #d6a35c; }
.nfCacheBadge.nfCacheMetal   { color: #a0c4e8; }
.nfCacheBadge.nfCacheScience { color: #7fd6f5; }
.nfCacheBadge.nfCacheRandom  { color: #9ae6b4; }
.nfCacheBadge.nfCacheHuge    { color: #ffd75e; font-size: 1.15em; }
.cellColorBeaten .nfCacheBadge { opacity: 0.35; }
.nfCacheBadge.nfCacheMid {
	position: static; font-size: inherit; margin-left: 0.15em;
	text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000;
}
/* Cache Resource: the resource icon small on the chest's lower-right corner, as one combined icon. */
.nfCacheBadge .nfCacheRes {
	position: absolute; right: -0.4em; bottom: -0.3em; margin: 0; font-size: 0.62em;
	text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000 !important;
}
.nfCacheBadge.nfCacheMid.nfCacheStack { position: relative; display: inline-block; margin-right: 0.35em; }
/* Double Books: a second book with a small gap (Pair), or a x2 after the book (x2). */
.battleCell .nfBook2 { margin-left: 0.12em; }
.nfX2 {
	font-size: 0.6em; font-weight: bold; line-height: 1; vertical-align: super; margin-left: 1px;
	color: #b4a7f5; text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000;
}
body.nfIcons0 .nfX2, .cellColorCurrent .nfX2, .cellColorBeaten .nfX2 { color: inherit; text-shadow: none; }

#nfPanel {
	margin: 0.4vh 2px 0;
	padding: 0.2vh 0.4vw 0.4vh;
	line-height: 1.2;
	background: var(--nt-panel-2, rgba(0, 0, 0, 0.35));
	border: 1px solid var(--nt-border, rgba(255, 255, 255, 0.15));
	border-radius: var(--nt-radius-sm, 4px);
	color: var(--nt-text, #fff);
	text-align: left;
}
.nfRow {
	display: flex; align-items: center;
	padding: 0.1vh 0; white-space: nowrap; cursor: default;
}
.nfRow > * + * { margin-left: 0.35vw; }
.nfRow + .nfRow { border-top: 1px solid var(--nt-border, rgba(255, 255, 255, 0.1)); }
.nfRow[hidden] { display: none; }
/* Hidden while none of its rows is unlocked yet (a fresh save), so no empty box is drawn. */
#nfPanel[hidden] { display: none; }
.nfIcon { width: 1.3em; text-align: center; flex: none; }
.nfValue { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.nfRow .nfIcon.nfLasting { color: #68d391; }
.nfRow .nfIcon.nfOther   { color: var(--nt-accent, #8d9bff); }
.nfRow.nfSwap { cursor: pointer; }
.nfRow.nfSwap:hover { background: rgba(255, 255, 255, 0.06); }
.nfImpLeft { flex: none; color: #68d391; font-size: 0.85em; }
.nfImpLeft:empty { display: none; }
.nfRow.nfFaded { opacity: 0.6; }
/* Essence drops left, centered on top of the Scryer button so it stays clear of the buttons beside it. */
#formation4 { position: relative; }
.nfEssBadge {
	position: absolute; z-index: 2; left: 50%; top: -0.9em; transform: translateX(-50%);
	box-sizing: border-box; min-width: 1.36em; height: 1.36em; padding: 0 0.27em;
	border-radius: 0.7em; background: #6b46c1; border: 1px solid #d6c8ff; color: #fff;
	font-size: 0.69em; font-weight: bold; line-height: 1.18em; text-align: center; pointer-events: none;
}
.nfEssBadge.nfFaded { background: #4a4a4a; border-color: #8a8a8a; color: #ccc; }
/* Kill glow: starts green and fades back to the normal text (no end keyframe, so it returns to
   whatever color the theme gives the panel). Flip: a short slide-in when a click swaps the row. */
@keyframes nfPulse { 0%, 25% { color: #68d391; text-shadow: 0 0 4px #68d391, 0 0 8px rgba(104, 211, 145, 0.7); } }
.nfValue.nfPulse { animation: nfPulse 1.5s ease-out; }
@keyframes nfFlip { 0% { opacity: 0.2; transform: translateY(3px); } }
.nfValue.nfFlip { display: inline-block; animation: nfFlip 0.18s ease-out; }

/* Strip under the grid. No flex gap anywhere: the Steam build runs Chromium 69 (NW.js 0.33), which only
   supports gap in grid layouts, so flex spacing uses margins. */
/* Dense placement: each part takes the first free cell of its column, so a hidden part (not unlocked
   yet, or turned off) leaves no empty row and the rest move up. */
#nfStrip {
	display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-auto-flow: row dense; gap: 0.5vh 0.6vw;
	margin: 0.6vh 0.4vw 0; color: var(--nt-text, #fff);
}
/* Nature and heirlooms take the first free rows of column 1, so without Nature the heirlooms sit
   next to the Story button instead of leaving an empty row. */
#nfNature { grid-column: 1; }
/* Shields and Staffs share one line (wrapping if it is too narrow), or take a line each. */
#nfHeirlooms { grid-column: 1; }
body.nfHeirTwoLines #nfHeirlooms { flex-direction: column; align-items: flex-start; }
#nfStoryBtn { grid-row: 1; grid-column: 2; align-self: start; }
#nfStrip[hidden], #nfStrip [hidden] { display: none !important; }
.nfStripRow { display: flex; align-items: center; flex-wrap: wrap; }
#nfStrip .btn { padding: 0.2vh 0.7vw; margin: 0; font-size: inherit; line-height: 1.3; }
#nfStrip .nfStripRow > * { margin: 0.2vh 0.4vw 0.2vh 0; }
.nfStripLabel { color: var(--nt-muted, #ccc); }
.nfStoryPill {
	display: inline-flex; align-items: center; padding: 0.1vh 0.7vw;
	border-radius: 999px; border: 1px solid #b4a7f5; background: rgba(180, 167, 245, 0.16);
	color: #ece8ff; white-space: nowrap; cursor: pointer;
	transition: background-color .12s ease;
}
.nfStoryPill:hover { background: rgba(180, 167, 245, 0.30); }
.nfStoryPill .glyphicon { color: #b4a7f5; margin-right: 0.35em; }
/* Presimpt box: under the Story button, in the yellow of the loot icons. Only during the Snowy event. */
#nfPresimpt {
	grid-row: span 2; grid-column: 2; align-self: start;
	padding: 0.1vh 0.5vw; border-radius: 8px; border: 1px solid rgba(246, 196, 69, 0.55);
	background: rgba(246, 196, 69, 0.15); color: #fde68a;
	font-size: 0.85em; line-height: 1.5; white-space: nowrap; cursor: default;
}
#nfPresimpt .glyphicon { margin-right: 0.35em; }
#nfPresimpt .glyphicon-gift { color: #f6c445; }
#nfPresimpt .glyphicon-italic { color: #fff; }
.nfArrow { color: var(--nt-dim, #999); }

.nfNat {
	display: inline-block; padding: 0.1vh 0.6vw; border-radius: 999px;
	color: #fff; text-shadow: 0 0 2px rgba(0, 0, 0, 0.6); white-space: nowrap;
}
.nfNatPoison { background: #2f855a; }
.nfNatWind   { background: #2b6cb0; }
.nfNatIce    { background: #90cdf4; color: #1a202c; text-shadow: none; }
.nfNat.nfNow { box-shadow: 0 0 0 2px var(--nt-text, #fff); }
.nfNatList { display: flex; flex-wrap: wrap; margin-top: 4px; }
.nfNatList > * { margin: 0 6px 6px 0; }

/* Heirlooms: one pill per type, like the Nature chips. The pill has its own dark fill, so it reads the
   same on every theme; the equipped heirloom gets a white ring. */
.nfHeirGroup {
	display: inline-flex; align-items: center; padding: 0.1vh 0.3vw 0.1vh 0.7vw;
	border-radius: 999px; border: 1px solid rgba(255, 255, 255, 0.15); background: rgba(0, 0, 0, 0.45);
	white-space: nowrap;
}
.nfHeirGroup > * + * { margin-left: 0.15vw; }
/* Every label holds all label words stacked in one grid cell (only its own visible), so all labels
   are as wide as the longest word and the heirlooms after them line up. */
.nfHeirLabel { display: inline-grid; color: #e6e6e6; margin-right: 0.3vw; }
.nfHeirLabel > span { grid-area: 1 / 1; }
.nfHeirLabel > .nfHeirLabelGhost { visibility: hidden; }
.nfHeir {
	display: inline-flex; align-items: center; justify-content: center;
	width: 1.5em; height: 1.5em; cursor: pointer; border-radius: 50%;
	transition: background-color .12s ease;
}
.nfHeir:hover { background: rgba(255, 255, 255, 0.14); }
.nfHeir.nfEquipped { cursor: default; background: rgba(255, 255, 255, 0.16); box-shadow: 0 0 0 1px #fff; }
/* Under Nightshade: lighter versions of the darker rarity colors, so they stay readable on the dark pill.
   Other themes keep the game's own rarity colors. */
body.nfNightshade .nfHeir.heirloomRare1 { color: #5fcf5f; }
body.nfNightshade .nfHeir.heirloomRare2 { color: #8c8cff; }
body.nfNightshade .nfHeir.heirloomRare3 { color: #d77ad7; }
body.nfNightshade .nfHeir.heirloomRare5 { color: #ff7a7a; }
body.nfNightshade .nfHeir.heirloomRare7 { color: #ff7043; }
body.nfNightshade .nfHeir.heirloomRare8 { color: #4cc94c; }
body.nfNightshade .nfHeir.heirloomRare9 { color: #9d86ff; }
body.nfNightshade .nfHeir.heirloomRare11 { color: #4fb3f0; }

/* Heirloom drops list: inside the game's "You Found an Heirloom!" popup, under the big heirloom.
   Spacing uses margins, not flex gap: the Steam app runs Chromium 69, which has no gap for flexbox. */
#nfHeirDrops { border-top: 0.15vw solid #444; font-size: 1.05vw; text-align: left; }
.nfDropsHead { padding: 0.2vw 0.7vw; background: #262626; color: #bbb; font-size: 0.95vw; }
.nfDropsList { max-height: 13vw; overflow-y: auto; }
.nfDrop { display: flex; align-items: center; padding: 0.3vw 0.7vw; border-top: 1px solid #222; }
.nfDrop:first-child { border-top: 0; }
.nfDrop:hover { background: #1d1d1d; }
.nfDrop.nfGone { opacity: 0.45; }
.nfDropIcon { flex: 0 0 1.6vw; margin-right: 0.7vw; text-align: center; font-size: 1.3vw; }
.nfDropBody { flex: 1 1 auto; min-width: 0; display: flex; align-items: baseline; }
.nfDropName { flex: 0 0 auto; margin-right: 0.7vw; font-weight: bold; }
.nfDropMods { flex: 1 1 auto; min-width: 0; color: #999; font-size: 0.85vw; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
body.nfHeirDropsDetailed .nfDrop { align-items: flex-start; }
body.nfHeirDropsDetailed .nfDropBody { display: block; }
body.nfHeirDropsDetailed .nfDropName { margin-right: 0; }
body.nfHeirDropsDetailed .nfDropMods { display: block; white-space: normal; margin-top: 0.15vw; }
/* Glow effects off. Under Nightshade the dark rarity colours are brightened for small text (as in the
   heirloom strip); other themes keep the game's own colours. */
.nfDrop [class*="heirloomRare"] { text-shadow: none; animation: none; }
body.nfNightshade .nfDrop .heirloomRare1 { color: #5fcf5f; }
body.nfNightshade .nfDrop .heirloomRare2 { color: #8c8cff; }
body.nfNightshade .nfDrop .heirloomRare3 { color: #d77ad7; }
body.nfNightshade .nfDrop .heirloomRare5 { color: #ff7a7a; }
body.nfNightshade .nfDrop .heirloomRare7 { color: #ff7043; }
body.nfNightshade .nfDrop .heirloomRare8 { color: #4cc94c; }
body.nfNightshade .nfDrop .heirloomRare9 { color: #9d86ff; }
body.nfNightshade .nfDrop .heirloomRare11 { color: #4fb3f0; }

/* Active challenge, Strip mode: a pill on the first line of the strip, beside Story and as tall as it.
   It stays there (No active challenge.) when nothing is running, so the rows under it never move.
   Both wait for your first Portal (nfPrePortal), since no challenge can run before it.
   Orange for a Challenge²/³, blue for a normal challenge, green for a Daily. */
#nfChallenge {
	grid-row: 1; grid-column: 1; align-self: start; min-width: 0;
	display: flex; align-items: center; padding: 0.1vh 0.7vw; overflow: hidden; white-space: nowrap;
	border-radius: 999px; border: 1px solid #e0a243;
	background: linear-gradient(90deg, rgba(224, 162, 67, 0.35), rgba(224, 162, 67, 0.08));
	color: #fff; cursor: default;
}
body.nfNoStory #nfChallenge { grid-column: 1 / -1; }
#nfChallenge > * + * { margin-left: 0.5vw; }
.nfChallTag {
	flex: none; padding: 0 0.45vw; border-radius: 999px; line-height: 1.2;
	background: #e0a243; color: #1a1a1a; font-weight: bold;
}
.nfChallName { flex: none; font-weight: bold; }
/* Gives up its room before the right side does, so the C² gain stays whole (the hover lists the parts). */
.nfChallParts { flex: 0 1000 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; color: #ddd; }
/* Shrinks last, with an ellipsis, so a long map name in the goal cannot push the bar out of shape. */
#nfChallenge .nfChallRight { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; margin-left: auto; padding-left: 0.5vw; color: #ddd; }
#nfChallenge .nfChallGain { flex: none; margin-left: 0.25vw; color: #ddd; }
#nfChallenge.nfChallReg { border-color: #4fb3f0; background: linear-gradient(90deg, rgba(79, 179, 240, 0.32), rgba(79, 179, 240, 0.08)); }
#nfChallenge.nfChallDaily { border-color: #68d391; background: linear-gradient(90deg, rgba(104, 211, 145, 0.32), rgba(104, 211, 145, 0.08)); }
/* Same dark fill as the heirloom pills, so it reads the same on every theme. */
#nfChallenge.nfChallNone { border-color: rgba(255, 255, 255, 0.15); background: rgba(0, 0, 0, 0.45); }
.nfChallNone .nfChallName { font-weight: normal; color: #cfcfcf; }
/* Side mode: one line in the Zone box left of the grid, under the Zone name and Map Bonus. */
#nfChallSide { display: block; margin-top: 2px; font-size: 0.75vw; font-weight: bold; color: #ffcf85; cursor: default; }
#nfChallSide[hidden] { display: none; }
/* C²/C³: what abandoning now adds, and a bar to the next Zone that adds more.
   Green when it adds (or past the best), grey under a best, orange before the first reward. */
.nfGainUp { color: #7ee08f; font-weight: bold; }
.nfGainBelow, .nfGainPast { color: #aaa; }
.nfGainWait { color: #f0a868; }
.nfChallBar { flex: none; display: inline-block; width: 3.6vw; height: 0.6vh; min-height: 4px; border-radius: 3px; background: rgba(255, 255, 255, 0.15); overflow: hidden; }
.nfChallBar i { display: block; height: 100%; background: #7ee08f; }
.nfChallBar.nfGainBelow i { background: #9a9a9a; }
.nfChallBar.nfGainWait i { background: #f0a868; }
#nfChallenge .nfChallNext { flex: none; color: #aaa; }
/* The abandon button: a round ✕ (✓ on a Daily, which it finishes), red or green on hover. */
.nfAbandon {
	flex: none; display: inline-block; width: 1.35em; height: 1.35em; line-height: 1.35em; text-align: center;
	border-radius: 50%; background: rgba(0, 0, 0, 0.35); color: #fff; cursor: pointer; transition: background-color .12s ease;
}
.nfAbandon .glyphicon { top: 0; font-size: 0.72em; line-height: inherit; vertical-align: top; }
.nfAbandon:hover { background: #d43f4f; }
.nfAbandon.nfFinish:hover { background: #23955f; }
#nfChallenge .nfAbandon { margin-right: -0.45vw; }
#nfChallSide .nfAbandon { margin-left: 0.4em; }
#nfChallSide .nfChallSub { display: block; font-size: 0.65vw; }
#nfChallSide .nfChallBarRow { display: block; text-align: center; margin-top: 2px; }
#nfChallSide .nfChallBar { width: 5vw; }
#nfChallSide.nfChallReg { color: #8fd0f7; }
#nfChallSide.nfChallDaily { color: #8ee6ad; }

/* Mods tab on/off settings */
body.nfNoImpIcons .nfCellIcon, body.nfNoPanel #nfPanel,
body.nfNoNature #nfNature, body.nfNoHeirSwap #nfHeirlooms, body.nfNoStory #nfStoryBtn, body.nfNoHeirDrops #nfHeirDrops,
body.nfNoChallBar #nfChallenge, body.nfNoPresimpt #nfPresimpt,
body.nfPrePortal #nfChallenge, body.nfPrePortal #nfStoryBtn, body.nfPrePortal #nfChallSide,
body.nfNoNature.nfNoHeirSwap.nfNoStory.nfNoChallBar.nfNoPresimpt #nfStrip { display: none !important; }

/* Prestige warnings. --nt-shadow-sm only exists in Nightshade; elsewhere the fallback is no shadow. */
/* A border and inner shadow, not an outline: Steam's Chromium draws outlines with square corners. */
.thing.upgradeThing.nfWaits, .thing.upgradeThing.nfWaits:hover {
	border-color: #f6c445 !important;
	box-shadow: inset 0 0 0 1px #f6c445, var(--nt-shadow-sm, 0 0 0 transparent);
}
.nfWaitTip { margin-top: 0.7em; font-weight: bold; }
.upgradeThing.nfPrestigeFill, .upgradeThing.nfPrestigeLine { position: relative; }
.nfPrestigeFill.thingColorCanAfford {
	background: #8a4210 !important; border-color: #f6a25a !important; color: #fff !important;
	box-shadow: inset 3px 0 0 #ffc08a, var(--nt-shadow-sm, 0 0 0 transparent);
}
.thing.nfPrestigeFill.thingColorCanAfford:hover, .thing.nfPrestigeFill.thingColorCanAfford:active { background: #9c4d16 !important; }
.nfPrestigeLine.thingColorCanAfford {
	border-color: #f6a25a !important;
	box-shadow: inset 3px 0 0 #f6a25a, inset 0 0 0 1px #f6a25a, var(--nt-shadow-sm, 0 0 0 transparent);
}
.nfNeed {
	position: absolute; top: 2px; right: 3px; pointer-events: none;
	padding: 0 5px; border-radius: 8px; line-height: 1.3;
	background: #f6a25a; color: #1a1a1a;
}
.nfTipLine { margin-top: 0.5em; }
/* Label: value tooltips (Void Map Drops). A gap row starts each group. */
.nfTipTable { border-collapse: collapse; }
.nfTipTable td { padding: 0.1em 0; vertical-align: top; }
.nfTipTable td:first-child { padding-right: 1em; white-space: nowrap; }
.nfTipTable tr.nfTipGap td { padding-top: 0.7em; }
.nfTipNote { margin: 0.7em 0 0; opacity: 0.7; }

/* Story popup */
.nfStory { text-align: left; }
.nfStoryBar { display: flex; align-items: center; margin-bottom: 6px; color: var(--nt-muted, #ccc); }
.nfStoryCount { flex: 1 1 auto; margin-right: 0.6em; }
.nfStorySeg { display: inline-flex; border: 1px solid #b4a7f5; border-radius: 999px; overflow: hidden; }
.nfStorySeg span { padding: 0 0.8em; cursor: pointer; color: #ece8ff; }
.nfStorySeg span:hover { background: rgba(180, 167, 245, 0.18); }
.nfStorySeg span.nfOn { background: rgba(180, 167, 245, 0.35); }
.nfStoryList { max-height: 50vh; overflow-y: auto; padding-right: 6px; }
.nfStoryGroup {
	position: sticky; top: 0; z-index: 1; padding: 3px 0; margin-top: 4px;
	background: var(--nt-tip, #222); color: #b4a7f5; border-bottom: 1px solid rgba(180, 167, 245, 0.45);
}
.nfStoryEntry {
	display: grid; grid-template-columns: 4.2em 1fr; gap: 0.8em; padding: 6px 2px;
	border-bottom: 1px solid var(--nt-border, rgba(255, 255, 255, 0.12));
}
.nfStoryEntry:last-child { border-bottom: 0; }
.nfStoryZone {
	justify-self: start; align-self: start; padding: 0 0.5em; white-space: nowrap;
	border-radius: 999px; border: 1px solid rgba(180, 167, 245, 0.6); background: rgba(180, 167, 245, 0.16); color: #ece8ff;
}
.nfStoryText { line-height: 1.4; }

/* Light variants for the game's own themes (classes set by applyThemeClasses). */
body.nfLightStrip .nfStripLabel { color: #1a202c; }
body.nfLightStrip .nfStoryPill { background: #5b4bc4; border-color: #4535a8; color: #fff; }
body.nfLightStrip .nfStoryPill:hover { background: #4c3db3; }
body.nfLightStrip .nfStoryPill .glyphicon { color: #e4defd; }
body.nfLightStrip #nfPresimpt { background: #b8860b; border-color: #8a6508; color: #fff; }
body.nfLightStrip #nfPresimpt .glyphicon-gift { color: #fff1c2; }
body.nfLightStrip #nfChallenge { background: #b8741f; border-color: #8f5814; }
body.nfLightStrip #nfChallenge.nfChallReg { background: #2b6cb0; border-color: #1f5288; }
body.nfLightStrip #nfChallenge.nfChallDaily { background: #2f855a; border-color: #226343; }
body.nfLightStrip #nfChallenge.nfChallNone { background: rgba(0, 0, 0, 0.45); border-color: rgba(255, 255, 255, 0.15); }
body.nfLightStrip .nfChallTag { background: #fff1dc; color: #6b3f00; }
body.nfLightStrip .nfChallParts, body.nfLightStrip #nfChallenge .nfChallRight, body.nfLightStrip #nfChallenge .nfChallGain { color: #f2f2f2; }
/* The light strip is a solid fill, so the grey and orange go paler to stay readable; the gain keeps
   the same green as the dark strip, with a soft dark edge so it reads on the orange. */
body.nfLightStrip #nfChallenge .nfGainUp { text-shadow: 0 0 2px rgba(0, 0, 0, 0.7), 0 0 1px rgba(0, 0, 0, 0.7); }
body.nfLightStrip #nfChallenge .nfGainBelow, body.nfLightStrip #nfChallenge .nfGainPast, body.nfLightStrip #nfChallenge .nfChallNext { color: #f2f2f2; }
body.nfLightStrip #nfChallenge .nfGainWait { color: #ffe2c4; }
body.nfLightStrip #nfChallenge .nfChallBar { background: rgba(0, 0, 0, 0.25); }
body.nfLightTip .nfStoryBar { color: inherit; }
body.nfLightTip .nfTipTable .nfGainUp { color: #2f855a; }
body.nfLightTip .nfTipTable .nfGainBelow { color: #666; }
body.nfLightTip .nfStorySeg { border-color: #5b4bc4; }
body.nfLightTip .nfStorySeg span { color: #2d2370; }
body.nfLightTip .nfStorySeg span:hover { background: rgba(91, 75, 196, 0.15); }
body.nfLightTip .nfStorySeg span.nfOn { background: #5b4bc4; color: #fff; }
body.nfLightTip .nfStoryGroup { color: #3b2d99; border-bottom-color: rgba(69, 53, 168, 0.5); }
body.nfLightTip .nfStoryEntry { border-bottom-color: rgba(0, 0, 0, 0.15); }
body.nfLightTip .nfStoryZone { background: rgba(91, 75, 196, 0.14); border-color: rgba(69, 53, 168, 0.6); color: #2d2370; }
`;

	function injectStyle() {
		if (document.getElementById(PREFIX + 'Style')) return;
		const style = document.createElement('style');
		style.id = PREFIX + 'Style';
		style.textContent = CSS + iconColorCss();
		document.head.appendChild(style);
	}

	/* ------------------------------------------------------------------ Grid item icon colors */
	// The game draws item drops on the grid as plain icons. Resources are common, unlocks are one-time.
	const RESOURCE_ICONS = {
		'.glyphicon-apple': '#fc8181',               // Food
		'.glyphicon-tree-deciduous': '#d6a35c',      // Wood
		'.icon-cubes': '#a0c4e8',                    // Metal
		'.icon-leaf2': '#9ae6b4',                    // Food/Wood/Metal
		'.icon-diamond:not(.nfCellIcon)': '#f687b3', // Gems (Feyimp uses the same icon, but as our own corner icon)
		'.glyphicon-th': '#f6ad55',                  // Map Fragments
		'.glyphicon-gift': '#d4f56a',                // Battle Territory Bonus (more max Trimps, drops again like resources)
	};
	// Every icon in the game's worldUnlocks and mapUnlocks (Trimps 5.10.1) is in one of these groups,
	// except the Spire Metal and Colored Egg, which the game colors itself.
	const UNLOCK_ICONS = {
		'[title="New Weapon"]': '#ff8a65',
		'[title="New Armor"]': '#63b3ed',
		// Upgrades: books, plus Foreman, Meteorologists, Worshipper, Relentlessness, the Prismatic
		// shield upgrades and Coordination's Magma-zone archive.
		'.glyphicon-book, .glyphicon-user, .icon-radio2, .icon-library, .glyphicon-compressed, .icon-shield2, .icon-archive2': '#b4a7f5',
		// Unique maps: The Block, The Wall, Bionic Wonderland, Melting Point, Prismatic Palace, Dimension of Anger…
		'.glyphicon-th-large, .icon-map, .glyphicon-certificate, .glyphicon-eye-open': '#4fd1c5',
		// Buildings (and SmithFree, a free Smithy).
		'.icon-home4, .icon-home5, .icon-office, .icon-building, .glyphicon-home, .glyphicon-cog, .glyphicon-link, .glyphicon-dashboard': '#f7e7c4',
		// Bonuses and automation: Ancient Treasure, Heirloom, Keys, Egg, Portal, RoboTrimp,
		// Geneticistassist, Auspicious Presence.
		'.glyphicon-piggy-bank, .icon-archive, .icon-key4, .glyphicon-record, .glyphicon-repeat, .icon-chain, .icon-clipboard, .icon-eye4': '#f6e05e',
		// The game marks Mega/Giga upgrades purple (books, Geneticist, Gigastation, Warpstation, Formations).
		// Magenta keeps them apart from normal books. Last, so it wins over the groups above.
		'.brokenUpgrade': '#ff4fd8',
	};
	const OUTLINE = 'text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000;';

	// Setting values: 0 Vanilla, 1 Unlocks, 2 Dimmed, 3 Bright. Each is a class on <body>.
	function iconColorCss() {
		function sel(modes, icons, extra) {
			const out = [];
			modes.forEach(function (m) {
				icons.split(', ').forEach(function (icon) { out.push('body.nfIcons' + m + ' .battleCell' + (extra || '') + ' ' + icon); });
			});
			return out.join(',\n');
		}
		let css = '';
		Object.keys(UNLOCK_ICONS).forEach(function (icon) {
			css += sel([1, 2, 3], icon) + ' { color: ' + UNLOCK_ICONS[icon] + '; ' + OUTLINE + ' }\n';
		});
		Object.keys(RESOURCE_ICONS).forEach(function (icon) {
			css += sel([2, 3], icon) + ' { color: ' + RESOURCE_ICONS[icon] + '; ' + OUTLINE + ' }\n';
		});
		// Dimmed: resources faded and without the outline, except on the cell you're fighting (bright yellow).
		const res = Object.keys(RESOURCE_ICONS).join(', ');
		css += sel([2], res) + ' { opacity: 0.55; text-shadow: none; }\n';
		css += sel([2], res, '.cellColorCurrent') + ' { opacity: 1; ' + OUTLINE + ' }\n';
		return css;
	}

	/* ------------------------------------------------------------------ Settings (Mods tab) */
	// Titles are short enough to stay on one line on the settings button. Descriptions have no words
	// that match another settings tab's name (the game finds a tab's settings by text search: general,
	// layout, alerts, qol, performance, other), and no quotes or apostrophes (the game puts them inside
	// a quoted HTML attribute).
	// group and parent need Trimps Mod Loader 1.4.0 (groups under headings, a setting hidden while its
	// parent is off); older loaders ignore them and show one list.
	const OPTIONS = [
		{
			// A new key, not nfGridIcons: the values changed order so the default Unlocks is green.
			key: 'nfGridIconMode',
			group: 'Grid',
			titles: ['Grid Icons: Vanilla', 'Grid Icons: Unlocks', 'Grid Icons: Dimmed', 'Grid Icons: Bright'],
			fallback: 1,
			description: 'Colors for the item icons on the grid. '
				+ 'Vanilla: icons as the game draws them. '
				+ 'Unlocks: only the one-time unlocks (equipment, books, unique maps, buildings) are colored. '
				+ 'Dimmed: one-time unlocks bright, and repeating drops (food, wood, metal, gems, fragments, territory bonus) colored but faded. '
				+ 'Bright: every drop in its own color.',
			onToggle: function () { applyBodyClasses(); },
		},
		{
			key: 'nfImpIcons',
			group: 'Grid',
			titles: ['Grid Imp Icons: Off', 'Grid Imp Icons: On'],
			fallback: 1,
			description: 'Small corner icons on the grid for exotic imps (Magnimp, Goblimp, Chronoimp and more) and Skeletimps, '
				+ 'so you can see where they are in the Zone or map.',
			onToggle: function () { applyBodyClasses(); },
		},
		{
			key: 'nfCacheBadge',
			group: 'Grid',
			titles: ['Cache Badge: Off', 'Cache Badge: Corner', 'Cache Badge: Middle'],
			fallback: 1,
			description: 'On a map with a cache modifier, a chest on the final cell, where the cache pays out. '
				+ 'Corner: in the top-left corner of the cell. Middle: next to the item on the cell, like the drop icons. '
				+ 'It has the color of the resource the cache gives: food, wood, metal or science, '
				+ 'green for a cache that gives food, wood or metal at random, gold for a Huge Cache. Hover the cell for the cache.',
			onToggle: function () { queueGrid(); },
		},
		{
			key: 'nfCacheRes',
			group: 'Grid',
			parent: 'nfCacheBadge',
			titles: ['Cache Resource: Off', 'Cache Resource: On'],
			fallback: 1,
			description: 'A small icon of the resource on the corner of the cache chest, for caches that give one resource: food, wood, metal or science. '
				+ 'Off: only the colored chest.',
			onToggle: function () { queueGrid(); },
		},
		{
			key: 'nfDoubleBooks',
			group: 'Grid',
			titles: ['Double Books: Off', 'Double Books: Pair', 'Double Books: x2'],
			fallback: 1,
			description: 'With Scientist IV (Microchip 4 in Universe 2) most prestige books in maps give two levels instead of one. '
				+ 'This marks those books on the map grid. Pair: two book icons side by side. x2: one book with x2 after it. '
				+ 'On a Prestigious map each of its two books is marked on its own. Books that give one level, and all books in Mapology, keep one icon.',
			onToggle: function () { queueGrid(); },
		},
		{
			key: 'nfPanel',
			group: 'Bonus Panel',
			titles: ['Bonus Panel: Off', 'Bonus Panel: On'],
			fallback: 1,
			description: 'The panel under the battle buttons with your exotic imp bonuses, Blacksmithery Zone, Radortle, Void Map drops, Void Maps and Dark Essence. '
				+ 'Left click a Magnimp, Venimp or Whipimp row to switch between the bonus, the kill count and both. '
				+ 'A green +N after a row is how many of that imp are still ahead in the current Zone.',
			onToggle: function () { applyBodyClasses(); },
		},
		{
			key: 'nfImpClick',
			group: 'Bonus Panel',
			parent: 'nfPanel',
			// Defaults sit on value 1 so their buttons are green (the game colors 0 red, 1 green, 2 yellow).
			titles: ['Imp Click: All Rows', 'Imp Click: One Row'],
			fallback: 1,
			description: 'What a left click on an imp row of the bonus panel switches. '
				+ 'One Row: only the row you click. All Rows: the Magnimp, Venimp and Whipimp rows together. '
				+ 'Shift and click always switches all of them.',
			onToggle: function () {},
		},
		{
			key: 'nfImpCount',
			group: 'Bonus Panel',
			parent: 'nfPanel',
			titles: ['Imp Count: 134', 'Imp Count: x134', 'Imp Count: 134 Kills'],
			fallback: 1,
			description: 'How the bonus panel writes an imp kill count when you switch a row to it.',
			onToggle: function () { updatePanel(); },
		},
		{
			key: 'nfVoidDrops',
			group: 'Bonus Panel',
			parent: 'nfPanel',
			titles: ['Void Drops: Off', 'Void Drops: On'],
			fallback: 1,
			description: 'A bonus panel row with the cells cleared since your last Void Map, over the average cells between drops with your current shield and Golden Void. '
				+ 'Left click it to switch to a countdown of the cells left in the drop cooldown, then the chance per cell once drops can happen. '
				+ 'Hover it for the drop cooldown, the chance on the next cell, how many more cells to expect and what a better shield would change.',
			onToggle: function () { updatePanel(); },
		},
		{
			key: 'nfEssence',
			group: 'Bonus Panel',
			titles: ['Essence Left: Off', 'Essence Left: Panel', 'Essence Left: Panel + S'],
			fallback: 1,
			description: 'The Dark Essence left in your current Zone, from Zone 181 until you need no more for Masteries. '
				+ 'Panel: a bonus panel row with the essence left, and a green +N for how many enemies hold it. '
				+ 'Panel + S: also shows the number of enemies on the Scryer button. '
				+ 'It is the same count as in the Scryer tooltip, so it does not tell you which enemies.',
			onToggle: function () { updatePanel(); },
		},
		{ key: 'nfImpModeMagnimp', hidden: true, titles: ['bonus', 'count', 'both'], fallback: 0 },
		{ key: 'nfImpModeVenimp', hidden: true, titles: ['bonus', 'count', 'both'], fallback: 0 },
		{ key: 'nfImpModeWhipimp', hidden: true, titles: ['bonus', 'count', 'both'], fallback: 0 },
		{ key: 'nfVoidMode', hidden: true, titles: ['average', 'countdown'], fallback: 0 },
		{
			key: 'nfNature',
			group: 'Under the Grid',
			titles: ['Nature Forecast: Off', 'Nature Forecast: On'],
			fallback: 1,
			description: 'The coming Nature empowerments under the grid (Universe 1 from Zone 236), '
				+ 'with a More button for the next 100 Zones.',
			onToggle: function () { applyBodyClasses(); },
		},
		{
			key: 'nfHeirSwap',
			group: 'Under the Grid',
			titles: ['Heirloom Swap: Off', 'Heirloom Swap: On'],
			fallback: 1,
			description: 'Your carried Shields and Staffs under the grid: click one to equip it, hover it to see its mods.',
			onToggle: function () { applyBodyClasses(); },
		},
		{
			// A new key, not nfHeirLines: the values swapped places so the default 1 Line is green.
			key: 'nfHeirLayout',
			group: 'Under the Grid',
			parent: 'nfHeirSwap',
			titles: ['Heirloom Swap: 2 Lines', 'Heirloom Swap: 1 Line'],
			fallback: 1,
			description: 'How the Shields and Staffs under the grid are laid out. '
				+ '1 Line: both on the same line, saving space. 2 Lines: Staffs under Shields.',
			onToggle: function () { applyBodyClasses(); },
		},
		{
			key: 'nfHeirDrops',
			group: 'Upgrades & Popups',
			titles: ['Heirloom List: Off', 'Heirloom List: Compact', 'Heirloom List: Detailed'],
			fallback: 1,
			description: 'When several Heirlooms drop while the Heirloom popup is open (Void Maps in a row), '
				+ 'the earlier ones are listed under the big one, newest first; hover one to see it in full. '
				+ 'Compact: name and mods on one line. Detailed: mods on their own line. '
				+ 'Follows the Heirloom popup setting, so with Pop Highest Heirloom only the top tier drops are listed.',
			onToggle: function () { applyBodyClasses(); fitPopup(); },
		},
		{
			key: 'nfStory',
			group: 'Under the Grid',
			titles: ['Story Button: Off', 'Story Button: On'],
			fallback: 1,
			description: 'A Story so far button under the grid that lists every story message up to your highest Zone, newest first.',
			onToggle: function () { applyBodyClasses(); },
		},
		{
			key: 'nfPresimpt',
			group: 'Under the Grid',
			titles: ['Presimpt Box: Off', 'Presimpt Box: On'],
			fallback: 1,
			description: 'A small box under the Story button during the Snowy event, December 15 to January 15. '
				+ 'Top line: what the next Presimpt you open gives, which the game picks when you open the one before it. '
				+ 'Bottom line: the time until a Presimpt can give a bone again, 30 minutes of real time after the last Presimpt bone. '
				+ 'Hover it for details and the Presimpts left in the Zone.',
			onToggle: function () { applyBodyClasses(); updatePresimpt(); },
		},
		{
			key: 'nfChallenge',
			group: 'Under the Grid',
			titles: ['Active Challenge: Off', 'Active Challenge: Strip', 'Active Challenge: Side'],
			fallback: 1,
			description: 'Shows the challenge you are running on the main screen, so you can see it without opening the Portal. '
				+ 'Strip: a bar on the first line under the grid, next to the Story button, with the Zone that completes the challenge and the map to clear there if it ends on one, '
				+ 'or for a C2 or C3 your best Zone, what abandoning now would add to your C2 or C3 bonus, and a bar to the next Zone that adds more. '
				+ 'With no challenge running it reads No active challenge and keeps its place, so the strip does not move. '
				+ 'Side: a line in the Zone box left of the grid, with the gain and the bar under it for a C2 or C3. Hover either one for the challenge description. '
				+ 'The small ✕ on either one abandons the challenge (✓ finishes a Daily), with the same confirmation as in the portal.',
			onToggle: function () { applyBodyClasses(); renderChallenge(); },
		},
		{
			key: 'nfHotkeys',
			group: 'Keys & Mouse',
			titles: ['Mod Hotkeys: Off', 'Mod Hotkeys: On'],
			fallback: 1,
			description: 'Q, W, E and R pick map presets 1 to 4 while the map screen is open. '
				+ 'Only while the game Hotkeys setting is on too.',
			onToggle: function () {},
		},
		{
			key: 'nfPrestigeWarn',
			group: 'Upgrades & Popups',
			titles: ['Prestige Warnings: Off', 'Prestige Warnings: On'],
			fallback: 1,
			description: 'Marks equipment prestige upgrades you can afford when the next tier starts weaker than your current item. '
				+ 'Orange outline: you have the metal (wood for Supershield) to buy back past your current item right away. '
				+ 'Orange fill: you can not buy back past it yet. '
				+ 'The number in the corner is how many levels the next tier needs to pass your current item. '
				+ 'Upgrades that are stronger even at level 1 keep their usual color.',
			onToggle: function () { refreshPrestigeWarnings(); },
		},
		{
			key: 'nfNewUpgrades',
			group: 'Upgrades & Popups',
			titles: ['New Upgrades: Auto', 'New Upgrades: Wait'],
			fallback: 1,
			description: 'Wait: in Zones you have never cleared, AutoUpgrade leaves an upgrade for you to buy the first time, so you get to see what is new. '
				+ 'Waiting upgrades get a yellow outline, and once you buy one AutoUpgrade buys the rest of them. '
				+ 'In Zones you have cleared before it buys everything as usual. Auto: always buy everything.',
			onToggle: function () { refreshWaiting(); },
		},
		{
			key: 'nfBestHousing',
			group: 'Upgrades & Popups',
			// No Auto comes second because the game colours that value's button green.
			titles: ['Best Housing: Off', 'Best Housing: No Auto', 'Best Housing: On'],
			fallback: 1,
			description: 'Highlights the housing building that gives the most Trimps for its cost, the same way Highlight Equipment does for equipment. '
				+ 'Housing is compared by gems per Trimp once a building that costs gems is unlocked, and by food per Trimp before that. '
				+ 'No Auto hides the highlight while AutoStructure is on, since it buys housing for you. On always shows it.',
			onToggle: function () { refreshHousing(); },
		},
		// Best Housing before 2.17.0, only kept to carry a saved choice over (see moveOldHousing).
		{ key: 'nfHousing', hidden: true, titles: ['off', 'on', 'no auto', 'moved'], fallback: 3 },
		{
			key: 'nfRightClick',
			group: 'Keys & Mouse',
			titles: ['Right-Click: Off', 'Right-Click: Remove'],
			fallback: 1,
			description: 'Right-click a job to fire workers, or a perk to remove levels, without switching to Fire or Remove. '
				+ 'It uses your buy amount, and the same rules as the Fire and Remove buttons: perks can only be removed when Remove is available.',
			onToggle: function () {},
		},
		{
			key: 'nfShiftMax',
			group: 'Keys & Mouse',
			titles: ['Shift for Max: Off', 'Shift for Max: On'],
			fallback: 1,
			description: 'While you hold Shift, the buy amount switches to Max, on the buy tabs and in the portal perks, '
				+ 'so costs and amounts show what a click buys. Letting go of Shift switches back to your previous amount. '
				+ 'Max uses your Max split, the same as clicking the Max button.',
			onToggle: function () { if (optionValue('nfShiftMax') !== 1) keyUp('shift'); },
		},
		{
			key: 'nfAltCustom',
			group: 'Keys & Mouse',
			titles: ['Alt for Custom: Off', 'Alt for Custom: On'],
			fallback: 1,
			description: 'While you hold the left Alt key, the buy amount switches to your Custom amount, on the buy tabs and in the portal perks. '
				+ 'Letting go switches back to your previous amount. With Shift held as well, the key you pressed last wins.',
			onToggle: function () { if (optionValue('nfAltCustom') !== 1) { keyUp('alt'); altTooltipOff(false); } },
		},
	];

	function optionValue(key) {
		const opt = OPTIONS.find(function (o) { return o.key === key; });
		const item = game.options.menu[key];
		return item ? item.enabled : opt.fallback;
	}

	// Settings that only show or hide something work through classes on <body> (see the CSS).
	function setBodyClass(name, want) {
		if (document.body.classList.contains(name) !== want) document.body.classList.toggle(name, want);
	}
	function applyBodyClasses() {
		const mode = optionValue('nfGridIconMode');
		for (let i = 0; i < 4; i++) setBodyClass('nfIcons' + i, i === mode);
		setBodyClass('nfNoImpIcons', optionValue('nfImpIcons') !== 1);
		setBodyClass('nfNoPanel', optionValue('nfPanel') !== 1);
		setBodyClass('nfNoNature', optionValue('nfNature') !== 1);
		setBodyClass('nfNoHeirSwap', optionValue('nfHeirSwap') !== 1);
		setBodyClass('nfHeirTwoLines', optionValue('nfHeirLayout') === 0);
		setBodyClass('nfNoStory', optionValue('nfStory') !== 1);
		setBodyClass('nfNoChallBar', optionValue('nfChallenge') !== 1);
		setBodyClass('nfNoPresimpt', optionValue('nfPresimpt') !== 1 || !snowyActive());
		// The challenge bar and Story wait for the first Portal (Total Portals Used counts Universe 1 ones,
		// so it is above 0 for anyone who has been to Universe 2).
		setBodyClass('nfPrePortal', !(game.global.totalPortals > 0));
		setBodyClass('nfNoHeirDrops', optionValue('nfHeirDrops') === 0);
		setBodyClass('nfHeirDropsDetailed', optionValue('nfHeirDrops') === 2);
		applyThemeClasses();
	}

	// The game's own themes differ: Black Background, Default and Gradient have light grey popups
	// and a light area under the grid (see-through grey over the background picture); only the
	// Dark theme and Nightshade are dark there. The mod's purple designs get a darker variant there (CSS: nfLightTip,
	// nfLightStrip). Runs once a second, so a theme change is picked up within a second.
	function isLight(color) {
		const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/.exec(color || '');
		if (!m || (m[4] !== undefined && Number(m[4]) < 0.5)) return false;
		return (0.299 * m[1] + 0.587 * m[2] + 0.114 * m[3]) / 255 > 0.6;
	}
	function applyThemeClasses() {
		const tip = document.getElementById('tooltipDiv');
		setBodyClass('nfLightTip', !!tip && isLight(getComputedStyle(tip).backgroundColor));
		const theme = game.options.menu.darkTheme && game.options.menu.darkTheme.enabled;
		// Default and Gradient have a light grey battle area; Black Background's is dark grey.
		setBodyClass('nfLightStrip', theme === 1 || theme === 3);
		// Nightshade sets its --nt-* colours on :root; the heirloom colours follow it only when it is on.
		setBodyClass('nfNightshade', !!getComputedStyle(document.documentElement).getPropertyValue('--nt-pink').trim());
	}

	// Settings > Mods comes from the Trimps Mod Loader (mods.js). Without it the settings keep their
	// fallback values.
	function registerOptions() {
		if (!window.TrimpsModLoader) {
			console.warn('[Toolbelt] Trimps Mod Loader (mods.js) not found, so the settings are not in Settings > Mods.');
			return;
		}
		TrimpsModLoader.register({ name: 'Toolbelt', options: OPTIONS });
	}

	/* ------------------------------------------------------------------ Prestige warnings */
	// An equipment prestige resets the item to level 1 of the next tier. When that level is weaker than
	// the item's current total, the button gets an orange outline (you can buy back past it right away)
	// or an orange fill (you can't yet), plus a corner badge with the levels needed. Same numbers as
	// the game: the next tier's stat (as in getNextPrestigeValue), its cost (getNextPrestigeCost, which
	// is also the upgrade's own metal/wood cost) and the price multiplier (getEquipPriceMult).
	function prestigeCheck(what) {
		const upgrade = game.upgrades[what];
		const equip = upgrade && upgrade.prestiges && game.equipment[upgrade.prestiges];
		if (!equip || equip.locked) return null;
		const stat = equip.blockNow ? 'block' : (typeof equip.health !== 'undefined' ? 'health' : 'attack');
		const current = equip[stat + 'Calculated'] * equip.level;
		const perLevel = Math.round(equip[stat] * Math.pow(1.19, equip.prestige * game.global.prestige[stat] + 1));
		if (!(perLevel > 0) || perLevel >= current) return null; // stronger even at level 1
		const levels = Math.floor(current / perLevel) + 1;       // first level that passes the current total
		const res = what === 'Supershield' ? 'wood' : 'metal';
		const base = getNextPrestigeCost(what);
		const ratio = equip.cost[res][1];
		const mult = getEquipPriceMult();
		// The prestige gives level 1 for free; buy levels 2..levels, like the game prices them.
		const n = levels - 1;
		const levelCost = Math.ceil(Math.floor(base * ratio * (Math.pow(ratio, n) - 1) / (ratio - 1)) * mult);
		const total = base * mult + levelCost;
		const owned = game.resources[res].owned;
		return { item: upgrade.prestiges, levels: levels, res: res, total: total, short: total - owned, enough: owned >= total };
	}

	// Runs after the game colours an upgrade button, so it sees the game's own "can afford" class.
	function markPrestige(what) {
		const elem = document.getElementById(what);
		if (!elem) return;
		const info = optionValue('nfPrestigeWarn') === 1 && elem.classList.contains('thingColorCanAfford') ? prestigeCheck(what) : null;
		const fill = !!info && !info.enough;
		const line = !!info && info.enough;
		if (elem.classList.contains('nfPrestigeFill') !== fill) elem.classList.toggle('nfPrestigeFill', fill);
		if (elem.classList.contains('nfPrestigeLine') !== line) elem.classList.toggle('nfPrestigeLine', line);
		let badge = elem.querySelector('.nfNeed');
		if (!info) { if (badge) badge.remove(); return; }
		if (!badge) {
			badge = document.createElement('span');
			badge.className = 'nfNeed';
			elem.appendChild(badge);
		}
		const text = info.levels > 999 ? prettify(info.levels) : String(info.levels);
		if (badge.textContent !== text) badge.textContent = text;
	}

	function refreshPrestigeWarnings() {
		Object.keys(game.upgrades).forEach(function (name) {
			const u = game.upgrades[name];
			if (u.prestiges && !u.locked) markPrestige(name);
		});
	}

	/* ------------------------------------------------------------------ New upgrades */
	// The game raises your highest Zone when you clear a Zone and moves you on in the same step, so the
	// current Zone is above it exactly while you are somewhere you have never cleared.
	// Unique maps (The Wall gives Bounty) can be run at any time, so an old upgrade may turn up late. If your last
	// portal was at or past the map's level, its upgrade is not new.
	function fromOldUniqueMap(what) {
		const drop = game.mapUnlocks[what];
		if (!drop || !drop.filterUpgrade) return false;
		return game.global.mapsOwnedArray.some(function (map) {
			const place = map.noRecycle && game.mapConfig.locations[map.location];
			return !!place && [].concat(place.upgrade).indexOf(what) !== -1 && map.level <= getLastPortal();
		});
	}
	function waitsForYou(what) {
		const u = game.upgrades[what];
		return !!u && !u.prestiges && !u.isRelic && !u.done && optionValue('nfNewUpgrades') === 1
			&& game.global.world > getHighestLevelCleared() && !fromOldUniqueMap(what);
	}
	// Only upgrades AutoUpgrade would buy now: it never buys these two, and Auto No Coords skips Coordination.
	function showsWaiting(what) {
		const auto = game.global.autoUpgradesAvailable ? game.global.autoUpgrades : 0;
		return !!auto && what !== 'Gigastation' && what !== 'Shieldblock' && !(auto === 2 && what === 'Coordination') && waitsForYou(what);
	}
	function markWaiting(what) {
		const elem = document.getElementById(what);
		if (!elem) return;
		const want = waitWrapped && showsWaiting(what);
		if (elem.classList.contains('nfWaits') !== want) elem.classList.toggle('nfWaits', want);
	}
	function refreshWaiting() {
		Object.keys(game.upgrades).forEach(function (name) { if (!game.upgrades[name].locked) markWaiting(name); });
	}
	function waitingTipLine(what) {
		const text = document.getElementById('tipText');
		if (!text || !waitWrapped || game.global.lockTooltip || text.querySelector('.nfWaitTip') || !showsWaiting(what)) return;
		const line = document.createElement('div');
		line.className = 'nfWaitTip';
		line.textContent = 'New: AutoUpgrade is waiting for you to buy this once.';
		text.appendChild(line);
	}
	let waitWrapped = false;

	/* ------------------------------------------------------------------ Housing highlight */
	// Like the game's Highlight Equipment: the housing building with the lowest cost per Trimp gets the
	// game's own efficientYes class, so it looks the same as the equipment highlight in every theme.
	// Housing costs several resources, so it is compared on one: gems, the shared cost from Mansion up
	// (Hut and House drop out then), or food before any gem housing is unlocked. Prices come from the
	// game's getBuildingItemPrice; the Resourceful discount is the same for every building, so it is left out.
	function housingOn() {
		const mode = optionValue('nfBestHousing'); // 0 Off, 1 No Auto, 2 On
		if (mode === 0) return false;
		if (mode === 1) {
			const auto = game.global.universe === 2 ? game.global.autoStructureSettingU2 : game.global.autoStructureSetting;
			if (auto && auto.enabled) return false;
		}
		return true;
	}
	// A save from before 2.17.0 has its choice in nfHousing. Off stays off; the rest get No Auto, also On,
	// since that was the default and a save does not tell if it was picked.
	function moveOldHousing() {
		const old = optionValue('nfHousing');
		if (old === 3 || !window.TrimpsModLoader) return;
		TrimpsModLoader.setValue('nfBestHousing', old === 0 ? 0 : 1);
		TrimpsModLoader.setValue('nfHousing', 3);
		refreshHousing();
	}
	function housingList() {
		return Object.keys(game.buildings).filter(function (name) {
			const b = game.buildings[name];
			return !b.locked && b.increase && b.increase.what === 'trimps.max' && b.increase.by > 0;
		});
	}
	function bestHousing(list) {
		const res = list.some(function (name) { return game.buildings[name].cost.gems; }) ? 'gems' : 'food';
		let best = null;
		let bestCost = Infinity;
		let count = 0;
		list.forEach(function (name) {
			const b = game.buildings[name];
			if (!b.cost[res]) return;
			count++;
			const perTrimp = getBuildingItemPrice(b, res, false, 1) / b.increase.by;
			if (perTrimp < bestCost) { bestCost = perTrimp; best = name; }
		});
		return count > 1 ? best : null; // nothing to compare with a single building
	}
	function markHousing(name, best) {
		const elem = document.getElementById(name);
		if (!elem) return;
		const yes = name === best;
		if (elem.classList.contains('efficientYes') !== yes) elem.classList.toggle('efficientYes', yes);
	}
	// After the game colours a building button (several times a second), and when the option changes.
	function updateHousing(what) {
		const b = game.buildings[what];
		if (!b || !b.increase || b.increase.what !== 'trimps.max') return;
		markHousing(what, housingOn() ? bestHousing(housingList()) : null);
	}
	function refreshHousing() {
		const list = housingList();
		const best = housingOn() ? bestHousing(list) : null;
		list.forEach(function (name) { markHousing(name, best); });
	}

	// Extra line in the upgrade's tooltip, under the game's "Your next X will grant ..." line.
	function prestigeTipLine(what) {
		// The game ignores hovers while a popup is locked open; don't add the line to that popup.
		if (optionValue('nfPrestigeWarn') !== 1 || game.global.lockTooltip) return;
		const info = prestigeCheck(what);
		const tip = document.getElementById('tipText');
		if (!info || !tip) return;
		const line = document.createElement('div');
		line.className = 'nfTipLine';
		line.textContent = 'Toolbelt: the next ' + info.item + ' needs ' + prettify(info.levels) + ' levels to pass your current one, '
			+ prettify(info.total) + ' ' + info.res + ' including this upgrade'
			+ (info.enough ? ' (you have it).' : ' (' + prettify(info.short) + ' more than you have).');
		tip.appendChild(line);
	}

	/* ------------------------------------------------------------------ Grid icons */
	// kind: lasting = permanent bonus for this run, loot = temporary/loot bonus, bones = bone drop.
	const CELL_ICONS = {
		Magnimp:       { icon: 'glyphicon glyphicon-magnet',        kind: 'nfLasting' },
		Venimp:        { icon: 'glyphicon glyphicon-baby-formula',  kind: 'nfLasting' },
		Whipimp:       { icon: 'icomoon icon-area-graph',           kind: 'nfLasting' },
		Tauntimp:      { icon: 'glyphicon glyphicon-tent',          kind: 'nfLasting' },
		Goblimp:       { icon: 'icomoon icon-evil',                 kind: 'nfLoot' },
		Flutimp:       { icon: 'glyphicon glyphicon-globe',         kind: 'nfLoot' },
		Jestimp:       { icon: 'icomoon icon-mask',                 kind: 'nfLoot' },
		Titimp:        { icon: 'icomoon icon-hammer',               kind: 'nfLoot' },
		Chronoimp:     { icon: 'glyphicon glyphicon-hourglass',     kind: 'nfLoot' },
		Feyimp:        { icon: 'icomoon icon-diamond',              kind: 'nfLoot' },
		Turkimp:       { icon: 'icomoon icon-birthday-cake',        kind: 'nfLoot' },
		Skeletimp:     { icon: 'glyphicon glyphicon-italic',        kind: 'nfBones' },
		Megaskeletimp: { icon: 'glyphicon glyphicon-italic',        kind: 'nfBones' },
	};

	function cellTitle(cell) {
		let title = cell.name.replace(/_/g, ' ');
		if (cell.corrupted && cell.corrupted !== 'none' && window.mutationEffects && mutationEffects[cell.corrupted]) {
			title += ' – ' + mutationEffects[cell.corrupted].title;
		}
		return title;
	}

	function decorateGrid(maps) {
		const cells = maps ? game.global.mapGridArray : game.global.gridArray;
		if (!cells) return;
		const idText = maps ? 'mapCell' : 'cell';
		for (let i = 0; i < cells.length; i++) {
			const li = document.getElementById(idText + i);
			const cell = cells[i];
			if (!li || !cell || !cell.name) continue;
			// Hover text: the game's own title (Token of…, Colored Egg) plus the enemy name, and the cache
			// on a cache map's final cell.
			const extra = maps ? mapRewards(li, cell, i, cells.length) : '';
			if (li.dataset.nfBase === undefined) li.dataset.nfBase = li.title || '';
			const title = (li.dataset.nfBase ? li.dataset.nfBase + '\n' : '') + cellTitle(cell) + extra;
			if (li.title !== title) li.title = title;
			const def = CELL_ICONS[cell.name];
			const existing = li.querySelector('.nfCellIcon');
			if (existing && (!def || existing.dataset.for !== cell.name)) existing.remove();
			if (def && (!existing || existing.dataset.for !== cell.name)) {
				const span = document.createElement('span');
				span.className = 'nfCellIcon ' + def.kind + ' ' + def.icon;
				span.dataset.for = cell.name;
				span.setAttribute('aria-hidden', 'true');
				li.appendChild(span);
			}
		}
	}

	/* ------------------------------------------------------------------ Map rewards on the grid */
	// Cache modifiers pay out when the map is completed, so the chest goes on the final cell. Resource and
	// size of each cache, from mapSpecialModifierConfig (Trimps 5.10.1); a cache added later gets a plain
	// chest in the random color.
	const CACHES = {
		lc:  { res: 'Random' },  hc:  { res: 'Random', huge: true },
		ssc: { res: 'Food' },    swc: { res: 'Wood' },  smc: { res: 'Metal' }, src: { res: 'Science' },
		lsc: { res: 'Food' },    lwc: { res: 'Wood' },  lmc: { res: 'Metal' },
	};
	const CACHE_RES_ICONS = {
		Food: 'glyphicon glyphicon-apple', Wood: 'glyphicon glyphicon-tree-deciduous',
		Metal: 'icomoon icon-cubes', Science: 'icomoon icon-lab',
	};

	// Whether killing a map cell with this prestige book gives two levels. Copied from fight (Trimps
	// 5.10.1): the book fires when its last Zone is unset or 5+ below the map level, then last goes up 5,
	// and with Scientist IV (outside Mapology) it fires once more when ceil(last / 5) is odd.
	let bookRuleOk = false;
	function bookDouble(item, mapLevel) {
		const unlock = game.mapUnlocks[item];
		if (!unlock || !unlock.prestige || typeof unlock.last !== 'number' || !game.upgrades[item]) return false;
		if (getSLevel() < 4 || challengeActive('Mapology')) return false;
		if (unlock.last && unlock.last + 5 > mapLevel) return false;
		return Math.ceil((unlock.last + 5) / 5) % 2 === 1;
	}
	// A killed book has already moved its last Zone on, so the answer from before the kill is kept
	// (by map and cell) for when the grid is drawn again.
	const bookMemo = {};

	// Adds the map reward marks to one map cell and returns the extra hover text.
	function mapRewards(li, cell, i, size) {
		const map = getCurrentMapObject();
		if (!map) return '';
		let extra = '';
		const badge = li.querySelector('.nfCacheBadge');
		if (badge) badge.remove();
		const cfg = map.bonus && window.mapSpecialModifierConfig && mapSpecialModifierConfig[map.bonus];
		if (i === size - 1 && cfg && cfg.cache) {
			const cache = CACHES[map.bonus] || { res: 'Random' };
			extra = '\n' + cfg.name + (typeof cfg.description === 'string' ? ': ' + cfg.description : '');
			const badgeMode = optionValue('nfCacheBadge'); // 1 Corner, 2 Middle
			if (badgeMode) {
				const span = document.createElement('span');
				const withRes = !!CACHE_RES_ICONS[cache.res] && optionValue('nfCacheRes') === 1;
				span.className = 'nfCacheBadge nfCache' + (cache.huge ? 'Huge' : cache.res) + (badgeMode === 2 ? ' nfCacheMid' : '')
					+ (withRes ? ' nfCacheStack' : '');
				span.setAttribute('aria-hidden', 'true');
				span.innerHTML = '<span class="icomoon icon-box"></span>'
					+ (withRes ? '<span class="nfCacheRes ' + CACHE_RES_ICONS[cache.res] + '"></span>' : '');
				li.appendChild(span);
			}
		}
		const marks = li.querySelectorAll('.nfBook2, .nfX2');
		for (let m = 0; m < marks.length; m++) marks[m].remove();
		const book = li.querySelector('.glyphicon-book');
		const mode = bookRuleOk ? optionValue('nfDoubleBooks') : 0;
		if (book && cell.special && mode) {
			const key = map.id + ':' + i;
			if (bookMemo[key] === undefined || i > game.global.lastClearedMapCell) bookMemo[key] = bookDouble(cell.special, map.level);
			if (bookMemo[key]) {
				let mark;
				if (mode === 2) {
					mark = document.createElement('span');
					mark.className = 'nfX2';
					mark.textContent = '×2';
				} else {
					mark = book.cloneNode(false);
					mark.classList.add('nfBook2');
					mark.removeAttribute('aria-label');
				}
				mark.setAttribute('aria-hidden', 'true');
				book.parentNode.insertBefore(mark, book.nextSibling);
			}
		}
		return extra;
	}

	// Runs right after each redraw (observer callbacks run before the next paint, so no flicker).
	// Adding the icons triggers the observer once more, which then finds nothing to change.
	function queueGrid() {
		try {
			decorateGrid(false);
			if (game.global.mapsActive) decorateGrid(true);
		} catch (e) { console.error('[Toolbelt]', e); }
	}

	/* ------------------------------------------------------------------ Game function wrappers */
	// FNV-1a hash of a function's source (line endings ignored), as 8 hex digits.
	function fingerprint(fn) {
		while (typeof fn === 'function' && typeof fn.__original === 'function') fn = fn.__original; // skip other mods' wrappers
		if (typeof fn !== 'function') return 'missing';
		const text = Function.prototype.toString.call(fn).replace(/\r\n?/g, '\n');
		let h = 0x811c9dc5;
		for (let i = 0; i < text.length; i++) {
			h ^= text.charCodeAt(i);
			h = Math.imul(h, 0x01000193);
		}
		return (h >>> 0).toString(16).padStart(8, '0');
	}

	// Wraps window[name] so after(result, args) runs once the game's original has. With skip(args), the
	// original is not called and the result is false when skip returns true. Returns false when
	// the function changed since this mod was made (unless IGNORE_VERSION_CHECK) or is missing.
	const changedFns = [];
	const EFFECT_WHEN_OFF = {
		drawGrid: 'grid icons are off',
		mapsSwitch: 'the strip hides up to a second late in the map screen',
		updateButtonColor: 'prestige warnings and the housing highlight are off',
		tooltip: 'the prestige line in upgrade tooltips is off',
		displaySelectedHeirloom: 'the heirloom drops list is off',
		closeHeirPopup: 'the heirloom drops list clears up to a second after the popup closes',
		checkVoidMap: 'the Void Map drop row is off',
		fight: 'the Double Books marks are off',
		autoBuyUpgrade: 'AutoUpgrade does not wait on new upgrades',
	};
	// For a game function whose formula is copied rather than wrapped: false when it changed.
	function formulaUnchanged(name) {
		const now = fingerprint(window[name]);
		if (now === FINGERPRINTS[name]) return true;
		changedFns.push({ name: name, now: now });
		console.warn('[Toolbelt] Game function ' + name + ' changed, fingerprint now ' + now);
		return IGNORE_VERSION_CHECK && now !== 'missing';
	}
	function wrap(name, after, skip) {
		const original = window[name];
		const now = fingerprint(original);
		if (now !== FINGERPRINTS[name]) {
			changedFns.push({ name: name, now: now });
			console.warn('[Toolbelt] Game function ' + name + ' changed, fingerprint now ' + now);
			if (!IGNORE_VERSION_CHECK || now === 'missing') return false;
		}
		const wrapper = function () {
			try { if (skip && skip(arguments)) return false; } catch (e) { console.error('[Toolbelt]', e); }
			const result = original.apply(this, arguments);
			try { if (after) after.call(this, result, arguments); } catch (e) { console.error('[Toolbelt]', e); }
			return result;
		};
		wrapper.__original = original;
		window[name] = wrapper;
		return true;
	}

	function warnChanged() {
		if (!changedFns.length) return;
		const list = changedFns.map(function (f) { return f.name + ' (now ' + f.now + ')'; }).join(', ');
		const effects = changedFns.map(function (f) { return EFFECT_WHEN_OFF[f.name]; }).join(', and ');
		const bar = document.createElement('div');
		bar.id = 'nfWarning';
		bar.style.cssText = 'position:fixed;top:0;left:50%;transform:translateX(-50%);z-index:100000;max-width:90vw;'
			+ 'padding:0.5em 2.2em 0.5em 1em;background:#7f1d1d;color:#fff;border:1px solid #fca5a5;border-top:0;';
		bar.textContent = IGNORE_VERSION_CHECK
			? 'Toolbelt is running although a Trimps update changed ' + list + ' (IGNORE_VERSION_CHECK is on).'
			: 'Toolbelt: a Trimps update changed ' + list + ', so ' + effects + '. '
				+ 'The mod needs an update; to run it anyway, set IGNORE_VERSION_CHECK = true in mods/toolbelt.js.';
		const close = document.createElement('span');
		close.textContent = '×';
		close.title = 'Close';
		close.style.cssText = 'position:absolute;right:0.6em;top:0.4em;cursor:pointer;';
		close.onclick = function () { bar.remove(); };
		bar.appendChild(close);
		document.body.appendChild(bar);
	}

	function watchGrids() {
		// The game redraws a grid by replacing its HTML, so put the icons back after each redraw.
		if (wrap('drawGrid', function (result, args) {
			decorateGrid(!!args[0]);
		})) queueGrid();
	}

	/* ------------------------------------------------------------------ Side panel */
	function pct(mult) { return '+' + prettify((mult - 1) * 100) + '%'; }
	function impBonus(name) { return Math.pow(1.003, game.unlocks.impCount[name] || 0); }
	function smithTalent() {
		const t = game.talents;
		if (t.blacksmith3 && t.blacksmith3.purchased) return { name: 'Blacksmithery III', part: 0.9, words: '90%' };
		if (t.blacksmith2 && t.blacksmith2.purchased) return { name: 'Blacksmithery II', part: 0.75, words: '75%' };
		if (t.blacksmith && t.blacksmith.purchased) return { name: 'Blacksmithery I', part: 0.5, words: 'half' };
		return null;
	}
	function smithZone(s) { return Math.floor((getHighestLevelCleared(false, true) + 1) * s.part); }
	function radortleLevel() {
		return Fluffy.isRewardActive('radortle2') ? game.global.highestRadonLevelCleared + 1 : game.global.lastRadonPortal;
	}

	// --- Void Map drops (from the old standalone VoidsInfo mod)
	// How the game drops Void Maps (checkVoidMap): after your first portal, every cell you clear counts
	// up a cell counter. Nothing can drop until it passes a cooldown of 1000 cells (+13 per Zone of your
	// recent best above Z80, counted up to Z200), lowered by the shield's Void Map Drop Chance and by
	// Golden Void. Past the cooldown the chance grows by 0.002% every 10 cells. A drop resets the counter.
	// These are the same sums, read only. The formula is copied, so checkVoidMap has a fingerprint too.
	let voidFormulaOk = true;

	// The Zone the cooldown is based on, as checkVoidMap works it out (capped at 200).
	function voidCooldownZone() {
		let max = getVoidMaxLevel();
		const last = getLastPortal();
		if (last != -1 && (max - last) < 25) max = last;
		if (max > 200) max = 200;
		return max;
	}
	// Cells before Void Maps can drop. shieldPct and golden can be swapped in for the what-ifs.
	function voidCooldown(shieldPct, golden) {
		const zone = voidCooldownZone();
		let min = (zone > 80) ? (1000 + ((zone - 80) * 13)) : 1000;
		min *= (1 - (shieldPct / 100));
		min *= (1 - golden);
		return min;
	}
	function voidNurtureBonus() {
		const n = game.challenges.Nurture;
		return (n && n.boostsActive() && n.getLevel() >= 4) ? 0.2 : 0;
	}
	function voidShieldPct() { return getHeirloomBonus('Shield', 'voidMaps'); }
	function voidGolden() { return game.goldenUpgrades.Void.currentBonus + voidNurtureBonus(); }
	// Chance of a drop on the check made while the counter reads n.
	function voidChanceAt(n, min) {
		const c = Math.floor((n - min) / 10) / 50000;
		return c < 0 ? 0 : c;
	}
	// Cells from a counter value of `from` (all earlier checks failed) until the next drop:
	// mean and the 1% / 50% / 99% points. Exact sum over the game's chance steps.
	const voidStatsCache = {};
	function voidDropStats(min, from) {
		const key = Math.round(min * 1000) + ':' + from;
		if (voidStatsCache[key]) return voidStatsCache[key];
		let survive = 1, mean = 0, n = from, p1 = null, p50 = null, p99 = null;
		while (survive > 1e-9 && n < from + 200000) {
			mean += survive;
			survive *= (1 - voidChanceAt(n, min));
			n++;
			const cells = n - from;
			if (p1 === null && survive <= 0.99) p1 = cells;
			if (p50 === null && survive <= 0.5) p50 = cells;
			if (p99 === null && survive <= 0.01) p99 = cells;
		}
		const out = { mean: mean, p1: p1, p50: p50, p99: p99 };
		if (Object.keys(voidStatsCache).length > 50) for (const k in voidStatsCache) delete voidStatsCache[k];
		voidStatsCache[key] = out;
		return out;
	}
	// Best Void Map Drop Chance a shield of the equipped rarity can roll, or null if unknown.
	function voidMaxShieldPct() {
		const shield = game.global.ShieldEquipped;
		if (!shield || typeof shield.rarity !== 'number') return null;
		const mod = game.heirlooms.Shield.voidMaps;
		if (!mod || !mod.max) return null;
		const max = mod.max[shield.rarity];
		if (typeof max !== 'number') return null;
		return (typeof scaleHeirloomModUniverse === 'function') ? scaleHeirloomModUniverse('Shield', 'voidMaps', max) : max;
	}
	function voidHazardousCredit() {
		const shield = game.global.ShieldEquipped;
		if (!shield || shield.rarity < 10 || !(game.heirlooms.Shield.voidMaps.currentBonus > 0)) return null;
		return game.global.hazShieldCredit;
	}
	function voidBlocked() {
		if (game.global.totalPortals < 1) return 'Void Maps start dropping after your first portal.';
		if (game.global.universe == 2 && game.global.totalRadPortals < 1) return 'Void Maps start dropping in this universe after your first portal here.';
		if (game.global.universe == 2 && game.global.spireActive) return 'No Void Maps drop while the Spire is active in this universe.';
		return '';
	}
	function voidCells(n) { return prettify(Math.round(n)) + ' cell' + (Math.round(n) === 1 ? '' : 's'); }
	function voidPct(x) { return prettify(x * 100) + '%'; }
	// Chance per cell, in steps of 0.002%. prettify writes values under 0.005 as 2.00e-3 and rounds the
	// rest to two decimals (0.006% and 0.010% both read 0.01%), so under 1% show the exact step.
	function voidChancePct(c) {
		const pct = c * 100;
		return (pct > 0 && pct < 1 ? String(+pct.toFixed(3)) : prettify(pct)) + '%';
	}
	// Row views (a left click swaps): 0 = cells since the last drop / average cells between drops,
	// 1 = the cells left in the cooldown, then (once drops can happen) the chance per cell.
	const VOID_MODES = ['average', 'countdown'];
	let voidModeFallback = 0; // without the mod loader the view lasts until a restart
	function voidMode() {
		const item = game.options.menu.nfVoidMode;
		const v = item ? item.enabled : voidModeFallback;
		return v >= 0 && v < VOID_MODES.length ? v : 0;
	}
	function setVoidMode(v) {
		if (window.TrimpsModLoader && game.options.menu.nfVoidMode) TrimpsModLoader.setValue('nfVoidMode', v);
		else voidModeFallback = v;
	}
	// Cells left before the chance per cell rises above 0 (it needs 10 cells past the cooldown).
	function voidCooldownLeft(min) {
		return Math.max(0, Math.ceil(min + 10) - game.global.lastVoidMap);
	}
	function voidDropsValue() {
		if (voidBlocked()) return 'No drops';
		const min = voidCooldown(voidShieldPct(), voidGolden());
		const last = game.global.lastVoidMap;
		if (voidMode() === 1) {
			const left = voidCooldownLeft(min);
			return left > 0 ? prettify(left) + ' to go' : voidChancePct(voidChanceAt(last, min)) + '/cell';
		}
		return prettify(last) + ' / ' + prettify(Math.round(voidDropStats(min, 0).mean));
	}
	// The tooltip is label: value lines in groups (now, the cooldown, what-ifs and extras).
	function voidTipTable(groups) {
		let html = '<table class="nfTipTable">';
		groups.filter(function (g) { return g.length; }).forEach(function (g, i) {
			g.forEach(function (line, j) {
				html += '<tr' + (i > 0 && j === 0 ? ' class="nfTipGap"' : '') + '><td>' + line[0] + '</td><td>' + line[1] + '</td></tr>';
			});
		});
		return html + '</table>';
	}
	function voidDropsTip() {
		const why = voidBlocked();
		const shieldPct = voidShieldPct(), golden = voidGolden();
		const min = voidCooldown(shieldPct, golden);
		const last = game.global.lastVoidMap;
		const avg = voidDropStats(min, 0);
		const next = voidDropStats(min, last);
		const left = voidCooldownLeft(min);

		const now = [
			['Next drop in:', '<b>~' + voidCells(next.mean) + '</b>, 50% chance within ' + prettify(next.p50)],
			['Since last drop:', voidCells(last)],
			['Average between:', voidCells(avg.mean)],
			left > 0 ? ['Drops start in:', voidCells(left)] : ['Chance per cell:', voidChancePct(voidChanceAt(last, min))],
		];
		const parts = ['Z' + voidCooldownZone()];
		if (shieldPct) parts.push(prettify(shieldPct) + '% shield');
		if (golden) parts.push(voidPct(golden) + ' Golden Void');
		const cooldown = [['Cooldown:', voidCells(min) + ' (' + parts.join(', ') + ')']];

		const extra = [];
		const best = voidMaxShieldPct();
		if (best !== null && best > shieldPct + 0.001) {
			extra.push(['Best shield (' + prettify(best) + '%):', voidCells(voidDropStats(voidCooldown(best, golden), 0).mean) + ' average']);
		}
		const credit = voidHazardousCredit();
		if (shieldPct > 0) {
			extra.push(['No shield:', voidCells(voidDropStats(voidCooldown(0, golden), 0).mean) + ' average' + (credit !== null ? ', no guaranteed drops' : '')]);
		}
		const goldenNow = game.goldenUpgrades.Void.currentBonus;
		if (goldenNow > 0) {
			extra.push(['No Golden Void:', voidCells(voidDropStats(voidCooldown(shieldPct, golden - goldenNow), 0).mean) + ' average']);
		}
		if (credit !== null) extra.push(['Guaranteed drop:', prettify(credit) + ' / 1000 cells']);
		const dupe = voidBoneDupe();
		if (dupe) extra.push(['Bone duplicate:', dupe]);
		const owned = game.global.totalVoidMaps, cleared = game.stats.totalVoidMaps.value;
		extra.push(['This run:', prettify(owned + cleared) + ' Void Maps (' + prettify(cleared) + ' cleared, ' + prettify(owned) + ' to run)']);

		return (why ? '<p><b>' + why + '</b></p>' : '') + voidTipTable([now, cooldown, extra])
			+ '<p class="nfTipNote">Click to switch between the average and the countdown.</p>';
	}
	// Bone Void Maps: every Void Map found adds the levels owned to a tracker, and at 100 the map is
	// duplicated (permaBoneBonuses.voidMaps.checkDupe).
	function voidBoneDupe() {
		const bone = game.permaBoneBonuses && game.permaBoneBonuses.voidMaps;
		if (!bone || !(bone.owned > 0)) return '';
		const left = Math.ceil((100 - bone.tracker) / bone.owned);
		return left <= 1 ? 'the next Void Map' : 'in ' + prettify(left) + ' Void Maps';
	}

	// Each row: when to show it, what to show, and the hover text.
	// Imp rows: a left click cycles a row through bonus, kill count and both (nfImpClick decides whether
	// a click swaps one row or all of them; Shift + click always swaps all). The tooltip shows what the
	// row hides. The modes are kept in the save through hidden settings, one per imp.
	const IMP_NAMES = ['Magnimp', 'Venimp', 'Whipimp'];
	const IMP_MODES = ['bonus', 'count', 'both'];
	const impModeFallback = {}; // without the mod loader the modes last until a restart
	function impModeKey(name) { return 'nfImpMode' + name; }
	function impMode(name) {
		const item = game.options.menu[impModeKey(name)];
		const v = item ? item.enabled : impModeFallback[name];
		return v >= 0 && v < IMP_MODES.length ? v : 0;
	}
	function setImpMode(name, v) {
		if (window.TrimpsModLoader && game.options.menu[impModeKey(name)]) TrimpsModLoader.setValue(impModeKey(name), v);
		else impModeFallback[name] = v;
	}
	function impKills(name) { return game.unlocks.impCount[name] || 0; }
	function impCountText(name) {
		const n = impKills(name), c = prettify(n), f = optionValue('nfImpCount');
		if (f === 0) return c;
		if (f === 2) return c + (n === 1 ? ' kill' : ' kills');
		return 'x' + c;
	}
	function impValue(name) {
		const mode = impMode(name);
		if (mode === 1) return impCountText(name);
		if (mode === 2) return impCountText(name) + ' (' + pct(impBonus(name)) + ')';
		return pct(impBonus(name));
	}
	// Imps of this kind still ahead on the Zone grid (exotic imps only spawn in the world, not in maps).
	function impsLeftOnGrid(name) {
		const cells = game.global.gridArray;
		if (!cells || !cells.length) return 0;
		let left = 0;
		for (let i = Math.max(0, game.global.lastClearedCell + 1); i < cells.length; i++) {
			if (cells[i] && cells[i].name === name) left++;
		}
		return left;
	}
	function impRow(name, icon, what, bonusWord) {
		return {
			id: name, icon: icon, kind: 'nfLasting', label: name, imp: true,
			// Exotic imps only spawn once bought from the Bone Trader.
			show: function () { return !!game.unlocks.imps[name] || impKills(name) > 0; },
			value: function () { return impValue(name); },
			grid: function () { const left = impsLeftOnGrid(name); return left ? '+' + left : ''; },
			tip: function () {
				const mode = impMode(name);
				const kills = name + 's killed: ' + prettify(impKills(name));
				const bonus = bonusWord + ' bonus: ' + pct(impBonus(name));
				let text = 'Each ' + name + ' you\'ve killed this run gives +0.3% ' + what() + '.<br>'
					+ (mode === 0 ? kills : mode === 1 ? bonus : kills + '<br>' + bonus);
				const left = impsLeftOnGrid(name);
				if (left) text += '<br>Left in this Zone: ' + left;
				return text;
			},
		};
	}

	// The Void Map rows wait for the first Void Map: one held now, or any cleared before (the game's
	// Total Void Maps Cleared stat, this run and earlier runs).
	function voidMapSeen() {
		const s = game.stats.totalVoidMaps;
		return game.global.totalVoidMaps > 0 || (!!s && (s.value > 0 || s.valueTotal > 0));
	}
	// Dark Essence: Universe 1 only, from Zone 181, once clearing Zone 180 has unlocked Masteries. Done when every
	// Mastery is bought, or when you hold enough for the rest (the game throws away anything above that).
	function essenceShown() {
		const g = game.global;
		return optionValue('nfEssence') !== 0 && g.universe === 1 && g.highestLevelCleared >= 180 && g.world > 180
			&& countPurchasedTalents() < Object.keys(game.talents).length
			&& g.spentEssence + g.essence < getTotalTalentCost();
	}
	// What a drop is worth on a normal enemy. The game's figure is for the current enemy, and a Mastery adds 50%
	// on Corrupted and Healthy ones, so that Mastery is left out while asking (the game does not say who holds essence).
	function essencePerDrop() {
		const scry = game.talents.scry, had = scry.purchased;
		scry.purchased = false;
		try { return calculateScryingReward(); } finally { scry.purchased = had; }
	}
	function updateEssenceBadge() {
		const button = document.getElementById('formation4');
		if (!button) return;
		let badge = button.querySelector('.nfEssBadge');
		const want = optionValue('nfEssence') === 2 && essenceShown();
		if (!want) { if (badge) badge.remove(); return; }
		if (!badge) {
			badge = document.createElement('span');
			badge.className = 'nfEssBadge';
			badge.setAttribute('aria-hidden', 'true');
			button.appendChild(badge);
		}
		const drops = countRemainingEssenceDrops(), text = String(drops);
		if (badge.textContent !== text) badge.textContent = text;
		if (badge.classList.contains('nfFaded') !== !drops) badge.classList.toggle('nfFaded', !drops);
	}
	const ROWS = [
		impRow('Magnimp', 'glyphicon glyphicon-magnet', function () { return 'loot from maps and Zones (compounding, not ' + heliumOrRadon() + ')'; }, 'Loot'),
		impRow('Venimp', 'glyphicon glyphicon-baby-formula', function () { return 'Trimp breed speed (compounding)'; }, 'Breed speed'),
		impRow('Whipimp', 'icomoon icon-area-graph', function () { return 'Trimp resource production (compounding)'; }, 'Production'),
		{
			id: 'Smithy', icon: 'icomoon icon-hammer', kind: 'nfOther', label: 'Prestige drops',
			show: function () { return !!smithTalent(); },
			value: function () { return 'Z' + smithZone(smithTalent()); },
			tip: function () { const s = smithTalent(); return s.name + ': each Zone you clear through Z' + smithZone(s) + ' (' + s.words + ' of your highest Zone) drops all available equipment prestiges.'; },
		},
		{
			id: 'Radortle', icon: 'icomoon icon-cloud3', kind: 'nfOther', label: 'Radortle',
			show: function () { return game.global.universe === 2 && Fluffy.isRewardActive('radortle'); },
			value: function () { return pct(Fluffy.getRadortleMult()); },
			tip: function () { return Fluffy.getName() + '\'s Radortle: +3% Radon (compounding) for each Zone up to Z' + radortleLevel() + (Fluffy.isRewardActive('radortle2') ? ' (your highest Zone + 1).' : ' (the Zone of your last Portal).'); },
		},
		{
			id: 'VoidDrops', icon: 'glyphicon glyphicon-hourglass', kind: 'nfOther', label: 'Void Map Drops',
			show: function () { return voidFormulaOk && optionValue('nfVoidDrops') === 1 && voidMapSeen(); },
			value: voidDropsValue,
			tip: voidDropsTip,
			swap: function () { setVoidMode((voidMode() + 1) % VOID_MODES.length); },
		},
		{
			id: 'Voids', icon: 'glyphicon glyphicon-globe', kind: 'nfOther', label: 'Void Maps',
			show: voidMapSeen,
			value: function () {
				const stacks = Fluffy.isRewardActive('void') ? countStackedVoidMaps() : 0;
				return prettify(game.global.totalVoidMaps) + (stacks ? ' (' + stacks + ')' : '');
			},
			tip: function () {
				const stacks = Fluffy.isRewardActive('void') ? countStackedVoidMaps() : 0;
				return 'You have ' + prettify(game.global.totalVoidMaps) + ' Void Map' + (game.global.totalVoidMaps === 1 ? '' : 's') + (stacks ? ', in ' + stacks + ' stack' + (stacks === 1 ? '' : 's') : '') + '.';
			},
		},
		{
			id: 'Essence', icon: 'icomoon icon-cloud3', kind: 'nfOther', label: 'Dark Essence', count: true,
			show: essenceShown,
			value: function () { return prettify(countRemainingEssenceDrops() * essencePerDrop()) + ' left'; },
			grid: function () { const drops = countRemainingEssenceDrops(); return drops ? '+' + drops : ''; },
			faded: function () { return !countRemainingEssenceDrops(); },
			tip: function () {
				const drops = countRemainingEssenceDrops();
				return (drops ? drops + (drops === 1 ? ' enemy' : ' enemies') + ' left in this Zone hold' + (drops === 1 ? 's' : '') + ' Dark Essence, worth ' + prettify(essencePerDrop()) + ' each.'
						+ (game.talents.scry.purchased ? '<br>Corrupted and Healthy enemies give 50% more, which is not counted here.' : '')
					: 'No enemies left in this Zone hold Dark Essence.')
					+ '<br>You have ' + prettify(game.global.essence) + ' to spend on Masteries.'
					+ '<br>You only pick it up in Scryer Formation' + (game.global.uberNature === 'Wind' ? ' or Wind Formation' : '') + '.';
			},
		},
	];

	function showTip(event, title, text) {
		tooltip(title, 'customText', event, text);
	}

	function buildPanel() {
		const column = document.getElementById('battleBtnsColumn');
		if (!column || document.getElementById('nfPanel')) return;
		const panel = document.createElement('div');
		panel.id = 'nfPanel';
		ROWS.forEach(function (row) {
			const el = document.createElement('div');
			el.className = 'nfRow';
			el.id = 'nfRow' + row.id;
			el.innerHTML = '<span class="nfIcon ' + row.kind + ' ' + row.icon + '" aria-hidden="true"></span>' +
				'<span class="nfValue"></span>' + (row.imp || row.count ? '<span class="nfImpLeft"></span>' : '');
			el.addEventListener('mouseover', function (e) { try { showTip(e, row.label, row.tip()); } catch (err) { /* game not ready */ } });
			el.addEventListener('mouseout', function () { tooltip('hide'); });
			if (row.imp) {
				el.classList.add('nfSwap');
				el.addEventListener('click', function (e) {
					if (e.button !== 0) return;
					const next = (impMode(row.id) + 1) % IMP_MODES.length;
					const all = e.shiftKey || optionValue('nfImpClick') === 0;
					const names = all ? IMP_NAMES : [row.id];
					names.forEach(function (name) { setImpMode(name, next); });
					updatePanel(names);
					try { showTip(e, row.label, row.tip()); } catch (err) { /* game not ready */ }
				});
			} else if (row.swap) {
				// Other rows with more than one view: a left click shows the next one.
				el.classList.add('nfSwap');
				el.addEventListener('click', function (e) {
					if (e.button !== 0) return;
					row.swap();
					updatePanel([row.id]);
					try { showTip(e, row.label, row.tip()); } catch (err) { /* game not ready */ }
				});
			}
			panel.appendChild(el);
		});
		column.appendChild(panel);
		updatePanel();
	}

	// Restarts a CSS animation on an element (the class has to come off for a frame).
	function replayAnimation(node, cls) {
		node.classList.remove('nfFlip', 'nfPulse');
		void node.offsetWidth;
		node.classList.add(cls);
	}

	const lastImpKills = {};
	// flipped: imp names whose mode was just swapped by a click (they get the flip animation).
	function updatePanel(flipped) {
		const panel = document.getElementById('nfPanel');
		if (!panel) return;
		let any = false;
		// Each row has its own unlock (show); the rows keep their order whatever unlocks first.
		ROWS.forEach(function (row) {
			const el = document.getElementById('nfRow' + row.id);
			let shown = true, value = '', grid = '';
			try {
				shown = row.show ? row.show() : true;
				if (shown) value = row.value();
				if (shown && row.grid) grid = row.grid();
			} catch (e) { shown = false; }
			if (el.hidden !== !shown) el.hidden = !shown;
			if (!shown) return;
			any = true;
			const v = el.querySelector('.nfValue');
			if (v.textContent !== value) v.textContent = value;
			if (row.count) {
				const n = el.querySelector('.nfImpLeft'), faded = row.faded();
				if (n.textContent !== grid) n.textContent = grid;
				if (el.classList.contains('nfFaded') !== faded) el.classList.toggle('nfFaded', faded);
			}
			if (!row.imp) {
				if (flipped && flipped.indexOf(row.id) !== -1) replayAnimation(v, 'nfFlip');
				return;
			}
			const left = el.querySelector('.nfImpLeft');
			if (left.textContent !== grid) left.textContent = grid;
			// Glow when the kill count goes up (not on the first update or after a Portal).
			const kills = impKills(row.id), before = lastImpKills[row.id];
			lastImpKills[row.id] = kills;
			if (flipped && flipped.indexOf(row.id) !== -1) replayAnimation(v, 'nfFlip');
			else if (before !== undefined && kills > before) replayAnimation(v, 'nfPulse');
		});
		if (panel.hidden !== !any) panel.hidden = !any;
		updateEssenceBadge();
	}

	/* ------------------------------------------------------------------ Strip under the grid */
	function el(tag, cls, text) {
		const e = document.createElement(tag);
		if (cls) e.className = cls;
		if (text !== undefined) e.textContent = text;
		return e;
	}
	function hoverTip(elem, title, textFn) {
		elem.addEventListener('mouseover', function (e) { try { tooltip(title, 'customText', e, textFn()); } catch (err) { /* game not ready */ } });
		elem.addEventListener('mouseout', function () { tooltip('hide'); });
	}

	function buildStrip() {
		const container = document.getElementById('gridContainer');
		if (!container || document.getElementById('nfStrip')) return;
		const strip = el('div');
		strip.id = 'nfStrip';

		const chall = el('div');
		chall.id = 'nfChallenge';
		challengeHover(chall);
		strip.appendChild(chall);

		const nature = el('div', 'nfStripRow');
		nature.id = 'nfNature';
		strip.appendChild(nature);

		const heirs = el('div', 'nfStripRow');
		heirs.id = 'nfHeirlooms';
		strip.appendChild(heirs);
		// A pill like the Nature chips, in the purple the grid uses for books.
		const story = el('span', 'nfStoryPill');
		story.innerHTML = '<span class="glyphicon glyphicon-book" aria-hidden="true"></span>Story';
		story.id = 'nfStoryBtn';
		story.setAttribute('role', 'button');
		hoverTip(story, 'Story so far', function () { return 'Read every story message up to your highest Zone in this universe, newest first.'; });
		story.addEventListener('click', function () { tooltip('hide'); showStory(); story.blur(); });
		strip.appendChild(story);

		const presimpt = el('div');
		presimpt.id = 'nfPresimpt';
		presimpt.innerHTML = '<div><span class="glyphicon glyphicon-gift" aria-hidden="true"></span><span class="nfPresNext"></span></div>'
			+ '<div><span class="glyphicon glyphicon-italic" aria-hidden="true"></span><span class="nfPresBone"></span></div>';
		hoverTip(presimpt, 'Presimpts', presimptTip);
		strip.appendChild(presimpt);

		container.appendChild(strip);
		updateStrip();
	}

	// --- Nature
	// Empowerments change every 5 Zones; blocks start at the nature start zone (Z236, or Z1 in Eradicated).
	function natureChanges(count) {
		const world = game.global.world;
		const start = getNatureStartZone();
		const out = [{ zone: world, name: getEmpowerment(), now: true }];
		let next = world - ((world - start) % 5) + 5;
		for (let i = 0; i < count; i++, next += 5) out.push({ zone: next, name: getEmpowerment(next - world) });
		return out;
	}
	function natureChip(c) {
		const chip = el('span', 'nfNat nfNat' + c.name + (c.now ? ' nfNow' : ''), 'Z' + c.zone + ' ' + c.name);
		return chip;
	}
	let natureKey = '';
	function updateNature() {
		const row = document.getElementById('nfNature');
		const active = !!getEmpowerment();
		row.hidden = !active;
		if (!active) { natureKey = ''; return; }
		const key = game.global.universe + ':' + game.global.world + ':' + getNatureStartZone();
		if (key === natureKey) return;
		natureKey = key;
		row.textContent = '';
		row.appendChild(el('span', 'nfStripLabel', 'Nature'));
		natureChanges(3).forEach(function (c, i) {
			if (i) row.appendChild(el('span', 'nfArrow', '›'));
			row.appendChild(natureChip(c));
		});
		const more = el('span', 'btn btn-default', 'More');
		more.setAttribute('role', 'button');
		more.addEventListener('click', function () { tooltip('hide'); showNature(); more.blur(); });
		row.appendChild(more);
	}
	function showNature() {
		const list = el('div', 'nfNatList');
		natureChanges(20).forEach(function (c) { list.appendChild(natureChip(c)); });
		const wrap = el('div');
		wrap.appendChild(el('div', '', 'The empowerment for your current Zone, then each change over the next 100 Zones.'));
		wrap.appendChild(list);
		tooltip('Nature Zones', 'customText', 'lock', wrap.outerHTML);
	}

	// --- Heirlooms
	let heirKey = '';
	function updateHeirlooms() {
		const box = document.getElementById('nfHeirlooms');
		const unlocked = getComputedStyle(document.getElementById('heirloomBtnContainer')).display !== 'none';
		const carried = game.global.heirloomsCarried || [];
		const groups = ['Shield', 'Staff'].map(function (type) {
			const items = [];
			const eq = game.global[type + 'Equipped'];
			if (eq && eq.name !== undefined) items.push({ h: eq, index: -1, location: type + 'Equipped' });
			carried.forEach(function (h, i) { if (h.type === type) items.push({ h: h, index: i, location: 'heirloomsCarried' }); });
			// Oldest first: the game sets an heirloom's id to the number of heirlooms found so far, so
			// each one keeps its slot and equipping one only moves the ring.
			items.sort(function (a, b) { return a.h.id - b.h.id; });
			return { type: type, items: items };
		});
		const show = unlocked && groups.some(function (g) { return g.items.length > 1; });
		box.hidden = !show;
		if (!show) { heirKey = ''; return; }
		const key = groups.map(function (g) { return g.items.map(function (it) { return it.h.id + '.' + it.h.rarity + '.' + it.h.icon + '.' + it.h.name + '.' + it.index; }).join(','); }).join('|');
		if (key === heirKey) return;
		heirKey = key;
		box.textContent = '';
		groups.forEach(function (g) {
			if (!g.items.length) return;
			const group = el('div', 'nfHeirGroup');
			const label = el('span', 'nfHeirLabel');
			const text = g.type === 'Shield' ? 'Shields' : 'Staffs';
			['Shields', 'Staffs'].forEach(function (word) {
				label.appendChild(el('span', word === text ? '' : 'nfHeirLabelGhost', word));
			});
			group.appendChild(label);
			g.items.forEach(function (it) {
				const equipped = it.index === -1;
				const btn = el('span', 'nfHeir heirloomRare' + it.h.rarity + (equipped ? ' nfEquipped' : ''));
				btn.setAttribute('role', 'button');
				btn.setAttribute('aria-label', it.h.name + (equipped ? ' (equipped)' : ''));
				const icon = el('span', getHeirloomIcon(it.h));
				icon.setAttribute('aria-hidden', 'true');
				btn.appendChild(icon);
				// The game's own heirloom tooltip, with name and mods.
				btn.addEventListener('mouseover', function (e) { tooltip('Heirloom', null, e, null, it.index, it.location); });
				btn.addEventListener('mouseout', function () { tooltip('hide'); });
				if (!equipped) {
					btn.addEventListener('click', function () {
						tooltip('hide');
						equipHeirloomById(it.h.id, it.h.type);
						if (typeof heirloomsShown !== 'undefined' && heirloomsShown) populateHeirloomWindow();
						updateHeirlooms();
					});
				}
				group.appendChild(btn);
			});
			box.appendChild(group);
		});
	}

	/* ------------------------------------------------------------------ Heirloom drops list */
	// The game's "You Found an Heirloom!" popup shows only the newest drop. Every heirloom it has shown
	// since it was last closed is kept here, and the earlier ones are listed inside the popup under the
	// big one. The game decides which drops get the popup (its Heirloom popup setting, such as Pop
	// Highest Heirloom), so the list follows that setting by itself.
	let dropShown = null; // the heirloom in the big popup
	const dropEarlier = []; // earlier ones, oldest first

	function popupOpen() {
		const pop = document.getElementById('heirloomsPopup');
		return !!pop && pop.style.display !== 'none';
	}

	function clearDrops() {
		dropShown = null;
		dropEarlier.length = 0;
		const box = document.getElementById('nfHeirDrops');
		if (box) box.remove();
		fitPopup();
	}

	// The popup sits at 40% from the top; with the list under it, move it up just enough to stay on
	// screen, and back when the list goes.
	function fitPopup() {
		const pop = document.getElementById('heirloomsPopup');
		if (!pop) return;
		pop.style.top = '';
		if (!document.getElementById('nfHeirDrops') || !popupOpen()) return;
		const r = pop.getBoundingClientRect();
		const over = r.bottom - (window.innerHeight - 8);
		if (over > 0) pop.style.top = Math.max(8, pop.offsetTop - over) + 'px';
	}

	// Where an heirloom is now, as [location, index] for the game's Heirloom tooltip; null once it's
	// been recycled.
	function findHeirloom(h) {
		const lists = ['heirloomsExtra', 'heirloomsCarried'];
		for (let i = 0; i < lists.length; i++) {
			const at = (game.global[lists[i]] || []).indexOf(h);
			if (at > -1) return [lists[i], at];
		}
		const slots = ['ShieldEquipped', 'StaffEquipped', 'CoreEquipped'];
		for (let i = 0; i < slots.length; i++) if (game.global[slots[i]] === h) return [slots[i], -1];
		return null;
	}

	function dropModsText(h) {
		return h.mods.filter(function (m) { return m[0] !== 'empty' && game.heirlooms[h.type][m[0]]; }).map(function (m) {
			return prettify(scaleHeirloomModUniverse(h.type, m[0], m[1])) + '% ' + game.heirlooms[h.type][m[0]].name;
		}).join(' · ');
	}

	function renderDrops() {
		let box = document.getElementById('nfHeirDrops');
		if (!dropEarlier.length || !popupOpen()) { if (box) box.remove(); fitPopup(); return; }
		if (!box) {
			box = el('div');
			box.id = 'nfHeirDrops';
			document.getElementById('heirloomsPopup').appendChild(box);
		}
		box.innerHTML = '';
		box.appendChild(el('div', 'nfDropsHead', 'Also found (' + dropEarlier.length + ')'));
		const list = el('div', 'nfDropsList');
		dropEarlier.slice().reverse().forEach(function (h) {
			const row = el('div', 'nfDrop');
			const rare = 'heirloomRare' + h.rarity;
			const icon = el('span', 'nfDropIcon ' + rare);
			icon.appendChild(el('span', getHeirloomIcon(h)));
			const body = el('span', 'nfDropBody');
			body.appendChild(el('span', 'nfDropName ' + rare, h.name));
			body.appendChild(el('span', 'nfDropMods', dropModsText(h)));
			row.appendChild(icon);
			row.appendChild(body);
			row.addEventListener('mouseover', function (e) {
				const at = findHeirloom(h);
				row.classList.toggle('nfGone', !at);
				if (!at) return;
				tooltip('Heirloom', null, e, null, at[1], at[0]);
				// The game's tooltip sits below the popup (z-index 7 against 10); lift it while here.
				document.getElementById('tooltipDiv').style.zIndex = '11';
			});
			row.addEventListener('mouseout', function () {
				tooltip('hide');
				document.getElementById('tooltipDiv').style.zIndex = '';
			});
			list.appendChild(row);
		});
		box.appendChild(list);
		fitPopup();
	}

	function watchHeirloomDrops() {
		if (!wrap('displaySelectedHeirloom', function (result, args) {
			if (!args[5] || !popupOpen()) return; // args[5]: fromPopup
			const h = getSelectedHeirloom(args[3], args[4]);
			if (!h || h === dropShown) return;
			if (dropShown) dropEarlier.push(dropShown);
			dropShown = h;
			renderDrops();
		})) return;
		wrap('closeHeirPopup', function () { clearDrops(); });
	}

	// From the once-a-second update: a backup for the closeHeirPopup wrapper, and keeps the popup on
	// screen when the window is resized.
	function checkDropsClosed() {
		if (dropShown && !popupOpen()) clearDrops();
		else if (document.getElementById('nfHeirDrops')) fitPopup();
	}

	// --- Story
	// Story popup: the game's wide popup size, Zone pills in their own column, entries grouped by
	// 100 Zones (the group header stays at the top while scrolling), and a newest/oldest switch.
	let storyNewestFirst = true;
	function showStory() {
		applyThemeClasses();
		const highest = game.global.universe === 2 ? game.global.highestRadonLevelCleared : game.global.highestLevelCleared;
		const entries = [];
		for (let z = 1; z <= highest + 1; z++) {
			let text = getWorldText(z);
			if (Array.isArray(text)) text = text[0];
			if (text) entries.push({ zone: z, text: text });
		}
		const wrap = el('div', 'nfStory');
		if (!entries.length) {
			wrap.textContent = 'No story yet.';
		} else {
			const bar = el('div', 'nfStoryBar');
			bar.appendChild(el('span', 'nfStoryCount', entries.length + ' story messages up to Zone ' + (highest + 1)));
			const seg = el('span', 'nfStorySeg');
			seg.appendChild(el('span', '', 'Newest first')).dataset.newest = '1';
			seg.appendChild(el('span', '', 'Oldest first')).dataset.newest = '0';
			bar.appendChild(seg);
			wrap.appendChild(bar);
			wrap.appendChild(el('div', 'nfStoryList'));
		}
		tooltip('The Story So Far' + (game.global.universe === 2 ? ' (Universe 2)' : ''), 'customText', 'lock', wrap.outerHTML);
		const tipDiv = document.getElementById('tooltipDiv');
		if (tipDiv) swapClass('tooltipExtra', 'tooltipExtraLg', tipDiv); // the game's own 50% wide popup
		const box = document.querySelector('#tipText .nfStory');
		if (!box || !entries.length) return;
		// Group headers need a solid background to cover the entries scrolling under them.
		const bg = tipDiv ? getComputedStyle(tipDiv).backgroundColor : '';
		box.querySelectorAll('.nfStorySeg span').forEach(function (s) {
			s.addEventListener('click', function () { storyNewestFirst = s.dataset.newest === '1'; render(); });
		});
		function render() {
			box.querySelectorAll('.nfStorySeg span').forEach(function (s) {
				s.classList.toggle('nfOn', (s.dataset.newest === '1') === storyNewestFirst);
			});
			const list = box.querySelector('.nfStoryList');
			list.textContent = '';
			const ordered = storyNewestFirst ? entries.slice().reverse() : entries;
			let group = null;
			ordered.forEach(function (e) {
				const g = Math.floor((e.zone - 1) / 100);
				if (g !== group) {
					group = g;
					const head = el('div', 'nfStoryGroup', 'Zones ' + (g * 100 + 1) + ' to ' + (g * 100 + 100));
					if (bg && bg !== 'rgba(0, 0, 0, 0)') head.style.backgroundColor = bg;
					list.appendChild(head);
				}
				const row = el('div', 'nfStoryEntry');
				row.appendChild(el('span', 'nfStoryZone', 'Z' + e.zone));
				row.appendChild(el('span', 'nfStoryText', e.text));
				list.appendChild(row);
			});
			list.scrollTop = 0;
		}
		render();
	}

	// --- Active challenge
	// Where a challenge ends when it has no completeAfterZone of its own: the game finishes these from
	// a unique map or a fixed Zone check in its code (Trimps 5.10.1). [Zone, map name if it is a map].
	const CHALLENGE_GOALS = {
		Scientist: [11, 'The Block'], Trimp: [11, 'The Block'],
		Discipline: [20, 'Dimension of Anger'], Metal: [20, 'Dimension of Anger'], Size: [20, 'Dimension of Anger'],
		Frugal: [20, 'Dimension of Anger'], Coordinate: [20, 'Dimension of Anger'],
		Trapper: [33, 'Trimple Of Doom'], Meditate: [33, 'Trimple Of Doom'],
		Balance: [40], Electricity: [80, 'The Prison'], Mapocalypse: [80, 'The Prison'],
		Mapology: [100], Life: [110], Slow: [120], Crushed: [125, 'Bionic Wonderland'], Nom: [145],
		Toxicity: [165], Devastation: [170, 'Imploding Star'], Lead: [180], Watch: [180], Corrupted: [190],
		Domination: [215], Hypothermia: [175, 'Frozen Castle'],
		Unlucky: [15, 'Dimension of Rage'], Downsize: [20, 'Prismatic Palace'], Trappapalooza: [50, 'Melting Point'],
	};
	function challengeGoal(name, c) {
		if (CHALLENGE_GOALS[name]) return CHALLENGE_GOALS[name];
		const z = c.completeAfterZone;
		return z > 0 ? [z] : null;
	}
	// Combined challenges (Enlightened and the like) run their parts' rules and records.
	function challengeParts(name) {
		const c = game.challenges[name];
		return c && c.multiChallenge && c.multiChallenge.length ? c.multiChallenge : null;
	}
	// What abandoning a C²/C³ now would add: each part's reward at this Zone less its reward at its best, for
	// the parts past their best, plus the next Zone that adds more. The game's portal text (Trimps 5.10.1
	// squaredChallengeDescription) also subtracts the parts still below their best, but abandoning keeps
	// those records, so for a combined challenge it can say less than you get.
	// State: Up (it adds), Below (under a best), Past (past the best, same step), Wait (no best yet).
	let gainKey = '', gainCache = null;
	function squaredGain(parts) {
		const g = game.global, world = g.world;
		const key = world + '|' + g.universe + '|' + g.highestRadonLevelCleared + '|' + (game.talents.mesmer && game.talents.mesmer.purchased) + '|'
			+ parts.map(function (p) { return game.c2[p] || 0; }).join(',');
		if (key === gainKey) return gainCache;
		let add = 0, own = 0, next = 0, step = 0, anyBest = false, above = 0;
		parts.forEach(function (p) {
			const c = game.challenges[p] || {};
			const best = game.c2[p] || 0;
			own += getIndividualSquaredReward(p);
			if (best > 0) anyBest = true;
			if (best > world) above = Math.max(above, best);
			if (world > best) add += getIndividualSquaredReward(p, world) - getIndividualSquaredReward(p);
			// Usually the next multiple of the reward step; none past the Obsidian cap, where nothing more is added.
			const from = Math.max(world, best), have = getIndividualSquaredReward(p, from);
			const freq = c.replaceSquareFreq || squaredConfig.rewardFreq;
			for (let z = from + 1; z <= from + freq; z++) {
				if (getIndividualSquaredReward(p, z) > have) {
					if (!next || z < next) { next = z; step = freq; }
					break;
				}
			}
		});
		const rewards = countChallengeSquaredReward(false, false, true);
		const u1 = g.universe !== 2;
		// The game counts it only from a whole percent up.
		if (add < 1) add = 0;
		const now = u1 ? rewards[0] : rewards[1];
		const state = add > 0 ? 'Up' : above ? 'Below' : anyBest ? 'Past' : 'Wait';
		// The bar fills to next: over the last step once past the best, from Zone 0 when below it or before any best.
		let fill = 0;
		if (next) fill = state === 'Up' || state === 'Past' ? (world - (next - step)) / step : world / next;
		const gain = {
			// own: this challenge's share of the total (its parts' rewards at their bests); ownAfter adds the
			// gain, so before + gain = after.
			add: add, own: own, ownAfter: own + add, now: now, after: now + add, next: next, above: above, state: state,
			fill: Math.round(Math.max(0, Math.min(1, fill)) * 100),
		};
		// C∞ (the two bonuses multiplied) once Radon Zone 49 is cleared, as the game shows it.
		if (g.highestRadonLevelCleared >= 49) {
			const inf = function (a) { return (1 + ((u1 ? rewards[1] : rewards[1] + a) / 100)) * (u1 ? rewards[0] + a : rewards[0]); };
			gain.infNow = inf(0);
			gain.infAfter = inf(add);
		}
		gainKey = key;
		gainCache = gain;
		return gain;
	}
	// A combined challenge keeps a best per part: each is named unless they match (Best: Nom none, Metal Z50).
	function bestText(parts) {
		const bests = parts.map(function (p) { return game.c2[p] || 0; });
		if (bests.every(function (b) { return b === bests[0]; })) return bests[0] > 0 ? 'Best Z' + bests[0] : 'No best yet';
		return 'Best: ' + parts.map(function (p, i) { return p + ' ' + (bests[i] > 0 ? 'Z' + bests[i] : 'none'); }).join(', ');
	}
	function challengeInfo() {
		const g = game.global, name = g.challengeActive;
		if (!name) return null;
		const c = game.challenges[name] || {};
		const sq = !!g.runningChallengeSquared;
		const parts = challengeParts(name);
		const info = {
			name: name, type: sq ? 'Sq' : name === 'Daily' ? 'Daily' : 'Reg',
			tag: sq ? (g.universe === 2 ? 'C³' : 'C²') : '', parts: parts ? parts.join(' + ') : '', right: '',
		};
		// Scientist has five tiers; the game works out the running one the same way for its description.
		if (name === 'Scientist') {
			try { info.name += ' ' + romanNumeral(getScientistLevel()); } catch (e) { /* game not ready */ }
		}
		if (sq) {
			info.right = bestText(parts || [name]);
			try { info.gain = squaredGain(parts || [name]); } catch (e) { /* game not ready */ }
		} else if (name === 'Daily') {
			try { info.right = '+' + prettify(getDailyHeliumValue(countDailyWeight())) + '% ' + (g.universe === 2 ? 'Rn' : 'He'); } catch (e) { /* no daily data */ }
		} else {
			const goal = challengeGoal(name, c);
			if (goal) info.right = 'Goal Z' + goal[0] + (goal[1] ? ' · ' + goal[1] : '');
		}
		return info;
	}
	function challengeTip() {
		const g = game.global, name = g.challengeActive;
		if (!name) return 'No challenge is running in this portal.';
		const c = game.challenges[name] || {};
		const sq = g.runningChallengeSquared;
		let text = '';
		try {
			if (name === 'Daily') text = getCurrentDailyDescription();
			else text = (sq && c.squaredDescription) || c.description || '';
			if (typeof text === 'function') text = text.call(c);
			// The game fills the Scientist numbers in when it shows the text.
			if (name === 'Scientist' && typeof text === 'string') {
				const sciLevel = getScientistLevel();
				text = text.replace('_', getScientistInfo(sciLevel)).replace('*', getScientistInfo(sciLevel, true));
			}
		} catch (e) { text = ''; }
		const lines = [];
		if (sq) {
			const tag = g.universe === 2 ? 'C³' : 'C²';
			const parts = challengeParts(name) || [name];
			const run = [['This run', 'Zone ' + g.world]];
			parts.forEach(function (p) {
				const best = game.c2[p] || 0;
				run.push([(parts.length > 1 ? p + ' best' : 'Best'), best > 0 ? 'Zone ' + best : 'none yet']);
			});
			let gain = null;
			try { gain = squaredGain(parts); } catch (e) { /* game not ready */ }
			const sums = [], inf = [];
			if (gain) {
				sums.push(['Abandon now adds', '<span class="' + (gain.add > 0 ? 'nfGainUp' : 'nfGainBelow') + '">+' + prettify(gain.add) + '%</span>']);
				sums.push([name + ' share', prettify(gain.own) + '% → <b>' + prettify(gain.ownAfter) + '%</b>']);
				sums.push([tag + ' total', prettify(gain.now) + '% → <b>' + prettify(gain.after) + '%</b>']);
				if (gain.next) sums.push(['Next +% at', 'Zone ' + gain.next]);
				if (gain.infNow !== undefined) inf.push(['C∞ total', prettify(gain.infNow) + '% → <b>' + prettify(gain.infAfter) + '%</b>']);
			}
			return voidTipTable([run, sums, inf]) + (text ? '<br>' + text : '');
		} else if (name !== 'Daily') {
			const goal = challengeGoal(name, c);
			if (goal) lines.push(goal[1] ? 'Completes when you clear <b>' + goal[1] + '</b> (Zone ' + goal[0] + ').' : 'Completes at <b>Zone ' + goal[0] + '</b>.');
		}
		return (lines.length ? lines.join('<br>') + '<br><br>' : '') + text;
	}
	function challengeTitle() {
		const info = challengeInfo();
		return info ? (info.tag ? info.tag + ' ' : '') + info.name : 'No active challenge';
	}
	function challengeHover(elem) {
		elem.addEventListener('mouseover', function (e) {
			// The Zone box shows Zone stats on hover; this line shows the challenge instead.
			e.stopPropagation();
			try { tooltip(challengeTitle(), 'customText', e, challengeTip()); } catch (err) { /* game not ready */ }
		});
		elem.addEventListener('mouseout', function () { tooltip('hide'); });
	}
	// Worded like the game's own tooltips.
	function abandonTip() {
		const g = game.global, name = g.challengeActive;
		if (name === 'Daily') return 'Call it a day and collect your reward, with no second attempt at this Daily.';
		if (game.challenges[name] && game.challenges[name].mustRestart) {
			return 'Give up on this challenge and let the unstable portal send you back to Zone 1.';
		}
		if (g.runningChallengeSquared) {
			return 'Give up on this Challenge<sup>' + (g.universe === 2 ? '3' : '2') + '</sup> and carry on with your run, keeping your highest Zone.';
		}
		return 'Give up on this challenge and carry on with your run as if nothing happened.';
	}
	// The portal's Abandon Challenge (Finish Daily) button: the game's own popup, plus the gain for a C²/C³.
	function abandonButton() {
		const daily = game.global.challengeActive === 'Daily';
		const btn = el('span', 'nfAbandon' + (daily ? ' nfFinish' : ''));
		btn.appendChild(el('span', 'glyphicon glyphicon-' + (daily ? 'ok' : 'remove')));
		btn.setAttribute('role', 'button');
		btn.setAttribute('aria-label', daily ? 'Finish Daily' : 'Abandon Challenge');
		btn.addEventListener('mouseover', function (e) {
			// The bar around it shows the challenge on hover.
			e.stopPropagation();
			// Not titled Finish Daily: the game takes that name for its own popup and locks it open.
			tooltip(daily ? 'Finish this Daily' : 'Abandon Challenge', 'customText', e, abandonTip());
		});
		btn.addEventListener('mouseout', function () { tooltip('hide'); });
		btn.addEventListener('click', function (e) {
			e.stopPropagation();
			askAbandon();
		});
		return btn;
	}
	function askAbandon() {
		const g = game.global, name = g.challengeActive;
		if (!name || g.lockTooltip) return; // another popup is waiting for an answer
		tooltip('hide');
		applyThemeClasses();
		// Abandoning closes the portal, which puts back the buy amount saved when it was last opened.
		// It is not open here, so there is nothing to put back (-1 is the game's own value for that).
		savedBuyAmt = -1;
		confirmAbandonChallenge();
		const text = document.getElementById('tipText');
		if (!text || !g.lockTooltip) return;
		const extra = el('div');
		extra.id = 'nfAbandonAsk';
		if (g.runningChallengeSquared) {
			try {
				const gain = squaredGain(challengeParts(name) || [name]);
				extra.innerHTML = '<br>' + voidTipTable([[
					['Abandon now adds', '<span class="' + (gain.add > 0 ? 'nfGainUp' : 'nfGainBelow') + '">+' + prettify(gain.add) + '%</span>'],
					[(g.universe === 2 ? 'C³' : 'C²') + ' total', prettify(gain.now) + '% → <b>' + prettify(gain.after) + '%</b>'],
				]]);
			} catch (e) { /* game not ready */ }
		}
		text.appendChild(extra);
	}
	// The game keeps running behind the popup, so the challenge can complete before you answer; the
	// popup's button would then fail with nothing to abandon.
	function checkAbandonAsk() {
		const ask = document.getElementById('nfAbandonAsk');
		if (!ask || game.global.challengeActive) return;
		ask.remove();
		if (game.global.lockTooltip) cancelTooltip();
	}
	// Rebuilt only when something shown changes (it is called once a second).
	let challengeKey = '';
	function renderChallenge() {
		checkAbandonAsk();
		const mode = optionValue('nfChallenge');
		const info = mode ? challengeInfo() : null;
		const gain = info && info.gain;
		const key = mode + '|' + (info ? [info.name, info.tag, info.parts, info.right].join('|') : '')
			+ (gain ? '|' + [gain.add, gain.now, gain.next, gain.state, gain.fill].join('|') : '');
		if (key === challengeKey) return;
		challengeKey = key;

		const bar = document.getElementById('nfChallenge');
		if (bar) {
			bar.textContent = '';
			bar.className = info ? 'nfChall' + info.type : 'nfChallNone';
			if (!info) bar.appendChild(el('span', 'nfChallName', 'No active challenge.'));
			else {
				if (info.tag) bar.appendChild(el('span', 'nfChallTag', info.tag));
				bar.appendChild(el('span', 'nfChallName', info.name));
				// A C²/C³ needs the room for its gain; the hover lists its parts.
				if (info.parts && !gain) bar.appendChild(el('span', 'nfChallParts', info.parts));
				if (info.right) bar.appendChild(el('span', 'nfChallRight', info.right));
				// On its own, so long part names are cut short before the gain is.
				if (gain) {
					const add = el('span', 'nfChallGain', '· ');
					add.appendChild(el('span', 'nfGain' + gain.state, gainText(gain)));
					bar.appendChild(add);
				}
				if (gain && gain.next) {
					bar.appendChild(gainBar(gain));
					bar.appendChild(el('span', 'nfChallNext', 'Z' + gain.next));
				}
				bar.appendChild(abandonButton());
			}
		}

		const box = document.getElementById('battleSideTitle');
		let side = document.getElementById('nfChallSide');
		if (!side && box && mode === 2) {
			side = el('span');
			side.id = 'nfChallSide';
			challengeHover(side);
			box.appendChild(side);
		}
		if (side) {
			side.hidden = !(mode === 2 && info);
			side.className = info ? 'nfChall' + info.type : '';
			side.textContent = info ? (info.tag ? info.tag + ' ' : '') + info.name : '';
			if (info) side.appendChild(abandonButton());
			if (gain) {
				side.appendChild(el('span', 'nfChallSub nfGain' + gain.state, gainText(gain)));
				if (gain.next) {
					const row = el('span', 'nfChallBarRow');
					row.appendChild(gainBar(gain));
					side.appendChild(row);
				}
			}
		}
	}
	// Right-hand gain text: this challenge's share before → after abandoning now, and in brackets the C²
	// total it brings you to (3% → 4% (9%)); with nothing to add, its share and the total it stays at.
	function gainText(gain) {
		if (gain.state === 'Up') return prettify(gain.own) + '% → ' + prettify(gain.ownAfter) + '% (' + prettify(gain.after) + '%)';
		if (gain.state === 'Wait' && gain.next) return 'first % at Z' + gain.next;
		return prettify(gain.own) + '% (' + prettify(gain.now) + '%)';
	}
	function gainBar(gain) {
		const bar = el('span', 'nfChallBar nfGain' + gain.state);
		const fill = el('i');
		fill.style.width = gain.fill + '%';
		bar.appendChild(fill);
		return bar;
	}

	function updateStrip() {
		const strip = document.getElementById('nfStrip');
		if (!strip) return;
		updateNature();
		updateHeirlooms();
		renderChallenge();
		updatePresimpt();
	}

	// --- Presimpts (Snowy event). From the game's givePresimptLoot: opening a Presimpt gives what
	// game.global.presimptStore holds, then rolls the next one. Bones join the roll (1 of 19 entries)
	// only 30 minutes of real time after lastBonePresimpt, which is set when a bone is opened.
	const PRESIMPT_BONE_WAIT = 30 * 60000;
	const PRESENT_NAMES = { food: 'Food', wood: 'Wood', metal: 'Metal', gems: 'Gems', fragments: 'Fragments', bones: 'Bone!' };
	// The box is as wide as the Story button; a longer word would widen that column and squeeze the strip.
	const PRESENT_SHORT = { fragments: 'Frags' };
	function snowyActive() {
		return typeof holidayObj !== 'undefined' && holidayObj.checkActive('Snowy');
	}
	function presentName(short) {
		const item = game.global.presimptStore;
		return (short && PRESENT_SHORT[item]) || PRESENT_NAMES[item] || String(item || '');
	}
	function presimptBoneLeft() {
		return Math.max(0, (game.global.lastBonePresimpt || 0) + PRESIMPT_BONE_WAIT - Date.now());
	}
	function minutesSeconds(ms) {
		const s = Math.ceil(ms / 1000);
		const sec = s % 60;
		return Math.floor(s / 60) + ':' + (sec < 10 ? '0' : '') + sec;
	}
	function presimptBoneText() {
		const left = presimptBoneLeft();
		return left > 0 ? minutesSeconds(left) : 'Ready';
	}
	function updatePresimpt() {
		const box = document.getElementById('nfPresimpt');
		if (!box || optionValue('nfPresimpt') !== 1 || !snowyActive()) return;
		const next = box.querySelector('.nfPresNext'), bone = box.querySelector('.nfPresBone');
		const nextText = presentName(true), boneText = presimptBoneText();
		if (next.textContent !== nextText) next.textContent = nextText;
		if (bone.textContent !== boneText) bone.textContent = boneText;
	}
	function presimptTip() {
		const bones = game.global.presimptStore === 'bones';
		const left = presimptBoneLeft();
		const inZone = impsLeftOnGrid('Presimpt');
		return '<b>Next present:</b> ' + (bones ? 'a bone' : presentName())
			+ '<br>' + (bones ? 'The next Presimpt you open has a bone in it.' : 'The game picks each present when you open the Presimpt before it.')
			+ '<br><br><b>Bone:</b> ' + (left > 0 ? 'possible again in ' + minutesSeconds(left) : 'possible now')
			+ '<br>A Presimpt can only roll a bone 30 minutes (real time) after the last Presimpt bone. After that, each one you open has a 1 in 19 chance to roll one, and you get it from the Presimpt after it.'
			+ '<br><br>Presimpts left in this Zone: ' + inZone;
	}
	// The map chooser and the extra info under the grid need that space, so step aside for them.
	function updateStripVisibility() {
		const strip = document.getElementById('nfStrip');
		if (!strip) return;
		const hide = !!game.global.preMapsActive;
		if (strip.hidden !== hide) strip.hidden = hide;
	}

	/* ------------------------------------------------------------------ Hotkeys */
	function typingInField(e) {
		const t = e.target;
		return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
	}
	const PRESET_KEYS = { KeyQ: 1, KeyW: 2, KeyE: 3, KeyR: 4 };
	function onKeyDown(e) {
		try {
			if (e.ctrlKey || e.altKey || e.metaKey || typingInField(e)) return;
			if (!game.options.menu.hotkeys.enabled || optionValue('nfHotkeys') !== 1) return;
			if (game.global.lockTooltip || game.options.displayed) return;
			if (typeof portalWindowOpen !== 'undefined' && portalWindowOpen) return;
			const preset = PRESET_KEYS[e.code];
			if (preset && game.global.preMapsActive && !e.shiftKey) {
				selectAdvMapsPreset(preset);
				e.stopPropagation(); // keep the game's own E (Equality) from also firing here
				e.preventDefault();
			}
		} catch (err) { console.error('[Toolbelt]', err); }
	}

	/* ------------------------------------------------------------------ Right-click to remove */
	// Runs the game's own Fire (buyJob while firing) or Remove (buyPortalUpgrade while removing) for
	// one click, then puts the mode back the way it was. The buttons are found by their onclick, which
	// the game writes as buyJob('Name') and buyPortalUpgrade('Name').
	function rightClickTarget(e) {
		const elem = e.target.closest && e.target.closest('[onclick^="buyJob("], [onclick^="buyPortalUpgrade("]');
		if (!elem) return null;
		const m = /^(buyJob|buyPortalUpgrade)\('([^']+)'\)/.exec(elem.getAttribute('onclick'));
		return m ? { fn: m[1], name: m[2] } : null;
	}
	function onContextMenu(e) {
		if (optionValue('nfRightClick') !== 1) return;
		const t = rightClickTarget(e);
		if (!t) return;
		e.preventDefault();
		try {
			if (t.fn === 'buyJob') {
				if (!game.jobs[t.name]) return;
				const was = game.global.firing;
				game.global.firing = true;
				try { buyJob(t.name); } finally { game.global.firing = was; }
				// The Fire confirmation for other jobs is a popup; leave it up. Otherwise refresh the tooltip.
				if (!game.global.lockTooltip) tooltip(t.name, 'jobs', 'update');
			} else {
				// Only where the game shows the Remove tab (a respec, or levels added in this portal).
				const tab = document.getElementById('ptabRemove');
				if (!game.portal[t.name] || !tab || tab.style.display === 'none') return;
				const was = game.global.removingPerks;
				game.global.removingPerks = true;
				try { buyPortalUpgrade(t.name); } finally { game.global.removingPerks = was; }
				updateAllPerkColors();
			}
		} catch (err) { console.error('[Toolbelt]', err); }
	}

	/* ------------------------------------------------------------------ Shift for Max, Alt for Custom */
	// Holding Shift selects the Max buy tab, holding the left Alt key the Custom one (main buy tabs, or
	// the perk tabs in the portal and View Perks), through the game's own numTab, so every cost and
	// amount the game shows matches what a click buys. With both held, the key pressed last wins.
	// Letting go of the last one selects the tab you had before, unless the tab or screen changed some
	// other way meanwhile. Alt waits a moment first, so a quick Alt+Tab does not flip the tab. The right
	// Alt key is left alone: on many keyboards it is AltGr, which also reports Ctrl.
	const HOLD_KEYS = {
		shift: { option: 'nfShiftMax', tab: 6, delay: 0 },
		alt: { option: 'nfAltCustom', tab: 5, delay: 150 },
	};
	let hold = null; // { tab, portal, expect, keys } from the first key press until the last release
	const holdTimers = {};

	// The perk tabs show both in the portal and in View Perks, and the buy tabs are hidden then.
	function portalOpen() {
		const ptab = document.getElementById('ptab6');
		return !!(ptab && ptab.offsetParent);
	}
	function holdKeyName(e) {
		if (e.key === 'Shift') return 'shift';
		if (e.key === 'Alt' && e.code === 'AltLeft') return 'alt';
		return null;
	}
	// The amount the game stores for a tab (savedBuyAmt holds amounts, not tab numbers).
	function tabAmount(tab) {
		return ({ 1: 1, 2: 10, 3: 25, 4: 100, 5: game.global.lastCustomAmt, 6: 'Max' })[tab];
	}

	// Selects the tab of the last key still held, or the saved one when none are.
	function showHeldTab() {
		const last = hold.keys[hold.keys.length - 1];
		const tab = last ? HOLD_KEYS[last].tab : hold.tab;
		// Never re-select a selected tab: a second click on Max opens the Max split popup.
		if (game.global.numTab !== tab) selectTab(tab, hold.portal);
		hold.expect = game.global.numTab;
	}
	// numTab(5) hides the tooltip (it is also what the Custom popup's Apply button calls), so put back
	// the tooltip of what you hover, and the one waiting for Shift.
	function selectTab(tab, portal) {
		if (tab !== 5) { numTab(tab, portal); return; }
		const update = window.tooltipUpdateFunction;
		const waiting = window.onShift;
		const tip = document.getElementById('tooltipDiv');
		const shown = !!tip && tip.style.display === 'block';
		numTab(5, portal);
		if (typeof waiting === 'function') window.onShift = waiting;
		if (shown && typeof update === 'function') {
			window.tooltipUpdateFunction = update;
			update();
		}
	}
	function holdIsOurs() {
		return game.global.numTab === hold.expect && portalOpen() === hold.portal;
	}

	function keyDown(name, e) {
		if (e.repeat || e.ctrlKey || e.metaKey || typingInField(e)) return;
		// A popup is open (its buttons may need the amount; numTab(5) would also unlock it).
		if (game.global.lockTooltip) return;
		if (optionValue(HOLD_KEYS[name].option) !== 1 || typeof numTab !== 'function') return;
		if ((hold && hold.keys.indexOf(name) !== -1) || holdTimers[name]) return;
		const delay = HOLD_KEYS[name].delay;
		if (!delay) { pressKey(name); return; }
		holdTimers[name] = setTimeout(function () {
			holdTimers[name] = null;
			try { pressKey(name); } catch (err) { console.error('[Toolbelt]', err); }
		}, delay);
	}
	function pressKey(name) {
		if (hold && !holdIsOurs()) hold = null; // changed meanwhile: start over from what is selected now
		if (!hold) {
			const portal = portalOpen();
			const maxTab = document.getElementById(portal ? 'ptab6' : 'tab6');
			if (!maxTab || !maxTab.offsetParent) return; // not on screen (yet)
			hold = { tab: game.global.numTab, portal: portal, expect: game.global.numTab, keys: [] };
		}
		hold.keys.push(name);
		showHeldTab();
		if (name === 'alt') { altTooltipOn(); restoreHoverTip(); }
	}

	// On Windows a lone Alt key also goes to the window itself (menu mode), which counts as the mouse
	// leaving the page and closes the tooltip. The mod's key events cancel that default, and as a
	// fallback the tooltip of what you hover is put back if it closed while the mouse stayed still.
	let altHoverTip = null; // { update, waiting } saved when Alt went down
	const mouse = { x: -1, y: -1 }; // last mouse position
	function altKeyUsed(e) {
		return optionValue('nfAltCustom') === 1 && !e.ctrlKey && !e.metaKey && !typingInField(e);
	}
	function saveHoverTip() {
		const tip = document.getElementById('tooltipDiv');
		const shown = !!tip && tip.style.display === 'block' && !game.global.lockTooltip;
		const update = window.tooltipUpdateFunction;
		altHoverTip = {
			update: shown && typeof update === 'function' ? update : null,
			waiting: typeof window.onShift === 'function' ? window.onShift : null,
		};
		altHoverTip.x = mouse.x;
		altHoverTip.y = mouse.y;
	}
	function restoreHoverTip() {
		if (!altHoverTip || game.global.lockTooltip) return;
		// Moved away: the tooltip closed for real. (Chromium also sends mousemove without moving, after a redraw.)
		if (Math.abs(mouse.x - altHoverTip.x) > 3 || Math.abs(mouse.y - altHoverTip.y) > 3) return;
		if (!window.onShift && altHoverTip.waiting && !window.shiftPressed) window.onShift = altHoverTip.waiting;
		const tip = document.getElementById('tooltipDiv');
		if (!altHoverTip.update || !tip || tip.style.display === 'block') return;
		if (!game.options.menu.tooltips.enabled && !window.shiftPressed) return; // Shift for Tooltips: closed is right
		window.tooltipUpdateFunction = altHoverTip.update;
		altHoverTip.update();
	}

	// With the game's Tooltips setting off, holding Shift shows the tooltip of what you hover. Alt does
	// the same while it holds the Custom amount: it sets the game's shiftPressed flag and shows the
	// waiting tooltip, as the game's own Shift key-down does; letting go undoes it, as Shift's key-up.
	let altSetShift = false;
	function altTooltipOn() {
		if (game.options.menu.tooltips.enabled || window.shiftPressed) return;
		window.shiftPressed = true;
		altSetShift = true;
		const show = window.onShift;
		window.onShift = null;
		if (typeof show === 'function') show();
	}
	// Shift let go while Alt is still held: the game's own Shift key-up (after this one) clears the flag
	// and hides the tooltip, so put both back once it has run.
	function altTooltipKeep() {
		const update = window.tooltipUpdateFunction;
		setTimeout(function () {
			if (!altSetShift) return;
			window.shiftPressed = true;
			if (typeof update === 'function') {
				window.tooltipUpdateFunction = update;
				try { update(); } catch (e) { console.error('[Toolbelt]', e); }
			}
		}, 0);
	}
	function altTooltipOff(shiftDown) {
		if (!altSetShift) return;
		altSetShift = false;
		if (shiftDown) return; // Shift is held for real: the game takes it from here
		window.shiftPressed = false;
		if (!game.options.menu.tooltips.enabled) tooltip('hide');
	}
	function keyUp(name) {
		if (holdTimers[name]) { clearTimeout(holdTimers[name]); holdTimers[name] = null; }
		if (!hold) return;
		const i = hold.keys.indexOf(name);
		if (i === -1) return;
		hold.keys.splice(i, 1);
		settleHold();
	}
	function releaseAll() {
		Object.keys(holdTimers).forEach(function (name) { clearTimeout(holdTimers[name]); holdTimers[name] = null; });
		if (!hold) return;
		hold.keys = [];
		settleHold();
	}
	function settleHold() {
		const portal = portalOpen();
		// The perks opened while a key was down: the game saved the held amount to put back on the
		// buy tabs when they close, so save the previous amount instead.
		if (!hold.portal && portal) {
			if (window.savedBuyAmt === tabAmount(hold.expect)) window.savedBuyAmt = tabAmount(hold.tab);
			hold = null;
			return;
		}
		if (!holdIsOurs()) { hold = null; return; } // the tab or screen changed some other way
		showHeldTab();
		if (!hold.keys.length) hold = null;
	}

	function watchHoldKeys() {
		window.addEventListener('keydown', function (e) {
			const name = holdKeyName(e);
			if (!name) return;
			try {
				if (name === 'alt' && altKeyUsed(e)) {
					e.preventDefault();
					if (!e.repeat) saveHoverTip();
				}
				keyDown(name, e);
			} catch (err) { console.error('[Toolbelt]', err); }
		}, true);
		window.addEventListener('mousemove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, true);
		window.addEventListener('keyup', function (e) {
			const name = holdKeyName(e);
			if (!name) return;
			try {
				if (name === 'alt' && altKeyUsed(e)) e.preventDefault();
				keyUp(name);
				if (name === 'alt') {
					altTooltipOff(e.shiftKey);
					setTimeout(function () {
						try { restoreHoverTip(); altHoverTip = null; } catch (err) { console.error('[Toolbelt]', err); }
					}, 50);
				}
				if (name === 'shift' && altSetShift) altTooltipKeep();
			} catch (err) { console.error('[Toolbelt]', err); }
		}, true);
		// The key-up is missed when a key is let go in another window (Alt+Tab).
		window.addEventListener('blur', function () {
			try { releaseAll(); altTooltipOff(false); } catch (err) { console.error('[Toolbelt]', err); }
		});
	}

	/* ------------------------------------------------------------------ Start */
	// The mod loader runs after the game's code and page, so everything is ready here.
	function start() {
		injectStyle();
		bookRuleOk = formulaUnchanged('fight');
		watchGrids();
		voidFormulaOk = formulaUnchanged('checkVoidMap');
		buildPanel();
		buildStrip();
		watchHeirloomDrops();
		// Every switch between world, map chooser and map goes through mapsSwitch. Going back into a
		// half-run map shows its old grid without a redraw, and world Zones in between can drop the same
		// prestiges (Blacksmithery, Watch), so the double book marks are worked out again here.
		wrap('mapsSwitch', function () { updateStripVisibility(); queueGrid(); });
		// Prestige warnings: after the game colours an upgrade button, and in its tooltip.
		wrap('updateButtonColor', function (result, args) {
			if (usingRealTimeOffline) return;
			const u = game.upgrades[args[0]];
			if (u && u.prestiges) markPrestige(args[0]);
			else if (u) markWaiting(args[0]);
			else if (game.buildings[args[0]]) updateHousing(args[0]);
		});
		wrap('tooltip', function (result, args) {
			const u = args[1] === 'upgrades' && game.upgrades[args[0]];
			if (u && u.prestiges) prestigeTipLine(args[0]);
			else if (u) waitingTipLine(args[0]);
		});
		waitWrapped = wrap('autoBuyUpgrade', null, function (args) { return waitsForYou(args[0]); });
		registerOptions();
		moveOldHousing();
		applyBodyClasses();
		warnChanged();
		// Capture phase on window runs before the game's own key handler on document.
		window.addEventListener('keydown', onKeyDown, true);
		window.addEventListener('contextmenu', onContextMenu, true);
		watchHoldKeys();
		// Panel and strip values change in many places in the game, so refresh them once a
		// second. Visibility too, for a save loaded straight into the map chooser.
		setInterval(function () {
			try { moveOldHousing(); updatePanel(); updateStrip(); updateStripVisibility(); applyBodyClasses(); checkDropsClosed(); } catch (e) { console.error('[Toolbelt]', e); }
		}, 1000);
		updatePanel();
		updateStrip();
		updateStripVisibility();
	}

	try { start(); } catch (e) { console.error('[Toolbelt]', e); }
})();
