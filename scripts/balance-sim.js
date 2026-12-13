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

const args = process.argv.slice(2);
function arg(name, fallback) {
  const hit = args.find((a) => a.startsWith(name + '='));
  return hit ? hit.slice(name.length + 1) : fallback;
}
const N = Math.max(50, parseInt(arg('--runs', '400'), 10) || 400);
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

function draftGreedy(realmId, seed, tierId, mode) {
  const run = Game.newRun({ realmId, seed, tier: tierId, mode });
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
  Game.computeBattle(run);
  return run.battle;
}

const pct = (n, d) => (100 * n / d);
let allOk = true;
console.log('tier      mult  win%   perfect%  lanesAvg  band');
for (const tier of D.TIERS) {
  let wins = 0, victories = 0, perfects = 0, lanes = 0, n = 0;
  for (const realm of D.REALMS) {
    for (let i = 0; i < N; i++) {
      const b = draftGreedy(realm.id, 'SIM' + realm.id + tier.id + i, tier.id, 'scout');
      wins += b.wins; victories += b.outcome === 'victory' ? 1 : 0;
      perfects += b.perfect ? 1 : 0; lanes += b.wins; n++;
    }
  }
  const winPct = pct(victories, n);
  const perfPct = pct(perfects, n);
  const t = TARGETS[tier.id] || { win: [0, 100], perfect: [0, 100] };
  const okWin = winPct >= t.win[0] && winPct <= t.win[1];
  const okPerf = perfPct >= t.perfect[0] && perfPct <= t.perfect[1];
  const ok = okWin && okPerf;
  if (!ok) allOk = false;
  console.log(
    tier.id.padEnd(9), String(tier.mult).padEnd(5),
    winPct.toFixed(1).padStart(6), perfPct.toFixed(2).padStart(8),
    (lanes / n).toFixed(2).padStart(8),
    ok ? 'OK' : 'OUT win[' + t.win.join('-') + '] perf[' + t.perfect.join('-') + ']'
  );
}
console.log(allOk ? 'ALL BANDS OK' : 'BANDS MISSED (expected before Phase 2 retune)');
if (args.includes('--strict') && !allOk) process.exit(1);
