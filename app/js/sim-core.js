(function (global) {
  'use strict';

  var OVR_WEIGHTS = { off: 0.45, def: 0.35, spd: 0.08, utl: 0.12 };
  var V1_VARIANCE = 0.07;
  var V2_RANKED_VARIANCE = 0.03;

  function hashString(str) {
    var h = 2166136261 >>> 0;
    var s = String(str);
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function seedNumber(seed) {
    if (typeof seed === 'number' && isFinite(seed)) return seed >>> 0;
    var s = String(seed == null ? '' : seed).trim();
    if (/^\d+$/.test(s)) return (parseInt(s, 10) >>> 0) || 1;
    return hashString(s) || 1;
  }

  // Port of app/js/rng.js createRng so the server sim matches the client exactly.
  function createRng(seed) {
    var state = seedNumber(seed) || 1;
    function next() {
      state |= 0;
      state = (state + 0x6d2b79f5) | 0;
      var t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    function int(min, max) {
      if (max == null) { max = min; min = 0; }
      min = Math.ceil(min);
      max = Math.floor(max);
      return Math.floor(next() * (max - min + 1)) + min;
    }
    return {
      seed: seed,
      number: next,
      next: next,
      int: int,
      pick: function (list) {
        if (!list || !list.length) return null;
        return list[int(0, list.length - 1)];
      },
      chance: function (p) { return next() < p; },
      shuffle: function (list) {
        var arr = list.slice();
        for (var i = arr.length - 1; i > 0; i--) {
          var j = int(0, i);
          var tmp = arr[i];
          arr[i] = arr[j];
          arr[j] = tmp;
        }
        return arr;
      },
      weighted: function (entries) {
        var total = 0;
        var i;
        for (i = 0; i < entries.length; i++) total += Math.max(0, entries[i].weight || 0);
        if (total <= 0) return entries.length ? entries[0].value : null;
        var roll = next() * total;
        for (i = 0; i < entries.length; i++) {
          roll -= Math.max(0, entries[i].weight || 0);
          if (roll <= 0) return entries[i].value;
        }
        return entries[entries.length - 1].value;
      }
    };
  }

  // Independent per-lane stream: same result regardless of resolution order.
  function laneRng(seed, role, version) {
    return createRng(seedNumber(String(seed) + ':lane:' + String(role) + ':v' + (version || 1)));
  }

  function calcOvr(stats, weights) {
    var w = weights || OVR_WEIGHTS;
    var value =
      (Number(stats.off) || 0) * w.off +
      (Number(stats.def) || 0) * w.def +
      (Number(stats.spd) || 0) * w.spd +
      (Number(stats.utl) || 0) * w.utl;
    return Math.max(1, Math.min(99, Math.round(value)));
  }

  function scaleStats(stats, mult) {
    function s(n) { return Math.max(1, Math.min(99, Math.round(n * mult))); }
    return { off: s(stats.off), def: s(stats.def), spd: s(stats.spd), utl: s(stats.utl) };
  }

  function fitFor(charRole, targetRole, flexMap) {
    if (charRole === targetRole) return { value: 1, label: 'Perfect', key: 'perfect', percent: 100 };
    var flex = (flexMap && flexMap[charRole]) || [];
    if (flex.indexOf(targetRole) !== -1) return { value: 0.88, label: 'Flex', key: 'flex', percent: 88 };
    return { value: 0.7, label: 'Off-role', key: 'off', percent: 70 };
  }

  function formationBonus(exactCount) {
    return 0.02 + exactCount * 0.01;
  }

  function gradeFor(wins) {
    return ['F', 'D', 'C', 'B', 'A', 'S+'][wins] || 'F';
  }

  function round1(n) { return Math.round(n * 10) / 10; }

  function nextRandom(rng) {
    if (typeof rng === 'function') return rng();
    if (rng && typeof rng.number === 'function') return rng.number();
    if (rng && typeof rng.next === 'function') return rng.next();
    throw new Error('resolveLane needs an rng function or {number,next}');
  }

  // Pure lane resolution. rng draws: player variance first, enemy second (v1 order).
  function resolveLane(opts) {
    var variance = typeof opts.variance === 'number' ? opts.variance : V1_VARIANCE;
    var playerVariance = 1 + (nextRandom(opts.rng) * 2 - 1) * variance;
    var enemyVariance = 1 + (nextRandom(opts.rng) * 2 - 1) * variance;
    var playerScore = opts.playerBase * opts.fitValue * (1 + opts.formationBonus) * playerVariance * (opts.playerMultiplier || 1);
    var enemyScore = opts.enemyOvr * enemyVariance;
    return {
      playerScore: round1(playerScore),
      enemyScore: round1(enemyScore),
      winner: playerScore >= enemyScore ? 'player' : 'enemy',
      margin: round1(Math.abs(playerScore - enemyScore))
    };
  }

  // Rivalry lookup: lane pairs (player vs enemy) boost the lane; squad pairs boost both members' lanes.
  function rivalryForLane(playerId, enemyId, table) {
    var list = table || [];
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      if (r.type !== 'lane') continue;
      if ((r.a === playerId && r.b === enemyId) || (r.a === enemyId && r.b === playerId)) return r;
    }
    return null;
  }
  function rivalryForSquad(playerId, squadIds, table) {
    var list = table || [];
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      if (r.type !== 'squad') continue;
      if (r.a === playerId && squadIds.indexOf(r.b) !== -1) return r;
      if (r.b === playerId && squadIds.indexOf(r.a) !== -1) return r;
    }
    return null;
  }

  var SimCore = {
    OVR_WEIGHTS: OVR_WEIGHTS,
    V1_VARIANCE: V1_VARIANCE,
    V2_RANKED_VARIANCE: V2_RANKED_VARIANCE,
    hashString: hashString,
    seedNumber: seedNumber,
    createRng: createRng,
    laneRng: laneRng,
    calcOvr: calcOvr,
    scaleStats: scaleStats,
    fitFor: fitFor,
    formationBonus: formationBonus,
    gradeFor: gradeFor,
    resolveLane: resolveLane,
    rivalryForLane: rivalryForLane,
    rivalryForSquad: rivalryForSquad
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = SimCore;
  }
  if (global) {
    global.SimCore = SimCore;
    if (!global.window) global.window = global;
    global.window.SimCore = SimCore;
  }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
