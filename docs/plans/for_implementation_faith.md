# Faith and belief: what is left

Trimmed 2026-12-03 after checking with dev: build steps 1 to 8 are built (untested in a browser, see TO_TEST_IN_BROWSER.md). The full design text (all sections, tables, decisions of 2026-11-24 to 12-01) is archived as completed_for_implementation_faith; section numbers quoted in older docs (STORY.md, ideas/) point there. **No amount here is final:** every number waits for playtests.

## The goal (unchanged)

Faith never punishes an idle player, and the believer and atheist games are **two equally good ways to play**: the **Shepherd** (Devout: big visible miracles, a wizard who leans on you) and the **Silent Guardian** (Atheist: you help unseen, a wizard strong on his own). Believer and Doubter are the bridges. You always have something to do, at every level.

## Built (dev, 2026-12-03)

- **Two meters:** faith 0 to a max that grows with HP, one road for every change (src/faith.js); belief −100 to +100, four levels with a 10-point margin, the *Lost* lock in chapter X (src/belief.js).
- **Faith in and out:** his own prayers, milestones, shrines and the tithe, the free revive gain, softer drains, silence drift (src/milestones.js).
- **Belief moments:** all weights in config.belief.weights; unanswered prayers and Hardened Heart (src/prayers.js); miracle tolerance and expected help.
- **Actions by level:** weaker Doubter heal, self-reliance, the invisible hand (weaken, graze, herb, luck excuses: src/hand.js), winning back (sign, dream of a shrine, pilgrim, hidden blessings: src/winback.js).
- **Nudges** through the scene's clickable spots, followed by belief (src/nudge.js).
- **Your face and miracles:** Mercy, Wrath, Distant from your acts; Sanctuary on every Mercy heal (1/2/3 hits by belief), Smite, Providence as the look of a tap on a spot; the Distant face's luck is now called *Last luck* (src/miracles_spells.js).
- **Showing it:** the static candle per level plus Lost on the stats box, the Faith scroll, console lines on level changes, no popups.
- **Death and rescue:** the free revive, rescuers by zone (caravan, shaman, gravedigger, ghost) as a scene, the Atheist's faster rescue, the story rescuers (corrupt staff VI–VIII, Last Escape X, the reforged staff XI), the chapter X lock.
- **Time away:** built (completed_AWAY).
- **Achievements:** *Atheist!*, *Hardened Heart*, one per face.
- **Divine orders:** the square rock buttons with all nine icons, unlock by level, *Hunt in my name*, non-worship orders open to an atheist.

## Left to build

1. **Relics** (winning back an atheist): touch a chest or pot while he loots, at most once every few levels, and the loot becomes a relic. No loot hook or bag use exists yet, so this waits for the bag (PROFESSIONS.md section 8).

   | Relic | Kind | Effect |
   |---|---|---|
   | Forgotten psalm | Scroll | Read at the next rest: belief moves a third of the way back toward 0 |
   | Pilgrim's medallion | Worn (ring slot) | Each shrine he passes may draw him in, curious; a little belief per visit. He takes it off at Believer |
   | Shard of the Divine crosier | Keepsake | One jump to Doubter, once per wizard; only after chapter II |
   | Letter from a fallen wizard | Scroll | From a cemetery wizard (by name) who died faithless and regretted it; a little belief and a story line |

2. **Gravedigger's push toward sin:** he raises the wizard "not quite alive" at half HP; what the push does is not designed yet (thinker, with the story).
3. **His own potion** as a rescuer: waits for the Health potion (professions).
4. **Achievements:** reaching Devout, and *Repentance* (Atheist back to Believer). Not found in the code; each goes to the author for approval.
5. **To confirm with dev:** whispers heard by belief (Believer always, Doubter sometimes, Atheist rarely as "a thought he can't shake") and its stat; the weaker invisible hand in chapter X; the skull only while you can still act; the nudge glow.
6. **Divine orders not built yet:** knowledge statue, climb to hear me, cleanse a cursed place, the donation and the gigantic donation (the donation needs a quest kind that ends on the spot). **Parked:** who receives a donation, which orders work in chapters VI–XI, what counts as an excess of gold.
7. **Revive farming guard** (the revive gain once every few minutes): only if playtests show farming. The sims say the revive gain barely matters.
8. **Open bits of Sanctuary:** does a new heal renew it, and does the bonus cost faith.

