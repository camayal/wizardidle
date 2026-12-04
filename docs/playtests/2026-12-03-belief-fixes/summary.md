# Belief fixes: belief-fixes (2026-12-03)

6 seeds per setting, to level 150. Level columns = share of play time (not of levels). capped = faith at 95% of the maximum or more, starved = under two prayers' worth. All fix numbers are placeholders (config.belief, src/fixes.js).

## Reading (dev)

Setup: five gods (active heal 30%, heavy heal 60%, idle, hand 30% with the wizard starting at -80, full god = heals + hits 60% + nudges + signs), six fix settings, 6 seeds each to level 150. Groups: `beliefbase` (no fix, belief gained per source), `beliefix` (each fix alone and all four, first placeholder numbers), `beliefstrong` (the same with medium and strong numbers), `beliefhand` (the hand god with the Atheist's easy ways back removed). **Every fix number is a placeholder**; the switches in config.belief are all 0 (off).

Placeholders: first set = heldMissed -6, heldLate -3, prideCloseCall -1, prideBoss -2, saturationStep 0.05. Medium = -12, -6, -2, -4, 0.1. Strong = -25, -12, -5, -10, 0.25. A "hard fight" = a boss or HP under 30%; late = first touch more than 6 s after he went low; pride never pushes belief under -20. Medians over 6 seeds; with so few seeds, differences of a few points are noise.

### Baseline: where belief comes from (no fix)

- A touching god pins belief at 100 (active 30%: Devout 96% of the time, end 100; heavy 60%: Devout 77%; full god 94%). Gains per run (median of the sum): shrine entries +100, low-HP heals +86, saves +27, touches +17, prayers answered +11, revives +13. Losses: skipped shrines -172 (the only big loss), nothing else over -5. The meter sits against the ceiling, so any loss is refilled in a level or two.
- Idle: Believer/Doubter line (end belief 3, Doubter 82% of the time, 82 falls). Gains: passing shrines +118, shrine entries +84; losses: getting up alone -125 and -68, skipped shrines -27.
- Hand god, atheist start -80: Atheist only 5% of the time (the first hours), then Devout 83%. What lifts him out is not the hand's luck but his three ways back that exist anyway: **passing shrines (+0.5 each, +14 to +20), the Atheist's free revive (+4 each, +12), dreams (+3)**; blessings are only +6, the close call +1. Once past -50 the god's heals count as real touches and belief pins.

### What each fix does (gives belief a choice for a touching god?)

| fix | first numbers | medium | strong | idle player | hand god |
|---|---|---|---|---|---|
| A held Devout | nothing (heldMissed fires about 12 times per run and is refilled) | active 30% still 94% Devout; heavy 60%: end 86 | active 30%: Devout 80%, Believer 20%; **heavy 60%: Devout 47%, Believer 53%, median 65, end 61** | untouched (never Devout) | Devout 64% |
| B pride | nothing | nothing | nothing for touching gods (they win with the god's help most of the time) | pushes toward Doubter, never below the floor: Doubter 82% to 89% of the time | a little |
| C unseen | nothing | | | untouched | Atheist 7% (was 5%): the hand's luck was only a small part of the way back |
| D saturation | nothing | heavy 60%: Devout 82% (from 77%, no effect) | heavy 60%: Devout 63% (from 77%); active 30% and full god unchanged | untouched | Devout 77% |
| all four | active 30%: Devout 95%, end 97 | active 30%: 93% | **active 30%: Devout 69%, Believer 31%; heavy 60%: Devout 31%, Believer 69%, end 58; full god: Devout 83%** | Doubter 83% to 89% | Devout 45% |

### What no fix reaches

- **Doubter and Atheist stay out of reach for any god who touches**, with any of the strengths tried. The lowest end belief for a touching god is 17 (one seed, heavy 60%, all four strong); the medians stay at 52 or more. The big gains (low-HP heals, saves, shrine entries, answered prayers) are not touched by A, B or D, as the plan wished, and they refill the meter.
- **C alone does nothing to keep an Atheist**, because the Atheist's other ways back (passing shrines, the free revive, dreams) lift him anyway. With those three removed (`beliefhand`, placeholder test) **a hand-only god keeps him at -80 for the whole run (Atheist 100% of the time, end -80), with 22 falls, same faith economy and no punishment of the player**. So the Silent Guardian game exists once the Atheist's way back is a choice (sign, pilgrim, relic) and not automatic.

### Which fix makes belief a real choice without punishing the idle player

1. **A (held Devout) is the one that works.** It only touches gods who already hold Devout, so the idle player (Believer/Doubter) is exactly as before, and at medium to strong numbers it gives a touching god a real range: a light healer keeps Devout 80% of the time, a heavy healer drifts between Devout and Believer (47% and 53%). It costs attention, not faith (starved/capped unchanged). The first numbers (-6/-3) are too weak by 4 to 5 times; -12/-6 starts to bite, -25/-12 gives the visible choice. Falls do not rise (strong: 10 to 15 against 12 to 20 with no fix).
2. **B (pride) is almost irrelevant** to a touching god (he rarely wins a close call or a boss alone) and only moves the idle player toward Doubter, which is not what the plan wants (the idle player should stay Believer/Doubter on the line). Drop it, or let it apply only to a player who has already started to doubt.
3. **D (saturation) is a modest second lever**: at strong numbers it takes 12 to 15 points of Devout time from a heavy healer, nothing from a light one and the full god. Not enough alone.
4. **C is only worth having together with a rework of the Atheist's free ways back** (passedShrine, reviveAtheist, dreamAtheist); alone it changes nothing.
5. Open question for the thinker: all four together at strong numbers puts heavy 60% at Devout 31% and Believer 69%, active 30% at Devout 69%, full god at 83%. Believer is then the normal home of a heavy god and Devout a reward for attention. Doubter and Atheist still need a deliberate way: a god who touches never reaches them with these four.


## beliefbase

| setting | runs | Devout | Believer | Doubter | Atheist | median belief | end belief (min..max) | falls | capped | healthy | starved |
|---|---|---|---|---|---|---|---|---|---|---|---|
| active 30% | 6 | 96% | 4% | 0% | 0% | 100 | 100 (99..100) | 20 | 43% | 54% | 3% |
| heavy 60% | 6 | 77% | 23% | 0% | 0% | 96 | 98 (93..100) | 12 | 22% | 67% | 12% |
| idle | 6 | 0% | 18% | 82% | 0% | 4 | 3 (0..5) | 82 | 78% | 22% | 0% |
| hand 30% (atheist -80) | 6 | 83% | 8% | 3% | 5% | 99 | 100 (94..100) | 22 | 36% | 60% | 4% |
| full god | 6 | 94% | 6% | 0% | 0% | 100 | 100 (98..100) | 22 | 6% | 79% | 16% |

Belief by source (median belief gained over the run, signed):

| setting | blessing | bossHit | closeCall | critic | dreamBeliever | dreamDevout | dreamDoubter | expectedMissed | finalBlow | lowHpHeal | nightmare | passedShrine | prayer | prayerAnswered | prayerIgnored | revive | reviveAtheist | roseAlone | roseAloneDoubting | savedFromKillingBlow | silence | skippedShrine | superCritic | touch |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| active 30% |  |  |  |  |  | 1 |  |  |  | 86 | -0 |  | 100 | 11 |  | 13 |  |  |  | 27 | -1 | -172 |  | 17 |
| heavy 60% |  |  |  |  |  | 2 |  | -2 |  | 25 | -0 |  | 115 | 18 | -4 | 17 |  |  |  | 27 |  | -164 |  | 41 |
| idle |  |  | 8 |  |  |  | 3 |  |  |  |  | 118 | 84 |  | -4 |  |  | -125 | -68 |  |  | -27 |  |  |
| hand 30% (atheist -80) | 6 |  | 1 |  |  | 1 |  |  |  | 138 | -0 | 14 | 100 | 23 |  | 14 | 12 |  |  | 44 | -7 | -172 |  | 20 |
| full god |  | 1 |  | 4 |  |  |  |  | 6 | 45 | -2 |  | 73 | 12 |  | 10 |  |  |  | 18 |  | -108 |  | 23 |

## beliefix

| setting | runs | Devout | Believer | Doubter | Atheist | median belief | end belief (min..max) | falls | capped | healthy | starved |
|---|---|---|---|---|---|---|---|---|---|---|---|
| active 30% / none | 6 | 96% | 4% | 0% | 0% | 100 | 100 (99..100) | 20 | 43% | 54% | 3% |
| active 30% / A held | 6 | 96% | 4% | 0% | 0% | 99 | 100 (90..100) | 20 | 43% | 54% | 3% |
| active 30% / B pride | 6 | 96% | 4% | 0% | 0% | 100 | 100 (99..100) | 20 | 43% | 54% | 3% |
| active 30% / C unseen | 6 | 96% | 4% | 0% | 0% | 100 | 100 (99..100) | 20 | 43% | 54% | 3% |
| active 30% / D saturation | 6 | 95% | 5% | 0% | 0% | 100 | 100 (96..100) | 23 | 45% | 52% | 3% |
| active 30% / all four | 6 | 95% | 5% | 0% | 0% | 99 | 97 (75..100) | 23 | 45% | 52% | 3% |
| heavy 60% / none | 6 | 77% | 23% | 0% | 0% | 96 | 98 (93..100) | 12 | 22% | 67% | 12% |
| heavy 60% / A held | 6 | 77% | 23% | 0% | 0% | 92 | 95 (82..98) | 12 | 22% | 67% | 12% |
| heavy 60% / B pride | 6 | 77% | 23% | 0% | 0% | 96 | 98 (93..100) | 12 | 22% | 67% | 12% |
| heavy 60% / C unseen | 6 | 77% | 23% | 0% | 0% | 96 | 98 (93..100) | 12 | 22% | 67% | 12% |
| heavy 60% / D saturation | 6 | 77% | 23% | 0% | 0% | 97 | 100 (94..100) | 13 | 23% | 65% | 12% |
| heavy 60% / all four | 6 | 77% | 23% | 0% | 0% | 96 | 100 (96..100) | 13 | 22% | 66% | 12% |
| idle / none | 6 | 0% | 18% | 82% | 0% | 4 | 3 (0..5) | 82 | 78% | 22% | 0% |
| idle / A held | 6 | 0% | 18% | 82% | 0% | 4 | 3 (0..5) | 82 | 78% | 22% | 0% |
| idle / B pride | 6 | 0% | 16% | 84% | 0% | 2 | 4 (-3..11) | 78 | 78% | 22% | 0% |
| idle / C unseen | 6 | 0% | 18% | 82% | 0% | 4 | 3 (0..5) | 82 | 78% | 22% | 0% |
| idle / D saturation | 6 | 0% | 18% | 82% | 0% | 4 | 3 (0..5) | 82 | 78% | 22% | 0% |
| idle / all four | 6 | 0% | 16% | 84% | 0% | 2 | 4 (-3..11) | 78 | 78% | 22% | 0% |
| hand 30% (atheist -80) / none | 6 | 83% | 8% | 3% | 5% | 99 | 100 (94..100) | 22 | 36% | 60% | 4% |
| hand 30% (atheist -80) / A held | 6 | 83% | 8% | 3% | 5% | 99 | 98 (94..100) | 22 | 36% | 60% | 4% |
| hand 30% (atheist -80) / B pride | 6 | 79% | 11% | 4% | 6% | 99 | 100 (99..100) | 22 | 36% | 60% | 3% |
| hand 30% (atheist -80) / C unseen | 6 | 82% | 6% | 5% | 7% | 99 | 99 (95..100) | 24 | 41% | 55% | 4% |
| hand 30% (atheist -80) / D saturation | 6 | 77% | 14% | 3% | 5% | 99 | 100 (97..100) | 24 | 38% | 58% | 5% |
| hand 30% (atheist -80) / all four | 6 | 76% | 11% | 7% | 7% | 97 | 96 (84..100) | 18 | 38% | 58% | 4% |
| full god / none | 6 | 94% | 6% | 0% | 0% | 100 | 100 (98..100) | 22 | 6% | 79% | 16% |
| full god / A held | 6 | 94% | 6% | 0% | 0% | 100 | 100 (91..100) | 22 | 6% | 79% | 16% |
| full god / B pride | 6 | 94% | 6% | 0% | 0% | 100 | 100 (98..100) | 22 | 6% | 79% | 16% |
| full god / C unseen | 6 | 94% | 6% | 0% | 0% | 100 | 100 (98..100) | 22 | 6% | 79% | 16% |
| full god / D saturation | 6 | 94% | 6% | 0% | 0% | 100 | 100 (98..100) | 21 | 7% | 78% | 15% |
| full god / all four | 6 | 94% | 6% | 0% | 0% | 100 | 100 (92..100) | 19 | 7% | 79% | 15% |

Belief by source (median belief gained over the run, signed):

| setting | blessing | bossHit | closeCall | critic | dreamAtheist | dreamBeliever | dreamDevout | dreamDoubter | expectedMissed | finalBlow | heldMissed | lowHpHeal | nightmare | passedShrine | prayer | prayerAnswered | prayerIgnored | prideBoss | prideCloseCall | revive | reviveAtheist | roseAlone | roseAloneDoubting | savedFromKillingBlow | silence | skippedShrine | superCritic | touch |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| active 30% / none |  |  |  |  |  |  | 1 |  |  |  |  | 86 | -0 |  | 100 | 11 |  |  |  | 13 |  |  |  | 27 | -1 | -172 |  | 17 |
| active 30% / A held |  |  |  |  |  |  | 1 |  |  |  | -75 | 124 | -0 |  | 121 | 13 |  |  |  | 26 |  |  |  | 31 | -1 | -172 |  | 20 |
| active 30% / B pride |  |  |  |  |  |  | 1 |  |  |  |  | 88 | -0 |  | 100 | 12 |  | -2 |  | 13 |  |  |  | 27 | -1 | -172 |  | 17 |
| active 30% / C unseen |  |  |  |  |  |  | 1 |  |  |  |  | 86 | -0 |  | 100 | 11 |  |  |  | 13 |  |  |  | 27 | -1 | -172 |  | 17 |
| active 30% / D saturation |  |  |  |  |  |  | 2 |  |  |  |  | 71 | -2 |  | 103 | 13 |  |  |  | 13 |  |  |  | 34 | -6 | -168 |  | 16 |
| active 30% / all four |  |  |  |  |  |  | 2 |  |  |  | -78 | 98 | -2 |  | 122 | 24 |  | -1 |  | 27 |  |  |  | 40 | -6 | -168 |  | 20 |
| heavy 60% / none |  |  |  |  |  |  | 2 |  | -2 |  |  | 25 | -0 |  | 115 | 18 | -4 |  |  | 17 |  |  |  | 27 |  | -164 |  | 41 |
| heavy 60% / A held |  |  | 0 |  |  |  | 2 |  | -2 |  | -33 | 29 | -0 |  | 129 | 20 | -4 |  |  | 23 |  |  |  | 30 |  | -164 |  | 42 |
| heavy 60% / B pride |  |  |  |  |  |  | 2 |  | -2 |  |  | 26 | -0 |  | 116 | 18 | -4 |  | -0 | 17 |  |  |  | 27 |  | -164 |  | 41 |
| heavy 60% / C unseen |  |  |  |  |  |  | 2 |  | -2 |  |  | 25 | -0 |  | 115 | 18 | -4 |  |  | 17 |  |  |  | 27 |  | -164 |  | 41 |
| heavy 60% / D saturation |  |  |  |  |  |  | 1 |  | -4 |  |  | 27 | -1 |  | 108 | 20 | -8 |  |  | 17 |  |  |  | 46 |  | -176 |  | 23 |
| heavy 60% / all four |  |  |  |  |  |  | 1 |  | -2 |  | -21 | 29 | -1 |  | 119 | 22 | -4 |  |  | 21 |  |  |  | 56 |  | -176 |  | 24 |
| idle / none |  |  | 8 |  |  |  |  | 3 |  |  |  |  |  | 118 | 84 |  | -4 |  |  |  |  | -125 | -68 |  |  | -27 |  |  |
| idle / A held |  |  | 8 |  |  |  |  | 3 |  |  |  |  |  | 118 | 84 |  | -4 |  |  |  |  | -125 | -68 |  |  | -27 |  |  |
| idle / B pride |  |  |  |  |  |  |  | 3 |  |  |  |  |  | 136 | 96 |  | -8 | -3 | -9 |  |  | -110 | -68 |  |  | -47 |  |  |
| idle / C unseen |  |  | 8 |  |  |  |  | 3 |  |  |  |  |  | 118 | 84 |  | -4 |  |  |  |  | -125 | -68 |  |  | -27 |  |  |
| idle / D saturation |  |  | 8 |  |  |  |  | 3 |  |  |  |  |  | 118 | 84 |  | -4 |  |  |  |  | -125 | -68 |  |  | -27 |  |  |
| idle / all four |  |  |  |  |  |  |  | 3 |  |  |  |  |  | 136 | 96 |  | -8 | -3 | -9 |  |  | -110 | -68 |  |  | -47 |  |  |
| hand 30% (atheist -80) / none | 6 |  | 1 |  |  |  | 1 |  |  |  |  | 138 | -0 | 14 | 100 | 23 |  |  |  | 14 | 12 |  |  | 44 | -7 | -172 |  | 20 |
| hand 30% (atheist -80) / A held | 6 |  | 1 |  |  |  | 1 |  |  |  | -66 | 168 | -0 | 14 | 117 | 24 |  |  |  | 27 | 12 |  |  | 45 | -7 | -172 |  | 22 |
| hand 30% (atheist -80) / B pride | 9 |  |  |  |  |  | 0 |  |  |  |  | 140 | -2 | 14 | 108 | 12 |  | -2 |  | 15 | 12 |  |  | 34 | -6 | -186 |  | 24 |
| hand 30% (atheist -80) / C unseen |  |  |  |  |  |  | 2 |  |  |  |  | 100 | -2 | 20 | 107 | 13 |  |  |  | 18 | 20 |  |  | 54 | -4 | -164 |  | 21 |
| hand 30% (atheist -80) / D saturation | 6 |  | 2 |  |  |  | 1 |  |  |  |  | 109 | -3 | 13 | 128 | 11 |  |  |  | 21 | 12 |  |  | 45 | -4 | -186 |  | 22 |
| hand 30% (atheist -80) / all four |  |  |  |  |  | 0 | 1 |  |  |  | -45 | 121 | -3 | 22 | 130 | 12 |  | -1 |  | 24 | 20 |  |  | 53 | -8 | -190 |  | 23 |
| full god / none |  | 1 |  | 4 |  |  |  |  |  | 6 |  | 45 | -2 |  | 73 | 12 |  |  |  | 10 |  |  |  | 18 |  | -108 |  | 23 |
| full god / A held |  | 2 |  | 6 |  |  |  |  |  | 11 | -51 | 55 | -2 |  | 84 | 12 |  |  |  | 22 |  |  |  | 25 |  | -108 |  | 27 |
| full god / B pride |  | 1 |  | 4 |  |  |  |  |  | 6 |  | 45 | -2 |  | 74 | 12 |  |  |  | 10 |  |  |  | 18 |  | -108 |  | 23 |
| full god / C unseen |  | 1 |  | 4 |  |  |  |  |  | 6 |  | 45 | -2 |  | 73 | 12 |  |  |  | 10 |  |  |  | 18 |  | -108 |  | 23 |
| full god / D saturation |  | 1 |  | 2 |  |  |  |  |  | 4 |  | 43 | -1 |  | 86 | 11 |  |  |  | 10 |  |  |  | 18 |  | -112 |  | 15 |
| full god / all four |  | 2 |  | 2 |  |  |  |  |  | 9 | -45 | 50 | -1 |  | 97 | 13 |  |  |  | 22 |  |  |  | 23 |  | -108 |  | 17 |

## beliefstrong

| setting | runs | Devout | Believer | Doubter | Atheist | median belief | end belief (min..max) | falls | capped | healthy | starved |
|---|---|---|---|---|---|---|---|---|---|---|---|
| active 30% / A held (medium) | 6 | 94% | 6% | 0% | 0% | 98 | 86 (66..96) | 18 | 44% | 53% | 3% |
| active 30% / B pride (medium) | 6 | 96% | 4% | 0% | 0% | 100 | 100 (99..100) | 20 | 43% | 54% | 3% |
| active 30% / D saturation (medium) | 6 | 95% | 5% | 0% | 0% | 100 | 100 (96..100) | 23 | 45% | 52% | 3% |
| active 30% / all four (medium) | 6 | 93% | 7% | 0% | 0% | 97 | 86 (51..96) | 24 | 44% | 52% | 4% |
| heavy 60% / A held (medium) | 6 | 72% | 28% | 0% | 0% | 86 | 86 (63..98) | 12 | 23% | 66% | 11% |
| heavy 60% / B pride (medium) | 6 | 77% | 23% | 0% | 0% | 96 | 98 (93..100) | 12 | 22% | 67% | 12% |
| heavy 60% / D saturation (medium) | 6 | 82% | 18% | 0% | 0% | 97 | 98 (95..100) | 14 | 23% | 66% | 11% |
| heavy 60% / all four (medium) | 6 | 66% | 34% | 0% | 0% | 89 | 95 (43..100) | 16 | 24% | 65% | 12% |
| idle / A held (medium) | 6 | 0% | 18% | 82% | 0% | 4 | 3 (0..5) | 82 | 78% | 22% | 0% |
| idle / B pride (medium) | 6 | 0% | 17% | 83% | 0% | 2 | 0 (-6..11) | 81 | 79% | 21% | 0% |
| idle / D saturation (medium) | 6 | 0% | 18% | 82% | 0% | 4 | 3 (0..5) | 82 | 78% | 22% | 0% |
| idle / all four (medium) | 6 | 0% | 17% | 83% | 0% | 2 | 0 (-6..11) | 81 | 79% | 21% | 0% |
| hand 30% (atheist -80) / A held (medium) | 6 | 81% | 10% | 3% | 5% | 97 | 89 (60..100) | 22 | 36% | 60% | 4% |
| hand 30% (atheist -80) / B pride (medium) | 6 | 79% | 11% | 4% | 6% | 99 | 100 (97..100) | 22 | 36% | 60% | 3% |
| hand 30% (atheist -80) / D saturation (medium) | 6 | 83% | 9% | 3% | 5% | 99 | 100 (97..100) | 22 | 38% | 58% | 4% |
| hand 30% (atheist -80) / all four (medium) | 6 | 70% | 16% | 7% | 7% | 86 | 79 (67..93) | 25 | 39% | 57% | 4% |
| full god / A held (medium) | 6 | 94% | 6% | 0% | 0% | 100 | 100 (79..100) | 22 | 6% | 79% | 16% |
| full god / B pride (medium) | 6 | 94% | 6% | 0% | 0% | 100 | 100 (98..100) | 22 | 6% | 79% | 16% |
| full god / D saturation (medium) | 6 | 94% | 6% | 0% | 0% | 100 | 100 (98..100) | 20 | 6% | 78% | 16% |
| full god / all four (medium) | 6 | 93% | 7% | 0% | 0% | 99 | 100 (99..100) | 20 | 6% | 77% | 16% |
| active 30% / A held (strong) | 6 | 80% | 20% | 0% | 0% | 94 | 78 (56..98) | 15 | 41% | 57% | 2% |
| active 30% / B pride (strong) | 6 | 96% | 4% | 0% | 0% | 100 | 100 (99..100) | 20 | 43% | 54% | 3% |
| active 30% / D saturation (strong) | 6 | 95% | 5% | 0% | 0% | 100 | 100 (96..100) | 20 | 45% | 51% | 4% |
| active 30% / all four (strong) | 6 | 69% | 31% | 0% | 0% | 80 | 80 (44..100) | 22 | 39% | 58% | 3% |
| heavy 60% / A held (strong) | 6 | 47% | 53% | 0% | 0% | 65 | 61 (34..81) | 10 | 22% | 68% | 10% |
| heavy 60% / B pride (strong) | 6 | 76% | 24% | 0% | 0% | 95 | 98 (90..100) | 11 | 23% | 66% | 11% |
| heavy 60% / D saturation (strong) | 6 | 63% | 37% | 0% | 0% | 95 | 98 (93..100) | 16 | 26% | 62% | 12% |
| heavy 60% / all four (strong) | 6 | 31% | 69% | 0% | 0% | 52 | 58 (17..70) | 14 | 21% | 69% | 10% |
| idle / A held (strong) | 6 | 0% | 18% | 82% | 0% | 4 | 3 (0..5) | 82 | 78% | 22% | 0% |
| idle / B pride (strong) | 6 | 0% | 11% | 89% | 0% | 0 | 4 (-6..8) | 84 | 81% | 19% | 0% |
| idle / D saturation (strong) | 6 | 0% | 18% | 82% | 0% | 4 | 3 (0..5) | 82 | 78% | 22% | 0% |
| idle / all four (strong) | 6 | 0% | 11% | 89% | 0% | 0 | 4 (-6..8) | 84 | 81% | 19% | 0% |
| hand 30% (atheist -80) / A held (strong) | 6 | 64% | 28% | 3% | 5% | 79 | 74 (55..100) | 24 | 36% | 59% | 5% |
| hand 30% (atheist -80) / B pride (strong) | 6 | 79% | 11% | 4% | 6% | 99 | 100 (91..100) | 22 | 36% | 60% | 3% |
| hand 30% (atheist -80) / D saturation (strong) | 6 | 77% | 15% | 3% | 5% | 98 | 98 (96..100) | 20 | 38% | 58% | 5% |
| hand 30% (atheist -80) / all four (strong) | 6 | 45% | 41% | 7% | 7% | 63 | 85 (54..100) | 19 | 37% | 60% | 3% |
| full god / A held (strong) | 6 | 92% | 8% | 0% | 0% | 100 | 100 (88..100) | 21 | 6% | 79% | 15% |
| full god / B pride (strong) | 6 | 94% | 6% | 0% | 0% | 100 | 100 (98..100) | 22 | 6% | 79% | 16% |
| full god / D saturation (strong) | 6 | 93% | 7% | 0% | 0% | 100 | 100 (98..100) | 19 | 5% | 80% | 15% |
| full god / all four (strong) | 6 | 83% | 17% | 0% | 0% | 98 | 98 (76..100) | 20 | 6% | 78% | 16% |

Belief by source (median belief gained over the run, signed):

| setting | blessing | bossHit | closeCall | critic | dreamAtheist | dreamBeliever | dreamDevout | dreamDoubter | expectedMissed | finalBlow | heldMissed | lowHpHeal | nightmare | passedShrine | prayer | prayerAnswered | prayerIgnored | prideBoss | prideCloseCall | revive | reviveAtheist | roseAlone | roseAloneDoubting | savedFromKillingBlow | silence | skippedShrine | superCritic | touch |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| active 30% / A held (medium) |  |  |  |  |  |  | 1 |  |  |  | -126 | 143 | -0 |  | 122 | 21 |  |  |  | 24 |  |  |  | 43 | -1 | -160 |  | 21 |
| active 30% / B pride (medium) |  |  |  |  |  |  | 1 |  |  |  |  | 89 | -0 |  | 100 | 12 |  | -4 |  | 13 |  |  |  | 27 | -1 | -172 |  | 17 |
| active 30% / D saturation (medium) |  |  |  |  |  |  | 2 |  |  |  |  | 73 | -2 |  | 103 | 13 |  |  |  | 14 |  |  |  | 35 | -6 | -168 |  | 14 |
| active 30% / all four (medium) |  |  |  |  |  |  | 2 |  |  |  | -150 | 116 | -2 |  | 132 | 39 |  | -2 |  | 28 |  |  |  | 59 | -6 | -170 |  | 17 |
| heavy 60% / A held (medium) |  |  | 0 |  |  |  | 2 |  |  |  | -42 | 28 | -0 |  | 131 | 25 |  |  |  | 24 |  |  |  | 37 |  | -167 |  | 43 |
| heavy 60% / B pride (medium) |  |  |  |  |  |  | 2 |  | -2 |  |  | 26 | -0 |  | 116 | 18 | -4 |  | -1 | 17 |  |  |  | 27 |  | -164 |  | 41 |
| heavy 60% / D saturation (medium) |  |  |  |  |  |  | 0 |  |  |  |  | 30 | -2 |  | 117 | 20 |  |  |  | 18 |  |  |  | 40 |  | -156 |  | 10 |
| heavy 60% / all four (medium) |  |  |  |  |  |  | 0 |  |  |  | -48 | 37 | -2 |  | 127 | 32 |  |  |  | 24 |  |  |  | 43 |  | -150 |  | 11 |
| idle / A held (medium) |  |  | 8 |  |  |  |  | 3 |  |  |  |  |  | 118 | 84 |  | -4 |  |  |  |  | -125 | -68 |  |  | -27 |  |  |
| idle / B pride (medium) |  |  |  |  |  |  |  | 3 |  |  |  |  |  | 126 | 93 |  | -4 | -4 | -23 |  |  | -110 | -71 |  |  | -34 |  |  |
| idle / D saturation (medium) |  |  | 8 |  |  |  |  | 3 |  |  |  |  |  | 118 | 84 |  | -4 |  |  |  |  | -125 | -68 |  |  | -27 |  |  |
| idle / all four (medium) |  |  |  |  |  |  |  | 3 |  |  |  |  |  | 126 | 93 |  | -4 | -4 | -23 |  |  | -110 | -71 |  |  | -34 |  |  |
| hand 30% (atheist -80) / A held (medium) | 6 |  | 1 |  |  |  | 1 |  |  |  | -132 | 202 | -0 | 14 | 124 | 33 |  |  |  | 27 | 12 |  |  | 52 | -7 | -172 |  | 24 |
| hand 30% (atheist -80) / B pride (medium) | 9 |  |  |  |  |  | 0 |  |  |  |  | 140 | -2 | 14 | 109 | 12 |  | -4 |  | 15 | 12 |  |  | 34 | -6 | -186 |  | 24 |
| hand 30% (atheist -80) / D saturation (medium) | 6 |  | 1 |  |  |  | 2 |  |  |  |  | 108 | -3 | 13 | 144 | 11 |  |  |  | 20 | 12 |  |  | 44 | -4 | -206 |  | 20 |
| hand 30% (atheist -80) / all four (medium) |  |  |  |  |  |  | 2 |  |  |  | -138 | 151 | -1 | 21 | 137 | 30 |  | -4 |  | 34 | 20 |  |  | 100 | -4 | -179 |  | 22 |
| full god / A held (medium) |  | 2 |  | 8 |  |  |  |  |  | 23 | -102 | 65 | -2 |  | 93 | 16 |  |  |  | 23 |  |  |  | 34 |  | -108 |  | 28 |
| full god / B pride (medium) |  | 1 |  | 4 |  |  |  |  |  | 6 |  | 45 | -2 |  | 74 | 12 |  |  |  | 11 |  |  |  | 18 |  | -108 |  | 23 |
| full god / D saturation (medium) |  | 1 |  | 2 |  |  |  |  |  | 5 |  | 43 | -1 |  | 90 | 11 |  |  |  | 9 |  |  |  | 20 |  | -115 |  | 12 |
| full god / all four (medium) |  | 3 |  | 3 |  |  | 2 |  |  | 11 | -108 | 58 | -1 |  | 135 | 26 |  |  |  | 27 |  |  |  | 33 |  | -114 |  | 16 |
| active 30% / A held (strong) |  |  |  |  |  | 0 | 2 |  |  |  | -225 | 184 | -0 |  | 115 | 38 |  |  |  | 22 |  |  |  | 61 | -2 | -169 |  | 24 |
| active 30% / B pride (strong) |  |  |  |  |  |  | 1 |  |  |  |  | 93 | -0 |  | 100 | 12 |  | -10 |  | 13 |  |  |  | 30 | -1 | -172 |  | 18 |
| active 30% / D saturation (strong) |  |  |  |  |  |  | 1 |  |  |  |  | 74 | -2 |  | 99 | 15 |  |  |  | 16 |  |  |  | 34 | -6 | -159 |  | 9 |
| active 30% / all four (strong) |  |  |  |  |  |  | 2 |  |  |  | -212 | 144 | -2 |  | 136 | 44 |  | -10 |  | 31 |  |  |  | 84 | -2 | -195 |  | 16 |
| heavy 60% / A held (strong) |  |  | 0 |  |  |  | 0 |  |  |  | -62 | 32 | -2 |  | 98 | 28 |  |  |  | 18 |  |  |  | 44 |  | -176 |  | 46 |
| heavy 60% / B pride (strong) |  |  |  |  |  |  | 2 |  |  |  |  | 27 | -0 |  | 117 | 18 |  |  | -2 | 15 |  |  |  | 33 |  | -164 |  | 41 |
| heavy 60% / D saturation (strong) |  |  |  |  |  | 1 |  |  |  |  |  | 28 | -1 |  | 114 | 26 |  |  |  | 29 |  |  |  | 49 |  | -176 |  | 6 |
| heavy 60% / all four (strong) |  |  |  |  |  | 2 |  |  |  |  | -50 | 36 | -1 |  | 120 | 30 |  |  |  | 29 |  |  |  | 58 |  | -170 |  | 5 |
| idle / A held (strong) |  |  | 8 |  |  |  |  | 3 |  |  |  |  |  | 118 | 84 |  | -4 |  |  |  |  | -125 | -68 |  |  | -27 |  |  |
| idle / B pride (strong) |  |  |  |  |  |  |  | 3 |  |  |  |  |  | 148 | 96 |  | -8 | -10 | -48 |  |  | -80 | -76 |  |  | -31 |  |  |
| idle / D saturation (strong) |  |  | 8 |  |  |  |  | 3 |  |  |  |  |  | 118 | 84 |  | -4 |  |  |  |  | -125 | -68 |  |  | -27 |  |  |
| idle / all four (strong) |  |  |  |  |  |  |  | 3 |  |  |  |  |  | 148 | 96 |  | -8 | -10 | -48 |  |  | -80 | -76 |  |  | -31 |  |  |
| hand 30% (atheist -80) / A held (strong) | 6 |  | 2 |  |  |  | 2 |  |  |  | -200 | 222 | -1 | 14 | 135 | 50 |  |  |  | 33 | 12 |  |  | 75 | -2 | -180 |  | 25 |
| hand 30% (atheist -80) / B pride (strong) | 9 |  |  |  |  |  | 0 |  |  |  |  | 142 | -2 | 14 | 110 | 14 |  | -10 |  | 15 | 12 |  |  | 34 | -6 | -186 |  | 24 |
| hand 30% (atheist -80) / D saturation (strong) | 6 |  | 1 |  |  |  | 2 |  |  |  |  | 124 | -1 | 13 | 111 | 14 |  |  |  | 18 | 12 |  |  | 56 | -4 | -173 |  | 13 |
| hand 30% (atheist -80) / all four (strong) |  |  |  |  |  | 1 | 1 |  |  |  | -200 | 149 | -1 | 21 | 126 | 34 |  | -10 |  | 26 | 20 |  |  | 119 | -6 | -168 |  | 18 |
| full god / A held (strong) |  | 3 |  | 8 |  |  |  |  |  | 45 | -175 | 84 | -0 |  | 113 | 28 |  |  |  | 25 |  |  |  | 37 |  | -108 |  | 32 |
| full god / B pride (strong) |  | 1 |  | 4 |  |  |  |  |  | 6 |  | 47 | -2 |  | 74 | 12 |  |  |  | 11 |  |  |  | 18 |  | -108 |  | 23 |
| full god / D saturation (strong) |  | 0 |  | 1 |  |  | 1 |  |  | 1 |  | 45 | -2 |  | 86 | 11 |  |  |  | 11 |  |  |  | 22 |  | -108 |  | 6 |
| full god / all four (strong) |  | 1 |  | 3 |  |  | 2 |  |  | 12 | -162 | 80 | -2 |  | 138 | 29 |  |  |  | 26 |  |  |  | 48 |  | -114 |  | 11 |

## beliefhand

| setting | runs | Devout | Believer | Doubter | Atheist | median belief | end belief (min..max) | falls | capped | healthy | starved |
|---|---|---|---|---|---|---|---|---|---|---|---|
| hand / C unseen | 6 | 82% | 6% | 5% | 7% | 99 | 99 (95..100) | 24 | 41% | 55% | 4% |
| hand / C + no easy way back | 6 | 0% | 0% | 0% | 100% | -80 | -80 (-80..-79) | 22 | 7% | 80% | 13% |
| hand / all four (medium) + no easy way back | 6 | 0% | 0% | 0% | 100% | -80 | -80 (-80..-80) | 22 | 6% | 82% | 12% |
| hand / all four (strong) + no easy way back | 6 | 0% | 0% | 0% | 100% | -80 | -80 (-80..-80) | 22 | 6% | 82% | 12% |

Belief by source (median belief gained over the run, signed):

| setting | closeCall | dreamAtheist | dreamBeliever | dreamDevout | lowHpHeal | nightmare | passedShrine | prayer | prayerAnswered | revive | reviveAtheist | savedFromKillingBlow | silence | skippedShrine | touch |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| hand / C unseen |  |  |  | 2 | 100 | -2 | 20 | 107 | 13 | 18 | 20 | 54 | -4 | -164 | 21 |
| hand / C + no easy way back |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| hand / all four (medium) + no easy way back |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| hand / all four (strong) + no easy way back |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
