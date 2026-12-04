# Faith and belief: for implementation

The whole faith and belief design in one file, ready to build. It replaces the old faith plan ([FAITH.md](FAITH.md)): everything still valid from it is copied here, and the 2026-11-24 rework is folded in. **No amount here is final:** every number is a starting point or waits for the playtests (section 12).

Already built (from the old plan): the belief meter and its four levels, touch cost and shrine chance by level, the god's super-critic. Parts of these change below.

---

## 1. The goal

Faith never punishes an idle player, and the believer and atheist games are **two equally good ways to play**:
- the **Shepherd** (Devout): big visible miracles, a wizard who leans on the god;
- the **Silent Guardian** (Atheist): the god helps unseen, a wizard strong on his own.

Believer and Doubter are the bridges between them. The god always has something to do, at every level.

## 2. Two meters

| | Faith | Belief |
|---|---|---|
| What it is | What the god **spends** | How much the wizard **believes** |
| Range | **0 to a max**, never negative. The max grows with level or chapter (curve to playtest) | **−100 to +100**, start **+20** |
| Moved by | Gains (prayers, milestones, offerings, revive) and spending (touches, nudges) | **Moments** (section 4), never by spending |

**Belief levels:** Devout from +60, Believer 0 to +60, Doubter −60 to 0, Atheist below −60, with a **10-point margin** so he doesn't flicker at a line (e.g. back from Atheist only at −50). In chapter X the story locks him as *Lost*, shown as a **symbol**, not a number (section 9).

Because faith has a max, spare gold can't snowball faith past it. Offering amounts still go to the playtests (section 12).

## 3. Faith: where it comes from and where it goes

**Gains**
- **His own prayers:** he prays when he camps, rests or levels up. Devout and Believer pray more, Doubter less, Atheist never.
- **Milestones** (no touch needed): a boss kill, a new chapter, a new zone, a close call.
- **Shrines:** prayer and offering when he enters. Base chance to enter **50%**; Devout +15%, Doubter −15%, Atheist never (and no skip penalty: he doesn't care). A Devout offers more, sometimes a crafted item. The god's **tithe** (touching the shrine) gives the most.
- **The god's revive:** free, and it gives a little faith (×2 for a Doubter or Atheist: being raised by a god you deny is hard to ignore). If playtests show farming by letting him die, the gain applies only once every few minutes.

**Spending:** the god's touches (section 5) and nudges (section 6). **A heal always costs clearly less than a hit**: protecting him is the god's job, hitting is the luxury. Professions touches (PROFESSIONS.md) are priced like the tithe.

**Drains, softer:** skipping a shrine and getting up without the god cost less faith, or none. Every loss stops at 0.

**One road for every change:** every faith gain and loss goes through one place, so stats, belief moments and console lines happen together.

## 4. Belief: what moves it

| Moment | Belief (start) |
|---|---|
| **Saved from the killing blow:** a heal that keeps him alive through the enemy's next hit | +8 |
| **Heal at very low HP** (below about 20%) | +5 |
| **The god's final blow** on an enemy (the god's touch may kill) | +5 |
| The god's touch lands a **critic** (×8) | +3 |
| The god's touch lands a **super-critic** (1 in 10 of his critics, ×16) | +6 |
| A normal heal or hit | +0.5 |
| Revive by the god | +2 |
| Prayer at a shrine | +1 |
| Skipping a shrine | −1 |
| Passing by a shrine while Doubter or Atheist (*"glances at the shrine longer than he means to"*) | +0.5 |
| **Close call:** survives a fight below 10% HP with no help | +1 |
| Left to get up without the god, while Believer or Devout | −10 |
| Left to get up without the god, while Doubter or Atheist | −1 |
| **Unanswered prayer** answered / ignored (below) | big up / down |
| **Silence:** belief drifts down while the god does nothing | slow, steady |

- **Unanswered prayers:** at low HP in a boss fight he prays, and a short timed window opens. If the god answers (touches him), belief jumps up and the heal works at any level. If the god ignores it, belief drops, but he gains a lasting **Hardened Heart** bonus (+crit/XP). This replaces the old "prayer in despair".
- **Miracle tolerance:** the same miracle again and again raises belief less each time; help he has learnt to expect that doesn't come lowers it.

## 5. What the god can do, by level

