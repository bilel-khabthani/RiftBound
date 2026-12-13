(function () {
  'use strict';

  var D = window.GAME_DATA;
  var Game = window.Game;
  var Store = window.RiftStore;
  var ROLE_ORDER = D.ROLE_IDS;

  var main = document.getElementById('main');
  var toastEl = document.getElementById('toast');
  var route = { name: 'home' };
  var codexRealmId = D.REALMS[0].id;
  var battleTimers = [];
  var toastTimer = null;
  var battleFresh = false;
  var dossierDialog = document.getElementById('dossier-dialog');
  var dossierContent = document.getElementById('dossier-content');
  var lastDossierTrigger = null;
  var onlineRunId = null;
  var CHAR_BY_ID = {};

  D.REALMS.forEach(function (realm) {
    realm.warriors.concat(realm.villains).forEach(function (char) {
      CHAR_BY_ID[char.id] = char;
    });
  });

  if (dossierDialog) {
    dossierDialog.addEventListener('close', function () {
      if (lastDossierTrigger && document.contains(lastDossierTrigger)) {
        lastDossierTrigger.focus();
      }
      lastDossierTrigger = null;
    });
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function reduced() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function icon(path, extraClass) {
    return (
      '<svg class="icon ' +
      (extraClass || '') +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
      path +
      '"></path></svg>'
    );
  }

  function roleInfo(role) {
    return D.ROLE_INFO[role] || { color: '#9aa3b2', icon: '', name: role, short: role };
  }

  function roleIcon(role) {
    return icon(roleInfo(role).icon, 'role-icon');
  }

  function rarityInfo(id) {
    return D.RARITY_BY_ID[id] || D.RARITY_BY_ID.common;
  }

  function realmGlyph(realm, extraClass) {
    return (
      '<svg class="realm-sigil ' +
      (extraClass || '') +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
      realm.glyph +
      '"></path></svg>'
    );
  }

  function roleTag(role) {
    return '<span class="role-tag ' + roleClass(role) + '">' + roleIcon(role) + '<span>' + esc(role) + '</span></span>';
  }

  function rarityTag(id) {
    var rarity = rarityInfo(id);
    return '<span class="rarity-tag" style="--rarity:' + rarity.color + '">' + esc(rarity.label) + '</span>';
  }

  function roleClass(role) {
    return 'role-' + String(role).toLowerCase();
  }

  function hashString(str) {
    var hash = 2166136261;
    var text = String(str || '');
    for (var i = 0; i < text.length; i++) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function portraitFor(char, variant) {
    var seed = hashString((char.id || '') + '|' + char.name + '|' + char.role);
    var role = char.role || 'Vanguard';
    var initials = String(char.name || '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(function (word) {
        return word.charAt(0);
      })
      .join('');
    var paper = '#e8dfcd';
    var paperLight = '#f3ecdd';
    var ink = '#1b1a17';
    var red = '#a63226';
    var inkSoft = 'rgba(27,26,23,0.5)';
    var redSoft = 'rgba(166,50,38,0.72)';
    var stars = '';
    var grid = '';
    var i;
    var x;
    var y;

    for (x = 20; x < 160; x += 20) {
      grid += '<path d="M' + x + ' 0 V200" stroke="' + ink + '" stroke-opacity="0.055" stroke-width="0.7"/>';
    }
    for (y = 20; y < 200; y += 20) {
      grid += '<path d="M0 ' + y + ' H160" stroke="' + ink + '" stroke-opacity="0.055" stroke-width="0.7"/>';
    }
    for (i = 0; i < 5; i++) {
      var sx = 18 + (hashString(seed + ':sx:' + i) % 124);
      var sy = 16 + (hashString(seed + ':sy:' + i) % 128);
      var sr = 0.6 + (hashString(seed + ':sr:' + i) % 14) / 10;
      var so = (0.16 + (hashString(seed + ':so:' + i) % 20) / 100).toFixed(2);
      stars += '<circle cx="' + sx + '" cy="' + sy + '" r="' + sr.toFixed(1) + '" fill="' + ink + '" opacity="' + so + '"/>';
    }

    var roleSilhouette = '';
    if (role === 'Vanguard') {
      roleSilhouette =
        '<path d="M80 58 C71 58 64 65 64 74 C64 80 67 85 72 88 L58 100 L52 152 L108 152 L102 100 L88 88 C93 85 96 80 96 74 C96 65 89 58 80 58 Z" fill="' + ink + '" fill-opacity="0.86"/>' +
        '<path d="M46 84 L80 72 L114 84 L114 122 L80 140 L46 122 Z" fill="' + paperLight + '" fill-opacity="0.12" stroke="' + red + '" stroke-width="2.4"/>' +
        '<path d="M80 82 V126" stroke="' + paperLight + '" stroke-opacity="0.55" stroke-width="1.5"/>';
    } else if (role === 'Duelist') {
      roleSilhouette =
        '<path d="M86 56 C77 56 70 63 70 72 C70 79 74 84 80 87 L74 102 L58 150 L106 150 L94 104 L100 88 C104 83 106 78 106 71 C106 62 98 56 90 56 Z" fill="' + ink + '" fill-opacity="0.86"/>' +
        '<path d="M42 146 L118 54" stroke="' + red + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M108 48 L124 64" stroke="' + inkSoft + '" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M54 136 L40 152" stroke="' + inkSoft + '" stroke-width="2" stroke-linecap="round"/>';
    } else if (role === 'Blaster') {
      roleSilhouette =
        '<path d="M80 58 C71 58 64 65 64 74 C64 81 68 86 74 89 L64 104 L56 150 L104 150 L96 104 L86 89 C92 86 96 81 96 74 C96 65 89 58 80 58 Z" fill="' + ink + '" fill-opacity="0.86"/>' +
        '<path d="M112 40 L86 78 H108 L74 124 L100 84 H78 Z" fill="none" stroke="' + red + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<circle cx="118" cy="44" r="10" fill="none" stroke="' + redSoft + '" stroke-width="1.6"/>';
    } else if (role === 'Support') {
      roleSilhouette =
        '<path d="M80 58 C71 58 64 65 64 74 C64 81 68 86 74 89 L62 104 L56 150 L104 150 L98 104 L86 89 C92 86 96 81 96 74 C96 65 89 58 80 58 Z" fill="' + ink + '" fill-opacity="0.86"/>' +
        '<path d="M80 92 C70 82 56 86 56 98 C56 110 68 118 80 132 C92 118 104 110 104 98 C104 86 90 82 80 92 Z" fill="none" stroke="' + red + '" stroke-width="2.4"/>' +
        '<path d="M80 100 V124 M68 112 H92" stroke="' + paperLight + '" stroke-opacity="0.58" stroke-width="1.6" stroke-linecap="round"/>';
    } else {
      roleSilhouette =
        '<path d="M80 58 C71 58 64 65 64 74 C64 81 68 86 74 89 L62 106 L56 150 L104 150 L98 106 L86 89 C92 86 96 81 96 74 C96 65 89 58 80 58 Z" fill="' + ink + '" fill-opacity="0.86"/>' +
        '<path d="M38 112 C54 86 70 78 80 78 C90 78 106 86 122 112 C106 136 90 142 80 142 C70 142 54 136 38 112 Z" fill="none" stroke="' + red + '" stroke-width="2.4"/>' +
        '<circle cx="80" cy="110" r="10" fill="none" stroke="' + redSoft + '" stroke-width="1.8"/>' +
        '<circle cx="80" cy="110" r="3" fill="' + red + '"/>';
    }

    var rune = seed % 3;
    var runeSvg = '';
    if (rune === 0) {
      runeSvg = '<circle cx="80" cy="110" r="46" fill="none" stroke="' + ink + '" stroke-opacity="0.09"/><circle cx="80" cy="110" r="58" fill="none" stroke="' + ink + '" stroke-opacity="0.055" stroke-dasharray="4 6"/>';
    } else if (rune === 1) {
      runeSvg = '<path d="M24 150 L80 34 L136 150 Z" fill="none" stroke="' + ink + '" stroke-opacity="0.09"/><path d="M40 138 L80 58 L120 138 Z" fill="none" stroke="' + ink + '" stroke-opacity="0.055"/>';
    } else {
      runeSvg = '<path d="M34 70 L80 44 L126 70 V122 L80 148 L34 122 Z" fill="none" stroke="' + ink + '" stroke-opacity="0.09"/><path d="M50 80 L80 62 L110 80 V112 L80 130 L50 112 Z" fill="none" stroke="' + ink + '" stroke-opacity="0.055"/>';
    }

    var stampX = 122 + (seed % 13);
    var stampY = 33 + (hashString(seed + 'sy') % 9);
    var frameClass = 'char-portrait' + (variant ? ' is-' + variant : '');
    var frameStyle = ' style="--p1:' + red + ';--p2:' + ink + '"';
    var svgMarkup =
      '<svg viewBox="0 0 160 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="presentation" focusable="false" aria-hidden="true">' +
      '<defs>' +
      '<radialGradient id="vig-' + seed + '" cx="0.5" cy="0.42" r="0.78"><stop offset="60%" stop-color="' + paper + '" stop-opacity="0"/><stop offset="100%" stop-color="' + ink + '" stop-opacity="0.16"/></radialGradient>' +
      '</defs>' +
      '<rect width="160" height="200" fill="' + paper + '"/>' +
      grid +
      '<path d="M14 176 L146 24" stroke="' + red + '" stroke-opacity="0.13" stroke-width="1"/>' +
      '<path d="M12 26 V12 H26 M134 12 H148 V26 M148 174 V188 H134 M26 188 H12 V174" fill="none" stroke="' + ink + '" stroke-opacity="0.35" stroke-width="1.4"/>' +
      '<g>' + stars + '</g>' +
      runeSvg +
      '<g transform="translate(' + ((seed % 7) - 3) + ' ' + ((hashString(seed + 'ty') % 7) - 2) + ')">' + roleSilhouette + '</g>' +
      '<g transform="rotate(-10 ' + stampX + ' ' + stampY + ')"><circle cx="' + stampX + '" cy="' + stampY + '" r="15" fill="none" stroke="' + red + '" stroke-width="2" opacity="0.78"/><path d="M' + stampX + ' ' + (stampY - 11) + ' V' + (stampY + 11) + ' M' + (stampX - 11) + ' ' + stampY + ' H' + (stampX + 11) + '" stroke="' + red + '" stroke-width="1" opacity="0.48"/></g>' +
      '<path d="M0 168 H160" stroke="' + ink + '" stroke-opacity="0.22"/>' +
      '<text x="80" y="186" text-anchor="middle" font-size="10" letter-spacing="4" fill="' + ink + '" fill-opacity="0.4" font-family="Segoe UI, Arial, sans-serif">' + esc((char.monogram || initials).toUpperCase()) + '</text>' +
      '<rect width="160" height="200" fill="url(#vig-' + seed + ')"/>' +
      '<rect x="6.5" y="6.5" width="147" height="187" fill="none" stroke="' + ink + '" stroke-opacity="0.24"/>' +
      '</svg>';
    var roleBadge = '<span class="portrait-role" aria-hidden="true">' + roleIcon(role) + '</span>';

    if (!char.image) {
      return '<div class="' + frameClass + '"' + frameStyle + ' aria-hidden="true">' + svgMarkup + roleBadge + '</div>';
    }

    var imageSrc = esc(char.image);
    var largeSrc = esc(char.image.replace(/\.webp$/i, '-large.webp'));
    var thumbSrc = esc(char.image.replace(/\.webp$/i, '-thumb.webp'));
    var srcset = esc(thumbSrc + ' 160w, ' + imageSrc + ' 480w, ' + largeSrc + ' 800w');
    var sizes =
      variant === 'thumb' || variant === 'lane'
        ? '160px'
        : variant === 'dossier'
          ? '(max-width: 700px) 100vw, 340px'
          : '(max-width: 640px) 100vw, 480px';
    var alt = variant === 'thumb' || variant === 'lane' ? '' : esc(char.imageAlt || 'Portrait of ' + char.name);
    var aria = variant === 'thumb' || variant === 'lane' ? ' aria-hidden="true"' : '';
    return (
      '<div class="' + frameClass + ' has-image"' + frameStyle + aria + '>' +
      svgMarkup +
      '<img class="char-portrait-img" src="' +
      imageSrc +
      '" srcset="' +
      srcset +
      '" sizes="' +
      sizes +
      '" alt="' +
      alt +
      '" width="480" height="600" loading="' + (variant === 'dossier' || variant === 'fan' || variant === 'lane' ? 'eager' : 'lazy') + '" fetchpriority="' + (variant === 'thumb' ? 'low' : 'auto') + '" decoding="async" style="object-position:' +
      esc(char.focal || '50% 28%') +
      '" onerror="this.remove()">' +
      roleBadge +
      '</div>'
    );
  }

  function findCharById(id) {
    return CHAR_BY_ID[id] || null;
  }


  function fullCharById(realm, id) {
    var pool = realm.warriors.concat(realm.villains);
    for (var i = 0; i < pool.length; i++) if (pool[i].id === id) return pool[i];
    return null;
  }

  function hydrateOnlineRun(pub) {
    var realm = Game.getRealm(pub.realmId);
    if (!realm) return null;
    var offers = (pub.offers || []).map(function (o) { return fullCharById(realm, o.id); }).filter(Boolean);
    var squad = {};
    ROLE_ORDER.forEach(function (role) { squad[role] = null; });
    Object.keys(pub.squad || {}).forEach(function (role) {
      var slot = pub.squad[role];
      var ch = fullCharById(realm, slot.charId);
      if (ch) squad[role] = { char: ch, fit: Game.fitFor(ch, role), role: role };
    });
    var enemy = (pub.enemy || []).map(function (snap) {
      var local = fullCharById(realm, snap.id);
      if (!local) return snap;
      var copy = {};
      Object.keys(local).forEach(function (k) { copy[k] = local[k]; });
      copy.off = snap.off; copy.def = snap.def; copy.spd = snap.spd; copy.utl = snap.utl;
      copy.ovr = snap.ovr; copy.isVillain = true;
      return copy;
    });
    var usedIds = new Set();
    Object.keys(squad).forEach(function (r) { if (squad[r]) usedIds.add(squad[r].char.id); });
    var run = {
      realmId: pub.realmId, realm: realm, mode: pub.mode, tierId: pub.tierId,
      tier: D.TIER_BY_ID[pub.tierId], tierMult: pub.tierMult, seed: pub.seed,
      rng: window.RNG.createRng(pub.seed), round: pub.round || 1,
      rerollsLeft: pub.rerollsLeft == null ? 1 : pub.rerollsLeft,
      offers: offers, squad: squad, enemy: enemy, usedIds: usedIds,
      selected: pub.selected == null ? null : pub.selected,
      phase: pub.phase === 'ready' ? 'ready' : 'draft',
      battle: null, seen: new Set(), serverRunId: pub.runId, online: true, tournamentId: pub.tournamentId || null, gauntletStreak: pub.gauntletStreak || 0, fatigue: pub.fatigue || {}
    };
    Game._setRunForTest(run);
    return run;
  }

  function hydrateOnlineBattle(run, serverBattle) {
    var lanes = (serverBattle.lanes || []).map(function (l) {
      var player = fullCharById(run.realm, l.playerId);
      var enemy = fullCharById(run.realm, l.enemyId);
      return { role: l.role, player: player, enemy: enemy, fit: player ? Game.fitFor(player, l.role) : { key: l.fitKey }, playerOvr: l.playerOvr, enemyOvr: l.enemyOvr, playerScore: l.playerScore, enemyScore: l.enemyScore, winner: l.winner, margin: l.margin };
    });
    var mvpLane = null;
    lanes.forEach(function (l) { if (serverBattle.mvp && l.role === serverBattle.mvp.role) mvpLane = l; });
    run.battle = {
      rulesVersion: serverBattle.rulesVersion, lanes: lanes, wins: serverBattle.wins,
      losses: serverBattle.losses, outcome: serverBattle.outcome, perfect: serverBattle.perfect,
      grade: serverBattle.grade, playerOvr: serverBattle.playerOvr, enemyOvr: serverBattle.enemyOvr,
      formationBonus: serverBattle.formationBonus, exactCount: serverBattle.exactCount,
      teamBonus: serverBattle.teamBonus,
      mvp: { role: serverBattle.mvp.role, name: mvpLane && mvpLane.player ? mvpLane.player.name : '', ovr: mvpLane ? mvpLane.playerOvr : 0, score: serverBattle.mvp.score },
      badges: serverBattle.badges || [], seed: serverBattle.seed, mode: serverBattle.mode,
      tierId: serverBattle.tierId, tierName: run.tier ? run.tier.label : serverBattle.tierId,
      tierMult: serverBattle.tierMult || run.tierMult, pityLegendary: !!serverBattle.pityLegendary, tournament: serverBattle.tournament || null, gauntlet: serverBattle.gauntlet || null
    };
    run.phase = 'battle';
    return run.battle;
  }


  function hydrateBattleState(run, state) {
    run.battleState = state;
    var lanes = ROLE_ORDER.map(function (role, idx) {
      var resolved = state.resolved && state.resolved[idx] ? state.resolved[idx] : null;
      var player = fullCharById(run.realm, resolved ? resolved.playerId : state.targets[idx]);
      var enemy = null;
      (run.enemy || []).forEach(function (e) { if (e.role === role) enemy = e; });
      return {
        role: role, player: player, enemy: enemy,
        fit: player ? Game.fitFor(player, role) : { key: 'perfect', label: '', percent: 100, value: 1 },
        playerOvr: resolved ? resolved.playerOvr : player ? player.ovr : 0,
        enemyOvr: resolved ? resolved.enemyOvr : enemy ? enemy.ovr : 0,
        playerScore: resolved ? resolved.playerScore : 0,
        enemyScore: resolved ? resolved.enemyScore : 0,
        winner: resolved ? resolved.winner : null,
        margin: resolved ? resolved.margin : 0,
        rivalry: resolved ? resolved.rivalry : null,
        suddenDeath: !!((resolved && resolved.suddenDeath) || (state.suddenDeath && idx === 4))
      };
    });
    var resolvedLanes = lanes.filter(function (l) { return !!l.winner; });
    var wins = resolvedLanes.filter(function (l) { return l.winner === 'player'; }).length;
    run.battle = {
      rulesVersion: 2, lanes: lanes, wins: wins, losses: resolvedLanes.length - wins,
      outcome: 'pending', perfect: false, grade: '', playerOvr: Math.round(lanes.reduce(function (sum, l) { return sum + l.playerOvr; }, 0) / lanes.length),
      enemyOvr: Math.round(lanes.reduce(function (sum, l) { return sum + l.enemyOvr; }, 0) / lanes.length),
      formationBonus: 0, exactCount: 0, teamBonus: {}, mvp: { name: '—', role: '', ovr: 0, score: 0 },
      badges: [], seed: run.seed, mode: run.mode, tierId: run.tierId, tierName: run.tier.label, tierMult: run.tierMult
    };
    return run.battle;
  }

  function renderOnlineBattle(run) {
    var state = run.battleState;
    var battle = run.battle;
    var nextRole = ROLE_ORDER[state.nextIndex] || '';
    var decisions = '';
    if (!state.done) {
      decisions =
        '<div class="battle-decisions">' +
        (state.suddenDeath ? '<div class="sudden-death">Sudden death — the fifth lane decides everything.</div>' : '') +
        '<div><span class="eyebrow">Momentum ◆ ' + (state.momentum || 0) + '</span><h2>Next duel: ' + esc(nextRole) + '</h2><p>Spend momentum, fire a signature, or let the duel run as seeded.</p></div>' +
        '<div class="decision-actions">' +
        '<button class="btn btn-ghost" data-action="online-rally"' + ((state.momentum || 0) < 1 ? ' disabled' : '') + '>Rally +5% · 1 Momentum</button>' +
        '<button class="btn btn-ghost" data-action="online-signature"' + (state.signatureUsed ? ' disabled' : '') + '>Signature +9%' + (state.signatureUsed ? ' · used' : ' · once') + '</button>' +
        '<button class="btn btn-ghost" data-action="online-pivot"' + (((state.momentum || 0) < 1 || state.nextIndex > 3) ? ' disabled' : '') + '>Pivot swap · 1 Momentum</button>' +
        '<button class="btn btn-primary" data-action="online-lane">Begin duel</button>' +
        '<button class="btn btn-ghost" data-action="online-reveal-all">Resolve all</button>' +
        '</div></div>';
    }
    return (
      '<div class="battle-shell">' + journey(4) +
      '<div class="breadcrumbs"><a href="#/draft">Draft</a><span>/</span><span>Battle</span></div><div class="battle-head"><div><span class="eyebrow">The rift opens</span><h1>' +
      esc(run.realm.name) + ' · ' + esc(run.tier.label) + ' squad</h1><p class="lede">' +
      esc(modeLabel(run.mode)) + ' mode · Seed ' + esc(run.seed) + '. Live lanes — spend Momentum between duels.</p></div><div class="battle-scoreboard"><span>Lanes</span><b id="battle-score" aria-live="polite">' + battle.wins + ' — ' + battle.losses + '</b><em>Momentum ◆ ' + (state.momentum || 0) + '</em></div></div>' +
      '<div class="battle-arena">' + battle.lanes.map(function (lane, index) { return battleLane(lane, index, true); }).join('') + '</div>' +
      decisions +
      '</div>'
    );
  }


  var lobbyCache = {};
  function cachedLobbyCall(key, action, body) {
    if (!lobbyCache[key]) {
      lobbyCache[key] = window.RiftAPI.call(action, body || {}).catch(function (err) {
        delete lobbyCache[key];
        throw err;
      });
    }
    return lobbyCache[key];
  }

  function loadLobbyExtras(force) {
    if (force) lobbyCache = {};
    var ghostList = document.getElementById('ghost-list');
    var armoryList = document.getElementById('armory-list');
    var collectionBox = document.getElementById('collection-progress');
    if (!window.RiftAPI || (!ghostList && !armoryList && !collectionBox)) return;
    cachedLobbyCall('ghosts', 'ghosts', window.__riftMe && window.__riftMe.rating ? { nearPoints: window.__riftMe.rating.points } : {}).then(function (res) {
      if (!ghostList) return;
      var ghosts = res.ghosts || [];
      ghostList.innerHTML = ghosts.length ? ghosts.slice(0, 5).map(function (g) {
        var realm = Game.getRealm(g.realm_id);
        return '<div class="lobby-row"><span><b>' + esc(realm ? realm.name : g.realm_id) + '</b> · ' + esc(g.tier_id) + ' · ' + g.rating_points + ' pts</span><button class="btn btn-ghost btn-sm" data-action="ghost-challenge" data-id="' + esc(g.id) + '">Challenge</button></div>';
      }).join('') : '<p class="hint">No ghosts yet — win an online run to publish the first.</p>';
    }).catch(function () { if (ghostList) ghostList.innerHTML = '<p class="hint">Ghost rivals unavailable offline.</p>'; });
    cachedLobbyCall('cosmetics', 'cosmetics', {}).then(function (res) {
      var balEl = document.getElementById('flame-balance');
      if (balEl) balEl.textContent = res.balance;
      if (!armoryList) return;
      var owned = {};
      (res.owned || []).forEach(function (id) { owned[id] = true; });
      var eq = res.equipped || {};
      armoryList.innerHTML = '<div class="lobby-row"><span><b>Season rewards</b> · previous season</span><button class="btn btn-ghost btn-sm" data-action="season-claim">Claim</button></div>' + (res.catalog || []).map(function (item) {
        var isOwned = !!owned[item.id];
        var isEq = eq[item.kind] === item.id;
        var btn = isEq ? '<span class="hint">Equipped</span>' : isOwned ? '<button class="btn btn-ghost btn-sm" data-action="equip-cosmetic" data-kind="' + esc(item.kind) + '" data-id="' + esc(item.id) + '">Equip</button>' : '<button class="btn btn-ghost btn-sm" data-action="buy-cosmetic" data-id="' + esc(item.id) + '">Buy · ' + item.flame_cost + '◆</button>';
        return '<div class="lobby-row"><span><b>' + esc(item.name) + '</b> · ' + esc(item.kind) + '</span>' + btn + '</div>';
      }).join('');
    }).catch(function () { if (armoryList) armoryList.innerHTML = '<p class="hint">Armory unavailable offline.</p>'; });
    cachedLobbyCall('collection', 'collection', {}).then(function (res) {
      if (!collectionBox) return;
      collectionBox.innerHTML = '<p><b>' + res.mastered + '/' + res.total + '</b> mastered · ' + res.seen + ' seen</p><p class="hint">Mastery: be part of a winning squad 3 times. Seen: drafted in a completed online run.</p>';
    }).catch(function () { if (collectionBox) collectionBox.innerHTML = '<p class="hint">Collection unavailable offline.</p>'; });
    var lbList = document.getElementById('leaderboard-list');
    if (lbList) {
      cachedLobbyCall('leaderboard', 'leaderboard', {}).then(function (res) {
        var meId = window.__riftMe && window.__riftMe.player ? window.__riftMe.player.id : null;
        lbList.innerHTML = (res.entries || []).slice(0, 5).map(function (e) {
          return '<div class="lobby-row' + (e.playerId === meId ? ' is-you' : '') + '"><span><b>#' + e.rank + ' ' + esc(e.displayName) + '</b> · ' + e.points + ' pts</span><span class="hint">' + e.wins + 'W · ' + e.perfects + ' perfect</span></div>';
        }).join('') || '<p class="hint">No ranked runs yet.</p>';
      }).catch(function () { lbList.innerHTML = '<p class="hint">Leaderboard unavailable offline.</p>'; });
    }
    var gList = document.getElementById('gauntlet-list');
    if (gList) {
      cachedLobbyCall('gauntlet-board', 'gauntlet-board', {}).then(function (res) {
        var meId2 = window.__riftMe && window.__riftMe.player ? window.__riftMe.player.id : null;
        gList.innerHTML = (res.entries || []).slice(0, 5).map(function (e) {
          var realm = Game.getRealm(e.realmId);
          return '<div class="lobby-row' + (e.playerId === meId2 ? ' is-you' : '') + '"><span><b>#' + e.rank + ' ' + esc(e.displayName) + '</b> · streak ' + e.streak + '</span><span class="hint">' + esc(realm ? realm.name : e.realmId) + '</span></div>';
        }).join('') || '<p class="hint">No gauntlet streaks yet.</p>';
      }).catch(function () { gList.innerHTML = '<p class="hint">Gauntlet board unavailable offline.</p>'; });
    }
    var dailyBtn = document.getElementById('daily-button');
    if (dailyBtn) {
      cachedLobbyCall('daily-status', 'daily-status', {}).then(function (res) {
        dailyBtn.textContent = 'Daily Rift' + (res.todayDone ? ' · done' : res.streak ? ' · streak ' + res.streak : '');
      }).catch(function () { /* keep default label */ });
    }
  }

  function handleLobbyAction(action, el) {
    function fail(err) { toast('Online error: ' + err.message); }
    if (action === 'daily-start') {
      toast('Entering the Daily Rift…');
      window.RiftAPI.call('create', { daily: true }).then(function (res) {
        onlineRunId = res.run.runId;
        hydrateOnlineRun(res.run);
        navigate('#/draft');
      }).catch(function (err) {
        if (String(err.message || '').indexOf('daily already completed') !== -1) toast('Daily Rift complete — the rift resets tomorrow.');
        else toast('Daily unavailable (' + err.message + ').');
      });
    } else if (action === 'ghost-challenge') {
      window.RiftAPI.call('create', { ghostId: el.getAttribute('data-id'), mode: 'scout' }).then(function (res) {
        onlineRunId = res.run.runId;
        hydrateOnlineRun(res.run);
        navigate('#/draft');
      }).catch(fail);
    } else if (action === 'buy-cosmetic') {
      window.RiftAPI.call('buy-cosmetic', { cosmeticId: el.getAttribute('data-id') }).then(function () { toast('Purchased.'); loadLobbyExtras(true); loadRankWidget(); }).catch(fail);
    } else if (action === 'equip-cosmetic') {
      window.RiftAPI.call('equip', { kind: el.getAttribute('data-kind'), cosmeticId: el.getAttribute('data-id') }).then(function () { toast('Equipped.'); loadLobbyExtras(true); }).catch(fail);
    } else if (action === 'tournament-next') {
      var run = Game.getRun();
      window.RiftAPI.call('tournament-next', { tournamentId: run.tournamentId }).then(function (res) {
        onlineRunId = res.run.runId;
        hydrateOnlineRun(res.run);
        navigate('#/draft');
      }).catch(fail);
    } else if (action === 'season-claim') {
      window.RiftAPI.call('season-claim', {}).then(function (res) {
        toast(res.granted && res.granted.length ? 'Season rewards claimed: ' + res.granted.join(', ') : 'No season rewards to claim yet.');
        loadLobbyExtras(true);
      }).catch(fail);
    } else if (action === 'gauntlet-next') {
      var run2 = Game.getRun();
      window.RiftAPI.call('gauntlet-next', { runId: run2.serverRunId }).then(function (res) {
        onlineRunId = res.run.runId;
        hydrateOnlineRun(res.run);
        navigate('#/draft');
      }).catch(fail);
    }
  }

  function loadRankWidget() {
    var widget = document.getElementById('rank-widget');
    if (!widget || !window.RiftAPI) return;
    window.RiftAPI.me().then(function (info) {
      window.__riftMe = info;
      widget.hidden = false;
      var done = info.player.placementsDone || 0;
      var label = done < 5 ? 'Placement ' + done + '/5' : info.rankTier;
      var titlePart = info.player.title && info.player.title !== 'Recruit' ? ' · ' + info.player.title : '';
      widget.textContent = info.player.displayName + titlePart + ' · ' + label + ' ' + info.rating.points + ' pts';
      widget.title = 'Online ranked';
    }).catch(function () { /* offline: widget stays hidden */ });
  }

  function handleOnlineAction(action, el) {
    var runId = onlineRunId;
    function fail(err) { toast('Online error: ' + err.message); }
    function done(pub, message) {
      var run = hydrateOnlineRun(pub);
      if (message) toast(message);
      render({ keepScroll: true, noFocus: true });
      return run;
    }
    if (action === 'select-offer') {
      var index = Number(el.getAttribute('data-index'));
      window.RiftAPI.call('act', { runId: runId, type: 'select', offerIndex: index }).then(function (res) {
        done(res.run);
        var rail = document.querySelector('.slot-rail');
        if (rail) rail.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' });
      }).catch(fail);
    } else if (action === 'assign-slot') {
      var role = el.getAttribute('data-role');
      window.RiftAPI.call('act', { runId: runId, type: 'assign', role: role }).then(function (res) {
        var run = hydrateOnlineRun(res.run);
        var slot = run && run.squad[role];
        done(res.run, slot ? slot.char.name + ' joins as ' + role + ' (' + slot.fit.label + ' fit).' : 'Assigned.');
      }).catch(fail);
    } else if (action === 'assign-best') {
      var run0 = Game.getRun();
      var bestChar = run0 && run0.selected != null ? run0.offers[run0.selected] : null;
      if (!bestChar) { toast('Select a legend first.'); return; }
      var bestSlot = bestOpenSlot(bestChar, run0);
      if (!bestSlot) { toast('All five slots are already filled.'); return; }
      window.RiftAPI.call('act', { runId: runId, type: 'assign', role: bestSlot.role }).then(function (res) {
        var run1 = hydrateOnlineRun(res.run);
        var slot1 = run1 && run1.squad[bestSlot.role];
        done(res.run, slot1 ? slot1.char.name + ' joins as ' + bestSlot.role + ' (' + slot1.fit.label + ' fit).' : 'Assigned.');
      }).catch(fail);
    } else if (action === 'clear-select') {
      window.RiftAPI.call('act', { runId: runId, type: 'clear' }).then(function (res) { done(res.run); }).catch(fail);
    } else if (action === 'reroll') {
      window.RiftAPI.call('act', { runId: runId, type: 'reroll' }).then(function (res) { done(res.run, 'The rift shows three new legends.'); }).catch(fail);
    } else if (action === 'begin-battle') {
      var run2 = Game.getRun();
      if (!run2 || !ROLE_ORDER.every(function (r) { return !!run2.squad[r]; })) { toast('Fill all five role slots first.'); return; }
      window.RiftAPI.call('battle-start', { runId: runId }).then(function (res) {
        hydrateBattleState(run2, res.battleState);
        navigate('#/battle');
      }).catch(function (err) {
        window.RiftAPI.call('complete', { runId: runId }).then(function (res2) {
          hydrateOnlineBattle(run2, res2.battle);
          run2.battleState = null;
          toast('Ranked +' + res2.pointsDelta + ' pts · ' + res2.rankTier);
          loadRankWidget();
          navigate('#/battle');
        }).catch(fail);
      });
    } else if (action === 'online-lane') {
      window.RiftAPI.call('lane', { runId: runId }).then(function (res) {
        var run3 = Game.getRun();
        if (res.battle) {
          hydrateOnlineBattle(run3, res.battle);
          run3.battleState = null;
          toast('Ranked +' + res.pointsDelta + ' pts' + (res.flamesEarned ? ' · +' + res.flamesEarned + ' flame' + (res.flamesEarned > 1 ? 's' : '') : '') + ' · ' + res.rankTier);
          loadRankWidget();
        } else {
          hydrateBattleState(run3, res.battleState);
        }
        render({ keepScroll: true, noFocus: true });
      }).catch(fail);
    } else if (action === 'online-rally' || action === 'online-signature' || action === 'online-pivot') {
      var dtype = action === 'online-rally' ? 'rally' : action === 'online-signature' ? 'signature' : 'pivot';
      window.RiftAPI.call('decision', { runId: runId, type: dtype }).then(function (res) {
        hydrateBattleState(Game.getRun(), res.battleState);
        render({ keepScroll: true, noFocus: true });
      }).catch(fail);
    } else if (action === 'online-reveal-all') {
      window.RiftAPI.call('complete', { runId: runId }).then(function (res) {
        var run4 = Game.getRun();
        hydrateOnlineBattle(run4, res.battle);
        run4.battleState = null;
        toast('Ranked +' + res.pointsDelta + ' pts · ' + res.rankTier);
        loadRankWidget();
        render({ keepScroll: true, noFocus: true });
      }).catch(fail);
    } else if (action === 'abandon-run') {
      if (window.confirm('Abandon this run and return home?')) {
        onlineRunId = null;
        window.RiftAPI.call('act', { runId: runId, type: 'abandon' }).catch(function () { /* ignore */ });
        Game.abandon();
        navigate('#/');
      }
    }
  }

  function dossierButton(char, className) {
    if (!char || !char.bio) return '';
    return (
      '<button type="button" class="' +
      esc(className || 'btn btn-ghost btn-sm') +
      '" data-action="open-dossier" data-char-id="' +
      esc(char.id) +
      '">Details</button>'
    );
  }

  function dossierStat(label, value) {
    return '<div class="dossier-stat"><span>' + esc(label) + '</span><b>' + esc(value) + '</b></div>';
  }

  var DETAIL_STATS = {
    off: { label: 'OFF', good: 'fight-ending offense', bad: 'limited burst damage; struggles to close out fights quickly' },
    def: { label: 'DEF', good: 'a sturdy guard that soaks up pressure', bad: 'a fragile guard that cracks under sustained pressure' },
    spd: { label: 'SPD', good: 'rare speed that wins position and initiative', bad: 'slow feet; committed moves are easy to punish' },
    utl: { label: 'UTL', good: 'deep field control and disruptive options', bad: 'a one-track plan with few answers when it stalls' }
  };
  var DETAIL_ROLE_WEAKNESS = {
    Duelist: 'Vulnerable when the duel is dragged out or fought at range.',
    Vanguard: 'Exposed when bypassed; little answer to mobility and disruption.',
    Blaster: 'Fragile in close quarters once the first volley is spent.',
    Disruptor: 'Falters in a straight-ahead brawl without time to set up.',
    Support: 'Must be protected; falls fast when focused.'
  };

  function detailStatKeys(char) {
    return ['off', 'def', 'spd', 'utl']
      .filter(function (key) { return typeof char[key] === 'number'; })
      .sort(function (a, b) { return char[b] - char[a]; });
  }

  function detailStrengths(char) {
    var keys = detailStatKeys(char);
    var out = keys.slice(0, 2).map(function (key) {
      var info = DETAIL_STATS[key];
      return info.label + ' ' + char[key] + ': ' + info.good + '.';
    });
    if (char.signature) {
      out.push(
        'Signature technique — ' +
          char.signature +
          (char.passive ? ' (' + char.passive + ')' : '') +
          '.'
      );
    }
    return out;
  }

  function detailWeaknesses(char) {
    var keys = detailStatKeys(char);
    var out = [];
    if (keys.length) {
      var key = keys[keys.length - 1];
      var info = DETAIL_STATS[key];
      out.push(info.label + ' ' + char[key] + ': ' + info.bad + '.');
    }
    out.push(
      DETAIL_ROLE_WEAKNESS[char.role] ||
        'No arena where this fighter is comfortable.'
    );
    return out;
  }

  function detailList(items) {
    return (
      '<ul>' +
      items
        .map(function (item) {
          return '<li>' + esc(item) + '</li>';
        })
        .join('') +
      '</ul>'
    );
  }

  function dossierHtml(char) {
    var bio = char.bio || [char.origin, char.hook, char.signature].filter(Boolean).join(' ');
    var credit = [char.imageCredit, char.imageSource, char.imageLicense].filter(Boolean).join(' · ');
    return (
      '<div class="dossier-shell"><div class="dossier-head"><div class="dossier-portrait">' +
      portraitFor(char, 'dossier') +
      '</div><div class="dossier-id">' +
      roleTag(char.role) +
      rarityTag(char.rarity) +
      '<h2 id="dossier-title">' +
      esc(char.name) +
      '</h2><p class="dossier-title-line">' +
      esc(char.title) +
      (char.realmName ? ' · ' + esc(char.realmName) : '') +
      '</p><p class="dossier-origin">' +
      esc(char.origin || '') +
      '</p></div></div>' +
      '<section class="dossier-section"><h3>History</h3><p class="dossier-bio">' +
      esc(bio) +
      '</p></section>' +
      '<section class="dossier-section"><h3>Strengths</h3>' +
      detailList(detailStrengths(char)) +
      '</section>' +
      '<section class="dossier-section"><h3>Weaknesses</h3>' +
      detailList(detailWeaknesses(char)) +
      '</section>' +
      (function () {
        var rivals = (D.RIVALRIES || []).filter(function (r) { return r.a === char.id || r.b === char.id; });
        if (!rivals.length) return '';
        return '<section class="dossier-section"><h3>Rivalries</h3><ul>' + rivals.map(function (r) {
          var otherId = r.a === char.id ? r.b : r.a;
          var other = findCharById(otherId);
          return '<li><b>' + esc(other ? other.name : otherId) + '</b> — ' + esc(r.label) + '. ' + esc(r.taunt) + '</li>';
        }).join('') + '</ul></section>';
      })() +
      '<div class="dossier-stats">' +
      dossierStat('OVR', char.ovr) +
      dossierStat('OFF', char.off) +
      dossierStat('DEF', char.def) +
      dossierStat('SPD', char.spd) +
      dossierStat('UTL', char.utl) +
      '</div>' +
      (credit ? '<p class="dossier-credit">' + esc(credit) + '</p>' : '') +
      '</div>'
    );
  }

  function openDossier(charId, trigger) {
    var char = findCharById(charId);
    if (!char || !dossierDialog || !dossierContent) return;
    lastDossierTrigger = trigger || null;
    dossierContent.innerHTML = dossierHtml(char);
    if (!dossierDialog.open) {
      if (dossierDialog.showModal) dossierDialog.showModal();
      else dossierDialog.setAttribute('open', '');
    }
    var closeBtn = dossierDialog.querySelector('[data-close-dossier]');
    if (closeBtn) closeBtn.focus();
  }

  function closeDossier() {
    if (dossierDialog && dossierDialog.open) dossierDialog.close();
  }

  function featuredWarriors(realm) {
    return realm.warriors.filter(function (char) {
      return char.featured;
    });
  }

  function bestOpenSlot(char, run) {
    var best = null;
    ROLE_ORDER.forEach(function (role) {
      if (run.squad[role]) return;
      var fit = Game.fitFor(char, role);
      var score = fit.percent * 100 + (char.ovr || 0);
      if (!best || score > best.score) {
        best = { role: role, fit: fit, score: score };
      }
    });
    return best;
  }

  function journey(activeStep) {
    var steps = ['Realm', 'Set up', 'Draft', 'Battle', 'Report'];
    return (
      '<nav class="journey" aria-label="Run progress">' +
      steps
        .map(function (label, index) {
          var number = index + 1;
          var state = number < activeStep ? 'is-done' : number === activeStep ? 'is-active' : '';
          return (
            '<span class="journey-step ' +
            state +
            '"' +
            (number === activeStep ? ' aria-current="step"' : '') +
            '><span class="journey-num">' +
            (number < activeStep ? '✓' : number) +
            '</span><span class="journey-label">' +
            esc(label) +
            '</span></span>'
          );
        })
        .join('') +
      '</nav>'
    );
  }

  function coach(kicker, title, copy, actionHtml) {
    return (
      '<aside class="coach"><span class="coach-mark" aria-hidden="true">' +
      icon('M12 3 L20 6 V12 C20 17 16.5 20 12 22 C7.5 20 4 17 4 12 V6 Z M9 12 L11 14 L15 9') +
      '</span><div class="coach-copy"><span class="coach-kicker">' +
      esc(kicker) +
      '</span><b>' +
      esc(title) +
      '</b><p>' +
      esc(copy) +
      '</p></div>' +
      (actionHtml ? '<div class="coach-actions">' + actionHtml + '</div>' : '') +
      '</aside>'
    );
  }

  function progressBar(filled) {
    var percent = Math.round((filled / 5) * 100);
    return (
      '<div class="run-progress" role="progressbar" aria-label="Squad slots filled" aria-valuemin="0" aria-valuemax="5" aria-valuenow="' +
      filled +
      '"><span style="width:' +
      percent +
      '%"></span></div>'
    );
  }

  function navigate(hash) {
    window.location.hash = hash;
  }

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  function clearBattleTimers() {
    battleTimers.forEach(function (timer) {
      window.clearTimeout(timer);
    });
    battleTimers = [];
  }

  function parseRoute() {
    var raw = (window.location.hash || '').replace(/^#\/?/, '');
    var parts = raw.split('/').filter(Boolean);
    if (!parts.length) return { name: 'home' };
    if (parts[0] === 'setup') return { name: 'setup', realmId: parts[1] || '' };
    if (parts[0] === 'draft') return { name: 'draft' };
    if (parts[0] === 'battle') return { name: 'battle' };
    if (parts[0] === 'results') return { name: 'results' };
    if (parts[0] === 'codex') return { name: 'codex' };
    if (
      parts[0] === 'how-to-play' ||
      parts[0] === 'about' ||
      parts[0] === 'privacy' ||
      parts[0] === 'terms'
    ) {
      return { name: parts[0] };
    }
    return { name: 'home' };
  }

  function render(opts) {
    opts = opts || {};
    clearBattleTimers();
    var previousRoute = route && route.name;
    route = parseRoute();
    var routeChanged = previousRoute !== route.name;
    var scrollY = window.scrollY || window.pageYOffset || 0;
    var html = '';

    if (route.name === 'home') html = renderHome();
    else if (route.name === 'setup') html = renderSetup(route.realmId);
    else if (route.name === 'draft') html = renderDraft();
    else if (route.name === 'battle') html = renderBattle();
    else if (route.name === 'results') html = renderResults();
    else if (route.name === 'codex') html = renderCodex();
    else if (route.name === 'how-to-play') html = renderHowToPlay();
    else if (route.name === 'about') html = renderAbout();
    else if (route.name === 'privacy') html = renderPrivacy();
    else if (route.name === 'terms') html = renderTerms();
    else html = renderHome();

    main.innerHTML = html;
    main.classList.remove('route-enter');
    if (routeChanged) {
      void main.offsetWidth;
      main.classList.add('route-enter');
    }

    var navTargets = {
      codex: '#/codex',
      'how-to-play': '#/how-to-play',
      about: '#/about'
    };
    var navLinks = document.querySelectorAll('.nav-link');
    for (var n = 0; n < navLinks.length; n++) {
      var navLink = navLinks[n];
      var isActive = navLink.getAttribute('href') === navTargets[route.name];
      navLink.classList.toggle('is-active', isActive);
      if (isActive) navLink.setAttribute('aria-current', 'page');
      else navLink.removeAttribute('aria-current');
    }

    if (opts.keepScroll) {
      window.scrollTo(0, scrollY);
    } else if (!opts.noScroll) {
      window.scrollTo(0, 0);
    }

    if (!opts.noFocus) {
      var heading = main.querySelector('h1, h2');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        try {
          heading.focus({ preventScroll: true });
        } catch (err) {
          heading.focus();
        }
      }
    }

    if (route.name === 'battle') {
      setupBattleReveal(battleFresh);
    }
    if (route.name === 'home') {
      loadLobbyExtras();
    }
  }

  /* ---------- shared pieces ---------- */

  function modeLabel(mode) {
    return mode === 'blind' ? 'Blind' : 'Scout';
  }

  function charCard(char, opts) {
    opts = opts || {};
    var rarity = rarityInfo(char.rarity);
    var detailsOpen = opts.detailsOpen ? ' open' : '';
    var classes =
      'char-card ' +
      rarityClass(char.rarity) +
      (char.featured ? ' is-featured' : '') +
      (opts.selected ? ' is-selected' : '');
    return (
      '<article class="' +
      classes +
      '" style="--rarity:' +
      rarity.color +
      '">' +
      '<div class="card-portrait">' +
      portraitFor(char) +
      '<div class="card-portrait-overlay"><div class="card-top">' +
      rarityTag(char.rarity) +
      roleTag(char.role) +
      '</div></div></div>' +
      '<div class="card-body">' +
      '<div class="card-identity"><p class="card-origin">' +
      esc(char.origin) +
      '</p><h3>' +
      esc(char.name) +
      '</h3><p class="card-title">' +
      esc(char.title) +
      '</p></div>' +
      '<div class="rating-block compact">' +
      '<div class="ovr-box"><span>OVR</span><b>' +
      char.ovr +
      '</b></div>' +
      '<div class="off-def">' +
      '<div class="rating-line"><span>OFF</span><b>' +
      char.off +
      '</b><i class="bar"><span style="width:' +
      char.off +
      '%"></span></i></div>' +
      '<div class="rating-line"><span>DEF</span><b>' +
      char.def +
      '</b><i class="bar"><span style="width:' +
      char.def +
      '%"></span></i></div>' +
      '</div></div>' +
      '<p class="char-hook">' +
      esc(char.hook || char.title) +
      '</p>' +
      dossierButton(char, 'btn btn-ghost btn-sm dossier-btn') +
      '<details class="card-details"' +
      detailsOpen +
      '><summary><span>Details</span><span class="details-hint">SPD · UTL · signature</span></summary>' +
      '<div class="details-body">' +
      '<div class="stat-pair"><div><span>SPD</span><b>' +
      char.spd +
      '</b><i class="bar"><span style="width:' +
      char.spd +
      '%"></span></i></div><div><span>UTL</span><b>' +
      char.utl +
      '</b><i class="bar"><span style="width:' +
      char.utl +
      '%"></span></i></div></div>' +
      '<p class="passive"><span>' +
      esc(char.signature || 'Signature') +
      '</span>' +
      (char.passive ? esc(char.passive) : 'No passive. Pure stats.') +
      '</p>' +
      '<p class="detail-meta"><span class="archetype-tag">' +
      esc(char.archetype || char.role) +
      '</span><span>Signature effect</span></p>' +
      '</div></details>' +
      (opts.selectable
        ? '<button class="btn btn-card' +
          (opts.selected ? ' is-on' : '') +
          '" data-action="select-offer" data-index="' +
          opts.index +
          '" aria-pressed="' +
          (opts.selected ? 'true' : 'false') +
          '">' +
          (opts.selected ? 'Selected' : 'Select legend') +
          '</button>'
        : '') +
      '</div></article>'
    );
  }

  function miniCard(char, opts) {
    opts = opts || {};
    var rarity = rarityInfo(char.rarity);
    return (
      '<article class="mini-char ' +
      rarityClass(char.rarity) +
      (char.featured ? ' is-featured' : '') +
      '" style="--rarity:' +
      rarity.color +
      '">' +
      '<div class="mini-portrait">' +
      portraitFor(char) +
      '<div class="mini-portrait-overlay"><div class="mini-top">' +
      roleTag(char.role) +
      '<span class="mini-ovr">OVR <b>' + char.ovr + '</b></span>' +
      '</div></div></div>' +
      '<div class="mini-body">' +
      '<div class="mini-id"><span class="mini-rarity">' + esc(rarity.label) + '</span><b>' +
      esc(char.name) +
      '</b><em>' +
      esc(char.title) +
      '</em></div>' +
      '<div class="mini-statline">' +
      '<div class="mini-ratings"><span>OFF <b>' +
      char.off +
      '</b></span><span>DEF <b>' +
      char.def +
      '</b></span><span>SPD <b>' +
      char.spd +
      '</b></span></div>' +
      '<p class="mini-origin">' + esc(char.origin) + '</p>' +
      '</div>' +
      (opts.detailed
        ? '<p class="mini-signature"><b>' +
          esc(char.signature || 'Signature') +
          '</b> ' +
          esc(char.passive || 'Pure stats.') +
          '</p>'
        : '') +
      dossierButton(char, 'btn btn-ghost btn-sm mini-dossier') +
      '</div></article>'
    );
  }

  function realmCard(realm) {
    var legends = featuredWarriors(realm).slice(0, 4);
    return (
      '<a class="realm-card" href="#/setup/' +
      realm.id +
      '" style="--realm:' +
      realm.accent +
      ';--realm2:' +
      realm.accent2 +
      '">' +
      '<div class="realm-card-head"><div class="realm-glyph">' +
      realmGlyph(realm) +
      '</div><span class="realm-index">' +
      String(D.REALMS.indexOf(realm) + 1).padStart(2, '0') +
      '</span></div>' +
      '<h3>' +
      esc(realm.name) +
      '</h3>' +
      '<p class="realm-tagline">' +
      esc(realm.tagline) +
      '</p>' +
      '<p class="realm-blurb">' +
      esc(realm.blurb) +
      '</p>' +
      '<div class="realm-legends">' +
      legends
        .map(function (char) {
          return portraitFor(char, 'thumb');
        })
        .join('') +
      '</div>' +
      '<div class="realm-meta"><span>' +
      realm.warriors.length +
      ' legends</span><span>' +
      realm.villains.length +
      ' villains</span></div>' +
      '<span class="realm-enter">Enter realm ' +
      icon('M5 12 H19 M13 6 L19 12 L13 18') +
      '</span></a>'
    );
  }

  function emptyState(title, copy, href, label) {
    return (
      '<div class="page-shell empty-state"><span class="eyebrow">Rift offline</span><h1>' +
      esc(title) +
      '</h1><p>' +
      esc(copy) +
      '</p><a class="btn btn-primary" href="' +
      href +
      '">' +
      esc(label) +
      '</a></div>'
    );
  }

  /* ---------- home ---------- */

  function renderHome() {
    var totalWarriors = D.REALMS.reduce(function (sum, realm) {
      return sum + realm.warriors.length;
    }, 0);
    var preview = D.REALMS.map(function (realm) {
      var featured = featuredWarriors(realm);
      return featured[0] || realm.warriors[0];
    })
      .filter(Boolean)
      .slice(0, 4);
    var stats = Store.getStats();
    var best = stats.best
      ? 'Best run: ' + stats.best.wins + '–' + stats.best.losses + ' · Grade ' + esc(stats.best.grade)
      : 'No runs yet. The rift is waiting.';

    return (
      '<section class="hero"><div class="hero-copy"><span class="eyebrow">Five-on-five draft roguelite</span>' +
      '<h1>Draft five.<br>Face five.<br><span class="hero-stamp">Go 5-0.</span></h1>' +
      '<p class="lede">Pick a realm. Draft five public-domain legends — from Dracula to Musashi to Sun Wukong — then break a five-villain kill squad. Every offer is a gamble. Every lane is a duel. Win all five and etch a perfect record.</p>' +
      '<div class="hero-actions"><button class="btn btn-primary btn-lg" data-action="quick-start">Start a guided run</button><button class="btn btn-ghost btn-lg" data-action="scroll-realms">Browse realms</button><button class="btn btn-ghost btn-lg" id="daily-button" data-action="daily-start">Daily Rift</button><a class="btn btn-text btn-lg" href="#/how-to-play">How it plays</a></div>' +
      '<p class="hero-guide"><span class="guide-kicker">New here?</span> Scout mode · Skirmish squad · guided steps.</p>' +
      '<p class="hero-note">' + best + '</p></div>' +
      '<div class="hero-visual" aria-hidden="true"><div class="hero-board"><div class="hero-board-head"><span>Field board</span><span>Draft / 5 slots</span></div><div class="hero-card-fan">' +
      preview
        .map(function (c) {
          var rarity = rarityInfo(c.rarity);
          return (
            '<div class="fan-card ' +
            rarityClass(c.rarity) +
            '">' +
            portraitFor(c, 'fan') + '<div class="fan-info"><span class="fan-rarity">' +
            esc(rarity.label) +
            '</span><b>' +
            esc(c.name) +
            '</b><span class="fan-role">' +
            esc(c.role) +
            '</span><div class="fan-ratings"><span><b>' +
            c.ovr +
            '</b> OVR</span><span><b>' +
            c.off +
            '</b> OFF</span><span><b>' +
            c.def +
            '</b> DEF</span></div></div></div>'
          );
        })
        .join('') +
      '</div><div class="hero-board-foot"><span>Neon Verge</span><span>Scout · Skirmish</span><span>Seed 5-0</span></div></div><div class="hero-stats"><div><span>Realms</span><b>' +
      D.REALMS.length +
      '</b></div><div><span>Legends</span><b>' +
      totalWarriors +
      '</b></div><div><span>Duels</span><b>5</b></div><div><span>Perfect</span><b>5-0</b></div></div></div></section>' +
      '<section class="section" id="realms"><div class="section-head"><div><span class="eyebrow">Choose your battlefield</span><h2>Six realms. One perfect record.</h2></div><p>Every realm drafts from public-domain myth, folklore, history and classic literature. The same pool supplies your legends and your enemies.</p></div><div class="realm-grid">' +
      D.REALMS.map(realmCard).join('') +
      '</div></section>' +
      '<section class="section"><div class="section-head"><div><span class="eyebrow">The run</span><h2>From first spin to final duel</h2></div><p>Five rounds. Five picks. One enemy squad.</p></div><div class="steps">' +
      step('01', 'Choose a realm', 'Pick one of six theaters. Your legends and your enemy squad come from the same public-domain pool.') +
      step('02', 'Draft five', 'Three offers per round. Check OVR, OFF and DEF before you commit. One free re-spin per run.') +
      step('03', 'Assign roles', 'Perfect fit is 100%. Flex is 88%. Off-role is 70%. The guide marks your best open slot.') +
      step('04', 'Win five lanes', 'Each role duels its opposite. Win three lanes to survive. Win all five for a perfect 5-0.') +
      '</div></section>' +
      '<section class="section split-section"><div class="mode-card scout"><span class="eyebrow">Scout mode</span><h2>See the hunt.</h2><p>Enemy ratings are visible while you draft. Build a counter-squad.</p><ul><li>Enemy OVR, OFF and DEF visible</li><li>Full card stats on every spin</li><li>Recommended for new players</li></ul></div><div class="mode-card blind"><span class="eyebrow">Blind mode</span><h2>Trust the draft.</h2><p>Enemy ratings are hidden. Draft on instinct, then see everything at the final whistle.</p><ul><li>Enemy ratings hidden</li><li>Your card ratings always visible</li><li>Blind Oracle badge for a win</li></ul></div></section>' +
      '<section class="section" id="online-lobby"><div class="section-head"><div><span class="eyebrow">Online war room</span><h2>Ghosts, glory and the armory.</h2></div><p>Challenge published ghost squads, spend Perfect Flames on banners and titles, and track your collection mastery.</p></div>' +
      '<div class="setup-grid">' +
      '<div class="panel"><span class="eyebrow">Ghost rivals</span><div id="ghost-list" class="lobby-list"><p class="hint">Loading ghost squads…</p></div></div>' +
      '<div class="panel"><span class="eyebrow">Armory · <span id="flame-balance">0</span> flames</span><div id="armory-list" class="lobby-list"><p class="hint">Loading armory…</p></div></div>' +
      '</div>' +
      '<div class="panel"><span class="eyebrow">Season leaderboard</span><div id="leaderboard-list" class="lobby-list"><p class="hint">Loading leaderboard…</p></div></div>' +
      '<div class="panel"><span class="eyebrow">Gauntlet board</span><div id="gauntlet-list" class="lobby-list"><p class="hint">Loading gauntlet…</p></div></div>' +
      '</div>' +
      '<div class="panel" id="collection-panel"><span class="eyebrow">Collection mastery</span><div id="collection-progress"><p class="hint">Loading collection…</p></div></div>' +
      '</section>' +
      '<section class="section cta-band"><div><span class="eyebrow">The rift is open</span><h2>Five slots. Five enemies. One perfect record.</h2></div><button class="btn btn-primary btn-lg" data-action="scroll-realms">Pick a realm</button></section>'
    );
  }

  function step(number, title, copy) {
    return (
      '<div class="step"><span class="step-num">' +
      number +
      '</span><h3>' +
      esc(title) +
      '</h3><p>' +
      esc(copy) +
      '</p></div>'
    );
  }

  /* ---------- setup ---------- */

  function renderSetup(realmId) {
    var realm = Game.getRealm(realmId);
    if (!realm) {
      return emptyState('Realm not found', 'That rift does not exist. Choose one of the six realms.', '#/', 'Back to realms');
    }

    var tierChoices =
      '<label class="choice compact"><input type="radio" name="tier" value="random" checked><span class="choice-body"><b>Random <span class="tier-tag tier-luck">Luck</span></b><em>Let the rift decide. The enemy tier is rolled.</em><small>45% Skirmish · 38% Elite · 17% Warlord</small></span></label>' +
      D.TIERS.map(function (tier) {
        var effective = tier.mult * (realm.enemyScale || 1);
        var recommended = tier.id === 'skirmish' ? ' <span class="rec-tag">Recommended</span>' : '';
        return (
          '<label class="choice compact' +
          (tier.id === 'skirmish' ? ' is-recommended' : '') +
          '"><input type="radio" name="tier" value="' +
          tier.id +
          '"><span class="choice-body"><b>' +
          esc(tier.label) +
          ' <span class="tier-tag" style="--tier:' +
          tier.color +
          '">' +
          esc(tier.tag) +
          '</span>' +
          recommended +
          '</b><em>' +
          esc(tier.blurb) +
          '</em><small>Enemy stats ×' +
          effective.toFixed(2) +
          '</small></span></label>'
        );
      }).join('');

    var samples = featuredWarriors(realm).slice(0, 4);
    if (samples.length < 4) {
      realm.warriors.forEach(function (char) {
        if (samples.length < 4 && samples.indexOf(char) === -1) samples.push(char);
      });
    }
    var warlordScale = (D.TIER_BY_ID.warlord.mult * (realm.enemyScale || 1)).toFixed(2);

    return (
      '<div class="page-shell">' +
      journey(2) +
      '<div class="breadcrumbs"><a href="#/">Home</a><span>/</span><span>' +
      esc(realm.name) +
      '</span></div>' +
      '<section class="setup-hero" style="--realm:' +
      realm.accent +
      ';--realm2:' +
      realm.accent2 +
      '"><div class="realm-glyph large">' +
      realmGlyph(realm) +
      '</div><div><span class="eyebrow">Realm briefing</span><h1>' +
      esc(realm.name) +
      '</h1><p class="lede">' +
      esc(realm.blurb) +
      '</p><div class="tag-row"><span>' +
      realm.warriors.length +
      ' legends</span><span>' +
      realm.villains.length +
      ' villains</span><span>5 role slots</span><span>5 lane duels</span></div></div></section>' +
      coach('Start here', 'First run? Choose Scout + Skirmish.', 'Scout shows enemy ratings while you draft. Skirmish is the gentlest enemy tier. You can still change either choice below.', '<button class="btn btn-ghost btn-sm" data-action="preset-first-run">Use first-run setup</button>') +
      '<form class="setup-form" data-form="setup" data-realm="' +
      realm.id +
      '"><div class="setup-grid"><fieldset class="fieldset"><legend>Choose your mode</legend><label class="choice is-recommended"><input type="radio" name="mode" value="scout" checked><span class="choice-body"><b>Scout <span class="choice-tag">Intel on</span> <span class="rec-tag">Recommended</span></b><em>Enemy OVR, OFF and DEF are visible during the draft. Build a counter-squad.</em></span></label><label class="choice"><input type="radio" name="mode" value="blind"><span class="choice-body"><b>Blind <span class="choice-tag">Hard</span></b><em>Enemy ratings are hidden. Draft on instinct, then the rift reveals everything.</em></span></label></fieldset>' +
      '<fieldset class="fieldset"><legend>Enemy squad power</legend>' +
      tierChoices +
      '<p class="hint">Warlord squads hit harder and scale their stats by ×' +
      warlordScale +
      '. A perfect run against them is the rarest result.</p></fieldset></div>' +
      '<div class="seed-row"><label for="seed">Seed <span>optional</span></label><div class="seed-controls"><input id="seed" name="seed" type="text" placeholder="Leave blank for a random seed" maxlength="24" autocomplete="off" spellcheck="false"><button type="button" class="btn btn-ghost" data-action="randomize-seed">Randomize</button></div><p class="hint">Same seed plus the same picks equals the same run. Share it to challenge a friend.</p></div>' +
      '<label class="choice compact"><input type="checkbox" name="online" value="on"><span class="choice-body"><b>Online ranked <span class="choice-tag">Server-verified</span></b><em>Guest account, rated points and leaderboard. The server deals every offer and settles every duel.</em></span></label>' + '<label class="choice compact"><input type="checkbox" name="tournament" value="on"><span class="choice-body"><b>Tournament bracket <span class="choice-tag">3 rounds</span></b><em>Same squad, escalating tiers (Skirmish → Elite → Warlord) with MVP fatigue. Online only.</em></span></label>' +
      '<label class="choice compact"><input type="checkbox" name="gauntlet" value="on"><span class="choice-body"><b>Endless Gauntlet <span class="choice-tag">Streak</span></b><em>Win with a Warlord squad, then keep going: enemies grow +2% per win. Online only.</em></span></label>' +
      '<div class="setup-preview"><div class="section-head tight"><div><span class="eyebrow">Roster preview</span><h2>Featured legends</h2></div><p>A sample of the realm. Open a card for the full readout.</p></div><div class="mini-grid">' +
      samples.map(miniCard).join('') +
      '</div></div>' +
      '<div class="setup-actions"><button class="btn btn-primary btn-lg" type="submit">Generate enemy squad</button><a class="btn btn-ghost btn-lg" href="#/">Back to realms</a></div></form></div>'
    );
  }

  /* ---------- draft ---------- */

  function renderDraft() {
    var run = Game.getRun();
    if (!run) {
      return emptyState('No active draft', 'Start a run from one of the six realms and the rift will deal your first offers.', '#/', 'Choose a realm');
    }

    var filled = ROLE_ORDER.filter(function (role) {
      return !!run.squad[role];
    }).length;
    var selected = run.selected != null ? run.offers[run.selected] : null;
    var exact = ROLE_ORDER.filter(function (role) {
      return run.squad[role] && run.squad[role].fit.key === 'perfect';
    }).length;
    var enemyAvg = Math.round(
      run.enemy.reduce(function (sum, enemy) {
        return sum + enemy.ovr;
      }, 0) / run.enemy.length
    );

    var formationText = run.phase === 'ready'
      ? exact + '/5 perfect fits · +' + (2 + exact) + '% battle score'
      : 'Fill all five roles for a formation bonus.';

    var best = selected ? bestOpenSlot(selected, run) : null;
    var nextCopy = run.phase === 'ready'
      ? 'Your formation bonus is +' + (2 + exact) + '%. Review the five fits, then open the rift.'
      : selected
        ? best
          ? 'Best open slot: ' + best.role + ' (' + best.fit.label + ' · ' + best.fit.percent + '%). Use the recommendation or choose another role.'
          : 'All five slots are filled. Review the lineup and begin the battle.'
        : 'Pick one of the three cards. Then choose the role slot with the best fit.';
    var guideTitle = run.phase === 'ready'
      ? 'Squad complete. Review and deploy.'
      : selected
        ? 'Assign ' + selected.name + ' to a role.'
        : 'Choose one card to begin round ' + run.round + '.';

    var offersHtml = '';
    if (run.phase === 'ready') {
      offersHtml =
        '<div class="complete-panel"><span class="eyebrow">Squad complete</span><h2>Five legends. One enemy squad.</h2><p>Your formation bonus is <b>+' +
        (2 + exact) +
        '%</b>. Review the five fits, then open the rift.</p><button class="btn btn-primary btn-lg" data-action="begin-battle">Begin battle</button><a class="btn btn-ghost btn-lg" href="#/how-to-play">Battle guide</a></div>';
    } else {
      offersHtml =
        coach('Next step', guideTitle, nextCopy, '<a class="btn btn-ghost btn-sm" href="#/how-to-play">Draft guide</a>') +
        (run.blockedArchetype ? '<p class="hint">Enemy blocks archetype: <b>' + esc(run.blockedArchetype) + '</b> this round.</p>' : '') +
        '<div class="offers-head"><div><span class="eyebrow">Round ' +
        run.round +
        ' of 5</span><h2>Choose your legend</h2></div><p>Pick one card, then choose a slot. Expand details only when you need them.</p></div>' +
        '<div class="offer-grid">' +
        run.offers
          .map(function (char, index) {
            return charCard(char, {
              selectable: true,
              selected: run.selected === index,
              index: index
            });
          })
          .join('') +
        '</div>' +
        (selected ? slotRail(selected, run) : '<div class="assign-hint">' + icon('M12 3 L20 6 V12 C20 17 16.5 20 12 22 C7.5 20 4 17 4 12 V6 Z') + '<div><b>Select a legend to reveal slot fit.</b><span>Perfect fit = 100%. Flex = 88%. Off-role = 70%.</span></div></div>') +
        '<div class="reroll-row"><button class="btn btn-ghost" data-action="reroll" ' +
        (run.rerollsLeft <= 0 ? 'disabled' : '') +
        '>Re-spin the rift <span class="count">' +
        run.rerollsLeft +
        ' left</span></button><p>One free re-spin per run. Use it when an offer is weak.</p></div>';
    }

    return (
      '<div class="draft-shell">' +
      journey(3) +
      '<div class="draft-head"><div class="draft-title"><div class="breadcrumbs"><a href="#/">Home</a><span>/</span><span>' +
      esc(run.realm.name) +
      '</span></div><span class="eyebrow">' +
      esc(modeLabel(run.mode)) +
      ' mode · ' +
      esc(run.tier.label) +
      ' squad</span><h1>Draft your five</h1><p class="lede">Round ' +
      run.round +
      ' of 5. Pick a legend, check the ratings, then lock them into a role.</p></div><div class="draft-meta"><div class="meta-pill"><span>Seed</span><b>' +
      esc(run.seed) +
      '</b><button class="icon-btn" data-action="copy-seed" aria-label="Copy seed">' +
      icon('M9 9 H5 V20 H16 V16 M9 4 H20 V15 H9 Z') +
      '</button></div><div class="meta-pill"><span>Re-spins</span><b>' +
      run.rerollsLeft +
      '</b></div><div class="meta-pill"><span>Squad</span><b>' +
      filled +
      '/5</b></div></div></div>' +
      '<section class="intel-panel"><div class="intel-head"><div><span class="eyebrow">Enemy intel</span><h2>' +
      esc(run.tier.label) +
      ' squad <span class="tier-tag">' +
      esc(run.tier.tag) +
      '</span></h2><p>' +
      esc(run.tier.blurb) +
      '</p></div><div class="intel-avg"><span>Enemy average</span><b>' +
      (run.mode === 'scout' ? enemyAvg + ' OVR' : 'Hidden') +
      '</b></div></div><div class="enemy-row">' +
      run.enemy
        .map(function (enemy) {
          return enemyChip(enemy, run.mode);
        })
        .join('') +
      '</div></section>' +
      '<div class="draft-board"><div class="draft-main">' +
      offersHtml +
      '</div><aside class="squad-panel"><div class="squad-head"><span class="eyebrow">Your squad</span><h2>' +
      filled +
      '/5 filled</h2>' +
      progressBar(filled) +
      '<p>' +
      esc(formationText) +
      '</p></div><div class="squad-list">' +
      ROLE_ORDER.map(function (role) {
        return squadSlot(run, role);
      }).join('') +
      '</div><div class="squad-footer">' +
      (run.phase === 'ready'
        ? '<span class="squad-ready">Squad ready</span>'
        : '<button class="btn btn-primary" disabled>Fill all five slots</button>') +
      '<button class="btn btn-ghost" data-action="abandon-run">Abandon run</button></div></aside></div></div>'
    );
  }

  function rarityClass(id) {
    return 'rarity-' + id;
  }

  function enemyChip(enemy, mode) {
    return (
      '<div class="enemy-chip ' +
      rarityClass(enemy.rarity) +
      '">' +
      portraitFor(enemy, 'thumb') +
      '<div class="enemy-info"><div class="enemy-top">' +
      roleTag(enemy.role) +
      rarityTag(enemy.rarity) +
      '</div><h3>' +
      esc(enemy.name) +
      '</h3><p>' +
      esc(enemy.title) +
      '</p><div class="enemy-ratings">' +
      (mode === 'scout'
        ? '<span>OVR <b>' + enemy.ovr + '</b></span><span>OFF <b>' + enemy.off + '</b></span><span>DEF <b>' + enemy.def + '</b></span>'
        : '<span class="hidden-intel">OVR ???</span><span>OFF ???</span><span>DEF ???</span>') +
      '</div></div></div>'
    );
  }

  function slotRail(char, run) {
    var best = bestOpenSlot(char, run);
    return (
      '<div class="slot-rail"><div class="slot-rail-head"><div><h3>Assign ' +
      esc(char.name) +
      '</h3><span class="fit-legend">Perfect 100% · Flex 88% · Off-role 70%</span></div><button class="text-btn" data-action="clear-select">Clear selection</button></div>' +
      (best
        ? '<div class="slot-recommend"><div><span>Guide</span><p>Best open slot: <b>' +
          esc(best.role) +
          '</b> · ' +
          esc(best.fit.label) +
          ' fit (' +
          best.fit.percent +
          '%).</p></div><button class="btn btn-primary btn-sm" data-action="assign-best">Assign to ' +
          esc(best.role) +
          '</button></div>'
        : '<p class="slot-all-filled">All five slots are filled. Review your lineup before battle.</p>') +
      '<div class="slot-options">' +
      ROLE_ORDER.map(function (role) {
        var fit = Game.fitFor(char, role);
        var occupied = run.squad[role];
        var recommended = best && best.role === role;
        return (
          '<button class="slot-option fit-' +
          fit.key +
          (occupied ? ' is-filled' : '') +
          (recommended ? ' is-recommended' : '') +
          '" data-action="assign-slot" data-role="' +
          role +
          '" ' +
          (occupied ? 'disabled' : '') +
          '><span class="slot-role">' +
          roleIcon(role) +
          ' ' +
          esc(role) +
          (recommended ? '<span class="slot-rec">Best fit</span>' : '') +
          '</span><span class="slot-fit">' +
          (occupied ? esc(occupied.char.name) + ' is already here' : esc(fit.label) + ' · ' + fit.percent + '%') +
          '</span></button>'
        );
      }).join('') +
      '</div></div>'
    );
  }

  function squadSlot(run, role) {
    var slot = run.squad[role];
    if (!slot) {
      return (
        '<div class="squad-slot is-empty"><div class="squad-slot-top"><span class="slot-role">' +
        roleIcon(role) +
        '<span>' +
        esc(role) +
        '</span></span><span class="fit-badge fit-empty">Open</span></div><span class="slot-empty">Choose a legend for this lane</span></div>'
      );
    }
    var char = slot.char;
    var rarity = rarityInfo(char.rarity);
    return (
      '<div class="squad-slot ' +
      rarityClass(char.rarity) +
      '" style="--rarity:' +
      rarity.color +
      '"><div class="squad-slot-top"><span class="slot-role">' +
      roleIcon(role) +
      '<span>' +
      esc(role) +
      '</span></span><span class="fit-badge fit-' +
      slot.fit.key +
      '">' +
      esc(slot.fit.label) +
      '</span></div><div class="squad-slot-name">' +
      portraitFor(char, 'thumb') +
      '<div><b>' +
      esc(char.name) +
      '</b><span>' +
      esc(char.title) +
      '</span></div></div><div class="squad-ratings"><span>OVR <b>' +
      char.ovr +
      '</b></span><span>OFF <b>' +
      char.off +
      '</b></span><span>DEF <b>' +
      char.def +
      '</b></span></div></div>'
    );
  }

  /* ---------- battle ---------- */

  function renderBattle() {
    var run = Game.getRun();
    if (!run) {
      battleFresh = false;
      return emptyState('No battle to fight', 'Start a run and draft five legends first.', '#/', 'Choose a realm');
    }
    var allFilled = ROLE_ORDER.every(function (role) {
      return !!run.squad[role];
    });
    if (!allFilled) {
      battleFresh = false;
      return emptyState('Squad incomplete', 'The rift needs five legends before it will open.', '#/draft', 'Back to the draft');
    }

    if (run.online && run.battleState) {
      if (run.battleState.done && run.battleState.finalBattle) {
        hydrateOnlineBattle(run, run.battleState.finalBattle);
        run.battleState = null;
      } else {
        battleFresh = false;
        return renderOnlineBattle(run);
      }
    }
    battleFresh = !run.battle;
    var battle = run.battle || Game.computeBattle(run);

    return (
      '<div class="battle-shell">' +
      journey(4) +
      '<div class="breadcrumbs"><a href="#/draft">Draft</a><span>/</span><span>Battle</span></div><div class="battle-head"><div><span class="eyebrow">The rift opens</span><h1>' +
      esc(run.realm.name) +
      ' · ' +
      esc(run.tier.label) +
      ' squad</h1><p class="lede">' +
      esc(modeLabel(run.mode)) +
      ' mode · Seed ' +
      esc(run.seed) +
      '. Five role lanes. First to three wins. Win all five for a perfect 5-0.</p></div><div class="battle-scoreboard"><span>Lanes</span><b id="battle-score" aria-live="polite">0 — 0</b><em>first to 3</em></div></div>' +
      coach('How to read the battle', 'The lanes reveal one by one.', 'Each role duels its opposite. Win three lanes to take the battle.', '<button class="btn btn-ghost btn-sm" data-action="reveal-all">Skip reveal</button>') +
      '<div class="battle-arena">' +
      battle.lanes
        .map(function (lane, index) {
          return battleLane(lane, index);
        })
        .join('') +
      '</div><div class="battle-actions"><button class="btn btn-ghost" data-action="reveal-all">Reveal all</button>' +
      (battle.tournament && !battle.tournament.complete && battle.outcome === 'victory' ? '<button class="btn btn-primary" data-action="tournament-next">Next tournament round</button>' : '') +
      (battle.gauntlet && battle.gauntlet.active ? '<button class="btn btn-primary" data-action="gauntlet-next">Continue gauntlet · streak ' + battle.gauntlet.streak + '</button>' : '') +
      '<button class="btn btn-primary" data-action="to-results">Final report</button></div><div class="battle-banner ' +
      battle.outcome +
      '"><span class="eyebrow">' +
      (battle.perfect ? 'Perfect record' : 'Final result') +
      '</span><h2>' +
      (battle.outcome === 'victory' ? 'Victory' : 'Defeat') +
      ' <span>' +
      battle.wins +
      '–' +
      battle.losses +
      '</span></h2><p>' +
      (battle.perfect
        ? 'A flawless 5-0. Every lane won. The rift will remember this squad.'
        : battle.outcome === 'victory'
          ? 'The squad took the majority. The rift closes, but the record stands.'
          : 'The enemy squad held the lanes. Rebuild, re-spin, return.') +
      '</p><div class="banner-stats"><span>Grade <b>' +
      esc(battle.grade) +
      '</b></span><span>Squad OVR <b>' +
      battle.playerOvr +
      '</b></span><span>Enemy OVR <b>' +
      battle.enemyOvr +
      '</b></span><span>MVP <b>' +
      esc(battle.mvp.name) +
      '</b></span></div></div></div>'
    );
  }

  function battleLane(lane, index, forceRevealed) {
    return (
      '<article class="battle-lane ' +
      (lane.winner === 'player' ? 'is-win' : lane.winner === 'enemy' ? 'is-loss' : 'is-pending') +
      (lane.suddenDeath ? ' is-sudden-death' : '') +
      (forceRevealed ? ' is-revealed' : '') +
      '" data-lane="' +
      index +
      '" style="--i:' +
      index +
      '"><div class="lane-role">' +
      roleIcon(lane.role) +
      '<span>' +
      esc(lane.role) +
      '</span></div><div class="lane-duel"><div class="lane-fighter player">' +
      portraitFor(lane.player, 'lane') +
      '<div class="lane-fighter-copy"><span class="side-label">You</span><b>' +
      esc(lane.player.name) +
      '</b><span class="lane-ovr">OVR ' +
      lane.playerOvr +
      ' · ' +
      esc(lane.fit.label) +
      ' fit</span></div><span class="lane-score">' +
      (lane.winner ? lane.playerScore.toFixed(1) : '–') +
      '</span></div><div class="lane-vs">VS</div><div class="lane-fighter enemy">' +
      portraitFor(lane.enemy, 'lane') +
      '<div class="lane-fighter-copy"><span class="side-label">Enemy</span><b>' +
      esc(lane.enemy.name) +
      '</b><span class="lane-ovr">OVR ' +
      lane.enemy.ovr +
      ' · OFF ' +
      lane.enemy.off +
      ' · DEF ' +
      lane.enemy.def +
      '</span></div><span class="lane-score">' +
      (lane.winner ? lane.enemyScore.toFixed(1) : '–') +
      '</span></div></div>' +
      (lane.rivalry ? '<div class="lane-rivalry">' + esc(lane.rivalry.label) + ' — ' + esc(lane.rivalry.taunt) + '</div>' : '') +
      '<div class="lane-result">' +
      (lane.winner ? (lane.winner === 'player' ? 'WIN' : 'LOSS') : '—') +
      '</div></article>'
    );
  }

  function setupBattleReveal(fresh) {
    var run = Game.getRun();
    if (!run || !run.battle) return;
    var battle = run.battle;
    if (run.online && run.battleState) return;

    if (!fresh || reduced()) {
      revealAllLanes(true);
      return;
    }

    var revealed = 0;
    function step() {
      var lane = main.querySelector('[data-lane="' + revealed + '"]');
      if (lane) lane.classList.add('is-revealed');
      revealed += 1;
      updateBattleScore(revealed, battle);
      if (revealed < battle.lanes.length) {
        battleTimers.push(window.setTimeout(step, 640));
      } else {
        finishBattleReveal();
      }
    }
    battleTimers.push(window.setTimeout(step, 420));
  }

  function updateBattleScore(revealed, battle) {
    var scoreEl = document.getElementById('battle-score');
    if (!scoreEl) return;
    var wins = battle.lanes.slice(0, revealed).filter(function (lane) {
      return lane.winner === 'player';
    }).length;
    var losses = revealed - wins;
    scoreEl.textContent = wins + ' — ' + losses;
  }

  function finishBattleReveal() {
    var banner = main.querySelector('.battle-banner');
    var actions = main.querySelector('.battle-actions');
    if (banner) banner.classList.add('is-visible');
    if (actions) actions.classList.add('is-visible');
    var scoreEl = document.getElementById('battle-score');
    if (scoreEl) scoreEl.classList.add('is-final');
  }

  function revealAllLanes() {
    clearBattleTimers();
    var run = Game.getRun();
    if (!run || !run.battle) return;
    var lanes = main.querySelectorAll('.battle-lane');
    for (var i = 0; i < lanes.length; i++) lanes[i].classList.add('is-revealed');
    updateBattleScore(run.battle.lanes.length, run.battle);
    finishBattleReveal();
  }

  /* ---------- results ---------- */

  function buildShareText(run, battle) {
    return [
      'RIFTBOUND — ' + run.realm.name,
      modeLabel(run.mode) + ' mode · ' + run.tier.label + ' squad',
      battle.outcome.toUpperCase() + ' ' + battle.wins + '–' + battle.losses + ' · Grade ' + battle.grade + (battle.perfect ? ' · 5-0' : ''),
      'Squad OVR ' + battle.playerOvr + ' vs enemy ' + battle.enemyOvr,
      'MVP: ' + battle.mvp.name + ' (' + battle.mvp.role + ', OVR ' + battle.mvp.ovr + ')',
      (window.__riftMe && window.__riftMe.player && window.__riftMe.player.title && window.__riftMe.player.title !== 'Recruit' ? window.__riftMe.player.displayName + ' · ' + window.__riftMe.player.title : 'Seed: ' + run.seed),
      'Play: ' + window.location.origin + window.location.pathname + '#/'
    ].join('\n');
  }

  function renderResults() {
    var run = Game.getRun();
    if (!run || !run.battle) {
      return emptyState('No final report yet', 'Fight a battle first. The rift does not grade unfinished runs.', '#/', 'Choose a realm');
    }
    var battle = run.battle;
    var shareText = buildShareText(run, battle);
    var nextTitle = battle.perfect
      ? 'Perfect record. Raise the stakes.'
      : battle.outcome === 'victory'
        ? 'Victory. Chase the sweep.'
        : 'Defeat. Rebuild the five.';
    var nextCopy = battle.perfect
      ? 'Try Blind mode or a Warlord squad to prove the 5-0 was not luck. Same seed plus the same picks will replay this exact run.'
      : battle.outcome === 'victory'
        ? 'The squad took the majority. For a cleaner finish, favor perfect role fits and higher OVR, then aim for 5-0.'
        : 'Check the lane breakdown. If the enemy OVR was far above yours, drop to Skirmish or switch to Scout mode and prioritize perfect fits.';

    var badges = battle.badges.length
      ? battle.badges
          .map(function (badge) {
            return '<div class="badge"><b>' + esc(badge.label) + '</b><span>' + esc(badge.detail) + '</span></div>';
          })
          .join('')
      : '<p class="muted">No bonus badges this run. Win against a Warlord squad or in Blind mode to earn one.</p>';

    var squadHtml = ROLE_ORDER.map(function (role) {
      var lane = battle.lanes.filter(function (item) {
        return item.role === role;
      })[0];
      var char = lane.player;
      var rarity = rarityInfo(char.rarity);
      return (
        '<div class="result-squad-row ' +
        rarityClass(char.rarity) +
        '" style="--rarity:' +
        rarity.color +
        '"><div class="result-role">' +
        roleIcon(role) +
        '<span>' +
        esc(role) +
        '</span></div><div class="result-char">' +
        portraitFor(char, 'thumb') +
        '<div><b>' +
        esc(char.name) +
        '</b><span>OVR ' +
        char.ovr +
        ' · OFF ' +
        char.off +
        ' · DEF ' +
        char.def +
        '</span></div></div><div class="result-fit fit-' +
        lane.fit.key +
        '">' +
        esc(lane.fit.label) +
        '</div><div class="result-lane ' +
        (lane.winner === 'player' ? 'is-win' : 'is-loss') +
        '">' +
        (lane.winner === 'player' ? 'WIN' : 'LOSS') +
        '</div></div>'
      );
    }).join('');

    return (
      '<div class="results-shell">' +
      journey(5) +
      '<div class="breadcrumbs"><a href="#/">Home</a><span>/</span><span>Final report</span></div><section class="result-hero ' +
      battle.outcome +
      '"><span class="eyebrow">' +
      (battle.perfect ? 'Perfect record · 5-0' : battle.outcome === 'victory' ? 'Victory' : 'Defeat') +
      '</span><h1>' +
      (battle.outcome === 'victory' ? 'Victory' : 'Defeat') +
      ' <span>' +
      battle.wins +
      '–' +
      battle.losses +
      '</span></h1><div class="grade-seal"><span>Grade</span><b>' +
      esc(battle.grade) +
      '</b></div><p class="lede">' +
      esc(run.realm.name) +
      ' · ' +
      esc(modeLabel(run.mode)) +
      ' mode · ' +
      esc(run.tier.label) +
      ' squad. Seed ' +
      esc(run.seed) +
      '.</p><div class="result-badges">' +
      badges +
      '</div></section>' +
      coach('Next step', nextTitle, nextCopy, '<button class="btn btn-ghost btn-sm" data-action="replay">Run it back</button>') +
      '<div class="result-grid"><section class="panel"><span class="eyebrow">Numbers</span><h2>Final report</h2><dl class="result-stats"><div><dt>Squad OVR</dt><dd>' +
      battle.playerOvr +
      '</dd></div><div><dt>Enemy OVR</dt><dd>' +
      battle.enemyOvr +
      '</dd></div><div><dt>Formation bonus</dt><dd>+' +
      battle.formationBonus +
      '%</dd></div><div><dt>Lanes won</dt><dd>' +
      battle.wins +
      ' / 5</dd></div><div><dt>MVP</dt><dd>' +
      esc(battle.mvp.name) +
      '</dd></div><div><dt>MVP role</dt><dd>' +
      esc(battle.mvp.role) +
      '</dd></div></dl></section><section class="panel"><span class="eyebrow">Lineup</span><h2>Your five</h2><div class="result-squad">' +
      squadHtml +
      '</div></section></div><section class="panel share-panel"><span class="eyebrow">Share</span><h2>Send the record</h2><p>Copy the result and the seed. Same seed plus the same picks will replay the run.</p><div class="share-box"><code>' +
      esc(shareText) +
      '</code><button class="btn btn-ghost" data-action="copy-share">Copy result</button></div></section><div class="result-actions"><button class="btn btn-primary btn-lg" data-action="replay">Run it back</button><a class="btn btn-ghost btn-lg" href="#/codex">Open codex</a><a class="btn btn-ghost btn-lg" href="#/">Choose another realm</a></div></div>'
    );
  }

  /* ---------- codex ---------- */

  function renderCodex() {
    var realm = Game.getRealm(codexRealmId) || D.REALMS[0];
    var seen = Store.getSeen();
    var seenCount = realm.warriors.concat(realm.villains).filter(function (char) {
      return seen.has(char.id);
    }).length;
    var total = realm.warriors.length + realm.villains.length;

    return (
      '<div class="page-shell"><div class="breadcrumbs"><a href="#/">Home</a><span>/</span><span>Codex</span></div><div class="section-head"><div><span class="eyebrow">Codex</span><h1>Every legend. Every rating.</h1></div><p>All six realms with origins, signatures, OVR, OFF and DEF. Villains are included so you know exactly what is hunting you. The cast is public-domain myth, folklore, history and classic literature.</p></div>' +
      coach('How to use the codex', 'Plan before you draft.', 'Pick a realm, inspect the origins and signatures, and compare role stats. A perfect role fit is worth more than a shiny rarity.', '<a class="btn btn-ghost btn-sm" href="#/">Choose a realm</a>') +
      '<div class="codex-tabs" role="group" aria-label="Filter by realm">' +
      D.REALMS.map(function (item) {
        return (
          '<button class="codex-tab ' +
          (item.id === realm.id ? 'is-active' : '') +
          '" data-action="codex-realm" data-id="' +
          item.id +
          '" aria-pressed="' +
          (item.id === realm.id ? 'true' : 'false') +
          '" style="--realm:' +
          item.accent +
          '">' +
          realmGlyph(item) +
          '<span>' +
          esc(item.name) +
          '</span></button>'
        );
      }).join('') +
      '</div><section class="panel codex-panel" style="--realm:' +
      realm.accent +
      '"><div class="codex-head"><div><h2>' +
      esc(realm.name) +
      '</h2><p>' +
      esc(realm.tagline) +
      '</p></div><span class="seen-pill">' +
      seenCount +
      ' / ' +
      total +
      ' encountered</span></div><h3>Legends</h3><div class="mini-grid">' +
      realm.warriors.map(function (char) {
        return miniCard(char, { detailed: true });
      }).join('') +
      '</div><h3>Villains</h3><div class="mini-grid">' +
      realm.villains.map(function (char) {
        return miniCard(char, { detailed: true });
      }).join('') +
      '</div></section></div>'
    );
  }

  /* ---------- info pages ---------- */

  function renderHowToPlay() {
    return (
      '<div class="page-shell prose"><div class="breadcrumbs"><a href="#/">Home</a><span>/</span><span>How to play</span></div><span class="eyebrow">Field manual</span><h1>How to play</h1><p class="lede">RIFTBOUND is a five-on-five draft roguelite. Choose a realm, draft five public-domain legends, then fight a five-villain squad in five role lanes.</p>' + coach('Before your first run', 'The app will guide you.', 'Use the guided setup, then follow the Next step panel on draft and battle. Every card also shows origin, signature and role fit.', '<a class="btn btn-ghost btn-sm" href="#/">Choose a realm</a>') + '<div class="info-grid"><section><h2>The loop</h2><ol><li>Choose one of six rift realms.</li><li>Pick Scout or Blind mode and an enemy tier. Random lets luck decide. First run? Use Scout + Skirmish.</li><li>Each round, the rift offers three legends. Every card shows origin, signature, OVR, OFF and DEF.</li><li>Select a legend and assign them to one of five role slots. The guide recommends your best open fit.</li><li>Repeat for five rounds. One free re-spin is available per run.</li><li>Fight five lane duels. Win three lanes to win the battle. Win all five for 5-0.</li></ol></section><section><h2>Ratings</h2><div class="formula">OVR = 45% OFF + 35% DEF + 8% SPD + 12% UTL</div><p><b>OVR</b> is the headline overall rating. <b>OFF</b> is raw offense, <b>DEF</b> is raw defense. <b>SPD</b> and <b>UTL</b> are smaller but still count. Every spin shows all of these before you pick.</p><p>Role fit is separate: a legend placed in their native role gets 100% of their duel score. A flex role gets 88%. An off-role gets 70%.</p></section><section><h2>Roles</h2><ul><li><b>Vanguard</b> — high defense, low offense. Holds a lane.</li><li><b>Duelist</b> — high offense, average defense. Wins single duels.</li><li><b>Blaster</b> — big offense, fragile. Ranged pressure.</li><li><b>Support</b> — team buffs and utility. Makes the whole squad better.</li><li><b>Disruptor</b> — speed and control. Breaks enemy formations.</li></ul></section><section><h2>Enemy tiers</h2><p><b>Skirmish</b> squads scale at ×0.98. <b>Elite</b> squads are ×1.06. <b>Warlord</b> squads are ×1.14. Each realm also applies a small threat adjustment, shown on the setup screen. The tier is rolled by luck unless you pick one. A perfect run against a Warlord squad is the rarest result in the game.</p></section><section><h2>Modes</h2><p><b>Scout</b> shows enemy OVR, OFF and DEF while you draft. <b>Blind</b> hides enemy ratings, leaving only names, roles and the tier. Your own card ratings are always visible in both modes.</p></section><section><h2>Perfect record</h2><p>Win all five lanes and the run is a <b>5-0</b>. It is deliberately rare. Formation fit, passives and a small seeded variance all decide the duel scores.</p><p>Same seed plus the same picks produces the same run. Share the seed to challenge someone else.</p></section></div><div class="info-actions"><a class="btn btn-primary" href="#/">Choose a realm</a><a class="btn btn-ghost" href="#/codex">Browse the codex</a></div></div>'
    );
  }

  function renderAbout() {
    return (
      '<div class="page-shell prose"><div class="breadcrumbs"><a href="#/">Home</a><span>/</span><span>About</span></div><span class="eyebrow">About</span><h1>RIFTBOUND</h1><p class="lede">A five-on-five draft roguelite built around one question: can you turn five lucky picks into a perfect record?</p><p>Every run starts with a realm, a randomly generated enemy squad and five drafts. The goal is simple: win three lanes to survive, win all five to earn the 5-0.</p><h2>Public-domain by design</h2><p>The six realms are original settings built from public-domain myth, folklore, history and classic literature. Sherlock Holmes, Dracula, Musashi, Sun Wukong, Captain Nemo and Baba Yaga are fair game; licensed versions, film costumes and actor likenesses are not. Every card cites a source era or tradition in the codex.</p><h2>No account, no tracking</h2><p>The game runs entirely in the browser. Progress is stored in your local storage only. There are no network requests, ads or analytics.</p><div class="info-actions"><a class="btn btn-primary" href="#/">Play</a><a class="btn btn-ghost" href="#/how-to-play">How to play</a></div></div>'
    );
  }

  function renderPrivacy() {
    return (
      '<div class="page-shell prose"><div class="breadcrumbs"><a href="#/">Home</a><span>/</span><span>Privacy</span></div><span class="eyebrow">Privacy</span><h1>Privacy policy</h1><p class="lede">RIFTBOUND does not collect personal data.</p><h2>Local storage only</h2><p>The game stores your best run, recent history, encountered characters and settings in your browser\'s local storage. This data never leaves your device.</p><h2>No network calls</h2><p>There are no API calls, analytics, trackers or third-party scripts. The game is fully self-contained.</p><h2>Clearing your data</h2><p>Clear your browser site data for this page to reset all progress.</p><div class="info-actions"><a class="btn btn-primary" href="#/">Back to the game</a></div></div>'
    );
  }

  function renderTerms() {
    return (
      '<div class="page-shell prose"><div class="breadcrumbs"><a href="#/">Home</a><span>/</span><span>Terms</span></div><span class="eyebrow">Terms</span><h1>Terms of use</h1><p class="lede">RIFTBOUND is an original fantasy game provided for entertainment.</p><h2>Public-domain sources</h2><p>Realm settings, interpretations, titles and ratings are original. Characters are drawn from public-domain myth, folklore, history and classic literature, or are original creations. No licensed versions, costumes or likenesses are used.</p><h2>No affiliation</h2><p>RIFTBOUND is not affiliated with any publisher, studio, estate or rights holder. References to public-domain works are made for transformative entertainment.</p><h2>Fair play</h2><p>Do not attempt to disrupt the game for other players. The game is client-side and seeded, so local results are not authoritative for competitive claims.</p><div class="info-actions"><a class="btn btn-primary" href="#/">Back to the game</a></div></div>'
    );
  }

  /* ---------- actions ---------- */

  function copyText(text, message) {
    function fallback() {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.left = '-1000px';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
      } catch (err) {
        /* ignore */
      }
      document.body.removeChild(area);
      toast(message);
    }

    if (window.navigator.clipboard && window.navigator.clipboard.writeText) {
      window.navigator.clipboard.writeText(text).then(function () {
        toast(message);
      }).catch(fallback);
    } else {
      fallback();
    }
  }

  function handleClick(event) {
    var el = event.target.closest('[data-action]');
    if (!el) return;
    var action = el.getAttribute('data-action');
    if (onlineRunId && window.RiftAPI && (action === 'select-offer' || action === 'assign-slot' || action === 'assign-best' || action === 'clear-select' || action === 'reroll' || action === 'begin-battle' || action === 'abandon-run' || action === 'online-lane' || action === 'online-rally' || action === 'online-signature' || action === 'online-pivot' || action === 'online-reveal-all')) {
      handleOnlineAction(action, el);
      return;
    }

    if (window.RiftAPI && (action === 'daily-start' || action === 'ghost-challenge' || action === 'buy-cosmetic' || action === 'equip-cosmetic' || action === 'tournament-next' || action === 'gauntlet-next' || action === 'season-claim')) {
      handleLobbyAction(action, el);
      return;
    }

    if (action === 'open-dossier') {
      event.preventDefault();
      openDossier(el.getAttribute('data-char-id'), el);
      return;
    }

    if (action === 'scroll-realms') {
      event.preventDefault();
      var realms = document.getElementById('realms');
      if (realms) realms.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
      return;
    }

    if (action === 'quick-start') {
      Game.newRun({
        realmId: D.REALMS[0].id,
        mode: 'scout',
        tier: 'skirmish',
        seed: Game.makeSeed()
      });
      toast('Guided run ready: Scout mode, Skirmish squad.');
      navigate('#/draft');
      return;
    }

    if (action === 'preset-first-run') {
      var scoutRadio = document.querySelector('input[name="mode"][value="scout"]');
      var skirmishRadio = document.querySelector('input[name="tier"][value="skirmish"]');
      if (scoutRadio) scoutRadio.checked = true;
      if (skirmishRadio) skirmishRadio.checked = true;
      toast('First-run setup selected: Scout + Skirmish.');
      return;
    }

    if (action === 'randomize-seed') {
      var seedInput = document.getElementById('seed');
      if (seedInput) {
        seedInput.value = Game.makeSeed();
        seedInput.focus();
      }
      return;
    }

    if (action === 'assign-best') {
      var bestRun = Game.getRun();
      var bestChar = bestRun && bestRun.selected != null ? bestRun.offers[bestRun.selected] : null;
      if (!bestRun || !bestChar) {
        toast('Select a legend first.');
        return;
      }
      var bestSlot = bestOpenSlot(bestChar, bestRun);
      if (!bestSlot) {
        toast('All five slots are already filled.');
        return;
      }
      var bestResult = Game.assign(bestSlot.role);
      if (!bestResult.ok) {
        toast(bestResult.message);
        return;
      }
      toast(bestResult.message);
      render({ keepScroll: true, noFocus: true });
      return;
    }

    if (action === 'select-offer') {
      var index = Number(el.getAttribute('data-index'));
      var selected = Game.selectOffer(index);
      if (!selected.ok) {
        toast(selected.message);
        return;
      }
      render({ keepScroll: true, noFocus: true });
      var rail = document.querySelector('.slot-rail');
      if (rail) {
        rail.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' });
      }
      return;
    }

    if (action === 'assign-slot') {
      var role = el.getAttribute('data-role');
      var result = Game.assign(role);
      if (!result.ok) {
        toast(result.message);
        return;
      }
      toast(result.message);
      render({ keepScroll: true, noFocus: true });
      return;
    }

    if (action === 'clear-select') {
      Game.clearSelection();
      render({ keepScroll: true, noFocus: true });
      return;
    }

    if (action === 'reroll') {
      var reroll = Game.reroll();
      if (!reroll.ok) {
        toast(reroll.message);
        return;
      }
      toast(reroll.message);
      render({ keepScroll: true, noFocus: true });
      return;
    }

    if (action === 'begin-battle') {
      var run = Game.getRun();
      if (!run) return;
      var full = ROLE_ORDER.every(function (r) {
        return !!run.squad[r];
      });
      if (!full) {
        toast('Fill all five role slots first.');
        return;
      }
      navigate('#/battle');
      return;
    }

    if (action === 'abandon-run') {
      if (window.confirm('Abandon this run and return home?')) {
        Game.abandon();
        navigate('#/');
      }
      return;
    }

    if (action === 'copy-seed') {
      var seedRun = Game.getRun();
      if (seedRun) copyText(seedRun.seed, 'Seed copied to clipboard.');
      return;
    }

    if (action === 'reveal-all') {
      revealAllLanes();
      return;
    }

    if (action === 'to-results') {
      navigate('#/results');
      return;
    }

    if (action === 'codex-realm') {
      codexRealmId = el.getAttribute('data-id');
      render({ keepScroll: true, noFocus: true });
      return;
    }

    if (action === 'copy-share') {
      var shareRun = Game.getRun();
      if (shareRun && shareRun.battle) {
        copyText(buildShareText(shareRun, shareRun.battle), 'Result copied to clipboard.');
      }
      return;
    }

    if (action === 'replay') {
      var previous = Game.getRun();
      if (!previous) return;
      Game.newRun({
        realmId: previous.realmId,
        mode: previous.mode,
        tier: previous.tierId,
        seed: Game.makeSeed()
      });
      navigate('#/draft');
      return;
    }
  }

  function handleSubmit(event) {
    var form = event.target.closest('[data-form="setup"]');
    if (!form) return;
    event.preventDefault();

    var data = new FormData(form);
    var realmId = form.getAttribute('data-realm');
    var mode = data.get('mode') || 'scout';
    var tier = data.get('tier') || 'random';
    var seed = String(data.get('seed') || '').trim();
    var online = data.get('online') === 'on';
    var tournament = data.get('tournament') === 'on';
    var gauntlet = data.get('gauntlet') === 'on';

    function startOffline() {
      Game.newRun({
        realmId: realmId,
        mode: mode,
        tier: tier,
        seed: seed || undefined
      });
      navigate('#/draft');
    }

    if ((online || tournament || gauntlet) && window.RiftAPI) {
      toast('Contacting the rift…');
      var actionName = gauntlet ? 'gauntlet-create' : tournament ? 'tournament-create' : 'create';
      window.RiftAPI.call(actionName, gauntlet || tournament ? { realmId: realmId, mode: mode } : {
        realmId: realmId,
        mode: mode,
        tierId: tier === 'random' ? undefined : tier,
        seed: seed || undefined
      }).then(function (res) {
        onlineRunId = res.run.runId;
        hydrateOnlineRun(res.run);
        navigate('#/draft');
      }).catch(function (err) {
        onlineRunId = null;
        toast('Online unavailable (' + err.message + ') — starting offline run.');
        try { startOffline(); } catch (e2) { toast('Could not start run: ' + e2.message); }
      });
      return;
    }

    try {
      startOffline();
    } catch (err) {
      toast('Could not start run: ' + err.message);
    }
  }

  main.addEventListener('click', handleClick);
  main.addEventListener('submit', handleSubmit);

  if (dossierDialog) {
    dossierDialog.addEventListener('click', function (event) {
      if (event.target === dossierDialog || event.target.closest('[data-close-dossier]')) {
        closeDossier();
      }
    });
  }
  window.addEventListener('hashchange', function () {
    render();
  });

  var skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    skipLink.addEventListener('click', function (event) {
      event.preventDefault();
      main.focus({ preventScroll: true });
      main.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    });
  }

  render();
  loadRankWidget();
})();
