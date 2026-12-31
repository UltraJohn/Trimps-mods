// Trimps – Farmhand 1.0.1 (Steam mod)
//
// Finds the map level that gives the most loot. A calculator icon next to the map presets opens a
// line under the map settings. Press Calculate there and it tries each map level with your army and
// the map settings you have picked, then shows the best level and stance and how close second place
// is. Nothing is calculated until you press it, and the work is cut into short pieces so the game
// keeps running.
//  * Use fills in Level and Extra Zones. If you already own a map of that level that is as good as
//    one you would make now (same special modifier and biome), the button says Select map and picks
//    that one instead. Fragments are never spent and your saved presets are not changed.
//  * Details shows every level worth farming. Click a row to use that level instead: the line and its
//    button then follow that level, until you pick another one or calculate again.
//  * If your army, Zone or map settings change after that, the answer fades and says outdated.
//
// Like zFarm, every level up to your Zone counts, whatever the map costs. Extra Zones only count if you
// can afford them with the settings you have picked, or already own a good map of that level.
//
// Universe 1 only: the icon and line are hidden in Universe 2.
//
// Loot perks, staffs and imp bonuses are left out, because they raise every level alike. Not exact in
// Frigid, Decay, Balance, Trapper and Toxicity, whose effects change while you farm (Details says so).
//
// The idea, and the way of simulating a long farming session per level and stance, come from zFarm by
// Grimy (https://grimy.github.io/zfarm, WTFPL). The simulation here is new and follows Trimps 5.10.1.
//
// The game files are never changed and no game function is replaced. The combat formulas are copied
// from the game functions listed in FINGERPRINTS; if a Trimps update changed one, Calculate stays off
// and says why. Set IGNORE_VERSION_CHECK = true to use it anyway.
//
// Needs Trimps Mod Loader (mods/mods.js).

