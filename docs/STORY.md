# The story: script per chapter

Stage 3 of the roadmap. This is the text for every chapter scroll, the console lines between chapters, the deaths and the two endings, revised from the author's 2018 arc (`wizardidle-old-ideas/historiaperlevel.txt`, summarised in [ideas.md](../ideas.md)). It is a script, not code: `src/story.js` still holds only the Prologue, I and II. The final battle's mechanics (souls of erased wizards, the rewind) are planned in [plans/ERASURE.md](plans/ERASURE.md); faith, rescuers and true death in [plans/for_implementation_faith.md](plans/for_implementation_faith.md).

## Decisions

Decided by the author on 2026-11-12, one question at a time.

| Question | Decision |
|---|---|
| Voice | **The scroll speaks to you, the god.** The player *is* the wizard's god (divine touch, faith), so when he turns on "you" it lands on the player. |
| Arc | **Free to revise**; the 2018 beats are inspiration. |
| Hooks | **A secret behind the exile, a recurring stranger, a cliffhanger last line.** |
| The world | **Hyperpolytheist:** a hundred gods. Midas has his own; the wizard prays to you, the "wrong god". |
| The secret | **A prophecy:** an exile heard by a single god will strike a god down and rise as **the Omni, god of gods**. The dead hunger for his soul, but **only a crown can feed them**, and the crown that bends his road is cursed forever. |
| Why exile, not death | **Midas wanted no part in it:** killing him would feed the dead and bring the curse. He exiled him and never touched him. |
| Midas's fate | **The curse found him:** exile counted as bending his road. The boy he spared kills him (VII). |
| The stranger | **Your mask:** the hooded healer (already in the game: the divine revive leads to his cabin) is you, the god. |
| Your motive | **He is your believer, and you believe prophecies can change.** |
| The lynching | **A gamble to change fate:** you held back on purpose, betting a broken man would never strike a god, ready to catch him at the edge. |
| The afterlife gods | **They court him:** they planted the staff, and after the lynching they whisper, "We would never have watched." |
| The staff | **One staff that changes**, made by the dead: cracked (60), seems sacred (90), shows its makers in the lava (130), carried off by the seer (149), reforged at 200 under its true name, `{staffName}`: a random name made in the first game and kept in every loop. |
| Prophecy reveal | **In pieces:** III, the red rune (128), Midas at VII; the seer gives the last line at XI. |
| Deaths in play | **Falls, not deaths:** he lies injured, almost dead (a new sprite on the ground, still to find or draw). Your touch sends the hooded healer; otherwise a rescuer (plans/for_implementation_faith.md). Rarely nobody comes: a **true death**, and his soul waits in purgatory until the end of days. |
| True death rule | **Always possible while you can click to revive him,** except before Chapter I's fork is done (2026-12-09, plans/MAIN_QUEST.md: the caravan and the shaman are locked until then) and while he has no rescuer at all (Path B until he finds one, plans/MAIN_QUEST.md decision 25). Where the story takes that click away, the story protects him: the corrupt staff (VI), the scripted escape (VIII), the Last Escape scroll (X, plans/for_implementation_faith.md), the reforged staff (XI until the final battle). |
| V vs IX | **V is a moral shock** (guilt for the harm he did). **IX is depression and questions:** why didn't you protect me? X answers it. |
| The seer | **Guards the staff in Heidan.** At XI she fights him for it, yields (she lives) and gives the last line (2026-12-09, plans/MAIN_QUEST.md). **She sees the loops:** in echo games she counts your rewinds; that is her own curse, she remembers every time jump. |
| The Tower at 139 | **The corrupt staff drags him there**, hungry for a king. |
| Your shrine | **He destroys it in X.** After breaking with you he walks back to the shrine he found in II and breaks it with his bare hands; the candle goes out. Animated. From then on it stays broken (and the museum shows it broken). |
| Self-crowning (XI) | **A dark irony:** he has worn Midas's crown and its curse since VII; by crowning himself in ash he bends his own road and makes the curse his forever (harder XI; 2026-12-09, plans/MAIN_QUEST.md). |
| Ending: you win | **You unmake his soul.** The game ends, a museum, then a new wizard: for a god time is nothing, so a new game is you going back in time. The cemetery shows his name **reversed and struck through**. |
| Ending: he wins | **He becomes the Omni and engulfs the universe** to make a new one. The save becomes a **black museum, blocked forever**: chapter scrolls, snapshots of each chapter's moment, stats, map. |
| Echoes | **Small echoes, only after an erasure:** a different Prologue and a few déjà vu lines. Never after a true death or the kill button. |
| Final battle | The souls of erased wizards help him, **one by one** (plans/ERASURE.md); the museum's final snapshot shows them. |
| Length | **Short scrolls + console beats.** |
| Variable phrases | **Each scroll changes a little with the moment:** one phrase by the wizard's belief level, one by the place he is in, and one déjà vu line in echo games (see *How the variables work*). |
| Chapter triggers | **Main quest steps, not levels** (2026-12-09, plans/MAIN_QUEST.md). The levels in this script are the old triggers, kept only as a rough guide; the console beats become quest steps. |
| Midas's crown | **He takes it at VII and inherits its curse** (2026-12-09): the mages hunt him everywhere but the City and the Tower, and the riot climbs until the lynching. |
| The tarot reader | **The old card reader of the Forest (plans/TAROT.md) is the underworld's mouth** (2026-12-09): her reading picks III's path, her false omen sends him into the lynching, and IX reveals her. |

