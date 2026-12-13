const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const APPJS = path.join(ROOT, 'app', 'js');
global.window = global;
function load(f) { eval(fs.readFileSync(path.join(APPJS, f), 'utf8')); }
load('rng.js');
load('sim-core.js');
load('data.js');
load('game.js');
const D = window.GAME_DATA;
const Game = window.Game;
const SimCore = window.SimCore;

const args = process.argv.slice(2);
function arg(name, fallback) { const hit = args.find((a) => a.startsWith(name + '=')); return hit ? hit.slice(name.length + 1) : fallback; }
const N = Math.max(50, parseInt(arg('--runs', '300'), 10) || 300);
const multOverride = arg('--mults', '');
if (multOverride) {
  const parts = multOverride.split(',').map((x) => parseFloat(x));
  D.TIERS.forEach((t, i) => { if (isFinite(parts[i])) t.mult = parts[i]; });
}
const TARGETS = {
  skirmish: { win: [70, 90], perfect: [5, 15] },
  elite: { win: [52, 72], perfect: [1, 6] },
  warlord: { win: [30, 52], perfect: [0, 2] }
};

function draftRun(realmId, seed, tierId) {
  const run = Game.newRun({ realmId, seed, tier: tierId, mode: 'scout' });
  let guard = 0;
  while (run.phase === 'draft' && guard++ < 20) {
    const open = D.ROLE_IDS.filter((r) => !run.squad[r]);
    let best = null;
    run.offers.forEach((o, i) => open.forEach((role) => {
      const fit = Game.fitFor(o, role);
      const s = o.ovr * fit.value;
      if (!best || s > best.s) best = { i, role, s };
    }));
    if (!best) break;
    Game.selectOffer(best.i);
    Game.assign(best.role);
  }
  return run;
}

function teamBonusOf(run) {
  const bonus = { off: 0, def: 0, spd: 0, utl: 0 };
  D.ROLE_IDS.forEach((role) => {
    const slot = run.squad[role];
    if (!slot) return;
    const b = slot.char.bonus || {};
    bonus.off += Number(b.teamOff) || 0;
    bonus.def += Number(b.teamDef) || 0;
    bonus.spd += Number(b.teamSpd) || 0;
    bonus.utl += Number(b.teamUtil) || 0;
  });
  return bonus;
}

