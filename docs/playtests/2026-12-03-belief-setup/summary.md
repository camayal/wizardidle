# Belief fixes: belief-setup (2026-12-03)

6 seeds per setting, to level 150. Level columns = share of play time (not of levels). capped = faith at 95% of the maximum or more, starved = under two prayers' worth. All fix numbers are placeholders (config.belief, src/fixes.js).

## Reading (dev)

Setup: the game's own defaults, no `set=` overrides. fixHeld on (heldMissed -25, heldLate -12), fixUnseen on, fixPride on with no floor (prideCloseCall -5, prideBoss -10), silence with no floor at -0.6 per minute of silence, fixSaturation off, the Atheist's passedShrine and dreamAtheist gated on the god's act (window 5 min of play), reviveAtheist unchanged, the gravedigger's taint built. Six gods x 6 seeds to level 150: active 30%, heavy 60%, idle, hand 30% from -80, full god, and **winback** (hand + signs + bag-dream touches + pilgrims, starting Atheist at -80: `god=active&belief=-80&tithe=0&sign=1&dream=1`). Medians over 6 seeds; a couple of runs in `beliefpace` timed out (5 runs in two rows). Every number is a placeholder.

### Table (share of play time, medians)

| god | Devout | Believer | Doubter | Atheist | median belief | end belief | falls | capped / healthy / starved |
|---|---|---|---|---|---|---|---|---|
| active 30% | 80% | 20% | 0 | 0 | 96 | 74 | 24 | 43 / 53 / 4 |
| heavy 60% | 69% | 31% | 0 | 0 | 85 | 60 | 14 | 26 / 66 / 8 |
| idle | 0 | 3% | 37% | **61%** | -100 | -100 | 77 | 54 / 45 / 0 |
| hand 30% (from -80) | 0 | 0 | 0 | **100%** | -97 | -100 | 16 | 12 / 78 / 10 |
| full god | 84% | 16% | 0 | 0 | 98 | 96 | 22 | 6 / 75 / 19 |
| winback (from -80) | 62% | 25% | 6% | 8% | 83 | 87 | 24 | 36 / 52 / 12 |

### The two timings

- **Idle wizard first reaches Atheist at level 52 (27..80), after 2.4 h of play** (6/6 get there; to level 150 takes about 6 h). Target was level 40 to 60. The pace is the silence weight: -0.5 gave level 81 (34..120), -0.7 gave level 30, -1 gave level 17 (see `beliefpace`). Pride (-2/-4 against -5/-10) moves it by only a few levels. **Suggested pace: silence -0.6 per minute, pride -5 / -10.** He then stays down: Atheist 61% of the time, end belief -100 on every seed (silence has no floor and nothing lifts him: Atheists never enter shrines and passedShrine is gated, 267 gated passes per run).
- **Winback god brings an Atheist back to Believer in 21 levels (0.76 h of play)**, 6/6 seeds, from -80. He then holds Devout 62% of the time (he also heals, so once past about -50 his heals are real touches and belief climbs on its own). The window length hardly matters for this bot (1, 5, 15, 60 min: 18, 21, 20, 20 levels) because it acts about every 15 steps; a human acts far less often, so keep 5 min as a placeholder and watch it in play.

### Is the idle player punished? No, he is faster

Old idle baseline (2026-12-03-belief-fixes, same seeds, same until): hours to L50/L100/L150 = 2.81 / 5.34 / 7.56, 82 falls. New idle: **2.32 / 4.27 / 6.07, 77 falls**: about 20% faster to level 150, falls slightly fewer, faith not touched. Self-reliance (the lower belief, the more XP and crit on his own, selfXp 0.3) is the reason: at -100 he earns the full bonus. Atheists also get up sooner (rescuer.atheistMs 60 s). Nothing in the idle run is worse.

### What else the sims say