**Small choices made while writing** (change any freely): the wizard is "he", as the code already prints; Midas's last words.

## The prophecy

> An exile, heard by a single god,
> shall strike a god down
> and rise as the Omni, god of gods.
> The dead will hunger for his soul,
> but only a crown can feed them.
> And the crown that bends his road
> shall be hunted by chaos and misfortune, without end.

| Where | What the player learns |
|---|---|
| I (10) | Midas read the sentence himself and never looked at him |
| III (50) | On the exile scroll: *"An exile, heard by a single god…"* |
| 128 | The red rune: *"…shall strike a god down…"* |
| 139 | Sorceresses flee from his face, whispering a verse |
| VII (140) | Midas: the crown that feeds the dead, the road that was bent |
| XI (200) | The seer: *"…and rise as the Omni."* |
| Museum | The whole verse |

## The stranger (you)

| Where | Sighting |
|---|---|
| I (10) | A hooded healer carries him to a cabin he can never find again; he never sees his face (always, in every path: homes are only for rest) |
| II (30) | Bandages his arm, smiles as if he already knew your name |
| 40, 70 | Watches from the forest; leaves bread and bandages |
| V (110) | "Guilt is a kind of prayer. Who are you praying to now?" |
| 120 | Kneels at a shrine. Who does he pray to? |
| VIII (149) | Watches the lynching, hands folded, and does not move |
| IX (160) | Never leaves his side; becomes his friend |
| 170 | Hums one of your hymns |
| X (190) | The wizard recognises his hands |
| Final battle | Blocks the road; the hood falls; your face |

## Fitting the screen

The scroll font is `0.04 × objectSize`, so the scroll is about 25 em wide: roughly 40–45 characters per line of centred Munro, and 22–25 lines under the title on desktop and phones. About 110–140 words fill it without scrolling. Every scroll below stays under 100 words even with its longest variants. Line breaks mark paragraphs (`<br><br>` in code).

## How the variables work

The scroll texts and their slot variants live in `src/data/chapterTexts.js` (the game and the Texts mode both read it); this file keeps the design. Each scroll has a fixed text with at most three slots, filled when the scroll opens:

