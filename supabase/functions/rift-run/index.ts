// RIFTBOUND server-authoritative run API (Phase 1, rules v1)
// Actions: me | create | act | complete | leaderboard | ghosts
const DATA: any = {"roles":["Vanguard","Duelist","Blaster","Support","Disruptor"],"rarities":[["common",46],["rare",33],["epic",16],["legendary",5]],"tiers":[["skirmish",0.98,45],["elite",1.03,38],["warlord",1.08,17]],"flex":{"Vanguard":["Duelist"],"Duelist":["Vanguard"],"Blaster":["Disruptor"],"Support":["Disruptor"],"Disruptor":["Blaster"]},"weights":{"off":0.45,"def":0.35,"spd":0.08,"utl":0.12},"realms":[["neon-verge",0.99,[["neon-verge-mr-hyde",1,"legendary",92,78,88,64,{"spd":8},"Skirmisher"],["neon-verge-leonardo-da-vinci",0,"epic",70,91,52,70,{"def":8},"Bulwark"],["neon-verge-annie-oakley",2,"rare",82,62,76,60,{"off":6},"Artillery"],["neon-verge-john-henry",0,"rare",66,82,58,66,{"def":5},"Bulwark"],["neon-verge-the-invisible-man",4,"epic",74,70,90,72,{"spd":7},"Saboteur"],["neon-verge-the-artful-dodger",1,"common",68,58,52,44,{"off":4},"Skirmisher"],["neon-verge-dr-moreau",3,"rare",60,68,70,86,{"utl":6},"Enabler"],["neon-verge-the-scarlet-pimpernel",1,"rare",78,60,82,52,{"off":5},"Skirmisher"],["neon-verge-the-artilleryman",2,"common",70,50,64,48,{"off":4},"Artillery"],["neon-verge-paul-bunyan",0,"common",58,78,40,56,{"def":5},"Bulwark"],["neon-verge-nikola-tesla",2,"epic",86,64,84,68,{"off":8},"Artillery"],["neon-verge-dr-john-watson",3,"common",54,62,66,78,{"teamUtil":4},"Enabler"],["neon-verge-spring-heeled-jack",4,"rare",70,64,84,70,{"spd":5},"Saboteur"],["neon-verge-the-golem-of-prague",0,"legendary",84,94,60,76,{"def":10},"Bulwark"],["neon-verge-ada-lovelace",3,"epic",62,74,72,90,{"utl":8},"Enabler"]],[["neon-verge-professor-moriarty",4,"epic",78,72,86,80,null,"Saboteur"],["neon-verge-the-martian-fighting-machine",0,"legendary",86,92,58,70,null,"Bulwark"],["neon-verge-the-red-death",2,"rare",80,58,74,52,null,"Artillery"],["neon-verge-bill-sikes",1,"rare",82,60,64,48,null,"Skirmisher"],["neon-verge-the-leopard-man",1,"epic",88,66,90,60,null,"Skirmisher"],["neon-verge-the-red-weed",2,"common",72,54,60,50,null,"Artillery"],["neon-verge-the-pied-piper",3,"rare",60,66,68,84,null,"Enabler"],["neon-verge-the-rat-king",0,"common",64,80,42,50,null,"Bulwark"]]],["ashen-blade",1,[["ashen-blade-miyamoto-musashi",1,"legendary",94,74,88,62,{"off":9},"Skirmisher"],["ashen-blade-tomoe-gozen",4,"epic",78,70,92,74,{"spd":8},"Saboteur"],["ashen-blade-nasu-no-yoichi",2,"rare",84,60,80,56,{"off":6},"Artillery"],["ashen-blade-kaguya-hime",3,"rare",58,72,68,88,{"utl":6},"Enabler"],["ashen-blade-benkei",0,"epic",72,90,48,64,{"def":8},"Bulwark"],["ashen-blade-issun-boshi",1,"common",70,54,80,46,{"spd":4},"Skirmisher"],["ashen-blade-tawara-toda",0,"rare",68,82,64,58,{"def":5},"Bulwark"],["ashen-blade-hattori-hanzo",4,"common",64,58,76,60,{"spd":4},"Saboteur"],["ashen-blade-susanoo",2,"epic",88,62,82,66,{"off":8},"Artillery"],["ashen-blade-yagyu-jubei",1,"rare",80,64,82,56,{"off":5},"Skirmisher"],["ashen-blade-momotaro",0,"common",60,80,38,54,{"def":5},"Bulwark"],["ashen-blade-otohime",3,"common",56,60,72,76,{"teamOff":4},"Enabler"],["ashen-blade-enma",4,"legendary",86,76,88,86,{"utl":9},"Saboteur"],["ashen-blade-oda-nobunaga",1,"epic",86,68,86,64,{"off":7},"Skirmisher"],["ashen-blade-murasaki-shikibu",3,"rare",62,68,74,84,{"utl":6},"Enabler"]],[["ashen-blade-yamauba",3,"epic",66,72,70,88,null,"Enabler"],["ashen-blade-shuten-doji",0,"rare",72,84,50,58,null,"Bulwark"],["ashen-blade-yamata-no-orochi",2,"legendary",90,64,84,60,null,"Artillery"],["ashen-blade-kitsune",4,"epic",80,68,90,76,null,"Saboteur"],["ashen-blade-sasaki-kojiro",1,"rare",84,62,78,52,null,"Skirmisher"],["ashen-blade-namazu",0,"common",64,78,44,48,null,"Bulwark"],["ashen-blade-nue",1,"common",76,54,74,46,null,"Skirmisher"],["ashen-blade-yuki-onna",3,"rare",58,64,72,82,null,"Enabler"]]],["godfall",1,[["godfall-athena",3,"legendary",78,82,76,94,{"utl":10},"Enabler"],["godfall-thor",1,"legendary",96,80,76,64,{"off":10},"Skirmisher"],["godfall-anubis",4,"epic",80,74,88,84,{"utl":8},"Saboteur"],["godfall-odin",0,"epic",78,92,56,78,{"def":8},"Bulwark"],["godfall-artemis",2,"rare",86,62,82,60,{"off":6},"Artillery"],["godfall-ares",1,"rare",88,62,70,50,{"off":6},"Skirmisher"],["godfall-bastet",4,"rare",74,66,90,72,{"spd":6},"Saboteur"],["godfall-hermes",3,"common",60,56,92,80,{"teamSpd":4},"Enabler"],["godfall-hephaestus",0,"common",66,82,40,64,{"def":5},"Bulwark"],["godfall-zeus",2,"epic",88,66,80,70,{"off":8},"Artillery"],["godfall-freya",1,"epic",84,70,82,68,{"off":7},"Skirmisher"],["godfall-sobek",0,"common",62,80,46,52,{"def":5},"Bulwark"],["godfall-aset",3,"rare",62,70,70,88,{"utl":6},"Enabler"],["godfall-sun-wukong",4,"legendary",84,70,86,92,{"utl":9},"Saboteur"],["godfall-nika",1,"common",72,58,78,52,{"spd":4},"Skirmisher"]],[["godfall-typhon",2,"legendary",92,68,78,62,null,"Artillery"],["godfall-fenrir",1,"epic",90,64,88,54,null,"Skirmisher"],["godfall-hel",3,"epic",68,76,66,90,null,"Enabler"],["godfall-surtr",0,"legendary",88,94,52,66,null,"Bulwark"],["godfall-medusa",4,"rare",78,66,78,82,null,"Saboteur"],["godfall-set",2,"rare",82,60,76,54,null,"Artillery"],["godfall-minotaur",0,"common",70,82,44,48,null,"Bulwark"],["godfall-lamia",3,"common",58,62,70,78,null,"Enabler"]]],["umbral-court",0.99,[["umbral-court-dracula",1,"legendary",92,76,88,70,{"off":9},"Skirmisher"],["umbral-court-van-helsing",2,"epic",88,66,78,64,{"off":8},"Artillery"],["umbral-court-frankenstein-s-creature",0,"epic",74,94,42,70,{"def":9},"Bulwark"],["umbral-court-mina-harker",3,"rare",64,70,66,88,{"utl":6},"Enabler"],["umbral-court-dorian-gray",4,"rare",76,68,80,84,{"utl":6},"Saboteur"],["umbral-court-the-gargoyle",0,"common",60,82,38,56,{"def":5},"Bulwark"],["umbral-court-carmilla",1,"rare",82,62,84,58,{"spd":5},"Skirmisher"],["umbral-court-the-black-cat",4,"common",68,58,82,66,{"spd":4},"Saboteur"],["umbral-court-the-alchemist",2,"common",72,54,62,52,{"off":4},"Artillery"],["umbral-court-dr-seward",3,"epic",66,74,70,92,{"utl":8},"Enabler"],["umbral-court-the-headless-horseman",0,"rare",70,84,58,62,{"def":6},"Bulwark"],["umbral-court-the-white-lady",3,"common",56,64,72,80,{"teamUtil":4},"Enabler"],["umbral-court-the-phantom",1,"epic",86,68,90,72,{"spd":7},"Skirmisher"],["umbral-court-the-flying-dutchman",0,"legendary",82,94,54,74,{"def":10},"Bulwark"],["umbral-court-will-o-the-wisp",2,"rare",78,60,78,64,{"off":6},"Artillery"]],[["umbral-court-the-erlking",0,"legendary",88,96,50,74,null,"Bulwark"],["umbral-court-the-weird-sisters",3,"epic",70,74,68,92,null,"Enabler"],["umbral-court-rumpelstiltskin",4,"rare",80,64,88,80,null,"Saboteur"],["umbral-court-the-beast-of-g-vaudan",1,"epic",88,66,84,58,null,"Skirmisher"],["umbral-court-the-siren",3,"rare",62,68,70,86,null,"Enabler"],["umbral-court-black-shuck",1,"common",76,58,72,46,null,"Skirmisher"],["umbral-court-the-banshee",2,"rare",82,60,68,60,null,"Artillery"],["umbral-court-the-bogeyman",0,"common",66,80,44,52,null,"Bulwark"]]],["starfall-frontier",0.98,[["starfall-frontier-captain-nemo",1,"legendary",92,76,90,68,{"off":9},"Skirmisher"],["starfall-frontier-professor-challenger",0,"epic",72,92,50,66,{"def":8},"Bulwark"],["starfall-frontier-dr-pierre-aronnax",3,"epic",64,72,70,94,{"utl":8},"Enabler"],["starfall-frontier-cyrano-de-bergerac",1,"rare",82,60,80,54,{"off":6},"Skirmisher"],["starfall-frontier-baron-munchausen",2,"rare",86,58,82,60,{"off":6},"Artillery"],["starfall-frontier-ned-land",0,"common",64,82,36,50,{"def":5},"Bulwark"],["starfall-frontier-the-time-traveller",4,"epic",78,68,92,80,{"spd":8},"Saboteur"],["starfall-frontier-hans-pfaall",2,"common",74,54,76,56,{"spd":4},"Artillery"],["starfall-frontier-lemuel-gulliver",0,"rare",68,84,52,58,{"def":6},"Bulwark"],["starfall-frontier-phileas-fogg",3,"common",56,60,70,82,{"utl":4},"Enabler"],["starfall-frontier-dr-cavor",4,"rare",74,64,86,72,{"spd":6},"Saboteur"],["starfall-frontier-robur-the-conqueror",2,"epic",88,68,76,70,{"off":8},"Artillery"],["starfall-frontier-sinbad",1,"legendary",94,72,92,66,{"off":10},"Skirmisher"],["starfall-frontier-weena",3,"epic",62,70,74,92,{"utl":8},"Enabler"],["starfall-frontier-the-selenite",4,"common",68,56,84,62,{"spd":4},"Saboteur"]],[["starfall-frontier-the-grand-lunar",2,"legendary",94,66,80,64,null,"Artillery"],["starfall-frontier-the-cyclops",0,"epic",78,94,54,70,null,"Bulwark"],["starfall-frontier-the-old-man-of-the-sea",3,"epic",66,72,72,92,null,"Enabler"],["starfall-frontier-the-roc",1,"rare",86,60,88,56,null,"Skirmisher"],["starfall-frontier-the-selenite-queen",4,"rare",78,64,82,84,null,"Saboteur"],["starfall-frontier-the-lilliputian-emperor",1,"common",78,58,76,48,null,"Skirmisher"],["starfall-frontier-the-morlock",0,"common",68,82,40,50,null,"Bulwark"],["starfall-frontier-the-vril-ya",2,"rare",84,58,74,52,null,"Artillery"]]],["wildroot",1,[["wildroot-king-arthur",0,"legendary",84,96,54,76,{"def":10},"Bulwark"],["wildroot-merlin",3,"epic",66,74,68,94,{"utl":8},"Enabler"],["wildroot-beowulf",1,"epic",90,70,76,60,{"off":8},"Skirmisher"],["wildroot-robin-hood",2,"rare",84,60,84,62,{"off":6},"Artillery"],["wildroot-the-green-knight",0,"rare",62,86,32,70,{"def":6},"Bulwark"],["wildroot-anansi",4,"rare",76,62,90,82,{"spd":6},"Saboteur"],["wildroot-jack-the-giant-killer",1,"common",74,60,72,50,{"off":4},"Skirmisher"],["wildroot-the-brownie",3,"common",54,62,64,80,{"utl":4},"Enabler"],["wildroot-baba-yaga",4,"epic",80,66,88,84,{"spd":8},"Saboteur"],["wildroot-john-barleycorn",0,"common",60,82,36,58,{"def":5},"Bulwark"],["wildroot-the-lady-of-the-lake",3,"rare",60,68,76,86,{"utl":6},"Enabler"],["wildroot-c-chulainn",1,"legendary",94,72,86,64,{"off":10},"Skirmisher"],["wildroot-william-tell",2,"common",70,52,68,54,{"off":4},"Artillery"],["wildroot-hua-mulan",2,"epic",86,64,88,70,{"spd":8},"Artillery"],["wildroot-the-green-man",3,"legendary",72,84,58,96,{"utl":10},"Enabler"]],[["wildroot-morgan-le-fay",3,"legendary",70,78,60,96,null,"Enabler"],["wildroot-the-black-knight",1,"epic",90,68,82,58,null,"Skirmisher"],["wildroot-titania",4,"epic",78,70,80,90,null,"Saboteur"],["wildroot-the-giant",0,"rare",72,86,46,60,null,"Bulwark"],["wildroot-the-big-bad-wolf",1,"common",76,56,70,48,null,"Skirmisher"],["wildroot-the-firebird",2,"rare",84,58,72,56,null,"Artillery"],["wildroot-the-sea-witch",3,"common",60,64,66,80,null,"Enabler"],["wildroot-the-ogre",0,"common",68,80,42,50,null,"Bulwark"]]]],"rivalries":[["neon-verge-dr-john-watson","neon-verge-professor-moriarty","lane","The Steady Hand vs the Napoleon of Crime","Watson has read the case before. Moriarty wrote it."],["neon-verge-mr-hyde","neon-verge-bill-sikes","lane","Two Terrors of London","Fogg streets, no gentlemen here."],["ashen-blade-miyamoto-musashi","ashen-blade-sasaki-kojiro","lane","The Duel at Ganryu","The Turning Swallow meets the Two-Sword Saint."],["ashen-blade-susanoo","ashen-blade-yamata-no-orochi","lane","The Storm and the Eight Heads","Susanoo won this fight a thousand years ago."],["godfall-athena","godfall-medusa","lane","The Curse Comes Home","Athena set that gaze on her own shield."],["godfall-odin","godfall-fenrir","lane","The Doomed Binding","Fenrir breaks every chain. Even this one."],["umbral-court-dr-seward","umbral-court-the-banshee","lane","The Keeper and the Wail","Seward journals the sound before it fades."],["starfall-frontier-the-time-traveller","starfall-frontier-the-morlock","lane","Prey and Predator","The year 802,701 is watching."],["starfall-frontier-lemuel-gulliver","starfall-frontier-the-lilliputian-emperor","lane","The Giant Guest","Six inches tall, and entirely convinced."],["wildroot-king-arthur","wildroot-morgan-le-fay","lane","The Crown and the Thorn","Morgan le Fay has waited long enough."],["wildroot-jack-the-giant-killer","wildroot-the-giant","lane","The Small Slayer","Fee-fi-fo-fum. Jack remembers."],["umbral-court-van-helsing","umbral-court-dracula","squad","Unholy Alliance","The hunter guards the hunted. Neither blinks."],["neon-verge-ada-lovelace","neon-verge-nikola-tesla","squad","Engines of Tomorrow","Algorithms and alternating currents, side by side."],["godfall-athena","godfall-ares","squad","Strategy and Bloodlust","Athena aims. Ares does not argue."],["starfall-frontier-captain-nemo","starfall-frontier-dr-pierre-aronnax","squad","The Nautilus Pair","Captain and naturalist. Prisoner and guest."],["wildroot-robin-hood","wildroot-william-tell","squad","Master Archers","Two legends, one apple between them."]]};
const ROLES: string[] = DATA.roles;
const FLEX: Record<string, string[]> = DATA.flex;
const WEIGHTS = DATA.weights;
function unpack(a: any[]) { return { id: a[0], role: ROLES[a[1]], rarity: a[2], off: a[3], def: a[4], spd: a[5], utl: a[6], bonus: a[7] || {}, archetype: a[8] || '' }; }
const REALMS = new Map<string, any>((DATA.realms as any[]).map((r: any[]) => [r[0], { id: r[0], enemyScale: r[1], warriors: r[2].map(unpack), villains: r[3].map(unpack) }]));
const TIERS = new Map<string, any>((DATA.tiers as any[]).map((t: any[]) => [t[0], { id: t[0], mult: t[1], weight: t[2] }]));
const TIER_ORDER = (DATA.tiers as any[]).map((t: any[]) => t[0]);
const RARITIES = (DATA.rarities as any[]).map((r: any[]) => ({ id: r[0], weight: r[1] }));
const RIVALRIES = ((DATA as any).rivalries || []).map((r: any[]) => ({ a: r[0], b: r[1], type: r[2], label: r[3], taunt: r[4] }));
function hashString(str: string): number { let h = 2166136261 >>> 0; const s = String(str); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function seedNumber(seed: any): number { if (typeof seed === 'number' && isFinite(seed)) return seed >>> 0; const s = String(seed == null ? '' : seed).trim(); if (/^\d+$/.test(s)) return (parseInt(s, 10) >>> 0) || 1; return hashString(s) || 1; }
function createRng(seed: any) {
  let state = seedNumber(seed) || 1;
  function next(): number { state |= 0; state = (state + 0x6d2b79f5) | 0; let t = Math.imul(state ^ (state >>> 15), 1 | state); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  function int(min: number, max?: number): number { if (max == null) { max = min; min = 0; } min = Math.ceil(min); max = Math.floor(max); return Math.floor(next() * (max - min + 1)) + min; }
  return { number: next, next, int,
    pick(list: any[]) { return !list || !list.length ? null : list[int(0, list.length - 1)]; },
    weighted(entries: any[]) { let total = 0; for (const e of entries) total += Math.max(0, e.weight || 0); if (total <= 0) return entries.length ? entries[0].value : null; let roll = next() * total; for (const e of entries) { roll -= Math.max(0, e.weight || 0); if (roll <= 0) return e.value; } return entries[entries.length - 1].value; } };
}
function calcOvr(stats: any): number { const v = (Number(stats.off) || 0) * WEIGHTS.off + (Number(stats.def) || 0) * WEIGHTS.def + (Number(stats.spd) || 0) * WEIGHTS.spd + (Number(stats.utl) || 0) * WEIGHTS.utl; return Math.max(1, Math.min(99, Math.round(v))); }
function scaleStats(stats: any, mult: number) { const s = (n: number) => Math.max(1, Math.min(99, Math.round(n * mult))); return { off: s(stats.off), def: s(stats.def), spd: s(stats.spd), utl: s(stats.utl) }; }
function fitFor(charRole: string, targetRole: string) { if (charRole === targetRole) return { value: 1, label: 'Perfect', key: 'perfect', percent: 100 }; const flex = FLEX[charRole] || []; if (flex.indexOf(targetRole) !== -1) return { value: 0.88, label: 'Flex', key: 'flex', percent: 88 }; return { value: 0.7, label: 'Off-role', key: 'off', percent: 70 }; }
function weightedWarrior(realm: any, exclude: Set<string>, rng: any, blockedArchetype?: string | null) {
  const pool = realm.warriors.filter((c: any) => !exclude.has(c.id) && (!blockedArchetype || c.archetype !== blockedArchetype)); if (!pool.length) return null;
  const byRarity: Record<string, any[]> = {}; for (const c of pool) { (byRarity[c.rarity] ||= []).push(c); }
  const entries = RARITIES.filter((r: any) => byRarity[r.id]?.length).map((r: any) => ({ value: r.id, weight: r.weight }));
  return rng.pick(byRarity[rng.weighted(entries)] || pool);
}
function pickMatching(realm: any, exclude: Set<string>, rng: any, pred: (c: any) => boolean, blockedArchetype?: string | null) { return rng.pick(realm.warriors.filter((c: any) => !exclude.has(c.id) && (!blockedArchetype || c.archetype !== blockedArchetype) && pred(c))); }
function makeOffers(realm: any, openRoles: string[], usedIds: Set<string>, rng: any, extraExclude: Set<string>, blockedArchetype?: string | null) {
  const offers: any[] = []; let guard = 0;
  while (offers.length < 3 && guard++ < 80) { const exclude = new Set([...usedIds, ...extraExclude]); offers.forEach((o) => exclude.add(o.id)); const picked = weightedWarrior(realm, exclude, rng, blockedArchetype); if (!picked) break; offers.push(picked); }
  if (offers.length >= 2) { const rolesSeen = new Set(offers.map((o) => o.role)); if (rolesSeen.size === 1) { const ex = new Set([...usedIds, ...extraExclude]); offers.slice(0, -1).forEach((o) => ex.add(o.id)); const alt = pickMatching(realm, ex, rng, (c) => c.role !== offers[0].role, blockedArchetype); if (alt) offers[offers.length - 1] = alt; } }
  if (offers.length && !offers.some((o) => openRoles.indexOf(o.role) !== -1)) { const ex = new Set([...usedIds, ...extraExclude, ...offers.map((o) => o.id)]); const swap = pickMatching(realm, ex, rng, (c) => openRoles.indexOf(c.role) !== -1, blockedArchetype); if (swap) offers[offers.length - 1] = swap; }
  return offers;
}
function pickBlockedArchetype(realm: any, squadChars: any[], usedIds: Set<string>, rng: any) {
  const lockedArch = new Set(squadChars.map((c: any) => c.archetype || c.role));
  const seen = new Set<string>(); const candidates: string[] = [];
  for (const c of realm.warriors) { if (usedIds.has(c.id)) continue; const a = c.archetype || c.role; if (lockedArch.has(a) || seen.has(a)) continue; seen.add(a); candidates.push(a); }
  return candidates.length ? rng.pick(candidates) : null;
}
function rollEnemy(realm: any, tier: any, rng: any) {
  const mult = tier.mult * RANKED_BOOST * (realm.enemyScale || 1);
  return ROLES.map((role: string) => { let pool = realm.villains.filter((v: any) => v.role === role); if (!pool.length) pool = realm.villains; const base = rng.pick(pool); const scaled = scaleStats(base, mult); return { id: base.id, role: base.role, rarity: base.rarity, off: scaled.off, def: scaled.def, spd: scaled.spd, utl: scaled.utl, bonus: base.bonus, ovr: calcOvr(scaled) }; });
}
const RANKED_BOOST = 1.04;
function gradeFor(wins: number): string { return ['F', 'D', 'C', 'B', 'A', 'S+'][wins] || 'F'; }
function round1(n: number): number { return Math.round(n * 10) / 10; }
const SB_URL = Deno.env.get('SUPABASE_URL')!;
const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY')!;
async function db(pathStr: string, opts: any = {}) {
  const res = await fetch(SB_URL + '/rest/v1/' + pathStr, { method: opts.method || 'GET', headers: { apikey: SERVICE_KEY, Authorization: 'Bearer ' + SERVICE_KEY, 'Content-Type': 'application/json', ...(opts.prefer ? { Prefer: opts.prefer } : {}) }, body: opts.body ? JSON.stringify(opts.body) : undefined });
  const text = await res.text(); let data: any = null; try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!res.ok) throw new Error('DB ' + res.status + ': ' + String(text).slice(0, 300));
  return data;
}
async function selectOne(table: string, query: string) { const rows = await db(table + '?' + query + '&limit=1'); return Array.isArray(rows) && rows.length ? rows[0] : null; }
async function insertRow(table: string, row: any, upsertOn?: string) { const q = upsertOn ? table + '?on_conflict=' + upsertOn : table; const prefer = upsertOn ? 'resolution=merge-duplicates,return=representation' : 'return=representation'; const data = await db(q, { method: 'POST', body: row, prefer }); return Array.isArray(data) ? data[0] : data; }
async function updateRow(table: string, idCol: string, idVal: string, patch: any) { const data = await db(table + '?' + idCol + '=eq.' + encodeURIComponent(idVal), { method: 'PATCH', body: patch, prefer: 'return=representation' }); return Array.isArray(data) ? data[0] : data; }
async function authUser(req: Request) { const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, ''); if (!token) return null; const res = await fetch(SB_URL + '/auth/v1/user', { headers: { apikey: ANON_KEY, Authorization: 'Bearer ' + token } }); if (!res.ok) return null; return await res.json(); }
function seasonSlug(d = new Date()) { return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0'); }
async function ensureSeason() { const slug = seasonSlug(); let row = await selectOne('seasons', 'slug=eq.' + slug); if (!row) { const now = new Date(); row = await insertRow('seasons', { slug, starts_at: new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString(), ends_at: new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1)).toISOString() }, 'slug'); } return row; }
async function ensurePlayer(userId: string) { let player = await selectOne('players', 'id=eq.' + userId); if (!player) { player = await insertRow('players', { id: userId, display_name: 'Recruit-' + userId.slice(0, 4).toUpperCase() }); await insertRow('flame_balances', { player_id: userId, balance: 0 }, 'player_id'); } return player; }
async function getRating(playerId: string, seasonId: string) { let row = await selectOne('ratings', 'player_id=eq.' + playerId + '&season_id=eq.' + seasonId); if (!row) row = await insertRow('ratings', { player_id: playerId, season_id: seasonId, points: 0, wins: 0, losses: 0, perfects: 0 }, 'player_id,season_id'); return row; }
function rankTier(points: number): string { if (points >= 3000) return 'Legend'; if (points >= 1800) return 'Diamond'; if (points >= 1000) return 'Platinum'; if (points >= 500) return 'Gold'; if (points >= 200) return 'Silver'; return 'Bronze'; }
function randomSeed(): string { const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const buf = new Uint32Array(6); crypto.getRandomValues(buf); return Array.from(buf, (n) => alphabet[n % alphabet.length]).join(''); }
function todayUTC(): string { const d = new Date(); return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0'); }
function findChar(realm: any, id: string) { return realm.warriors.find((c: any) => c.id === id) || realm.villains.find((c: any) => c.id === id) || null; }
function publicChar(c: any) { return { id: c.id, role: c.role, rarity: c.rarity, off: c.off, def: c.def, spd: c.spd, utl: c.utl, ovr: calcOvr(c), bonus: c.bonus || {} }; }
function publicRun(row: any) {
  const realm = REALMS.get(row.realm_id); const st = row.draft_state || {};
  const offers = (st.offers || []).map((id: string) => publicChar(findChar(realm, id))).filter(Boolean);
  return { runId: row.id, seed: row.seed, realmId: row.realm_id, mode: row.mode, tierId: row.tier_id, tierMult: Number(row.tier_mult), rulesVersion: row.rules_version, status: row.status, round: st.round || 1, rerollsLeft: st.rerollsLeft ?? 1, selected: st.selected ?? null, phase: st.phase || 'draft', offers, squad: st.squad || {}, enemy: row.enemy || [], dailyDate: row.daily_date || null, blockedArchetype: st.blockedArchetype || null, counterDrafted: !!st.counterDrafted, tournamentId: row.tournament_id || null, gauntletStreak: row.gauntlet_streak || 0, ghostId: st.ghostId || null, fatigue: st.fatigue || {} };
}
function laneContext(row: any, squadByRole: Record<string, any>) {
  const realm = REALMS.get(row.realm_id);
  const teamBonus = { off: 0, def: 0, spd: 0, utl: 0 }; let exactCount = 0;
  for (const role of ROLES) { const slot = squadByRole[role]; if (!slot) continue; const ch = findChar(realm, slot.charId); const b = ch?.bonus || {}; teamBonus.off += Number(b.teamOff) || 0; teamBonus.def += Number(b.teamDef) || 0; teamBonus.spd += Number(b.teamSpd) || 0; teamBonus.utl += Number(b.teamUtil) || 0; if (slot.fitKey === 'perfect') exactCount++; }
  const enemyByRole: Record<string, any> = {}; for (const e of row.enemy || []) enemyByRole[e.role] = e;
  const squadIds = ROLES.map((r: string) => squadByRole[r]?.charId).filter(Boolean);
  return { realm, teamBonus, exactCount, formationBonus: 0.02 + exactCount * 0.01, enemyByRole, squadIds };
}
function laneRivalry(playerId: string, enemyId: string) {
  for (const r of RIVALRIES) { if (r.type !== 'lane') continue; if ((r.a === playerId && r.b === enemyId) || (r.a === enemyId && r.b === playerId)) return r; }
  return null;
}
function squadRivalry(playerId: string, squadIds: string[]) {
  for (const r of RIVALRIES) { if (r.type !== 'squad') continue; if ((r.a === playerId && squadIds.includes(r.b)) || (r.b === playerId && squadIds.includes(r.a))) return r; }
  return null;
}
function initBattleState(row: any, squadByRole: Record<string, any>) {
  return { version: 2, targets: ROLES.map((r: string) => squadByRole[r].charId), resolved: [], nextIndex: 0, momentum: 0, signatureUsed: false, pendingRally: 0, pendingSig: false, fatigue: (row.draft_state && row.draft_state.fatigue) || {}, done: false, finalBattle: null };
}
function resolveOneLane(row: any, ctx: any, state: any) {
  const idx = state.nextIndex; const role = ROLES[idx];
  const player = findChar(ctx.realm, state.targets[idx]); const enemy = ctx.enemyByRole[role];
  const fit = fitFor(player.role, role); const b = player.bonus || {};
  const pStats = { off: player.off + (Number(b.off) || 0) + ctx.teamBonus.off, def: player.def + (Number(b.def) || 0) + ctx.teamBonus.def, spd: player.spd + (Number(b.spd) || 0) + ctx.teamBonus.spd, utl: player.utl + (Number(b.utl) || 0) + ctx.teamBonus.utl };
  const winsSoFar = state.resolved.filter((l: any) => l.winner === 'player').length;
  const laneRiv = laneRivalry(player.id, enemy.id);
  const sqRiv = squadRivalry(player.id, ctx.squadIds);
  const fatigue = (state.fatigue && state.fatigue[player.id]) || 0;
  const mult = (laneRiv ? 1.04 : 1) * (sqRiv ? 1.03 : 1) * (1 + (state.pendingRally || 0) + (state.pendingSig ? 0.09 : 0)) * (1 + fatigue);
  const rng = createRng(row.seed + ':lane:' + role + ':v2');
  const pScore = calcOvr(pStats) * fit.value * (1 + ctx.formationBonus) * mult * (1 + (rng.number() * 2 - 1) * 0.03);
  const eScore = enemy.ovr * (1 + (rng.number() * 2 - 1) * 0.03);
  const lane: any = { role, playerId: player.id, enemyId: enemy.id, fitKey: fit.key, playerOvr: calcOvr(player), enemyOvr: enemy.ovr, playerScore: round1(pScore), enemyScore: round1(eScore), winner: pScore >= eScore ? 'player' : 'enemy', margin: round1(Math.abs(pScore - eScore)), rivalry: laneRiv || sqRiv || null, fatigue, suddenDeath: idx === 4 && winsSoFar === 2 };
  state.resolved.push(lane);
  if (lane.winner === 'player') state.momentum += 1;
  state.pendingRally = 0; state.pendingSig = false; state.nextIndex += 1;
  return lane;
}
function publicBattleState(state: any) {
  const wins = (state.resolved || []).filter((l: any) => l.winner === 'player').length;
  return { ...state, suddenDeath: !state.done && state.nextIndex === 4 && wins === 2, winsSoFar: wins };
}
async function finalizeRun(row: any, seasonId: string, playerId: string, lanes: any[], ctx: any) {
  const wins = lanes.filter((l: any) => l.winner === 'player').length;
  const perfect = wins === lanes.length;
  const outcome = wins >= 3 ? 'victory' : 'defeat';
  const playerOvr = Math.round(lanes.reduce((s: number, l: any) => s + l.playerOvr, 0) / lanes.length);
  const enemyOvr = Math.round(lanes.reduce((s: number, l: any) => s + l.enemyOvr, 0) / lanes.length);
  const pool = lanes.filter((l: any) => l.winner === 'player');
  const mvpLane = (pool.length ? pool : lanes).slice().sort((a: any, b: any) => b.margin - a.margin)[0];
  const badges: any[] = [];
  if (perfect) badges.push({ id: 'perfect', label: '5-0', detail: 'Perfect sweep. Every lane won.' });
  if (outcome === 'victory' && row.tier_id === 'warlord') badges.push({ id: 'warlord', label: 'Warlord Breaker', detail: 'Beat a Warlord squad.' });
  if (outcome === 'victory' && row.mode === 'blind') badges.push({ id: 'blind', label: 'Blind Oracle', detail: 'Won with enemy intel hidden.' });
  if (outcome === 'victory' && playerOvr < enemyOvr) badges.push({ id: 'underdog', label: 'Underdog', detail: 'Won with the weaker squad on paper.' });
  const battle: any = { rulesVersion: 2, lanes, wins, losses: lanes.length - wins, outcome, perfect, grade: gradeFor(wins), playerOvr, enemyOvr, formationBonus: Math.round(ctx.formationBonus * 100), exactCount: ctx.exactCount, teamBonus: ctx.teamBonus, mvp: { role: mvpLane.role, charId: mvpLane.playerId, score: mvpLane.playerScore }, badges, seed: row.seed, mode: row.mode, tierId: row.tier_id, pityLegendary: wins === 4 };
  let delta = pointsFor(battle, row.tier_id, row.mode);
  const flames = flamesFor(battle, row.tier_id);
  let bonusFlames = 0;
  const prow = await selectOne('players', 'id=eq.' + playerId);
  const placementsDone = prow?.placements_done || 0;
  battle.placementsApplied = placementsDone < 5;
  battle.placementsDone = placementsDone < 5 ? placementsDone + 1 : placementsDone;
  if (placementsDone < 5) {
    delta *= 2;
    await updateRow('players', 'id', playerId, { placements_done: placementsDone + 1, placements_wins: (prow.placements_wins || 0) + (outcome === 'victory' ? 1 : 0), updated_at: new Date().toISOString() });
  }
  const rating = await getRating(playerId, seasonId);
  const gradeOrder = ['F', 'D', 'C', 'B', 'A', 'S+'];
  const updatedRating = await updateRow('ratings', 'id', rating.id, { points: (rating.points || 0) + delta, wins: (rating.wins || 0) + (outcome === 'victory' ? 1 : 0), losses: (rating.losses || 0) + (outcome === 'defeat' ? 1 : 0), perfects: (rating.perfects || 0) + (perfect ? 1 : 0), best_grade: gradeFor(Math.max(wins, gradeOrder.indexOf(rating.best_grade || 'F'))), updated_at: new Date().toISOString() });
  if (flames > 0 || wins === 4) {
    const bal = await selectOne('flame_balances', 'player_id=eq.' + playerId);
    await insertRow('flame_balances', { player_id: playerId, balance: (bal?.balance || 0) + flames, updated_at: new Date().toISOString() }, 'player_id');
    await insertRow('flame_transactions', { player_id: playerId, delta: flames, reason: perfect ? 'run-perfect' : wins === 4 ? 'run-heartbreaker' : 'run-win', run_id: row.id, pity_legendary: wins === 4 });
  }
  if (row.daily_date) await insertRow('daily_results', { player_id: playerId, date: row.daily_date, run_id: row.id, wins, perfect }, 'player_id,date');
  if (outcome === 'victory') await insertRow('ghosts', { run_id: row.id, player_id: playerId, realm_id: row.realm_id, tier_id: row.tier_id, squad: row.squad, enemy: row.enemy, rating_points: updatedRating.points, is_public: true }, 'run_id');
  let tournamentInfo: any = null;
  if (row.tournament_id) {
    const trow = await selectOne('tournaments', 'id=eq.' + row.tournament_id);
    if (trow) {
      const tstate: any = trow.state || {};
      if (outcome === 'victory') {
        tstate.squad = row.squad;
        tstate.fatigue = tstate.fatigue || {};
        tstate.fatigue[mvpLane.playerId] = Math.max(-0.06, (tstate.fatigue[mvpLane.playerId] || 0) - 0.03);
        const isFinal = trow.current_round >= 2;
        const patch: any = { state: tstate, updated_at: new Date().toISOString() };
        if (isFinal) patch.status = 'champion'; else patch.current_round = trow.current_round + 1;
        await updateRow('tournaments', 'id', trow.id, patch);
        if (isFinal) {
          bonusFlames = 5;
          const balC = await selectOne('flame_balances', 'player_id=eq.' + playerId);
          await insertRow('flame_balances', { player_id: playerId, balance: (balC?.balance || 0) + 5, updated_at: new Date().toISOString() }, 'player_id');
          await insertRow('flame_transactions', { player_id: playerId, delta: 5, reason: 'tournament-champion', run_id: row.id });
        }
        tournamentInfo = { status: patch.status || 'active', round: trow.current_round, complete: isFinal };
      } else {
        await updateRow('tournaments', 'id', trow.id, { status: 'eliminated', state: tstate, updated_at: new Date().toISOString() });
        tournamentInfo = { status: 'eliminated', round: trow.current_round, complete: true };
      }
    }
  }
  battle.tournament = tournamentInfo;
  let gauntletPatch: any = {};
  if (row.draft_state && row.draft_state.gauntlet) {
    const prevStreak = row.draft_state.gauntlet.streak || 0;
    const newStreak = outcome === 'victory' ? prevStreak + 1 : prevStreak;
    gauntletPatch = { gauntlet_streak: newStreak, draft_state: { ...row.draft_state, gauntlet: { streak: newStreak, multBonus: newStreak * 0.02 } } };
    battle.gauntlet = { streak: newStreak, multBonus: newStreak * 0.02, active: outcome === 'victory' };
  }
  await updateRow('runs', 'id', row.id, { status: 'complete', battle, ...gauntletPatch, outcome, wins, losses: lanes.length - wins, grade: battle.grade, perfect, points_delta: delta, completed_at: new Date().toISOString(), updated_at: new Date().toISOString() });
  return { battle, delta, flames: flames + bonusFlames, updatedRating };
}

function pointsFor(battle: any, tierId: string, mode: string) { let pts = battle.outcome === 'victory' ? 10 : 2; pts += battle.wins * 2; if (battle.perfect) pts += 25; if (battle.grade === 'S+') pts += 10; else if (battle.grade === 'A') pts += 5; if (battle.outcome === 'victory') { if (tierId === 'elite') pts += 5; if (tierId === 'warlord') pts += 12; if (battle.playerOvr < battle.enemyOvr) pts += 8; if (mode === 'blind') pts += 5; } return Math.max(0, pts); }
function flamesFor(battle: any, tierId: string) { let f = 0; if (battle.perfect) f += 3; if (battle.outcome === 'victory') f += 1; if (battle.outcome === 'victory' && tierId === 'warlord') f += 2; return f; }
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
function json(body: any, status = 200) { return new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } }); }
Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  try {
    const user = await authUser(req); if (!user) return json({ error: 'unauthorized' }, 401);
    const body = await req.json().catch(() => ({})); const action = body.action;
    const season = await ensureSeason(); const playerId = user.id;
    if (action === 'me') {
      const player = await ensurePlayer(playerId); const rating = await getRating(playerId, season.id);
      const flames = await selectOne('flame_balances', 'player_id=eq.' + playerId);
      return json({ player: { id: player.id, displayName: player.display_name, banner: player.banner, title: player.title, seal: player.seal || 'seal_brass', placementsDone: player.placements_done || 0, placementsWins: player.placements_wins || 0 }, rating, flames: flames?.balance ?? 0, rankTier: rankTier(rating.points) });
    }
    if (action === 'leaderboard') {
      const ratings = await db('ratings?season_id=eq.' + season.id + '&order=points.desc&limit=100');
      const ids = (ratings || []).map((r: any) => r.player_id); let names: Record<string, string> = {};
      if (ids.length) { const ps = await db('players?id=in.(' + ids.join(',') + ')&select=id,display_name'); for (const p of ps || []) names[p.id] = p.display_name; }
      return json({ season: season.slug, entries: (ratings || []).map((r: any, i: number) => ({ rank: i + 1, playerId: r.player_id, displayName: names[r.player_id] || 'Recruit', points: r.points, wins: r.wins, losses: r.losses, perfects: r.perfects })) });
    }
    if (action === 'ghosts') {
      let q = 'ghosts?is_public=eq.true&order=rating_points.desc&limit=' + (body.nearPoints != null ? '100' : '20'); if (body.realmId) q += '&realm_id=eq.' + encodeURIComponent(body.realmId);
      let ghosts = await db(q);
      if (body.nearPoints != null && Array.isArray(ghosts)) {
        const near = Number(body.nearPoints);
        ghosts = ghosts.slice().sort((a: any, b: any) => Math.abs((a.rating_points || 0) - near) - Math.abs((b.rating_points || 0) - near)).slice(0, 20);
      }
      return json({ ghosts });
    }
    if (action === 'create') {
      await ensurePlayer(playerId);
      const mode = body.mode === 'blind' ? 'blind' : 'scout';
      let realmId = body.realmId; let tierId = body.tierId || null; let seed = String(body.seed || '').trim() || randomSeed(); let dailyDate: string | null = null;
      if (body.daily) {
        dailyDate = todayUTC();
        const existing = await selectOne('daily_results', 'player_id=eq.' + playerId + '&date=eq.' + dailyDate);
        if (existing) return json({ error: 'daily already completed', dailyResult: existing }, 409);
        seed = 'DAILY-' + dailyDate.replaceAll('-', '');
        const ids = [...REALMS.keys()]; if (!realmId) realmId = ids[hashString(dailyDate) % ids.length];
        if (!tierId) { const d = new Date(dailyDate + 'T00:00:00Z'); const dayIndex = Math.floor(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) / 86400000); tierId = TIER_ORDER[dayIndex % TIER_ORDER.length]; }
      }
      let ghostRow: any = null;
      if (body.ghostId) {
        ghostRow = await selectOne('ghosts', 'id=eq.' + encodeURIComponent(body.ghostId) + '&is_public=eq.true');
        if (!ghostRow) return json({ error: 'ghost not found' }, 404);
        realmId = ghostRow.realm_id; tierId = ghostRow.tier_id;
      }
      const realm = REALMS.get(realmId); if (!realm) return json({ error: 'unknown realm' }, 400);
      if (!tierId || !TIERS.has(tierId)) tierId = createRng(seed + ':tier').weighted(TIER_ORDER.map((id: string) => ({ value: id, weight: TIERS.get(id).weight })));
      const tier = TIERS.get(tierId);
      let enemy: any;
      if (ghostRow) {
        const gtier = TIERS.get(ghostRow.tier_id);
        enemy = (ghostRow.squad || []).map((a: any) => { const ch = findChar(realm, a.charId); const scaled = scaleStats(ch, gtier.mult * RANKED_BOOST * (realm.enemyScale || 1)); return { id: ch.id, role: a.role, rarity: ch.rarity, off: scaled.off, def: scaled.def, spd: scaled.spd, utl: scaled.utl, bonus: ch.bonus, ovr: calcOvr(scaled) }; });
      } else {
        enemy = rollEnemy(realm, tier, createRng(seed + ':enemy:v1'));
      }
      const state: any = { round: 1, rerollsLeft: 1, rerollCount: 0, usedIds: [], squad: {}, selected: null, phase: 'draft', offers: [], blockedArchetype: null, counterDrafted: false, ghostId: ghostRow ? ghostRow.id : null };
      state.blockedArchetype = pickBlockedArchetype(realm, [], new Set(), createRng(seed + ':block:1'));
      state.offers = makeOffers(realm, ROLES.slice(), new Set(), createRng(seed + ':offers:1:0'), new Set(), state.blockedArchetype).map((c: any) => c.id);
      const row = await insertRow('runs', { player_id: playerId, season_id: season.id, seed, realm_id: realmId, mode, tier_id: tierId, tier_mult: tier.mult * RANKED_BOOST, rules_version: 1, status: 'draft', enemy, draft_state: state, daily_date: dailyDate });
      return json({ run: publicRun(row) });
    }
    if (action === 'act') {
      const row = await selectOne('runs', 'id=eq.' + encodeURIComponent(body.runId) + '&player_id=eq.' + playerId);
      if (!row) return json({ error: 'run not found' }, 404);
      if (row.status !== 'draft') return json({ error: 'run is not in draft' }, 409);
      const realm = REALMS.get(row.realm_id); const st: any = row.draft_state || {};
      const usedIds = new Set<string>(st.usedIds || []); const squad: Record<string, any> = st.squad || {};
      const decisions: any[] = Array.isArray(row.decisions) ? row.decisions : []; const type = body.type;
      if (type === 'abandon') { const updated = await updateRow('runs', 'id', row.id, { status: 'abandoned', updated_at: new Date().toISOString() }); return json({ run: publicRun(updated) }); }
      if (type === 'reroll') {
        if ((st.rerollsLeft ?? 1) <= 0) return json({ error: 'no rerolls left' }, 400);
        st.rerollsLeft -= 1; st.rerollCount = (st.rerollCount || 0) + 1; st.selected = null;
        const prev = new Set<string>(st.offers || []); const openRoles = ROLES.filter((r: string) => !squad[r]);
        st.offers = makeOffers(realm, openRoles, usedIds, createRng(row.seed + ':offers:' + st.round + ':' + st.rerollCount), prev, st.blockedArchetype || null).map((c: any) => c.id);
        decisions.push({ type: 'reroll', round: st.round });
      } else if (type === 'select') {
        const idx = Number(body.offerIndex); if (!Number.isInteger(idx) || idx < 0 || idx >= (st.offers || []).length) return json({ error: 'bad offer index' }, 400); st.selected = idx;
      } else if (type === 'clear') { st.selected = null; }
      else if (type === 'assign') {
        const role = body.role; if (ROLES.indexOf(role) === -1) return json({ error: 'unknown role' }, 400);
        if (squad[role]) return json({ error: 'slot already filled' }, 400);
        if (st.selected == null) return json({ error: 'select an offer first' }, 400);
        const ch = findChar(realm, (st.offers || [])[st.selected]); if (!ch) return json({ error: 'offer not found' }, 400);
        const fit = fitFor(ch.role, role); squad[role] = { charId: ch.id, fitKey: fit.key, fitValue: fit.value }; usedIds.add(ch.id);
        decisions.push({ type: 'assign', role, charId: ch.id, round: st.round }); st.selected = null;
        const lockedCount = ROLES.filter((r: string) => squad[r]).length;
        if (row.mode === 'blind' && !st.counterDrafted && lockedCount === 3) {
          const counterMult = Number(row.tier_mult) * (realm.enemyScale || 1) * 1.02;
          const enemyIds = new Set((row.enemy || []).map((e: any) => e.id));
          for (const r of ROLES) {
            if (!squad[r]) continue;
            let best: any = null;
            for (const v of realm.villains) {
              if (v.role !== r || enemyIds.has(v.id)) continue;
              const scaled = scaleStats(v, counterMult);
              const cand = { ...v, ...scaled, ovr: calcOvr(scaled) };
              if (!best || cand.ovr > best.ovr) best = cand;
            }
            if (best) { const idx = (row.enemy || []).findIndex((e: any) => e.role === r); if (idx >= 0) row.enemy[idx] = { id: best.id, role: best.role, rarity: best.rarity, off: best.off, def: best.def, spd: best.spd, utl: best.utl, bonus: best.bonus, ovr: best.ovr }; }
          }
          st.counterDrafted = true;
          decisions.push({ type: 'counter-draft', round: st.round });
        }
        if (ROLES.every((r: string) => squad[r])) { st.phase = 'ready'; st.offers = []; }
        else { st.round = (st.round || 1) + 1; const squadChars = ROLES.filter((r: string) => squad[r]).map((r: string) => findChar(realm, squad[r].charId)); st.blockedArchetype = pickBlockedArchetype(realm, squadChars, usedIds, createRng(row.seed + ':block:' + st.round)); const openRoles = ROLES.filter((r: string) => !squad[r]); st.offers = makeOffers(realm, openRoles, usedIds, createRng(row.seed + ':offers:' + st.round + ':' + (st.rerollCount || 0)), new Set(), st.blockedArchetype).map((c: any) => c.id); }
      } else return json({ error: 'unknown act type' }, 400);
      st.squad = squad; st.usedIds = [...usedIds];
      const squadArr = ROLES.filter((r: string) => squad[r]).map((r: string) => ({ role: r, ...squad[r] }));
      const updated = await updateRow('runs', 'id', row.id, { draft_state: st, squad: squadArr, enemy: row.enemy, decisions, updated_at: new Date().toISOString() });
      return json({ run: publicRun(updated) });
    }
    if (action === 'battle-start' || action === 'decision' || action === 'lane' || action === 'complete') {
      const row = await selectOne('runs', 'id=eq.' + encodeURIComponent(body.runId) + '&player_id=eq.' + playerId);
      if (!row) return json({ error: 'run not found' }, 404);
      const st: any = row.draft_state || {};
      const squadByRole: Record<string, any> = st.squad || {};
      if (action === 'battle-start') {
        if (!ROLES.every((r: string) => squadByRole[r])) return json({ error: 'squad incomplete' }, 400);
        if (!row.battle || row.battle.version !== 2 || row.battle.done) {
          const state = initBattleState(row, squadByRole);
          await updateRow('runs', 'id', row.id, { battle: state, updated_at: new Date().toISOString() });
          return json({ battleState: publicBattleState(state) });
        }
        return json({ battleState: publicBattleState(row.battle) });
      }
      if (row.status === 'complete') return json({ battle: row.battle, pointsDelta: row.points_delta, flamesEarned: 0, alreadyComplete: true, rating: await getRating(playerId, season.id) });
      if (row.status !== 'draft') return json({ error: 'run is not completable' }, 409);
      if (!ROLES.every((r: string) => squadByRole[r])) return json({ error: 'squad incomplete' }, 400);
      let state: any = row.battle && row.battle.version === 2 ? row.battle : initBattleState(row, squadByRole);
      const ctx = laneContext(row, squadByRole);
      if (action === 'decision') {
        const dtype = body.type;
        if (dtype === 'rally') { if ((state.momentum || 0) < 1) return json({ error: 'no momentum' }, 400); state.momentum -= 1; state.pendingRally = (state.pendingRally || 0) + 0.05; state.decisions = [...(state.decisions || []), { type: 'rally', lane: state.nextIndex }]; }
        else if (dtype === 'signature') { if (state.signatureUsed) return json({ error: 'signature already used' }, 400); state.signatureUsed = true; state.pendingSig = true; state.decisions = [...(state.decisions || []), { type: 'signature', lane: state.nextIndex }]; }
        else if (dtype === 'pivot') { if ((state.momentum || 0) < 1) return json({ error: 'no momentum' }, 400); if (state.nextIndex + 1 >= ROLES.length) return json({ error: 'no lane to pivot' }, 400); state.momentum -= 1; const t = state.targets[state.nextIndex]; state.targets[state.nextIndex] = state.targets[state.nextIndex + 1]; state.targets[state.nextIndex + 1] = t; state.decisions = [...(state.decisions || []), { type: 'pivot', lane: state.nextIndex }]; }
        else return json({ error: 'unknown decision' }, 400);
        await updateRow('runs', 'id', row.id, { battle: state, updated_at: new Date().toISOString() });
        return json({ battleState: publicBattleState(state) });
      }
      if (action === 'lane') {
        if (state.done) return json({ battleState: publicBattleState(state), battle: state.finalBattle });
        resolveOneLane(row, ctx, state);
        if (state.nextIndex >= ROLES.length) {
          const fin = await finalizeRun(row, season.id, playerId, state.resolved, ctx);
          state.done = true; state.finalBattle = fin.battle;
          return json({ battleState: publicBattleState(state), battle: fin.battle, pointsDelta: fin.delta, flamesEarned: fin.flames, rating: fin.updatedRating, rankTier: rankTier(fin.updatedRating.points) });
        }
        await updateRow('runs', 'id', row.id, { battle: state, updated_at: new Date().toISOString() });
        return json({ battleState: publicBattleState(state) });
      }
      // complete: resolve all remaining lanes, then finalize
      while (state.nextIndex < ROLES.length) resolveOneLane(row, ctx, state);
      const fin2 = await finalizeRun(row, season.id, playerId, state.resolved, ctx);
      state.done = true; state.finalBattle = fin2.battle;
      return json({ battle: fin2.battle, battleState: publicBattleState(state), pointsDelta: fin2.delta, flamesEarned: fin2.flames, rating: fin2.updatedRating, rankTier: rankTier(fin2.updatedRating.points) });
    }

    if (action === 'cosmetics') {
      const player = await ensurePlayer(playerId);
      const catalog = await db('cosmetics_catalog?order=flame_cost.asc');
      const ownedRows = await db('cosmetics_owned?player_id=eq.' + playerId);
      const bal = await selectOne('flame_balances', 'player_id=eq.' + playerId);
      return json({ catalog, owned: (ownedRows || []).map((r: any) => r.cosmetic_id), balance: bal?.balance ?? 0, equipped: { banner: player.banner, title: player.title, seal: player.seal || 'seal_brass' } });
    }
    if (action === 'buy-cosmetic') {
      await ensurePlayer(playerId);
      const cosmeticId = String(body.cosmeticId || '');
      const item = await selectOne('cosmetics_catalog', 'id=eq.' + encodeURIComponent(cosmeticId));
      if (!item) return json({ error: 'unknown cosmetic' }, 404);
      const owned = await selectOne('cosmetics_owned', 'player_id=eq.' + playerId + '&cosmetic_id=eq.' + encodeURIComponent(cosmeticId));
      if (owned) return json({ error: 'already owned' }, 400);
      const bal = await selectOne('flame_balances', 'player_id=eq.' + playerId);
      const balance = bal?.balance || 0;
      if (balance < item.flame_cost) return json({ error: 'not enough flames' }, 400);
      const newBal = balance - item.flame_cost;
      await insertRow('flame_balances', { player_id: playerId, balance: newBal, updated_at: new Date().toISOString() }, 'player_id');
      await insertRow('flame_transactions', { player_id: playerId, delta: -item.flame_cost, reason: 'cosmetic:' + cosmeticId });
      await insertRow('cosmetics_owned', { player_id: playerId, cosmetic_id: cosmeticId }, 'player_id,cosmetic_id');
      return json({ balance: newBal, owned: cosmeticId });
    }
    if (action === 'equip') {
      await ensurePlayer(playerId);
      const kind = String(body.kind || ''); const cosmeticId = String(body.cosmeticId || '');
      const colMap: Record<string, string> = { banner: 'banner', title: 'title', seal: 'seal' };
      if (!colMap[kind]) return json({ error: 'unknown kind' }, 400);
      const owned = await selectOne('cosmetics_owned', 'player_id=eq.' + playerId + '&cosmetic_id=eq.' + encodeURIComponent(cosmeticId));
      if (!owned) return json({ error: 'not owned' }, 400);
      const patch: any = {}; patch[colMap[kind]] = cosmeticId; patch.updated_at = new Date().toISOString();
      const updated = await updateRow('players', 'id', playerId, patch);
      return json({ player: { id: updated.id, displayName: updated.display_name, banner: updated.banner, title: updated.title, seal: updated.seal } });
    }
    if (action === 'collection') {
      await ensurePlayer(playerId);
      const rows = await db('runs?player_id=eq.' + playerId + '&status=eq.complete&select=squad,outcome,realm_id&limit=1000');
      const perChar: Record<string, { played: number; wins: number }> = {};
      for (const r of rows || []) {
        for (const a of r.squad || []) {
          const e = (perChar[a.charId] ||= { played: 0, wins: 0 });
          e.played += 1;
          if (r.outcome === 'victory') e.wins += 1;
        }
      }
      let seen = 0; let mastered = 0;
      const perRealm: Record<string, any> = {};
      for (const [rid, realm] of REALMS) {
        let rs = 0; let rm = 0;
        for (const c of [...realm.warriors, ...realm.villains]) {
          const e = perChar[c.id];
          if (e) { rs += 1; if (e.wins >= 3) rm += 1; }
        }
        perRealm[rid] = { seen: rs, mastered: rm, total: realm.warriors.length + realm.villains.length };
      }
      for (const e of Object.values(perChar)) { seen += 1; if (e.wins >= 3) mastered += 1; }
      return json({ seen, mastered, total: 138, perChar, perRealm });
    }
    if (action === 'tournament-create') {
      await ensurePlayer(playerId);
      const realmId = body.realmId; const realm = REALMS.get(realmId);
      if (!realm) return json({ error: 'unknown realm' }, 400);
      const mode = body.mode === 'blind' ? 'blind' : 'scout';
      const tournament = await insertRow('tournaments', { player_id: playerId, realm_id: realmId });
      const seed = randomSeed();
      const tier = TIERS.get('skirmish');
      const enemy = rollEnemy(realm, tier, createRng(seed + ':enemy:v1'));
      const state: any = { round: 1, rerollsLeft: 1, rerollCount: 0, usedIds: [], squad: {}, selected: null, phase: 'draft', offers: [], blockedArchetype: null, counterDrafted: false, fatigue: {} };
      state.blockedArchetype = pickBlockedArchetype(realm, [], new Set(), createRng(seed + ':block:1'));
      state.offers = makeOffers(realm, ROLES.slice(), new Set(), createRng(seed + ':offers:1:0'), new Set(), state.blockedArchetype).map((c: any) => c.id);
      const row = await insertRow('runs', { player_id: playerId, season_id: season.id, seed, realm_id: realmId, mode, tier_id: 'skirmish', tier_mult: tier.mult * RANKED_BOOST, rules_version: 2, status: 'draft', enemy, draft_state: state, tournament_id: tournament.id });
      return json({ tournament, run: publicRun(row) });
    }
    if (action === 'tournament-next') {
      const trow = await selectOne('tournaments', 'id=eq.' + encodeURIComponent(body.tournamentId) + '&player_id=eq.' + playerId);
      if (!trow) return json({ error: 'tournament not found' }, 404);
      if (trow.status !== 'active') return json({ error: 'tournament is not active' }, 409);
      const tstate: any = trow.state || {};
      if (!tstate.squad) return json({ error: 'no locked squad yet' }, 400);
      const realm = REALMS.get(trow.realm_id);
      const round = trow.current_round;
      const tierId = (trow.tier_path || [])[round] || 'warlord';
      const tier = TIERS.get(tierId);
      const effMult = tier.mult * (1 + 0.02 * round);
      const seed = randomSeed();
      const enemy = rollEnemy(realm, { mult: effMult }, createRng(seed + ':enemy:v1'));
      const squadMap: Record<string, any> = {};
      for (const a of tstate.squad) squadMap[a.role] = { charId: a.charId, fitKey: a.fitKey, fitValue: a.fitValue };
      const state: any = { round: 5, rerollsLeft: 0, rerollCount: 0, usedIds: tstate.squad.map((a: any) => a.charId), squad: squadMap, selected: null, phase: 'ready', offers: [], blockedArchetype: null, counterDrafted: false, fatigue: tstate.fatigue || {}, tournamentRound: round };
      const row = await insertRow('runs', { player_id: playerId, season_id: season.id, seed, realm_id: trow.realm_id, mode: 'scout', tier_id: tierId, tier_mult: effMult * RANKED_BOOST, rules_version: 2, status: 'draft', enemy, draft_state: state, squad: tstate.squad, tournament_id: trow.id });
      return json({ tournament: trow, run: publicRun(row) });
    }
    if (action === 'gauntlet-create') {
      await ensurePlayer(playerId);
      const realmId = body.realmId; const realm = REALMS.get(realmId);
      if (!realm) return json({ error: 'unknown realm' }, 400);
      const mode = body.mode === 'blind' ? 'blind' : 'scout';
      const seed = randomSeed();
      const tier = TIERS.get('warlord');
      const enemy = rollEnemy(realm, tier, createRng(seed + ':enemy:v1'));
      const state: any = { round: 1, rerollsLeft: 1, rerollCount: 0, usedIds: [], squad: {}, selected: null, phase: 'draft', offers: [], blockedArchetype: null, counterDrafted: false, gauntlet: { streak: 0, multBonus: 0 } };
      state.blockedArchetype = pickBlockedArchetype(realm, [], new Set(), createRng(seed + ':block:1'));
      state.offers = makeOffers(realm, ROLES.slice(), new Set(), createRng(seed + ':offers:1:0'), new Set(), state.blockedArchetype).map((c: any) => c.id);
      const row = await insertRow('runs', { player_id: playerId, season_id: season.id, seed, realm_id: realmId, mode, tier_id: 'warlord', tier_mult: tier.mult * RANKED_BOOST, rules_version: 2, status: 'draft', enemy, draft_state: state });
      return json({ run: publicRun(row) });
    }
    if (action === 'gauntlet-next') {
      const prev = await selectOne('runs', 'id=eq.' + encodeURIComponent(body.runId) + '&player_id=eq.' + playerId);
      if (!prev) return json({ error: 'run not found' }, 404);
      if (prev.status !== 'complete' || prev.outcome !== 'victory' || !(prev.draft_state && prev.draft_state.gauntlet)) return json({ error: 'gauntlet run is not continuable' }, 409);
      const realm = REALMS.get(prev.realm_id);
      const streak = prev.gauntlet_streak || 0;
      const bonus = streak * 0.02;
      const effMult = TIERS.get('warlord').mult * (1 + bonus);
      const seed = randomSeed();
      const enemy = rollEnemy(realm, { mult: effMult }, createRng(seed + ':enemy:v1'));
      const squadMap: Record<string, any> = (prev.draft_state.squad || {});
      const state: any = { round: 5, rerollsLeft: 0, rerollCount: 0, usedIds: Object.values(squadMap).map((s: any) => s.charId), squad: squadMap, selected: null, phase: 'ready', offers: [], blockedArchetype: null, counterDrafted: false, gauntlet: { streak, multBonus: bonus }, fatigue: {} };
      const row = await insertRow('runs', { player_id: playerId, season_id: season.id, seed, realm_id: prev.realm_id, mode: prev.mode, tier_id: 'warlord', tier_mult: effMult * RANKED_BOOST, rules_version: 2, status: 'draft', enemy, draft_state: state, squad: prev.squad, gauntlet_streak: streak });
      return json({ run: publicRun(row) });
    }

    if (action === 'daily-status') {
      await ensurePlayer(playerId);
      const rows = await db('daily_results?player_id=eq.' + playerId + '&order=date.desc&limit=400&select=date');
      const dates = new Set((rows || []).map((r: any) => r.date));
      const fmt = (d: Date) => d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
      const cursor = new Date();
      if (!dates.has(fmt(cursor))) cursor.setUTCDate(cursor.getUTCDate() - 1);
      let streak = 0;
      while (dates.has(fmt(cursor))) { streak++; cursor.setUTCDate(cursor.getUTCDate() - 1); }
      return json({ streak, todayDone: dates.has(todayUTC()), total: dates.size });
    }
    if (action === 'season-claim') {
      await ensurePlayer(playerId);
      const now = new Date();
      const prevDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
      const prevSlug = prevDate.getUTCFullYear() + '-' + String(prevDate.getUTCMonth() + 1).padStart(2, '0');
      const prev = await selectOne('seasons', 'slug=eq.' + prevSlug);
      if (!prev) return json({ granted: [], previousSeason: prevSlug, previousPoints: 0 });
      const rating = await selectOne('ratings', 'player_id=eq.' + playerId + '&season_id=eq.' + prev.id);
      if (!rating) return json({ granted: [], previousSeason: prev.slug, previousPoints: 0 });
      const wanted: string[] = [];
      if ((rating.points || 0) >= 1000) wanted.push('title_warlord_breaker');
      if ((rating.perfects || 0) >= 1) wanted.push('title_flawless');
      if ((rating.points || 0) >= 1800) wanted.push('banner_gilded');
      const granted: string[] = [];
      for (const cid of wanted) {
        const owned = await selectOne('cosmetics_owned', 'player_id=eq.' + playerId + '&cosmetic_id=eq.' + encodeURIComponent(cid));
        if (!owned) { await insertRow('cosmetics_owned', { player_id: playerId, cosmetic_id: cid }, 'player_id,cosmetic_id'); granted.push(cid); }
      }
      return json({ granted, previousSeason: prev.slug, previousPoints: rating.points });
    }
    if (action === 'gauntlet-board') {
      const rows = await db('runs?gauntlet_streak=gt.0&order=gauntlet_streak.desc&limit=100&select=player_id,gauntlet_streak,realm_id');
      const seenP = new Set<string>(); const best: any[] = [];
      for (const r of rows || []) { if (seenP.has(r.player_id)) continue; seenP.add(r.player_id); best.push(r); if (best.length >= 20) break; }
      let names: Record<string, string> = {};
      const ids = best.map((r: any) => r.player_id);
      if (ids.length) { const ps = await db('players?id=in.(' + ids.join(',') + ')&select=id,display_name'); for (const p of ps || []) names[p.id] = p.display_name; }
      return json({ entries: best.map((r: any, i: number) => ({ rank: i + 1, playerId: r.player_id, displayName: names[r.player_id] || 'Recruit', streak: r.gauntlet_streak, realmId: r.realm_id })) });
    }

    return json({ error: 'unknown action' }, 400);
  } catch (err: any) { return json({ error: String(err?.message || err) }, 500); }
});