function resolveRanked(run) {
  const teamBonus = teamBonusOf(run);
  const exactCount = D.ROLE_IDS.filter((r) => run.squad[r].fit.key === 'perfect').length;
  const formationBonus = SimCore.formationBonus(exactCount);
  const enemyByRole = {};
  run.enemy.forEach((e) => { enemyByRole[e.role] = e; });
  const squadIds = D.ROLE_IDS.map((r) => run.squad[r].char.id);
  const targets = D.ROLE_IDS.map((r) => run.squad[r].char.id);
  const byId = {};
  run.realm.warriors.concat(run.realm.villains).forEach((c) => { byId[c.id] = c; });
  let momentum = 0;
  let signatureUsed = false;
  let pivoted = false;
  let wins = 0;
  for (let idx = 0; idx < D.ROLE_IDS.length; idx++) {
    const role = D.ROLE_IDS[idx];
    const enemy = enemyByRole[role];
    function projected(charId) {
      const ch = byId[charId];
      const fit = Game.fitFor(ch, role);
      const b = ch.bonus || {};
      const pStats = { off: ch.off + (Number(b.off) || 0) + teamBonus.off, def: ch.def + (Number(b.def) || 0) + teamBonus.def, spd: ch.spd + (Number(b.spd) || 0) + teamBonus.spd, utl: ch.utl + (Number(b.utl) || 0) + teamBonus.utl };
      return SimCore.calcOvr(pStats, D.OVR_WEIGHTS) * fit.value * (1 + formationBonus);
    }
    // Decision policy: pivot once if next two lanes both project losses and we have momentum.
    if (!pivoted && momentum > 0 && idx + 1 < D.ROLE_IDS.length) {
      const nextCh = byId[targets[idx + 1]];
      const nextRole = D.ROLE_IDS[idx + 1];
      const curProjInNext = (() => { const f = Game.fitFor(byId[targets[idx]], nextRole); const ch = byId[targets[idx]]; const b = ch.bonus || {}; const ps = { off: ch.off + (Number(b.off) || 0) + teamBonus.off, def: ch.def + (Number(b.def) || 0) + teamBonus.def, spd: ch.spd + (Number(b.spd) || 0) + teamBonus.spd, utl: ch.utl + (Number(b.utl) || 0) + teamBonus.utl }; return SimCore.calcOvr(ps, D.OVR_WEIGHTS) * f.value * (1 + formationBonus); })();
      if (projected(targets[idx]) < enemy.ovr && curProjInNext > projected(targets[idx])) {
        const t = targets[idx]; targets[idx] = targets[idx + 1]; targets[idx + 1] = t;
        momentum -= 1; pivoted = true;
      }
      void nextCh; void nextRole;
    }
    let pendingRally = 0;
    let pendingSig = 0;
    const proj = projected(targets[idx]);
    if (proj < enemy.ovr && !signatureUsed) { pendingSig = 0.09; signatureUsed = true; }
    else if (proj < enemy.ovr && momentum > 0) { pendingRally = 0.05; momentum -= 1; }
    const player = byId[targets[idx]];
    const fit = Game.fitFor(player, role);
    const b = player.bonus || {};
    const pStats = { off: player.off + (Number(b.off) || 0) + teamBonus.off, def: player.def + (Number(b.def) || 0) + teamBonus.def, spd: player.spd + (Number(b.spd) || 0) + teamBonus.spd, utl: player.utl + (Number(b.utl) || 0) + teamBonus.utl };
    const laneRiv = SimCore.rivalryForLane(player.id, enemy.id, D.RIVALRIES);
    const sqRiv = SimCore.rivalryForSquad(player.id, squadIds, D.RIVALRIES);
    const lane = SimCore.resolveLane({
      playerBase: SimCore.calcOvr(pStats, D.OVR_WEIGHTS),
      enemyOvr: enemy.ovr,
      fitValue: fit.value,
      formationBonus,
      variance: SimCore.V2_RANKED_VARIANCE,
      playerMultiplier: (laneRiv ? 1.04 : 1) * (sqRiv ? 1.03 : 1) * (1 + pendingRally + pendingSig),
      rng: SimCore.laneRng(run.seed, role, 2)
    });
    if (lane.winner === 'player') { wins++; momentum++; }
  }
  return wins;
}

let allOk = true;
console.log('tier      mult  win%   perfect%  lanesAvg  band (ranked v2 policy)');
for (const tier of D.TIERS) {
  let winsTotal = 0, victories = 0, perfects = 0, n = 0;
  for (const realm of D.REALMS) {
    for (let i = 0; i < N; i++) {
      const run = draftRun(realm.id, 'RSIM' + realm.id + tier.id + i, tier.id);
      const wins = resolveRanked(run);
      winsTotal += wins;
      victories += wins >= 3 ? 1 : 0;
      perfects += wins === 5 ? 1 : 0;
      n++;
    }
  }
  const winPct = 100 * victories / n;
  const perfPct = 100 * perfects / n;
  const t = TARGETS[tier.id] || { win: [0, 100], perfect: [0, 100] };
  const ok = winPct >= t.win[0] && winPct <= t.win[1] && perfPct >= t.perfect[0] && perfPct <= t.perfect[1];
  if (!ok) allOk = false;
  console.log(tier.id.padEnd(9), String(tier.mult).padEnd(5), winPct.toFixed(1).padStart(6), perfPct.toFixed(2).padStart(8), (winsTotal / n).toFixed(2).padStart(8), ok ? 'OK' : 'OUT win[' + t.win.join('-') + '] perf[' + t.perfect.join('-') + ']');
}
console.log(allOk ? 'ALL RANKED BANDS OK' : 'RANKED BANDS MISSED');
if (args.includes('--strict') && !allOk) process.exit(1);
