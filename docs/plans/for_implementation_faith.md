# Faith and belief: what is left

Trimmed 2026-12-03 after checking with dev: build steps 1 to 8 are built (untested in a browser, see TO_TEST_IN_BROWSER.md). The full design text (all sections, tables, decisions of 2026-11-24 to 12-01) is archived as completed_for_implementation_faith; section numbers quoted in older docs (STORY.md, ideas/) point there. **No amount here is final:** every number waits for playtests.

## The goal (unchanged)

Faith never punishes an idle player, and the believer and atheist games are **two equally good ways to play**: the **Shepherd** (Devout: big visible miracles, a wizard who leans on you) and the **Silent Guardian** (Atheist: you help unseen, a wizard strong on his own). Believer and Doubter are the bridges. You always have something to do, at every level.

## Built

Steps 1 to 8 (dev, 2026-12-03): the two meters, faith in and out, belief moments, actions by level (self-reliance, the invisible hand, winning back), nudges, your face and its miracles (Sanctuary, Smite, Providence, Last luck), the candle, rescuers and story rescuers, the chapter X lock, time away, the first faith achievements and the divine order buttons. Where each lives in the code: docs/MAP.md. Built as: a new Sanctuary (a heal at full HP, Mercy face, not an Atheist, a few per fight by level) renews the hits but never stacks, with no faith cost beyond the heal; the spot of a followed nudge shows no glow (the clickable-spot rule: nothing may show where a spot is).

## Left to build

1. **Relics** (winning back an atheist): touch a chest or pot while he loots, at most once every few levels, and the loot becomes a relic. No loot hook or bag use exists yet, so this waits for the bag (PROFESSIONS.md section 8).

   | Relic | Kind | Effect |
   |---|---|---|
   | Forgotten psalm | Scroll | Read at the next rest: belief moves a third of the way back toward 0 |
   | Pilgrim's medallion | Worn (ring slot) | Each shrine he passes may draw him in, curious; a little belief per visit. He takes it off at Believer |
   | Shard of the Divine crosier | Keepsake | One jump to Doubter, once per wizard; only after chapter II |
   | Letter from a fallen wizard | Scroll | From a cemetery wizard (by name) who died faithless and regretted it; a little belief and a story line |

2. **Gravedigger's taint:** built 2026-12-04 (src/taint.js, config.taint). Missing: the Cleanse order (sent to dev 2026-12-08).
   - **Settled (Decisions 2026-12-03 and 2026-12-08):** the taint is the light form of being in sin and touches only the wizard: weaker heals on him, more corrupted foes, no faith for killing them, no faith loss per kill. He leaves it by a shrine, a boss kill, time, or the Cleanse order, which is the same order as "cleanse a cursed place". The reward is postponed. How long and how strong: from playtests only (15 min and half heals are placeholders).
3. **Achievements:** reaching Devout, and *Repentance* (Atheist back to Believer). Not found in the code; each goes to the author for approval.
4. **Whispers heard by belief** (not built, dev 2026-12-03): today the secret quests' whispers reach every wizard alike. Planned: a Believer or Devout always hears one, a Doubter sometimes, an Atheist rarely and then as his own thought (*"a thought he can't shake"*); whispers don't move belief. Plus a whispers heard/missed stat.
5. **Chapter X hand** (not built): while *Lost*, the invisible hand works weaker, and his luck excuses turn bitter (*"luck, again. I need no one"*). Today Lost only counts as Atheist.
6. **The skull** (partly): shown on every fall and on the soft-dead return; add the rule that it shows only while you can still act, never over a true death or a story-protected fall.
7. **Divine orders not built yet:** knowledge statue, climb to hear me, cleanse a cursed place, the donation and the gigantic donation (the donation needs a quest kind that ends on the spot). **Parked:** who receives a donation, which orders work in chapters VI–XI, what counts as an excess of gold.

## Balance: what the sims say (dev, 2026-12-03)