- **A and C are unchanged for touching gods**: active 30% Devout 80% / Believer 20%, heavy 60% Devout 69%, full god 84% (all equal to the "strong" runs of the belief-fix sims). No touching god falls to Doubter or Atheist, and silence never bites them (0 to 3 silence ticks).
- **The hand god alone keeps the Atheist for the whole game** (100% Atheist, end -100, 16 falls, same faith economy): the Silent Guardian game now exists. **But pride sinks him from -80 to -100** (-81 from prideBoss and prideCloseCall in a run: the hand's help does not set `godHelped`, so his wins count as "alone"). The deeper he sits, the longer the way back. For thinker: should a win the hand helped still count as pride? It is one line to change.
- **Gated moments**: idle 267 gated passedShrine, hand 295, winback 2.5 (it acts constantly). Dream callings are almost never gated because Atheists rarely dream in the sim (dreamAtheist 1.5 per run).
- **Taint** (idle, who falls a lot): about 2 gravedigger rises per run; 6 corrupted foes met and 6 killed with no faith; cleared by a shrine once, by time 1.5 times, by a boss not once (an Atheist-bound idle wizard rarely meets one while tainted). The 15 min length and 50% heal factor are placeholders; the taint costs the idle player nothing (he gets no heals).
- **Not simulated**: relics, the Cleanse order (not built), whispers, time away.


## beliefsetup

| setting | runs | Devout | Believer | Doubter | Atheist | median belief | end belief (min..max) | falls | capped | healthy | starved |
|---|---|---|---|---|---|---|---|---|---|---|---|
| active 30% | 6 | 80% | 20% | 0% | 0% | 96 | 74 (41..93) | 24 | 43% | 53% | 4% |
| heavy 60% | 6 | 69% | 31% | 0% | 0% | 85 | 60 (37..96) | 14 | 26% | 66% | 8% |
| idle | 6 | 0% | 3% | 37% | 61% | -100 | -100 (-100..-100) | 77 | 54% | 45% | 0% |
| hand 30% (atheist -80) | 6 | 0% | 0% | 0% | 100% | -97 | -100 (-100..-96) | 16 | 12% | 78% | 10% |
| full god | 6 | 84% | 16% | 0% | 0% | 98 | 96 (52..100) | 22 | 6% | 75% | 19% |
| winback (atheist -80) | 6 | 62% | 25% | 6% | 8% | 83 | 87 (56..100) | 24 | 36% | 52% | 12% |

First Atheist, the way back, and the XP pace:

| setting | runs | first Atheist: level (min..max) | at hour | never | back to Believer: levels after | hours after | never | hours to L50 | L100 | L150 | falls |
|---|---|---|---|---|---|---|---|---|---|---|---|
| active 30% | 6 | - | nan h | 6/6 | nan | nan h | 6/6 | 1.96 | 3.65 | 5.35 | 24 |
| heavy 60% | 6 | - | nan h | 6/6 | nan | nan h | 6/6 | 1.68 | 3.41 | 4.96 | 14 |
| idle | 6 | 52 (27..80) | 2.4 h | 0/6 | nan | nan h | 6/6 | 2.32 | 4.27 | 6.07 | 77 |
| hand 30% (atheist -80) | 6 | 2 (2..2) | 0.0 h | 0/6 | nan | nan h | 6/6 | 1.51 | 2.64 | 3.78 | 16 |
| full god | 6 | - | nan h | 6/6 | nan | nan h | 6/6 | 1.90 | 3.89 | 5.59 | 22 |
| winback (atheist -80) | 6 | 2 (2..2) | 0.0 h | 0/6 | 21 | 0.76 h | 0/6 | 1.75 | 3.65 | 5.38 | 24 |

Belief by source (median belief gained over the run, signed):

| setting | bossHit | critic | dreamBeliever | dreamDevout | dreamDoubter | expectedMissed | finalBlow | heldMissed | lowHpHeal | nightmare | passedShrine | pilgrim | pilgrimDoubter | prayer | prayerAnswered | prayerIgnored | prideBoss | prideCloseCall | revive | reviveAtheist | roseAlone | roseAloneDoubting | savedFromKillingBlow | sign | silence | skippedShrine | superCritic | touch |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| active 30% |  |  | 0 | 0 |  |  |  | -225 | 179 | -2 |  |  |  | 126 | 44 |  | -10 |  | 30 |  |  |  | 85 |  | -1 | -185 |  | 26 |
| heavy 60% |  |  |  | 1 |  |  |  | -88 | 26 | -0 |  |  |  | 136 | 19 |  |  |  | 20 |  |  |  | 52 |  |  | -183 |  | 59 |
| idle |  |  |  |  |  |  |  |  |  |  | 38 |  |  | 20 |  | -4 | -10 | -12 |  |  | -20 | -30 |  |  | -102 | -4 |  |  |
| hand 30% (atheist -80) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | -26 | -55 |  | 66 |  |  |  |  | -1 |  |  |  |
| full god | 5 | 9 | 0 | 0 |  |  | 65 | -300 | 104 | -2 |  |  |  | 163 | 17 |  |  |  | 36 |  |  |  | 66 |  |  | -116 |  | 37 |
| winback (atheist -80) |  |  | 1 | 1 | 1 |  |  | -188 | 182 | -2 | 17 | 5 | 5 | 141 | 42 |  | -5 | -12 | 33 | 20 |  |  | 84 | 9 | -1 | -200 |  | 24 |

## beliefwindow

| setting | runs | Devout | Believer | Doubter | Atheist | median belief | end belief (min..max) | falls | capped | healthy | starved |
|---|---|---|---|---|---|---|---|---|---|---|---|
| winback / window 1 min | 6 | 62% | 27% | 4% | 7% | 77 | 82 (57..100) | 24 | 36% | 53% | 11% |
| winback / window 5 min | 6 | 62% | 25% | 6% | 8% | 83 | 87 (56..100) | 24 | 36% | 52% | 12% |
| winback / window 15 min | 6 | 68% | 20% | 5% | 7% | 85 | 80 (56..99) | 20 | 37% | 52% | 11% |
| winback / window 60 min | 6 | 68% | 20% | 5% | 7% | 85 | 80 (56..99) | 20 | 37% | 52% | 11% |

First Atheist, the way back, and the XP pace:

| setting | runs | first Atheist: level (min..max) | at hour | never | back to Believer: levels after | hours after | never | hours to L50 | L100 | L150 | falls |
|---|---|---|---|---|---|---|---|---|---|---|---|
| winback / window 1 min | 6 | 2 (2..2) | 0.0 h | 0/6 | 18 | 0.52 h | 0/6 | 1.76 | 3.78 | 5.59 | 24 |
| winback / window 5 min | 6 | 2 (2..2) | 0.0 h | 0/6 | 21 | 0.76 h | 0/6 | 1.75 | 3.65 | 5.38 | 24 |
| winback / window 15 min | 6 | 2 (2..2) | 0.0 h | 0/6 | 20 | 0.69 h | 0/6 | 1.74 | 3.53 | 5.47 | 20 |
| winback / window 60 min | 6 | 2 (2..2) | 0.0 h | 0/6 | 20 | 0.69 h | 0/6 | 1.74 | 3.53 | 5.47 | 20 |

Belief by source (median belief gained over the run, signed):

| setting | dreamBeliever | dreamDevout | dreamDoubter | expectedMissed | heldMissed | lowHpHeal | nightmare | passedShrine | pilgrim | pilgrimDoubter | prayer | prayerAnswered | prayerIgnored | prideBoss | prideCloseCall | revive | reviveAtheist | savedFromKillingBlow | sign | silence | skippedShrine | touch |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| winback / window 1 min | 1 | 2 |  |  | -162 | 178 | -3 | 10 | 5 | 4 | 144 | 54 |  | -10 | -10 | 28 | 24 | 76 | 9 | -4 | -207 | 28 |
| winback / window 5 min | 1 | 1 | 1 |  | -188 | 182 | -2 | 17 | 5 | 5 | 141 | 42 |  | -5 | -12 | 33 | 20 | 84 | 9 | -1 | -200 | 24 |
| winback / window 15 min | 0 | 2 | 1 |  | -162 | 173 | -0 | 18 | 5 | 2 | 147 | 28 |  | -5 | -12 | 30 | 20 | 76 | 11 | -2 | -190 | 23 |
| winback / window 60 min | 0 | 2 | 1 |  | -162 | 173 | -0 | 18 | 5 | 2 | 147 | 28 |  | -5 | -12 | 30 | 20 | 76 | 11 | -2 | -190 | 23 |

## beliefpace

| setting | runs | Devout | Believer | Doubter | Atheist | median belief | end belief (min..max) | falls | capped | healthy | starved |
|---|---|---|---|---|---|---|---|---|---|---|---|
| idle / silence -0.25 / pride (-2, -4) | 5 | 0% | 5% | 95% | 0% | -6 | -7 (-31..5) | 72 | 82% | 18% | 0% |
| idle / silence -0.25 / pride (-5, -10) | 5 | 0% | 3% | 78% | 18% | -27 | -100 (-100..0) | 85 | 76% | 24% | 0% |
| idle / silence -0.5 / pride (-2, -4) | 6 | 0% | 2% | 70% | 28% | -41 | -100 (-100..-10) | 74 | 68% | 32% | 0% |
| idle / silence -0.5 / pride (-5, -10) | 6 | 0% | 2% | 53% | 45% | -61 | -100 (-100..-100) | 75 | 64% | 35% | 0% |
| idle / silence -0.7 / pride (-2, -4) | 6 | 0% | 3% | 31% | 66% | -100 | -100 (-100..-100) | 68 | 51% | 49% | 0% |
| idle / silence -0.7 / pride (-5, -10) | 6 | 0% | 2% | 27% | 70% | -100 | -100 (-100..-100) | 68 | 52% | 48% | 0% |
| idle / silence -0.85 / pride (-2, -4) | 6 | 0% | 3% | 21% | 76% | -100 | -100 (-100..-100) | 69 | 47% | 53% | 0% |
| idle / silence -0.85 / pride (-5, -10) | 6 | 0% | 2% | 18% | 80% | -100 | -100 (-100..-100) | 74 | 46% | 53% | 0% |
| idle / silence -1 / pride (-2, -4) | 6 | 0% | 3% | 18% | 79% | -100 | -100 (-100..-100) | 70 | 45% | 54% | 0% |
| idle / silence -1 / pride (-5, -10) | 6 | 0% | 3% | 18% | 79% | -100 | -100 (-100..-100) | 56 | 48% | 52% | 0% |
| idle / silence -2 / pride (-2, -4) | 6 | 0% | 3% | 10% | 87% | -100 | -100 (-100..-100) | 62 | 42% | 58% | 0% |
| idle / silence -2 / pride (-5, -10) | 6 | 0% | 3% | 8% | 89% | -100 | -100 (-100..-100) | 72 | 41% | 59% | 0% |

First Atheist, the way back, and the XP pace:

| setting | runs | first Atheist: level (min..max) | at hour | never | back to Believer: levels after | hours after | never | hours to L50 | L100 | L150 | falls |
|---|---|---|---|---|---|---|---|---|---|---|---|
| idle / silence -0.25 / pride (-2, -4) | 5 | - | nan h | 5/5 | nan | nan h | 5/5 | 2.44 | 5.19 | 7.75 | 72 |
| idle / silence -0.25 / pride (-5, -10) | 5 | 115 (51..130) | 5.2 h | 2/5 | nan | nan h | 5/5 | 2.54 | 5.90 | 8.45 | 85 |
| idle / silence -0.5 / pride (-2, -4) | 6 | 74 (56..97) | 3.8 h | 2/6 | nan | nan h | 6/6 | 2.30 | 4.69 | 6.48 | 74 |
| idle / silence -0.5 / pride (-5, -10) | 6 | 81 (34..120) | 3.9 h | 0/6 | nan | nan h | 6/6 | 2.44 | 4.44 | 6.48 | 75 |
| idle / silence -0.7 / pride (-2, -4) | 6 | 31 (29..59) | 1.8 h | 0/6 | nan | nan h | 6/6 | 2.38 | 4.14 | 5.49 | 68 |
| idle / silence -0.7 / pride (-5, -10) | 6 | 30 (25..66) | 1.7 h | 0/6 | nan | nan h | 6/6 | 2.48 | 4.35 | 6.18 | 68 |
| idle / silence -0.85 / pride (-2, -4) | 6 | 22 (18..33) | 1.3 h | 0/6 | nan | nan h | 6/6 | 2.40 | 4.08 | 5.77 | 69 |
| idle / silence -0.85 / pride (-5, -10) | 6 | 20 (14..28) | 1.3 h | 0/6 | nan | nan h | 6/6 | 2.38 | 4.39 | 6.02 | 74 |
| idle / silence -1 / pride (-2, -4) | 6 | 17 (14..31) | 1.1 h | 0/6 | nan | nan h | 6/6 | 2.30 | 4.09 | 5.81 | 70 |
| idle / silence -1 / pride (-5, -10) | 6 | 20 (14..30) | 1.1 h | 0/6 | nan | nan h | 6/6 | 2.30 | 3.83 | 5.52 | 56 |
| idle / silence -2 / pride (-2, -4) | 6 | 11 (8..20) | 0.7 h | 0/6 | nan | nan h | 6/6 | 1.93 | 3.61 | 5.47 | 62 |
| idle / silence -2 / pride (-5, -10) | 6 | 10 (8..14) | 0.6 h | 0/6 | nan | nan h | 6/6 | 2.02 | 4.07 | 5.64 | 72 |

Belief by source (median belief gained over the run, signed):

| setting | dreamDoubter | passedShrine | prayer | prayerIgnored | prideBoss | prideCloseCall | roseAlone | roseAloneDoubting | silence | skippedShrine |
|---|---|---|---|---|---|---|---|---|---|---|
| idle / silence -0.25 / pride (-2, -4) | 4 | 169 | 88 | -16 | -12 | -18 | -50 | -66 | -114 | -14 |
| idle / silence -0.25 / pride (-5, -10) | 2 | 172 | 84 |  | -10 | -40 | -30 | -78 | -124 | -7 |
| idle / silence -0.5 / pride (-2, -4) | 2 | 89 | 52 |  | -4 | -14 | -20 | -50 | -161 | -4 |
| idle / silence -0.5 / pride (-5, -10) | 1 | 70 | 46 | -4 |  | -27 | -20 | -44 | -137 | -4 |
| idle / silence -0.7 / pride (-2, -4) |  | 24 | 16 |  |  | -5 | -20 | -28 | -102 | -4 |
| idle / silence -0.7 / pride (-5, -10) | 2 | 22 | 18 |  | -5 | -10 | -20 | -27 | -90 | -4 |
| idle / silence -0.85 / pride (-2, -4) |  | 11 | 13 |  |  | -6 | -20 | -25 | -85 | -4 |
| idle / silence -0.85 / pride (-5, -10) |  | 10 | 12 |  | -5 | -15 | -20 | -24 | -83 | -4 |
| idle / silence -1 / pride (-2, -4) |  | 13 | 8 |  |  | -4 | -20 | -22 | -89 | -4 |
| idle / silence -1 / pride (-5, -10) |  | 14 | 10 |  |  | -12 | -20 | -18 | -84 | -4 |
| idle / silence -2 / pride (-2, -4) |  | 5 | 5 |  |  | -4 | -20 | -11 | -94 | -4 |
| idle / silence -2 / pride (-5, -10) |  | 4 | 5 |  |  | -10 | -20 | -10 | -87 | -4 |
