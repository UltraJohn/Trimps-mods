// Spirelight v1.0.0 — Trimps Steam mod (loaded by mods/mods.js)
//
// Makes a Spire look like one. While you fight in a Spire:
//   - a border around the outer edge of the World grid: a stone wall, a tower with battlements, a
//     castle with corner turrets, an arcane frame or a glowing edge. Its colour goes by Spire (I violet,
//     II teal, III crimson, IV gold, V ice, then from the start again);
//   - a pair of torches per row on that border: lit once the row is finished, and flickering on the
//     row you are on. Each finished row of a Universe 1 Spire is a Spire Row (more loot and helium);
//   - a stone title with the Spire's number, your row and how many of your 10 groups of Trimps are left
//     (after 10 lost groups the game ends the attempt). The first Spire has no number until you have
//     reached the second one at Zone 300, so a new player does not learn early that there are more.
//     In Universe 2 it also shows the floor;
//   - no holiday colours on the World grid, so the game's own Spire colours show. In Trimps 5.10.1
//     that means the Trimpmas snow: the game keeps Pumpkimp cells out of Spire Zones, and eggs are a
//     clickable icon (left alone). The list comes from the game's visualMutations, so a new event
//     that colours cells the same way is covered too;
//   - a red and gold cell 100, where the boss is.
// All of it goes away in maps, in the map chamber and outside a Spire. Each part has a setting in
// Settings > Mods, in the Spirelight box (added by the Trimps Mod Loader, mods.js; kept in the save).
//
// Only the look changes: nothing in the save except the settings, and no game function is wrapped.
// The game empties and redraws the grid itself, so the mod watches it and puts its parts back before
// the next frame. Holiday classes are only renamed on the cells on screen; the save's
// cells keep them.