| Slot | Filled from | Variants |
|---|---|---|
| `{name}` | `wizardName()` | |
| `{zone}` | the current zone's display name | |
| **⟨path⟩** | the Fork 1 path of Chapter I (plans/MAIN_QUEST.md); Chapter I only | Road · Wilderness · Shaman |
| `{shrineZone}` | the zone where he found your shrine in Chapter II (saved then, `state.story.shrineZone`) | |
| `{staffName}` | the staff's true name: a random name made once, in the first game of the world, and kept in every loop (`world.staffName`) | |
| **⟨place⟩** | the current zone's **scenery** (a new field in `src/data/zones.js`) | 6, below |
| **⟨faith⟩** | the **belief level** at that moment (plans/for_implementation_faith.md 3.1) | Devout · Believer · Doubter · Atheist |
| **⟨echo⟩** | `world.erasures.length > 0` (plans/ERASURE.md) | *normal* · *echo*; `{loop}` = `world.loop` |

A slot whose variant is "—" prints nothing. Faith slots are left out where the story locks faith (VII, X, XI); place slots where the place is fixed (IV Dueñon, VI Volcano, VII Tower, XI Heidan).

**Sceneries** (16 zones in 6 groups):

| Scenery | Zones |
|---|---|
| **open** | Prairie, Town |
| **wild** | Forest, Swamp |
| **cold** | Tundra |
| **hot** | Desert, Dunes, Volcano |
| **deep** | Cave, Grotto, Mine, Duenon |
| **walls** | City, Castle, Tower, Heidan |

---

## The chapters

*The text of every scroll is in `src/data/chapterTexts.js`, not here: edit it there (or in the Texts mode, then hand it over). Below stay each chapter's notes and console beats.*

*Since 2026-12-09 every chapter and console beat opens by a main quest step, not by level (plans/MAIN_QUEST.md). The levels below are the old triggers, kept as a rough guide.*

### Prologue: The Beginning (lvl 1)
*He always starts in the Prairie (exiled from the Tower); faith is 0. No slots. It opens by itself with a new wizard and ends by itself: three zones seen and five falls (days to join when the day cycles exist), then Chapter I opens without the player.*

**Text:** `src/data/chapterTexts.js` (`prologue`).

### Prologue, after an erasure (echo)
*Replaces the Prologue when `world.erasures.length > 0`.*

**Text:** `src/data/chapterTexts.js` (`prologueEcho`).

### Chapter I: The Exile (opens with Fork 1, when the Prologue ends)

**Text:** `src/data/chapterTexts.js` (`ch1`).

### Chapter II: Devotion (lvl 30)
*Main quest: kneeling at **the forgotten shrine** (yours: the small ankh with one candle, not a normal shrine) ends the chapter; a belief goal is only a bonus. He finds it by chance: each normal shrine he meets, entered or passed, raises the chance until it is certain (plans/MAIN_QUEST.md, *Chapter I to II*, 2026-12-12). Its zone and scene are saved for X. Before it, every path ends with a quiet tail and one line: the uproar over the exile dies down and the walled places open again; the shrines reopen silently. Event (exists): the altar, faith ×2, the Divine crosier. Its console line already changes with the divine touches used. The stranger here is the mysterious healer, awake for the first time (the sighting at 30 below), drawn with the existing healer art (see Notes), not a new hooded figure.*

**Text:** `src/data/chapterTexts.js` (`ch2`).

**Console, lvl 40:** A hooded man watches {name} from the edge of the {zone}. · When {name} looks again, he is gone.

### Chapter III: Knowledge (lvl 50)
*Event: faith multiplier halves. (Professions plan: the second trade opens here.) Main quest: Fork 2, picked by a tarot reading: A, the Tower library (Midas seen, he escapes; the upper floors stay sealed); B, the seer's old apprentice. The scroll still needs one path phrase.*

**Text:** `src/data/chapterTexts.js` (`ch3`).

**Console, lvl 60 (event):** {name} pulls a cracked staff from a dead man's grip. · The wood is cold, and old, and humming. · The dead man is smiling.

**Console, lvl 70:** Someone left bread and bandages by {name}'s camp. · The footprints lead nowhere.

**Console, lvl 80 (event):** The cracked staff splits in {name}'s hands. · Something inside it is glowing.

