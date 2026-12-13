# RIFTBOUND

**Draft five. Face five. Go 5-0.**

RIFTBOUND is a five-on-five draft roguelite built around a single obsession: turn five picks into a perfect record. Choose one of six battlefields, draft a squad of public-domain legends from myth, folklore, history and classic literature, then break a five-villain kill squad lane by lane. Win three lanes to survive — win all five to etch a flawless 5-0.

> *Every offer is a gamble. Every lane is a duel.*

## The War Room

| Realm | Flavor |
| --- | --- |
| **Neon Verge** | Gaslight, chrome, and a city that never sleeps |
| **Ashen Blade** | Oaths are steel. Power is a promise. |
| **Godfall** | When gods bleed, mortals draft the aftermath |
| **Umbral Court** | The candles are lit. The court is hungry. |
| **Starfall Frontier** | The void does not negotiate |
| **Wildroot** | The forest remembers every oath |

Each realm fields **15 warriors + 8 villains** (90 + 48 = 138 fighters total), every one with a real public-domain portrait or period illustration, a dossier history, strengths, weaknesses, and rivals.

## How to play

1. **Pick a realm** — your legends and your enemies both come from its roster.
2. **Choose your mode** — *Scout* shows enemy intel while you draft; *Blind* hides it until the reveal.
3. **Draft five** — three offers per round. Assign each legend to a role slot (Perfect fit 100% · Flex 88% · Off-role 70%). One free re-spin per run. Watch for the enemy **archetype block** each round.
4. **Win five lanes** — each role duels its opposite. First to three lanes wins the battle; five is the perfect record.

Runs take **2–3 minutes**. Optional modes extend the war: **Tournament** brackets (same squad, escalating tiers, MVP fatigue), **Endless Gauntlet** streaks, and **ghost challenges** against published squads.

## Online ranked (server-authoritative)

Ranked play runs on Supabase — the server deals every offer, validates every pick, and settles every duel, so results are tamper-proof.

- **Guest accounts** — one click, no email; progress lives server-side.
- **Placements** — first 5 ranked runs are placements at double points.
- **Ranked ladder** — performance points (grade, tier, margin, perfect and underdog bonuses), monthly seasons with soft resets and cosmetic season rewards.
- **Live battles (v2)** — lanes resolve one by one on independent RNG streams at ±3% variance. Win a lane, bank **Momentum**, and spend it between duels to **Rally** (+5%), **Pivot** (swap fighters), or fire a **Signature** (+9%, once per battle). At 2–2 the fifth lane is sudden death.
- **Daily Rift** — a new server-seeded run every day, with streaks.
- **Perfect Flames** — earned from wins and perfects (a 4–1 “Heartbreaker” grants a pity flame); spend on banners, titles, and seals. Cosmetic only — never power.
- **Ghost rivals** — every victory publishes your squad as a ghost others can challenge; matchmaking surfaces ghosts near your rating.
- **Collection mastery** — track all 138 legends from *seen* to *mastered* (win 3 squads fielding them).

Offline casual play remains fully available with no account and no network.

## Balance targets

Simulated with greedy draft policies (`scripts/balance-sim.js`, `scripts/balance-ranked-sim.js`):

| Tier | Casual win / perfect | Ranked win / perfect |
| --- | --- | --- |
| Skirmish | ~89% / ~11% | ~90% / ~13% |
| Elite | ~68% / ~3% | ~65% / ~3% |
| Warlord | ~39% / ~0.3% | ~46% / ~0.7% |

Base multipliers ×0.98 / ×1.03 / ×1.08; ranked applies a ×1.04 server-side boost. Rules are versioned (`rulesVersion`) so seeds and ghosts replay identically forever.

## Tech stack

- **Frontend:** vanilla HTML/CSS/JS, no build step. War Room design system (aged-map parchment, iron chrome, wax-seal red, brass rivets) in `app/styles.css`.
- **Simulation core:** `app/js/sim-core.js` — pure, environment-agnostic battle math shared by client and server (per-lane RNG streams, rivalry bonuses, formation rules).
- **Backend:** Supabase (Postgres + Auth + Edge Functions in Deno). Functions: `rift-run` (JWT-protected, authoritative runs/battles/rankings/flames/tournaments/daily/ghosts) and `rift-guest` (public guest provisioning, rate-limited).
- **Data:** `shared/gamedata.json` is generated from `app/js/data.js`; `shared/gamedata.compact.json` is the slim dataset embedded in the Edge Function.

## Project structure

```
app/
  index.html            shell + header/footer + dialog
  styles.css            War Room design system
  assets/portraits/     138 characters × 3 sizes (WebP, local only)
  js/
    data.js             realms, roster, tiers, rivalries, bios, credits
    rng.js              seeded RNG (client)
    sim-core.js         shared pure battle math (client + server parity)
    game.js             draft/battle engine (offline v1 + v2 hooks)
    storage.js          local progress (offline mode)
    supabase-config.js  project URL + publishable key
    api.js              guest session, refresh, function client
    ui.js               screens: home, setup, draft, battle, results, codex, details
scripts/
  build-shared-data.js  data.js → shared/gamedata.json
  build-compact-data.js gamedata.json → compact server dataset
  balance-sim.js        casual Monte-Carlo (target bands)
  balance-ranked-sim.js ranked v2 Monte-Carlo with decision policy
  sim-core-test.js      parity/unit tests for the sim core
shared/                 generated datasets consumed by the server
supabase/functions/
  rift-run/             authoritative game API
  rift-guest/           guest account provisioning
```

## Run it locally

No install or build step for the app itself (Node 18+ only needed for the scripts):

```bash
# serve the game
python -m http.server 8000 --directory app
# …or: npx serve app
```

Then open <http://localhost:8000/>. Online features talk to the hosted Supabase project configured in `app/js/supabase-config.js`; with no network the game gracefully falls back to offline casual play.

Developer scripts:

```bash
node scripts/build-shared-data.js    # regenerate shared/gamedata.json
node scripts/build-compact-data.js   # regenerate compact server dataset
node scripts/sim-core-test.js        # sim parity/unit checks
node scripts/balance-sim.js          # casual balance report (--runs=N, --mults=a,b,c)
node scripts/balance-ranked-sim.js   # ranked v2 balance report
```

## Content & licensing

Every fighter is drawn from public-domain myth, folklore, history, or classic literature. Portraits are PD/CC0 paintings, engravings, manuscripts, photographs, statues, and book illustrations sourced from Wikimedia Commons and museum open-access collections — each credited in `data.js` (`imageCredit` / `imageSource` / `imageLicense`) and shown in the Details panel. No licensed costumes, film designs, or actor likenesses (the three Dracula-associated exceptions are public-domain 1931 film frames and an 1891 painting, labeled as such in their alt text). Images are intentionally regular/modest: clothed portraits, busts, and scenes.

## Status

Phases 0–4B shipped: shared sim core → online foundation → skill-first v2 battles with retuned tiers → retention loops (daily, tournament, gauntlet, ghosts, flames, mastery) → polish/integrity (placements, leaderboard + gauntlet boards, season claims, daily streaks, rating-matched ghosts, guest rate-limiting).

*Draft five. Face five. Go 5-0. The rift is open.*
