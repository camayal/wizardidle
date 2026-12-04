# Stats: names and what is left

**Built:** the stats module (`src/stats.js`), simulation mode (`?sim=1`), god bots, the runner `tools/playtest.py` (how they work: MAP.md), the per-level history (`state.history`) and the curated Stats and Records pages (lines hidden while at none). This file keeps the naming scheme for new features and what is left. Trimmed 2026-12-03; the full build plan is archived as completed_STATS.

## Decisions (2026-11-12, by the author)

| Question | Decision |
|---|---|
| Where the tools live | **In the repo:** `?sim=1` ships with the site (off unless asked for), the runner in `tools/`, results in `docs/playtests/` |
| What the player sees | **A curated Stats page plus a Records page** (bests, firsts, lifetime numbers); the rest stays hidden for achievements, quests and playtests |
| Names | **One dotted scheme by area** (`faith.*`, `combat.*`, `prof.*`, `dice.*`, `explore.*`, `quest.*`, `world.*`). Old saves don't matter during dev: no migration |
| How sure a playtest is | **10 seeds per setting, from level 1 to 200** |

## Four kinds of stat

| Kind | Call | Stored as | Example |
|---|---|---|---|
| **Counter** | `stat.count("kill.corrupted")` | a number | corrupted enemies killed |
| **Total** | `stat.add("gold.fromEnemies", 120)` | a number | gold earned from kills |
| **Record** | `stat.max("combat.biggestHit", 940)` / `stat.min(...)` | `{ value, lvl, age, date }` | biggest hit, lowest faith |
| **First** | `stat.first("boss.firstKill")` | `{ lvl, age, date, playTimeMs }`, written once | first boss, first death |

Every stat counts per wizard (`state.stats`) and per world (`world.stats`).

## Left to do

1. **Achievements written as data:** `{ id, stat: "dice.won", atLeast: 50 }`, checked whenever that stat changes. Not built: achievements are still hand-coded in the game code (dev, 2026-12-03). The 13 placeholder achievements and the quest achievements (QUEST_ACHIEVEMENTS.md) would get their triggers this way. Every new achievement goes to the author for approval.
2. **Stats the next features add** (named in their plans): professions (gathered, crafted, failed, used, sold, bought per item; blessings; trainer meetings: PROFESSIONS.md), scene spells (`combat.superCritic`, `god.critic.<spell>`: SCENE_SPELLS.md), rare filling scenes (`explore.rareScenes`: SCENES.md).
3. **A chart on the stats scroll** from the per-level history (an idea, not decided).
4. **Run time:** if 10 seeds × level 200 is too slow, the runner can run several browser windows at once.
