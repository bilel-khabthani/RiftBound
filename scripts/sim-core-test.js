const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const APPJS = path.join(ROOT, 'app', 'js');
global.window = {};
eval(fs.readFileSync(path.join(APPJS, 'data.js'), 'utf8'));
const D = global.window.GAME_DATA;
const SimCore = require(path.join(APPJS, 'sim-core.js'));

let failures = 0;
function check(name, cond) {
  console.log((cond ? 'ok   ' : 'FAIL ') + name);
  if (!cond) failures++;
}
function approx(a, b, eps) { return Math.abs(a - b) <= (eps || 0.001); }

// RNG parity with app/js/rng.js port
global.window = global;
eval(fs.readFileSync(path.join(APPJS, 'rng.js'), 'utf8'));
const clientRng = window.RNG.createRng('PARITY1');
const coreRng = SimCore.createRng('PARITY1');
let same = true;
for (let i = 0; i < 50; i++) if (clientRng.number() !== coreRng.number()) same = false;
check('createRng matches client rng sequence', same);

// calcOvr parity
let ovrSame = true;
for (const realm of D.REALMS) {
  for (const c of realm.warriors.concat(realm.villains)) {
    if (SimCore.calcOvr(c) !== D.calcOvr(c)) ovrSame = false;
  }
}
check('calcOvr matches GAME_DATA for all 138', ovrSame);

// Lane math with stub rng: draw 0.5/0.5 -> variance factor exactly 1
const mid = SimCore.resolveLane({ playerBase: 80, enemyOvr: 70, fitValue: 0.88, formationBonus: 0.05, variance: 0.07, rng: () => 0.5 });
check('resolveLane neutral variance score', approx(mid.playerScore, 80 * 0.88 * 1.05, 0.06) && mid.winner === 'player');
// Draw 1/0 -> player x1.07, enemy x0.93 (v1 draw order)
const seq = [1, 0]; let idx = 0;
const skewed = SimCore.resolveLane({ playerBase: 80, enemyOvr: 70, fitValue: 1, formationBonus: 0, variance: 0.07, rng: () => seq[idx++] });
check('resolveLane v1 draw order', approx(skewed.playerScore, 85.6, 0.06) && approx(skewed.enemyScore, 65.1, 0.06));

// Per-lane streams: deterministic and order-independent
function playLanes(order) {
  const out = {};
  for (const role of order) {
    const rng = SimCore.laneRng('SEED42', role, 2);
    out[role] = SimCore.resolveLane({ playerBase: 75, enemyOvr: 74, fitValue: 1, formationBonus: 0.05, variance: SimCore.V2_RANKED_VARIANCE, rng });
  }
  return out;
}
const roles = ['Vanguard', 'Duelist', 'Blaster', 'Support', 'Disruptor'];
const forward = playLanes(roles);
const shuffled = playLanes(roles.slice().reverse());
check('laneRng order-independent', roles.every((r) => forward[r].playerScore === shuffled[r].playerScore && forward[r].winner === shuffled[r].winner));
check('laneRng differs by role', new Set(roles.map((r) => forward[r].playerScore)).size >= 2);

// scaleStats clamp parity with game.js scaleChar rounding
const scaled = SimCore.scaleStats({ off: 98, def: 50, spd: 1, utl: 70 }, 1.14);
check('scaleStats clamp+round', scaled.off === 99 && scaled.def === 57 && scaled.spd === 1 && scaled.utl === 80);

// fitFor parity
check('fitFor perfect/flex/off', SimCore.fitFor('Duelist', 'Duelist', D.FLEX).value === 1 && SimCore.fitFor('Duelist', 'Vanguard', D.FLEX).value === 0.88 && SimCore.fitFor('Duelist', 'Support', D.FLEX).value === 0.7);

// Shared data export sanity
const shared = JSON.parse(fs.readFileSync(path.join(ROOT, 'shared', 'gamedata.json'), 'utf8'));
let total = 0;
for (const r of shared.REALMS) total += r.warriors.length + r.villains.length;
check('shared gamedata has 138 characters', total === 138);
check('shared gamedata has no functions', !JSON.stringify(shared).includes('"calcOvr"'));

console.log(failures ? failures + ' FAILURES' : 'ALL SIM-CORE CHECKS PASSED');
process.exit(failures ? 1 : 0);