### Chapter IV: The Forbidden (lvl 90)
*Event: the staff seems sacred. It wakes in Dueñon, the hard zone; then its hunger sends him to the City, the Town and the Desert for the rampage that ends this chapter; V opens where he wakes (plans/MAIN_QUEST.md, decision 26). One stranger lives through the rampage; the seer finds him later, and he is how she knows in VIII (decision 29). Always Dueñon (a deep zone): no place slot.*

**Text:** `src/data/chapterTexts.js` (`ch4`).

**Console, lvl 100 (event):** {name} masters the staff. Enemies fall faster. · Every death costs him a little faith. He doesn't seem to notice.

### Chapter V: Repentance (lvl 110)
*Event: damage bonus and faith loss removed; faith rises again, less than in II. A moral shock. Main quest: V opens where he wakes after IV's rampage, the staff's kill count through the City, the Town and the Desert (strangers fall to one spell each, and any humanoid outside Heidan and Dueñon counts too). It ended in a blackout; he wakes where the last one fell (plans/MAIN_QUEST.md, decision 18). The one survivor crawled away before he woke, so "every one of them" is every body he found; he does not know (decision 29). No pilgrims. Fork 3, by belief: Penance, Restitution, Protection.*

**Text:** `src/data/chapterTexts.js` (`ch5`).

**Console, lvl 120:** {name} sees the hooded stranger kneeling at a shrine. · Who does he pray to?

**Console, lvl 128 (event, red rune):** {name} finds a red rune in the ash. · Words are burned into it: *"…shall strike a god down…"* · On the back, a map: a mountain made of fire.

**Console, lvl 129 (event, volcano):** The rune burns in his palm and drags him into the Volcano. · He can't leave until the mountain gives back what it hid.

### Chapter VI: Corruption (lvl 130)
*Event: ×2–3 damage, no altars, faith only falls from here; when he falls, the staff raises him. Always the Volcano: no place slot.*

**Text:** `src/data/chapterTexts.js` (`ch6`).

**Console, lvl 139 (event, tower):** The staff pulls {name} through ash and stone. · He stands in Midas's Tower. The doors seal. · The staff is hungry for a king. · Sorceresses see his face and flee, whispering a verse.

### Chapter VII: The Ascent (lvl 140)
*Event: Midas is dead and gone for good (he never returns; the Tower has no boss from now on). He wears Midas's crown and its curse: mage hunters everywhere but the City and the Tower, a riot that only climbs (plans/MAIN_QUEST.md). No mages in the City or the Tower until the lynching. Always the Tower; faith is falling: echo slot only.*

**Text:** `src/data/chapterTexts.js` (`ch7`).

### Chapter VIII, Part I: Overthrow (lvl 149)
*Event: the lynching, linear (plans/MAIN_QUEST.md): the false tarot omen; no one saw the rampage of IV until the seer tells the mob, and the riot becomes the lynching (decision 27); she learned it from the one stranger who lived, whom she found (decision 29); the torture chamber, seven places, the seer at one of the last three. The seer's curse (no healing, no rest), only battles, no loot; he always falls in the end, so Part II always follows and the staff is always taken. After it the mages return: the Tower is full of mages again.*

**Text:** `src/data/chapterTexts.js` (`ch8a`).

### Chapter VIII, Part II: The Escape (on death during the lynching)
*Event: up to lvl 150; the seer carries the staff away; achievement "lynched".*

**Text:** `src/data/chapterTexts.js` (`ch8b`).

**Console, lvl 150–159 (at shrines):** {name} prays at the shrine. Nothing answers.

### Chapter IX: Vindication (lvl 160)
*Event: gains faith again, everything back to normal. Depression and questions. Main quest: the healer walks beside him with fixed bubble talks (no reply choices), and IX has its own steps: errands with the healer, shrines that do not answer; the tarot is revealed as the underworld's tool.*

**Text:** `src/data/chapterTexts.js` (`ch9`).

