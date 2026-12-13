(function () {
  'use strict';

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
      if (max == null) {
        max = min;
        min = 0;
      }
      min = Math.ceil(min);
      max = Math.floor(max);
      return Math.floor(next() * (max - min + 1)) + min;
    }

    function pick(list) {
      if (!list || !list.length) return null;
      return list[int(0, list.length - 1)];
    }

    function chance(p) {
      return next() < p;
    }

    function shuffle(list) {
      var arr = list.slice();
      for (var i = arr.length - 1; i > 0; i--) {
        var j = int(0, i);
        var tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
      }
      return arr;
    }

    function weighted(entries) {
      // entries: [{ value, weight }]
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

    return {
      seed: seed,
      number: next,
      next: next,
      int: int,
      pick: pick,
      chance: chance,
      shuffle: shuffle,
      weighted: weighted
    };
  }

  function randomSeed(length) {
    var alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var out = '';
    var len = length || 6;
    var cryptoObj = typeof window !== 'undefined' ? window.crypto || window.msCrypto : null;
    if (cryptoObj && cryptoObj.getRandomValues) {
      var buf = new Uint32Array(len);
      cryptoObj.getRandomValues(buf);
      for (var i = 0; i < len; i++) out += alphabet[buf[i] % alphabet.length];
      return out;
    }
    for (var j = 0; j < len; j++) out += alphabet[Math.floor(Math.random() * alphabet.length)];
    return out;
  }

  window.RNG = {
    hashString: hashString,
    seedNumber: seedNumber,
    createRng: createRng,
    randomSeed: randomSeed
  };
})();