(function () {
	'use strict';

	const VERSION = '1.0.1';
	const IGNORE_VERSION_CHECK = false;
	const FINGERPRINTS = {
		calculateDamage: '248ce93d',
		startFight: 'ef40dcef',
		fight: 'cf9acd1b',
		battleCoordinator: '7e5c3740',
		battle: '4aab1c20',
		getRandomBadGuy: '069383a0',
		getRandomMapName: '8a5e0add',
		buildMapGrid: '731bb813',
		updateMapCost: '196c3de3',
		getMapMinMax: 'c256b0f6',
		createMap: '01552299',
		scaleToCurrentMap: '53ea46ab',
		rewardResource: '0d2267e5',
		resetEmpowerStacks: '8cfadba8',
		stackPoison: 'f1ca02b1',
		reduceSoldierHealth: 'e34cd7fa',
		getBadCoordLevel: 'd0b3f258',
		checkCrushedCrit: '7a0b8eaa',
		cacheReward: 'd4c26e5b',
		getEnemyAttack: '00cf3d62',
		getEnemyHealth: 'd0565966',
	};
	const ROUGH = ['Frigid', 'Decay', 'Balance', 'Trapper', 'Toxicity'];

	const COARSE_TICKS = 20000;  // first pass, to find the levels worth a closer look
	const FULL_TICKS = 864000;   // one day of game time
	const SLICE_MS = 12;         // work this long, then let the game run
	const KEEP = 0.75;           // Details lists levels at least this good compared with the best

	/* ------------------------------------------------------------------ Reading the game */
	function perk(name) { return getPerkLevel(name); }
	function daily(name) {
		const d = game.global.dailyChallenge[name];
		return challengeActive('Daily') && d ? d.strength : 0;
	}
	function dailyMult(name, stacks) { const s = daily(name); return s ? dailyModifiers[name].getMult(s, stacks) : 1; }

	// Attack in maps for the next army in X, without stacks that change during a fight: [lowest, highest].
	function trimpAttack() {
		const g = game.global, el = game.challenges.Electricity, ice = game.empowerments.Ice, d = g.dailyChallenge;
		let base = g.attack * game.resources.trimps.maxSoldiers;
		if (mutations.Magma.active()) base *= mutations.Magma.getTrimpDecay();
		base *= 1 + perk('Power') * game.portal.Power.modifier;
		base *= 1 + perk('Power_II') * game.portal.Power_II.modifier;
		const kept = [g.mapBonus, g.formation, g.titimpLeft, g.voidBuff, el.stacks, ice.currentDebuffPower];
		const stacked = ['weakness', 'rampage'].filter(function (n) { return d[n]; });
		const stacks = stacked.map(function (n) { return d[n].stacks; });
		try {
			g.mapBonus = 0; g.formation = 0; g.titimpLeft = 0; g.voidBuff = '';
			el.stacks = 0; ice.currentDebuffPower = 0;
			stacked.forEach(function (n) { d[n].stacks = 0; });
			return [calculateDamage(base, false, true, true, null, true), calculateDamage(base, true, true, true)];
		} finally {
			g.mapBonus = kept[0]; g.formation = kept[1]; g.titimpLeft = kept[2]; g.voidBuff = kept[3];
			el.stacks = kept[4]; ice.currentDebuffPower = kept[5];
			stacked.forEach(function (n, i) { d[n].stacks = stacks[i]; });
		}
	}
	// Health in maps of the next army in X, as startFight sets it.
	function trimpHealth() {
		const g = game.global, c = game.challenges;
		let hp = g.health * game.resources.trimps.maxSoldiers;
		if (game.jobs.Amalgamator.owned > 0) hp *= game.jobs.Amalgamator.getHealthMult();
		if (mutations.Magma.active()) hp *= mutations.Magma.getTrimpDecay();
		if (game.talents.mapHealth.purchased) hp *= 2;
		hp *= Math.pow(1.01, Math.max(0, g.lowestGen >= 0 && g.breedBack <= 0 ? g.lowestGen : g.lastLowGen));
		hp *= 1 + perk('Toughness') * game.portal.Toughness.modifier;
		hp *= Math.pow(1 + game.portal.Resilience.modifier, perk('Resilience'));
		hp *= 1 + game.goldenUpgrades.Battle.currentBonus;
		hp *= 1 + g.totalSquaredReward / 100;
		if (g.mayhemCompletions) hp *= c.Mayhem.getTrimpMult();
		if (g.pandCompletions) hp *= c.Pandemonium.getTrimpMult();
		if (g.desoCompletions) hp *= c.Desolation.getTrimpMult();
		hp *= 1 + perk('Toughness_II') * game.portal.Toughness_II.modifier;
		if (g.frigidCompletions > 0) hp *= c.Frigid.getTrimpMult();
		if (challengeActive('Balance')) hp *= c.Balance.getHealthMult();
		if (challengeActive('Life')) hp *= c.Life.getHealthMult();
		if (daily('pressure')) hp *= dailyModifiers.pressure.getMult(daily('pressure'), g.dailyChallenge.pressure.stacks);
		return calcHeirloomBonus('Shield', 'trimpHealth', hp);
	}
	function trimpBlock() {
		const kept = game.global.formation;
		try { game.global.formation = 0; return getBaseBlock() * game.resources.trimps.maxSoldiers; } finally { game.global.formation = kept; }
	}
	// Ticks (0.1 s) to breed the next army once one is sent.
	function breedTicks() {
		if (challengeActive('Trapper')) return 0;
		const t = game.resources.trimps;
		let employed = t.employed;
		if (game.permaBoneBonuses.multitasking.owned) employed *= 1 - game.permaBoneBonuses.multitasking.mult();
		const room = t.realMax() - employed, send = t.getCurrentSend();
		if (!(send < room)) return Infinity;
		// The game's cached value is log10(growth per tick) * 10, so this comes out in seconds.
		const seconds = Number(DecimalBreed.log10(new DecimalBreed(room).div(new DecimalBreed(room).minus(send))).div(breedCache.logPotencyMod));
		return isFinite(seconds) ? Math.max(0, Math.ceil(seconds * 10)) : 0;
	}
	// Enemy attack and health multipliers in maps that are the same for every level.
	function enemyMults() {
		const g = game.global, c = game.challenges;
		let atk = 1, hp = 1;
		hp *= dailyMult('badHealth') * dailyMult('badMapHealth');
		atk *= dailyMult('badStrength') * dailyMult('badMapStrength');
		if (challengeActive('Meditate')) { hp *= 2; atk *= 1.5; }
		if (challengeActive('Balance')) { hp *= 2; atk *= 2.35; }
		if (challengeActive('Life')) { hp *= 11; atk *= 6; }
		if (challengeActive('Toxicity')) { hp *= 2; atk *= 5; }
		if (challengeActive('Lead')) { const m = 1 + Math.min(c.Lead.stacks, 200) * 0.04; hp *= m; atk *= m; }
		if (challengeActive('Watch')) atk *= 1.25;
		if (challengeActive('Corrupted')) atk *= 3;
		if (challengeActive('Scientist') && getScientistLevel() === 5) atk *= 10;
		if (!challengeActive('Coordinate') && !challengeActive('Domination')) {
			let m = 1;
			if (challengeActive('Obliterated') || challengeActive('Eradicated')) {
				const o = c[g.challengeActive];
				m = (challengeActive('Eradicated') ? c.Eradicated.scaleModifier : 1e12) * Math.pow(o.zoneScaling, Math.floor(g.world / o.zoneScaleFreq));
			} else if (challengeActive('Frigid')) m = c.Frigid.getEnemyMult();
			else if (challengeActive('Experience')) m = c.Experience.getEnemyMult();
			hp *= m; atk *= m;
		}
		if (g.world >= mutations.Corruption.start(true) && mutations.Magma.active()) {
			atk *= (mutations.Corruption.statScale(3) / 2).toFixed(1);
			hp *= (mutations.Corruption.statScale(10) / 2).toFixed(1);
		}
		return { atk: atk, hp: hp };
	}
	// The enemies each biome can roll, and how often a map gets each biome.
	function enemyPools(biome) {
		const weights = {}, pools = [];
		if (biome === 'Random') {
			// The game never rolls the last name in its list.
			game.mapConfig.names.suffix.slice(0, -1).forEach(function (s) { const b = s.split('.')[1]; weights[b] = (weights[b] || 0) + 1; });
		} else weights[biome] = 1;
		Object.keys(weights).forEach(function (b) {
			const imps = [];
			Object.keys(game.badGuys).forEach(function (name) {
				const e = game.badGuys[name];
				if (e.locked || e.last || (e.world !== undefined && game.global.world < e.world)) return;
				if (e.location === 'All' || e.location === 'Maps' || e.location === b || e.location2 === b) imps.push([e.attack, e.health, e.fast ? 1 : 0]);
			});
			pools.push({ weight: weights[b], imps: imps });
		});
		return pools;
	}
	function mapSettings() {
		const perfect = checkPerfectChecked(), special = getSpecialModifierSetting();
		const slider = { size: getMapSliderValue('size'), loot: getMapSliderValue('loot'), difficulty: getMapSliderValue('difficulty') };
		const size = getMapMinMax('size', slider.size), loot = getMapMinMax('loot', slider.loot), dif = getMapMinMax('difficulty', slider.difficulty);
		return {
			perfect: perfect, special: special, biome: getMapBiomeSetting(), slider: slider,
			// Sizes are rounded down after the roll.
			size: perfect ? size[0] : Math.round((size[0] + size[1] - (size[1] > size[0] ? 1 : 0)) / 2),
			loot: perfect ? loot[1] : (loot[0] + loot[1]) / 2,
			difficulty: (perfect ? dif[0] : (dif[0] + dif[1]) / 2) + (challengeActive('Mapocalypse') ? game.challenges.Mapocalypse.difficultyIncrease : 0),
		};
	}
	// What a map would cost, from the game's updateMapCost (which only does the level that is filled in).
	function mapCost(level, set) {
		const world = game.global.world, extra = Math.max(0, level - world), lvl = Math.min(level, world);
		let c = (set.slider.size + set.slider.loot + set.slider.difficulty) * (world >= 60 ? 0.74 : 1);
		if (set.perfect) c += 6;
		c += 10 * extra;
		if (set.special !== '0') c += mapSpecialModifierConfig[set.special].costIncrease;
		c += lvl;
		c = Math.floor(c / 150 * Math.pow(1.14, c - 1) * lvl * 2 * Math.pow(1.03 + lvl / 50000, lvl));
		return set.biome === 'Random' ? c : c * 2;
	}
	// A map you own of this level that is at least about as good as one made with these settings.
	function ownedMap(level, set) {
		let best = null;
		game.global.mapsOwnedArray.forEach(function (m) {
			if (m.level !== level || m.noRecycle || ['Sea', 'Mountain', 'Forest', 'Depths', 'Plentiful'].indexOf(m.location) < 0) return;
			if ((m.bonus || '0') !== set.special || (set.biome !== 'Random' && m.location !== set.biome)) return;
			const loot = m.loot - (game.singleRunBonuses.goldMaps.owned ? 1 : 0) - (m.location === 'Plentiful' && game.global.decayDone ? 0.25 : 0);
			if (loot < set.loot - 0.05 || Number(m.difficulty) > set.difficulty + 0.05) return;
			if (!best || m.loot > best.loot) best = m;
		});
		return best;
	}
	function attackMs(special) {
		const g = game.global;
		let ms = 1000 * Math.pow(1 - game.portal.Agility.modifier, perk('Agility'));
		if (game.talents.hyperspeed.purchased) ms -= 100;
		if (special === 'fa') ms -= 100;
		else if (game.talents.hyperspeed2.purchased && g.world <= Math.floor((getHighestLevelCleared(false, true) + 1) * (game.talents.liquification3.purchased ? 0.75 : 0.5))) ms -= 100;
		return ms;
	}
	function stancesNow() {
		const uberWind = game.global.uberNature === 'Wind', list = [game.upgrades.Dominance.done ? 'D' : 'X'];
		// Wind Formation doubles loot like Scryer without halving attack, so outside Wind Zones Scryer never wins.
		if (game.global.world >= 60 && getHighestLevelCleared() >= 180 && (!uberWind || getEmpowerment() === 'Wind')) list.push('S');
		if (uberWind) list.push('W');
		return list;
	}

	function readGame() {
		const g = game.global, set = mapSettings(), atk = trimpAttack(), mult = enemyMults();
		const nature = getEmpowerment() || '', uber = nature && getUberEmpowerment() === nature, brought = Fluffy.isRewardActive('plaguebrought');
		const imports = Object.keys(game.unlocks.imps).filter(function (n) { return game.unlocks.imps[n] && game.badGuys[n].location === 'Maps'; });
		const exotic = imports.length * getExoticChance() / 100;
		const magimp = game.talents.magimp.purchased ? 2 / (99 - exotic * 100) : 0;
		return {
			set: set, world: g.world, stances: stancesNow(),
			atkMin: atk[0], atkMax: atk[1], health: trimpHealth(), block: trimpBlock(), breed: breedTicks(),
			ms: attackMs(set.special),
			crit: getPlayerCritChance(), doubleCrit: getPlayerDoubleCritChance(), critDamage: getPlayerCritDamageMult(), mega: getMegaCritDamageMult(2),
			overkill: perk('Overkill') * 0.005, overkillCells: getOverkillerCount(),
			plague: getPlaguebringerModifier(),
			gamma: getHeirloomBonus('Shield', 'gammaBurst') > 0 ? 1 + getHeirloomBonus('Shield', 'gammaBurst') / 100 : 0,
			gammaHits: (autoBattle.oneTimers.Burstier.owned ? 4 : 5) - (Fluffy.isRewardActive('scruffBurst') ? 1 : 0),
			nature: nature, uber: uber ? 1 : 0,
			natureMod: nature ? game.empowerments[nature].getModifier(0) : 0,
			natureHits: (uber ? 2 : 1) * (brought ? 2 : 1), brought: brought ? 2 : 1,
			retain: nature ? getRetainModifier(nature) : 0,
			windMax: game.empowerments.Wind.stackMax(),
			iceBonus: Fluffy.isRewardActive('naturesWrath') ? 2 : 1,
			enemyAtk: mult.atk, enemyHp: mult.hp,
			pools: enemyPools(set.biome), exotic: exotic, magimp: magimp,
			titimp: (game.unlocks.imps.Titimp ? exotic / imports.length : 0), magTitimp: game.unlocks.imps.Titimp ? magimp / imports.length : 0,
			bionic: game.talents.bionic2.purchased ? 1.5 : 1, reducer: game.talents.mapLoot.purchased ? 1 : 0,
			cache: set.special !== '0' && mapSpecialModifierConfig[set.special].cache ? 1 : 0,
			angelic: game.talents.angelic.purchased ? 1 : 0, reincarnate: Fluffy.isRewardActive('reincarnate') ? 1 : 0,
			challenge: g.challengeActive,
			allFast: challengeActive('Slow') ? 1 : 0, noFast: challengeActive('Nom') || challengeActive('Coordinate') ? 1 : 0,
			nom: challengeActive('Nom') ? 1 : 0, coordinate: challengeActive('Coordinate') ? 1 : 0, domination: challengeActive('Domination') ? 1 : 0,
			devastation: challengeActive('Devastation') ? 1 : 0, crushed: challengeActive('Crushed') ? 1 : 0,
			shatter: challengeActive('Frigid') && game.challenges.Frigid.warmth <= 0 ? 1 : 0,
			electric: challengeActive('Electricity') || challengeActive('Mapocalypse') ? 0.1 : 0, electricAttack: challengeActive('Electricity') ? 0.1 : 0,
			bleed: (challengeActive('Nom') || challengeActive('Toxicity') ? 0.05 : 0) + (challengeActive('Lead') ? Math.min(game.challenges.Lead.stacks, 200) * 0.0003 : 0) + (daily('bogged') ? 0.01 * daily('bogged') : 0),
			dPlague: 0.01 * daily('plague'), weakness: 0.01 * daily('weakness'),
			dCrit: daily('crits') ? dailyMult('crits') : 0,
			dodge: daily('slippery') && (daily('slippery') > 15) === (g.world % 2 === 0) ? dailyMult('slippery') : 0,
			mirror: daily('mirrored') ? dailyMult('mirrored') : 0, mirrorChance: daily('mirrored') ? dailyModifiers.mirrored.getReflectChance(daily('mirrored')) / 100 : 0,
			explode: daily('explosive') ? dailyMult('explosive') : 0, explodeAlways: daily('explosive') <= 15 ? 1 : 0,
			rampage: daily('rampage') ? 0.01 * Math.ceil(daily('rampage') / 10) : 0, rampageMax: daily('rampage') ? dailyModifiers.rampage.getMaxStacks(daily('rampage')) : 0,
			thirstFreq: daily('bloodthirst') ? dailyModifiers.bloodthirst.getFreq(daily('bloodthirst')) : 0, thirstMax: daily('bloodthirst') ? dailyModifiers.bloodthirst.getMaxStacks(daily('bloodthirst')) : 0,
		};
	}
	// One bad number would make the simulation run forever, so stop before it starts.
	function badInput(p) {
		const mayBeInfinite = ['breed'];
		return Object.keys(p).filter(function (k) { return typeof p[k] === 'number' && mayBeInfinite.indexOf(k) < 0 && !isFinite(p[k]) || p[k] !== p[k]; })[0]
			|| (!(p.atkMin > 0) ? 'atkMin' : !(p.health >= 1) ? 'health' : !(p.ms >= 50) ? 'ms' : p.pools.some(function (x) { return !x.imps.length; }) ? 'pools' : '');
	}

	/* ------------------------------------------------------------------ The simulation */
	const STANCE = { X: { atk: 1, hp: 1, loot: 1 }, D: { atk: 4, hp: 0.5, loot: 1 }, S: { atk: 0.5, hp: 0.5, loot: 2 }, W: { atk: 1, hp: 1, loot: 2 } };
	const HUGE = 1e305;

	// The game's Universe 1 getEnemyAttack and getEnemyHealth in maps, for cell 1 to size.
	function enemyStats(p, level) {
		const atk = [], hp = [];
		let coord = 1;
		if (p.coordinate) for (let x = 0; x < level - 1; x++) coord = Math.ceil(coord * 1.25);
		for (let i = 1; i <= p.set.size; i++) {
			let a = 50 * Math.sqrt(level) * Math.pow(3.27, level / 2) - 10;
			let h = 130 * Math.sqrt(level) * Math.pow(3.265, level / 2) - 110;
			if (level < 60) {
				a = (a * 0.375 + a * 0.7 * (i / 100)) * 0.85;
				h = (h * 0.4 + h * 0.4 * (i / 110)) * 0.75;
			} else {
				a = (a * 0.4 + a * 0.9 * (i / 100)) * Math.pow(1.15, level - 59);
				h = (h * 0.5 + h * 0.8 * (i / 100)) * Math.pow(1.1, level - 59);
			}
			if (level > 6) a *= 1.1;
			h *= 1.1;
			a *= p.set.difficulty * p.enemyAtk * coord;
			h *= p.set.difficulty * p.enemyHp * coord;
			if (p.domination) { a *= i === p.set.size ? 2.5 : 0.1; h *= i === p.set.size ? 7.5 : 0.1; }
			atk.push(Math.min(HUGE, a));
			hp.push(Math.min(HUGE, h));
		}
		return { atk: atk, hp: hp };
	}

	// Farms one level in one stance for a number of ticks, like the game's fight and startFight.
	function simulate(p, level, stance, maxTicks) {
		// Mulberry32: always the same rolls, so levels are compared fairly and a second run agrees.
		let seed = 987654321;
		function rnd() {
			seed = seed + 0x6D2B79F5 | 0;
			let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
			t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
			return ((t ^ t >>> 14) >>> 0) / 4294967296;
		}
		const st = STANCE[stance], stats = enemyStats(p, level), size = p.set.size, step = p.ms / 100;
		const attack = p.atkMin * st.atk * (level > p.world ? p.bionic : 1), spread = Math.max(0, p.atkMax / p.atkMin - 1);
		const maxHp = p.health * st.hp, block = p.block * st.hp;
		const afterKill = p.ms <= 900 ? 1 : 2, poison = p.nature === 'Poison', wind = p.nature === 'Wind', ice = p.nature === 'Ice';
		const windStance = stance === 'W' && wind && p.uber, critSure = Math.floor(p.crit), critPart = p.crit - critSure;
		const totalWeight = p.pools.reduce(function (s, x) { return s + x.weight; }, 0);
		let tick = 0, start = 0, sent = 0, hp = maxHp, stacks = nature0(), titimpEnd = 0, gammaCount = 0;
		let hitsTaken = 0, rampage = 0, thirst = 0, cells = 0, loot = 0, deaths = 0;
		let pool = null, okDamage = 0, okCount = 0, okShatter = false, plague = 0, plagueHits = 0;
		function nature0() { return p.nature ? 1 : 0; }
		function hurt(amount) {
			if (hp <= 0) return;
			const full = hp >= maxHp;
			if (p.shatter && amount >= maxHp / 5) amount = maxHp;
			hp -= amount;
			if (hp <= 0 && !full && p.reincarnate && rnd() < 0.2) hp = maxHp;
		}

		for (let cell = 0; tick < maxTicks; cell = (cell + 1) % size) {
			if (cell === 0) {
				let r = rnd() * totalWeight;
				pool = p.pools[p.pools.length - 1];
				for (let i = 0; i < p.pools.length; i++) { r -= p.pools[i].weight; if (r < 0) { pool = p.pools[i]; break; } }
				okCount = 0; plague = 0; plagueHits = 0;
			}
			const roll = rnd();
			const titimp = roll < p.titimp || (roll >= p.exotic && roll < p.exotic + p.magTitimp);
			const imp = roll < p.exotic + p.magimp ? null : pool.imps[Math.floor(rnd() * pool.imps.length)];
			const fast = p.allFast || (imp && imp[2] && !p.noFast);
			const enemyAtk = stats.atk[cell] * (imp ? imp[0] : 1), enemyMax = stats.hp[cell] * (imp ? imp[1] : 1);
			let enemy = enemyMax, nom = 1, killed = false;
			const boss = p.domination && cell === size - 1;

			// Damage carried over from the cell before.
			if (okCount) {
				if (okShatter) enemy = 0;
				else if (p.overkill) enemy -= okDamage * p.overkill;
			}
			if (enemy < 1) {
				killed = true; // costs no time at all
				if (okCount <= p.overkillCells) { okDamage = Math.min(HUGE, Math.abs(enemy)); okCount++; } else okCount = 0;
			} else {
				okCount = 0; okShatter = false;
				if (plague) {
					if (enemy > enemyMax * 0.05) enemy = Math.max(enemyMax * 0.05, enemy - plague);
					if (poison) stacks += Math.ceil(p.natureMod * plague * p.brought);
					else if (p.nature) stacks += Math.ceil(plagueHits * p.natureHits);
				}
			}
			plague = 0; plagueHits = 0;

			let turns = 0;
			while (!killed) {
				turns++;
				tick = start + Math.ceil(turns * step);
				if (tick >= maxTicks) break;
				if (wind && stacks > p.windMax) stacks = p.windMax;
				if (stacks > HUGE) stacks = HUGE;

				let hit = enemyAtk * nom * (0.8 + 0.4 * rnd());
				if (ice) hit *= Math.pow(p.natureMod, stacks);
				if (p.thirstFreq) hit *= 1 + 0.5 * Math.floor(thirst / p.thirstFreq);
				if (p.crushed && hp > block && rnd() < 0.5) hit *= 5;
				if (p.dCrit && rnd() < 0.25) hit *= p.dCrit;
				const rawHit = hit;
				hit = Math.max(0, hit - block);

				let mine = attack * (1 + spread * rnd());
				if (tick < titimpEnd) mine *= 2;
				if (ice) mine *= 1 + (1 - Math.pow(p.natureMod, stacks)) * p.iceBonus;
				if (p.weakness) mine *= 1 - p.weakness * Math.min(9, hitsTaken);
				if (p.electricAttack) mine *= Math.max(0, 1 - p.electricAttack * hitsTaken);
				if (p.rampage) mine *= 1 + p.rampage * rampage;
				if (p.crit >= 0) {
					let tier = critSure + (rnd() < critPart ? 1 : 0);
					if (p.doubleCrit && rnd() < p.doubleCrit) tier++;
					if (tier > 0) mine *= p.critDamage * Math.pow(p.mega, tier - 1);
				} else if (rnd() < -p.crit) mine *= 0.2;

				if (p.angelic) hp = Math.min(maxHp, hp * 1.5);
				const dodged = p.dodge && rnd() < p.dodge;
				let over = 0, shatter = false, attacked = false, wasHit = false, died = false, impOver = 0, carry = 0, carryHits = 0;
				if (fast) { hurt(hit); wasHit = true; }
				if (hp > 0) {
					if (!dodged) {
						if (poison) { enemy -= stacks * (p.uber ? 2 : 1); stacks += Math.ceil(p.natureMod * mine * p.brought); }
						if (mine >= enemy) over = mine - enemy;
						else if (p.plague) carry = mine * p.plague;
						enemy -= mine;
						attacked = true;
					}
					if (enemy < 1 && windStance && stacks < p.windMax) enemy = 1;
					if (!fast && enemy > 0) { hurt(hit); wasHit = true; }
				}
				if (enemy <= 0) enemy = 0;
				if (hp > 0 && p.gamma) {
					gammaCount++;
					if (gammaCount >= p.gammaHits) {
						gammaCount = p.gammaHits;
						if (enemy > 0) {
							const burst = mine * p.gamma;
							gammaCount = 0;
							enemy -= burst;
							if (enemy > 0 && p.plague) carry += burst * p.plague;
							if (windStance && enemy < 1) enemy = 1;
							else if (enemy <= 0) { over = -enemy; enemy = 0; }
							if (poison) stacks += Math.ceil(p.natureMod * burst * p.brought);
						}
					}
				}
				if (windStance) { over = 0; if (!carry) carry = 1; }
				if (ice && p.uber && stacks > 20 && enemy / enemyMax < 0.5) { enemy = 0; shatter = true; }
				if (p.mirror && attacked && hp > 0 && rnd() < p.mirrorChance) hurt(p.mirror * Math.min(enemyMax, mine));
				if (attacked) hp -= maxHp * (p.bleed + (p.dPlague + p.electric) * hitsTaken);
				if (wasHit) hitsTaken++;
				if (boss && enemy > 0 && enemy / enemyMax < 0.95) enemy += enemyMax * 0.05;
				if ((ice || wind) && attacked) stacks += p.natureHits;
				if (enemy > 0 && carry) { plague += carry; plagueHits += p.plague; }
				if (enemy <= 0) {
					killed = true;
					if (p.explode && (p.explodeAlways || maxHp > block)) hurt(Math.max(0, rawHit * p.explode - block));
					okCount = over > 0 || shatter ? 1 : 0;
					okDamage = Math.min(HUGE, over); okShatter = shatter;
				}
				if (hp <= 0) { died = true; impOver = -hp; }

				if (died) {
					// The game notices on the next attack, then sends the next army once it is bred.
					const noticed = killed ? tick + afterKill : start + Math.ceil((turns + 1) * step);
					deaths++;
					hp = maxHp - (p.devastation ? impOver * 7.5 : 0);
					start = Math.max(noticed + 1, sent + p.breed);
					if (hp < 1) { start = Math.max(start + Math.ceil(step) + 1, start + p.breed); hp = maxHp; }
					sent = start;
					hitsTaken = 0; rampage = 0; gammaCount = 0; turns = 0;
					if (p.thirstFreq && thirst < p.thirstMax) { thirst++; if (thirst < p.thirstMax && thirst % p.thirstFreq === 0 && !killed) enemy = enemyMax; }
					if (p.nom && !killed) { nom *= 1.25; enemy = Math.min(enemyMax, enemy + enemyMax * 0.05); }
					if (killed) { tick = start + Math.ceil(step); start = tick; }
				} else if (killed) { tick += afterKill; start = tick; }
			}
			if (!killed) break;

			cells++;
			thirst = 0;
			if (p.rampage && rampage < p.rampageMax) rampage++;
			if (titimp) {
				const left = Math.floor((titimpEnd - tick) / 10);
				titimpEnd = tick + 10 * (left > 0 ? Math.min(45, left + 30) : 30);
			}
			if (!p.cache) loot += wind ? 1 + Math.min(stacks, p.windMax) * p.natureMod : 1;
			if (p.nature) stacks = Math.min(HUGE, 1 + Math.ceil(stacks * p.retain));
			// A cache pays once per map, after the stacks were carried over.
			if (p.cache && cell === size - 1) loot += size * (wind ? 1 + stacks * p.natureMod : 1);
		}
		return { cells: cells / maxTicks * 10, loot: loot / maxTicks * 10 * st.loot, deaths: deaths };
	}
	function levelLoot(p, level) {
		if (level > p.world) return Math.pow(1.1, level - p.world);
		return Math.pow(0.8, Math.max(0, p.world - p.reducer - level));
	}

	/* ------------------------------------------------------------------ Calculating, in short pieces */
	// Every level up to your Zone, and the Extra Zones you can afford with these settings or own a good map of.
	function reachable(set) {
		const world = game.global.world, extra = getHighestLevelCleared() >= getUnlockZone('extra') ? 10 : 0, owned = game.resources.fragments.owned, list = [];
		for (let l = world + extra; l >= 6; l--) if (l <= world || mapCost(l, set) <= owned || ownedMap(l, set)) list.push(l);
		return list;
	}
	function rowFor(p, level, ticks) {
		const row = { level: level, loot: levelLoot(p, level), best: 0, stance: '' };
		p.stances.forEach(function (s) {
			const r = simulate(p, level, s, ticks);
			row[s] = { cells: r.cells, total: r.loot * row.loot, deaths: r.deaths };
			if (row[s].total > row.best) { row.best = row[s].total; row.stance = s; }
		});
		return row;
	}
	// Returns a function that does one bit of work and gives the result once it is done.
	function planner(p, levels) {
		const coarse = [], rows = [];
		let i = 0, best = 0, low = 0, todo = null;
		return function () {
			if (!todo) {
				if (i < levels.length && low < 3) {
					const r = rowFor(p, levels[i++], COARSE_TICKS);
					coarse.push(r);
					best = Math.max(best, r.best);
					// Going down, loot only falls once enemies are no problem any more.
					low = best > 0 && r.best < best * 0.6 ? low + 1 : 0;
					return null;
				}
				todo = coarse.filter(function (r) { return r.best > 0 && r.best >= best * (KEEP - 0.1); });
				return null;
			}
			if (todo.length) { rows.push(rowFor(p, todo.shift().level, FULL_TICKS)); return null; }
			const rank = rows.slice().sort(function (a, b) { return b.best - a.best; });
			return { p: p, first: rank[0] || null, second: rank[1] || null, rows: rows.filter(function (r) { return r.best >= rank[0].best * KEEP; }) };
		};
	}

	let job = 0, busy = false, result = null, resultKey = null, picked = null, problem = '', notice = '', open = false, stale = false;

	function snapshot(p) { return { p: p, levels: reachable(p.set).slice(0, 1) }; }
	// True when something changed that could change the answer. Small changes in strength do not count.
	function differs(a, b) {
		if (typeof a === 'number' && typeof b === 'number') return a !== b && !(Math.abs(a - b) <= 0.05 * Math.max(Math.abs(a), Math.abs(b)));
		if (a && b && typeof a === 'object' && typeof b === 'object') return Object.keys(a).length !== Object.keys(b).length || Object.keys(a).some(function (k) { return k === 'world' || k === 'levels' || k === 'slider' ? JSON.stringify(a[k]) !== JSON.stringify(b[k]) : differs(a[k], b[k]); });
		return a !== b;
	}

	function calculate() {
		if (busy || changed.length) return;
		problem = ''; result = null; picked = null; stale = false; open = false;
		let p, levels;
		try {
			p = readGame();
			levels = reachable(p.set);
			const bad = badInput(p);
			if (bad) { problem = 'Could not read your army (' + bad + ').'; console.warn('[Farmhand] bad input ' + bad, p); }
			else if (!levels.length) problem = 'Maps start at level 6.';
			else if (p.breed === Infinity) problem = 'You do not have enough Trimps to send an army.';
		} catch (e) { console.error('[Farmhand]', e); problem = 'Something went wrong, see the console (F12).'; }
		if (problem) { draw(); return; }
		const next = planner(p, levels), mine = ++job, began = performance.now();
		resultKey = snapshot(p);
		busy = true;
		draw();
		(function slice() {
			if (mine !== job) return;
			try {
				const until = performance.now() + SLICE_MS;
				do {
					const r = next();
					if (r) {
						busy = false;
						if (r.first) { result = r; result.took = performance.now() - began; } else problem = 'Your army is too weak to farm any map.';
						draw();
						return;
					}
				} while (performance.now() < until);
			} catch (e) { console.error('[Farmhand]', e); busy = false; problem = 'Something went wrong, see the console (F12).'; draw(); return; }
			setTimeout(slice, 4);
		})();
	}
	function cancel() { job++; busy = false; }

	/* ------------------------------------------------------------------ The line in the map chamber */
	const CSS = `
#fhLine { display: none; position: relative; height: 2.1vw; margin: 0 1px 0 -15px; padding: 0 0.5vw; align-items: center; white-space: nowrap; font-size: 1vw; background: rgba(0, 0, 0, 0.55); color: #fff; border-top: 1px solid rgba(255, 255, 255, 0.15); }
body.fhShown #fhLine { display: flex; }
body.fhShown #mapsHere.mapSize1 { height: calc(100vh - 31.5vw - 90px - 2.1vw); }
body.fhShown #mapsHere.mapSize2 { height: calc(100vh - 31.5vw - 2.5vw - 90px - 2.1vw); }
#fhLine > * + * { margin-left: 0.6vw; }
#fhText { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
#fhText b { color: #7dff8a; }
.fhDim { opacity: 0.8; }
.fhOld { opacity: 0.5; }
#fhText .fhOld b { color: inherit; }
.fhWarn { color: #f6c445; }
.fhBtn { flex: none; height: 1.55vw; line-height: 1.42vw; padding: 0 0.6vw; border: 1px solid #000; background: #337ab7; color: #fff; cursor: pointer; font-size: 0.92vw; }
.fhBtn:hover { filter: brightness(1.15); }
.fhBtn.fhGo { background: #449d44; }
.fhBtn.fhQuiet { background: #555; }
.fhBtn.fhOff { opacity: 0.55; cursor: default; }
#fhIcon { margin-left: 0.2vw; }
body.fhShown #fhIcon { color: #7dff8a; }
#fhDetails { position: absolute; left: 0; right: 0; top: 100%; z-index: 5; max-height: calc(100vh - 31.5vw + 2vw); overflow-y: auto; padding: 0.4vw 0.6vw 0.5vw; background: #222; color: #fff; border: 1px solid #888; box-shadow: 0 8px 18px rgba(0, 0, 0, 0.5); font-size: 0.9vw; line-height: 1.35; white-space: normal; }
#fhDetails table { width: 100%; }
#fhDetails th, #fhDetails td { text-align: right; padding: 0.05vw 0.5vw; }
#fhDetails th { font-weight: normal; opacity: 0.75; }
#fhDetails tbody tr { cursor: pointer; }
#fhDetails tbody tr.fhBest { background: rgba(80, 220, 110, 0.18); }
#fhDetails tbody tr:hover { background: rgba(140, 160, 255, 0.25); }
#fhDetails td.fhTop { color: #7dff8a; font-weight: bold; }
#fhNote { font-size: 0.8vw; opacity: 0.75; margin-top: 0.3vw; }
.fhNs #fhLine { background: var(--nt-bg-2); border-top-color: var(--nt-border); color: var(--nt-text); }
.fhNs #fhText b, .fhNs #fhDetails td.fhTop, body.fhNs.fhShown #fhIcon { color: var(--nt-success-l); }
.fhNs #fhText .fhOld b { color: inherit; }
.fhNs .fhWarn { color: var(--nt-warning); }
.fhNs .fhBtn { background: var(--nt-accent-2); border-color: var(--nt-accent); border-radius: var(--nt-radius-sm); }
.fhNs .fhBtn.fhGo { background: var(--nt-success); border-color: var(--nt-success); }
.fhNs .fhBtn.fhQuiet { background: var(--nt-panel-3); border-color: var(--nt-border); }
.fhNs #fhDetails { background: var(--nt-tip); color: var(--nt-text); border-color: var(--nt-border-2); border-radius: 0 0 8px 8px; }
`;
	let line = null, icon = null;

	function enabled() { return TrimpsModLoader.value('fhFarming') === 1; }
	function lineWanted() { return TrimpsModLoader.value('fhLine') === 1; }
	function chamberOpen() {
		return game.global.preMapsActive && !game.global.voidMapsToggled && document.getElementById('mapsCreateRow').style.display !== 'none';
	}
	function levelText(l) { const w = result.p.world; return l + (l > w ? ' (+' + (l - w) + ')' : ''); }
	function place(r) { return levelText(r.level) + (result.p.stances.length > 1 || r.stance !== 'X' ? ' in ' + r.stance : ''); }
	// The level the line and its button are about: the best one, unless another was picked in Details.
	function current() { return picked || result.first; }
	function answerHtml() {
		const a = result.first, b = result.second;
		if (picked && picked !== a) {
			const less = (1 - picked.best / a.best) * 100;
			return 'Picked: <b>' + place(picked) + '</b> <span class="fhDim">· ' + (less < 0.5 ? 'about the same as the best, ' : less.toFixed(1) + '% less than the best, ') + place(a) + '</span>';
		}
		let h = 'Best farm: <b>' + place(a) + '</b>';
		if (b) {
			const better = (a.best / b.best - 1) * 100;
			h += ' <span class="fhDim">· ' + (better < 0.5 ? 'about the same as ' : better.toFixed(1) + '% better than ') + place(b) + '</span>';
		}
		return h;
	}
	function detailsHtml() {
		const p = result.p, a = result.first;
		return '<table><thead><tr><th>Level</th><th>Base loot</th>' + p.stances.map(function (s) { return '<th>' + s + ' cells/s</th><th>' + s + ' total</th>'; }).join('') + '</tr></thead><tbody>'
			+ result.rows.map(function (r) {
				return '<tr data-fh-level="' + r.level + '"' + (r === current() ? ' class="fhBest"' : '') + '><td>' + levelText(r.level) + '</td><td>' + (r.loot * 100).toFixed(0) + '%</td>'
					+ p.stances.map(function (s) { return '<td>' + r[s].cells.toFixed(2) + '</td><td' + (r === a && s === a.stance ? ' class="fhTop"' : '') + '>' + (r[s].total * 100).toFixed(0) + '</td>'; }).join('') + '</tr>';
			}).join('') + '</tbody></table><div id="fhNote">Click a level to use it. Loot perks, staffs and imps are left out: they raise every level alike.'
			+ (ROUGH.indexOf(p.challenge) >= 0 ? ' <span class="fhWarn">Only a rough guide during ' + p.challenge + '.</span>' : '') + '</div>';
	}
	function button(act, text, cls) { return '<div class="fhBtn noselect ' + (cls || '') + '" role="button" data-fh="' + act + '">' + text + '</div>'; }

	let drawn = '';
	function draw() {
		if (!line) return;
		const old = result && stale;
		let h;
		if (changed.length) h = '<div id="fhText"><span class="fhWarn">Farmhand needs an update for this Trimps version.</span></div>';
		else {
			h = button('calc', busy ? 'Calculating…' : result ? 'Recalculate' : 'Calculate', busy ? 'fhOff' : result && !old ? 'fhQuiet' : '');
			h += '<div id="fhText">' + (busy ? '<span class="fhDim">Trying each map level…</span>'
				: notice || problem ? '<span class="fhWarn">' + (notice || problem) + '</span>'
				: result ? '<span' + (old ? ' class="fhOld"' : '') + '>' + answerHtml() + '</span>' + (old ? ' <span class="fhWarn">· outdated</span>' : '')
				: '<span class="fhDim">Find the best map level to farm</span>') + '</div>';
			if (result && !busy) {
				h += button('use', ownedMap(current().level, mapSettings()) ? 'Select map' : 'Use', 'fhGo') + button('details', 'Details ' + (open ? '▴' : '▾'), 'fhQuiet');
				if (open) h += '<div id="fhDetails">' + detailsHtml() + '</div>';
			}
		}
		if (h === drawn) return; // keep the elements, so a click is never lost
		drawn = h;
		line.innerHTML = h;
	}

	function useLevel(level) {
		const map = ownedMap(level, mapSettings()), world = game.global.world;
		open = false;
		if (map) {
			// Refuses while another map is unfinished; the game only says so in the message log.
			selectMap(map.id);
			if (game.global.lookingAtMap !== map.id) {
				notice = game.options.menu.pauseGame.enabled ? 'Unpause the game first.' : 'Finish or recycle your current map first.';
				setTimeout(function () { notice = ''; draw(); }, 4000);
			}
			const elem = document.getElementById(map.id);
			if (elem) elem.scrollIntoView({ block: 'nearest' });
		} else {
			document.getElementById('mapLevelInput').value = Math.min(level, world);
			document.getElementById('advExtraLevelSelect').value = String(Math.max(0, level - world));
			updateMapCost();
		}
		draw();
	}
	function lineClick(e) {
		const row = e.target.closest('[data-fh-level]'), btn = e.target.closest('[data-fh]');
		tooltip('hide');
		if (row) {
			const level = Number(row.getAttribute('data-fh-level'));
			picked = result.rows.filter(function (r) { return r.level === level; })[0] || null;
			useLevel(level);
			return;
		}
		const act = btn && btn.getAttribute('data-fh');
		if (act === 'calc') calculate();
		if (act === 'use' && result) useLevel(current().level);
		if (act === 'details') { open = !open; draw(); }
	}
	function lineHover(e) {
		const btn = e.target.closest('[data-fh]'), act = btn && btn.getAttribute('data-fh');
		if (act === 'use' && result) {
			const level = current().level, map = ownedMap(level, mapSettings()), s = current().stance;
			tooltip(map ? 'Select map' : 'Use', 'customText', e, (map
				? 'You already own a good map of this level: <b>' + map.name + '</b> (level ' + map.level + ', ' + Math.floor(map.loot * 100) + '% loot, size ' + Math.floor(map.size) + ', ' + Math.floor(map.difficulty * 100) + '% difficulty). This selects it, so you do not pay for another.'
				: (mapCost(level, mapSettings()) > game.resources.fragments.owned ? '<b>You can not afford this map yet</b> with these settings: it costs ' + prettify(mapCost(level, mapSettings())) + ' Fragments and you have ' + prettify(game.resources.fragments.owned) + '.<br><br>' : '')
				+ 'Fills in Level ' + Math.min(level, game.global.world) + (level > game.global.world ? ' and Extra Zones +' + (level - game.global.world) : '') + '. No Fragments are spent until you press Create.')
				+ (s !== 'X' ? '<br><br>Remember to fight in ' + s + '.' : ''));
		} else if (act === 'calc' && !busy) tooltip('Map farming', 'customText', e, 'Tries each map level with your army and the map settings above, and finds the one with the most loot.');
	}

	function tick() {
		if (!line) return;
		const u1 = game.global.universe === 1 && enabled(), show = u1 && lineWanted() && chamberOpen();
		icon.style.display = u1 ? '' : 'none';
		document.body.classList.toggle('fhShown', show);
		document.body.classList.toggle('fhNs', !!getComputedStyle(document.body).getPropertyValue('--nt-panel-3').trim());
		if (!u1 || !game.global.preMapsActive) { cancel(); open = false; }
		if (!u1) { result = null; picked = null; }
		if (show && result && !busy) {
			try { stale = differs(resultKey, snapshot(readGame())); } catch (e) { stale = true; }
		}
		if (show) draw();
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
	function gameFunction(name) { return name === 'getEnemyAttack' || name === 'getEnemyHealth' ? game.global[name] : window[name]; }
	const changed = [];
	function checkGameFunctions() {
		Object.keys(FINGERPRINTS).forEach(function (name) {
			const now = fingerprint(gameFunction(name));
			if (now === FINGERPRINTS[name]) return;
			console.warn('[Farmhand] Game function ' + name + ' changed, fingerprint now ' + now);
			if (!IGNORE_VERSION_CHECK || now === 'missing') changed.push(name + ' (now ' + now + ')');
		});
	}

	function start() {
		if (typeof TrimpsModLoader === 'undefined') {
			console.warn('[Farmhand] needs Trimps Mod Loader (mods/mods.js)');
			return;
		}
		const style = document.createElement('style');
		style.id = 'fhStyle';
		style.textContent = CSS;
		document.head.appendChild(style);
		TrimpsModLoader.register({
			name: 'Farmhand',
			options: [{
				key: 'fhFarming',
				titles: ['Map Farming: Off', 'Map Farming: On'],
				fallback: 1,
				description: 'Adds a calculator icon next to the map presets in Universe 1. It opens a line that finds the map level with the most loot when you press Calculate. It never spends Fragments.',
				onToggle: tick,
			}, {
				key: 'fhLine',
				titles: ['Closed', 'Open'],
				fallback: 0,
				hidden: true,
				description: 'Whether the farming line is open.',
			}],
		});
		checkGameFunctions();

		icon = document.createElement('span');
		icon.id = 'fhIcon';
		icon.className = 'icomoon icon-calculator pointer';
		icon.setAttribute('role', 'button');
		icon.addEventListener('click', function () { TrimpsModLoader.setValue('fhLine', lineWanted() ? 0 : 1); tooltip('hide'); open = false; tick(); });
		icon.addEventListener('mouseover', function (e) { tooltip('Map farming', 'customText', e, (lineWanted() ? 'Hide' : 'Show') + ' the line that finds the best map level to farm.'); });
		icon.addEventListener('mouseout', function () { tooltip('hide'); });
		const controls = document.getElementById('advMapsControlBtns');
		controls.appendChild(document.createTextNode(' '));
		controls.appendChild(icon);

		line = document.createElement('div');
		line.id = 'fhLine';
		line.addEventListener('click', lineClick);
		line.addEventListener('mouseover', lineHover);
		line.addEventListener('mouseout', function () { tooltip('hide'); });
		const after = document.getElementById('heirRare');
		after.parentNode.insertBefore(line, after);

		// Show at once when the map chamber opens or closes, and notice changed map settings right away.
		new MutationObserver(tick).observe(document.getElementById('preMaps'), { attributes: true, attributeFilter: ['style'] });
		new MutationObserver(tick).observe(document.getElementById('mapsCreateRow'), { attributes: true, attributeFilter: ['style'] });
		['advMapsRow', 'advMapsRow2'].forEach(function (id) {
			['input', 'change', 'click'].forEach(function (type) { document.getElementById(id).addEventListener(type, function () { setTimeout(tick, 0); }); });
		});
		setInterval(tick, 1000);
		tick();
		console.log('[Farmhand] ' + VERSION + ' loaded');
	}

	window.Farmhand = {
		version: VERSION,
		// For testing.
		read: readGame, simulate: simulate, reachable: reachable, mapCost: mapCost, ownedMap: ownedMap, fingerprint: fingerprint, gameFunction: gameFunction,
		state: function () { return { busy: busy, result: result, stale: stale, problem: problem, changed: changed, key: resultKey }; },
	};

	try { start(); } catch (e) { console.error('[Farmhand]', e); }
})();