**Console, lvl 170:** The healer hums a hymn while he works. · It's one of yours. {name} never taught it to him.

### Chapter X: Disobedience (lvl 190)
*Event: faith locked at Atheist (plans/for_implementation_faith.md 3.8): refuses all help, no altars, more bosses. He carries the Last Escape scroll (plans/for_implementation_faith.md 3.7): at 0 HP it tears him away and heals him, and each use burns it a little. Faith is locked: echo slot only.*

**Text:** `src/data/chapterTexts.js` (`ch10`).

**Console, lvl 190 (event, the broken shrine), step by step:** {name} leaves the road. He knows where he is going. · He walks back to the {shrineZone}, to the shrine where he first felt you. · It is still there. The candle is still lit. · He breaks the ankh with his bare hands. Cracks run through the stone, and it bursts apart. *(the shattering animation)* · The candle gutters and goes out. A thin smoke rises. · Somewhere, you feel it.

**Echo (console, as the candle goes out):** You have watched this candle go out before.

**Console, lvl 190 (event, the Last Escape, right after the shrine):** {name} writes one last scroll, for himself alone. · No god will carry him now. He will carry himself.

**Console, Last Escape used:** The scroll tears {name} out of the fight and closes his wounds. · A new burn spreads across its edge.

**Console, lvl 199 (event, Heidan):** {name} learns where the seer took his staff: Heidan. · He walks to Heidan. He will not leave without it.

### Chapter XI: The Return of the King (lvl 200)
*Event: before Heidan, the voice from below gives him a ward against the seer's no-heal curse; then a real battle with the seer, who yields and lives (plans/MAIN_QUEST.md); the Last Escape scroll burns to ash as he takes the staff; from now on {staffName} raises him when he falls (no true death until the final battle). ×2–3 damage, faith icon gone, XP bar full and dark red, more bosses and the Megaboss (the curse), the healer can appear. Always Heidan, faith locked: echo slot only.*

**Text:** `src/data/chapterTexts.js` (`ch11`).

---

## Falls and deaths (console)