Runs to level 150 with bot gods (tools/faith_balance.py; results in docs/playtests/2026-12-03-faith-*; read CONCLUSIONS.md first). "Capped" = faith at 95% of the max or more, "starved" = under two prayers' worth.

- **Faith pacing is settled:** max 10 per HP (was 100) and the heal cost raised. With heals only, an active god sits capped about half the levels, a heavy healer about a third; starved at most 1%.
- **Hits and nudges make faith a real budget:** a god doing everything (heals, tithe, revive, hits, nudges, signs) is capped 5–12% and starved 7–16% of levels. That is good tension.
- **Do not spend design time on** the revive gain, milestone faith or the prayer amount: changing them moves nothing. So the revive farming guard is dropped.
- **The invisible hand alone wins an atheist back** (start −80: belief climbs to about 98 with a 30% hand god). **Signs alone do not.**
- **Belief pins at about 100 for any god who touches,** whatever the costs. The idle god sits near +4 (Believer/Doubter line) and falls about 80 times by level 150, against 7–33 for a healer.
- **A Devout surcharge** and a higher heal cost only drain faith: belief still ends at 100 (kept at 1.5 anyway, see Decisions).
- **Not simulated yet:** whispers, Sanctuary, Smite and Providence, the chapter X hand, time-away drain.

### Belief-fix sims (dev, 2026-12-03; docs/playtests/2026-12-03-belief-fixes/, start with reading.md)

Switches `config.belief.fixHeld`, `fixPride`, `fixUnseen`, `fixSaturation` (all off). New playtest stat `belief.gain.<kind>`.

