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