| Moment | Lines |
|---|---|
| He falls (any time) | {name} falls, broken, somewhere in the {zone}. |
| Your touch | A hooded healer lifts him and carries him away. *(then the cabin event, as today, ALWAYS: no home takes the cabin's place, plans/MAIN_QUEST.md REVIVE RULE)* |
| A rescuer comes | One line per rescuer, in plans/for_implementation_faith.md (caravan, shaman, gravedigger, ghost, potion, alone). |
| He falls in VI | The staff drags {name} up before he touches the ground. |
| He falls in X | The Last Escape scroll (see Chapter X). |
| He falls in XI | {staffName} drags {name} up, burning. · He does not thank it. |

### True death (rare: nobody comes)
*Only where you could have revived him: never before Chapter I's fork is done, never while he has no rescuer at all (Path B until he finds one; a ghost rescuer counts), never in VI, VIII, X or XI (see the true death rule). Skull sprite, cemetery record with the cause, back to the name screen (plans/for_implementation_faith.md). A regular cemetery death, not an erasure: no echo slot.*

**Text:** `src/data/chapterTexts.js` (`trueDeath`).

## The final battle (console)

- **The healer appears:** A hooded healer blocks the road. · "You don't have to do this," says a voice {name} knows.
- **A soul enters** (one by one, one per erasure, up to 5; plans/ERASURE.md): The air cracks. A translucent wizard steps beside {name}. · {reversedName}. You erased him once. · He remembers.
- **The healer falls (the reveal):** The healer's hood catches fire. · White-gold flame climbs his cape and burns it away. · When the light fades, your face looks back at {name}. · Golden rays break behind you. Your wings open.
- **Phase 2, the wings burn:** Your wings catch fire. Light drips from them like smoke.
- **Phase 3, no wings:** The last of your wings falls away in ash. · Only you are left, and him.
- **Each round:** the wizard attacks, the souls attack, then you choose: heal or hit.

### Epilogue: The Unmaking (if you win)
*Then the museum (scrolls, snapshots, stats, map), the cemetery shows his name reversed and struck through, and a new wizard can begin: the echo game.*

**Text:** `src/data/chapterTexts.js` (`epilogueUnmaking`).

### Epilogue: The Last Light (if he wins)
*Then the black museum, blocked forever: outside a scroll, the scene and the console are one black mass.*

**Text:** `src/data/chapterTexts.js` (`epilogueLastLight`).

---

## Notes for the code (stage 3)

- ~~**Fix the chapter keys**~~ (done 2026-11-17: IX `lvl160`, X `lvl190`, `lvl199`, XI `lvl200`).
- **Scroll slots:** each chapter's `text` becomes a template with `⟨place⟩`, `⟨faith⟩` and `⟨echo⟩` keys and a small table of variants, filled by one function when the scroll opens (`{name}`, `{zone}`, `{loop}` too). Zones get a `scenery` field (open, wild, cold, hot, deep, walls); faith uses the belief level from plans/for_implementation_faith.md 3.1.
- **Snapshot the filled text:** the museum shows each scroll as it was read, so store the filled text (not the template) with the chapter's snapshot.
- **Console beats** (40, 60, 70, 80, 100, 120, 128, 129, 139, 150–159, 170, 190, 199) go in a separate `beats` table, so chapters stay readable. Since 2026-12-09 they are keyed by main quest step, not level (plans/MAIN_QUEST.md).
- **Echo slots** read `world.erasures.length > 0` and `world.loop` (plans/ERASURE.md). Never triggered by a true death or the kill button.
- **Falls:** the skull (`muerto.png`, found by name through `src/media.js`) is kept for a true death; a fall needs a new sprite of the wizard lying injured.
- **Snapshots for the museums:** at each chapter save a small record (zone, background, NPC, level, key stats, the filled scroll text), not an image, so the save stays small. The final battle's snapshot includes the souls.
- **Two epilogues:** `specialEnd` becomes `endGodWins` (museum, then a new wizard) and `endOmni` (black museum, the app blocked forever).
- **Midas is gone forever after VII:** zone bosses keep returning in play, but Midas never appears again once he dies in the Tower; the Tower has no boss, and his golden-ray heal exists only before VII (ideas.md, "Bosses return, except Midas").
- **The Tower's people:** no mages in the City or the Tower from VII until the lynching (149); after it the Tower is full of mages again.
- **The staff's name:** `world.staffName`, a random name generated in the first game and kept across every loop and new wizard.
- **The art (chosen by the author):** the stranger is today's healer in a snug hood of his cape greens; the reveal burns hood and cape in holy fire into the true form (white and gold, halo, rays). Final battle in three phases: great wings of light, wings burning, no wings with charred remnants. The shrine breaks as D3, shattered (cracks, a burst of stone, a stub on the base, the candle out); the broken state stays.
- **The broken shrine (X):** save the zone of the Chapter II shrine; at 190, after the scroll, he travels there (like the Volcano and Tower pulls), the shrine is shown lit, the destruction animation plays, then the Last Escape event. Afterwards the shrine is drawn broken, candle out, wherever it appears (later visits, the museum).
- **Art for the story:** the god's own shrine (II), its destruction animation and its broken state (X); a hooded stranger sprite distinct from the ordinary hooded figures (II onward); the wizard lying injured (falls).
- **Dropped from 2018:** drinking Midas's essence so the god can't revive him (the falls model replaces it); Midas becoming the Tower's boss.
- **Scroll format:** title in `.titles`, the subtitle under it, short `<br><br>` paragraphs; the last line can use `.subtitles` (dark red, bold).

## Story ideas (to place in a chapter)

- **Wayside shrines** (the author, 2026-11-24, from the faith rework): the game already has one stone mini-shrine per game, destroyed in an episode. Idea: let a Devout wizard build it, and let a later wizard of the same world find what is left of it ("a shrine raised by Merlin, lvl 87"). Which chapter, who destroys it and why: to decide.
