// Trimps Mod Loader 1.5.0 (Steam mod)
//
// The Steam version of Trimps only loads mods/mods.js, so this file loads the other mods in the
// mods folder for you: every .js file directly in that folder. To add a mod: put its .js file in
// the mods folder. To turn one off: rename it so it no longer ends in .js (for example
// mazio.js.off). Then restart Trimps. Folders in the mods folder are left alone.
//
// Mods are loaded one after another. If one is missing or has an error, the rest still load; check
// the console (F12) for "[Mod loader]" messages, including the order the mods were loaded in.
//
// Load order: mods load alphabetically by file name, unless the comment block at the very top of
// the file (before any code) has one of these lines:
//
//   // @load-order: 10            mods with a number load first, lowest first (ties alphabetically);
//                                 mods without one load after all of them
//   // @depends: other-mod.js     load after other-mod.js; several are separated by commas, or put
//                                 on more lines. If one is missing or turned off, this mod is not
//                                 loaded and a red bar says why.
//
// @depends wins over @load-order. Most mods need neither: only use them when a mod really needs
// another one loaded first.
//
// The loader also adds a "Mods" tab to the game's Settings menu. Each mod that registers settings
// gets its own box there, sorted by name. The settings are kept in your save, like the game's own
// settings.
//
// For mod authors: call TrimpsModLoader.register() once when your mod starts.
//
//   TrimpsModLoader.register({
//       name: 'My Mod',                       // the box title in Settings > Mods
//       options: [{
//           key: 'mmThing',                   // key in game.options.menu; keep it unique (use a prefix)
//           titles: ['Thing: Off', 'Thing: On'], // one button text per value; a click cycles them
//           fallback: 1,                      // value for a new save
//           description: 'Hover text.',       // no quotes or apostrophes (see below); no need to name
//                                             // the mod: outside the Mods tab the loader adds a
//                                             // last line, Mod: My Mod
//           onToggle: function () { ... },    // optional, runs after each click
//       }],
//   });
//
//   TrimpsModLoader.value('mmThing')  ->  the current value (the fallback before the save has it)
//   TrimpsModLoader.setValue('mmThing', 2)  ->  sets it (0 up to titles.length - 1)
//
// Optional, for a mod with many settings:
//   group: 'Grid'          the settings of one group are drawn together under a small heading, in
//                          the order each group first appears; settings without a group come first
//   parent: 'mmOtherKey'   a setting that only matters while another one (of the same mod) is on:
//                          it is hidden while that one is at value 0, and shows again when it is not
//
// An option with hidden: true is kept in the save but never shown in any settings tab. Use it for
// a value a mod remembers itself (its titles are then just the list of allowed values).
//
// Descriptions go inside a quoted HTML attribute, so no quotes or apostrophes. They also must not
// contain the name of one of the game's other settings tabs (general, layout, alerts, qol,
// performance, other): the game fills those tabs by searching every setting's text.
//
// The game files are never changed. At runtime two game functions are wrapped (the wrapper calls
// the game's original and adds one step): newGame (put the mods' settings into each new game
// object, so the game saves and loads them) and searchSettings (draw the Mods tab; every other
// search goes to the game's own code). Before wrapping, each is compared with a fingerprint of
// the version this loader was made for. If a Trimps update changed one, that part stays off and
// a warning names the function and its new fingerprint; set IGNORE_VERSION_CHECK = true below to
// wrap it anyway. Without the newGame wrapper the settings are put back from the local save once
// a second; without the searchSettings wrapper the Mods tab shows the settings the game's own way
// (one list, and nothing at all if there are more than 12).
//
// Other mods may wrap the same functions. Each wrapper keeps the function it wrapped in
// `__original`, and the fingerprint check follows that chain back to the game's own function.

