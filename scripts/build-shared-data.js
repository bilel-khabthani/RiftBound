const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
global.window = {};
const src = fs.readFileSync(path.join(ROOT, 'app', 'js', 'data.js'), 'utf8');
eval(src);
const D = global.window.GAME_DATA;
function strip(value) {
  if (Array.isArray(value)) return value.map(strip);
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (typeof v === 'function') continue;
      out[k] = strip(v);
    }
    return out;
  }
  return value;
}
const out = {
  generatedFrom: 'app/js/data.js',
  rulesVersion: 1,
  ROLE_IDS: D.ROLE_IDS,
  ROLE_INFO: strip(D.ROLE_INFO),
  ARCHETYPES: strip(D.ARCHETYPES),
  RARITIES: strip(D.RARITIES),
  TIERS: strip(D.TIERS),
  FLEX: strip(D.FLEX),
  RIVALRIES: strip(D.RIVALRIES || []),
  OVR_WEIGHTS: strip(D.OVR_WEIGHTS),
  REALMS: strip(D.REALMS)
};
const dir = path.join(ROOT, 'shared');
fs.mkdirSync(dir, { recursive: true });
const dest = path.join(dir, 'gamedata.json');
fs.writeFileSync(dest, JSON.stringify(out, null, 2) + '\n');
let warriors = 0, villains = 0;
for (const r of out.REALMS) { warriors += r.warriors.length; villains += r.villains.length; }
console.log('wrote', dest, 'realms=' + out.REALMS.length, 'warriors=' + warriors, 'villains=' + villains);
