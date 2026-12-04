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