(function () {
	'use strict';

	// Relative to index.html, which is where the game loads mods/mods.js from.
	const FOLDER = 'mods/';

	// true = wrap the game functions even if a Trimps update changed them (at your own risk).
	const IGNORE_VERSION_CHECK = false;

	// Fingerprints of the wrapped game functions (Trimps 5.10.1).
	const FINGERPRINTS = {
		newGame: '24a892bb',
		searchSettings: '572a3fcd',
	};

	/* ------------------------------------------------------------------ Settings */
	const categories = []; // { name, options }, in register order

	function findOption(key) {
		for (let i = 0; i < categories.length; i++) {
			const opt = categories[i].options.find(function (o) { return o.key === key; });
			if (opt) return opt;
		}
		return null;
	}

	// Adds the options that are missing to a game object. values: key -> value to start with
	// (missing = the option's fallback). Returns true if anything was added.
	function addOptions(g, list, values) {
		const menu = g && g.options && g.options.menu;
		if (!menu) return false;
		let added = false;
		list.forEach(function (opt) {
			if (menu[opt.key]) return;
			menu[opt.key] = {
				// 'mods' makes the game's own search find them too ("Browse All", typing a word).
				extraTags: 'mods',
				// The game skips locked settings everywhere it lists them, but still saves them.
				locked: opt.hidden ? true : undefined,
				enabled: values && values[opt.key] !== undefined ? values[opt.key] : opt.fallback,
				// In the Mods tab the box names the mod. Browse All and the settings search list the mods'
				// settings among the game's own, so there the hover text ends with a Mod: line (which also
				// lets a search for the mod name find its settings). A getter, since the game reads the
				// description again on every hover after a click.
				get description() {
					return modsTabShown() || !opt.mod ? opt.description
						: opt.description + (opt.description ? '<br>' : '') + 'Mod: ' + opt.mod;
				},
				set description(v) { /* kept by the mod; the game never changes it */ },
				titles: opt.titles.slice(),
				onToggle: function () {
					if (typeof opt.onToggle === 'function') {
						try { opt.onToggle(); } catch (e) { console.error('[Mod loader]', e); }
					}
					// Settings that hang on this one show or hide: redraw the tab once the game has
					// finished updating the clicked button.
					if (isParent(opt.key)) setTimeout(function () { try { refreshIfShown(); } catch (e) { console.error('[Mod loader]', e); } }, 0);
				},
			};
			added = true;
		});
		return added;
	}

	function isParent(key) {
		return allOptions().some(function (o) { return o.parent === key; });
	}

	function allOptions() {
		return categories.reduce(function (list, c) { return list.concat(c.options); }, []);
	}

	// For a save that loaded before a mod registered (or without the newGame wrapper): read the
	// values from the game's local save.
	function savedValues(list) {
		const values = {};
		try {
			const text = localStorage.getItem('trimpSave1');
			const save = text && JSON.parse(LZString.decompressFromBase64(text));
			const menu = save && save.options && save.options.menu;
			list.forEach(function (opt) {
				const item = menu && menu[opt.key];
				if (item && item.enabled >= 0 && item.enabled < opt.titles.length) values[opt.key] = item.enabled;
			});
		} catch (e) { /* no save yet */ }
		return values;
	}

	function modsTabShown() {
		const input = document.getElementById('searchSettings');
		return !!(input && game.options.displayed && isModsSearch(input.value));
	}

	function refreshIfShown() {
		if (modsTabShown() && typeof searchSettings === 'function') searchSettings(document.getElementById('searchSettings'));
	}

	// Safety net, once a second: puts the settings back if a new game object lacks them.
	function ensureOptions() {
		if (typeof game === 'undefined') return;
		const list = allOptions();
		if (addOptions(game, list, savedValues(list))) refreshIfShown();
	}

	function register(def) {
		if (!def || !def.name || !Array.isArray(def.options)) {
			console.warn('[Mod loader] register() needs { name, options: [...] }');
			return;
		}
		const options = def.options.filter(function (opt) {
			if (!opt || !opt.key || !Array.isArray(opt.titles) || !opt.titles.length) {
				console.warn('[Mod loader] ' + def.name + ': skipped an option without key or titles');
				return false;
			}
			if (findOption(opt.key)) {
				console.warn('[Mod loader] ' + def.name + ': option key ' + opt.key + ' is already used');
				return false;
			}
			return true;
		}).map(function (opt) {
			return {
				// No quotes: the game puts the hover text inside a quoted HTML attribute.
				mod: String(def.name).replace(/["'<>&]/g, ''),
				key: opt.key,
				titles: opt.titles.slice(),
				fallback: opt.fallback >= 0 && opt.fallback < opt.titles.length ? opt.fallback : 0,
				description: String(opt.description || ''),
				onToggle: opt.onToggle,
				hidden: !!opt.hidden,
				group: opt.group ? String(opt.group) : '',
				parent: opt.parent ? String(opt.parent) : '',
			};
		});
		let category = categories.find(function (c) { return c.name === def.name; });
		if (category) category.options = category.options.concat(options);
		else categories.push({ name: String(def.name), options: options });
		if (typeof game !== 'undefined' && addOptions(game, options, savedValues(options))) refreshIfShown();
	}

	function value(key) {
		const item = typeof game !== 'undefined' && game.options && game.options.menu[key];
		if (item) return item.enabled;
		const opt = findOption(key);
		return opt ? opt.fallback : undefined;
	}

	function setValue(key, v) {
		const opt = findOption(key);
		if (!opt || !(v >= 0 && v < opt.titles.length) || Math.floor(v) !== v) {
			console.warn('[Mod loader] setValue: no option ' + key + ' with value ' + v);
			return;
		}
		const item = typeof game !== 'undefined' && game.options && game.options.menu[key];
		if (item) item.enabled = v;
	}

	window.TrimpsModLoader = { version: '1.5.0', register: register, value: value, setValue: setValue };
	// The old name, from when this was the Nice Mod Loader, so mods written for it keep working.
	window.NiceModLoader = window.TrimpsModLoader;

	/* ------------------------------------------------------------------ Mods tab */
	const CSS = String.raw`
#settingSearchResults.nmlMods { height: auto; }
.nmlBoxes { display: flex; flex-wrap: wrap; align-items: flex-start; padding: 0 1vw 0.3vw; }
.nmlBox {
	min-width: 0; margin: 0 0.5vw 0.4vw; padding: 0 0.3vw 0.3vw;
	border: 1px solid rgba(128, 128, 128, 0.6); border-radius: 4px;
}
.nmlBox > legend {
	width: auto; margin: 0 0 0 0.4vw; padding: 0 0.4vw; border: 0;
	font-size: 1.1vw; line-height: inherit; color: inherit; opacity: 0.85;
}
.nmlBox .optionContainer { margin-left: 0.5vw; margin-right: 0.5vw; }
/* Groups: a small heading with a line to the box edge. Flex, but no gap: the Steam build runs Chromium 69. */
.nmlGroupHead {
	display: flex; align-items: center; margin: 0.1vw 0.5vw 0.4vw;
	font-size: 0.8vw; letter-spacing: 0.04em; text-transform: uppercase; opacity: 0.75;
}
.nmlGroupHead::after { content: ''; flex: 1 1 auto; height: 1px; margin-left: 0.6vw; background: currentColor; opacity: 0.4; }
.nmlEmpty { padding: 0.5vw 2vw; opacity: 0.85; }
`;

	function isModsSearch(text) {
		return String(text || '').trim().toLowerCase() === 'mods';
	}

	function escapeHtml(text) {
		return String(text).replace(/[&<>"']/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
		});
	}

	// Same steps as the game's searchSettings, with one box per mod and no limit.
	function drawModsTab(resultsElem) {
		resultsElem.classList.add('nmlMods');
		clearSettingTabs();
		const tooltips = {};
		let html = '';
		categories.slice().sort(function (a, b) { return byName(a.name, b.name); }).forEach(function (c) {
			// Groups in the order they first appear; settings without a group first, with no heading.
			const groups = [''];
			c.options.forEach(function (opt) { if (groups.indexOf(opt.group) < 0) groups.push(opt.group); });
			let buttons = '';
			groups.forEach(function (group) {
				let part = '';
				c.options.forEach(function (opt) {
					const item = game.options.menu[opt.key];
					if (!item || opt.hidden || opt.group !== group) return;
					const parent = opt.parent && game.options.menu[opt.parent];
					if (parent && parent.enabled === 0) return;
					part += getSettingHtml(item, opt.key);
					tooltips['toggle' + opt.key] = getSettingsHTMLTooltipArgs(opt.key);
				});
				if (part && group) part = '<div class="nmlGroup"><div class="nmlGroupHead">' + escapeHtml(group) + '</div>' + part + '</div>';
				buttons += part;
			});
			if (buttons) html += '<fieldset class="nmlBox"><legend>' + escapeHtml(c.name) + '</legend>' + buttons + '</fieldset>';
		});
		resultsElem.innerHTML = html
			? '<div class="nmlBoxes">' + html + '</div>'
			: '<div class="nmlEmpty">No mod settings yet.</div>';
		Object.keys(tooltips).forEach(function (id) { makeAccessibleTooltip(id, tooltips[id]); });
		fitBoxes(resultsElem);
	}

	// A box with more buttons than fit on one line takes the full width, but its buttons wrap at
	// a whole number of columns, which leaves a gap on the right. Shrink each box to its widest row,
	// so the space on the right matches the space on the left.
	function fitBoxes(resultsElem) {
		const boxes = resultsElem.querySelectorAll('.nmlBox');
		for (let i = 0; i < boxes.length; i++) boxes[i].style.width = '';
		for (let i = 0; i < boxes.length; i++) {
			const box = boxes[i];
			const items = box.querySelectorAll('.optionContainer');
			if (!items.length) continue;
			const boxLeft = box.getBoundingClientRect().left;
			const firstStyle = getComputedStyle(items[0]);
			const leftGap = items[0].getBoundingClientRect().left - parseFloat(firstStyle.marginLeft) - boxLeft;
			let right = 0;
			for (let j = 0; j < items.length; j++) {
				right = Math.max(right, items[j].getBoundingClientRect().right + parseFloat(getComputedStyle(items[j]).marginRight));
			}
			box.style.width = Math.ceil(right - boxLeft + leftGap) + 'px';
		}
	}

	function ensureModsTab() {
		if (document.getElementById('ModsTab')) return;
		const hotkeys = document.getElementById('HotkeyTab');
		if (!hotkeys) return;
		const tab = document.createElement('li');
		tab.id = 'ModsTab';
		tab.className = 'tabNotSelected settingTab';
		tab.setAttribute('role', 'presentation');
		tab.setAttribute('onclick', "settingTab('Mods')");
		tab.innerHTML = '<a>Mods</a>';
		hotkeys.parentNode.insertBefore(tab, hotkeys);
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

	const changedFns = [];
	const EFFECT_WHEN_OFF = {
		newGame: 'mod settings may not be kept when a save is loaded or imported',
		searchSettings: 'the Mods tab shows one list (empty with more than 12 settings)',
	};
	// Puts makeWrapper(original) in place of window[name] if the fingerprint matches.
	function wrap(name, makeWrapper) {
		const original = window[name];
		const now = fingerprint(original);
		if (now !== FINGERPRINTS[name]) {
			changedFns.push({ name: name, now: now });
			console.warn('[Mod loader] Game function ' + name + ' changed, fingerprint now ' + now);
			if (!IGNORE_VERSION_CHECK || now === 'missing') return false;
		}
		const wrapper = makeWrapper(original);
		wrapper.__original = original;
		window[name] = wrapper;
		return true;
	}

	function warnChanged() {
		if (!changedFns.length) return;
		const list = changedFns.map(function (f) { return f.name + ' (now ' + f.now + ')'; }).join(', ');
		const effects = changedFns.map(function (f) { return EFFECT_WHEN_OFF[f.name]; }).join(', and ');
		showWarning(IGNORE_VERSION_CHECK
			? 'Trimps Mod Loader is running although a Trimps update changed ' + list + ' (IGNORE_VERSION_CHECK is on).'
			: 'Trimps Mod Loader: a Trimps update changed ' + list + ', so ' + effects + '. '
				+ 'The loader needs an update; to run it anyway, set IGNORE_VERSION_CHECK = true in mods/mods.js.');
	}

	// A red bar at the bottom of the screen; each warning is its own line in the same bar.
	function showWarning(text) {
		let bar = document.getElementById('nmlWarning');
		if (!bar) {
			bar = document.createElement('div');
			bar.id = 'nmlWarning';
			bar.style.cssText = 'position:fixed;bottom:0;left:50%;transform:translateX(-50%);z-index:100000;max-width:90vw;'
				+ 'padding:0.5em 2.2em 0.5em 1em;background:#7f1d1d;color:#fff;border:1px solid #fca5a5;border-bottom:0;';
			const close = document.createElement('span');
			close.textContent = '×';
			close.title = 'Close';
			close.style.cssText = 'position:absolute;right:0.6em;top:0.4em;cursor:pointer;';
			close.onclick = function () { bar.remove(); };
			bar.appendChild(close);
			document.body.appendChild(bar);
		}
		const line = document.createElement('div');
		line.textContent = text;
		bar.appendChild(line);
	}

	function setupSettings() {
		const style = document.createElement('style');
		style.id = 'nmlStyle';
		style.textContent = CSS;
		document.head.appendChild(style);

		wrap('newGame', function (original) {
			return function () {
				const g = original.apply(this, arguments);
				try { addOptions(g, allOptions()); } catch (e) { console.error('[Mod loader]', e); }
				return g;
			};
		});
		wrap('searchSettings', function (original) {
			return function (elem) {
				const resultsElem = document.getElementById('settingSearchResults');
				if (elem && isModsSearch(elem.value) && resultsElem) {
					try { drawModsTab(resultsElem); return; } catch (e) { console.error('[Mod loader]', e); }
				}
				if (resultsElem) resultsElem.classList.remove('nmlMods');
				return original.apply(this, arguments);
			};
		});
		ensureModsTab();
		warnChanged();
		// The boxes are sized in pixels after drawing, so draw again when the window size changes.
		let resizeTimer = null;
		window.addEventListener('resize', function () {
			clearTimeout(resizeTimer);
			resizeTimer = setTimeout(function () { try { refreshIfShown(); } catch (e) { console.error('[Mod loader]', e); } }, 150);
		});
		setInterval(function () {
			try { ensureOptions(); } catch (e) { console.error('[Mod loader]', e); }
		}, 1000);
	}

	/* ------------------------------------------------------------------ Finding the mods */
	// The Steam version runs in NW.js, where page scripts can use Node's fs. The game folder is the
	// folder of Trimps.exe (process.execPath); the others are fallbacks. Returns null without fs.
	function modsFolder() {
		let fs, path;
		try {
			if (typeof require !== 'function') return null;
			fs = require('fs');
			path = require('path');
		} catch (e) { return null; }
		if (!fs || typeof fs.readdirSync !== 'function' || !path || typeof path.join !== 'function') return null;
		const roots = [];
		try { roots.push(path.dirname(process.execPath)); } catch (e) { /* no process */ }
		try { if (typeof nw !== 'undefined' && nw.__dirname) roots.push(nw.__dirname); } catch (e) { /* no nw */ }
		try { roots.push(process.cwd()); } catch (e) { /* no process */ }
		for (let i = 0; i < roots.length; i++) {
			const dir = path.join(roots[i], 'mods');
			try { if (fs.existsSync(path.join(dir, 'mods.js'))) return { fs: fs, path: path, dir: dir }; } catch (e) { /* next */ }
		}
		return null;
	}

	// "// @key: value" lines in the comment block at the top of a file, before any code.
	function readHeader(text) {
		const meta = { order: null, depends: [] };
		const lines = String(text).replace(/^﻿/, '').split(/\r?\n/);
		for (let i = 0; i < lines.length; i++) {
			const line = lines[i].trim();
			if (!line) continue;
			if (line.slice(0, 2) !== '//') break;
			const m = /^\/\/\s*@([\w-]+)\s*:?\s*(.*)$/.exec(line);
			if (!m) continue;
			const key = m[1].toLowerCase();
			const val = m[2].trim();
			if (key === 'load-order') {
				const n = Number(val);
				if (val !== '' && isFinite(n)) meta.order = n;
				else meta.badOrder = val;
			} else if (key === 'depends') {
				val.split(',').forEach(function (d) { d = d.trim(); if (d) meta.depends.push(d); });
			}
		}
		return meta;
	}

	function byName(a, b) {
		const x = a.toLowerCase(), y = b.toLowerCase();
		return x < y ? -1 : x > y ? 1 : 0;
	}

	// Mods with @load-order first (lowest first), then the rest alphabetically; @depends moves a
	// mod after the mods it needs. A mod whose dependency is missing is skipped.
	function planLoad(mods) {
		const notes = [];
		const byKey = {};
		mods.forEach(function (m) { byKey[m.file.toLowerCase()] = m; });
		mods.forEach(function (m) {
			if (m.meta.badOrder !== undefined) notes.push(m.file + ': @load-order "' + m.meta.badOrder + '" is not a number, so it loads with the unnumbered mods');
		});
		const base = mods.slice().sort(function (a, b) {
			const ao = a.meta.order, bo = b.meta.order;
			if (ao !== null && bo !== null && ao !== bo) return ao - bo;
			if ((ao === null) !== (bo === null)) return ao === null ? 1 : -1;
			return byName(a.file, b.file);
		});

		// Missing dependencies, also through other mods (a needs b, b needs a missing c).
		const skipped = {};
		let changed = true;
		while (changed) {
			changed = false;
			base.forEach(function (m) {
				if (skipped[m.file]) return;
				const missing = m.meta.depends.filter(function (d) { const dm = byKey[d.toLowerCase()]; return !dm || skipped[dm.file]; });
				if (missing.length) {
					skipped[m.file] = true;
					changed = true;
					notes.push(m.file + ' was not loaded: it needs ' + missing.join(', ') + ', which ' + (missing.length > 1 ? 'are' : 'is') + ' missing, turned off or not loaded');
				}
			});
		}

		const order = [];
		const state = {};
		function visit(m, chain) {
			if (skipped[m.file] || state[m.file] === 'done') return;
			if (state[m.file] === 'busy') {
				notes.push('@depends goes in a circle (' + chain.concat(m.file).join(' > ') + '), so ' + chain[chain.length - 1] + ' loads before ' + m.file + ' anyway');
				return;
			}
			state[m.file] = 'busy';
			m.meta.depends.forEach(function (d) { visit(byKey[d.toLowerCase()], chain.concat(m.file)); });
			state[m.file] = 'done';
			order.push(m.file);
		}
		base.forEach(function (m) { visit(m, []); });
		return { order: order, notes: notes };
	}

	// Every .js file directly in the mods folder except this one. Without Node file access (outside the
	// Steam version, as in a plain browser) the folder can't be read, so no mods are loaded.
	function findMods() {
		const folder = modsFolder();
		if (!folder) {
			return { order: [], notes: ['can not read the mods folder (no Node file access), so no mods were loaded'] };
		}
		const mods = [];
		folder.fs.readdirSync(folder.dir).forEach(function (file) {
			if (!/\.js$/i.test(file) || file.toLowerCase() === 'mods.js') return;
			const full = folder.path.join(folder.dir, file);
			try {
				if (!folder.fs.statSync(full).isFile()) return;
				mods.push({ file: file, meta: readHeader(folder.fs.readFileSync(full, 'utf8')) });
			} catch (e) { console.warn('[Mod loader] Could not read ' + file, e); }
		});
		return planLoad(mods);
	}

	/* ------------------------------------------------------------------ Loading */
	function loadAll(list) {
		console.info('[Mod loader] Loading: ' + (list.join(', ') || 'no mods found'));
		(function loadNext(i) {
			if (i >= list.length) return;
			const script = document.createElement('script');
			script.src = FOLDER + encodeURIComponent(list[i]);
			script.onload = function () { loadNext(i + 1); };
			script.onerror = function () {
				console.warn('[Mod loader] Could not load ' + script.src);
				loadNext(i + 1);
			};
			document.body.appendChild(script);
		})(0);
	}

	try { setupSettings(); } catch (e) { console.error('[Mod loader]', e); }
	let plan = { order: [], notes: [] };
	try { plan = findMods(); } catch (e) { console.error('[Mod loader]', e); }
	plan.notes.forEach(function (n) { console.warn('[Mod loader] ' + n); });
	if (plan.notes.length) showWarning('Trimps Mod Loader: ' + plan.notes.join('. ') + '.');
	loadAll(plan.order);
})();