- **Where belief comes from:** shrine entries (about +100 a run), low-HP heals (+86), saves (+27), plain touches (+17); the one big loss is skipped shrines (about −172). A touching god sits on the +100 ceiling, so any loss refills in a level or two.
- **The hand god leaves Atheist** not through the hand's luck (only about +6) but through the automatic ways back: passing shrines, the free revive, callings (dreams).
- **A (held Devout) is the only fix that works,** and only at about 4× dev's first placeholder: active god 80% Devout (was 96%), heavy healer about half Believer. The idle player is untouched; falls and faith don't change.
- **B (pride)** does nothing to gods who touch; it only pushes the idle wizard to Doubter (dev's floor stops it at −20).
- **C (unseen)** alone changes nothing; with the three automatic ways back set to 0 a hand god keeps him at −80 all game (diagnostic only).
- **D (saturation)** moves only the heavy healer, at strong values.
- **All four, strong:** active 69% Devout, heavy 31% Devout. **Doubter and Atheist stay out of reach for any god who touches,** and **nothing leads into Atheist at all**: the idle wizard settles on the Believer/Doubter line.

### Belief setup sims (dev, 2026-12-04; docs/playtests/2026-12-03-belief-setup/)

The author's choices wired in (A strong, B with no floor, C, ways back only through your act, D off), silence −0.6 a minute, act window 5 minutes, taint built. All values are placeholders until the author plays.

| God | Devout | Believer | Doubter | Atheist | Falls | Faith capped / healthy / starved |
|---|---|---|---|---|---|---|
| active 30% | 80% | 20% | 0 | 0 | 24 | 43 / 53 / 4 |
| heavy 60% | 69% | 31% | 0 | 0 | 14 | 26 / 66 / 8 |
| idle | 0 | 3% | 37% | 61% | 77 | 54 / 45 / 0 |
| hand only, from −80 | 0 | 0 | 0 | 100% | 16 | 12 / 78 / 10 |
| full god | 84% | 16% | 0 | 0 | 22 | 6 / 75 / 19 |
| win-back god, from −80 | 62% | 25% | 6% | 8% | 24 | 36 / 52 / 12 |

- **Belief is a choice now:** the idle wizard first becomes an Atheist at about level 52 (27 to 80), after 2.4 h of play, and stays one; the hand-only god keeps him Atheist all game; the win-back god brings an Atheist back to Believer in about 21 levels (0.8 h).
- **Idle is not punished:** he reaches level 150 about 20% faster than before (self-reliance) and falls a little less.
- **Watch in play:** the act window (the bot acts often; a human less); the taint numbers have no sim backing yet; the away drift keeps its floor at 20, so one long absence never makes an Atheist.

## Decisions

Earlier decisions (2026-11-24 to 12-01) are in the archived text. New ones go here.
- **2026-12-03, belief fix to simulate (author):** all four directions, **A, B, C and D**, go to dev's sims, each alone and then together, measured by time at each belief level, the end belief, falls, and whether an active god can keep an Atheist. Numbers come from the sims, not from this plan. Dev also reports belief gained by source (moment kind) for the active and hand gods, to confirm the reading above.
- **2026-12-03, Devout and heal cost (author):** **keep both at 1.5** (devoutTouchCost 1.5, healCostFactor 1.5, dev's config) as extra pressure on faith for now. This replaces the old rule that the price does not change by level. Look at it again after the belief-fix sims.
- **2026-12-03, the gravedigger's push toward sin (author):** **a taint until cleansed.** Raised by the gravedigger, he is tainted: heals on him work weaker and corrupted enemies come for him more often, until a shrine visit, your Cleanse order or enough time clears it. **Killing corrupted enemies does not give faith** (the author: no). The strength of the taint and its length come from the sims.
- **2026-12-03, clearing the taint (author):** **killing a boss also cleans him.** So an early Atheist (no shrines, no Cleanse order before chapter V) has a way out besides waiting.
- **2026-12-03, fix A on (author):** **held Devout is on, at dev's strong test values** (about −25 / −12, from 6 seeds; placeholders until the author plays). Dev switches `fixHeld` on in the game config.
- **2026-12-03, the road into atheism (author):** **a silent god breeds atheism.** Long silence and wins alone keep pulling belief down past Doubter into Atheist (fix B, pride, with no floor, together with the silence drift). The idle player gets the Silent Guardian start: a self-reliant atheist (more XP and crit), so idle is never punished. Your hand and the winning-back actions become real choices. How fast he falls is for the sims.
- **2026-12-03, ways back from atheism (author):** **only your choices win him back.** Passing a shrine or a calling dream moves an Atheist only after you act (a sign, the dream touch, a pilgrim, a relic). The free revive keeps its ×2 (reviving him is your choice). The hand stays unseen: **fix C on.** This replaces the 2026-11-17 idea of callings as a way back for an idle player: an idle god now keeps a self-reliant atheist.
- **2026-12-03, fix D (author):** **off for now.** Re-test it once A, B (no floor) and C are on together.
- **2026-12-04, pride and the hand (author):** **a win the hand helped still counts as pride.** He doesn't know you helped, so he credits himself: the more you help unseen, the prouder he gets. As built; no code change.
- **2026-12-08, the taint and sin (author):** **the gravedigger's taint is the light form of being in sin.** So he "leaves sin" the way he leaves the taint: a shrine, a boss kill, time, or the Cleanse order. Today the taint doesn't touch the old `inSin` flag; nothing in the code sets it, and the only code that reads it is combat (no faith for corrupted kills, a faith loss per kill).
- **2026-12-08, the taint's reward (author):** **postponed.** No reward for now. The options still on the table: better spoils from corrupted foes while tainted, a keepsake from a grave given by the gravedigger, or no reward. Professions and their recipes stay out of this topic until professions are built.
- **2026-12-08, the Cleanse order (author):** **one order.** "Cleanse a cursed place" (kill corrupted foes there) cleans the place and clears his taint when it is done. While he is tainted, its kills give no faith; being clean again is the reward.
- **2026-12-08, who the taint touches (author):** **only the wizard.** No effect on rescuers, camp folk, ghosts or cemetery letters.
- **2026-12-08, light sin and kills (author):** **no faith loss per kill for the taint.** The taint keeps only "no faith for corrupted kills". The faith loss per kill stays with the full, story sin. The taint doesn't set `inSin`.
