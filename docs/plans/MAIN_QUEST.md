# Main quest plan: the fate path

The author's main quest line (`wizardidle-review/Main Quest Structure.txt`, 2026-12-09), reviewed by the thinker against STORY.md, the faith plan, TAROT.md and the author's earlier notes: "Fate path: an uncancellable main quest line below Divine orders" (ideas.md, 2026-11-27) and "tiers by main quest instead of level" (thinker-notes.md, 2026-12-06). It is a review and a plan, not code. **No number here is final:** kill counts, belief goals, buff lengths and riot speed come from playtests.

## The structure as written (short)

| Part | Shape | Core |
|---|---|---|
| Prologue: The Whisper | linear | starts in the City, just exiled |
| I: The Exile | **Fork 1** (Road / Wilderness / Shaman) | survive; walled zones avoided; ends with a **home** (better rest, home buff) |
| II: Devotion | linear | find a shrine, pray, offer; shrines and divine orders open here; a belief goal |
| III: Knowledge | **Fork 2**, picked by a tarot reading | A: Tower archive (nested A1 entrance fight / A2 underground) with a librarian guardian; B: the seer's old apprentice |
| IV: The Forbidden | linear | the cracked staff's power, in a hard zone (Dueñon), a kill count to feed the staff |
| V: Repentance | **Fork 3** (empty) | more shrines and quests; ends with the red rune and the map to the sealed Volcano |
| VI: Corruption | linear | the Volcano; a long hunt for the staff's origins (City library, a sunken library under Dueñon); secret pentagram scroll; the staff drinks the Volcano |
| VII: The Ascent | linear | Midas always escapes until a castle spectre's subquest; Midas dies; he rules the **Magocracy of Uium**: Tower quests, artefacts, portals open one by one, mages hunt him, a riot meter (the author's 4 torches), king activities, human melee turns friendly |
| VIII: Overthrow | "Fork 4" (no branches) | false tarot omen; riot full; torture chambers; seven places; the seer first seen; the curse; the mob; the staff taken |
| IX: Vindication | linear | recovery; talks with the hooded healer; the tarot is revealed as the underworld's tool |
| X: Disobedience | linear | the healer's identity (libraries, tarot); the ankh broken; the Last Escape; Heidan |
| XI: The Return of the King | linear | a secret to block a curse; Heidan; the staff back; the crown of ash |
| Final battle | as STORY.md | |

Plus one rule over everything: **each chapter has one step where he changes his robe, by magic, not by finding robes.**

## What works (keep)

- **Forks alternate with straight chapters** (I fork, II straight, III fork, IV straight, V fork). The second half tightens into a straight line as the story closes in. Good pacing for a tragedy.
- **Each fork has a different decider:** Fork 1 is open, Fork 2 is the tarot, Fork 3 is belief. That is a story in itself: first you steer him, then the underworld, then his own heart (see Suggestion 3).
- **The tarot as the underworld's mouth** ties three loose threads into one twist. STORY.md says the afterlife deities planted the staff and later whisper "We would never have watched". The reader's false omen in VIII sends him into the lynching, where you hold back on purpose. That breaks him from you, which is exactly what the dead wanted. The twist is earned and invisible until IX.
- **The kingship (VII)** is the first big systemic change in the midgame: friendly humans, hunters everywhere, a riot meter, artefacts, portals. It gives the long idle middle a new rhythm.
- **Rescuers as rewards** (caravan, shaman) and the **home** give Fork 1 a lasting, visible result.
- **The lynching as a sequence** (seven places, the seer at a random one of the last three, her curse, the walk back) fixes TAROT.md gap 2. Under her no-heal curse and endless waves he must fall in the end, so the staff is always taken. Write that guarantee into the build.
- **Midas escaping until VII** explains why the boss the player has beaten many times is still alive.

## Contradictions with existing plans

