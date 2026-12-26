// Trimps – Loomsmith 1.2.0 (Steam mod)
//
// Adds an Optimize button to the Heirlooms window, next to Unequip, Equip, Carry and so on. It works
// out the best upgrades the selected heirloom can still take and shows them on the heirloom itself
// (old -> new, how many, what they cost), with a menu under it to pick a goal. Nothing changes until
// you press Apply. While the menu is open you can click through your heirlooms and see each one's
// plan. Works for Shields, Staffs and Cores in both universes. Turn it off in Settings > Mods.
//
// Not weighed, because there is no fair way to compare them: drop rates, Player and Trainer
// Efficiency, Storage Size and Trimp Block. It never adds or replaces mods, only upgrades them.
//
// The idea and the maths are not ours:
//   Heirlooms by omsi (https://omsi6.github.io/heirlooms/), built on nsheetz's heirloom spreadsheet, with
//   work by GhostFrog (Miner Efficiency) and surstromming (Inequality), and swaq and bhad's Spire
//   calculator (http://swaqvalley.com/td_calc/).
//   As adapted to run inside the game by SadAugust in AutoTrimps
//   (https://github.com/SadAugust/AutoTrimps, mods/heirloomCalc.js, GPL-3.0). The gain formulas and the
//   Spire simulation below are adapted from there, so this file is under the GPL-3.0 too
//   (https://www.gnu.org/licenses/gpl-3.0).
//   Changes: a new window and new goals; steps, caps and prices are read from the game; and where the
//   calculators and Trimps 5.10.1 disagree, this follows the game: base crit damage, Crit Chance from
//   Nurture, mutations and the Spire, the 900% crit cap, Inequality (value / 1000), Parity Power
//   (1 + value / 1000), Suprism, level 8 Frost Trap damage, and Void Map Drop Chance, which counts by the
//   Void Maps it really adds (see voidRate) with our own weights. Rushing the next crit tier is only
//   chosen when it is better for the whole goal, not just for damage.
//
// The game files are never changed. Four game functions are wrapped (the wrapper calls the game's
// original, then adds one step): selectHeirloom (draw the plan), selectMod and toggleHeirlooms (close the
// menu) and hideHeirloomSelectButtons (take the menu away). Upgrades are bought with the game's own
// upgradeMod. These and the functions the plan relies on are compared with a fingerprint of the
// version this was made for; if a Trimps update changed one, Optimize stays off and says why. Set
// IGNORE_VERSION_CHECK = true to use it anyway.
//
// Needs Trimps Mod Loader (mods/mods.js).

