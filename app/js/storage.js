(function () {
  'use strict';

  var KEY = 'riftbound.v1';
  var MAX_HISTORY = 24;

  function defaults() {
    return {
      best: null,
      history: [],
      seen: [],
      runs: 0,
      wins: 0,
      perfects: 0
    };
  }

  function load() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (!raw) return defaults();
      var parsed = JSON.parse(raw);
      var base = defaults();
      if (!parsed || typeof parsed !== 'object') return base;
      if (parsed.best && typeof parsed.best === 'object') base.best = parsed.best;
      if (Array.isArray(parsed.history)) base.history = parsed.history.slice(0, MAX_HISTORY);
      if (Array.isArray(parsed.seen)) base.seen = parsed.seen.slice(0, 2000);
      base.runs = Math.max(0, Number(parsed.runs) || 0);
      base.wins = Math.max(0, Number(parsed.wins) || 0);
      base.perfects = Math.max(0, Number(parsed.perfects) || 0);
      return base;
    } catch (err) {
      return defaults();
    }
  }

  function save(data) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(data));
      return true;
    } catch (err) {
      return false;
    }
  }

  function markSeen(ids) {
    if (!ids || !ids.length) return;
    var data = load();
    var seen = new Set(data.seen);
    ids.forEach(function (id) {
      if (id) seen.add(id);
    });
    data.seen = Array.from(seen);
    save(data);
  }

  function getSeen() {
    return new Set(load().seen);
  }

  function recordRun(summary) {
    var data = load();
    data.runs += 1;
    if (summary.outcome === 'victory') data.wins += 1;
    if (summary.perfect) data.perfects += 1;

    var entry = {
      date: new Date().toISOString(),
      realmId: summary.realmId,
      realmName: summary.realmName,
      mode: summary.mode,
      tierId: summary.tierId,
      tierName: summary.tierName,
      seed: summary.seed,
      wins: summary.wins,
      losses: summary.losses,
      outcome: summary.outcome,
      grade: summary.grade,
      perfect: summary.perfect,
      playerOvr: summary.playerOvr,
      enemyOvr: summary.enemyOvr
    };

    if (
      !data.best ||
      entry.wins > data.best.wins ||
      (entry.wins === data.best.wins && entry.perfect && !data.best.perfect) ||
      (entry.wins === data.best.wins && entry.grade < data.best.grade)
    ) {
      data.best = entry;
    }

    data.history.unshift(entry);
    data.history = data.history.slice(0, MAX_HISTORY);
    save(data);
    return data;
  }

  function getStats() {
    return load();
  }

  function reset() {
    try {
      window.localStorage.removeItem(KEY);
    } catch (err) {
      /* ignore */
    }
  }

  window.RiftStore = {
    load: load,
    save: save,
    markSeen: markSeen,
    getSeen: getSeen,
    recordRun: recordRun,
    getStats: getStats,
    reset: reset
  };
})();