1. **What opens a chapter.** STORY.md opens every chapter and console beat by level (10, 30, 50 ... 200; beats at 40, 60, 70, 80, 100, 120, 128, 129, 139, 149, 170, 190, 199). The author's structure, his 12-06 note and the "fate path" all make chapters quest-driven, with tiers following the quest. Everything below depends on this (Question 1).
2. **Chapter II belief goal versus the faith plan.** The faith sims show an idle wizard becoming an Atheist (at about level 52) and staying one, and the author decided that only your acts win him back. "Reach a belief level, or gain belief points" would stop an idle player at II forever. That breaks the faith plan's first rule: idle is never punished, and Shepherd and Silent Guardian are equally good games (Question 2).
3. **Shrines off until Chapter II.** In the belief sims, shrine entries are the main source of belief and skipped shrines the main loss. Turning shrines off for levels 1 to 30 changes the measured balance; the belief sims must run again. The divine order buttons are already built and, as far as the plans say, live from the start (to confirm: dev question 5).
4. **Rescuers gated by Fork 1.** The caravan (with its relocation) and the shaman are built and, as far as the plans say, come from the start (to confirm: dev question 5). If they become rewards, early falls have fewer rescuers, and **a true death is "nobody came"**, so early true deaths get more likely. That needs a rule and a re-run (Question 4).
5. **Tarot.** TAROT.md decided flavour only: no game effect, no story spoilers, the reader "just old", and "who she is" parked. The main quest makes her pick Fork 2, give a false omen in VIII and a reveal in IX and X. That reopens TAROT.md's decisions; it is not a silent change (Question 5).
6. **The Tower in III versus VII.** STORY.md has the corrupt staff drag him into the Tower at 139, its doors sealing, as the dramatic return. If Path A has the exile break into the Tower archive at III, VII is his second entry. Both can work (the heist in III makes the return a homecoming), but the Tower locks (floors 4 to 6 at 139, floor 7, the B2 vault) and the A2 passage must be decided together (Question 7).
7. **King at VII versus the crown of ash at XI.** STORY.md: self-crowning at XI is the moment he bends his own road and calls the curse on himself. The author: he is king from VII, and the mages' "forever war" reads like the curse at work. The tier art already gives him a crown at 140 (Question 6).
8. **The seer at XI.** STORY.md: she waits, gives the staff up and speaks the last line. The author: "confront the seer and recover the staff" (Question 8).
9. **Midas "vanishes, can be done anytime".** STORY.md's VII scroll fires when he dies at 139/140. Today Midas is a Tower boss who may already be killed in play; what that does in the code is a dev question.
10. **VI as a long library hunt** versus STORY.md 129: *"He can't leave until the mountain gives back what it hid"* and the Tower drag at 139. A hunt across the City and Dueñon needs him to leave the Volcano (Suggestion 7).
11. **Mages in VII.** STORY.md: no mages in the City or the Tower from VII until the lynching. The author: no mages in the Tower, but mages hunting him everywhere. The City is the open case (Question 12).
12. **Who reads "the seer".** STORY.md already uses "seer" three ways (the red wax mark, the red-eyed sorceress, the seer of Heidan; TAROT.md gap 3). The main quest adds the seer's apprentice and makes the card reader story-relevant. Write it down once: the red wax is the seer's mark, the sorceress of VIII is the seer, she goes to Heidan. The apprentice and the reader are other people.
13. **The Chapter I scroll.** *"Every time he falls, a hooded healer carries him to a cabin he can never find again."* Path A and C move your revive to the camp or the hut. Fix: the healer still carries him, but leaves him at the camp or hut door (one slot in the scroll).
14. **"Spectrum" in VII.** The game already has the seven **spectra** of the Tundra (spectra.js, the prism quest) and a **ghost** rescuer. The castle figure needs another word: *the bound shade*, or a name.

**The author's own question (VI, is he an Atheist?):** no lock yet. STORY.md VI: no altars, faith only falls, the staff raises him when he falls; his belief level is whatever you made it, sliding down. The Atheist lock (*Lost*) starts at X.

## Gaps

