(function () {
  'use strict';

  var D = window.GAME_DATA;
  var ROLE_ORDER = D.ROLE_IDS;
  var currentRun = null;

  function makeSeed() {
    return window.RNG.randomSeed(6);
  }

  function getRealm(id) {
    for (var i = 0; i < D.REALMS.length; i++) {
      if (D.REALMS[i].id === id) return D.REALMS[i];
    }
    return null;
  }

  function getRun() {
    return currentRun;
  }

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  function scaleChar(char, mult) {
    function s(n) {
      return Math.max(1, Math.min(99, Math.round(n * mult)));
    }
    var scaled = {
      off: s(char.off),
      def: s(char.def),
      spd: s(char.spd),
      utl: s(char.utl)
    };
    return {
      id: char.id,
      realmId: char.realmId,
      realmName: char.realmName,
      name: char.name,
      title: char.title,
      role: char.role,
      rarity: char.rarity,
      off: scaled.off,
      def: scaled.def,
      spd: scaled.spd,
      utl: scaled.utl,
      passive: char.passive,
      bonus: char.bonus || {},
      ovr: D.calcOvr(scaled),
      baseOvr: char.ovr,
      monogram: char.monogram,
      origin: char.origin || '',
      hook: char.hook || char.title,
      signature: char.signature || '',
      archetype: char.archetype || char.role,
      featured: !!char.featured,
      bio: char.bio || '',
      image: char.image || '',
      imageAlt: char.imageAlt || '',
      imageCredit: char.imageCredit || '',
      imageSource: char.imageSource || '',
      imageLicense: char.imageLicense || '',
      focal: char.focal || '50% 28%',
      isVillain: true
    };
  }

  function rollEnemy(realm, tier, rng) {
    var mult = tier.mult * (realm.enemyScale || 1);
    return ROLE_ORDER.map(function (role) {
      var pool = realm.villains.filter(function (v) {
        return v.role === role;
      });
      if (!pool.length) pool = realm.villains;
      return scaleChar(rng.pick(pool), mult);
    });
  }

  function weightedWarrior(run, exclude) {
    var pool = run.realm.warriors.filter(function (c) {
      return !exclude.has(c.id) && (!run.blockedArchetype || c.archetype !== run.blockedArchetype);
    });
    if (!pool.length) return null;

    var byRarity = {};
    pool.forEach(function (c) {
      if (!byRarity[c.rarity]) byRarity[c.rarity] = [];
      byRarity[c.rarity].push(c);
    });

    var entries = D.RARITIES.filter(function (r) {
      return byRarity[r.id] && byRarity[r.id].length;
    }).map(function (r) {
      return { value: r.id, weight: r.weight };
    });

    var rarityId = run.rng.weighted(entries);
    var group = byRarity[rarityId] || pool;
    return run.rng.pick(group);
  }

  function pickMatching(run, exclude, predicate) {
    var pool = run.realm.warriors.filter(function (c) {
      return !exclude.has(c.id) && (!run.blockedArchetype || c.archetype !== run.blockedArchetype) && predicate(c);
    });
    return run.rng.pick(pool);
  }

  function pickBlockedArchetype(run) {
    var lockedArch = {};
    ROLE_ORDER.forEach(function (role) {
      if (run.squad[role]) lockedArch[run.squad[role].char.archetype || run.squad[role].char.role] = true;
    });
    var seen = {};
    var candidates = [];
    run.realm.warriors.forEach(function (c) {
      if (run.usedIds.has(c.id)) return;
      var arch = c.archetype || c.role;
      if (lockedArch[arch] || seen[arch]) return;
      seen[arch] = true;
      candidates.push(arch);
    });
    return candidates.length ? run.rng.pick(candidates) : null;
  }

  function makeOffers(run, extraExclude) {
    if (!run || run.phase !== 'draft') return [];

    var openRoles = ROLE_ORDER.filter(function (role) {
      return !run.squad[role];
    });
    if (!openRoles.length) return [];

    var baseExclude = new Set(run.usedIds);
    (extraExclude || []).forEach(function (id) {
      baseExclude.add(id);
    });

    var offers = [];
    var guard = 0;
    while (offers.length < 3 && guard < 80) {
      guard += 1;
      var exclude = new Set(baseExclude);
      offers.forEach(function (o) {
        exclude.add(o.id);
      });
      var picked = weightedWarrior(run, exclude);
      if (!picked) break;
      offers.push(picked);
    }

    if (!offers.length) return [];

    if (offers.length < 3 && extraExclude && extraExclude.length) {
      return makeOffers(run);
    }

    if (offers.length >= 2) {
      var rolesSeen = {};
      offers.forEach(function (o) {
        rolesSeen[o.role] = true;
      });
      if (Object.keys(rolesSeen).length === 1) {
        var excludeAlt = new Set(baseExclude);
        offers.slice(0, offers.length - 1).forEach(function (o) {
          excludeAlt.add(o.id);
        });
        var alt = pickMatching(run, excludeAlt, function (c) {
          return c.role !== offers[0].role;
        });
        if (alt) offers[offers.length - 1] = alt;
      }
    }

    var hasOpenPrimary = offers.some(function (o) {
      return openRoles.indexOf(o.role) !== -1;
    });
    if (!hasOpenPrimary) {
      var excludeSwap = new Set(baseExclude);
      offers.forEach(function (o) {
        excludeSwap.add(o.id);
      });
      var swap = pickMatching(run, excludeSwap, function (c) {
        return openRoles.indexOf(c.role) !== -1;
      });
      if (swap) offers[offers.length - 1] = swap;
    }

    return offers;
  }

  function markOffersSeen(run) {
    if (!run || !run.offers || !run.offers.length) return;
    run.offers.forEach(function (o) {
      run.seen.add(o.id);
    });
    if (window.RiftStore) {
      window.RiftStore.markSeen(
        run.offers.map(function (o) {
          return o.id;
        })
      );
    }
  }

  function newRun(opts) {
    opts = opts || {};
    var realm = getRealm(opts.realmId);
    if (!realm) throw new Error('Unknown realm: ' + opts.realmId);

    var seed = String(opts.seed || '').trim();
    if (!seed) seed = makeSeed();
    var rng = window.RNG.createRng(seed);

    var tierId = opts.tier && opts.tier !== 'random' ? opts.tier : null;
    if (!tierId || !D.TIER_BY_ID[tierId]) {
      tierId = rng.weighted(
        D.TIERS.map(function (t) {
          return { value: t.id, weight: t.weight };
        })
      );
    }
    var tier = D.TIER_BY_ID[tierId] || D.TIERS[1];

    var squad = {};
    ROLE_ORDER.forEach(function (role) {
      squad[role] = null;
    });

    var run = {
      realmId: realm.id,
      realm: realm,
      mode: opts.mode === 'blind' ? 'blind' : 'scout',
      tierId: tier.id,
      tier: tier,
      seed: seed,
      rng: rng,
      round: 1,
      rerollsLeft: 1,
      offers: [],
      squad: squad,
      enemy: rollEnemy(realm, tier, rng),
      usedIds: new Set(),
      selected: null,
      phase: 'draft',
      battle: null,
      seen: new Set()
    };

    currentRun = run;
    run.blockedArchetype = pickBlockedArchetype(run);
    run.offers = makeOffers(run);
    markOffersSeen(run);
    return run;
  }

  function selectOffer(index) {
    if (!currentRun || currentRun.phase !== 'draft') {
      return { ok: false, message: 'No active draft.' };
    }
    var offer = currentRun.offers[index];
    if (!offer) return { ok: false, message: 'That offer is gone.' };
    currentRun.selected = index;
    return { ok: true, offer: offer };
  }

  function clearSelection() {
    if (currentRun) currentRun.selected = null;
  }

  function fitFor(char, role) {
    if (char.role === role) return { value: 1, label: 'Perfect', key: 'perfect', percent: 100 };
    var flex = D.FLEX[char.role] || [];
    if (flex.indexOf(role) !== -1) return { value: 0.88, label: 'Flex', key: 'flex', percent: 88 };
    return { value: 0.7, label: 'Off-role', key: 'off', percent: 70 };
  }

  function assign(role) {
    if (!currentRun || currentRun.phase !== 'draft') {
      return { ok: false, message: 'No active draft.' };
    }
    if (currentRun.selected == null) {
      return { ok: false, message: 'Select a legend first.' };
    }
    if (ROLE_ORDER.indexOf(role) === -1) {
      return { ok: false, message: 'Unknown role.' };
    }
    if (currentRun.squad[role]) {
      return { ok: false, message: 'That slot is already filled.' };
    }
    var char = currentRun.offers[currentRun.selected];
    if (!char) return { ok: false, message: 'That offer is gone.' };

    var fit = fitFor(char, role);
    currentRun.squad[role] = { char: char, fit: fit, role: role };
    currentRun.usedIds.add(char.id);
    currentRun.selected = null;
    var counterNote = '';
    var lockedCount = ROLE_ORDER.filter(function (r) { return !!currentRun.squad[r]; }).length;
    if (currentRun.mode === 'blind' && !currentRun.counterDrafted && lockedCount === 3) {
      var counterMult = currentRun.tier.mult * (currentRun.realm.enemyScale || 1) * 1.02;
      var enemyIds = {};
      currentRun.enemy.forEach(function (e) { enemyIds[e.id] = true; });
      ROLE_ORDER.forEach(function (r) {
        if (!currentRun.squad[r]) return;
        var best = null;
        currentRun.realm.villains.forEach(function (v) {
          if (v.role !== r || enemyIds[v.id]) return;
          var scaled = scaleChar(v, counterMult);
          if (!best || scaled.ovr > best.ovr) best = scaled;
        });
        if (best) {
          for (var i = 0; i < currentRun.enemy.length; i++) {
            if (currentRun.enemy[i].role === r) { currentRun.enemy[i] = best; break; }
          }
        }
      });
      currentRun.counterDrafted = true;
      counterNote = ' The enemy counter-drafts your locked lanes!';
    }

    var full = ROLE_ORDER.every(function (r) {
      return !!currentRun.squad[r];
    });

    if (full) {
      currentRun.phase = 'ready';
      currentRun.offers = [];
      return {
        ok: true,
        full: true,
        char: char,
        role: role,
        fit: fit,
        message: char.name + ' joins as ' + role + ' (' + fit.label + ' fit).' + counterNote
      };
    }

    currentRun.round += 1;
    currentRun.blockedArchetype = pickBlockedArchetype(currentRun);
    currentRun.offers = makeOffers(currentRun);
    markOffersSeen(currentRun);

    return {
      ok: true,
      full: false,
      char: char,
      role: role,
      fit: fit,
      message: char.name + ' joins as ' + role + ' (' + fit.label + ' fit).' + counterNote
    };
  }

  function reroll() {
    if (!currentRun || currentRun.phase !== 'draft') {
      return { ok: false, message: 'No active draft.' };
    }
    if (currentRun.rerollsLeft <= 0) {
      return { ok: false, message: 'No re-spins left this run.' };
    }
    currentRun.rerollsLeft -= 1;
    currentRun.selected = null;
    var previous = currentRun.offers.map(function (o) {
      return o.id;
    });
    currentRun.offers = makeOffers(currentRun, previous);
    markOffersSeen(currentRun);
    return { ok: true, message: 'The rift shows three new legends.' };
  }

  function aggregateTeamBonus(run) {
    var bonus = { off: 0, def: 0, spd: 0, utl: 0 };
    ROLE_ORDER.forEach(function (role) {
      var slot = run.squad[role];
      if (!slot) return;
      var b = slot.char.bonus || {};
      bonus.off += Number(b.teamOff) || 0;
      bonus.def += Number(b.teamDef) || 0;
      bonus.spd += Number(b.teamSpd) || 0;
      bonus.utl += Number(b.teamUtil) || 0;
    });
    return bonus;
  }

  function gradeFor(wins) {
    return ['F', 'D', 'C', 'B', 'A', 'S+'][wins] || 'F';
  }

  function computeBattle(run) {
    run = run || currentRun;
    if (!run) return null;
    if (run.battle) return run.battle;

    var teamBonus = aggregateTeamBonus(run);
    var exactCount = 0;
    ROLE_ORDER.forEach(function (role) {
      if (run.squad[role] && run.squad[role].fit.key === 'perfect') exactCount += 1;
    });
    var formationBonus = 0.02 + exactCount * 0.01;

    var enemyByRole = {};
    run.enemy.forEach(function (enemy) {
      enemyByRole[enemy.role] = enemy;
    });
    var squadIds = ROLE_ORDER.map(function (role) { return run.squad[role].char.id; });

    var lanes = ROLE_ORDER.map(function (role) {
      var slot = run.squad[role];
      var player = slot.char;
      var enemy = enemyByRole[role];
      var b = player.bonus || {};

      var pStats = {
        off: player.off + (Number(b.off) || 0) + teamBonus.off,
        def: player.def + (Number(b.def) || 0) + teamBonus.def,
        spd: player.spd + (Number(b.spd) || 0) + teamBonus.spd,
        utl: player.utl + (Number(b.utl) || 0) + teamBonus.utl
      };

      var playerBase = D.calcOvr(pStats);
      var laneRivalry = window.SimCore ? window.SimCore.rivalryForLane(player.id, enemy.id, D.RIVALRIES) : null;
      var squadRivalry = window.SimCore ? window.SimCore.rivalryForSquad(player.id, squadIds, D.RIVALRIES) : null;
      var rivalryMult = (laneRivalry ? 1.04 : 1) * (squadRivalry ? 1.03 : 1);
      var lane;
      if (window.SimCore) {
        lane = window.SimCore.resolveLane({
          playerBase: playerBase,
          enemyOvr: enemy.ovr,
          fitValue: slot.fit.value,
          formationBonus: formationBonus,
          variance: window.SimCore.V1_VARIANCE,
          playerMultiplier: rivalryMult,
          rng: run.rng
        });
      } else {
        var playerVariance = 1 + (run.rng.number() * 2 - 1) * 0.07;
        var enemyVariance = 1 + (run.rng.number() * 2 - 1) * 0.07;
        var rawPlayer = playerBase * slot.fit.value * (1 + formationBonus) * playerVariance * rivalryMult;
        var rawEnemy = enemy.ovr * enemyVariance;
        lane = {
          playerScore: round1(rawPlayer),
          enemyScore: round1(rawEnemy),
          winner: rawPlayer >= rawEnemy ? 'player' : 'enemy',
          margin: round1(Math.abs(rawPlayer - rawEnemy))
        };
      }
      var playerScore = lane.playerScore;
      var enemyScore = lane.enemyScore;
      var winner = lane.winner;

      return {
        role: role,
        player: player,
        enemy: enemy,
        fit: slot.fit,
        playerOvr: player.ovr,
        enemyOvr: enemy.ovr,
        playerScore: playerScore,
        enemyScore: enemyScore,
        winner: winner,
        margin: lane.margin,
        rivalry: laneRivalry || squadRivalry || null
      };
    });

    var wins = lanes.filter(function (lane) {
      return lane.winner === 'player';
    }).length;
    var losses = lanes.length - wins;
    var outcome = wins >= 3 ? 'victory' : 'defeat';
    var perfect = wins === lanes.length;
    var grade = gradeFor(wins);

    var playerOvr = Math.round(
      ROLE_ORDER.reduce(function (sum, role) {
        return sum + run.squad[role].char.ovr;
      }, 0) / lanes.length
    );
    var enemyOvr = Math.round(
      run.enemy.reduce(function (sum, enemy) {
        return sum + enemy.ovr;
      }, 0) / run.enemy.length
    );

    var winningLanes = lanes.filter(function (lane) {
      return lane.winner === 'player';
    });
    var mvpPool = winningLanes.length ? winningLanes : lanes;
    var mvpLane = mvpPool.slice().sort(function (a, b) {
      return b.margin - a.margin;
    })[0];

    var badges = [];
    if (perfect) {
      badges.push({ id: 'perfect', label: '5-0', detail: 'Perfect sweep. Every lane won.' });
    }
    if (outcome === 'victory' && run.tierId === 'warlord') {
      badges.push({ id: 'warlord', label: 'Warlord Breaker', detail: 'Beat a Warlord squad.' });
    }
    if (outcome === 'victory' && run.mode === 'blind') {
      badges.push({ id: 'blind', label: 'Blind Oracle', detail: 'Won with enemy intel hidden.' });
    }
    if (outcome === 'victory' && playerOvr < enemyOvr) {
      badges.push({ id: 'underdog', label: 'Underdog', detail: 'Won with the weaker squad on paper.' });
    }

    var battle = {
      rulesVersion: 1,
      lanes: lanes,
      wins: wins,
      losses: losses,
      outcome: outcome,
      perfect: perfect,
      grade: grade,
      playerOvr: playerOvr,
      enemyOvr: enemyOvr,
      formationBonus: Math.round(formationBonus * 100),
      exactCount: exactCount,
      teamBonus: teamBonus,
      mvp: {
        role: mvpLane.role,
        name: mvpLane.player.name,
        ovr: mvpLane.playerOvr,
        score: mvpLane.playerScore
      },
      badges: badges,
      seed: run.seed,
      mode: run.mode,
      tierId: run.tierId,
      tierName: run.tier.label,
      tierMult: run.tier.mult
    };

    run.battle = battle;
    run.phase = 'battle';

    if (window.RiftStore) {
      window.RiftStore.recordRun({
        realmId: run.realmId,
        realmName: run.realm.name,
        mode: run.mode,
        tierId: run.tierId,
        tierName: run.tier.label,
        seed: run.seed,
        wins: battle.wins,
        losses: battle.losses,
        outcome: battle.outcome,
        grade: battle.grade,
        perfect: battle.perfect,
        playerOvr: battle.playerOvr,
        enemyOvr: battle.enemyOvr
      });
    }

    return battle;
  }

  function abandon() {
    currentRun = null;
    return { ok: true };
  }

  function setRunForTest(run) {
    currentRun = run;
  }

  window.Game = {
    makeSeed: makeSeed,
    getRealm: getRealm,
    getRun: getRun,
    newRun: newRun,
    selectOffer: selectOffer,
    clearSelection: clearSelection,
    fitFor: fitFor,
    assign: assign,
    reroll: reroll,
    computeBattle: computeBattle,
    scaleChar: scaleChar,
    makeOffers: makeOffers,
    abandon: abandon,
    _setRunForTest: setRunForTest
  };
})();
