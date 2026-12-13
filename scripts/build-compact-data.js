const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const g = JSON.parse(fs.readFileSync(path.join(ROOT, 'shared', 'gamedata.json'), 'utf8'));
const roleIdx = {};
g.ROLE_IDS.forEach((r, i) => { roleIdx[r] = i; });
function compactChar(c) {
  return [c.id, roleIdx[c.role], c.rarity, c.off, c.def, c.spd, c.utl, (c.bonus && Object.keys(c.bonus).length ? c.bonus : null), c.archetype || ''];
}
const out = {
  roles: g.ROLE_IDS,
  rarities: g.RARITIES.map((r) => [r.id, r.weight]),
  tiers: g.TIERS.map((t) => [t.id, t.mult, t.weight]),
  flex: g.FLEX,
  weights: g.OVR_WEIGHTS,
  realms: g.REALMS.map((r) => [r.id, r.enemyScale || 1, r.warriors.map(compactChar), r.villains.map(compactChar)]),
  rivalries: (g.RIVALRIES || []).map((r) => [r.a, r.b, r.type, r.label, r.taunt])
};
const dest = path.join(ROOT, 'shared', 'gamedata.compact.json');
fs.writeFileSync(dest, JSON.stringify(out));
const size = fs.statSync(dest).size;
console.log('wrote', dest, 'bytes=' + size);