- **Fork 3 is empty** and has no name (Suggestion 4).
- **"Fork 4" has no branches.** VIII is linear as written (Question 10).
- **XI: "secret knowledge to block a curse"** names no curse. The likely one is the seer's no-heal curse, which she would use again in Heidan (Suggestion 9).
- **VII says "only quests in the Tower"**, but VIII needs the riot to fire "when exploring outside the Tower". Say which it is: king quests in the Tower, but he still roams.
- **Two lines in the source stop mid-sentence:** Path B *"Hunt for food. for a will"* and Path C *"player revive always return him to the shaman hut, but no"* (Question 13).
- **Home after VII:** does the throne room replace the Fork 1 home, or do both stay?
- **Four cabins in the wild:** the healer's (never found again), the reader's (Forest), the old shelter (Path B), the shaman's hut (Swamp). Plus the planned alchemist's hut in the Swamp (thinker-notes, 2026-11-29). Each needs its own look; the shaman's hut and the alchemist's hut could be the same place.
- **King activities in the Faith scroll.** The Faith scroll is yours (the player's); sending servants for gold, books and runes is the wizard's work as king. And in VII faith is falling. A "Crown" tab elsewhere (stats scroll, or its own scroll) keeps the voices apart (Question 11).
- **Chapter I avoids the City, Town, Castle and Tower.** That hides the inns and the new dice houses early. A short window is fine; keep it to Fork 1 only.
- **The Prologue's title** changes from "The Beginning" to "The Whisper" (STORY.md to follow if confirmed).
- **Uium lore against the Prologue.** The mages think magic is mortals' only shield against the deities, yet Midas's Tower "worships a hundred". One line reconciles it: they honour all hundred so that none can own them, and a man heard by **one** deity belongs to it. That is why the prophecy frightens them.
- **Three library hunts** (III archive, VI origins, X identity) risk feeling the same (Suggestion 8).
- **IX to X is long** (STORY.md 160 to 190) with little in it: the healer talks fill it (Suggestion 10).
- **VII to VIII is short** (STORY.md 140 to 149) for a whole kingship. It only works if the chapters follow the quest (Question 1).

## Suggestions

1. **Quest-gated chapters with level floors.** Each chapter's quest starts when its level is reached; the scroll opens at the quest's end. STORY.md's levels become floors, not triggers. The console beats tied to the staff (60, 80, 100, 128, 129, 139) become quest steps. Every step needs a fallback (after a long wait a whisper leads him straight there), so no wizard is ever stuck. This also gives the author's 12-06 "people who want to see everything can wait" and the elevated zones (Castle, Dueñon, Grotto, Heidan) their role.
2. **Robe change as a quest step.** Remap the existing 21 tier sprites to the main quest's steps: each chapter has one robe ritual (a spell, the robe recolours in a flash). No new robes are drawn, only one effect strip. The staff in the tier sprites must match the story's staff (cracked, sacred, black and red, gone at VIII, reforged at XI); check that against the existing tiers.
3. **Who decides each fork:** Fork 1, you, through a sign on the quest card (three omens), with an auto-pick by his personality if you stay silent. Fork 2, the tarot (as written). Fork 3, his belief. You steer, then the underworld steers, then his heart does. The museum remembers the paths taken; each path can carry an achievement (for the author's approval).
4. **Fork 3, three ways to atone** after the pilgrim massacre (STORY.md V), picked by belief:
   - *Penance* (Devout, Believer): a pilgrimage to your shrines.
   - *Restitution* (Doubter): he carries the pilgrims' keepsakes to their own deities' shrines (*"prayed to their gods, not to you"*).
   - *Protection* (Atheist): he guards the living: the Cleanse order "cleanse a cursed place" as a quest.
   All three end at the burned camp, where the red rune lies in the ash (STORY.md 128).
5. **IV's kill count ends in the massacre.** The staff's hunger in Dueñon goes on until he blacks out; he wakes among the dead pilgrims. The count is the opening of V, as the author wants.
6. **VII: the curse lives in the crown.** "The crown that bends his road" is Midas's crown: Midas bent the exile's road and the curse found him. Whoever wears that crown inherits it. At VII the wizard takes Midas's crown and the riot is the curse at work. At XI he forges his own crown of ash and makes the curse his forever. It keeps the verse, uses the author's riot and the crown already drawn at 140, and needs a light edit of the XI scroll (Question 6).
7. **VI in three movements:** (a) the rune drags him into the sealed Volcano; the lava shows faces, but the mountain gives nothing yet; (b) he leaves to learn the makers' names: the City library, then the sunken library under Dueñon (three scenes), where the pentagram scroll hides as the secret; (c) he returns, and the staff drinks: the VI scroll. The 129 line changes to "he cannot stay until he knows its name".
8. **Three library hunts, three shapes:** III is a heist for one manuscript (the guardian librarian), VI is a dungeon of fragments (the sunken library), X is short and emotional: one hymn book. In a library he finds the hymn the healer hummed at 170, in an illumination of the forgotten deity's hands. That leads into STORY.md X ("He knew those hands"), and the tarot (the Hermit with your face, TAROT.md *Later*) confirms it.
9. **XI's secret:** a ward against the seer's no-heal curse, given by the voice from below. Taking it binds him further to the dead, right before the crown. Or the bound shade of VII repays its debt with it, which brings the subquest back.
10. **IX: you answer as the healer.** While the healer walks with him, the wizard asks questions in bubbles and the player picks the healer's answer (comfort, deflect, lie). The answers never change the ending; they colour the X scroll and the final battle lines. It is the only time in the game the player speaks to his believer. It fills the long IX and makes X's betrayal hurt.
11. **A lever on the riot.** The riot only climbs (the author: linear, never back). Your enemy touch could turn a hunter away unkilled, so the meter rises slower. That gives you a real choice: more king time and artefacts, or let the lynching come. It is never a way out.
12. **Midas's victim:** the bound shade could be the last ruler of the old Kakistocracy, whom Midas turned to gold (the Midas touch), bound in the Castle. Breaking the gold curse frees him, and he tells how Midas escapes: a gold coin, a phylactery or the pentagram.

## Open questions

Asked one at a time, in this order; each answer goes in Decisions.

1. **What opens a chapter?** Quest with level floors (Recommended: keeps STORY.md's beats and lets no wizard run ahead or stall) · Quest only, levels drop (the 12-06 note) · Level as today, quests are colour · Type something.
2. **Chapter II and an Atheist.** The shrine visit ends the chapter, the belief goal becomes a bonus reward (Recommended: idle never blocked, active play rewarded) · Belief goal counted from where he starts, with a timeout · As written, a minimum belief · Type something.
3. **Who decides a fork?** You for Fork 1 with an auto-pick, the tarot for 2, his belief for 3 (Recommended: agency without blocking idle, and the deciders tell the story) · Always him, by personality · Always you · Type something.
4. **Caravan and shaman as Fork 1 rewards.** Locked until Path A or C (or paid later), and no true death until Fork 1 is done, which reopens STORY.md's true death rule (Recommended: the reward stays visible and no early wizard dies of a lock) · Locked, nothing else changed, re-sim · Open from the start as today, the path makes them better · Type something.
5. **The tarot's role.** Reopen TAROT.md: today's build stays flavour, the main quest adds scripted readings (III, VIII, IX/X) and she is the underworld's mouth (Recommended: one twist ties the staff, the omen and "We would never have watched") · Keep tarot flavour only, Fork 2 picked another way · Type something.
6. **King at VII and the curse.** He takes Midas's crown and its curse at VII; the crown of ash at XI makes it his forever (Recommended: uses the riot and the 140 crown, keeps the verse) · He rules uncrowned at VII, the riot is plain revenge, the curse waits for XI · Type something.
7. **The Tower at III.** Path A stays in the Tower; Midas can be met but escapes, the upper floors stay sealed, A2's passage opens only the vault's floor (Recommended: the heist makes VII a homecoming) · The archive moves to the City library (art reused in VI and X) · Type something.
8. **The seer at XI.** A fight she cannot lose until his ward breaks her curse; then she yields the staff and speaks the line (Recommended: keeps "confront" and STORY.md's gift) · She dies · No fight, as STORY.md · Type something.
9. **Fork 3.** Penance, Restitution, Protection, by belief (Recommended: belief finally matters in the story) · The same three, picked by you · Type something.
10. **"Fork 4" in VIII.** Linear, drop the word fork (Recommended: the lynching must feel inevitable) · A fork in how he meets it (fight, flee to the Tower, call your name), changing only text · Type something.
11. **Where do king activities live?** A Crown tab in the stats scroll, riot torches in the stats box (Recommended: the Faith scroll stays your voice) · A tab in the Faith scroll, as written · Type something.
12. **Mages in the City during VII.** None in the City or the Tower, hunters everywhere else (Recommended: keeps STORY.md and gives the capital a safe feel) · Hunters in the City too · Type something.
13. **The two unfinished lines** (Path B "for a will", Path C "but no"). The author completes them · Type something.
14. **Robe changes.** The 21 tiers follow quest steps, one robe ritual per chapter (Recommended: answers the author's rule and the 12-06 note with no new robes) · Tiers stay by level, the ritual is a flavour beat · Type something.
15. **The riot lever.** Your enemy touch can spare a hunter, slowing the riot (Recommended: a real choice inside the kingship) · No lever · Type something.
16. **IX talks.** You pick the healer's answers (Recommended: the one moment you speak to him) · Fixed dialogue · Type something.

## Decisions

None yet. Answers go here, dated, one row per question.

| Date | Question | Decision |
|---|---|---|

## Art needs

Tags: **exists** (drawn, maybe not wired), **reuse** (an existing piece in a new role), **new**. Sizes follow MAP.md (scenes 256×96, characters 32×32, boss attacks 104×80). Options first for every new character (art-options rule).

| Chapter | Piece | Tag | Notes |
|---|---|---|---|
| All | Robe ritual effect strip | new | one spell strip over the wizard as the robe recolours |
| All | Tier sprites lvl0 to 200, fallen, dead, hands-down | exists | remapped to quest steps if Question 14 says so; check the staff in each tier against the story staff |
| All | Fork omen icons (three per fork) for the quest card | new | small UI icons, one per path |
| All | Map marks: home (caravan, shelter, hut), libraries, sealed Volcano entrances | new | mapMarks.js kinds |
| I-A | Caravan folk, mule, camp overlay | exists | rescuer art |
| I-A | Supply wagon under attack | new | prop over open scenes, also used as a moving home |
| I-B | Sleeping bag | exists | |
| I-B | The old shelter: outside prop and interior | new | wood family, own look (not the healer's or the reader's cabin) |
| I-C | Shaman | exists | rescuer art |
| I-C | Shaman's hut: outside in a Swamp scene, interior | new | maybe the same as the planned alchemist's hut |
| I | Home buff icon | new | small UI icon |
| II | Your ankh shrine, candle frames | exists | story art, waiting to be wired |
| III | Reader's cabin, the old woman, cards | reuse | TAROT.md artist list |
| III-A | Tower library room | new or exists | dev question 6 |
| III-A | The librarian (mage guardian) and attack strips | new | a boss-like mage |
| III-A | Two entrance rares | reuse | existing rare mages |
| III-A2 | Underground passage scenes and a border into the Tower | new | one or two scenes |
| III | The manuscript find | new | book/rune find style |
| III-B | The seer's old apprentice | new | 32×32, not a mage look, not red eyes |
| IV | Staff awakening glow | new | effect strip |
| V | The burned pilgrim camp, graves | new | prop over one scene |
| V | Red rune and the Volcano map finds | new | find style |
| V | Mine wall with a spark, and the opened door | new | two states of one Mine scene |
| V | Volcano surface mouth closed and open | new | two states |
| V | Pilgrims' keepsakes (if Fork 3 Restitution) | new | one find icon |
| VI | City library interior | new | reused in III-B or X |
| VI | Sunken library under Dueñon | new | three scenes |
| VI | Pentagram scene near Dueñon, Tower pentagram room | new or exists | dev question 6 |
| VI | Pentagram scroll, origin fragments | new | find icons |
| VI | The staff drinking lava | new | scene spell (SCENE_SPELLS.md) |
| VII | Midas vanishing | new or reuse | gold dissolve strip, or fx_portal_* |
| VII | The bound shade (castle) | new | must differ from the ghost rescuer and the Tundra spectra |
| VII | Curse-breaking items | new | count depends on the subquest |
| VII | Throne room | new or exists | dev question 6 |
| VII | Riot torches (author's four), unlit and lit | new | stats box UI |
| VII | Crown tab icons (servants for gold, books, runes) | new | UI |
| VII | Tower artefacts | new | find or inventory icons, count by the author |
| VII | Portal room on/off states, portal map marks | exists | |
| VIII | Torture chamber | new or exists | dev question 6 |
| VIII | The seer, idle and attacks, curse effect | new | 32×32 plus attack strips; red eyes; never shown before VIII |
| VIII | Seer teleport | reuse | fx_portal_* |
| VIII | The mob around the wizard | reuse | many mage sprites placed by code |
| VIII | Hooded healer at the right | exists | story art |
| VIII | The staff torn away | new | short effect |
| IX | Hooded healer walk frames (companion) | new | the existing healer, walking beside him |
| IX-X | Story tarot faces (the Hermit with your face) | new | TAROT.md *Later* |
| X | The hymn book find | new | find icon |
| X | Ankh breaking, broken state | exists | story art |
| X | Last Escape scroll | new | find or inventory icon, burn stages |
| XI | The ward | new | find icon |
| XI | Crown of ash | exists | tier 200 crown |
| Final | Healer reveal, wings in three phases, death | exists | story art |

## Code needs

What dev must build (no order yet; the build order comes after the Decisions):

1. **A main quest chain:** steps, forks, convergences, a fallback whisper per step; one uncancellable slot beside the current quest and the divine orders, shown on the quest scroll and map. Saved per wizard.
2. **Chapters from quest steps** (with level floors if Question 1 says so); the console beats move to steps; tiers follow steps if Question 14 says so.
3. **Fork choice:** the sign on the quest card for Fork 1 with an auto-pick; tarot result for Fork 2; belief for Fork 3.
4. **Chapter I rules:** the walk avoids City, Town, Castle and Tower; your revive lands at the caravan camp or the shaman's hut during A or C; rescuer locks and paid unlocks; a home: rest there, the home buff, a map mark (the caravan's moving).
5. **Shrine and order gating** before Chapter II, and a re-run of the belief sims.
6. **Tarot hooks:** a guaranteed find in III, scripted readings (III, VIII, IX/X), all outside today's flavour build.
7. **Tower access:** A1 entrance fight, A2 underground link in the travel graph, the B2 lock moved to the vault only; the librarian.
8. **Dueñon kill count** for the staff, ending in the massacre step.
9. **The Volcano sealed** in the travel graph until a flag; the Mine wall and the surface mouth as two-state places.
10. **Libraries** as fixed places with search steps; the sunken library's three scenes; the secret pentagram scroll and the pentagram route to the Tower.
11. **Midas escapes** at low HP until the shade's subquest is done; then the final kill and his story flag (existing `midasDead` idea).
12. **The kingship:** friendly human melee, mage hunters in every zone (not the Tower, and the City per Question 12), the riot meter from dead mages (never back), the Crown tab with servant errands, Tower artefacts, portals opening one by one.
13. **The lynching sequence:** the torture chamber step, seven places in random order, the seer at one of the last three, hidden from every list (bestiary, dev pickers) until then, her curse (no heal, also no rest heal), waves until he falls, the mob scene, the staff taken, story protection (no true death).
14. **The healer as companion** in IX with bubble talks and the player's answers (Question 16).
15. **X and XI:** the hymn book, the shrine walk (exists in STORY.md notes), the Last Escape, the ward, the seer at Heidan.
16. **Stats per step and path** (`mainquest.*`), achievements per path for the author's approval, and the playtest bots advancing the chain.
17. **Zone difficulty** that starts high and fades as he levels (Dueñon for IV; the 12-06 note: Castle, Dueñon, Grotto, Heidan), never a locked entry.

**Questions for dev** (the author pastes them):

1. Can `state.quest` hold a multi-step chain that cannot be cancelled, beside the side quests and orders, or does the main quest need its own slot and card?
2. What does killing Midas do today: does he return like other bosses, set any flag, or open the VII scroll?
3. Can the travel graph block a zone (el_Volcan) behind a flag, and add a new link (an underground passage into the Tower) with no effect on the other routes?
4. Can your revive land him at a fixed place (the caravan camp, the shaman's hut) instead of the healer's cabin, using cabin.js?
5. Can shrines and the divine order buttons be switched off by a story flag, and are the caravan and shaman rescuers available from the first level today?
6. Do the Tower rooms (TOWER_ROOMS) already include a library, a throne room, a torture chamber or a pentagram room? Which floors are locked now and by what?
7. Can the sim bots advance a quest chain, so later chapters can be balanced in playtests?
8. Do enemies scale only with the wizard's level, or can a zone carry its own difficulty?

## Follow-ups (not done in this review)

- When decided: STORY.md (Prologue title, I scroll slot, 129 line, VI order, VII crown, XI seer), TAROT.md (reopened decisions), the faith plan (shrine gating, rescuer locks), MAP.md and ideas.md lines for this plan, and the thinker-notes 2026-12-06 entry (tiers by main quest) moved to the archive once Question 14 is answered.