(function () {
	'use strict';

	const NAME = 'Spirelight';
	const GROUPS = 10; // deadInSpire ends the Spire at 10 lost groups

	/* Settings in the game's Settings > Mods tab, kept in the save like the game's own settings.
	   Descriptions: no quotes or apostrophes (they go in a quoted HTML attribute) and no words that
	   match another settings tab's name. */
	const OPTIONS = [
		{
			key: 'slWall',
			titles: ['Spire Border: Off', 'Border: Stone Wall', 'Border: Tower', 'Border: Turrets', 'Border: Arcane', 'Border: Glow'],
			fallback: 1,
			description: 'The border around the World grid while you are in a Spire: a stone wall, a tower with battlements, a castle with corner turrets, a dark arcane frame with gold lines, or a thin glowing edge. The tower and the turrets make the cells a little lower to fit.',
			onToggle: update,
		},
		{
			key: 'slTorches',
			titles: ['Torches: Off', 'Torches: On'],
			fallback: 1,
			parent: 'slWall',
			description: 'Two torches per row on the Spire border (small lamps on the glowing edge). They light when you finish the row, and flicker on the row you are on.',
			onToggle: update,
		},
		{
			key: 'slColour',
			// The game colours value 0 red, like Off, so the default is not first.
			titles: ['Stone: Grey', 'Stone: Auto', 'Stone: Violet', 'Stone: Obsidian'],
			fallback: 1,
			description: 'The colour of the border and the stone title. <b>Auto</b> picks one to suit the Spire you are in.',
			onToggle: update,
		},
		{
			key: 'slTitle',
			titles: ['Spire Title: Off', 'Spire Title: On'],
			fallback: 1,
			description: 'A stone title above the fight buttons with your row and how many of your 10 groups of Trimps are left.',
			onToggle: update,
		},
		{
			key: 'slHoliday',
			titles: ['Holiday Colours: Shown', 'Holiday Colours: Hidden'],
			fallback: 1,
			description: 'Choose if holiday events, like the Trimpmas snow, may recolour the Spire cells. Hidden shows their own colours. Event bonuses and loot stay the same.',
			onToggle: update,
		},
		{
			key: 'slBoss',
			titles: ['Mark Boss: Off', 'Mark Boss: On'],
			fallback: 1,
			description: 'Makes the last cell of the Spire red and gold.',
			onToggle: update,
		},
	];

	function option(key) {
		const item = window.game && game.options.menu[key];
		return item ? item.enabled : OPTIONS.find(function (o) { return o.key === key; }).fallback;
	}

	/* ------------------------------------------------------------------ stone */

	// base, light edge, dark edge, mortar, flame
	const PER_SPIRE = [
		['#7d76a0', '#a9a3c9', '#4d4668', '#2b263c', '#ffa126'],
		['#4f8a8c', '#83bcbc', '#2b5557', '#163133', '#5ff0e0'],
		['#96555c', '#c78a8c', '#5f2b33', '#33151a', '#ff6a3c'],
		['#a1824a', '#d1b57c', '#64491f', '#35260e', '#ffc93c'],
		['#7d9cba', '#bcd6ec', '#436080', '#21344a', '#8fd6ff'],
	];
	// By the value of slColour; null = the Spire's own.
	const FIXED = [
		['#85857f', '#b0b0a8', '#55554f', '#2c2c29', '#ffa126'],
		null,
		PER_SPIRE[0],
		['#2f2940', '#5b4f7d', '#1c1728', '#0b0811', '#b77bff'],
	];

	function rect(x, y, w, h, fill) {
		return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"/>';
	}
	function block(x, y, w, h, p) {
		return rect(x, y, w, h, p[0]) + rect(x, y, w, 1, p[1]) + rect(x, y, 1, h, p[1]) + rect(x, y + h - 1, w, 1, p[2]);
	}
	// preserveAspectRatio none: `round` stretches the tiles a little so a whole number fits.
	function image(w, h, body) {
		return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h
			+ '" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none">' + body + '</svg>') + '")';
	}
	function rowTile(p) {
		return image(28, 12, rect(0, 0, 28, 12, p[3]) + block(0, 1, 27, 5, p) + block(0, 7, 13, 4, p) + block(14, 7, 13, 4, p));
	}
	function sideTile(p) {
		return image(12, 24, rect(0, 0, 12, 24, p[3]) + block(1, 1, 10, 11, p) + block(1, 13, 4, 10, p) + block(6, 13, 5, 10, p));
	}
	function battlementTile(p) {
		return image(26, 12, rect(5, 0, 16, 12, p[3]) + block(6, 1, 14, 11, p));
	}
	function turret(p) {
		return image(30, 54, rect(14, 0, 1.5, 10, p[3]) + '<path d="M15.5 1l9 3-9 3z" fill="' + p[4] + '"/><path d="M15 8L29 28H1z" fill="' + p[2] + '" stroke="' + p[3]
			+ '"/><path d="M15 9L8 27H2z" fill="' + p[0] + '" opacity=".6"/>' + rect(4, 28, 22, 26, p[3]) + block(5, 29, 20, 8, p) + block(5, 38, 9, 8, p)
			+ block(15, 38, 10, 8, p) + block(5, 47, 20, 7, p) + '<path d="M13 45v-6a2 2 0 0 1 4 0v6z" fill="' + p[4] + '"/>');
	}
	function torch(p, lit) {
		return image(12, 18, (lit
			? '<path d="M6 0c1 3 4 4 4 7.5a4 4 0 0 1-8 0C2 5 5 4 6 0z" fill="' + p[4] + '"/><path d="M6 4.5c.5 1.5 2 2 2 4a2 2 0 0 1-4 0c0-1.5 1.5-2 2-4z" fill="#fff6c8"/>'
			: rect(4, 9, 4, 2, '#111')) + rect(3, 11, 6, 2, '#15100c') + rect(4.5, 13, 3, 5, '#4a2d17'));
	}

	// Sizes in vw, like the game's own (0.75vw = 12px in a 1600px wide window).
	const CSS = `
/* data-sl-border = the value of slWall. --sl-t, --sl-b and --sl-w: the border's top, bottom and sides. */
body[data-sl-border] #grid { --sl-t: .75vw; --sl-b: .75vw; --sl-w: .75vw; position: relative; padding: var(--sl-t) var(--sl-w) var(--sl-b); }
body[data-sl-border="2"] #grid { --sl-t: 1.5vw; --sl-b: .875vw; }
body[data-sl-border="3"] #grid { --sl-t: 2.6vw; --sl-b: .875vw; }
body[data-sl-border="4"] #grid { --sl-t: .7vw; --sl-b: .7vw; --sl-w: .7vw; }
body[data-sl-border="5"] #grid { --sl-t: .25vw; --sl-b: .25vw; --sl-w: .25vw; }
/* The high borders take their room from the cells (the game's own padding is .53vh). */
body[data-sl-border="2"] #grid .battleCell { padding-top: .38vh !important; padding-bottom: .38vh !important; }
body[data-sl-border="3"] #grid .battleCell { padding-top: .2vh !important; padding-bottom: .2vh !important; }
#slFrame { position: absolute; top: 0; right: 0; bottom: 0; left: 0; pointer-events: none; }
#slFrame > div { position: absolute; background-repeat: round; }
#slFrame .slRow { left: 0; right: 0; height: .75vw; background-size: 1.75vw .75vw; }
#slFrame .slBase { left: -.25vw; right: -.25vw; bottom: 0; height: .875vw; background-size: 1.75vw .875vw; box-shadow: 0 .12vw .25vw rgba(0, 0, 0, .45); }
#slFrame .slBattlement { left: 0; right: 0; height: .75vw; background-size: 1.625vw .75vw; background-repeat: round no-repeat; }
#slFrame .slTurret { top: 0; width: 1.875vw; height: 3.375vw; background-size: 100% 100%; background-repeat: no-repeat; }
#slFrame .slSide { top: var(--sl-t); bottom: var(--sl-b); width: var(--sl-w); background-size: .75vw 1.5vw; }
#slFrame .slEdge { top: 0; right: 0; bottom: 0; left: 0; }
body[data-sl-border="4"] #slFrame .slEdge { border: .7vw solid #17131f; box-shadow: 0 0 0 1px #d9a93a, inset 0 0 0 1px #d9a93a, 0 0 .6vw var(--sl-light); }
body[data-sl-border="5"] #slFrame .slEdge { border: .25vw solid var(--sl-base); border-radius: .2vw; box-shadow: 0 0 .5vw .06vw var(--sl-light); }
#slFrame .slStud { width: .8vw; height: .8vw; background: #d9a93a; border: .16vw solid #17131f; box-shadow: 0 0 0 1px #d9a93a; transform: rotate(45deg); }
#slFrame .slTorch { position: absolute; left: calc(50% - .375vw); width: .75vw; height: 1.125vw; margin-top: -.56vw; background-size: 100% 100%; }
#slFrame .slLit { filter: drop-shadow(0 0 .25vw var(--sl-flame)); }
#slFrame .slNow { animation: slFlicker 1.3s infinite; }
body[data-sl-border="5"] #slFrame .slTorch { left: calc(50% - .25vw); width: .5vw; height: .5vw; margin-top: -.25vw; border-radius: 50%; border: 1px solid #000; background: #222 !important; }
body[data-sl-border="5"] #slFrame .slLit { background: var(--sl-flame) !important; }
@keyframes slFlicker { 0%, 100% { opacity: 1; } 45% { opacity: .55; } 70% { opacity: .9; } }
@media (prefers-reduced-motion: reduce) { #slFrame .slNow { animation: none; } }

#slTitle { display: none; }
body.slTitle #slTitle { display: block; }
body.slTitle #battleSideTitle > #worldName, body.slTitle #battleSideTitle > #worldNumber, body.slTitle #battleSideTitle > br { display: none !important; }
body.slTitle #battleSideTitle { background: var(--sl-dark) !important; border: 1px solid var(--sl-light) !important; box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .35); color: #fff; padding: .35vw .15vw; }
#slTitle .slName { font-family: Georgia, "Times New Roman", serif; line-height: 1.35; }
#slTitle .slLine { font-size: .8em; line-height: 1.35; color: #f3f0ff; }
#slTitle .slGroups { display: flex; justify-content: center; align-items: center; }
#slTitle .slGroups span { margin-left: .35vw; }
#slTitle .slGroups i { width: .32vw; height: .5vw; margin: 0 .06vw; background: #7fe0a4; border-radius: 1px; }
#slTitle .slGroups i.slLost { background: #000; opacity: .55; }
/* Wide, low windows (a maximised 1920x1080 one) have no height to spare: name and row share a line. */
@media (min-aspect-ratio: 182/100) {
	body.slTitle #battleSideTitle { padding: .1vw .15vw; }
	#slTitle .slName, #slTitle .slRowNo { display: inline; }
	#slTitle, #slTitle .slName, #slTitle .slLine { line-height: 1.1; }
}

body.slBoss #grid #cell99 { position: relative; z-index: 1; box-shadow: inset 0 0 0 2px #ffcf4a; }
body.slBoss #grid #cell99.cellColorNotBeaten { background: #6b0f1a !important; color: #ffe9b0; box-shadow: inset 0 0 0 2px #ffcf4a, 0 0 9px 2px #ff5a3c; }
`;

	/* ------------------------------------------------------------------ display */

	function el(id) { return document.getElementById(id); }

	function inSpire() {
		const g = window.game && game.global;
		return !!g && g.spireActive && !g.mapsActive && !g.preMapsActive && !!checkIfSpireWorld();
	}

	// The border's parts live inside #grid, which the game empties on every redraw.
	function drawBorder(style, p, finished, torches) {
		const grid = el('grid');
		let frame = el('slFrame');
		const key = [style, p[0], finished, torches].join();
		if (frame && frame.parentNode === grid && frame.slKey === key) return;
		if (!frame) {
			frame = document.createElement('div');
			frame.id = 'slFrame';
			frame.setAttribute('aria-hidden', 'true');
		}
		frame.slKey = key;
		frame.innerHTML = '';
		function add(parent, cls, css, img) {
			const d = document.createElement('div');
			d.className = cls;
			d.style.cssText = css;
			if (img) d.style.backgroundImage = img;
			parent.appendChild(d);
			return d;
		}
		const stone = style <= 3;
		const lit = torch(p, true), unlit = torch(p, false);
		if (style === 1) {
			add(frame, 'slRow', 'top:0', rowTile(p));
			add(frame, 'slRow', 'bottom:0', rowTile(p));
		} else if (stone) {
			add(frame, 'slBattlement', 'top:calc(var(--sl-t) - 1.5vw)', battlementTile(p));
			add(frame, 'slRow', 'top:calc(var(--sl-t) - .75vw)', rowTile(p));
			add(frame, 'slBase', '', rowTile(p));
		} else add(frame, 'slEdge', '');
		['left:0', 'right:0'].forEach(function (where) {
			const wall = add(frame, 'slSide', where, stone && sideTile(p));
			if (!torches) return;
			for (let r = 0; r < 10; r++) {
				add(wall, 'slTorch' + (r <= finished ? ' slLit' : '') + (r === finished ? ' slNow' : ''), 'top:' + (95 - r * 10) + '%', r <= finished ? lit : unlit);
			}
		});
		if (style === 3) ['left:-.375vw', 'right:-.375vw'].forEach(function (where) { add(frame, 'slTurret', where, turret(p)); });
		if (style === 4) ['top', 'bottom'].forEach(function (y) {
			['left', 'right'].forEach(function (x) { add(frame, 'slStud', y + ':-.1vw;' + x + ':-.1vw'); });
		});
		if (frame.parentNode !== grid) grid.appendChild(frame);
	}

	function drawTitle(finished) {
		const box = el('battleSideTitle');
		let title = el('slTitle');
		if (!title) {
			title = document.createElement('div');
			title.id = 'slTitle';
			box.insertBefore(title, box.firstChild);
		}
		const g = game.global;
		const left = Math.max(0, GROUPS - g.spireDeaths);
		const n = checkIfSpireWorld(true);
		// Zone 300 is reached once 299 is cleared. Universe 2 has only one Spire.
		const number = g.universe == 2 || (n === 1 && g.highestLevelCleared < 299) ? '' : ' ' + romanNumeral(n);
		const floor = g.universe == 2 ? 'Floor ' + g.spireLevel + ', ' : '';
		let html = '<div class="slName">Spire' + number + '</div> <div class="slLine slRowNo">' + floor + 'Row ' + Math.min(finished + 1, 10) + ' / 10</div><div class="slLine slGroups">';
		for (let i = 0; i < GROUPS; i++) html += '<i' + (i < left ? '' : ' class="slLost"') + '></i>';
		html += '<span>' + left + ' left</span></div>';
		if (title.slHtml !== html) { title.innerHTML = html; title.slHtml = html; }
	}

	// Class names the game's holiday events put on cells (TrimpmasSnow, CorruptSnow, Pumpkimp, ...).
	const HID = 'slHid-';
	function setHoliday(hide) {
		if (typeof visualMutations === 'undefined') return;
		const from = hide ? '' : HID, to = hide ? HID : '';
		Object.keys(visualMutations).forEach(function (name) {
			document.querySelectorAll('#grid .battleCell.' + from + name).forEach(function (cell) {
				cell.classList.remove(from + name);
				cell.classList.add(to + name);
			});
		});
	}

	function update() {
		try {
			const on = inSpire();
			const border = on ? option('slWall') : 0;
			const title = on && option('slTitle') === 1;
			const classes = document.body.classList;
			if (!border) document.body.removeAttribute('data-sl-border');
			else if (document.body.getAttribute('data-sl-border') !== String(border)) document.body.setAttribute('data-sl-border', border);
			classes.toggle('slTitle', title);
			classes.toggle('slBoss', on && option('slBoss') === 1);
			setHoliday(on && option('slHoliday') === 1);
			if (!border && el('slFrame')) el('slFrame').remove();
			if (!on) return;

			const number = Number(checkIfSpireWorld(true)) || 1;
			const p = FIXED[option('slColour')] || PER_SPIRE[(number - 1) % PER_SPIRE.length];
			const root = document.documentElement.style;
			if (root.getPropertyValue('--sl-dark') !== p[2]) {
				root.setProperty('--sl-base', p[0]);
				root.setProperty('--sl-dark', p[2]);
				root.setProperty('--sl-light', p[1]);
				root.setProperty('--sl-flame', p[4]);
			}
			const finished = Math.floor((game.global.lastClearedCell + 1) / 10);
			if (border) drawBorder(border, p, finished, option('slTorches') === 1);
			if (title) drawTitle(finished);
		} catch (e) {
			console.error('[' + NAME + ']', e);
		}
	}

	function start() {
		if (['grid', 'battleSideTitle'].some(function (id) { return !el(id); }) || typeof checkIfSpireWorld !== 'function' || typeof romanNumeral !== 'function') {
			console.warn('[' + NAME + '] is off: a Trimps update changed the grid or the Spire functions it reads.');
			return;
		}
		if (window.TrimpsModLoader) TrimpsModLoader.register({ name: NAME, options: OPTIONS });
		else console.warn('[' + NAME + '] Trimps Mod Loader (mods.js) not found, so the settings are not in Settings > Mods.');
		const style = document.createElement('style');
		style.id = 'slStyle';
		style.textContent = CSS;
		document.head.appendChild(style);
		update();
		// Redraws, and switching between the World and maps (the game hides the grid with style).
		new MutationObserver(update).observe(el('grid'), { childList: true, attributes: true, attributeFilter: ['class', 'style'] });
		setInterval(update, 250); // cells cleared, groups lost
	}

	if (document.body) start();
	else document.addEventListener('DOMContentLoaded', start);
})();
