# Playtest: tower-floors (2026-12-03)

do floors keep changing in the Tower after newStage skips stair targets

6 seeds per setting (1–6), to level 160, with `tools/playtest.py` (simulation mode, `src/dev/sim.js`).

Settings:

- **active**: `god=active`

Each cell: median (min–max) over the seeds. Hours are play time in the game.

## Pace: hours played to reach each level

| setting | runs | hours | h25 | h50 | h100 | h150 | h200 |
|---|---|---|---|---|---|---|---|
| active | 6 | 2000 (5.86–2000) | 0.93 (0.92–0.94) | 1.86 (1.8–2.01) | 3.68 (3.64–3.79) | 5.56 (5.56–5.56) | – |

## What happened on the way

| setting | runs | kills | bossKills | falls | selfRevives | godTouches | godHeals | freezes | zoneChanges | faith | gold |
|---|---|---|---|---|---|---|---|---|---|---|---|
| active | 6 | 180 (23–425) | 1.5 (0–6) | 7 (2–23) | 0 (0–0) | 7 (2–23) | 82 (35–237) | 0 (0–0) | 188 (24–384) | 141k (2043–350k) | 3576 (224–43k) |

## Belief

| setting | runs | beliefEnd | firstDoubter | firstAtheist | backToBeliever | h_devout | h_believer | h_doubter | h_atheist |
|---|---|---|---|---|---|---|---|---|---|
| active | 6 | 20 (20–100) | – | – | 1 (0–1) | 3.21 (0.95–5.71) | 1997 (0.22–1999) | 0 (0–0) | 0 (0–0) |

Level at the end: **active**: believer 5, devout 1. *firstDoubter* / *firstAtheist*: the wizard's level when he first became one (empty: never); *backToBeliever*: times he climbed back to Believer; *h_*: hours of play at each level.

## Achievements earned (share of runs)

| achievement | active |
|---|---|
| logro_mercy | 100% |
| logro_lvl2 | 100% |
| logro_primeraderrotaporboss | 100% |
| logro_ultimocapricor | 50% |
| logro_primerbossderrotado | 50% |
| logro_tocado | 50% |
| logro_hydramystery | 50% |
| logro_attack500 | 50% |
| logro_attack1000 | 50% |
| logro_killedbychicken | 33% |
| logro_vistoaguilaencueva | 16% |
| logro_level140 | 16% |

*kills* include rare enemies; *freezes* are the v1 guardian freeze above level 190 (the game would stop until a reload; the simulation goes on). Every run is in `runs.csv`.
