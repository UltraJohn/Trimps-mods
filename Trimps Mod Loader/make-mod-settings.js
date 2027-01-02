// Makes mod-settings.js from mods.js, so the settings code only has to be changed in one place.
// Run it after every change to mods.js:  node "Trimps Mod Loader/make-mod-settings.js"
// Not a mod: don't put this file in the Trimps mods folder.
'use strict';
const fs = require('fs');
const path = require('path');

let src = fs.readFileSync(path.join(__dirname, 'mods.js'), 'utf8').replace(/\r\n/g, '\n');

// Takes the text from one marker up to another, and stops if mods.js no longer has them exactly once.
function between(from, to) {
	[from, to].forEach(function (m) { if (src.split(m).length !== 2) throw new Error('mods.js should have this once: ' + m); });
	return src.slice(src.indexOf(from), src.indexOf(to));
}
function replaceOnce(text, from, to) {
	if (text.split(from).length !== 2) throw new Error('expected once: ' + from);
	return text.replace(from, function () { return to; });
}

const version = /^\/\/ Trimps Mod Loader ([\d.]+)/.exec(src)[1];
let code = between("(function () {\n\t'use strict';\n", '\t/* ------------------------------------------------------------------ Finding the mods */');
const byName = between('\tfunction byName(a, b) {', '\t// Mods with @load-order first');

code = replaceOnce(code, "\t'use strict';\n", "\t'use strict';\n\n\t// The full Trimps Mod Loader, or this file, is already running.\n\tif (window.TrimpsModLoader) return;\n");
code = replaceOnce(code, "\t// Relative to index.html, which is where the game loads mods/mods.js from.\n\tconst FOLDER = 'mods/';\n\n", '');
code = replaceOnce(code, 'IGNORE_VERSION_CHECK = true in mods/mods.js', 'IGNORE_VERSION_CHECK = true in mod-settings.js');
code = code.replace(/\[Mod loader\]/g, '[Mod settings]').replace(/'Trimps Mod Loader( is running|: a Trimps)/g, "'Trimps Mod Settings$1")
	.replace("The loader needs an update", "It needs an update");

const header = `// Trimps Mod Settings ${version}
//
// The Settings > Mods tab from Trimps Mod Loader (https://github.com/UltraJohn/Trimps-mods), without
// the part that loads mods. It lets those mods keep their settings when another loader, such as
// GodNooNoo's, loads them from a link. With Trimps Mod Loader itself (mods/mods.js) you don't need it.
//
// For loaders: this file must have run before the mods start, because they register their settings
// when they start. So wait for it to load, or add every script with async = false, this one first.
//
// Made from mods.js by make-mod-settings.js. Change mods.js instead of this file.

`;
const out = header + code + byName.trimEnd() + "\n\n\ttry { setupSettings(); } catch (e) { console.error('[Mod settings]', e); }\n})();\n";
if (/\b(FOLDER|findMods|loadAll|modsFolder|planLoad|readHeader)\b/.test(out)) throw new Error('mod-settings.js still uses part of the mod loading');
fs.writeFileSync(path.join(__dirname, 'mod-settings.js'), out);
console.log('mod-settings.js ' + version + ' written');
