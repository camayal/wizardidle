# Main quest plan: the fate path

The author's main quest line (`wizardidle-review/Main Quest Structure.txt`, 2026-12-09), reviewed by the thinker against STORY.md, the faith plan, TAROT.md and the author's earlier notes: "Fate path: an uncancellable main quest line below Divine orders" (ideas.md, 2026-11-27) and "tiers by main quest instead of level" (thinker-notes, 2026-12-06, now archived; its push button and zone difficulty live in *Code needs* 1 and 19). The author answered the sixteen review questions on 2026-12-09, then questions 17 to 23 the same day (see *Decisions*); new questions those answers raised are under *Open questions*. It is a plan, not code. **No number here is final:** kill counts, belief goals, buff lengths and riot speed come from playtests.

## The structure as written (short)

| Part | Shape | Core |
|---|---|---|
| Prologue: The Whisper | linear | starts in the City, just exiled |
| I: The Exile | **Fork 1** (Road / Wilderness / Shaman), picked by his personality | survive; walled zones avoided; ends with a **home** (better rest, home buff) |
| II: Devotion | linear | find a shrine, pray, offer; shrines and divine orders open here; visiting the shrine ends the chapter, a belief goal is a bonus |
| III: Knowledge | **Fork 2**, picked by a tarot reading | A: the Tower library (nested A1 entrance fight / A2 underground) with a librarian guardian; Midas met, escapes; B: the seer's old apprentice |
| IV: The Forbidden | linear | the cracked staff's power, in a hard zone (Dueñon), a kill count to feed the staff: a rampage in the City, Town and Desert (Decision 18; Dueñon's place in IV is Question 26) |
| V: Repentance | **Fork 3**, picked by belief (Decision 23) | three atonements: Penance, Restitution, Protection; ends with the red rune and the map to the sealed Volcano |
| VI: Corruption | linear | the Volcano; a long hunt for the staff's origins (City library, a sunken library under Dueñon); secret pentagram scroll; the staff drinks the Volcano |
| VII: The Ascent | linear | Midas always escapes until a castle spectre's subquest; Midas dies; he takes Midas's crown and its curse and rules the **Magocracy of Uium**: Tower quests, artefacts, portals open one by one, mage hunters everywhere but the City and the Tower, a riot meter (the author's 4 torches), king activities in a Crown tab of the Faith scroll, human melee turns friendly |
| VIII: Overthrow | linear | false tarot omen; riot full; torture chambers; seven places; the seer first seen; the curse; the mob; the staff taken |
| IX: Vindication | linear | recovery; fixed talks with the hooded healer; the tarot is revealed as the underworld's tool |
| X: Disobedience | linear | the healer's identity (libraries, tarot); the ankh broken; the Last Escape; Heidan |
| XI: The Return of the King | linear | a secret to block a curse; Heidan; a real battle with the seer; the staff back; the crown of ash |
| Final battle | as STORY.md | |

Plus one rule over everything: **he changes his robe by magic at story moments, never by finding robes.** There is one robe per distinct colour (nine); where tiers share a colour he does not change robe at that chapter. Each robe he has worn becomes an inventory keepsake that carries its story and is never worn again (Decisions 14 and 19; the earlier "one robe step per chapter" is superseded).

## What works (keep)

- **Forks alternate with straight chapters** (I fork, II straight, III fork, IV straight, V fork). The second half tightens into a straight line as the story closes in. Good pacing for a tragedy.
- **Each fork has a different decider:** Fork 1 is his personality, Fork 2 is the tarot, Fork 3 is his belief. That is a story in itself: first his nature steers him, then the underworld, then his heart.
- **The tarot as the underworld's mouth** ties three loose threads into one twist. STORY.md says the afterlife deities planted the staff and later whisper "We would never have watched". The reader's false omen in VIII sends him into the lynching, where you hold back on purpose. That breaks him from you, which is exactly what the dead wanted. The twist is earned and invisible until IX.
- **The kingship (VII)** is the first big systemic change in the midgame: friendly humans, hunters everywhere, a riot meter, artefacts, portals. It gives the long idle middle a new rhythm.
- **Rescuers as rewards** (caravan, shaman) and the **home** give Fork 1 a lasting, visible result.
- **The lynching as a sequence** (seven places, the seer at a random one of the last three, her curse, the walk back) fixes TAROT.md gap 2. Under her no-heal curse and endless waves he must fall in the end, so the staff is always taken. Write that guarantee into the build.
- **Midas escaping until VII** explains why the boss the player has beaten many times is still alive. Meeting him at III, where he flees rather than fight, fits STORY.md VII: *"I never touched you."* He will not be the crown that feeds the boy to the dead.
- **Midas's crown carries the curse** (Decision 6): the riot of VII is the curse at work, and the crown of ash at XI makes it his forever.

## Contradictions with existing plans

1. **What opens a chapter.** *Decided (Q1): the quest only.* STORY.md's levels are no longer triggers; its console beats become quest steps. STORY.md carries a note.
2. **Chapter II belief goal versus the faith plan.** *Decided (Q2): the shrine visit ends II, the belief goal is a bonus.* An idle Atheist is never stuck.
3. **Shrines off until Chapter II.** Still open for the build: the belief sims must run again with shrines off for Chapter I. The divine order buttons are already built and, as far as the plans say, live from the start (to confirm: dev question 5).
4. **Rescuers gated by Fork 1.** *Decided (Q4): caravan and shaman locked until Path A or C; no true death before Fork 1 ends.* STORY.md's true death rule now says so. Needs the true death sims re-run. New gap: Path B opens neither (Question 17).
5. **Tarot.** *Decided (Q5): TAROT.md reopened.* Today's build stays flavour; the main quest adds scripted readings in III, VIII and IX/X, and she is the underworld's mouth.
6. **The Tower in III versus VII.** *Decided (Q7): Path A happens in the Tower library; Midas can be met but escapes; the upper floors stay sealed until VII.* VII is his second entry, a homecoming. Which floor holds the library and which locks move: dev question 6.
7. **King at VII versus the crown of ash at XI.** *Decided (Q6): he takes Midas's crown and its curse at VII; the crown of ash at XI makes it forever.* STORY.md VII and XI edited.
8. **The seer at XI.** *Decided (Q8): a real battle; she falls, he recovers the staff, she tells what the story planned.* "Falls" is read as **yielding, not dying** (assumed): she must live to count your rewinds in echo games, and her own curse is that she remembers every time jump. STORY.md XI edited.
9. **Midas "vanishes, can be done anytime".** STORY.md's VII scroll fires when he dies. Today Midas is a Tower boss who may already be killed in play; what that does in the code is dev question 2.
10. **VI as a long library hunt** versus STORY.md 129: *"He can't leave until the mountain gives back what it hid"* and the Tower drag at 139. Not asked yet (Suggestion 7; Follow-ups).
11. **Mages in VII.** *Decided (Q12): none in the City or the Tower; hunters everywhere else.* Matches STORY.md.
12. **Who reads "the seer".** STORY.md already uses "seer" three ways (the red wax mark, the red-eyed sorceress, the seer of Heidan; TAROT.md gap 3). The main quest adds the seer's apprentice and makes the card reader story-relevant. Write it down once: the red wax is the seer's mark, the sorceress of VIII is the seer, she goes to Heidan. The apprentice and the reader are other people.
13. **The Chapter I scroll.** *"Every time he falls, a hooded healer carries him to a cabin he can never find again."* *Decided for Path C (Q13): an active revive always returns him to the shaman's hut, never to the healer.* STORY.md's I scroll now has a path slot. Path A's line is assumed (the healer leaves him at the camp; Question 22).
14. **"Spectrum" in VII.** The game already has the seven **spectra** of the Tundra (spectra.js, the prism quest) and a **ghost** rescuer. The castle figure needs another word: *the bound shade*, or a name.
15. **New: the massacre without pilgrims.** The author (Q3): the killing in IV/V is the wizard killing many to satisfy the staff, not necessarily pilgrims. STORY.md V still wakes him *"among the dead of a pilgrim camp"* and builds its moral shock on burying them and praying to their deities. The scroll is not edited until the author answers Question 18.

**The author's own question (VI, is he an Atheist?):** no lock yet. STORY.md VI: no altars, faith only falls, the staff raises him when he falls; his belief level is whatever you made it, sliding down. The Atheist lock (*Lost*) starts at X.

## Gaps

- **Path B's rescuers.** A opens the caravan, C the shaman; B opens neither, so a B wizard has fewer rescuers for the whole game and more true deaths (Question 17).
- **XI: "secret knowledge to block a curse"** names no curse. With a real battle at XI, the likely one is the seer's no-heal curse, which she would use again (Question 20).
- **VII says "only quests in the Tower"**, but VIII needs the riot to fire "when exploring outside the Tower". Say which it is: king quests in the Tower, but he still roams.
- **Home after VII:** does the throne room replace the Fork 1 home, or do both stay?
- **Four cabins in the wild:** the healer's (never found again), the reader's (Forest), the old shelter (Path B), the shaman's hut (Swamp). Plus the planned alchemist's hut in the Swamp (thinker-notes, 2026-11-29). Each needs its own look; the shaman's hut and the alchemist's hut could be the same place.
- **Chapter I avoids the City, Town, Castle and Tower.** That hides the inns and the new dice houses early. A short window is fine; keep it to Fork 1 only.
- **The Prologue's title** changes from "The Beginning" to "The Whisper" in the author's structure; not confirmed yet (Follow-ups).
- **Uium lore against the Prologue.** The mages think magic is mortals' only shield against the deities, yet Midas's Tower "worships a hundred". One line reconciles it: they honour all hundred so that none can own them, and a man heard by **one** deity belongs to it. That is why the prophecy frightens them.
- **Three library hunts** (III Tower library, VI origins, X identity) risk feeling the same (Suggestion 8).
- **IX to X is long** with little in it, and IX now has fixed dialogue (Decision 16). See Question 21.
- **Fork 1 has no player input** (Decision 3). The 12-06 push button (*Code needs* 1) is the player's only hand on the main quest before II.
- **Robe count.** 21 tier sprites against about twelve chapters with one ritual each (Question 19).
- **Who is escorted** in Protection, and what happens if the escorted one dies (Code needs 9; dev question 10).

## Suggestions

Status after the 2026-12-09 answers in brackets.

1. **Quest-gated chapters with level floors.** [Dropped: quest only, Decision 1.] Keep its fallback: every step needs a whisper that leads him straight there after a long wait, so no wizard is ever stuck.
2. **Robe change as a quest step.** [Taken, Decision 14, plus inventory robes.] Remap the existing 21 tier sprites to the main quest's steps: each chapter has one robe ritual (a spell, the robe recolours in a flash). The staff in the tier sprites must match the story's staff (cracked, sacred, black and red, gone at VIII, reforged at XI); check that against the existing tiers.
3. **Who decides each fork.** [Changed: Fork 1 by his personality, no player sign; Fork 2 the tarot; Fork 3 belief, assumed.] The museum remembers the paths taken; each path can carry an achievement (for the author's approval).
4. **Fork 3, three ways to atone**, picked by belief (assumed):
   - *Penance* (Devout, Believer): he visits most of your shrines.
   - *Restitution* (Doubter): deliveries and other quests done for free. [The keepsake idea is dropped: the author says it makes no sense in the story.]
   - *Protection* (Atheist): escort quests, a new quest kind (Code needs 9).
   All three end where the killing happened, where the red rune lies in the ash (STORY.md 128).
5. **IV's kill count ends in a blackout.** [Reworded per the author.] The staff's hunger in Dueñon goes on until he blacks out; he wakes among the many he killed to satisfy it. Who they were waits on Question 18. The count is the opening of V, as the author wants.
6. **VII: the curse lives in the crown.** [Taken, Decision 6.]
7. **VI in three movements:** [Not asked yet.] (a) the rune drags him into the sealed Volcano; the lava shows faces, but the mountain gives nothing yet; (b) he leaves to learn the makers' names: the City library, then the sunken library under Dueñon (three scenes), where the pentagram scroll hides as the secret; (c) he returns, and the staff drinks: the VI scroll. The 129 line changes to "he cannot stay until he knows its name".
8. **Three library hunts, three shapes:** [Not asked yet.] III is a heist for one manuscript (the guardian librarian, Midas glimpsed), VI is a dungeon of fragments (the sunken library), X is short and emotional: one hymn book. In a library he finds the hymn the healer hummed at 170, in an illumination of the forgotten deity's hands. That leads into STORY.md X ("He knew those hands"), and the tarot (the Hermit with your face, TAROT.md *Later*) confirms it.
9. **XI's secret:** a ward against the seer's no-heal curse (Question 20).
10. **IX: you answer as the healer.** [Dropped: fixed dialogue, Decision 16.]
11. **A lever on the riot.** [Taken, Decision 15: sparing a hunter with the enemy touch slows the riot, never reverses it.]
12. **Midas's victim:** the bound shade could be the last ruler of the old Kakistocracy, whom Midas turned to gold (the Midas touch), bound in the Castle. Breaking the gold curse frees him, and he tells how Midas escapes: a gold coin, a phylactery or the pentagram. [Not asked yet.]

## Future ideas (not planned)

- **If a zone is too hard for the quest:** the wizard trains more (author, Q1). Later, an arena or extra side quests could give him a place to train.

## Open questions

The first sixteen were answered on 2026-12-09 (see *Decisions*). New ones, raised by those answers, to ask one at a time in this order:

17. **Path B and the rescuers** (A opens the caravan, C the shaman, B neither). The missing rescuers open for every path at Chapter II (Recommended: no path is punished for the whole game; each path's own rescuer still came first) · Path B gets its own: he crawls back to the old shelter · Paid unlock later · Type something.
18. **V without pilgrims: whom did he kill?** Keep a camp of travellers in the V scroll, the last of the many he killed in his blackout (Recommended: V's moral shock needs people to bury) · No people: the dead are Dueñon's creatures, and the shock is how much he enjoyed it · Type something.
19. **Robes: 21 tiers, about twelve chapters.** Two tier changes per chapter, one of them the ritual (Recommended: uses every drawn tier and keeps the rule of one ritual) · One tier per chapter, the spare tiers left out · Type something. *Then:* can old robes be worn again? Inventory robes are keepsakes with their story, no swapping (Recommended: the sprite stays tied to the story) · He can be dressed in an old robe, cosmetic only · Type something.
20. **XI's secret.** A ward against the seer's no-heal curse, given by the voice from below (Recommended: binds him to the dead right before the crown) · The bound shade of VII repays its debt with it · Type something.
21. **IX with fixed dialogue is long and quiet** (engagement). Keep it fixed, but give IX its own steps: errands with the healer beside him, shrines that do not answer (Recommended: the player still has something to watch for) · Fixed talks only, IX stays short in time · Type something.
22. **Path A revive.** The healer still carries him, but leaves him at the caravan camp (Recommended: the healer stays the stranger of I) · The caravan finds him itself, no healer in Path A · Type something.
23. **Fork 3 by belief** (assumed). Confirm (Recommended: belief finally matters in the story) · Picked another way · Type something.

## Decisions

| Date | Question | Decision |
|---|---|---|
| 2026-12-09 | 1. What opens a chapter | **Quest only, no level minimums.** If a zone is hard, the wizard trains more. Future idea: an arena or extra quests |
| 2026-12-09 | 2. Chapter II and an Atheist | **Visiting the shrine ends Chapter II; the belief goal is a bonus reward** |
| 2026-12-09 | 3. Who decides a fork | **Fork 1: always him, by personality, no player sign. Fork 2: the tarot reading. Fork 3: by his belief (assumed; the author may change it).** Fork 3's paths: *Penance* = visit most of your shrines; *Restitution* = deliveries and other quests for free (the keepsake idea dropped); *Protection* = escort quests, a new escort-quest system. The killing in IV/V is the wizard killing many to satisfy the staff, not necessarily pilgrims |
| 2026-12-09 | 4. Caravan and shaman | **Locked until Path A (caravan) or C (shaman); no true death before Fork 1 ends.** Reopens STORY.md's true death rule; the sims must run again |
| 2026-12-09 | 5. The tarot's role | **TAROT.md reopened: scripted readings in III, VIII and IX/X; she is the underworld's mouth** |
| 2026-12-09 | 6. King at VII and the curse | **He takes Midas's crown and its curse at VII; the crown of ash at XI makes it forever** |
| 2026-12-09 | 7. The Tower at III | **Path A happens in the Tower: he goes to read books in its library. Midas can be met but escapes; the upper floors stay sealed until VII** |
| 2026-12-09 | 8. The seer at XI | **A real battle: she falls, he recovers the staff, she tells what the story planned. Her curse is that she remembers every time jump.** "Falls" read as yielding, not a permanent death (assumed) |
| 2026-12-09 | 9. Fork 3 | Answered under 3: the three atonements, by belief (assumed) |
| 2026-12-09 | 10. "Fork 4" in VIII | **Linear; the word fork dropped** |
| 2026-12-09 | 11. Where king activities live | **A Crown tab inside the Faith scroll** (the author's choice) |
| 2026-12-09 | 12. Mages in the City during VII | **None in the City or the Tower; hunters everywhere else** |
| 2026-12-09 | 13. The unfinished lines | Path B: "Hunt for food **for a while**". Path C: **an active player revive always returns him to the shaman's hut, never to the mysterious healer** |
| 2026-12-09 | 14. Robe changes | **The tiers follow quest steps, AND each robe becomes an inventory item that carries story or achievement narration** (the author's sample: a blue robe icon) |
| 2026-12-09 | 15. The riot lever | **Yes: sparing a hunter with the enemy touch slows the riot, never reverses it** |
| 2026-12-09 | 16. IX talks | **Fixed dialogue, no reply choices** |

## The robes as inventory items (Decision 14)

- **One robe ritual per chapter** changes his robe by magic (a spell strip, the robe recolours). How the 21 tiers spread over the chapters: Question 19.
- **The robe he leaves behind becomes an inventory item** on the Inventory page (the stats scroll's second tab): an icon drawn like the author's sample (a folded robe), and a card (the secondary scroll: picture, title, text) with a short narration of when he wore it: the chapter, the place of the ritual, one story line, and the achievement earned in it, if any.
- **Not found, made:** the author's rule says robes are never found. The item appears at the ritual; nothing drops it.
- **Per wizard:** the cards fill with this wizard's moments (zone, path taken), so two wizards' wardrobes read differently. The museum can show the wardrobe.
- **Wearing an old robe again:** not decided (Question 19).
- Narration text: written by the thinker once the tier spread is decided; "god" avoided, third person about the wizard.

## Art needs

Tags: **exists** (drawn, maybe not wired), **reuse** (an existing piece in a new role), **new**. Sizes follow MAP.md (scenes 256×96, characters 32×32, boss 64×64 with attacks 104×80, spells 30×30) and TAROT.md (panel 96×80, backdrop 116×96, table 34×21); where neither fixes a size, match the existing piece named. Options first for every new character (art-options rule). **Blocked** items wait on the open question named.

| Chapter | Piece | Tag | Notes |
|---|---|---|---|
| All | Robe ritual effect strip | new | one strip over the wizard as the robe recolours; fx_* size, artist's choice |
| All | Robe inventory icons | new | one per robe; style of the author's blue robe sample; size to match the existing inventory icons (dev confirms); count blocked on Q19; options first on one robe |
| All | Tier sprites lvl0 to 200, fallen, dead, hands-down | exists | remapped to quest steps (Decision 14); check the staff in each tier against the story staff |
| All | Map marks: home (caravan, shelter, hut), libraries, sealed Volcano entrances | new | match the existing mapMarks.js pictures |
| I-A | Caravan folk, mule, camp overlay | exists | rescuer art |
| I-A | Supply wagon under attack | new | prop over open scenes, also used as a moving home |
| I-B | Sleeping bag | exists | |
| I-B | The old shelter: outside prop and interior | new | wood family, own look (not the healer's or the reader's cabin) |
| I-C | Shaman | exists | rescuer art |
| I-C | Shaman's hut: outside in a Swamp scene, interior | new | maybe the same as the planned alchemist's hut |
| I | Home buff icon | new | match existing buff or UI icons |
| II | Your ankh shrine, candle frames | exists | story art, waiting to be wired |
| III | Reader's cabin, the old woman, cards | reuse | TAROT.md artist list (pending there) |
| III-A | Tower library room | new or exists | dev question 6 |
| III-A | The librarian (mage guardian) and attack strips | new | boss-like mage |
| III-A | Two entrance rares | reuse | existing rare mages |
| III-A2 | Underground passage scenes and a border into the Tower | new | one or two scenes |
| III-A | Midas vanishing | new or reuse | gold dissolve strip, or fx_portal_*; used from III to VII |
| III | The manuscript find | new | match the book and rune finds |
| III-B | The seer's old apprentice | new | 32×32, not a mage look, not red eyes |
| IV | Staff awakening glow | new | effect strip |
| V | The place of the killing, graves, ash | new | blocked on Q18 (who died) |
| V | Red rune and the Volcano map finds | new | match the book and rune finds |
| V | Escorted travellers walking with him (Protection) | new or reuse | blocked on dev question 10; maybe the caravan folk |
| V | Mine wall with a spark, and the opened door | new | two states of one Mine scene |
| V | Volcano surface mouth closed and open | new | two states |
| VI | City library interior | new | maybe reused in X |
| VI | Sunken library under Dueñon | new | three scenes |
| VI | Pentagram scene near Dueñon, Tower pentagram room | new or exists | dev question 6 |
| VI | Pentagram scroll, origin fragments | new | match the book and rune finds |
| VI | The staff drinking lava | new | scene spell (SCENE_SPELLS.md) |
| VII | The bound shade (castle) | new | must differ from the ghost rescuer and the Tundra spectra |
| VII | Curse-breaking items | new | count depends on the subquest |
| VII | Midas's crown on the wizard | exists | the tier crown at 140 |
| VII | Throne room | new or exists | dev question 6 |
| VII | Riot torches (author's four), unlit and lit | new | in the Crown tab of the Faith scroll |
| VII | Crown tab icons (servants for gold, books, runes) | new | Faith scroll UI |
| VII | Tower artefacts | new | find or inventory icons, count by the author |
| VII | Portal room on/off states, portal map marks | exists | |
| VIII | Torture chamber | new or exists | dev question 6 |
| VIII | The seer, idle and attacks, curse effect | new | red eyes; never shown before VIII; size like the existing mage bosses; also fights at XI |
| VIII | Seer teleport | reuse | fx_portal_* |
| VIII | The mob around the wizard | reuse | many mage sprites placed by code |
| VIII | Hooded healer at the right | exists | story art |
| VIII | The staff torn away | new | short effect |
| IX | Hooded healer walk frames (companion) | new | the existing healer, walking beside him |
| IX-X | Story tarot faces (the Hermit with your face) | new | TAROT.md *Later* |
| X | The hymn book find | new | match the book finds |
| X | Ankh breaking, broken state | exists | story art |
| X | Last Escape scroll | new | find or inventory icon, burn stages |
| XI | The ward | new | blocked on Q20 |
| XI | The seer yielding | new | a kneel or fall frame; she lives |
| XI | Crown of ash | exists | tier 200 crown |
| Final | Healer reveal, wings in three phases, death | exists | story art |

## Code needs

What dev must build (no order yet; the build order comes after the open questions):

1. **A main quest chain:** steps, forks, convergences, a fallback whisper per step; one uncancellable slot beside the current quest and the divine orders, shown on the quest scroll and map. Saved per wizard. **The push button** (author, 2026-12-06): when a step is done, a button on the main quest card lets you push him to the next one; its text changes with his belief, the result is the same.
2. **Chapters from quest steps only** (no level floors); the console beats move to steps; tiers follow steps.
3. **Fork choice:** Fork 1 from his personality (`state.quests` personality); Fork 2 from a scripted tarot reading; Fork 3 from his belief level (assumed).
4. **Chapter I rules:** the walk avoids City, Town, Castle and Tower; a revive by touch lands at the caravan camp in Path A and **always at the shaman's hut in Path C, never the healer's cabin**; the caravan locked until Path A, the shaman until Path C (B: Question 17); **no true death until Fork 1 is done**; a home: rest there, the home buff, a map mark (the caravan's moving).
5. **Shrine and order gating** before Chapter II; II ends at the shrine visit, the belief goal is a bonus; re-run the belief sims and the true death sims.
6. **Tarot hooks:** in III the quest leads him to the reader's cabin (no rare search), scripted readings (III picks Fork 2, VIII the false omen, IX/X the reveal), all outside today's flavour build.
7. **Tower at III:** the library on an open floor, A1 entrance fight, A2 underground link in the travel graph, the librarian; Midas met and fleeing; the upper floors sealed until VII.
8. **Dueñon kill count** for the staff, ending in the blackout step.
9. **Fork 3 quests:** Penance (visit most of your shrines), Restitution (deliveries and other quests with no reward), **Protection: a new escort quest kind** (someone walks with him from place to place; what if they die is to decide).
10. **The Volcano sealed** in the travel graph until a flag; the Mine wall and the surface mouth as two-state places.
11. **Libraries** as fixed places with search steps; the sunken library's three scenes; the secret pentagram scroll and the pentagram route to the Tower.
12. **Midas escapes** at low HP (III to VII) until the shade's subquest is done; then the final kill and his story flag (existing `midasDead` idea).
13. **The kingship:** Midas's crown (the riot is its curse); friendly human melee; mage hunters in every zone except the City and the Tower; the riot meter from dead hunters (never back); the enemy touch can spare a hunter, which slows the riot (never lowers it); the **Crown tab inside the Faith scroll** with the riot torches, servant errands, Tower artefacts; portals opening one by one.
14. **The lynching sequence (linear):** the torture chamber step, seven places in random order, the seer at one of the last three, hidden from every list (bestiary, dev pickers) until then, her curse (no heal, also no rest heal), waves until he falls, the mob scene, the staff taken, story protection (no true death).
15. **The healer as companion** in IX with fixed bubble talks; the tarot revealed.
16. **X and XI:** the hymn book, the shrine walk (STORY.md notes), the Last Escape, the ward, a **real battle with the seer at Heidan** that ends with her yielding (she stays alive: echo games need her), the staff back, the crown of ash.
17. **Robe rituals and inventory robes:** a ritual step per chapter, the robe item with its narration card on the Inventory page (see *The robes as inventory items*).
18. **Stats per step and path** (`mainquest.*`), achievements per path for the author's approval, and the playtest bots advancing the chain.
19. **Zone difficulty** that starts high and fades as he levels (Dueñon for IV; the 12-06 note: Castle, Dueñon, Grotto, Heidan), never a locked entry.

**Questions for dev** (the author pastes them):

1. Can `state.quest` hold a multi-step chain that cannot be cancelled, beside the side quests and orders, or does the main quest need its own slot and card?
2. What does killing Midas do today: does he return like other bosses, set any flag, or open the VII scroll?
3. Can the travel graph block a zone (el_Volcan) behind a flag, and add a new link (an underground passage into the Tower) with no effect on the other routes?
4. Can your revive land him at a fixed place (the caravan camp in Path A, always the shaman's hut in Path C) instead of the healer's cabin, using cabin.js?
5. Can shrines and the divine order buttons be switched off by a story flag, and are the caravan and shaman rescuers available from the first level today?
6. Do the Tower rooms (TOWER_ROOMS) already include a library, a throne room, a torture chamber or a pentagram room? Which floors are locked now and by what?
7. Can the sim bots advance a quest chain, so later chapters can be balanced in playtests?
8. Do enemies scale only with the wizard's level, or can a zone carry its own difficulty?
9. What personality traits does `state.quests` keep today, and could they pick one of three paths?
10. Is there a delivery quest kind today? Could a quest have someone walk beside him from place to place (an escort), using the companion idea of IX?
11. What size are the Inventory page icons, and can an item's card hold a short narration text per wizard?
12. Can the enemy touch let an enemy leave unkilled (counted as spared), or only weaken it?
13. STORY.md's Chapter I scroll now has a `⟨path⟩` slot (Road, Wilderness, Shaman) and new I, VII and XI texts. Can story.js and the texts mode take a new slot key, and do the I texts already in story.js need replacing by hand?

## Follow-ups (not done in this pass)

- **Faith plan** (for_implementation_faith.md): shrine gating before II, rescuer locks by path, no true death before Fork 1 ends; then the belief and true death sims re-run.
- **STORY.md, not yet asked:** the Prologue title ("The Whisper"), the 129 line and the VI order (Suggestion 7), the III scroll's path phrase (Tower library or apprentice), V after Question 18.
- **Robe narration texts** after Question 19.
- **Scripted tarot readings** (III, VIII, IX/X): texts to write with TAROT.md *Story readings*.