The action bar changes with the level. Strength and price do **not** scale by level on top (the old Devout −25% / Doubter ×2 is gone).

| Level | The god's touches | The wizard alone |
|---|---|---|
| **Devout** | Heal, hit, and one **signature miracle** from the god's face (section 7) | Weakest alone; leans on the god |
| **Believer** | Heal, hit (today's touches) | Baseline |
| **Doubter** | A weaker heal; subtle aid (soften the enemy) | Self-reliance bonus grows; "doubts" lines in the console |
| **Atheist** | **The invisible hand** and the **winning-back actions** (below). Refuses every direct touch except a revive | Highest **self-reliance bonus** (+XP, +crit) |

**Self-reliance:** the lower his belief, the more XP and crit he earns on his own, while the god's miracles weaken. No weak middle.

**The invisible hand** (Atheist): the touches act on the world, not on him. He never knows.
- Weaken the enemy (its armour or resistance).
- Turn a killing hit into a **1 HP graze**.
- A **healing herb** appears on the path.

Each one shows his **luck excuse** in the console: *"the goblin's blade snapped on its own"*, *"lucky dodge"*, *"a herb, right where he needed it"*.

**Winning back an Atheist** (no consent needed, each with a cool-down):

| Action | How | Effect |
|---|---|---|
| Free revive | Touch him when dead | Belief and faith, ×2 for an Atheist |
| A sign | Touch the sky or scene outside a fight | A light, a rainbow, birds; a small chance (rising with each sign) of a little belief: *"stares at the sky, unsettled"* |
| A dream | Touch the sleeping bag while he camps | He dreams of a shrine; at the next one he enters despite being Atheist |
| Hidden blessings | Professions touches still work (he doesn't know it's the god) | After several lucky moments: *"feels someone is watching over him"*, + belief |
| A pilgrim | Touch the scene in a town | A believer NPC talks to him; a little belief, more for a Doubter |
| Rare relics | Touch a chest or pot while he loots, at most once every few levels | The loot becomes a relic (below) |

| Relic | Kind | Effect |
|---|---|---|
| Forgotten psalm | Scroll | Read at the next rest: belief moves a third of the way back toward 0 |
| Pilgrim's medallion | Worn (ring slot) | Each shrine he passes may draw him in, curious; each visit a little belief. He takes it off at Believer |
| Shard of the Divine crosier | Keepsake | One jump to Doubter, once per wizard; only if he reached chapter II |
| Letter from a fallen wizard | Scroll | From a cemetery wizard (by name) who died faithless and regretted it; a little belief and a story line |

## 6. Whispers and nudges

**Whispers:** the god's voice carries quests, secrets and warnings (like the Tundra prism quest). A Believer or Devout always hears one, a Doubter sometimes, an Atheist rarely, and then as his own thought (*"a thought he can't shake"*). Whispers don't move belief.

**Nudges:** the god clicks a door, gate or cave entrance to suggest a path; it costs faith. Devout almost always follows, Believer usually, Doubter about half the time, Atheist rarely (and he thinks it was his idea). A refused nudge wastes its faith. Feedback: a console line and a glow on the door.

## 7. The god's face

He forms a picture of the god from how the player plays:

| Most of the god's acts | Face | Devout signature miracle |
|---|---|---|
| Heals | **Mercy** | *Sanctuary*: a shield outline that takes the next few hits, fading with each |
| Hits | **Wrath** | *Smite*: a strong strike from above |
| Silence | **Distant** | *Providence*: invisible-hand luck while Devout |

The face always shapes **his prayers, his console lines and the glow colour of the god's touches**. At Devout it picks the signature miracle. Heal and hit stay for every face. The face doesn't change while the game is closed.

## 8. Showing it

- **The candle:** a **static candle** at the end of the white space after the wizard's name, one drawing per belief level, no animation. Read at a glance.
- The **faith scroll** keeps its button for the details.
- The console announces each level change (*"starts to doubt his god"*, *"no longer believes in anything"*).
- No popups.

## 9. Death, rescue and the story

**The god's revive is always free** and works at every level (section 3).

**When the god doesn't touch him: rescuers** (the mysterious healer stays the god's own; only the divine revive leads to the healer's cabin). Picked by zone and belief level:

| Rescuer | Where | What happens | Faith |
|---|---|---|---|
| Pagan caravan | Prairie, Desert, Dunes | Pagans heal him with rites and drop him in another zone | −8 g |
| Shaman | Forest, Swamp, Tundra | Heals him with herbs; asks reagents or gold | −5 g |
| Gravedigger / necromancer | Castle, Duenon, Grotto | Raises him "not quite alive", half HP; pushes toward sin | −12 g |
| Ghost of a fallen wizard | Anywhere, rare, if the cemetery has wizards | *"the ghost of Merlin (lvl 87) lifts him up"* | none |
| His own potion | If he carries a Health potion | Drinks it with his last strength | −3 g |
| Alone | If nobody else fits | Today's self-revive | −8 g |

(The faith costs above become "less or nothing" with the softer drains; amounts to playtest.) An Atheist is rescued faster (1 minute instead of 2).

**The skull:** floats above the fallen wizard only while the god can still act; never over a true death.

**True death rule:** a true death is possible only while the god can click to revive him. Where the story takes that click away, the story protects him:
- Chapters VI–VIII: the **corrupt staff** raises him (stripped by the mob in VIII).
- Chapter X: he writes the **Last Escape** himself, a master teleport scroll; at 0 HP it pulls him out and heals him, burning a little each use.
- Chapter XI: it burns to ash at Heidan; from then the reforged staff ***{staffName}*** raises him (its name is random per world).
- No true death from chapter X until the final battle. No afterlife gods in the death mechanics.

**Chapter X locks him as Atheist** (*Lost*, a symbol), and belief stops moving. He refuses all direct help and the winning-back actions stop. **The invisible hand still works, but weaker**: he can't refuse what he can't see. His luck excuses turn bitter (*"luck, again. I need no one"*). Before chapter X belief moves both ways. Chapter III halves the multiplier and chapters VIII/IX follow STORY.md, on top of the levels.

## 10. A god who is gone (the game closed)

The time-away rule (built; plan archived as completed_AWAY). Two cases, never mixed:
- **Idle** (the game open, the god silent): everything above runs on the live clock.
- **Gone** (the game closed or the page hidden): settled once on return, on **world time = time away / 108**. No fights are played, so **no prayers and no milestone faith**. Faith only falls (×0.98 per world hour, never below 0). **Belief drifts down at the idle rate per world hour.** The face doesn't change. Soft dead after about a month away and the permadeath curve stay as the time-away plan set them; the saving touch on return is the usual free revive. Nothing about time is announced: a lower candle is the only trace.

## 11. Art, achievements, stats

**Art (all new; options on one sprite first, then the set):** Sanctuary, Smite, Providence, the healing herb, the 1 HP graze, the enemy weakening, the door glow for nudges, the four candles. Sanctuary shares its look with the defensive spells plan (a black and white outline that fades with each hit). The rescuers reuse townsfolk, skeleton and spectre sprites.

**Achievements:** reaching Atheist (*Atheist!*), reaching Devout, climbing from Atheist back to Believer (*Repentance*), one per god's face reached at Devout, ignoring an unanswered prayer (*Hardened Heart*). Lifetime or one life: the achievements plan decides.

**Stats:** faith gained and spent by source, highest and lowest faith and belief, times and time at each level, moments by kind, touches refused, invisible-hand touches by kind, nudges followed and refused, whispers heard and missed, the face reached, revives by the god vs each rescuer.

## 12. Playtests (no number without them)

Switches in the config for every amount, and simulated runs from level 1 to 100+ with two god bots:
- **Idle god:** never touches. Where does the wizard end up, and is the Atheist game good?
- **Active god:** heals below 30% HP, revives at once, tithes at every shrine, wins back an Atheist.

Measured per level: faith, belief and time at each level, touches the god could afford, deaths and how he was revived, gold. Results kept in `docs/playtests/`.

**To tune:** the faith max curve, prayer and milestone faith, offering amounts, drain amounts, the drift pace, the belief moment weights, the self-reliance bonus, the invisible hand's strength (and its weaker chapter X version), nudge chances and cost, whisper hearing chances, the heal-to-hit ratio, the unanswered prayer window and Hardened Heart bonus, miracle tolerance, how many acts decide the face, the revive gain and its farming guard.

## 13. Build order

1. One road for every faith change; faith 0 to max. Check the pace.
2. Belief levels with the new action bar, self-reliance, the candle.
3. The invisible hand and luck excuses; winning-back actions.
4. Prayers, milestones, softer drains, belief drift (live and away).
5. Unanswered prayers, miracle tolerance, the god's face and the signature miracles.
6. Whispers and nudges.
7. Rescuers and the free revive.
8. Story locks (chapter X and after) with the story.

Playtests after step 1 and again after each step that adds an amount.

## 14. Divine orders (proposal, 2026-12-01; PARKED 2026-12-01)

**Parked:** the list, the ankh, atheist access and the chapter unlocks are decided (Decisions below); questions 5, 6 and 7 wait until the story is more polished.

The orders on the Faith scroll's Quests page become **icon-only square buttons** (art-notes: "Divine orders as icon-only buttons"). Built today: shrine, pilgrimage, hidden shrine, obeyed by belief (quests, built), with a wait between orders. No amount below is final (section 12).

**The author's list:** pray at a shrine (your symbol), a pilgrimage, find the hidden shrine, find a knowledge statue, make a donation, make a gigantic donation.

**Notes on the author's list**
- **Who gets the donation?** Nothing in the story says so. In a land of a hundred deities with no temple of yours, the gold could go to the beggars at a city gate "in your name" (Mercy), or to your own shrine (only after chapter II). This also decides whether an atheist can donate (to the poor, with no deity in it).
- **The gigantic donation** is the same act at a bigger size. A huge gold sink feels better when it **leaves something you can see**, so it could become **Raise a shrine** (F below). Faith has a max (section 2), so a gigantic donation that only pays faith can run into the cap and waste.
- **Knowledge statue:** fits chapter III (Knowledge) and reuses the study quest kind. Its reward is XP or a secret hint, not faith, so it may be a non-worship order (see the atheist question).
- **Your symbol:** the author says ankh. STORY.md chapter X has him "break the cross" of your shrine, and the rough icon sheet shows a stone cross. One symbol must be yours everywhere: the shrine order, your shrine in II, its breaking in X, and the candle if it carries one.

**New proposals** (each reuses an existing quest kind where it can; the icon is judged by whether one shape reads inside a small square button)

| # | Order | What he does | Why it fits | Cost / reward | Belief | Icon (ease) |
|---|---|---|---|---|---|---|
| A | **Hunt in my name** | Hunts the nearest rare or boss (wanted kind) | The Wrath face; a deity who asks for deeds, not only prayers | Time / faith and XP | Believer always; Doubter sometimes; Atheist rarely, as his own idea | A sword point down with a small ray of light (easy) |
| B | **Keep a vigil** | At his next camp he stays up praying instead of sleeping | Faith at night; it hooks into the dream system (built): the vigil night brings a dream from you, maybe a secret | Time (a skipped rest) / belief, a chosen dream | Devout, Believer; greyed for an Atheist (it is prayer) | A crescent moon over a small kneeling figure (easy). No candle: the candle already means belief on this scroll |
| C | **Spread my name** | Goes to the nearest town and preaches | The story's core line: "a land of a hundred gods where no one remembers your name" | Time / faith; pilgrim NPCs (the winning-back pilgrim) show up more often in that world | Devout always, Believer usually, Doubter rarely (shame); greyed for an Atheist | A raised open hand with your symbol over it (easy). Not a speech bubble: it would look like the quest-offer bubble |
| D | **Honour the fallen** | Goes to where a cemetery wizard fell and prays or lays a flower | Connects the cemetery, the ghost rescuer and the letter relic. Only regular cemetery wizards: erased ones were unmade and have no ghost to honour | Time / belief; the next ghost rescue is likelier; a small chance of the letter relic | Open to an Atheist (honouring the dead isn't worship), obeyed rarely | A small tombstone with a flower (easy) |
| E | **Climb to hear me** | Goes to a high place (Tower top, top of the Heidan stairs, a peak) | Hearing you better up high; chapter III "he wants proof". Hidden things are the most fun reward | Time / a whisper that reveals a secret (a spectrum's place, the hidden shrine, a rare's zone) | Doubter often (wants proof); Atheist rarely, as curiosity | A mountain peak with a star above it (easy) |
| F | **Raise a shrine** | Pays a lot of gold and builds a small wayside shrine at the next good spot | STORY.md "Wayside shrines": a later wizard of the same world finds it ("a shrine raised by Merlin, lvl 87"). A trace that lasts across wizards is the strongest pull for an idle player | Much gold / a lasting place that gives more faith to later wizards | Devout, Believer; greyed below | A small stone shrine with a hammer leaning on it (medium) |
| G | **Break an idol** | Finds a shrine of another deity and breaks it | The world has a hundred deities. It foreshadows "shall strike a god down", and in X he breaks your shrine the same way: you taught him that | Risk (the idol's followers send hunters or a boss) / big faith | Devout always, Believer sometimes, Doubter refuses ("not my fight"); greyed for an Atheist | A cracked statue with a hammer (medium). Dark tone: the author decides |
| H | **Guide a pilgrim** (later) | Walks a pilgrim NPC to a shrine (delivery kind) | Mercy face; reuses the pilgrim | Time / faith, a little gold | Like A | Two small figures walking: **fails the one-shape test** at button size. A pilgrim's staff with a scallop shell could work, but it is close to the pilgrimage icon (the walking wizard with a staff); to settle when it comes |
| I | **Cleanse a cursed place** (later) | Goes to Duenon (or another place of the dead) and purifies it | Sets you against the afterlife deities who court him; ties to Duenon sinking (art-notes) | Fights / faith; later the map shows less corruption | Devout, Believer | A water drop with a spark (easy) |

**Engagement**
- **Too many buttons:** the author's six plus nine is about fifteen squares, too many for one row. Answer: **unlock orders by chapter.** Each new button is a reward moment ("a new order"), and the row stays short early. A possible order: shrine and donation at the start, pilgrimage and hidden shrine after your shrine in II, statue and Climb in III, the rest later.
- **The atheist's scroll is all grey today** (quests decision: faith orders greyed for an atheist). Section 1 wants the believer and atheist games equally good. Non-worship orders (A hunt, D honour the fallen, E climb, a donation to the poor, the statue) could stay open to him, obeyed rarely and told as his own idea, like whispers.
- **Chapters VI to XI:** VI has "no altars" and X locks him as Atheist. Worship orders would be greyed there; non-worship ones may stay.

**Donation icons stay neutral** so the art doesn't wait on who receives the gold: a hand dropping a coin (donation), a heap or chest of coins (gigantic donation).

**Open questions** (asked one at a time; only the first two block the art)
1. ~~Which orders make the final list?~~ (decided)
2. ~~Which symbol is yours?~~ (decided: the ankh)
3. ~~Do non-worship orders stay open to an atheist?~~ (decided: yes)
7. What counts as an excess of gold for the gigantic donation? (playtests)
4. ~~Do orders unlock by chapter?~~ (decided: yes)
5. Who receives a donation? (parked)
6. Which orders work in chapters VI to XI? (parked)

**Dev's answers (2026-12-01):** (1) Today every order is a quest with a stage; a donation needs a new quest kind that finishes on the spot. (2) Giving an order costs no faith, only the wait (one order at a time). (3) The cemetery keeps no zone or stage, only name, level, age, dates, kills, falls and achievements (so D Honour the fallen would need a new field, if it ever comes back).

### Decisions (divine orders)

| Date | Question | Decision |
|---|---|---|
| 2026-12-01 | Which orders make the final list | **Eight:** pray at a shrine, pilgrimage, hidden shrine, knowledge statue, donation, **Hunt in my name** (kill some animalejos in one specific region), **Cleanse a cursed place** (for a while the random chance of corrupt enemies goes up, and he must kill 1 to 5 of them), **Climb to hear me**. Not for now: the gigantic donation, B vigil, C spread my name, D honour the fallen, F raise a shrine, G break an idol, H guide a pilgrim. The donation needs a new quest kind that finishes on the spot (dev) |
| 2026-12-01 | Which symbol is yours | **Always the ankh**, similar or identical to the ankh in the Faith UI and in the shrine (altar) scenes. STORY.md chapter X now has him break the ankh, not a cross. The cross belongs to other deities (the Tower altar's magenta cross) |
| 2026-12-01 | The ankh, precisely | **The altar-scene ankh everywhere.** The Faith ribbon icon (icon_faith_faith) may be redrawn later to match |
| 2026-12-01 | The gigantic donation | **Back, as a ninth order** (icon order_icon_donation_big). Offered only while he has an **excess of gold**; what counts as excess is an open question (no number without playtests), dev wires it |
| 2026-12-01 | Non-worship orders and an atheist | **Open to an atheist:** hunt in my name, knowledge statue, climb to hear me, cleanse, and the donations (per the donation question). As usual he takes it as his own idea; some he ignores, or brushes off ("what a weird thought"). Shrine, pilgrimage and hidden shrine stay greyed for him. Reverses part of the quests decision "Atheists and shrines" (completed_QUESTS) |
| 2026-12-01 | Do orders unlock by chapter | **Yes.** From the start: shrine, pilgrimage, donation, hunt in my name. After he finds your shrine in chapter II: hidden shrine. Chapter III: knowledge statue and climb to hear me. Chapter V: cleanse. The gigantic donation whenever he has excess gold |
| 2026-12-01 | Who receives a donation; which orders work in chapters VI to XI | **Parked** until the story is more polished (author). Still open |

---

## Decisions (author, 2026-11-25)

- **Signature miracles are BACK (author, 2026-11-25, reverses the line that dropped them):** at Devout the god's face picks one extra miracle (section 7: Mercy gives Sanctuary, Wrath gives Smite, Distant gives Providence). Art asked of the artist; dev builds them in step 5 with the god's face.
- **Miracle looks by belief level (author, 2026-11-25; my reading of his words, to confirm):** all three looks of each miracle are kept, final art in the review drop (fx_sanctuary_a/b/c 40x40 4 frames, fx_smite_a/b/c 32x64 6 frames, fx_providence_a/b/c 16x16 6 frames). Sanctuary: Doubter the plain shield (b, the cross was removed by the author 2026-11-26), Believer adds the round bubble (a), Devout all three (a, b, c, the hexagon). Smite: Doubter the sword of light (c, 'dagger'), Believer adds the jagged bolt (b), Devout all three (c, b, a, the pillar). Providence: one of its three at random. Atheists keep the invisible hand, no visible miracle. Providence is the effect of the god's touches on the ENVIRONMENT (runes, books, doors, mouths and other hotspot elements: the clickable spots, built; plan archived as completed_HOTSPOTS); healing and attacking touches keep their own effects (heal, hit; Sanctuary and Smite are the miracles). Which of its three looks plays is random (author, 2026-11-25).
- **Sanctuary rules (author, 2026-11-26, multiple choice):** with a Mercy god every heal touch also raises a Sanctuary on the wizard (a heal bonus, no separate action). It takes hits by belief level: Doubter 1, Believer 2, Devout 3 (same as its number of looks); each enemy attack, boss or not, uses one hit and moves the strip one frame on (fade, crack, dashed). Doubter, Believer and Devout all get it, looks by level. Final art: fx_sanctuary_a/b/c, fx_smite_a/b/c in the review drop, Smite b restyled; waiting for his yes. Open: faith cost of the bonus, what a refused/Atheist heal does (nothing, the hand has no Sanctuary), whether a new heal renews it.
- **Miracle art picked (author, 2026-11-26; supersedes the three-looks mapping above):** Sanctuary = only c (the hexagon), drawn as 1, 2 or 3 nested layers by belief level (Doubter 1, Believer 2, Devout 3) with the hits as decided. Smite = c (sword of light) for Doubter and Believer, a (the pillar) for Devout. Sanctuary a and b and Smite b stay unwired in the review drop. Providence unchanged (random of three). Dev wires them in step 5.
- (superseded, kept for the record) No signature miracles (sections 5 and 7): the scene spells and scene heals are already the big miracles. The god's face stays (prayers, console lines, glow colour) but picks no extra miracle.
- **The candle** sits on top of the stats/XP box, right aligned; long wizard names must never run under it (the name is clipped or shrunk first). Four static drawings, one per belief level (art asked in docs/art-notes.md).
- **Nudges must work everywhere with console text**: the god clicks a rune, a book, a destination, a cave or mine mouth, or any part of an intersection (for example the Tower crossing) to suggest he goes or does it. Needs clickable spots in the scene data (hotspots per scene: a rect, what it suggests, where it leads). Step 6.
- Built 2026-11-25: step 1 (src/faith.js, cap), and from step 2 the equal touch cost at every level, the weaker Doubter heal (config.belief.doubterHealFactor) and self-reliance (selfReliance(): extra XP and crit as belief falls). Still to do in step 2: the candle (waits for art).
- Built 2026-11-25: step 3 part 1, the invisible hand (src/hand.js). Left in step 3: the winning-back actions.
