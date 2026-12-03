# Playtest: stuck-check (2026-12-03)

after the pauseToggle guard: does any seed still freeze

8 seeds per setting (1–8), to level 200, with `tools/playtest.py` (simulation mode, `src/dev/sim.js`).

Settings:

- **active**: `god=active`
- **idle**: `god=idle`

Each cell: median (min–max) over the seeds. Hours are play time in the game.

## Pace: hours played to reach each level

| setting | runs | hours | h25 | h50 | h100 | h150 | h200 |
|---|---|---|---|---|---|---|---|
| active | 8 | 7.24 (6.51–7.65) | 0.935 (0.75–1.24) | 1.94 (1.63–2.19) | 3.7 (3.21–4.14) | 5.54 (4.88–5.96) | 7.24 (6.51–7.65) |
| idle | 8 | 12.8 (8.86–13.8) | 1.76 (1.33–1.96) | 3.14 (2.51–3.84) | 6.04 (4.74–6.84) | 9.44 (6.73–10.3) | 12.8 (8.86–13.8) |

## What happened on the way

| setting | runs | kills | bossKills | falls | selfRevives | godTouches | godHeals | freezes | zoneChanges | faith | gold |
|---|---|---|---|---|---|---|---|---|---|---|---|
| active | 8 | 538 (478–611) | 6 (2–9) | 25.5 (17–36) | 0 (0–0) | 25.5 (17–36) | 202 (129–472) | 0 (0–0) | 502 (484–683) | 448k (438k–448k) | 7437 (996–69k) |
| idle | 8 | 564 (420–746) | 2.5 (1–7) | 154 (91–181) | 154 (91–181) | 0 (0–0) | 0 (0–0) | 0 (0–0) | 500 (477–999) | 448k (429k–448k) | 70k (23k–175k) |

## Belief

| setting | runs | beliefEnd | firstDoubter | firstAtheist | backToBeliever | h_devout | h_believer | h_doubter | h_atheist |
|---|---|---|---|---|---|---|---|---|---|
| active | 8 | 97 (88.3–100) | – | – | 0 (0–0) | 7.12 (6.23–7.52) | 0.145 (0.08–0.28) | 0 (0–0) | 0 (0–0) |
| idle | 8 | 1 (-2–9.5) | 2 (1–4) | – | 15.5 (10–21) | 0 (0–0) | 2.12 (1.43–2.5) | 10.8 (7.43–11.6) | 0 (0–0) |

Level at the end: **active**: devout 8; **idle**: believer 2, doubter 6. *firstDoubter* / *firstAtheist*: the wizard's level when he first became one (empty: never); *backToBeliever*: times he climbed back to Believer; *h_*: hours of play at each level.

## Achievements earned (share of runs)

| achievement | active | idle |
|---|---|---|
| logro_lvl2 | 100% | 100% |
| logro_ultimocapricor | 100% | 100% |
| logro_primeraderrotaporboss | 100% | 100% |
| logro_attack500 | 100% | 100% |
| logro_primerbossderrotado | 100% | 100% |
| logro_attack1000 | 100% | 100% |
| logro_level140 | 100% | 100% |
| logro_level200 | 100% | 100% |
| logro_hydramystery | 75% | 87% |
| logro_killedbysheep | 50% | 100% |
| logro_killedbychicken | 37% | 100% |
| logro_mercy | 100% | 0% |
| logro_tocado | 100% | 0% |
| logro_vistoaguilaencueva | 37% | 25% |
| logro_hardened | 0% | 50% |

*kills* include rare enemies; *freezes* are the v1 guardian freeze above level 190 (the game would stop until a reload; the simulation goes on). Every run is in `runs.csv`.