## Balance: what the sims say (dev, 2026-12-03)

Runs to level 150 with bot gods (tools/faith_balance.py; results in docs/playtests/2026-12-03-faith-*; read CONCLUSIONS.md first). "Capped" = faith at 95% of the max or more, "starved" = under two prayers' worth.

- **Faith pacing is settled:** max 10 per HP (was 100) and the heal cost raised. With heals only, an active god sits capped about half the levels, a heavy healer about a third; starved at most 1%.
- **Hits and nudges make faith a real budget:** a god doing everything (heals, tithe, revive, hits, nudges, signs) is capped 5–12% and starved 7–16% of levels. That is good tension.
- **Do not spend design time on** the revive gain, milestone faith or the prayer amount: changing them moves nothing.
- **The invisible hand alone wins an atheist back** (start −80: belief climbs to about 98 with a 30% hand god). **Signs alone do not.**
- **Belief pins at about 100 for any god who touches,** whatever the costs. The idle god sits near +4 (Believer/Doubter line) and falls about 80 times by level 150, against 7–33 for a healer.
- **A Devout surcharge** (devoutTouchCost, now 1.5 in dev's uncommitted config, with the heal cost 1.5) only drains faith: belief still ends at 100. It also breaks the plan's rule that price does not change by level.
- **Not simulated yet:** whispers, Sanctuary, Smite and Providence, the chapter X hand, time-away drain.

## The open balance problem

**Belief is not a choice today.** Any player who touches gets a Devout wizard who stays Devout; only a player who never touches gets a Doubter. Nobody reaches the Atheist game by playing, and an atheist started at −80 is pulled back by the hand itself. So the second "equally good way to play" never happens, and the belief meter stops moving after the first hours: a dead meter in an idle game is a lost reason to look.

Why (design reading, to check with dev's per-source stats):
- Every touch raises belief (+0.5, more on crits, low-HP heals and saves), and tolerance never takes the gain to zero (floor 0.3).
- Nothing pulls a Devout down while you keep touching: silence and expected-help losses only hit a god who stops.
- The hand is unseen, yet its luck feeds belief through hidden blessings and close calls, so the Silent Guardian cannot keep him silent.
- A **close call alone raises belief (+1)**: surviving with no help should feed self-reliance, not faith. This contradicts the goal.

Directions (no numbers; each to be measured by the sims):
- **A. Devout must be held:** at Devout he expects help. A hard fight with no touch, or help that comes late, costs belief (stronger than the current expected-help loss). Holding Devout takes attention, not faith, which suits an active player and never touches an idle one.
- **B. Pride:** wins alone (close calls, bosses with no touch) lower belief a little instead of raising it. Self-reliance becomes the road to doubt.
- **C. The hand stays unseen:** hand touches and their luck give no belief; only the deliberate winning-back actions (sign, dream, pilgrim, relics) do. Then keeping an atheist is your choice: help unseen and he stays proud.
- **D. Saturation:** tolerance falls to zero for plain touches, so only big moments (saves, unanswered prayers answered) raise belief past Believer.

## Decisions

Earlier decisions (2026-11-24 to 12-01) are in the archived text. New ones go here.
- **2026-12-03, belief fix to simulate (author):** all four directions, **A, B, C and D**, go to dev's sims, each alone and then together, measured by time at each belief level, the end belief, falls, and whether an active god can keep an Atheist. Numbers come from the sims, not from this plan. Dev also reports belief gained by source (moment kind) for the active and hand gods, to confirm the reading above.
- **2026-12-03, Devout and heal cost (author):** **keep both at 1.5** (devoutTouchCost 1.5, healCostFactor 1.5, dev's config) as extra pressure on faith for now. This replaces the old rule that the price does not change by level. Look at it again after the belief-fix sims.