(function () {
	'use strict';

	const VERSION = '1.2.0';
	const IGNORE_VERSION_CHECK = false;
	const FINGERPRINTS = {
		selectHeirloom: 'd2dd1d56',
		selectMod: '5bc7f4cd',
		hideHeirloomSelectButtons: 'd25d9dbc',
		toggleHeirlooms: '2c84da84',
		populateHeirloomWindow: '6b84c797',
		displaySelectedHeirloom: '32cf1692',
		upgradeMod: 'b679b1d5',
		getSelectedHeirloom: '3e607de8',
		getModUpgradeCost: 'a79abe8e',
		getModUpgradeValue: 'f317bde8',
		getStepPriceIncrease: 'f8fb1785',
		getHeirloomBaseValue: '18a6a642',
		getTotalHeirloomRefundValue: '1b27f7a0',
		getNuSpendMult: '6469b57b',
		getModReplaceCost: '34f4f09b',
		scaleHeirloomModUniverse: '29a2f0c2',
		getHazardGammaBonus: 'd0623197',
		getHazardParityMult: '183c19ba',
		getPlayerCritChance: 'fa795d50',
		getPlayerCritDamageMult: '69e20d6a',
		getMegaCritDamageMult: '4ecb583f',
		getEnergyShieldMult: 'fb874178',
		checkVoidMap: 'b5a9f088',
		getVoidMaxLevel: '176dc1b9',
	};

	/* ------------------------------------------------------------------ Goals */
	// What each mod counts for, and the custom weight boxes. A weight multiplies the value of a mod: at 11.25,
	// a Pet Exp upgrade worth 1% counts like 11.25% damage. The defaults are omsi's, except for
	// Void Maps, Seeds (AutoTrimps) and the small weights for the other gathering mods (ours, see GOALS).
	const WEIGHTS = {
		vm: { name: 'Void Maps', mods: ['voidMaps'], text: 'How much Void Map Drop Chance counts against damage. Balanced uses 2, the Void Maps goal uses 12.' },
		hp: { name: 'Health', mods: ['trimpHealth', 'breedSpeed', 'prismatic'], text: 'How much Trimp Health counts against damage. Also used for Breed Speed in Universe 1 and Prismatic Shield in Universe 2. At 1 it counts the same as damage.' },
		equality: { name: 'Equality', mods: ['inequality'], text: 'The number of Equality levels active in the hardest zones of your run. More levels make Inequality worth more.' },
		xp: { name: 'Pet Exp', mods: ['FluffyExp'], text: 'How much Pet Exp counts against gathering. The usual value is 11.25.' },
		metal: { name: 'Metal', mods: ['MinerSpeed', 'allMetal'], text: 'How much Miner Efficiency counts. The usual value is 1.' },
		food: { name: 'Food', mods: ['FarmerSpeed', 'allFood'], text: 'How much Farmer Efficiency counts. Balanced uses 0.25.' },
		wood: { name: 'Wood', mods: ['LumberjackSpeed', 'allWood'], text: 'How much Lumberjack Efficiency counts. Balanced uses 0.25.' },
		science: { name: 'Science', mods: ['ScientistSpeed'], text: 'How much Scientist Efficiency counts. Balanced uses 0.1.' },
		gems: { name: 'Dragimps', mods: ['DragimpSpeed'], text: 'How much Dragimp Efficiency counts. Balanced uses 0.1.' },
		frags: { name: 'Explorers', mods: ['ExplorerSpeed'], text: 'How much Explorer Efficiency counts. Balanced uses 0.1.' },
		parity: { name: 'Parity', mods: ['ParityPower'], text: 'How much Parity Power counts. The usual value is 1.' },
		seeds: { name: 'Seeds', mods: ['SeedDrop'], text: 'How much Seed Drop Rate counts. The usual value is 2.' },
		levels: { name: 'Weapon levels', mods: ['MinerSpeed', 'FarmerSpeed', 'LumberjackSpeed', 'ScientistSpeed', 'DragimpSpeed', 'ExplorerSpeed', 'allMetal', 'allFood', 'allWood', 'ParityPower'], text: 'The average weapon level (not prestige) at the end of your run. Gathering is worth less the higher it is. The usual value is 90.' },
		trap: { name: 'Spire damage', mods: ['fireTrap', 'poisonTrap', 'lightningTrap', 'strengthEffect', 'condenserEffect'], text: 'How much the damage of your Spire counts.' },
		rs: { name: 'Runestones', mods: ['runestones'], text: 'How much Runestone Drop Rate counts.' },
	};
	// text: shown under the goals. needs: only offered when the heirloom has one of these mods, and for a Staff
	// only when Balanced would also count something else on it (see goalsFor).
	// omsi's page skips the gathering mods other than Miner and Parity because they are hard to weigh, not
	// because they are worthless. Balanced gives them a little: enough for their cheap first upgrades, while
	// Pet Exp and metal still get most of the Nullifium.
	const GOALS = {
		Shield: [
			{ key: 'balanced', name: 'Balanced', w: { vm: 2 }, text: 'Damage, with a fair share for Void Maps.' },
			{ key: 'damage', name: 'Damage', w: {}, text: 'Only damage.' },
			{ key: 'voids', name: 'Void Maps', w: { vm: 12 }, needs: ['voidMaps'], text: 'Void Maps first, then damage.' },
			{ key: 'health', name: 'Damage + Health', w: { vm: 2, hp: 1 }, needs: ['trimpHealth', 'breedSpeed', 'prismatic'], text: 'Like Balanced, with health counting as much as damage.' },
		],
		Staff: [
			{ key: 'balanced', name: 'Balanced', w: { xp: 11.25, metal: 1, parity: 1, seeds: 2, food: 0.25, wood: 0.25, science: 0.1, gems: 0.1, frags: 0.1 }, text: 'Pet Exp and metal first, with a little of everything else.' },
			{ key: 'xp', name: 'Pet Exp', w: { xp: 11.25 }, needs: ['FluffyExp'], text: 'Only Pet Exp.' },
			{ key: 'metal', name: 'Metal', w: { metal: 1, parity: 1 }, needs: ['MinerSpeed', 'allMetal'], text: 'Only Miner Efficiency and Parity Power.' },
			{ key: 'food', name: 'Food', w: { food: 1, parity: 1 }, needs: ['FarmerSpeed', 'allFood'], text: 'Only Farmer Efficiency and Parity Power.' },
			{ key: 'wood', name: 'Wood', w: { wood: 1, parity: 1 }, needs: ['LumberjackSpeed', 'allWood'], text: 'Only Lumberjack Efficiency and Parity Power.' },
			{ key: 'science', name: 'Science', w: { science: 1 }, needs: ['ScientistSpeed'], text: 'Only Scientist Efficiency.' },
			{ key: 'seeds', name: 'Seeds', w: { seeds: 2 }, needs: ['SeedDrop'], text: 'Only Seed Drop Rate.' },
		],
		Core: [
			{ key: 'balanced', name: 'Balanced', w: { trap: 1, rs: 1 }, text: 'Spire damage and Runestone Drop Rate.' },
			{ key: 'income', name: 'Runestones', w: { income: 1 }, text: 'Whatever earns the most Runestones, damage included.' },
			{ key: 'trap', name: 'Spire damage', w: { trap: 1 }, text: 'Only the damage of your Spire.' },
		],
	};

	const STORE = 'loomsmith';
	let store = { goal: {}, custom: {} };
	try {
		const saved = JSON.parse(localStorage.getItem(STORE));
		if (saved && saved.goal && saved.custom) store = saved;
	} catch (e) { /* no storage, or not ours */ }
	function keep() { try { localStorage.setItem(STORE, JSON.stringify(store)); } catch (e) { /* no storage */ } }

	function hasMod(loom, names) { return loom.mods.some(function (m) { return names.indexOf(m[0]) >= 0; }); }
	function goalsFor(loom) {
		return GOALS[loom.type].filter(function (g) {
			if (!g.needs) return true;
			if (!hasMod(loom, g.needs)) return false;
			// With nothing else to choose from, the goal would give the same plan as Balanced.
			return loom.type !== 'Staff' || loom.mods.some(function (m) { const k = WEIGHT_OF[m[0]]; return k && GOALS.Staff[0].w[k] && !g.w[k]; });
		});
	}
	function goalKey(loom) {
		const key = store.goal[loom.type];
		if (key === 'custom') return key;
		return goalsFor(loom).some(function (g) { return g.key === key; }) ? key : 'balanced';
	}
	// Every weight, with zeros for what the goal does not mention.
	function fullWeights(w) {
		const all = { income: 0 };
		Object.keys(WEIGHTS).forEach(function (k) { all[k] = 0; });
		all.levels = 90;
		all.equality = Math.min(game.portal.Equality.radLevel, 100);
		Object.keys(w || {}).forEach(function (k) { if (isFinite(w[k]) && w[k] >= 0) all[k] = Number(w[k]); });
		return all;
	}
	function weightsFor(loom, key) {
		if (key === 'custom') return fullWeights(store.custom[loom.type]);
		return fullWeights(GOALS[loom.type].filter(function (g) { return g.key === key; })[0].w);
	}

	/* ------------------------------------------------------------------ Spire (Cores) */
	// swaq and bhad's Spire calculator: what health an enemy needs to survive your Spire, and the average
	// Runestones per enemy. Returns null when there is no Spire to measure.
	const TRAPS = {
		fireDmg: [0, 50, 500, 2500, 5e3, 1e4, 1e5, 1e6, 1e8, 1e10, 1e12],
		frostDmg: [0, 10, 50, 500, 2500, 5000, 25000, 50000, 100000],
		frostSlow: [0, 3, 4, 4, 4, 4, 5, 5, 5],
		frostRs: [0, 0, 0, 0, 0, 0.02, 0.02, 0.04, 0.06],
		poison: [0, 5, 10, 10, 20, 40, 80, 160, 480, 1920],
		lightDmg: [0, 50, 500, 5000, 5000, 5e4, 5e5, 5e5],
		lightBuff: [0, 2, 2, 4, 4, 4, 8, 8],
		lightLen: [0, 1, 2, 2, 2, 3, 3, 3],
	};
	function makeSpire() {
		const layout = playerSpire.layout;
		if (!layout || !layout.length) return null;
		const lvl = {};
		['Fire', 'Frost', 'Poison', 'Lightning'].forEach(function (t) { lvl[t] = playerSpireTraps[t].level; });
		function at(table, level) { return table[Math.min(level, table.length - 1)]; }
		const fireDmg = at(TRAPS.fireDmg, lvl.Fire), frostDmg = at(TRAPS.frostDmg, lvl.Frost), frostSlow = at(TRAPS.frostSlow, lvl.Frost);
		const poisonBase = at(TRAPS.poison, lvl.Poison), lightDmg = at(TRAPS.lightDmg, lvl.Lightning), lightBuff = at(TRAPS.lightBuff, lvl.Lightning), lightLen = at(TRAPS.lightLen, lvl.Lightning);
		const cells = layout.map(function (c, i) { return { type: (c.trap && c.trap.name) || 'Empty', row: Math.floor(i / 5), chilled: false, frozen: false, shocked: false }; });
		const strengthRow = {}, column = [0, 0, 0, 0, 0];
		cells.forEach(function (c, i) {
			if (c.type === 'Strength') strengthRow[c.row] = true;
			if (c.type === 'Lightning') column[i % 5]++;
		});
		const last = cells.length - 1;
		let core;

		function colMult(i) { return lvl.Lightning >= 4 ? 1 + (lvl.Lightning >= 7 ? 0.2 : 0.1) * column[i % 5] * core.lightningTrap : 1; }
		function shockMult(left, times, condenser) {
			if (left - times <= 0) return 1;
			return condenser ? 2 : lightBuff * core.lightningTrap;
		}
		function repeat(c, base, first, shocked) {
			let sum = first;
			if (c.chilled || c.frozen) sum += base * shockMult(shocked, 1);
			if (c.frozen) sum += base * shockMult(shocked, 2);
			return sum;
		}
		function fire(i, c, shocked) {
			const base = fireDmg * core.fireTrap * colMult(i);
			let sum = repeat(c, base, c.shocked ? base * lightBuff * core.lightningTrap : base, shocked);
			if (strengthRow[c.row]) sum *= 2 * core.strengthEffect;
			if (c.chilled && lvl.Frost >= 3) sum *= 1.25;
			return sum;
		}
		function poison(i, c, shocked, hp, taken) {
			let base = poisonBase * colMult(i) * core.poisonTrap;
			if (lvl.Poison >= 3) {
				if (i > 0 && cells[i - 1].type === 'Poison') base *= 3;
				if (i < last && cells[i + 1].type === 'Poison') base *= 3;
				if (hp && lvl.Poison >= 5 && taken > 0.25 * hp) base *= 5;
			}
			if (i < last && lvl.Frost >= 4 && cells[i + 1].type === 'Frost') base *= 4;
			let stack = c.shocked ? base * lightBuff * core.lightningTrap : base;
			let damage = stack;
			if (c.chilled || c.frozen) { stack += base * shockMult(shocked, 1); damage += stack; }
			if (c.frozen) { stack += base * shockMult(shocked, 2); damage += stack; }
			return { stack: stack, damage: damage };
		}
		function lightning(c) {
			const base = lightDmg * core.lightningTrap, mult = lightBuff * core.lightningTrap;
			let sum = c.shocked ? base * mult : base;
			if (c.chilled || c.frozen) sum += base * mult;
			if (c.frozen) sum += base * mult;
			return sum;
		}
		function strength(c, shocked) {
			let fires = 0;
			for (let i = c.row * 5; i < c.row * 5 + 5 && i <= last; i++) if (cells[i].type === 'Fire') fires += colMult(i);
			let base = fireDmg * core.fireTrap * 2 * core.strengthEffect * fires;
			if (c.chilled && lvl.Frost >= 3) base *= 1.25;
			return repeat(c, base, c.shocked ? base * lightBuff * core.lightningTrap : base, shocked);
		}
		function condenser(c, shocked) {
			const base = 0.25 * core.condenserEffect;
			let mult = (c.shocked ? 2 : 1) * base + 1, factor = mult;
			if (c.chilled || c.frozen) { mult *= base * shockMult(shocked, 1, true) + 1; factor += mult; }
			if (c.frozen) { mult *= base * shockMult(shocked, 2, true) + 1; factor += mult; }
			return { mult: mult, factor: factor };
		}
		// One enemy walking through. first: also works out where it is chilled, frozen and shocked, which
		// does not depend on its health, and how long it takes.
		let ticks = 0, toxicity = 0;
		function walk(hp, first) {
			let taken = 0, chilled = 0, frozen = 0, shocked = 0, stack = 0;
			if (first) ticks = 0;
			for (let i = 0; i <= last; i++) {
				const c = cells[i];
				let add = 0, addStack = 0;
				if (first) {
					c.chilled = chilled > 0 && frozen === 0;
					if (c.chilled) chilled--;
					c.frozen = frozen > 0 && chilled === 0 && !c.chilled;
					if (c.frozen) frozen--;
					c.shocked = shocked > 0;
				}
				switch (c.type) {
					case 'Fire': add = fire(i, c, shocked); break;
					case 'Frost':
						add = c.shocked ? frostDmg * lightBuff * core.lightningTrap : frostDmg;
						if (first) { chilled = frostSlow * (c.shocked ? 2 : 1); if (c.frozen) { frozen = 0; c.frozen = false; } }
						break;
					case 'Poison': { const p = poison(i, c, shocked, hp, taken); addStack = p.stack; add = p.damage; break; }
					case 'Lightning': shocked = lightLen; add = lightning(c); break;
					case 'Strength': add = strength(c, shocked); break;
					case 'Condenser': { const k = condenser(c, shocked); add = stack * k.factor; stack *= k.mult; break; }
					case 'Knowledge': if (first && c.chilled) { chilled = 0; frozen = 5 * (c.shocked ? 2 : 1); } break;
				}
				if (hp && c.type === 'Fire' && lvl.Fire >= 4 && taken + add > hp * 0.8) add += hp * 0.2;
				else if (c.type !== 'Condenser') add += stack * (c.type === 'Frost' ? 1 : c.frozen ? 3 : c.chilled && c.type !== 'Knowledge' ? 2 : 1);
				stack += addStack;
				taken += add;
				if (first) {
					ticks++;
					if (c.chilled && c.type !== 'Knowledge' && c.type !== 'Frost') ticks++;
					if (c.frozen && c.type !== 'Frost') ticks += 2;
				}
				if (shocked < 0) shocked = 0;
				else if (shocked > 0 && c.type !== 'Lightning') shocked -= c.type === 'Frost' ? 1 : c.chilled && c.type !== 'Knowledge' ? 2 : c.frozen ? 3 : 1;
			}
			if (first) toxicity = stack;
			return taken;
		}
		function maxHealth() {
			let low = 0, high = walk(0, true);
			if (!(high > 0)) return 0;
			while (high < walk(high, false)) { low = high; high *= 10; }
			while (high - low > low * 1e-6 && high > low + 1) {
				const mid = low + (high - low) / 2;
				if (walk(mid, false) > mid) low = mid; else high = mid;
			}
			return Math.floor(low);
		}
		function enemyHealth(threat, roll) {
			const pct = Math.max(0.15, Math.min(0.85, 0.00053 * threat));
			return Math.floor((10 + threat * 4 + Math.pow(1.012, threat)) * (1 - pct + roll * pct));
		}
		function runestones(hp) {
			const escape = hp < 1460 ? 1 / 3 : hp < 6880 ? 0.96 - 0.086 * Math.log(hp) : hp < 1e4 ? 0.2 : 1 / (Math.log(hp * 10) / Math.LN10);
			const kill = 1 - escape;
			let min = 1, max = 5000, threat = 1;
			for (;;) {
				threat = (min + max) / 2;
				const health = enemyHealth(threat, kill);
				if (hp > health) min = threat; else max = threat;
				if ((health <= hp && hp - health <= 1) || max - min <= 1e-3) break;
			}
			let extra = Math.pow(1.00116, threat), sum = 0;
			if (cells[last].type === 'Fire' && lvl.Fire >= 7) extra *= lvl.Fire >= 9 ? 1.5 : 1.2;
			if (lvl.Frost >= 5) extra *= 1 + (ticks - cells.length) * at(TRAPS.frostRs, lvl.Frost);
			for (let i = 0; i < 1000; i++) {
				if (i / 1000 < kill) sum += (Math.ceil(enemyHealth(threat, i / 1000) / 600) + threat / 20) * extra;
				else if (lvl.Poison >= 6) sum += toxicity * 0.1;
			}
			return sum / 1000 * core.runestones;
		}
		return function (mods) {
			core = { fireTrap: 1, poisonTrap: 1, lightningTrap: 1, strengthEffect: 1, condenserEffect: 1, runestones: 1 };
			mods.forEach(function (m) { if (m[0] in core) core[m[0]] = 1 + m[1] / 100; });
			const hp = maxHealth();
			return { hp: hp, rs: hp > 0 ? runestones(hp) : 0 };
		};
	}

	/* ------------------------------------------------------------------ Gains */
	// Values are used as they count in this universe (most are a tenth in Universe 2).
	function scaled(loom, name, value) { return scaleHeirloomModUniverse(loom.type, name, value); }
	function valueOf(loom, mods, name) {
		for (let i = 0; i < mods.length; i++) if (mods[i][0] === name) return scaled(loom, name, mods[i][1]);
		return 0;
	}

	// Crit chance and damage (percent) you have without a Shield. Leaves out dailies and challenges.
	function critBase() {
		const u2 = game.global.universe === 2;
		const relent = u2 ? 0 : game.portal.Relentlessness.level;
		const nurture = u2 && game.challenges.Nurture.boostsActive() && game.challenges.Nurture.getLevel() >= 5;
		let chance = relent * 5 + 50 * Number(Fluffy.isRewardActive('critChance')) + 100 * u2SpireBonuses.critChance();
		let damage = 200 + (relent > 0 ? 100 : 0) + relent * 30; // 200: the 1 and the Elixir of Accuracy's 1 in getPlayerCritDamageMult
		if (u2) damage += game.portal.Criticality.radLevel * 10;
		if (nurture) { chance += 35; damage += 50; }
		if (u2 && u2Mutations.tree.CritChance.purchased) chance += 25;
		const mastery = game.talents.crit.purchased;
		return {
			chance: chance, damage: damage, shieldMult: mastery ? 1.5 : 1,
			mega: 5 + (Fluffy.isRewardActive('megaCrit') ? 2 : 0) + (mastery ? 1 : 0),
			dbl: Fluffy.isRewardActive('doubleCrit') ? 0.2 : 0,
		};
	}
	function critTier(crit, chanceMod) { return Math.floor(Math.min(900, crit.chance + chanceMod * crit.shieldMult) / 100 + 1e-9); }
	function critMult(crit, chanceMod, damageMod, dblMod) {
		const chance = Math.min(9, (crit.chance + chanceMod * crit.shieldMult) / 100 + 1e-12);
		const damage = (crit.damage + damageMod) / 100, dbl = crit.dbl + dblMod / 100;
		const tier = Math.floor(chance), part = chance - tier;
		function hit(t) { return t < 1 ? 1 : damage * Math.pow(crit.mega, t - 1); }
		return (1 - dbl) * ((1 - part) * hit(tier) + part * hit(tier + 1)) + dbl * ((1 - part) * hit(tier + 1) + part * hit(tier + 2));
	}
	function damageOf(loom, mods, ctx) {
		let mult = 1 + valueOf(loom, mods, 'trimpAttack') / 100;
		mult *= critMult(ctx.crit, valueOf(loom, mods, 'critChance'), valueOf(loom, mods, 'critDamage'), valueOf(loom, mods, 'doubleCrit'));
		if (game.global.universe === 2) {
			for (let i = 0; i < mods.length; i++) if (mods[i][0] === 'inequality') mult *= Math.pow((0.9 + 0.1 * mods[i][1] / 1000) / 0.9, ctx.w.equality);
		}
		return mult;
	}
	function gatherGain(ratio, levels) {
		if (!(levels > 0)) return 0;
		// Metal is worth weapon levels, and each costs 1.2x more. Written so high levels do not overflow.
		const small = Math.pow(1.2, -levels);
		return Math.log(ratio * (1 - small) + small) / Math.log(1.2) / levels;
	}

	// Void Maps per cell with this much drop chance (percent), from the game's checkVoidMap. The stat only
	// shortens the wait before a drop is possible; after that the chance climbs the same way for everyone.
	// omsi's formula counts 7% -> 8% as 14% more Void Maps, but it is about 0.2%, so it put nearly everything
	// into this mod. Leaves out Golden Voids, which start over each run.
	let afterWait = 0;
	function voidRate(loom, pct) {
		if (!afterWait) {
			// Average cells from the end of the wait to the drop (about 890).
			let left = 1;
			for (let n = 0; left > 1e-9; n++) { afterWait += left; left *= 1 - Math.floor(n / 10) / 50000; }
		}
		const zone = Math.min(200, getVoidMaxLevel()), nurture = game.challenges.Nurture;
		let wait = (zone > 80 ? 1000 + (zone - 80) * 13 : 1000) * (1 - pct / 100);
		if (nurture.boostsActive() && nurture.getLevel() >= 4) wait *= 0.8;
		// Hazardous and better with this mod: one more every 1,000 cells.
		return 1 / (wait + afterWait) + (loom.rarity >= 10 ? 0.001 : 0);
	}
	// Keeps a void weight meaning about the same on every tier. From Hazardous up each step adds far fewer Void
	// Maps, so one scale either ignores the mod there or fills older Shields with it. Tuned on fresh Shields
	// with every damage mod and a fair amount of Nullifium:
	// at 2 (Balanced) the mod gets a quarter to half of the Nullifium, at 12 (Void Maps) most of it.
	function voidScale(loom) { return loom.rarity >= 10 ? 20 : 2.5; }

	const WEIGHT_OF = {};
	Object.keys(WEIGHTS).forEach(function (k) { if (k !== 'levels') WEIGHTS[k].mods.forEach(function (m) { WEIGHT_OF[m] = k; }); });
	const DAMAGE_MODS = ['trimpAttack', 'critChance', 'critDamage', 'doubleCrit', 'inequality'];

	// What one more upgrade of mod i is worth: 0.01 = as good as 1% damage.
	function gain(loom, mods, i, ctx) {
		const name = mods[i][0], w = ctx.w, u2 = game.global.universe === 2;
		const next = mods.map(function (m, x) { return x === i ? [m[0], m[1] + ctx.info[i].step] : m; });
		if (loom.type === 'Core') {
			if (!ctx.spire) return 0;
			const now = ctx.now || (ctx.now = ctx.spire(mods));
			if (!(now.hp > 0) || !(name in { fireTrap: 1, poisonTrap: 1, lightningTrap: 1, strengthEffect: 1, condenserEffect: 1, runestones: 1 })) return 0;
			if (!w.income && !w[WEIGHT_OF[name]]) return 0;
			const then = ctx.spire(next);
			if (w.income) return (then.rs / now.rs - 1) * w.income;
			return name === 'runestones' ? (then.rs / now.rs - 1) * 0.971 * w.rs : (then.hp / now.hp - 1) * w.trap;
		}
		if (DAMAGE_MODS.indexOf(name) >= 0) return damageOf(loom, next, ctx) / damageOf(loom, mods, ctx) - 1;
		const value = scaled(loom, name, mods[i][1]), step = scaled(loom, name, ctx.info[i].step);
		switch (name) {
			case 'plaguebringer': return step / (value + 100);
			case 'gammaBurst': return step / (value + 100);
			case 'trimpHealth': return step * w.hp / (value + 100);
			case 'breedSpeed': return u2 || !(value > 0) ? 0 : Math.pow((value + step * w.hp) / value, 0.492524625) - 1; // log(1.01) / log(1 / 0.98)
			case 'prismatic': return u2 ? step * w.hp / (value + ctx.shield + 100) : 0;
			case 'voidMaps': return (voidRate(loom, value + step) / voidRate(loom, value) - 1) * voidScale(loom) * w.vm;
			case 'FluffyExp': return step * w.xp / (value + 100);
			case 'SeedDrop': return u2 ? step * w.seeds / (value + 100) : 0;
			case 'ParityPower': return gatherGain((1000 + mods[i][1] + ctx.info[i].step) / (1000 + mods[i][1]), w.levels) * w.parity;
		}
		if (WEIGHT_OF[name]) return gatherGain((value + 100 + step) / (value + 100), w.levels) * w[WEIGHT_OF[name]];
		return 0;
	}
	// How good the whole Shield is for the goal, on the same scale as the gains.
	function shieldScore(loom, mods, ctx) {
		let sum = Math.log(damageOf(loom, mods, ctx));
		mods.forEach(function (m) {
			const v = scaled(loom, m[0], m[1]), u2 = game.global.universe === 2;
			if (m[0] === 'plaguebringer' || m[0] === 'gammaBurst') sum += Math.log(v + 100);
			if (m[0] === 'voidMaps') sum += ctx.w.vm * voidScale(loom) * Math.log(voidRate(loom, v));
			if (m[0] === 'trimpHealth') sum += ctx.w.hp * Math.log(v + 100);
			if (m[0] === 'prismatic' && u2) sum += ctx.w.hp * Math.log(v + ctx.shield + 100);
			if (m[0] === 'breedSpeed' && !u2 && v > 0) sum += ctx.w.hp * 0.492524625 * Math.log(v);
		});
		return sum;
	}

	/* ------------------------------------------------------------------ The plan */
	function budget(loom) { return loom.type === 'Core' ? playerSpire.spirestones : Math.floor(game.global.nullifium * getNuSpendMult()); }
	function round2(n) { return Math.round(n * 100) / 100; }

	function modInfo(loom, name) {
		const config = game.heirlooms[loom.type][name];
		if (!config || name === 'empty') return null;
		const steps = (config.steps || game.heirlooms.defaultSteps)[loom.rarity];
		if (!steps || steps === -1) return null;
		return { soft: steps[1], step: steps[2], max: config.max ? config.max[loom.rarity] : 0 };
	}

	// Buys the upgrade with the most gain per Nullifium until the best one is not affordable, as omsi's does.
	function makePlan(loom, weights) {
		const base = getHeirloomBaseValue(loom) / 2, rise = game.heirlooms.priceIncrease[loom.rarity];
		const total = budget(loom), spent = getTotalHeirloomRefundValue(loom, true), free = total - spent;
		const info = loom.mods.map(function (m) { return modInfo(loom, m[0]); });
		const ctx = { w: weights, info: info, now: null };
		if (loom.type === 'Shield') {
			ctx.crit = critBase();
			// Universe 2 energy shield without the heirloom: 100% from the two upgrades, then Prismal, the pet and Suprism.
			ctx.shield = 100 + game.portal.Prismal.radLevel + 25 * Number(Fluffy.isRewardActive('prism'));
			if (autoBattle.oneTimers.Suprism.owned) ctx.shield += 100 * autoBattle.oneTimers.Suprism.getMult();
		}
		if (loom.type === 'Core') ctx.spire = makeSpire();

		// Same price and cap rules as the game's getModUpgradeCost.
		function price(i, value) {
			const x = info[i];
			if (!x || (x.max && value + x.step > x.max)) return Infinity;
			return Math.floor(value <= x.soft ? base : base * Math.pow(rise, (value - x.soft) / x.step));
		}
		function run(rushCrit) {
			const mods = loom.mods.map(function (m) { return [m[0], m[1]]; });
			const plan = { mods: mods, counts: mods.map(function () { return 0; }), costs: mods.map(function () { return 0; }), paid: 0, next: null, weighed: false };
			ctx.now = null;
			function buy(i) {
				const cost = price(i, mods[i][1]);
				if (cost > free - plan.paid) return false;
				plan.paid += cost;
				plan.costs[i] += cost;
				plan.counts[i]++;
				mods[i][1] = round2(mods[i][1] + info[i].step);
				ctx.now = null;
				return true;
			}
			if (rushCrit) {
				const ci = mods.findIndex(function (m) { return m[0] === 'critChance'; });
				if (ci < 0) return null;
				const tier = critTier(ctx.crit, scaled(loom, 'critChance', mods[ci][1]));
				if (tier >= 9) return null;
				while (critTier(ctx.crit, scaled(loom, 'critChance', mods[ci][1])) === tier) if (!buy(ci)) return null;
			}
			for (let guard = 0; guard < 20000; guard++) {
				let best = 0, bi = -1;
				for (let i = 0; i < mods.length; i++) {
					const cost = price(i, mods[i][1]);
					if (cost === Infinity) continue;
					const worth = gain(loom, mods, i, ctx) / cost;
					if (worth > best) { best = worth; bi = i; }
				}
				if (bi < 0) break;
				plan.weighed = true;
				if (!buy(bi)) {
					plan.next = { name: mods[bi][0], need: price(bi, mods[bi][1]) - (free - plan.paid) };
					break;
				}
			}
			return plan;
		}
		let plan = run(false);
		if (loom.type === 'Shield') {
			const rush = run(true);
			if (rush && shieldScore(loom, rush.mods, ctx) > shieldScore(loom, plan.mods, ctx)) plan = rush;
		}
		plan.total = total;
		plan.spent = spent;
		plan.free = free;
		plan.upgrades = plan.counts.reduce(function (a, b) { return a + b; }, 0);
		plan.atMax = loom.mods.map(function (m, i) { return !!info[i] && price(i, m[1]) === Infinity; });
		plan.result = plan.upgrades ? describe(loom, plan, ctx) : '';
		plan.noSpire = loom.type === 'Core' && (!ctx.spire || !(ctx.spire(loom.mods).hp > 0));
		return plan;
	}

	const RESULT_NAMES = { trimpHealth: 'Health', breedSpeed: 'Breed Speed', prismatic: 'Prismatic Shield' };
	function times(n) { return '×' + (n < 10 ? n.toFixed(2) : prettify(n)); }
	function describe(loom, plan, ctx) {
		const out = [];
		if (loom.type === 'Core') {
			const a = ctx.spire(loom.mods), b = ctx.spire(plan.mods);
			if (b.hp / a.hp >= 1.005) out.push('Spire damage ' + times(b.hp / a.hp));
			if (b.rs / a.rs >= 1.005) out.push('Runestones ' + times(b.rs / a.rs));
		}
		if (loom.type === 'Shield') {
			const d = damageOf(loom, plan.mods, ctx) / damageOf(loom, loom.mods, ctx);
			if (d >= 1.005) out.push('Damage ' + times(d));
		}
		loom.mods.forEach(function (m, i) {
			if (!plan.counts[i] || loom.type === 'Core' || DAMAGE_MODS.indexOf(m[0]) >= 0) return;
			const from = scaled(loom, m[0], m[1]), to = scaled(loom, m[0], plan.mods[i][1]), label = RESULT_NAMES[m[0]] || (WEIGHT_OF[m[0]] ? WEIGHTS[WEIGHT_OF[m[0]]].name : shortName(loom, m[0]));
			if (m[0] === 'voidMaps') out.push('Void Maps +' + ((voidRate(loom, to) / voidRate(loom, from) - 1) * 100).toFixed(1) + '%');
			else if (['plaguebringer', 'prismatic'].indexOf(m[0]) >= 0) out.push(label + ' +' + number(to - from) + '%');
			else if (m[0] === 'ParityPower') out.push(label + ' ' + times((1000 + plan.mods[i][1]) / (1000 + m[1])));
			else out.push(label + ' ' + times((100 + to) / (100 + from)));
		});
		return out.join(' · ');
	}

	/* ------------------------------------------------------------------ Drawing */
	// The game rounds to three digits, which would hide small changes: 136.25 would read as 136.
	function number(n) {
		if (Math.abs(n) >= 10000) return prettify(n);
		return String(Math.round(n * 1000) / 1000);
	}
	function shortName(loom, name) { return game.heirlooms[loom.type][name].name.replace(', additive', ''); }
	function esc(text) { return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

	let open = false, plan = null, planned = null;

	const CSS = String.raw`
/* Same green as Perkalator's gains; dark enough for its light text on every theme. */
.heirBtn.lsGo { background-color: #1d6a45; color: #eafff3; }
.heirBtn.lsGo:hover { background-color: #23855a; opacity: 1; }
.heirBtn.lsStop { background-color: #444; color: #fff; }
.heirBtn.lsStop:hover { background-color: #5a5a5a; }

.lsAlloc { display: flex; height: 0.7vw; margin: 0.35vw 0.8vw 0.5vw; border-radius: 1vw; overflow: hidden; background: rgba(255, 255, 255, 0.14); }
.lsAlloc i { display: block; height: 100%; background: #8a8f9d; }
.lsAlloc i.lsAdd { background: #68d391; }
.lsRow { display: flex; align-items: center; text-align: left; padding: 0 0.8vw; }
.lsRow > .lsMark { flex: none; width: 1.2vw; text-align: center; }
.lsRow > .heirloomMod { flex: 0 1 auto; white-space: nowrap; }
.lsRow.lsSame > .heirloomMod, .lsRow.lsSame > .lsMark { opacity: 0.55; }
.lsRight { flex: none; display: flex; align-items: center; margin-left: auto; font-size: 1.1vw; text-shadow: none; color: #cfd6e6; }
.lsRight > * + * { margin-left: 0.45vw; }
.lsChip { background: #1d6a45; color: #eafff3; border-radius: 1vw; padding: 0 0.6vw; font-weight: bold; }
.lsCost { min-width: 4.9vw; text-align: right; }
.lsOld { opacity: 0.75; }
.lsNew { color: #68d391; text-shadow: none; font-weight: bold; }
.lsArrow { color: #cfd6e6; text-shadow: none; opacity: 0.8; font-size: 0.8em; }

#lsMenu {
	margin-top: 0.5vw; padding: 0.7vw 0.9vw; text-align: left; font-size: 1.15vw; color: #fff;
	background: var(--nt-panel-2, #111); border: 0.2vw solid var(--nt-panel-2, #555); border-radius: var(--nt-radius, 0);
}
.lsLine { display: flex; align-items: center; flex-wrap: wrap; margin-bottom: 0.5vw; }
.lsLabel { min-width: 4.6vw; color: #b9c1d4; }
.lsWhy { margin: -0.4vw 0 0.5vw 4.6vw; }
.lsPick { cursor: pointer; padding: 0.15vw 0.7vw; margin: 0 0.3vw 0.2vw 0; border-radius: 1vw; background: var(--nt-panel-3, #333); color: #fff; }
.lsPick:hover { background: #5a6cf2; }
.lsPick.lsOn { background: #8d9bff; color: #111; }
.lsBox { margin: 0 0.7vw 0.2vw 0; white-space: nowrap; }
.lsBox input { width: 3.9vw; margin-left: 0.3vw; padding: 0 0.2vw; font-size: 1.1vw; background: #000; color: #fff; border: 1px solid #777; }
.lsWarn { color: #ffcf85; margin-bottom: 0.5vw; }
.lsSum { display: flex; align-items: center; border-top: 1px solid rgba(255, 255, 255, 0.18); padding-top: 0.5vw; }
.lsText { flex: 1 1 auto; }
.lsSmall { font-size: 0.98vw; color: #b9c1d4; }
.lsSum .heirBtn { flex: none; margin-left: 0.5vw; font-size: 1.2vw; }
/* The game's rename tip makes room for the menu while it is open. */
#selectedHeirloom.lsOpen .heirloomRenameTip { display: none; }
/* Only on a heirloom too tall for the window (see draw). */
.lsScroll { overflow-y: auto; }
#lsDone { margin-top: 0.5vw; font-size: 1.15vw; }
`;

	function removeMenu() {
		['lsMenu', 'lsDone'].forEach(function (id) { const e = document.getElementById(id); if (e) e.remove(); });
		const item = document.getElementById('selectedHeirloom');
		if (item) {
			item.classList.remove('lsOpen');
			item.parentNode.classList.remove('lsScroll');
			item.parentNode.style.maxHeight = '';
		}
		plan = null;
		planned = null;
	}

	// Puts the plan on the heirloom the game has just drawn. The game's own mod names stay, so clicking
	// one still opens the game's upgrade box.
	function decorate(loom) {
		const item = document.querySelector('#selectedHeirloom .selectedHeirloomItem');
		if (!item) return;
		const unit = loom.type === 'Core' ? 'Ss' : 'Nu', after = plan.spent + plan.paid;
		const spent = item.querySelector('.heirloomSpent');
		if (spent) {
			// Without the game's word Allocated: with the arrow the line would wrap.
			spent.innerHTML = prettify(plan.spent) + (plan.paid ? ' <span class="lsNew">→ ' + prettify(after) + '</span>' : '') + ' / ' + prettify(plan.total) + ' ' + unit
				+ ' - ' + prettify(Math.max(0, plan.total - after)) + ' Available';
			let br = spent.nextSibling;
			while (br && br.nodeName !== 'BR') br = br.nextSibling;
			const bar = document.createElement('div');
			bar.className = 'lsAlloc';
			const pct = function (n) { return (plan.total > 0 ? Math.min(100, n / plan.total * 100) : 0) + '%'; };
			bar.innerHTML = '<i style="width:' + pct(plan.spent) + '"></i><i class="lsAdd" style="width:' + pct(plan.paid) + '"></i>';
			if (br) br.parentNode.replaceChild(bar, br);
		}
		const names = Array.prototype.filter.call(item.querySelectorAll('.heirloomMod'), function (e) { return !e.classList.contains('innate'); });
		names.forEach(function (elem, i) {
			const mod = loom.mods[i], count = plan.counts[i];
			if (!mod) return;
			const row = document.createElement('div');
			row.className = 'lsRow' + (count ? '' : ' lsSame');
			const mark = document.createElement('span');
			mark.className = 'lsMark';
			const before = elem.previousSibling, br = elem.nextSibling;
			if (before && before.nodeType === 3) { mark.textContent = before.textContent.trim(); before.remove(); }
			elem.parentNode.insertBefore(row, elem);
			row.appendChild(mark);
			row.appendChild(elem);
			if (br && br.nodeName === 'BR') br.remove();
			let right = '';
			if (count) {
				let from = number(scaled(loom, mod[0], mod[1])), to = number(scaled(loom, mod[0], plan.mods[i][1]));
				if (from === to) { from = Math.round(scaled(loom, mod[0], mod[1])).toLocaleString('en-US'); to = Math.round(scaled(loom, mod[0], plan.mods[i][1])).toLocaleString('en-US'); }
				elem.innerHTML = '<span class="lsOld">' + from + '%</span> <span class="lsArrow">→</span> <span class="lsNew">' + to + '%</span> ' + shortName(loom, mod[0]);
				right = '<span class="lsChip">+' + count + '</span><span class="lsCost">' + prettify(plan.costs[i]) + ' ' + unit + '</span>';
			} else if (plan.atMax[i]) right = '<span>At max</span>';
			if (right) {
				const box = document.createElement('span');
				box.className = 'lsRight';
				box.innerHTML = right;
				row.appendChild(box);
			}
		});
		const innate = item.querySelector('.heirloomMod.innate[data-og]');
		if (innate && plan.paid) {
			const text = innate.getAttribute('data-og'), cut = text.indexOf('% ');
			// The innate bonus grows with what is allocated. The game works it out from a copy with the new mods.
			const copy = { type: loom.type, rarity: loom.rarity, replaceSpent: loom.replaceSpent, mods: loom.mods.map(function (m, i) { return [m[0], plan.mods[i][1], m[2], m[3] + plan.counts[i], m[4]]; }) };
			const value = loom.type === 'Shield' ? scaled(loom, 'gammaBurst', getHazardGammaBonus(copy)) : (getHazardParityMult(copy) - 1) * 100;
			if (cut > 0) {
				innate.setAttribute('data-og', text.slice(0, cut) + '% <span class=\'lsArrow\'>→</span> <span class=\'lsNew\'>' + prettify(value) + '%</span>' + text.slice(cut + 1));
				innate.innerHTML = innate.getAttribute('data-og');
			}
		}
	}

	function menuHtml(loom) {
		const key = goalKey(loom), core = loom.type === 'Core', unit = core ? 'Ss' : 'Nu';
		let html = '<div class="lsLine"><span class="lsLabel">Goal</span>' + goalsFor(loom).concat([{ key: 'custom', name: 'Custom' }]).map(function (g) {
			return '<span role="button" tabindex="0" class="lsPick noselect' + (g.key === key ? ' lsOn' : '') + '" data-goal="' + g.key + '">' + g.name + '</span>';
		}).join('') + '</div>';
		if (key !== 'custom') {
			html += '<div class="lsWhy lsSmall">' + goalsFor(loom).filter(function (g) { return g.key === key; })[0].text + '</div>';
		} else {
			const w = weightsFor(loom, key);
			const boxes = Object.keys(WEIGHTS).filter(function (k) { return hasMod(loom, WEIGHTS[k].mods); }).map(function (k) {
				return '<span class="lsBox" data-tip="' + k + '">' + WEIGHTS[k].name + '<input type="number" min="0" step="any" data-weight="' + k + '" value="' + w[k] + '" aria-label="' + WEIGHTS[k].name + '"></span>';
			}).join('');
			html += '<div class="lsLine"><span class="lsLabel">Weights</span>' + (boxes || '<span class="lsSmall">Nothing on this heirloom needs a weight.</span>') + '</div>';
		}
		const empty = loom.mods.filter(function (m) { return m[0] === 'empty'; }).length;
		if (empty) {
			html += '<div class="lsWarn">' + empty + ' empty mod slot' + (empty > 1 ? 's. Fill them' : '. Fill it') + ' first (' + prettify(getModReplaceCost(loom, ['empty'])) + ' ' + unit + (empty > 1 ? ' each' : '')
				+ '), or the plan puts that ' + (core ? 'Spirestone' : 'Nullifium') + ' into the other mods.</div>';
		}
		let next = '';
		if (plan.next) next = 'Next: ' + shortName(loom, plan.next.name) + ', needs ' + prettify(Math.ceil(plan.next.need / (core ? 1 : getNuSpendMult()))) + ' more ' + (core ? 'Spirestones' : 'Nullifium') + '.';
		let head, small = next;
		if (plan.upgrades) {
			head = '<b class="lsNew">' + esc(plan.result || plan.upgrades + ' upgrades') + '</b>';
			small = plan.upgrades + ' upgrade' + (plan.upgrades > 1 ? 's' : '') + ' for ' + prettify(plan.paid) + ' ' + unit + '. These can\'t be undone.' + (next ? '<br>' + next : '');
		} else if (plan.next) head = '<b>Nothing to upgrade right now.</b>';
		else if (plan.noSpire) { head = '<b>Your Spire deals no damage yet.</b>'; small = 'Place some traps first, so the Core can be measured.'; }
		else { head = '<b>Nothing here counts for this goal.</b>'; small = 'Every mod is at its max or not weighed. Try another goal.'; }
		return html + '<div class="lsSum"><div class="lsText">' + head + (small ? '<br><span class="lsSmall">' + small + '</span>' : '') + '</div>'
			+ (plan.upgrades ? '<div role="button" tabindex="0" class="heirBtn lsGo noselect" data-act="apply">Apply</div>' : '')
			+ '<div role="button" tabindex="0" class="heirBtn lsStop noselect" data-act="close">' + (plan.upgrades ? 'Cancel' : 'Close') + '</div></div>';
	}

	function draw() {
		const loom = getSelectedHeirloom();
		if (!loom || !loom.mods || !GOALS[loom.type]) return;
		try {
			plan = makePlan(loom, weightsFor(loom, goalKey(loom)));
		} catch (e) {
			console.error('[Loomsmith]', e);
			open = false;
			plan = null;
			showMessage('Optimize failed', 'Loomsmith could not work out this heirloom (' + esc(e && e.message || e) + '). Nothing was changed.');
			return;
		}
		planned = loom;
		decorate(loom);
		const menu = document.createElement('div');
		menu.id = 'lsMenu';
		menu.innerHTML = menuHtml(loom);
		menu.addEventListener('click', menuClick);
		menu.addEventListener('change', weightChanged);
		menu.addEventListener('keydown', menuKey);
		['keyup', 'keypress'].forEach(function (t) { menu.addEventListener(t, function (e) { if (e.target.nodeName === 'INPUT') e.stopPropagation(); }); });
		Array.prototype.forEach.call(menu.querySelectorAll('[data-tip]'), function (e) {
			const w = WEIGHTS[e.getAttribute('data-tip')];
			e.addEventListener('mouseover', function (ev) { tooltip(w.name, 'customText', ev, w.text); });
			e.addEventListener('mouseout', function () { tooltip('hide'); });
		});
		const item = document.getElementById('selectedHeirloom');
		item.classList.add('lsOpen');
		item.parentNode.insertBefore(menu, item.nextSibling);
		if (menu.getBoundingClientRect().bottom > window.innerHeight) {
			const column = item.parentNode;
			column.classList.add('lsScroll');
			column.style.maxHeight = Math.floor(window.innerHeight - column.getBoundingClientRect().top - 8) + 'px';
		}
	}
	// Has the game draw the selected heirloom again; our selectHeirloom wrapper adds the plan while open.
	function redraw() {
		const sel = game.global.selectedHeirloom;
		if (sel && sel.length) window.selectHeirloom(sel[0], sel[1]);
	}

	/* ------------------------------------------------------------------ Actions */
	function showMessage(title, text) {
		tooltip(title, 'customText', 'lock', text, false, 'center');
		if (typeof verticalCenterTooltip === 'function') verticalCenterTooltip();
	}
	function optimizeClicked() {
		tooltip('hide');
		if (changed.length) {
			showMessage('Optimize is off', 'A Trimps update changed ' + changed.join(', ') + ', so Optimize stays off until Loomsmith is updated. To use it anyway, set IGNORE_VERSION_CHECK = true in mods/loomsmith.js.');
			return;
		}
		open = !document.getElementById('lsMenu');
		redraw();
	}
	function menuClick(e) {
		const t = e.target.closest('[data-goal], [data-act]');
		if (!t) return;
		const goal = t.getAttribute('data-goal'), act = t.getAttribute('data-act');
		if (goal) {
			const type = planned.type;
			if (goal === 'custom' && !store.custom[type]) {
				// Custom starts from the goal you were on. The Core's Runestones goal has no weights of its own.
				const from = GOALS[type].filter(function (g) { return g.key === goalKey(planned) && !g.w.income; })[0] || GOALS[type][0];
				store.custom[type] = Object.assign({}, from.w);
			}
			store.goal[type] = goal;
			keep();
			redraw();
		}
		if (act === 'close') { open = false; redraw(); }
		if (act === 'apply') apply();
	}
	function weightChanged(e) {
		const key = e.target.getAttribute('data-weight');
		if (!key) return;
		const w = store.custom[planned.type] || {}, v = parseFloat(e.target.value);
		// An emptied box goes back to the usual value.
		if (v >= 0) w[key] = v; else delete w[key];
		if (!(v >= 0)) { const usual = GOALS[planned.type][0].w[key]; if (usual !== undefined) w[key] = usual; }
		store.custom[planned.type] = w;
		keep();
		tooltip('hide');
		setTimeout(redraw, 0); // after a click that caused this change has landed
	}
	function menuKey(e) {
		if (e.target.nodeName === 'INPUT') {
			e.stopPropagation(); // the game's hotkeys must not see what is typed here
			if (e.key === 'Enter' || e.key === 'Escape') e.target.blur();
		} else if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			e.stopPropagation();
			e.target.click();
		}
	}

	// Buys the plan with the game's own upgradeMod, which checks price and cap again.
	function apply() {
		const loom = getSelectedHeirloom(), todo = plan;
		if (!todo || loom !== planned || !todo.upgrades) return;
		// The heirloom must still be the one the plan was made for.
		if (getTotalHeirloomRefundValue(loom, true) !== todo.spent || budget(loom) < todo.spent + todo.paid) { redraw(); return; }
		open = false;
		let done = 0;
		todo.counts.forEach(function (count, i) {
			if (!count) return;
			const had = loom.mods[i][3];
			window.selectedMod = i;
			window.upgradeMod(true, count);
			// Should the game refuse the batch, buy what it does allow one at a time.
			while (loom.mods[i][3] - had < count) {
				const now = loom.mods[i][3];
				window.selectedMod = i;
				window.upgradeMod(true, 1);
				if (loom.mods[i][3] === now) break;
			}
			done += loom.mods[i][3] - had;
		});
		redraw();
		const note = document.createElement('div');
		note.id = 'lsDone';
		note.className = 'lsNew';
		note.textContent = done === todo.upgrades ? done + ' upgrade' + (done > 1 ? 's' : '') + ' applied.' : done + ' of ' + todo.upgrades + ' upgrades applied. The game did not allow the rest.';
		const after = document.getElementById('selectedHeirloom');
		after.parentNode.insertBefore(note, after.nextSibling);
	}

	/* ------------------------------------------------------------------ Start */
	// FNV-1a hash of a function's source (line endings ignored), as 8 hex digits.
	function fingerprint(fn) {
		while (typeof fn === 'function' && typeof fn.__original === 'function') fn = fn.__original;
		if (typeof fn !== 'function') return 'missing';
		const text = Function.prototype.toString.call(fn).replace(/\r\n?/g, '\n');
		let h = 0x811c9dc5;
		for (let i = 0; i < text.length; i++) {
			h ^= text.charCodeAt(i);
			h = Math.imul(h, 0x01000193);
		}
		return (h >>> 0).toString(16).padStart(8, '0');
	}
	const changed = [];
	function checkGameFunctions() {
		Object.keys(FINGERPRINTS).forEach(function (name) {
			const now = fingerprint(window[name]);
			if (now === FINGERPRINTS[name]) return;
			console.warn('[Loomsmith] Game function ' + name + ' changed, fingerprint now ' + now);
			if (!IGNORE_VERSION_CHECK || now === 'missing') changed.push(name + ' (now ' + now + ')');
		});
	}
	function enabled() { return TrimpsModLoader.value('lsOptimize') === 1; }

	function wrap(name, before, after) {
		const original = window[name];
		const wrapper = function () {
			if (before) try { before(); } catch (e) { console.error('[Loomsmith]', e); }
			const result = original.apply(this, arguments);
			if (after) try { after.apply(null, arguments); } catch (e) { console.error('[Loomsmith]', e); }
			return result;
		};
		wrapper.__original = original;
		window[name] = wrapper;
	}

	const buttons = [];
	function addButtons() {
		['equippedHeirloomsBtnGroup', 'carriedHeirloomsBtnGroup', 'extraHeirloomsBtnGroup'].forEach(function (id) {
			const group = document.getElementById(id);
			if (!group) return;
			const btn = document.createElement('div');
			btn.className = 'noselect heirloomBtnActive heirBtn lsGo';
			btn.setAttribute('role', 'button');
			btn.textContent = 'Optimize';
			btn.addEventListener('click', optimizeClicked);
			group.appendChild(document.createTextNode(' '));
			group.appendChild(btn);
			buttons.push(btn);
		});
	}
	function showButtons() {
		buttons.forEach(function (b) { b.style.display = enabled() ? '' : 'none'; });
		if (!enabled() && open) { open = false; removeMenu(); }
	}

	function start() {
		if (typeof TrimpsModLoader === 'undefined') {
			console.warn('[Loomsmith] needs Trimps Mod Loader (mods/mods.js)');
			return;
		}
		const style = document.createElement('style');
		style.id = 'lsStyle';
		style.textContent = CSS;
		document.head.appendChild(style);
		TrimpsModLoader.register({
			name: 'Loomsmith',
			options: [{
				key: 'lsOptimize',
				titles: ['Heirloom Optimizer: Off', 'Heirloom Optimizer: On'],
				fallback: 1,
				description: 'Adds an Optimize button for the selected Heirloom. It shows the best upgrades you can still afford on the Heirloom itself, for a goal you pick. Nothing changes until you press Apply.',
				onToggle: showButtons,
			}],
		});
		checkGameFunctions();
		addButtons();
		if (!changed.length) {
			wrap('hideHeirloomSelectButtons', removeMenu, null);
			// The heirloom icons pass their own element as noScreenUpdate, so only a real true means no drawing.
			wrap('selectHeirloom', null, function (number, location, noScreenUpdate) { if (open && heirloomsShown && enabled() && noScreenUpdate !== true) draw(); });
			wrap('selectMod', function () { if (open) { open = false; } removeMenu(); }, null);
			wrap('toggleHeirlooms', function () { open = false; removeMenu(); }, null);
		}
		// The setting comes from the save, which can load after this.
		setInterval(showButtons, 1000);
		showButtons();
		console.log('[Loomsmith] ' + VERSION + ' loaded');
	}

	window.Loomsmith = {
		version: VERSION,
		// For testing: the plan for an heirloom, without changing anything.
		plan: function (loom, goal) { return makePlan(loom, typeof goal === 'object' ? fullWeights(goal) : weightsFor(loom, goal || 'balanced')); },
		spire: makeSpire,
		critBase: critBase,
		fingerprint: fingerprint,
	};

	try { start(); } catch (e) { console.error('[Loomsmith]', e); }
})();
