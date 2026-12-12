# Archive

Finished work moved out of the working files (journal entries, done or dropped ideas,
fixed bugs, approved sounds and art), so those files stay small. Append only: add with a
simple `cat >>`, never read or edit it as part of normal work.

## 2026-11-14 from ideas.md: done or dropped ideas

- ~~Link to the legacy version from inside the game (help or stats scroll).~~ *Dropped 2026-11-10:* the author decided there's no link to `/legacy/` from the game or the README.
- ~~Fix the typos in player-facing text.~~ *Done by dev in phase 4 (2.0.0):* fourteen kinds of typos fixed ("the Grute" → "the Grotto", "shire" → "shrine", "restauration" → "restoration", …). See CHANGELOG.md.
- ~~Publishing: would `wizardidle-old-ideas/` and `tools/` go live with the site?~~ **Resolved 2026-11-10:** the author keeps both **local only**. They're untracked on `dev` and listed in `.gitignore`, and the files stay on disk in the main checkout.
- ~~Professions: keep the old trio (Alchemy, Enchanting, Writing) and the 15 recipes, or rethink them? What should each item actually do (e.g. teleportation scroll ↔ map rework, divine binding ↔ faith)? Does the wizard pick one himself (free will) or does the player choose? One at a time or several, with their own levels? What do they produce: gold, faith, items, spell boosts? Do they tie into the faith rebalance or atheism?~~ **Decided 2026-11-11:** see "Decisions" in [docs/PROFESSIONS.md](docs/PROFESSIONS.md); a few smaller questions remain there.
- ~~Should the dev console (`exe()`, unlocked by clicking name → level → faith icon) stay in v2 as a secret, or move behind a debug flag?~~ **Decided 2026-11-12:** behind a flag: the dev test bar (`src/dev/tests.js`), on while developing, switched off by the deploy.

## 2026-11-14 from ideas.md: journal entries up to 2026-11-13

### 2026-11-13: Enemies arrive their own way
- The author's playtest notes ("flying enemies arrive from the air, floating ones float in, those that hide jump into the scene, underground creatures come out of the ground"), done with code on the plain sprites as the author asked, no new art: `src/ui/entrances.js`. Six ways by family: **fly** (angelicus, demon, dragus; arcangel, fenix) glides down from the upper right with wingbeats and lands; **float** (spectre, ether, eye, elemental, infraespectro) drifts in, fading in and bobbing; **rise** (slime, polypoid, ent, umigubi, mummy, skeleton, the hydras) pushes up out of the ground line with dust; **jump** (rogues, imp, creatures, shortie, elf, amazon) leaps in on an arc and lands squashed with dust; **blink** (wizards, wizardesses, vampire) flickers in, opening from a line; everyone else **walks** in from the right with steps. Bosses and new hydra encounters too (a growing head keeps its own animation).
- The game waits while it arrives (about 0.9 s); it waits for the sprite to load first, so a first-time sprite isn't skipped. Nothing plays in a simulation or in the background.
- Dev bar: "Fight now: arrives ..." for each of the six.
- No art asked for now; real run or flight strips from the artist could replace the math later for some families.
- Tests: real-browser frames of all six; gameplay suite 0 errors.

### 2026-11-13: He stops at the door before going in
- The author (playtest notes, then "doors outside too"): before entering an inn or a dice house in the Town or the City, he walks to the street that shows its door (if he isn't on it), walks to the door, stops a moment (0.4 s), then the fade takes him inside. The doors were already in the street art: the Town's open doorways (stages 4 and 5), the City's saloon doors by the beer poster (stage 4) and the door by the dice sign (stage 1). `STREET_DOORS` in render.js; no art needed. Simulations and the page in the background go straight in, as before.
- Tests: real-browser trace of the Town inn (street, doorway, stop, inside, sleep, out); gameplay suite 0 errors.

### 2026-11-13: Belief levels: two meters (decision)
- From the author's playtest notes, the author chose **two meters**: faith stays the currency the god spends; belief becomes its own bounded meter moved by moments (a critical heal or the final blow a lot, normal touches a little, leaving him to revive alone a lot down), the four levels read from it, and the story can lock it at "lost" (a symbol, not -inf). Recorded in docs/FAITH.md Decisions; the planner details weights, bounds and what counts as critical before it is built.

### 2026-11-13: Sleep and dreams (docs/SLEEP.md), first version
- The planner's sleep plan, asked for by the author: when he rests he walks to his bed or to the sleeping bag, the sleep spell plays, the scene fades to dark (about 2 s), and when tonight has a dream its 1-3 lines appear softly over the dark one after the other (pale for dreams, reddish for nightmares) and stay in the console; then it fades back and he wakes as before (camping: he walks back from the bag).
- Dreams: a story dream on the first rest after a fall or a chapter (`run.storyDream`); otherwise `config.balance.dreamChance` (0.15, to decide: "how rare" is open) of a random dream or nightmare, nightmares more likely when faith is not positive (until belief levels exist). Pure story: picked with the looks' random, only when drawn, no effect on play; simulations unchanged. Stats: `sleep.inn`, `sleep.camping`, `dream.story`, `dream.random`, `nightmare.random`.
- STAND-INS until the art and the story script: the inns have no beds, so he goes to the Town inn's door to the rooms, a free spot in the City inn, the Desert inn's carpet; he doesn't lie down (no sleeping pose yet); the dream lines in `src/data/dreams.js` are placeholders for the story script. Asks for the artist: beds in the inn backgrounds (or a bed sprite), the wizard lying in bed / in the sleeping bag, optional faint dream images.
- Dev bar: "Sleep: Town inn, with a dream" and "Sleep: camping, with a dream".
- Tests: real-browser capture of the camping scene (walk, dark, the fall dream over the dark, wake, walk back); gameplay suite 0 errors; seeded simulation runs fine.

### 2026-11-13: Into a shrine on foot
- The author: entering a shrine should be a walk, like a change of scene, not a fade. Every place without a door (shrines, statues, inns outside the towns) now works that way: he walks out to the right, the place appears, he walks in from the left (`enterPlace`). Places with a door keep the fade and the door; waking up in the healer's cabin keeps its plain fade (`fade = true`). When he is already in the place (back to the same shrine), only who is there changes, with no walk.
- Tests: real-browser trace of the shrine scenario (out, into the shrine with the mystic, the offering, out again); gameplay suite 0 errors.

### 2026-11-13: Sounds for the new attacks: what to reuse, what to find
- The author asked which sounds can be reused for the new attacks and which to find: `docs/SOUNDS.md`. Today every attack plays only its spell's school sound when the blow lands, so long animations are silent until the end. Twelve existing files can cover most moves and scene spells (by name and length; the author confirms by ear); ten are to find (thud, rumble, bow, hooves, roll, roar, squelch, wind, stone, bite). Nothing wired yet: waiting for the author's choice.

### 2026-11-13: Hydras: their wounds stay, a word on the heads
- The author: a hydra doesn't heal from one battle to the next, only when a new head grows. When the wizard falls against a hydra, the share of its HP left is kept (`state.hydraHealth`); the next encounter with that hydra starts with that share of its new HP ("The hydra still bears the wounds of their last battle"). A growing head brings its HP back in full, and killing it forgets the wound. The share (not the HP) is kept so a wound from many levels ago still means something.
- The author: short info on the heads. When a head grows: "Each head cut off grows back with more life: 3 of 5 heads", or at the last head "the next one cut off is for good". The bestiary's Secrets section explains it in one line once a hydra has been met.
- Gameplay change from the author's own rule (no new number). Tests: a real-browser run (wounded at 36%, back at 36% next fight, full again after a head grew).

### 2026-11-13: The revive in order: rings, fade, cabin
- Bug (the author): the divine rings of a revive played over the wizard already standing and the fade started at once. Now the rings play over him where he fell (the game frozen for 0.65 s), then the fade, then he is in the healer's cabin, and the cabin's event starts after the fade. In a simulation or in the background it goes straight to the cabin, as before.
- Tests: a real-browser capture over 3 s (rings over the fallen pose, the dark, the cabin, "wakes up perplexed").

### 2026-11-13: Author's playtest notes: stray lines and flicker
- Bug (the author): two lines of pixels by the fallen wizard, left and bottom. Each spell effect drew one step past its last frame to "leave the canvas clear"; 6 sheets have spare cells, and many have pixels in their 1-px gutters, so a sliver (or a whole spare cell) could stay on the spell canvas. The last step now only clears, and each frame is copied out at 1:1 before scaling, so no neighbour cell or gutter is sampled.
- Bug (the author): flicker when animations change. The wizard, his poses and the enemy wiped their canvas before the new image was ready, so an image not yet cached left a blank frame. They now clear only when the image is ready (and a late image for an enemy that is gone is not drawn). Animation strips (wizard, walk, hydras, bosses, enemy moves) also use the 1:1 copy (`drawFrame` in render.js).
- Tests: the gameplay suite, 0 errors (it caught a first try that used the copy canvas before it existed); a real-browser close-up of the fallen pose, clean. Visual only: simulations unchanged.

### 2026-11-13: Medusa's artefacts in the game
- The artist's two artefacts (approved by the author) are the rare find against Medusa's gaze: a mirror shield or a gorgon's-eye amulet (which one is for the looks), drawn where the find twinkle was, the size of a book, and named in the text ("finds a gorgon's-eye amulet!", "takes the ... and continues").

### 2026-11-13: Boss effects built
- The planner's "Boss effects" (docs/SCENE_SPELLS.md) are in the game (`src/bossEffects.js`, numbers in `config.balance` to tune): Medusa's gaze turns him to stone for 2 turns, 1 in 4 gazes (she hits freely; he breaks free after); after his first stone, 1 find in 20 is the mirror shield that makes him immune for good (art asked from the artist); King Midas's golden rays heal him 15% of his max HP at most twice per fight, and the god's touch while they spin stops the heal; the blizzard (Rainbow) makes him skip his next attack half of the time, the earthquake (Protromus) makes his next spell miss half of the time, the poison cloud (Kkck) hurts him 4% of his max HP for 2 turns.
- The boss's attack now follows from the spell the game picks (its place in the zone's list), so the effects are part of the game and the simulations play them; the looks play that same attack. The stone ends when the game says (no more 2.5 s timer).
- Playtest `docs/playtests/2026-11-13-boss-effects` vs the baseline: pace barely changes (idle ~41 h, active ~16 h to level 200), since bosses are rare (1.5% of fights). With bosses at 50% in test runs every effect fires; the artefact came after 1-3 stones each time.

### 2026-11-13: Dev bar: real fights instead of drawn previews
- Bug (the author): the boss, hydra and enemy previews drew the creature on top of whatever fight was running. They are now **"Fight now"** actions: the current event ends (every clock stops, the fight and the scene are cleared, the wizard is back in his place at full HP) and a real fight starts with the game's own code (forced event and chances, like the scenarios, but without a reload): 5 bosses, the 3 hydras, and one enemy for each attack move. The two hydra growth previews reset the scene first.

### 2026-11-13: Hydra attacks and weaving heads
- Merged the artist's hydra art (approved by the author) and wired it: while a hydra is on screen its heads weave (idle strip for its head count); it attacks with a strike (the front heads bite) or, half of the time when its spell has one, a cast with a scene spell from frame 5: the Swamp mother's poison rain, poison cloud or earth spikes, the Dunes hydra's curse, fire rain or fire tornado, the ice hydra's new frost breath, blizzard or ice spikes. A new head still grows in with its animation, then the weaving goes on at the new size. The strike or cast is picked for the looks only (never the game's random).

### 2026-11-13: Hydra attacks and moving heads (artist)

- The author asked for hydra attacks (some ordinary, some scene spells) and heads that move. Tried three head motions (sway, bob, weave); **the author chose weave**: each head traces a small circle, out of step, bending from where its neck meets the body.
- For every head stage of the three hydras: idle (weave), strike (the heads lunge in turn and bite: venom for mother, dark sparks for hydskon, frost shards for icedra) and cast (heads rear up glowing, then thrust into a scene spell). Scene spells match each hydra's spells: mother poison rain, poison cloud, earth spikes; hydskon curse, fire rain, fire tornado; icedra a new frost breath, blizzard, ice spikes.
- Added to the review page (`wizardidle-old-ideas/tools/boss_review/index.html`, "Hydras" section). The author approved them all and they were sent to dev.

### 2026-11-13: Scene transitions (option B) and a scene director
- The author found scene changes unreliable (shrines, for example). Review: 12 scene changes behaved differently (some walked, most snapped), walks ran on their own clock while events kept going every 1.5 s (zone changes jumped, the next event could start mid-walk), and nothing kept transitions from overlapping.
- Chosen: **B, walk for travel, fade for places**. Every scene change goes through one place in `ui/render.js`: he walks out right and in from the left when he goes somewhere (the plain walk to the next spot, leaving a shrine, a find or a statue, changing zone); a quick fade brings a place around him (shrine, inn, dice house, the healer's cabin, a statue's scene); places with a door (both dice houses, the Town and City inns) have him come in and go out through it (a door table of scene x positions).
- While a transition plays the game's clocks wait (`loop.freezeGame`/`thawGame`), so events never overlap it. In a simulation nothing is drawn and everything happens at once in the same order: seeded runs unchanged.
- Fixed on the way: backgrounds no longer flash the page behind while the new image loads (the old one stays until the new has loaded; a fade holds the dark until the place is ready, 5 s at most); an animation no longer wipes the wizard before its first frame is ready (he went blank while praying until the strip arrived); his strips and poses for the tier are preloaded.
- The author's plan for later: more dynamic scenes (walking with background layers scrolling right to left). That needs layered art per zone; the director is where it would replace the walk out and in.

### 2026-11-13: Walking through scene changes; capricor in the bestiary
- The author found the walk back after a find cut off by the scene change. Now, when he leaves a find or a statue, he walks on out of the scene to the right, the scene changes to another spot of the zone, and he walks in from the left to his place; changing zone works the same way (walks out, the new zone appears, walks in). Walking is faster (16 sprite px a frame). The new spot is for the looks only: a simulation keeps its stage, so seeded runs are unchanged.
- Bug (the author): a defeated capricor didn't show in the bestiary. The last capricor's death takes it off the Forest's enemy list, and the bestiary built its families from those lists; it now takes them as they are when the game loads.
- Stress-test levels looked low; a side-by-side 30-minute run of the code before today (level 88, 18 fights) and now (level 72, 19 fights) shows the same pace: earlier higher levels came from runs cut off by the real-time limit, measured differently.

### 2026-11-13: Planner items

- Belief, after the first playtest (an idle wizard was an Atheist for good before level 25): a way back decided (passing shrines +0.5, close calls +1, getting up alone −1 once a Doubter or Atheist); the god's super-critic is 1 in 10 of his critics at ×16. Sleep plan: no beds.
- Belief meter detailed (FAITH.md 3.1, the author's choices): −100 to +100, start +20, levels at +60 / 0 / −60 with a 10-point margin; critical moments and starting weights; the god's touch may now kill (the final blow).
- Scenes plan: the street doors (`STREET_DOORS`) are the first fixed door landmarks; enemy entrance paths stay free of props.
- Scenes plan written (`docs/SCENES.md`) from the author's decisions: scenes composed from his layers, a finite seeded world (about 100 of 300 variants), three tiers joined by stairs and cave mouths, visible exits with a god nudge, light and weather from game time. Checked the art: every layer file already splits `Fondo` (base) and `Piso` (floor). Decided too: one map per tier (a new Heidan map), rare scenes marked quietly, engine first then art.
- Recorded the author's new races and statues (`New NPC/` in the old sprites): nagas, salamanders, yaktaurs, swamp creatures, mushrooms, chaos spawn, two hydras, the existing statues as sprites and five new statues; licence check noted.
- From the author's story review: the Tower refills with mages after the lynching (none in the City or Tower from VII to 149); the staff's true name is random (`world.staffName`), replacing "Nomaleatorio" in FAITH.md and SCENE_SPELLS.md.
- Bosses keep returning as today, except King Midas: removed forever after he dies in chapter VII (noted for dev with the Tower guard). Medusa's immunity artefact is rare.
- Boss effects decided: Medusa's stone rare plus an immunity artefact; Midas heals about 15% at most twice, interruptible by the god; blizzard, poison cloud and earthquake get one effect each (SCENE_SPELLS.md).
- Professions: gathering plays as a discovery in the scene (blink, walk, the reagent appears; bountiful harvest is a touch on it).
- Skull alert decided: it floats above the fallen wizard only while the god can still act, never over a true death (FAITH.md 3.2).
- Scene spells plan written (`docs/SCENE_SPELLS.md`): staff unlocks, super-critic, god's critics, story moments.
- Sleep plan written (`docs/SLEEP.md`): walk to the bed or sleeping bag, fade to dark; dreams are rare visions over the dark plus story nights; pure story for now.

### 2026-11-13: Boss attacks, scene spells, Medusa's stone
- Merged the artist's boss art (approved by the author): 16 bosses with 2-3 attacks each, 35 scene spells (256x64 frames over the whole scene), the petrify set for every tier. `src/data/bossAttacks.js` holds the attacks (frames, scene spell and its start frame, travel paths, Medusa's petrify frame); `src/ui/bossAttacks.js` plays them: the boss strip at its usual box (goro and bicaptop charge, kkck rolls, the king skeleton's great slash travels), the scene spell on a new layer above everyone, the earthquake shakes the scene, Medusa's gaze turns the wizard to stone (2.5 s for now, then he breaks free; the stone can't cast or walk; a fall ends it). The attack is picked at random for the looks (never the game's random). Hydras keep the hop.
- Open for the planner: how long the stone lasts and whether it costs turns; whether scene spells should have game effects.

### 2026-11-13: The level-190 freeze fixed; new baseline
- Above level 190 the guardian chance (10% of fights, guardians never written in v1) did nothing and the game stopped until a reload. Until the story adds guardians, it starts a normal fight. The dev bar scenario now checks that.
- New baseline in `docs/playtests/2026-11-13-baseline` (no freezes): idle god ~43 h to level 200, active ~16 h, much as before. Negative gold appears again in active runs (as low as -1,041): still to look into with the faith stats.

### 2026-11-13: Discoveries in the scene: blink, walk, find
- The author's idea, built: before a book or rune is found, a small twinkle appears at a random spot on the ground; the wizard walks there (walk animation) and the find lies there; the study effects play at their usual size right above it; afterwards he walks back to his place before the next event. Statues: he walks to the statue (a table of where each zone's statue stands) and the effects play over it. Shrines: no walk; the prayer sparkle appears here and there around the cross.
- The wizard can now leave his place (`ui.wizardOffset`); every drawing of him follows it. The random spot uses its own randomness (never the game's `Math.random`), so seeded simulations play exactly the same.
- Stress tests: the slow runs were the known freeze above level 190 (the empty guardian branch), caught by a new stall detector in the test page; not related to this change.

### 2026-11-12: Boss review, round 3; the wizard turned to stone (artist)

- Infraespectro's curse and arcane flare became scene spells; kkck now curls into a dung ball, rolls to the wizard, hits, jumps back and lands in its own shape; king skeleton runs in with the sword raised and swings it down into the slash.
- Drew the wizard turning to stone, staying stone, and breaking free, for all 21 tiers; medusa's gaze uses it in the review page. Noted for the planner: midas's golden rays heal him; medusa's gaze petrifies the wizard for a couple of turns (rare, or better, an artefact for immunity). Nothing sent to dev.

### 2026-11-12: Boss review, round 2 (artist)

- Applied the author's notes on every boss: 18 more boss attacks became scene spells (see "Scene spells" in the backlog); goro's four arms flail; goro and bicaptop run across the scene to ram the wizard; kkck rolls to him like a dung ball; king skeleton runs up for the great slash; cuboq bounces three times; protromus punches the ground into an earthquake; rojo's slam raises a fiery stone peak under the wizard; the last ice spike explodes; meteors, earthquake and whirlwind are stronger.
- The review page (`wizardidle-old-ideas/tools/boss_review/index.html`) is updated for the next round of comments. Noted for the planner: the scene must shake. Nothing sent to dev.

### 2026-11-12: Chargers get running frames (artist)

- For the charge across the scene: a 4-frame run cycle and a head-down ram frame for capricor and the four cowrens (`img/run_<sprite>.png`, `img/ram_<sprite>.png`), approved by the author and sent to dev. The outline change for bosses and hydras was dropped: the author likes them as they are.

### 2026-11-12: Boss attacks, scene spells, review page (artist)

- Drafted 2–3 unique attacks for each of the 16 bosses, themed on the spells each really casts (bossSpell in the zones). The ones that cover the whole scene now trigger **scene spells**: 8 used by bosses plus 8 kept for the story and other powers (see "Scene spells" in the backlog; noted for the planner, who wasn't running).
- A local review page shows every boss attack in its own zone and every scene spell over any zone, with a comment box each: `wizardidle-old-ideas/tools/boss_review/index.html`. Waiting for the author's comments; nothing in the game yet.
- The author asked that nothing be sent to dev without their approval from now on.

### 2026-11-12: The charge crosses the scene
- One stress run (of about fifteen today) stalled after the level 10 chapter; four reruns reached level 200+. Recorded in the roadmap's bugs as a likely chapter/scroll race, to investigate. The author asked to leave the outline question as is for now; boss comments go in the boss review.
- The author agreed: the horned chargers (capricor, cowrens) now paw the ground, dash across the scene to the wizard with a dust trail, hit (impact burst, shake, the spell effect), recoil and trot back (about 2 s). The artist was asked for running frames (`img/run_<sprite>.png`, 32x32 frames facing left); the code uses them automatically when they exist (mirrored for the trot back) and the standing sprite until then.

### 2026-11-12: Enemy moves matched to their weapons
- The author asked for each family's move to match the attack its sprites make; the artist drew the four missing overlays (arrow, thrust, smash, impact) with frame lists. New moves: **shoot** (elves: draw, release, the arrow flies 16 px a frame to the wizard), **thrust** (warriors, dares: spears), **smash** (ogres, dwarves, herbos, cornovits: heavy overhead weapons, then dust), **charge** (capricor, cowrens: horns, impact burst). Slash for the other sword users, pounce for beasts, slam for heavy bodies. Each family uses its most common attack; per-sprite moves could come later.

### 2026-11-12: Hydras grow their heads
- The artist's head-growth strips (approved by the author) play when a hydra grows its next head: the Dunes hydra's neck grows with a shimmer, the ice hydra's head forms in an ice block that shatters, the Swamp mother's neck rises from a green splash. 90 ms per frame, at the hydra's size and place (loadNPC's size rules are now `npcBox()`, shared by both).

### 2026-11-12: Enemy attack moves; the wizard's spark by school
- Asked by the author via the artist: normal enemies no longer hop. Their plain sprite moves by code (`src/ui/enemyMoves.js`, from the artist's reference): **slash** (weapon users), **pounce** (beasts), **slam** (heavy bodies), or **cast** with the spark of their spell's school for casters (from the sprite's type); a reusable overlay (spark, slash, bite, dust) plays in front, and when the blow lands the game's spell effect plays on the wizard. Bosses and hydras keep the hop until they get their own animations. Polymorphed enemies (sheep, chicken) pounce.
- Move per family, decided by dev from the sprites (to review with the author): pounce for creatures, capricor, imps and pybryas; slam for ents, umigubis, golems, mummies and rock men; slash for the other 28 melee families.
- The wizard's cast now shows what he casts: the spark of the spell's school at the staff tip on the glint frames (found from each tier's art), a mirrored weapon slash for staff hits, the plain glint for heals and other non-attacks.

### 2026-11-12: Hydras in the bestiary; a no-cache local server
- Bestiary: a hydra shows as it is now (its picture grows with each head cut off), or after it was defeated, as the most heads it ever had (new record `hydra.maxHeads.<hydra>`). Pictures keep their proportions (the swamp hydra is taller than wide).
- The author couldn't test some animations: most likely the browser reused old code files, because `python -m http.server` sends no cache rules. New `tools/serve.py` serves the game with `Cache-Control: no-store` (`python tools/serve.py`, then http://localhost:8000).

### 2026-11-12: Wizard animations, fallen and true-death poses; Volcano boss fixed
- Merged the artist's animation strips (21 tiers each) and wired them (`playWizardAnim()` in `ui/render.js`, on the animPJ clock; any normal redraw stops them): **cast** on every attack (the author's choice, replaces the hop), **walk** on the plain walk and when changing zone, **pray** at shrines (frames 3-5 loop until he leaves), **fall** when he falls in battle, then the **fallen** pose with the **skull above his head** (half size, the artist's spot) until he is revived, and the **true death** (fall_dead, then the dead pose) when the player kills him with the kill button, before the page reloads. The story's permadeath comes with the faith rebalance.
- The dev bar can preview each animation. The old hop and the skull-as-body drawing are gone.
- v1 bug found by the stress tests: the Volcano boss (`fenix`) had no entry in the enemy families, so a boss fight there crashed and the game stopped until a reload (the simulation counted it as a freeze). Added the entry.

### 2026-11-12: Bestiary secrets; stale code while testing
- Bestiary: the hydras are secret characters, so their section is "Secrets", shown from the start as ink stains labelled "Secret" until met. Only enemies are listed (never the healer). The total no longer counts two old sprite families that live in no zone (`la_guerrera`, `la_pilla`).
- The author still saw the scroll text run long on open, fixed after interacting: that is how the code behaved before the fix, so the browser most likely ran stale code. Real-time captures (driving Edge through its debugging protocol) at desktop, big-monitor and phone sizes show the right size after the opening animation. Two fixes against stale code: the offline worker now re-checks code files with the server every time (`cache: 'no-cache'`), so players also get new code right after a release; and while developing (`DEV`) no offline worker is installed (an old one is removed).

### 2026-11-12: Kill scroll: Kill / Cemetery / Bestiary
- The author asked for the kill scroll as tabbed scrolls, with a bestiary. The tab code is now shared: Stats / Records, and Kill / Cemetery / Bestiary (two strips stacked above the front scroll).
- **Cemetery** gets its own page; entries now say how many victories and falls the wizard had (for wizards killed from now on).
- **Bestiary** (layout A from three mockups): families he has met, every sprite with how many he defeated (★ = rare); never defeated as an **ink stain** (grainy dotted shape with a ragged rim, chosen from three silhouette mockups), drawn in the browser from the sprite itself. Bosses and hydras have their own sections; "X of 632 creatures discovered" on top.
- New stats for it: `kill.sprite.<sprite>`, `kill.boss.<boss>`, `kill.hydra.<hydra>` (start counting now).
- Then (the author): a creature shows as soon as he **sees** it, and the number counts defeats (0 until the first). New stats `seen.sprite.<sprite>`, `seen.boss.<boss>`, `seen.hydra.<hydra>`; the header reads "X of 632 creatures seen, Y defeated".

### 2026-11-12: Wizard animations (artist)

- The author asked for five animations: fall to sitting, fall to lying (permadeath), moving the staff (also for casting), dropping the staff to pray, and walking. Drafted on tier 0, the author asked for polish, then all tiers.
- Made all five for every tier as frame strips (32×32 frames side by side, for the 100 ms animation clock): `img/anim_cast<tier>.png` (7 frames), `anim_walk` (4, loop), `anim_fall_sit` (6, ends on `fallen<tier>`), `anim_fall_dead` (6, ends on `dead<tier>`), `anim_pray` (6; frames 3–5 can loop). Built from each tier's own sprite (staff, gripping hand, body), so the style matches.
- Known: tiers with the staff on the right end the sitting fall with the staff on the left (the approved sitting pose), so it jumps across on the last frames.
- Previews (local only): `wizardidle-old-ideas/tools/anim/out/` (GIFs for tier 0, a board per tier; review GIFs of every tier in `review/`) and the generator `anim.py`. Not wired into the game yet.
- Fixed after the author's review: in the pray loop only the head bows; the body no longer bobs.

### 2026-11-12: Crisp pixels; scroll text overflow fixed
- The author chose crisp pixels: images are enlarged as sharp squares instead of blurred (`image-rendering: pixelated` on images and the scene, `imageSmoothingEnabled = false` on the canvases). No image files changed. The dev bar has "Crisp pixels on / off" to compare.
- Bug (found by the author): on the stats scroll the text ran past the bottom roll over the scene. The layout redoes the scroll right after it opens (and on resize), which reset the front scroll's height until the next stats refresh. The layout now announces it (`wizardidle:layout`) and the tab refits at once.

### 2026-11-12: Stats scroll tabs built (option a)
- Merged `artist/art` (fallen and dead sprites, not wired yet; the shaded scroll art). Removed a worktree path from the artist's journal line.
- The stats scroll's other page now lies behind and peeks out above (the back roll and a strip of shaded paper with the page name, Pixeled, #462808); clicking it swaps Stats and Records. The front scroll, with the close button, moves down by the strip (0.092 of the scroll width) and gets shorter by the same, so the bottom roll stays put. Only on the stats scroll; the plain "Stats · Records" text line is gone.

### 2026-11-12: Sprite sheets measured, decided against for now
- The author asked whether to convert the ~1,000 images into sheets. Measured: 1,008 images, 2.25 MB (the 679 sprites of 32x32 are 262 KB; the 117 backgrounds are half the bytes). Sheets don't save space (one sheet of the 679 sprites is ~310 KB), they save requests: from the live site, 679 files took ~4 s (6-7 s with 6 connections) vs ~0.2 s for the same bytes in 5 files. That cost is paid at the first visit and after every release (the offline copy re-downloads everything); during play images come from the cache.
- With the game's smoothing on, sprites drawn from a sheet differ at the edges; with smoothing off they match exactly. Smoothing off also looks sharper (`wizardidle-old-ideas/tools/sheets-test/smooth_vs_crisp.png`).
- **Decided:** keep separate sprites, because editing art in sheets would be a bottleneck; only animations are sheets. Possible later: a script that packs sheets at deploy from the separate files (art stays editable), if downloads become a problem.

### 2026-11-12: Author's playtest of stage 3a
- Everything tested fine on localhost. Notes: the dev bar can now be hidden and shown from Help > Developer tools (only while developing; remembered per browser).
- Stats: the author likes Records, and wants real tabs: two scrolls, one behind the other, offset at the top or to the side so the back one shows. Asked the artist for mockups of both versions; dev builds it after the author picks.
- Simulation mode: the author isn't sure yet that it works as intended; to check together later.
- Next: the author's ideas about how sprites are drawn (opinion and tests first).

### 2026-11-12: Stats scroll: curated page and Records
- Built mockups of three options with a simulated level-120 wizard and three earlier ones (local preview in `wizardidle-old-ideas/tools/stats-preview/`). The author chose **A + B**.
- **Stats** (curated): Wizard, Battles, Magic, Travels, Gold, Faith, Achievements, about 35 lines; totals instead of long lists (enemies defeated with rare, bosses defeated of met, favourite school and zone, zones visited of 16, critical hit %, your touches in one line).
- **Records** (tab in the same scroll): this wizard's bests (longest streak, biggest hit, most faith at once, richest; the last three are new records), firsts, a chart of hours played per level, numbers across all wizards, and a Hall of wizards. Records now keep the wizard's name; cemetery entries keep kills and falls.
- v1 bug gone with the old page: "Magical attacks" showed NaN past 1,000 attacks (it subtracted numbers already formatted as "2.35k").

### 2026-11-12: Stats module, simulation mode, god bots, runner, baseline
- **Stats** (`src/stats.js`): counters, totals, records and firsts, per wizard (`state.stats`) and per world (`world.stats`); all 55 old counters renamed to dotted names (no migration); one history line per level. Stats, achievements, help and kill pages byte-identical before and after.
- **Simulation mode** (`?sim=1`, `src/dev/sim.js`): the loop jumps to the next due clock on a virtual clock (`loop.now()`), `Math.random` is seeded, sound, spell animations, hops and drawing are skipped (the logic inside the drawing functions still runs), nothing is read from or written to the saves. The self-revive is now a loop clock instead of a `setTimeout`. A seed always plays the same run; a level-200 run takes about 2 real seconds.
- **God bots** (`src/dev/bots.js`): idle, active (revive at once, heal below 30%, tithe at shrines), or custom rules from the URL. `set=key:value` overrides config for a run; unknown keys are reported.
- **Runner** (`tools/playtest.py`, standard library only): serves the repo, runs headless Edge per setting and seed, writes `docs/playtests/<date>-<name>/summary.md` and `runs.csv`. `tools/` is kept off the live site.
- Found on the way: the enemy hop clock never stopped when no enemy was on screen (harmless for players, it flooded the simulation; now it stops). Headless browsers throttle chained `setTimeout`s, so the sim yields with a `MessageChannel`.
- **Baseline** ([docs/playtests/2026-11-12-baseline](docs/playtests/2026-11-12-baseline/summary.md)), 10 seeds each to level 200: idle god about 43 h of play (falls 570, all self-revived), active god about 16 h (falls 109). Faith ends in the millions with nothing to spend it on (the faith rebalance's starting point). The guardian freeze hits 4–18 times per run above level 190. One active run ended with negative gold (-148): something can spend more gold than he has; to look into with the faith stats.

### 2026-11-12: Faith and story agree on chapter X

- The author decided (with the story plan) the two conflicts between FAITH.md and STORY.md: no afterlife gods in the death mechanics; the Last Escape scroll stays, written by the wizard himself at X and burnt at Heidan in XI; after that the reforged staff raises him. Rule: a true death only while the god can click to revive; where the story removes the click, the story protects him. FAITH.md 3.7 and the death-management entry updated.

### 2026-11-12: Stats scroll tabs, art and mockups (artist)

- Asked by the author via dev: real tabs for the Stats / Records scroll, as two scrolls, one behind the other. Two options to test: (a) the back scroll peeks out above, (b) its edge shows at the side.
- Drew the back scroll's art: `img/scrollBackUpShade.png` and `img/scrollBackCenterShade.png` (the same paper in warm shadow), plus `img/scrollShadowV.png` / `scrollShadowH.png` (a hard 2 px shadow from the front scroll).
- Mockups at 400×760 with the game fonts, offsets and swap notes: `wizardidle-old-ideas/tools/scroll_tabs/` (local only: `out/mockups_board.png`, `NOTES.md`, `make_tabs.py`). **The author picked (a)**, with the close button on the front scroll; dev builds it for the next version.

### 2026-11-12: Fallen and dead wizard sprites drawn (artist)

- Dev handed over the fallen sprite. A first kneeling version (all 21 tiers) didn't meet the author's standard and was replaced.
- Drew five poses on tier 0 by hand; the author picked two: **sitting slumped** for a fall and **flat on his back** for permadeath. The skull stays as a sign that the wizard needs attention.
- Made both for all 21 tiers: `img/fallen0…200.png` and `img/dead0…200.png` (32×32), hand-drawn bodies recoloured per tier, with each tier's own staff (slanted, ornament upright), hair, skin and crown.
- Generator and previews are local only, in `wizardidle-old-ideas/tools/fallen/artist/` (`make_fallen2.py`, `poses/`, `sheet2.png`, `preview_B_E.png`). Next: dev wires them in; the planner designs when the skull shows. No planner session was running, so the two decisions are noted in the backlog entry.

### 2026-11-12: New session: artist

- The author started an **artist** session: it draws and edits pixel-art sprites, UI tiles and backgrounds in the game's existing style, and hands them to dev to wire into the game. It works on the `artist/art` branch (off `dev`); finished PNGs go in `img/` there and are merged into `dev` when the author says so. Working files (.pdn, drafts) stay outside the repo in `wizardidle-old-ideas/`.
- First job waiting for it: the final art of the fallen wizard (a collapsed pose per tier), see "A fallen wizard sprite instead of the skull".

### 2026-11-12: Erasure plan

- Wrote `docs/ERASURE.md` for the "god wins" ending (asked by the author with the story plan): each erasure leaves a soul that helps the next wizard in the final battle.
- The author decided: souls that act, one per erasure capped at 5, turn order wizard → souls → god, only in the final battle, no faith change. Open: a soul's strength, entrance, déjà vu lines, the museum.

### 2026-11-12: Fallen wizard sprite searched

- Searched every art source for a wizard lying injured, to replace the skull for a fall that isn't a death (asked by the author with the story plan). None exists; recorded the closest parts and three options (rotate the tier sprites, draw a collapsed pose, one generic image) in the backlog entry "A fallen wizard sprite instead of the skull".

### 2026-11-12: 2.1.0 released; the dev test bar
- 2.1.0 released after the author's playtest: `main` fast-forwarded, tag `v2.1.0`, live site checked (version 2.1.0, worker stamped with the commit, offline list published).
- The author asked for a way to test specific criteria, like the old dev console but with a list of scenarios, on while developing and off on the live site. Built `src/dev/tests.js`: a bar at the bottom of the screen with a dropdown (12 scenarios, 6 quick actions), a Run button, a "Check:" line saying what to look at, and a command line (`dev` gives the game objects).
- A scenario saves the wizard, reloads, prepares him (level, zone, HP, gold), forces the first event and changes config chances only until that event is picked. Small hooks in the game: `run.forceOnce` (events.js), `run.forceEnemy` (combat.js), a clock speed in loop.js (also used by the self-revive), and `setLevelValues()` split out of `levelUP()`. With `DEV` false nothing changes.
- `DEV` lives in `src/config.js`; the deploy rewrites it to false (and fails if it can't), so players never load the bar.
- Found while writing scenarios: above level 190, the empty guardian branch in `enemyEV()` freezes the game on about 2% of events (also in v1). Recorded in the roadmap's v1 bugs, with a scenario that shows it.
- Tests: every scenario run headless and checked (chapter, two levels at once, boss, fall, shrine, inn, dice, level 210, hydra, rare, corrupted, guardian freeze), overrides restored after each; the full gameplay suite with the bar on; layout and pixels identical to 2.1.0 with `DEV` false.

### 2026-11-12: Idea: death management

- Added "Death management: a wizard can really die" to the backlog, in the author's words: a small chance of true death when nobody rescues him, a story line about time ("for you, god, time is nothing; for the world it is everything"), then back to the name screen. Linked from the faith plan's rescuers.

### 2026-11-12: Stats and playtest tools plan

- Wrote `docs/STATS.md`: a stats module with four kinds of stat, per-level history, data-driven achievements; a `?sim=1` fast-forward mode with a fixed seed, god bots and a JSON report; a Python runner driving headless Edge (no Node on the machine).
- Found: no playtest scripts were kept from earlier phases; the self-revive is the last `setTimeout` outside the game loop; `Math.random` is called 13 times.
- The author decided: tools in the repo; curated stats scroll plus a records page; rename every counter, old saves don't matter in the dev phase; 10 seeds to level 200 per setting.

### 2026-11-12: Faith rebalance plan

- Wrote `docs/FAITH.md`: every faith gain and loss in one unit (g = `hpBase × rGold`), what's off, and a proposal.
- Found: the god's revive is free and works at any faith (the old help said the healer charges faith); offerings and the tithe are a share of the gold he holds, so faith grows with hoarded gold; 65% of shrine events are skips; the "Atheist!" achievement is a fixed −10,000 whatever the level.
- The author decided: four belief levels that change behaviour, drifting both ways until chapter X; the revive stays free and gives a little faith, also for atheists; rescuers replace the self-revive (pagan caravan, shaman, gravedigger, ghost of a fallen wizard); the god can win back an atheist (prayer in despair, sign, dream, pilgrim, hidden blessings, rare relics); the Last Escape scroll at chapter X burns in chapter XI; offerings and every number wait for playtests with idle and active god bots.

### 2026-11-12: Professions details

- Added starting numbers (≈10 reagents per level), god-touch prices tied to the tithe rate, the vendor scene and the holy recipes to `docs/PROFESSIONS.md`.
- The author decided: trainers appear by chance in cabins and huts (the god touches the trainer to accept, the door to leave; silence → the wizard decides); holy recipes only with a blessed craft; the Volcano gets a 7th reagent (proposed: brimstone for "infernal" items made while in sin).
- Next plan: the faith rebalance.

### 2026-11-12: 2.1.0 prepared

- Version set to 2.1.0; CHANGELOG "Unreleased" became the 2.1.0 entry, player-visible changes first. Stage 2 marked done in the roadmap.
- Waiting for: the author's playtest, and reviews from the planner and historian sessions.

### 2026-11-12: Stage 2, offline list at deploy; chapter race

- The deploy workflow now writes `precache.json` (every file except legacy and docs, 1,074 today) and stamps the worker with the commit, so each deploy gets a fresh cache without editing `service-worker.js` (22 KB → 3 KB). Checked with a simulated deploy; the live site picks it up on the next merge into `main`.
- Stress runs found a v1 race: a chapter opened while a scroll was open was read again after the scroll closed, by then possibly for the next level (crash). `openHistory()` now keeps the chapter it opened. Chapter-focused stress runs (levels 25 → 126) zero errors.

### 2026-11-12: Stage 2, tidy data and medium functions

- Removed the `masterTime < 500` speed-debug branches (masterTime is a constant now, they could never run).
- Enemy data: `hasgold`, `rare`, `corrupted` are booleans instead of "true"/"1" strings; the 10 checks read naturally.
- Split `searchInn`, `doOffering`, `getBotin`, `getEnemy`, `pjBtn` into named steps; `clearNPC()` also forgets the npc (it always went together).
- Pace re-checked over 4 runs of 10 game-minutes per version: 48 vs 48 encounters, 9 vs 9 deaths.
- Noted a v1 text bug in `wakeUp()` (HP counted twice when choosing the message), recorded in the roadmap.

### 2026-11-12: Stage 2 started, the endless animations

- Measured first (10 and 30 virtual minutes, counting animation callbacks, images, sounds and console writes). The only big cost was the spell animations: up to 999 animation callbacks per second in the 10-minute baseline runs (646/s in the 30-minute comparison), growing with play time. Images, sounds and the console are small.
- Spell animations now stop after their last frame; images are cached and a late-loading image can't overwrite a newer one.
- 30-minute game: 72,329 → 3,730 animation callbacks, peak 646/s → 50/s. Wizard sprite verified pixel-identical; gameplay suite zero errors.

### 2026-11-11: Professions decided

- The author decided the plan's open questions: one trade per wizard plus a second at chapter III; the wizard asks the god for guidance (the god chooses only with faith above 0, otherwise he decides by his skills); 2 zones per reagent (to revisit); rings wear out; all four god touches ship together; the Town dice quirk is fixed with the vendors; no mana; holy recipes later; vendors as scene events; divine binding refused by atheists and burnt at chapter X. Recorded in `docs/PROFESSIONS.md`.

### 2026-11-11: Professions plan

- Wrote `docs/PROFESSIONS.md` from `Recetas.csv`, the old help and the code hooks: reagents and where they come from, one profession per wizard (the old help says "one of three"), the 15 items with effects tied to existing mechanics, level-scaled prices, new NPCs (travelling merchant, herbalist, jeweller, scribe, tavern keeper, fence), bag, stats, code plan, build order.
- Found in the recipe sheet: each profession has a base reagent (Alchemy mushroom, Enchanting gem, Writing essence) in all five recipes; two bases = price 100 / hard, one base = 50 / easy. The sheet planned 1 zone per base reagent and 3 for the others; the code has 2 each.
- Found in `exploreEV()`: the dice-house check `pDados && City || Town` sends every non-loot explore in the Town to the dice house (precedence). Not changed; noted in the plan.

### 2026-11-11: Stage 1 step 8, tidy-ups; stage 1 done

- 223 single-line concatenations became template strings (only where it can't change the text); `spell()` keeps its own animation counters instead of taking four constant arguments; `drawWizard()`, `clearNPC()` and `studyPhase()` replace repeated snippets. Stats page and all 8 layout cases verified identical.
- Player-facing typos fixed (health points, Currently, spent, enough, gaming, gamble, a hydra, polypoid...). Internal names that live in saves or file names (`sucessStudy`, `polipoide`) left as they are.
- Found a v1 performance bug: spell animations never stop and keep redrawing forever. First item of stage 2 in the roadmap.
- **Stage 1 is done.** Next: stage 2 (modern and faster).

### 2026-11-11: Stage 1 step 7, layout

- `layoutPortrait()` 225 → 88 lines and `layoutLandscapeMobile()` 127 → 51: one `setStyles(id, {...})` call per element (numbers become px), grouped by area, with the shared sizes named once.
- Verified by snapshotting every element's inline style in 8 cases (desktop and phone, normal, first visit, scroll open) for the old and new code: identical, property by property.

### 2026-11-11: Stage 1 step 6, long functions split

- `battle()` 189 → 15 lines (announce, enemy falls, defeat, rewards, wizard falls, self-revive, plus `updateLongestCombo()` / `clearFight()` that were copied in two places).
- `attackEV()` 95 → 12 lines (polymorph, critic, normal attack, enemy attack; helpers for divine spells, damage and hops).
- `updateStats()` 123 lines → one helper per section with loops for zones, containers and schools; checked to produce the exact same HTML as before from a rich test save.
- `rollDicesForSixfivefour()` 115 → 15 lines (roll, message, bank a die, show, skip; `diceImg()` for the repeated icon HTML). A dice-only test played ~80 games without errors.
- Pace against v1 checked again: same spread of levels and the same ratios of attacks, critics and heals.

### 2026-11-11: Stage 1 step 5, comments

- One short comment above each of the 95 functions; stale comments replaced (old storage API, "possible bug" note in studyEV, which was checked and is fine).
- The author's Spanish story plans in `src/story.js` translated line by line, plus the few other Spanish comments.
- Found a v1 bug in the chapter keys (`lvl60`/`lvl90` twice, `lvl99`, `lv200`); left as is to keep gameplay identical, recorded in the roadmap for stage 3.

### 2026-11-11: Stage 1 steps 1-3, var gone and helpers

- Step 1: 157 `var` statements became `const`/`let` with a scope-aware tool that only converted what provably couldn't change behavior.
- Step 2: helpers for repeated snippets (`startEvent`, `endEvent`, `nextEvent`, `showStage`, `wizardName`, `el`). The tests caught three mistakes in the replacement script (helpers calling themselves, `events.js` importing itself, a local variable named like the new `el`), fixed before pushing. The module checker now also checks that imports match exports, self-imports, duplicate names and shadowed imports.
- Step 3: the 92 remaining `var` converted by hand (one `let` per name where first needed); `YesOrNot()` and `heartMeter()` rewritten.

### 2026-11-11: Stage 1 step 4, dead code removed

- 117 lines of commented-out v1 code removed (old versions of live lines, debug `console.log`s, leftovers of the old storage API, unused layout lines). Every idea hidden in them was moved to the backlog first ("Ideas found in the v1 code comments").
- Kept: the story plans in `src/story.js`, TODO notes that mark where a feature will hook in, the empty "guardians after level 190" branch.
- Restored the disabled dev console block and the author's signature line, lost by the phase 3 module split (the splitter dropped the text attached to the old export list).

### 2026-11-11: New route, simpler changelog

- CHANGELOG rewritten as plain bullet points per version (the narrative version was not what the author wanted).
- Roadmap now follows the author's route: 1 clean up the code, 2 modern and faster, 3 the story, 4 new features.

### 2026-11-11: 2.0.0 is live

- `dev` fast-forwarded into `main`, tagged `v2.0.0`, deployed by GitHub Actions. Checked live: new modules load, version 2.0.0, new service worker served, `/legacy/` still serves v1, old notes not published.
- The author confirmed bulb won't be used again; its leftover worktree folders are deleted.

### 2026-11-10: Playtest passed; one notebook, one keeper

- The author played 2.0.0 locally: the wizard comes back after a reload, the pages look right, the offline service worker is activated and running.
- The bulb role is retired at the author's request: everything on `bulb/ideas` was already in `dev`; the branch is deleted locally and on GitHub. dev keeps this notebook, backlog included.
- The old notes (`docs/old_ideas/`, ~15,000 files) and `tools/` moved out of the repo into the sibling folder `wizardidle-old-ideas/`; `.gitignore` no longer needs to list them.

### 2026-11-10: Backlog after 2.0.0 (bulb)

- Synced phase 4. Placeholder achievements: noted the `planned:true` flag (design them, then remove the flag). Struck the legacy-link idea (the author decided against it) and the typo fixes (done in 2.0.0). No quotes in the backlog used the old spellings.

### 2026-11-10: Phase 4 done, 2.0.0 ready for the playtest

- Fixed: the level-210 crash (`knownTier()` keeps the 21 tiers; stress runs from level 205 reached 224–270 with zero errors), the author's own "acá hay un BUG" (wizard and enemy falling in the same round; the event picker also kept running while the wizard was dead), "another Boss" text, the easter egg check, `statObj.random()`, 14 kinds of typos ("shire" was meant to be "shrine").
- Corrected an earlier roadmap entry: "bosses read the previous enemy" wasn't a real bug; hardened the one theoretical spot.
- 13 unfinished achievements marked `planned:true`: hidden, not counted, so completion can reach 100%.
- Offline mode (`service-worker.js`): stores ~6 MB of code, art and sound; network first for code, stored first for media; per-release cache. Fixed `manifest.json`, whose paths opened `/wizardidle/wizardidle/index.html` when installed.
- Version 2.0.0. No legacy link in the game; removed the public legacy link from the README.
- Testing gap: headless Edge can't complete a service worker install here (its fetches never resolve), so offline mode needs a manual check in a real browser before going live.

### 2026-11-10: Old ideas and tools kept local (bulb)

- The author decided `docs/old_ideas/` (sources, extracted layers) and `tools/` stay local only. dev untracked them and added `.gitignore`. Marked the publishing question resolved and noted "local only" where the backlog points at them. The paths are unchanged.

### 2026-11-10: Anchors updated for phase 3 (bulb)

- Phase 3 split `src/game.js` into 15 modules. Pointed the backlog's code references at their new files (`src/combat.js`, `src/story.js`, `src/divine.js`, `src/ui/render.js`, `src/ui/scrolls.js`). Function names didn't change.
- Added dev's question about `docs/old_ideas/` and `tools/` being published with the site.

### 2026-11-10: Phase 3 done, the tower has rooms

- 3a: ~45 shared variables moved into `fight` / `run` / `ui` (`src/runtime.js`) with a scope-aware rename (711 references; locals with the same name untouched).
- 3b: `src/loop.js`, one 50 ms tick with named clocks (`master`, `event`, `animPJ`, `animNPC`, `stats`). Fixes v1's leaked master clocks (several places restarted it without stopping it); kill stops everything. Pace checked against v1 over four 30-minute runs: average level 6.5 (v1) vs 6.75 (v2), same encounter and kill counts.
- 3c: `game.js` (3,700 lines) split into 15 modules by a script from a name-to-module map, imports/exports computed. Constants (`masterTime`, `RAREMULTIPLIER`...) moved to `config.js`; `JUMPSPACE` became `ui.jumpSpace`.
- Tests: play, persistence across a full browser restart (new test: quit the browser, reopen the same profile), kill with foreign keys, v1 vs v2 stress with identical settings (v2 197-232, v1 208). Only the known level-210 bug.
- Note for the merge into `main`: bulb's extracted art layers (`docs/old_ideas/`, ~900 files) and `tools/` would be published with the site; decide before 2.0.0 whether the deploy should skip them.

### 2026-11-10: Layers extracted; map fog, inner maps, pixel UI (bulb)

- Wrote `tools/pdn_extract.py` (standard library only) and extracted all 51 .pdn files into `docs/old_ideas/layers/` (901 PNGs, with layer names, visibility and opacity). 26 of 34 scene files rebuild a game background pixel for pixel.
- Dynamic scenes: added the author's direction (keep the hand-crafted nature; special scenes identical to the legacy ones).
- Map revamp: added map fog with story-known places, and inner or local maps.
- New idea: pixel-art tiles for the XP bar and the rest of the HTML-drawn UI.

### 2026-11-10: Idea: dynamic scenes (bulb)

- Added "Dynamic scenes". Read the 32 background .pdn files: 256×64 scenes with 5–42 layers each (base + deco + props, some named). Proposed composing scenes from layers plus time, weather, animation, memory and story changes. Also found layered map files (`mapa.pdn`, `guias.pdn`) for the map rework, and a merchant sprite (`Monsters/comerciante.pdn`).

### 2026-11-10: Cards confirmed (bulb)

- The author confirmed the 1–6 playing cards were for a card game against tavern NPCs, which explains the empty `cardCombat()`. Updated the sprites entry. The open question is now about the rules.

### 2026-11-10: Unused sprites matched to ideas (bulb)

- Compared `docs/old_ideas/unorganzed_sprites/` with `img/`: 51 images aren't in the game. Matched them to ideas: rings and mushrooms (professions), playing cards (`cardCombat()`), town and shop sheets (shops, rumours, NPCs), interior tiles, boss crowns, a missing level-100 achievement icon.
- Wrote the placeholder achievements' intended meanings next to that entry, decoded from their icon names.

### 2026-11-10: Idea: track almost everything (bulb)

- Added "Track almost everything as stats": listed the 56 counters the game keeps today, proposed records, totals and firsts on top of counters, and a catalogue of candidates by area. Noted the dice game is untracked and `cardCombat()` is an empty stub.

### 2026-11-10: Old spreadsheets checked (bulb)

- `infodexp.xlsx`: the XP model. The curve, HP, age and enemy HP match the code. Two differences went to the backlog: the planned kills per level (16 × level vs. today's flat 16) and gold per HP (0.25 vs. 0.15). Its creature list became a new-enemies idea.
- `InformationByEnemy.xlsx` and `enemyLocation.xlsx`: already in the game (669/669 sprites identical; zones match apart from two later edits). Recorded under "Already built".

### 2026-11-10: Phase 2 done, the wizard has one memory

- All ~150 encoded localStorage entries became one `state` object (`src/state.js`) saved as plain JSON every 2 seconds and when the tab hides or closes. `getLocal`/`setLocal`/`idx`/`check` and `storage.js` are gone; 578 lines were converted from a key map that refused unknown keys.
- Balance moved to `src/config.js`. Achievements, counters, hydra heads and the two sacred wizards' names are plain fields now.
- Found while converting: the old `thx`/`hx` encoding corrupted any name with a space (a space is one base-36 digit, the decoder reads two), and emoji/CJK broke it too. JSON fixes it.
- Behavior kept: the level-up achievements compared the level as text (`case "2"`), converted to numbers so lvl 2/140/200 still fire. The Capricor extinction check moved from the zone data into game start.
- Kill is now safe for other games on the domain; the cemetery is structured data (name, level, age, born, died), shown with v1's exact wording. **Idea from the author:** build on the cemetery later, e.g. wizards from the past helping in the story (for bulb's backlog).
- Two v1 plans found switched off and kept as flags: `inSin` (lose faith after killing) and `travelFavor` (map travel).
- Tests: normal play, save/reload persistence, kill with foreign keys present, and v1 vs v2 stress runs. Zero errors below level 210. **At level 210+ both v1 and v2 crash in `attackEV`**: spell tiers run out (21 tiers, one per 10 levels). Logged for phase 4.

### 2026-11-10: From dev: unfinished flags and the cemetery (bulb)

- dev found two v1 features coded but never switched on: "in sin" (`inPecado` → `state.player.inSin`) and "travel favor" (`state.travelFavor`). Added to the story and map entries.
- New idea via dev: wizards from the cemetery help in the story.

### 2026-11-10: Old notes mined (bulb)

- Read the 2014–2018 notes in `docs/old_ideas/` (old help text, story-per-level plan, place graph, place colours, recipes, spell list) and checked each against the code.
- Added: story chapters III–XI and the final battle, Midas ×4, background notifications. Enriched professions with the old trio, materials and recipes.
- Corrected the map entry: tap-to-teleport (`travelFavor`) was never built. It only appears in the help text.
- Listed what's already built so it isn't proposed again.

### 2026-11-10: Idea: professions (bulb)

- Added "Professions for the wizard" to the backlog, marked ready for dev since it was asked to be built, with open questions on how professions should work.

### 2026-11-10: Idea: faith rebalance (bulb)

- Added "Rebalance faith and player interaction" to the backlog (the atheist path must survive), with an open question about what feels off.

### 2026-11-10: Idea: map rework (bulb)

- Added "Map rework: many ways to move" to the backlog, with an open question about which kinds of movement.

### 2026-11-10: Roles named (bulb)

- Named the two working roles: **dev** builds the game, **bulb** keeps the ideas. Added "Who's who" and a format for new backlog entries.

### 2026-11-10: Legacy preserved, phase 1 done

- Tagged the original as `v1.0.0`, created `legacy/1.x`, set up the Actions deploy. Legacy is live at `/legacy/`.
- Phase 1: split the 4,254-line `main.js` into `src/` modules: data (enemies, zones, spells, achievements), utils, storage, game logic, entry point. Strict mode exposed 11 undeclared variables and 3 canvases reached via the "element id = global" quirk; all fixed.
- Replaced v1's cache-first service worker with a self-removing one so returning players aren't pinned to v1.
- Verified by running v1 and v2 side by side in headless Edge with virtual time and boosted rare events: zero errors, v2 reached level 118. The dice game didn't come up in testing.
- Found v1 bugs along the way (boss fights read the previous enemy's data, "another Boss" text never shows, …), logged in the roadmap for phase 4.
- Housekeeping: removed co-author trailers from commit history; turned off commit attribution globally.

## 2026-11-14 from ideas.md: older journal entries

### 2026-11-13: Story art merged; the hooded healer in the cabin
- The artist's story art (approved by the author) is on dev: the hooded healer (`healer_hooded`), the final battle (`anim_god_unhood` 29 frames, `anim_god_wings_open` 8, `anim_god_wings_burn` 15, `anim_god_death` 26 at 64 x 56, stills `god_form_G1/G2/G3/G3b/G1_remnants` at 48 x 40, drawn at the healer's box - 8 sprite px, about 110 ms a frame) and the god's shrine (`god_shrine` 4-frame candle loop, `anim_shrine_break` 13 frames, `god_shrine_broken`). Frame counts checked against the artist's notes.
- Wired now: the healer in the cabin after a divine revive is the hooded healer (the god in disguise). The rest waits for the story stage (docs/STORY.md): the stranger moments in II, V, VIII, IX, the shrine in chapter II and its breaking in chapter X, the final battle phases (when each starts is for the planner).

## 2026-11-14 from docs/AUTHOR_NOTES.md: done (the healer's hood redrawn as a cowl, artist/art 10837a2)

[x] healer hood still looks weird (the pixels in the chin )

## 2026-11-14 from docs/SOUNDS.md: the reuse table (every row decided)

Existing sounds that could be reused, judged by name and length, then decided by ear.

| File | Length | Reuse for |
|---|---|---|
| Physical.ogg | 0.23 s | the swing of a regular enemy's slash, thrust, smash (approved, each with its own cut); ~~phase, great slash, the flurry~~ (boss moves) |
| ~~Nature.ogg~~ | 0.35 s | ~~spit, slime spit, poison strike / dart, poison cloud, spores, vines~~ |
| ~~Fire.ogg~~ | 1.73 s | ~~fire breath, flame pillar, fire rain, fire fist, fire peak, fire tornado~~ |
| ~~Frost.ogg~~ | 1.16 s | ~~blizzard, ice spikes, frost breath~~ |
| ~~Thunder.ogg~~ | 0.70 s | ~~lightning, golden storm~~ |
| ~~Shadow.ogg~~ | 3.43 s | ~~curse, eclipse (long: may need a shorter cut)~~ |
| ~~Arcane.ogg~~ | 1.25 s | ~~arcane flare, arcane rain, rune circle, sonic boom, prism pulse, colour burst, rainbow orbs~~ |
| ~~Divine.ogg~~ | 2.27 s | ~~golden touch, divine light~~ |
| ~~heal.ogg~~ | 3.43 s | ~~Midas healed by his golden rays, healing rain~~ |
| ~~breakPot.ogg~~ | 1.36 s | ~~the stone bursting off the wizard (unpetrify)~~ (another sound chosen) |
| ~~breakWood.ogg~~ | 1.50 s | ~~stand-in for the ram's impact and heavy slams until a thud is found~~ (the thud was found; the ram got its own sound) |
| hidra.ogg | 3.32 s | already plays when a hydra appears or grows a head |

The author's decision (2026-11-13): the rows crossed out are boss spells, and each boss move gets
its own sound instead of sharing its school's.

## 2026-11-14 from docs/SOUNDS.md: the "sounds to find" list (found rows)

| # | Sound | For |
|---|---|---|
| ~~1~~ | ~~Heavy thud / ground hit~~ | ~~slam (Ent, Golem, Mummy, Umigubi, Roco, bosses), ground punch~~ (found) |
| ~~2~~ | ~~Deep rumble, ~1.5 s~~ | ~~the earthquake scene spell (with the shake)~~ (found) |
| ~~3~~ | ~~Bow twang + arrow whoosh~~ | ~~shoot (Elf)~~ (found) |
| ~~4~~ | ~~Hooves galloping, ~1 s, loopable~~ | ~~charge (Capricor, Tauren, boss charges)~~ (found) |
| ~~5~~ | ~~Rolling rumble, ~1.5 s~~ | ~~the boss's roll~~ (found) |
| ~~6~~ | ~~Beast roar, ~1 s~~ | ~~roar (boss) only~~ (found) |
| ~~6b~~ | ~~Small creature snarl, under 0.5 s~~ | ~~pounce (small creatures need their own, lighter sound)~~ (found) |
| ~~7~~ | ~~Slime squelch / boing~~ | ~~the slime boss's bounce~~ (found) |
| 8 | Wind gust, ~1 s | ~~sandstorm~~ (found); whirlwind and the Fenix's wing flap stayed pending |
| ~~9~~ | ~~Stone grinding / crackle, ~0.8 s~~ | ~~Medusa's gaze turning him to stone~~ (found) |
| 10 | Hydra strike | stayed pending (on hold); ~~pounce bites~~ (the small creatures' snarl, 6b) |
| ~~11~~ | ~~Ram impact~~ | ~~the Capricor's and the Tauren's ram when the charge lands (not a thud)~~ (Physical.ogg chosen) |

## 2026-11-14 from docs/SOUNDS.md: how some choices were reached

- Hooves: the author first approved freesound_community-gallop-98644.mp3 and replaced it a minute
  later with freesound_community-single-horse-galopp-6152.mp3.
- Stone grinding: the first choice was dragon-studio-glass-cracking-511310.mp3, replaced the next
  day by freesound_community-stoneblockdragwoodgrind-82327.mp3.
- The roar (2026-11-13): the author heard the beast growl on a pounce and decided a roar like that
  is only for Bicaptop; small creatures need another sound. The boss's roar and the small
  creatures' snarl became two separate rows, each approved on its own.
- Sounds were first tried on a separate test page; since 2026-11-14 they are tried in the game's
  dev mode for sounds.

## 2026-11-14 from ideas.md: older journal entries

### 2026-11-13: Medusa's poison shot, more visible
- The author's note, redrawn by the artist (approved by the author): `scene_poison_dart.png` is now a slim dark stinger with a green venom drop, outlined, with a venom streak, drips and a splash on the wizard; 15 frames (was 14), set in `sceneSpells`.

### 2026-11-13: Belief: the way back from atheism, and a fix
- The author's way back (FAITH.md 3.1 Decisions): a Doubter or Atheist passing a shrine +0.5; a close call (a fight won below 10% HP with no help from the god) +1; getting up alone -10 only as a Believer or Devout, -1 as a Doubter or Atheist; the god's super-critic is 1 in 10 of his critics at x16.
- Fix: the stored belief level started empty and followed the value, so level changes were never recorded (no margin, no announcement, no time per level). He now starts as a Believer.
- Time spent at each level is counted (`belief.time.<level>`, ms of play), and `tools/playtest.py` writes a Belief table (end value and level, when he first turned Doubter / Atheist, times back to Believer, hours per level).
- Playtest `docs/playtests/2026-11-13-belief-way-back`: an idle wizard is a Doubter from level 1-2, never an Atheist, and yo-yos back to Believer 32-48 times (Doubter ~37 h, Believer ~6 h of ~43 h); his faith stays positive. An active god's wizard is Devout within the first hour and pinned at +100.

### 2026-11-13: Belief built; rest without beds
- **Belief** (docs/FAITH.md 3.1, the author's decision detailed by the planner) is in the game: `src/belief.js`, numbers in `config.belief`. Faith stays the currency; belief (-100 to +100, start +20) moves only by moments (saved from the killing blow +8, heal below 20% HP +5, the god's final blow +5, critic +3, normal touch +0.5, revive +2, shrine +1, skipped shrine -1, getting up alone -10). Levels with a 10-point margin on the way up: Devout (touches -25%, shrines +15%), Believer, Doubter (touches x2, shrines -15%), Atheist (refuses heal and hit touches, never enters shrines, no penalty for skipping). The god's touch may now kill. Stats page shows the level and value. Not yet: super-critic chance (off), Atheists getting up faster, rescuers and potions, the heading icon.
- Playtest `docs/playtests/2026-11-13-belief`: the active god plays as before; an idle god's wizard turns Atheist after about 9 falls alone (before level 25), never enters a shrine again and his faith ends deeply negative (-1.5M). For the author and the planner: intended road to atheism, or -10 too strong?
- **Rest** (the author, through the artist: no beds or sleeping pose needed): at an inn he walks slowly to the middle and the scene goes dark; camping, he walks a few steps, the sleeping bag appears in front of him (no more bag at the enemy's place on arrival) and it goes dark; when the scene comes back he stands in his place, with no walk back. The stand-in bed spots are gone.
- Tests: browser runs of the touches and of both rests; gameplay suite 0 errors.

## 2026-11-17 from docs/dev-notes.md: fixed, name screen hidden behind the dev tools (fdbef4a)

```
Date: 2026-11-15 00:17
Author's note: if a wizard is killed and the dev console is open, the game never appears, just the dev console
```

```
Date: 2026-11-15 11:18
Author's note: Sometimes before the enemy enters the sprite is loaded in the regular position, disapear and the eneme enters. This is a bug
```

## 2026-11-17 from docs/sound-notes.md: 34 approved boss and hydra sound tests (recorded in SOUNDS.md)

```
Sound test DOR.sonic_boom: Doria: sonic boom
Scene: Boss: attack: doria / sonic_boom (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-ghostly-tone-499659.mp3 (from the picked folder)
Cut: whole file (file 3.120 s)
Speed: 1x | Extend: 1x | Plays for 3.12 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 1000 ms, the move lasts 2300 ms)
Landing sound: Arcane (spellPush2), heard
Date: 2026-11-14 16:50
Author's note: -
```

```
Sound test DOR.rune_circle: Doria: rune circle
Scene: Boss: attack: doria / rune_circle (wizard tier 0)
Verdict: APPROVED
Sound: coghezzi-sacred-rune-lock-02-arcane-seal-activation-536458.mp3 (from the picked folder)
Cut: whole file (file 4.049 s)
Speed: 1x | Extend: 1x | Plays for 4.05 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 1000 ms, the move lasts 2400 ms)
Landing sound: Arcane (spellRingRose_8), heard
Date: 2026-11-14 16:55
Author's note: -
```

```
Sound test (free choice)
Scene: Hydra: mother / 1 heads: grow to 2 (wizard tier 0)
Verdict: APPROVED
Sound: universfield-wet-squelch-276679.mp3 (from the picked folder)
Cut: whole file (file 2.328 s)
Speed: 1x | Extend: 1x | Plays for 2.33 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (no timing)
Landing sound: Nature (spellChispasGreen_8), muted
Date: 2026-11-14 16:56
Author's note: -
```

```
Sound test (free choice)
Scene: Hydra: mother / 2 heads: grow to 3 (wizard tier 0)
Verdict: APPROVED
Sound: universfield-wet-squelch-276679.mp3 (from the picked folder)
Cut: whole file (file 2.328 s)
Speed: 1x | Extend: 1x | Plays for 2.33 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (no timing)
Landing sound: Nature (spellChispasGreen_8), muted
Date: 2026-11-14 16:56
Author's note: -
```

```
Sound test (free choice)
Scene: Hydra: mother / 3 heads: grow to 4 (wizard tier 0)
Verdict: APPROVED
Sound: universfield-wet-squelch-276679.mp3 (from the picked folder)
Cut: whole file (file 2.328 s)
Speed: 1x | Extend: 1x | Plays for 2.33 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (no timing)
Landing sound: Nature (spellChispasGreen_8), muted
Date: 2026-11-14 16:56
Author's note: -
```

```
Sound test (free choice)
Scene: Hydra: mother / 4 heads: grow to 5 (wizard tier 0)
Verdict: APPROVED
Sound: universfield-wet-squelch-276679.mp3 (from the picked folder)
Cut: whole file (file 2.328 s)
Speed: 1x | Extend: 1x | Plays for 2.33 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (no timing)
Landing sound: Nature (spellChispasGreen_8), muted
Date: 2026-11-14 16:56
Author's note: -
```

```
Sound test (free choice)
Scene: Hydra: mother / 5 heads: grow to 6 (wizard tier 0)
Verdict: APPROVED
Sound: universfield-wet-squelch-276679.mp3 (from the picked folder)
Cut: whole file (file 2.328 s)
Speed: 1x | Extend: 1x | Plays for 2.33 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (no timing)
Landing sound: Nature (spellChispasGreen_8), muted
Date: 2026-11-14 16:57
Author's note: -
```

```
Sound test (free choice)
Scene: Hydra: mother / 6 heads: grow to 7 (wizard tier 0)
Verdict: APPROVED
Sound: universfield-wet-squelch-276679.mp3 (from the picked folder)
Cut: whole file (file 2.328 s)
Speed: 1x | Extend: 1x | Plays for 2.33 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (no timing)
Landing sound: Nature (spellChispasGreen_8), muted
Date: 2026-11-14 16:57
Author's note: -
```

```
Sound test MID.rainbow_orbs: Midas: rainbow orbs
Scene: Boss: attack: midas / rainbow_orbs (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-bubble-gum-popping-467465.mp3 (from the picked folder)
Cut: whole file (file 1.392 s)
Speed: 1.6x | Extend: 1x | Plays for 0.87 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 1200 ms, the move lasts 2700 ms)
Landing sound: Nature (spellChispasGreen_8), heard
Date: 2026-11-14 19:27
Author's note: -
```

```
Sound test MID.golden_rays: Midas: golden rays
Scene: Boss: attack: midas / golden_rays (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-eerie-resonant-tone-478368.mp3 (from the picked folder)
Cut: whole file (file 3.120 s)
Speed: 1x | Extend: 1x | Plays for 3.12 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 1100 ms, the move lasts 2600 ms)
Landing sound: Thunder (spellChispasReddish_8), muted
Date: 2026-11-14 19:29
Author's note: Remember that this spell needs to be changed in the code, this is a Midas healing spell, not an attack spell
```

```
Sound test MID.golden_rays: Midas: golden rays
Scene: Boss: attack: midas / golden_rays (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-eerie-resonant-tone-478368.mp3 (from the picked folder)
Cut: whole file (file 3.120 s)
Speed: 1x | Extend: 1x | Plays for 3.12 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 1100 ms, the move lasts 2600 ms)
Landing sound: Thunder (spellChispasReddish_8), muted
Date: 2026-11-14 19:29
Author's note: Remember that this spell needs to be changed in the code, this is a Midas healing spell, not an attack spell
```

```
Sound test MID.golden_touch: Midas: golden touch
Scene: Boss: attack: midas / golden_touch (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-glass-wail-570451.mp3 (from the picked folder)
Cut: whole file (file 1.411 s)
Speed: 1x | Extend: 1x | Plays for 1.41 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 1100 ms, the move lasts 2600 ms)
Landing sound: Frost (spellChispasBlue_8), heard
Date: 2026-11-14 19:31
Author's note: this school need to be changed, perhaps holy or something, now is kinda shock/electric. Landing sound will change as well
```

```
Sound test ROJ.slam: Rojo: slam (fire peak)
Scene: Boss: attack: rojo / slam (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-elemental-spell-impact-flame-448566.mp3 (from the picked folder)
Cut: 0.000 s to 2.541 s (file 5.592 s)
Speed: 1x | Extend: 1x | Plays for 2.54 s
Fade in 0 ms, fade out 140 ms | Volume 0.3
Starts at 0 ms (blow lands at 1300 ms, the move lasts 2600 ms)
Landing sound: Physical (spellPush9), heard
Date: 2026-11-14 19:35
Author's note: -
```

```
Sound test ROJ.flaming_punch: Rojo: flaming punch
Scene: Boss: attack: rojo / flaming_punch (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-elemental-spell-impact-flame-448566.mp3 (from the picked folder)
Cut: 2.559 s to 5.592 s (file 5.592 s)
Speed: 1x | Extend: 1x | Plays for 3.03 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 1000 ms, the move lasts 2300 ms)
Landing sound: Physical (spellPush10), heard
Date: 2026-11-14 19:36
Author's note: -
```

```
Sound test CUB.spit: Cuboq: spit
Scene: Boss: attack: cuboq / spit (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-clean-minimal-pop-467466.mp3 (from the picked folder)
Cut: whole file (file 1.632 s)
Speed: 0.45x | Extend: 1x | Plays for 3.63 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 1100 ms, the move lasts 2400 ms)
Landing sound: Nature (spellPoisson_8), heard
Date: 2026-11-14 19:37
Author's note: -
```

```
Sound test SKE.great_slash: Skeleton: great slash
Scene: Boss: attack: skeleton / great_slash (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-simple-whoosh-copyright-free-631457.mp3 (from the picked folder)
Cut: whole file (file 1.045 s)
Speed: 1x | Extend: 1x | Plays for 1.04 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 740 ms (blow lands at 900 ms, the move lasts 1900 ms)
Landing sound: Arcane (spellPush2), heard
Date: 2026-11-14 19:40
Author's note: -
```

```
Sound test SKE.curse: Skeleton: curse
Scene: Boss: attack: skeleton / curse (wizard tier 0)
Verdict: APPROVED
Sound: freesound_community-deathmagic-94937.mp3 (from the picked folder)
Cut: whole file (file 8.016 s)
Speed: 1x | Extend: 1x | Plays for 8.02 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at -1140 ms (blow lands at 1300 ms, the move lasts 3000 ms)
Landing sound: Arcane (spellRainPurple_24), muted
Date: 2026-11-14 19:42
Author's note: This is a curse spell, need to work kinda like hemoragie, no need landing sound, change school is needed
```

```
Sound test RAI.ice_spikes: Rainbow: ice spikes
Scene: Boss: attack: rainbow / ice_spikes (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-glass-cracking-504028.mp3 (from the picked folder)
Cut: whole file (file 1.704 s)
Speed: 0.65x | Extend: 1x | Plays for 2.62 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 1100 ms, the move lasts 2500 ms)
Landing sound: Frost (spellPush8), heard
Date: 2026-11-14 19:44
Author's note: -
```

```
Sound test RAI.blizzard: Rainbow: blizzard
Scene: Boss: attack: rainbow / blizzard (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-freezing-winter-wind-499654.mp3 (from the picked folder)
Cut: 0.000 s to 2.200 s (file 13.392 s)
Speed: 1x | Extend: 1x | Plays for 2.20 s
Fade in 0 ms, fade out 1000 ms | Volume 0.3
Starts at 0 ms (blow lands at 1000 ms, the move lasts 2400 ms)
Landing sound: Frost (spellChispasBlue_8), heard
Date: 2026-11-14 19:48
Author's note: -
```

```
Sound test RAI.blizzard: Rainbow: blizzard
Scene: Boss: attack: rainbow / blizzard (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-freezing-winter-wind-499654.mp3 (from the picked folder)
Cut: 0.000 s to 2.200 s (file 13.392 s)
Speed: 1x | Extend: 1x | Plays for 2.20 s
Fade in 0 ms, fade out 1000 ms | Volume 0.3
Starts at 0 ms (blow lands at 1000 ms, the move lasts 2400 ms)
Landing sound: Frost (spellChispasBlue_8), heard
Date: 2026-11-14 19:48
Author's note: -
```

```
Sound test FEN.fire_breath: Fenix: fire breath
Scene: Boss: attack: fenix / fire_breath (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-fire-spell-impact-393921.mp3 (from the picked folder)
Cut: whole file (file 2.900 s)
Speed: 1x | Extend: 1x | Plays for 2.90 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 1100 ms, the move lasts 2500 ms)
Landing sound: Fire (spellPush4), heard
Date: 2026-11-14 19:49
Author's note: -
```

```
Sound test FEN.wing_flap: Fenix: wing flap
Scene: Boss: attack: fenix / wing_flap (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-bush-rustling-467467.mp3 (from the picked folder)
Cut: whole file (file 1.392 s)
Speed: 0.45x | Extend: 1x | Plays for 3.09 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 1200 ms, the move lasts 2700 ms)
Landing sound: Fire (spellChispasRed_8), heard
Date: 2026-11-14 19:50
Author's note: -
```

```
Sound test FEN.flame_pillar: Fenix: flame pillar
Scene: Boss: attack: fenix / flame_pillar (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-elemental-spell-impact-flame-448566.mp3 (from the picked folder)
Cut: 0.000 s to 2.200 s (file 5.592 s)
Speed: 1x | Extend: 1x | Plays for 2.20 s
Fade in 0 ms, fade out 870 ms | Volume 0.3
Starts at 0 ms (blow lands at 1000 ms, the move lasts 2400 ms)
Landing sound: Fire (spellRainRed_24), heard
Date: 2026-11-14 19:51
Author's note: -
```

```
Sound test PRO.earth_spikes: Protromus: earth spikes
Scene: Boss: attack: protromus / earth_spikes (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-colossal-footsteps-467495.mp3 (from the picked folder)
Cut: whole file (file 8.832 s)
Speed: 2.55x | Extend: 1x | Plays for 3.46 s
Fade in 0 ms, fade out 30 ms | Volume 0.82
Starts at 0 ms (blow lands at 1400 ms, the move lasts 2800 ms)
Landing sound: Nature (spellEarthSpike_10), heard
Date: 2026-11-14 19:54
Author's note: -
```

```
Sound test GOR.flurry: Goro: flurry
Scene: Boss: attack: goro / flurry (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-beast-growl-sound-376873.mp3 (from the picked folder)
Cut: whole file (file 1.097 s)
Speed: 1.05x | Extend: 1x | Plays for 1.04 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 700 ms, the move lasts 1200 ms)
Landing sound: Physical (spellPush10), heard
Date: 2026-11-14 19:59
Author's note: -
```

```
Sound test GOR.slam: Goro: slam
Scene: Boss: attack: goro / slam (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-heavy-boulder-thud-515257.mp3 (from the picked folder)
Cut: whole file (file 2.112 s)
Speed: 1x | Extend: 1x | Plays for 2.11 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 600 ms, the move lasts 1100 ms)
Landing sound: Physical (spellPush6), heard
Date: 2026-11-14 20:01
Author's note: -
```

```
Sound test GOR.charge: Goro: charge
Scene: Boss: attack: goro / charge (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-heavy-boulder-thud-515257.mp3 (from the picked folder)
Cut: 0.343 s to 0.678 s (file 2.112 s)
Speed: 1.25x | Extend: 3x | Plays for 0.80 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 700 ms, the move lasts 1800 ms)
Landing sound: Physical (spellPush9), heard
Date: 2026-11-14 20:03
Author's note: -
```

```
Sound test INF.arcane_flare: Infraespectro: arcane flare
Scene: Boss: attack: infraespectro / arcane_flare (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-creepy-sound-effect-570459.mp3 (from the picked folder)
Cut: 0.000 s to 1.702 s (file 3.161 s)
Speed: 1x | Extend: 1x | Plays for 1.70 s
Fade in 0 ms, fade out 810 ms | Volume 0.3
Starts at 0 ms (blow lands at 1000 ms, the move lasts 2400 ms)
Landing sound: Shadow (spellWhiteMaldicion_8), heard
Date: 2026-11-14 20:05
Author's note: -
```

```
Sound test INF.phase: Infraespectro: phase
Scene: Boss: attack: infraespectro / phase (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-velvet-whoosh-sfx-570450.mp3 (from the picked folder)
Cut: 0.000 s to 0.473 s (file 0.549 s)
Speed: 0.7x | Extend: 1x | Plays for 0.68 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 600 ms, the move lasts 1100 ms)
Landing sound: Arcane (spellChispasWhite_8), heard
Date: 2026-11-14 20:07
Author's note: Perhaps reclasify this to adjust landing sound
```

```
Sound test HER.vines: Herbus: vines
Scene: Boss: attack: herbus / vines (wizard tier 0)
Verdict: APPROVED
Sound: yodguard-bouncy_jelly_creature_movement-387893.mp3 (from the picked folder)
Cut: whole file (file 8.040 s)
Speed: 0.4x | Extend: 1x | Plays for 20.10 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 1000 ms, the move lasts 2400 ms)
Landing sound: Nature (spellChispasGreen_8), heard
Date: 2026-11-14 20:08
Author's note: -
```

```
Sound test HER.vines: Herbus: vines
Scene: Boss: attack: herbus / vines (wizard tier 0)
Verdict: APPROVED
Sound: yodguard-bouncy_jelly_creature_movement-387893.mp3 (from the picked folder)
Cut: 0.000 s to 1.132 s (file 8.040 s)
Speed: 0.4x | Extend: 1x | Plays for 2.83 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 1000 ms, the move lasts 2400 ms)
Landing sound: Nature (spellChispasGreen_8), heard
Date: 2026-11-14 20:08
Author's note: -
```

```
Sound test HER.vines: Herbus: vines
Scene: Boss: attack: herbus / vines (wizard tier 0)
Verdict: APPROVED
Sound: yodguard-bouncy_jelly_creature_movement-387893.mp3 (from the picked folder)
Cut: 0.000 s to 1.132 s (file 8.040 s)
Speed: 0.4x | Extend: 1x | Plays for 2.83 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 1000 ms, the move lasts 2400 ms)
Landing sound: Nature (spellChispasGreen_8), heard
Date: 2026-11-14 20:08
Author's note: -
```

```
Sound test HER.spores: Herbus: spores
Scene: Boss: attack: herbus / spores (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-sand-transition-451861.mp3 (from the picked folder)
Cut: 0.000 s to 2.400 s (file 3.912 s)
Speed: 0.85x | Extend: 1x | Plays for 2.82 s
Fade in 0 ms, fade out 500 ms | Volume 0.3
Starts at -360 ms (blow lands at 1000 ms, the move lasts 2400 ms)
Landing sound: Nature (spellPoisson_8), heard
Date: 2026-11-14 20:12
Author's note: -
```

```
Sound test ARC.lightning: Arcangel: lightning
Scene: Boss: attack: arcangel / lightning (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-thunder-4-631461.mp3 (from the picked folder)
Cut: 0.000 s to 2.233 s (file 3.056 s)
Speed: 1x | Extend: 1x | Plays for 2.23 s
Fade in 0 ms, fade out 810 ms | Volume 0.3
Starts at 0 ms (blow lands at 900 ms, the move lasts 2200 ms)
Landing sound: Thunder (spellChispasReddish_8), heard
Date: 2026-11-14 20:14
Author's note: -
```

## 2026-11-17 from ideas.md: working rules (now in docs/MAP.md and the roles' memory)

- **Done goes to the archive** (the author's rule, 2026-11-14): when something is finished (a journal entry older than the newest few, an idea built or dropped, a bug fixed, a sound or a piece of art approved, a note handled), cut it from its working file and append it to [docs/ARCHIVE.md](docs/ARCHIVE.md) with a plain `cat >>` (a heading `## <date> from <file>: <what>`, then the text). Never read or open the archive in normal work; it only grows. Working files (this one, SOUNDS.md, AUTHOR_NOTES.md, the plans' pending parts, `src/dev/soundNeeds.js`, `docs/*-notes.md`) keep only what is still pending.
- **Where art and sounds live** (the author's layout, 2026-11-14): `img/` in folders by kind and creature (wizard/<animation>, enemies/<family>, bosses/<boss>, bosses/hydras/<hydra>, effects/<spells|scene|fx>, places/<zone>, story, objects, ui, ui/achievements, app) and `snd/` (schools, wizard, creatures, places, ui). File names did not change. The code asks by name, `art('el_golem1')` and `snd('Fire')`; only `src/media.js` knows the folders. A new file goes in the folder its name's rule says; a new kind needs a rule there first (while developing, an unknown name is reported in the browser console).
- **Files from outside get renamed** (the author's rule, 2026-11-14): downloaded or found images and sounds (packs, freesound, the author's folders) usually have long or odd names. Before a file enters `img/` or `snd/`, rename it to the game's style: short, lowercase English or the game's existing words, words joined by `_`, no spaces, no author, site, pack, ids or version numbers, and the prefix its kind uses (`anim_<who>_<move>`, `scene_<spell>`, `fx_<name>`, `run_`/`ram_<sprite>`, a creature's family name plus a number; sounds like `fire_breath`, `hooves`, `dice_roll`). The original name, source and licence go in the doc that records the decision (SOUNDS.md for sounds, the art notes for images), never in the file name. The name must fit a rule of `src/media.js`; a new kind needs its rule first.
- **New files go to the review drop** (the author's rule, 2026-11-14): every session copies its latest outputs (art, sounds) into `review/` at the root of the main checkout (git-ignored) and adds one line per file to `review/index.txt`: `date | who | file | game file it would replace, or - | short note`. The dev tools' art and sounds modes list them, newest first, to view or try. Delete handled lines and files.

## 2026-11-17 from ideas.md: backlog entries whose plan doc holds them (faith, professions, stats, erasure, scene spells, sleep)

- **Rebalance faith and player interaction** (2026-11-10; **plan → [docs/FAITH.md](docs/FAITH.md)**, decisions recorded there, numbers wait for playtests): rebalance faith points and how the player (the god) interacts with the wizard, while **keeping the atheist ending possible**. *Today:* faith comes from praying, shrine offerings (gold to faith) and wiping out corrupted enemies. It's lost by skipping shrines, self-reviving, and every divine touch (heal, hit enemy). Below 0 faith the player can't help at all, which is the road to atheism ("The player" help text and the divine-touch faith costs, `//determine faith cost`, in `src/ui/scrolls.js` and `src/divine.js`).

- **Professions for the wizard** (2026-11-10, *asked to be built: ready for dev*; **plan written 2026-11-11 → [docs/PROFESSIONS.md](docs/PROFESSIONS.md)**: reagents, the 15 items and their effects, vendors and trainers, build order): give the wizard professions. *From the old notes* (`wizardidle-old-ideas/Help.txt`, `Recetas.csv`): three professions, **Alchemy, Enchanting and Writing**. Each zone has its own material to gather: mushroom (hongo), bone (hueso), gem (gema), ectoplasm, essence, herb. Recipes take two materials and have a price (50 or 100) and a difficulty:
  - *Writing → scrolls:* reduction, teleportation, understanding, maximisation, divine binding.
  - *Enchanting → rings:* health, magic power, natural integration, luck, greatness.
  - *Alchemy → potions:* health, mana, vitality, alcohol, golden potion.

  *Today:* half-prepared. Zones already name their material (`drop:` in `src/data/zones.js`) and there's a "scavenger skills" stat (`pFindMaterials`, raised by the Dwarf statue), but gathering is only a `//found materials` ToDo in `src/combat.js`, and there's no inventory, crafting or use for the items. The old help also had "Commerce" and "Gathering" pages that the current help lacks. *Art already drawn* (`wizardidle-old-ideas/unorganzed_sprites/Sprites/`): `anilos.png` is **five gem rings** (pink, blue, green, orange, brown), one per ring recipe. `BASE/dg_food32.gif` has mushrooms in a dozen colours (the *hongo* material), plus drinks, bread and meat.

- **Track almost everything as stats** (2026-11-10; **plan → [docs/STATS.md](docs/STATS.md)**, with the playtest tools): keep a stat for nearly everything that happens, so later achievements, missions, quests and new areas have numbers to hang on ("kill 50 corrupted enemies", "reach 0 faith three times", "visit every place in the Swamp"). *Today:* 56 counters via `count()` into `state.counters`, several split by key (`zone_*`, `enemy_*`, `typeBoss_*`, `school_*`, `altar_zone_*`, `BotinGot_*`, `Polymorph_*`, `study_*`…), plus `meta.playTimeMs`. Gaps found: they're **all counters**. There are no records (highest / lowest), no "firsts" (when something first happened), and nothing across wizards. The **dice game tracks nothing at all**.

  Four kinds of stat to keep:
  - *Counters:* how many times (what `count()` does today).
  - *Totals:* how much in all (damage, gold, faith).
  - *Records:* the best or worst ever (biggest hit, most gold held, lowest faith).
  - *Firsts:* the level, age and date something first happened (first boss, first death, first rare). These are great for story callbacks and quest unlocks.

  Each can live per wizard (`state`) or per world across all wizards (`wizardidle2:world`, next to the cemetery).

  Candidates, by area:
  - *Combat:* damage dealt / taken (totals); biggest hit and biggest crit (records); longest fight in rounds; fights won without taking a hit; close calls (won under 10% HP); kill streak without dying; kills by enemy type (melee, wizard, nature, fire, frost…) and by zone; corrupted enemies killed; rare enemies killed by name; spells cast by spell, not just school; total HP healed; kills while polymorphed.
  - *Deaths:* deaths by zone and **killed by** (which enemy or boss); divine revives vs self-revives (amount of faith lost); level and age at each death.
  - *Faith and the god:* faith gained / spent (totals); highest and lowest faith ever (how deep into atheism); times faith crossed 0 in each direction; time spent below 0; divine touches by target (wizard, enemy, boss, shrine); touches with too little faith; faith lost skipping shrines (an amount; `negar` only counts).
  - *Gold:* earned / spent (totals); most gold held (record); inn spending (exists); robbed, once robbery exists.
  - *Dice (untracked today):* games played; won / lost / tied; gold won / lost; best cargo; times he risked another roll and whether it paid; opponents beaten.
  - *Exploration:* unique places visited (e.g. `el_Bosque3`, not just zones); first-visit level per zone; time spent per zone; overworld vs underground; longest stay in one zone; map opened.
  - *Study:* runes vs books separately; total skill gained per stat (`statBonus` holds the result, not the history).
  - *Progress and time:* time per level (real play time); level, age and date of each chapter; sessions, days played, longest session; offline time, if offline progress comes back.
  - *Player habits:* scrolls opened (stats, achievements, help, map); taps on the scene.
  - *World, across wizards:* wizards created / killed; highest level ever; oldest wizard; lifetime kills, bosses, gold, faith. Enables account-wide achievements and the cemetery idea.
  - *For future systems:* materials gathered by type, items crafted / used (professions); quests started / completed; story choices.

  Found while looking: `cardCombat()` in `src/combat.js` is an empty placeholder (a card-combat idea that never started?).

- **After an erasure: the souls of erased wizards help the next one** (2026-11-12, asked by the author with the story plan; **plan → [docs/ERASURE.md](docs/ERASURE.md)**): when the god wins the final battle he erases the wizard (removed from existence, name reversed and struck through in the cemetery), a museum appears, and a new game is the god going back in time. Decided: in the next final battles **the souls of the erased wizards come to help**, one per erasure **up to 5**, **entering one by one** every few rounds (each named by his reversed name), shown in the museum's final-battle snapshot, in turn order **wizard → souls → god**; the souls act only in the final battle, but after at least one erasure the next game's text shows **small echoes** (a different Prologue opening: *"You have heard him before. You will hear him again. Time is nothing to you. To him, it is everything. Will this one win?"*, and a few déjà vu lines in the chapters); faith rules don't change. Saved per world (`world.erasures`, `world.loop`, next to the cemetery). Every win brings the god's own end closer, which is the prophecy. **Only wizards defeated by the god in the final battle are erased** (the author, 2026-11-12); wizards who die at any other moment are a regular part of the cemetery and have a different role (ghost rescuers, letters, legends: "Wizards from the past help in the story").

- **Scene spells: attacks that cover the whole scene** (2026-11-12, the author, via the artist session). Boss fights are special, so some boss attacks play over the **whole scene**, not just on the wizard: spikes erupting from the ground toward him, rains, lightning, a blizzard, a pillar of fire. They are drawn as independent full-scene animations (the size of a zone background) whose ground effects are translucent, so a spike bursts out of a bit of that zone's own soil. Drafted by the artist (art in `wizardidle-old-ideas/tools/scene_spells/`, not in the game yet):
  - *Used by bosses:* earth spikes (protromus), ice spikes and blizzard (rainbow), fire rain (rojo), arcane rain (doria, king skeleton), lightning (arcangel), entangling vines (herbus), flame pillar (fenix).
  - *Added after the author's boss review (round 2):* sonic boom and rune circle (doria), poison cloud (kkck), golden touch, rainbow orbs and golden rays (king midas), spore storm (herbus), slime spit (cuboq), curse (king skeleton), fire tornado and fire breath (fenix), petrifying gaze and poison dart (medusa), golden storm (arcangel), prism pulse and colour burst (etymos), fire fist and fire peak (rojo); the earthquake now follows protromus's ground punch. 34 scene spells in all.
  - *Kept for later, not used by anyone yet:* meteor shower, divine light, eclipse, sandstorm, whirlwind, healing rain.
  - *For the planner (the author, round 3):* **king midas's golden rays heal him** (the rays spinning around him are a self-heal, not an attack).
  - *For the planner (the author, round 3):* **medusa's gaze turns the wizard to stone for a couple of turns.** It needs to be rare, or, better (the author prefers it), the wizard can **find an artefact that makes him immune** to it. Art drawn for every tier (not in the game yet): the wizard turning to stone, a stone wizard held while he is petrified, and the stone cracking and bursting off him (`wizardidle-old-ideas/tools/anim/stone/`).
  - Infraespectro's curse and arcane flare are scene spells too (a new "arcane flare": a blinding burst that races over the scene).
  - *For the planner (the author's words): the scene must shake.* The earthquake (and big hits like slams and the meteor shower) needs **the whole scene to shake** for a moment, which art alone can't do: the game moves the scene canvas a pixel or two each frame (suggested for the earthquake: 0, 1, −1, 2, −2, 2, −2, 1, −1, 2, −2, 1, −1, 1, 0, 0 px).
  - **Boss effects decided (2026-11-13, [docs/SCENE_SPELLS.md](docs/SCENE_SPELLS.md)):** Medusa's gaze petrifies rarely (about 1 in 4 gazes, 2 turns) and after the first time he can find a **rare** artefact for permanent immunity; Midas's golden rays heal him about 15%, at most twice per fight, and the god's touch interrupts them; a few signature effects (blizzard: skip an attack; poison cloud: damage over 2 turns; earthquake: miss a spell), the rest looks only.
  - **Plan → [docs/SCENE_SPELLS.md](docs/SCENE_SPELLS.md)** (decided 2026-11-13): the wizard earns them with the staff (90, VI, XI); a critic can become a **super-critic** that casts a scene spell (very rare before 90, rare with a staff); the god's touch-critics play divine light, meteor shower or healing rain; eclipse, sandstorm/whirlwind and divine light go to story moments, and the earthquake (now protromus's) is reused at the Tower siege.
  - *For the planner (the author's words):* add notes for **our wizard to use scene spells when he is very powerful**, and use the spare ones **for the story and for other powers**. Open: at what level or chapter he earns them, which god actions or story moments trigger the "kept for later" ones (an eclipse at a dark chapter, divine light for a miracle, an earthquake, healing rain from the god…), and whether they cost faith.

- **Soft sleep, dreams and nightmares** (2026-11-12, the author; **plan → [docs/SLEEP.md](docs/SLEEP.md)**, decided 2026-11-13: he walks to the bed or sleeping bag, the scene fades to dark; dreams are rare visions over the dark plus story nights; pure story for now): resting today plays a sleep effect over the wizard and prints a few lines (`searchInn` in `src/events.js`: arrive, sleep, wake up, at an inn or camping). The author wants something soft: the scene goes dark for a couple of seconds, then he wakes. Sleep is also the natural place for the story's **dreams and nightmares**. Leave sleeping untouched until it's planned.
  - *To decide:* how the darkness looks and how long; what a dream or nightmare is (console text, a short scroll, a vision over the dark scene); when they come (chance, level, chapter, belief level, after a fall, near the final battle); what they do (pure story, hints, a rest bonus, faith changes, ties to the erasure echoes and souls); whether nightmares belong to atheism and dreams to faith. The artist can help with the visuals once it's decided.

## 2026-11-17 from ideas.md: journal entries 2026-11-13 to 2026-11-14

### 2026-11-14: Images and sounds in folders
- The author's choices (asked one by one): folders by kind and per creature; one helper by rules; `ogg/` renamed to `snd/` (a 3-letter abbreviation, the author's) with folders for what exists now, more when needed; junk deleted.
- 1,447 files moved with `git mv` (history kept). `img/null`, `ogg/null` and `img/lvlNaN.png` (v1 bug leftovers, unused) deleted.
- `src/media.js`: `art(name)` and `snd(name)` give each file's path from its name (enemy sprites by family from `enemySprites`, bosses from `bossAttacks` and the zones, hydras, wizard tiers, zone backgrounds...); a name no rule knows is reported in the console while developing. The game's paths (85 places) now go through them; index.html, manifest.json and browserconfig.xml have the new literal paths.
- `tools/serve.py` lists every file of `img/` or `snd/` at `/__list/img` and `/__list/snd` for the dev tools; the notes limit is 200 KB.
- Checked: every file is where its name's rule says (1,412 images, 35 sounds), all 1,231 names the game data can ask for exist, and a live run (fights with bosses, a hydra, chargers, both dev modes) had no missing file and no warning.

### 2026-11-14: The healer's hood, redrawn by hand
- The author's note "healer hood still looks weird (the pixels in the chin)": the old hood was a perfect oval and looked artificial. The artist hand-drew four cloth hoods; the author picked **A, the cowl** (flatter top, the cloth bunches at the back in a darker fold). The chin is now clean: dark face, a soft brown chin catching a little light (no stray grey or gold pixels). The staff is unchanged.
- `healer_hooded.png` replaced; `anim_god_unhood.png` regenerated so the reveal opens with the new hood (only its hooded frames changed; the wings and god forms are identical).

### 2026-11-14: Dev tools beside the game, sounds and art modes
- The author's request (with the musician's and the artist's lists of what each test needs): the bottom dev bar is now a light panel left of the game (`src/dev/panel.js`, `src/dev/tests.js`) with folding menus (Modes, Scenarios, Fight now, Wizard, Game, Command line) and a log; on a narrow screen it floats over the game.
- Shared scene picker (`src/dev/scenes.js`): kind, what, which and tier; enemy attacks and arrivals, boss attacks, hydras (strike, cast, grow), scene spells, spell effects, wizard animations and poses, the dice (two rolls 1.5 s apart), any sprite or object, backgrounds. Each knows when its blow lands and the spell that lands with it.
- Sounds mode (`src/dev/sounds.js`): any scene with an ogg/ file or added files; cut, extend, speed, volume (game 0.3, up to 1), fades, starts at (ms from the first frame), the landing spell's effect and school sound (can be muted), the file the game plays now marked, settings kept per scene and per file for A/B, verdict. "Needs a sound" (`src/dev/soundNeeds.js`, from SOUNDS.md) jumps to a waiting move; strike entries there when approved.
- Art mode (`src/dev/art.js`): the scene at any tier in slow motion (x1 to x0.1) with the blow marked, crisp pixels on, Reload art, Try a file (a local PNG in place of a game image); a viewer for any img/ file or local file: frame by frame, game size and x2/x4/x8 side by side, slots A and B, all tiers, grid, ghost of the previous frame, feet line, light/grey/dark/checked backdrops. Not done yet: frame-by-frame stepping inside the live scene, story scenes and UI tiles as their own kinds (the viewer shows any image meanwhile).
- Sounds mode (author, later the same day): a slider beside every number box (the boxes stay for fine edits; the cut's sliders end at the file's length), and Add folder: its sound files fill a list where ↑ ↓ plays the next one (alone, or with the scene), Enter or Space plays it again.
- Author notes box (`src/dev/notes.js`), always in the dev panel: the technical details fill in by themselves; the author adds a comment, Copy puts both on the clipboard, Save to file appends to `docs/<mode>-notes.md` (`tools/serve.py` accepts POST `/notes/sound|art|dev` from localhost).
- The game waits while its window is hidden (minimized or covered), only while developing.
- Review drop (`src/dev/review.js`): sessions copy new files to `review/` and list them in `review/index.txt`; the art mode shows the images: "In scene" puts one in place of the game image it names and plays that image's real scene (the author: sizes and positions are judged in the scene, not a viewer; an image the game doesn't use yet plays alone at the enemy's spot, the wizard's, or over the whole scene), A / B open it in the viewer, whose slots also have "In scene", the sounds mode the sound files (Use adds one to the picker).
- Fixed: `spell()` used `frameMs` before declaring it when the image was already loaded (the dice's second roll crashed).

### 2026-11-14: Sounds: one per move, bosses apart (musician)
- The author's decisions while listening: one sound per move, heard on that move; bosses apart from regular enemies; each boss spell gets its own sound instead of its school's (the author is looking for them); the Capricor's ram is not a thud; the hydras need new sounds. `docs/SOUNDS.md` has a new section "Boss moves: one sound each" with what is still to choose.
- Approved since the first seven: the small creatures' snarl, the wind on the sandstorm, the stone grinding for Medusa's gaze, the stone bursting off (a rock sound instead of breakPot.ogg), and the thud and the hooves again on Protromus's ground punch and the Capricor's charge. Nothing is in `ogg/` or wired yet.

### 2026-11-13: Sounds: the first seven chosen by ear (musician)
- The author tried the candidate sounds against the attack animations and approved seven: the heavy thud, the deep rumble, the arrow whoosh, the hooves (a second file replaced the first choice), the rolling rumble, the beast roar (for Bicaptop only: small creatures get their own snarl, new row 6b) and the slime bounce. Files, cuts, volume and the moment each starts are in `docs/SOUNDS.md` (Decisions); those seven are crossed out of "Sounds to find". Still to find: small creature snarl, wind, stone, bite; the reuse table is still to confirm by ear. The files are not in `ogg/` yet and nothing is wired.

## 2026-11-17 from docs/dev-notes.md: two duplicate notes

```
Date: 2026-11-15 11:40
Author's note: dreem scene do not respect the reposition of the scene view when stats or other UI scroll are opened
(cut: duplicate of the 11:39 note)
```

```
Date: 2026-11-15 11:42
Author's note: elementals shoudl have another movement to go into the battle, i would say like fade in
(cut: replaced by the 11:53 note on elementals)
```

## 2026-11-17 from ideas.md: journal entry 2026-11-17 File map for the roles

### 2026-11-17: File map for the roles
- Wrote docs/MAP.md: one line per file, how the pieces connect, media rules, dev tools and docs. Roles read it before code. Loose end: a root `ogg/` folder still exists though the code no longer uses it; the comment in src/data/bossAttacks.js still says img/anim_<boss>_<attack>.png (now in img/bosses/<boss>/).

## 2026-11-17 from ideas.md: journal entry from branch musician/sounds (merged into dev)

### 2026-11-14: Sounds: a script that cuts them, game names, three more approved (musician)
- The author's note (no conversion by hand each time): `tools/cut_sounds.py` reads `tools/sound_cuts.txt` (game name, folder, source file, cut) and writes each `snd/<folder>/<name>.ogg`: the cut, mono, a 30 ms fade out, Ogg Vorbis, the volume untouched (`--list` checks the sources, `--review` also copies to the review drop). It needs the `soundfile` library once (`python -m pip install soundfile`); the machine has no ffmpeg. Run for the 18 approved sounds: the files are in `snd/creatures/` and in the review drop, read back as mono Ogg Vorbis with the approved lengths. Not wired: the game does not play them yet.
- Every approved sound has its game name by the rule for files from outside (`thud`, `rumble`, `rock_roll`, `arrow`, `hooves`, `roar`, `rock_smash`, `stone_break`, `stone_grind`, `bounce`, `bite`, `wind_gust`, `swing_slash`, `swing_thrust`, `curse`, `sonic_boom`, `rune_circle`, `squelch`), all for `snd/creatures/`; `src/media.js` needs them in its creatures list when they are wired. `docs/SOUNDS.md` keeps the original names and cuts ("The files"); the site and licence of the downloads are still to confirm by the author.
- Approved in the game's sounds mode (2026-11-14): Doria's sonic boom and rune circle, and a head growing on the Swamp hydra (one squelch for every growth). Still to strike by dev: `DOR.sonic_boom` and `DOR.rune_circle` in `src/dev/soundNeeds.js`, and the eight handled notes of `docs/sound-notes.md`.

## 2026-11-17 from ideas.md: journal entries from branch plan/story (merged into dev)

### 2026-11-13: Story review page kept in the repo
- New folder [artefacts_tests/](artefacts_tests/README.md): the Story Scrolls review page (template, build script, built page, data). It always shows the latest script (commit and date at the top), and notes can be sent for review or erased, one or all.
- After every change to `docs/STORY.md`: rebuild with `python artefacts_tests/build_story_scrolls.py` and load `story-data.json` into the page's store.

### 2026-11-13: The broken shrine
- The author decided the god's shrine is destroyed in Chapter X: after breaking with the god, the wizard walks back to the shrine he found in Chapter II and breaks it with his bare hands; the candle goes out. Then he writes the Last Escape scroll. Step-by-step console lines and an echo line in [docs/STORY.md](docs/STORY.md); the Chapter II shrine's zone is saved (`{shrineZone}`). The shrine stays broken afterwards, in the museum too.
- Art: the destruction animation and the broken state requested from the artist.

### 2026-11-13: Story scrolls, the author's review
- The author read every scroll and left a verdict and note per scroll. Kept as written: III, VI, VIII part II, X, XI.
- Changed: "Midas's Tower"; Chapter I has slimes instead of wolves (no wolves in the game) and no longer reveals that the healer is the god ("he never sees the healer's face"); Chapter V's moral shock is stronger (he wakes among the dead of a pilgrim camp, the staff warm in his hand, and prays to their gods); the epilogues are now *The Unmaking* and *The Last Light*.
- The staff's true name was never meant to be "Nomaleatorio": it is a random name (`{staffName}`), made in the first game and kept in every loop.
- Notes for the code: Midas gone forever after VII (bosses return otherwise); the Tower full of mages again after the lynching; art needed for the god's shrine and a distinct hooded stranger.

### 2026-11-12: Story scrolls get echoes and variable phrases
- Every chapter scroll in [docs/STORY.md](docs/STORY.md) now has slots filled when it opens: one phrase by the belief level (Devout, Believer, Doubter, Atheist; FAITH.md), one by the place (16 zones in 6 sceneries: open, wild, cold, hot, deep, walls), and one déjà vu line in echo games (after an erasure). Faith slots are skipped where the story locks faith (VII, X, XI), place slots where the place is fixed (Volcano, Tower, Heidan).
- New echoes: the healer's pause (I), the stranger's slipping smile (II), the seer's tally on the exile scroll (III), the staff you always swear to take (IV), Midas dreaming the steps (VII), "How many times, god?" (VIII), "I have tried" (XI), and both epilogues.
- Longest combination of any scroll: 99 words, under the ~110 the screen holds without scrolling. Code notes: a `scenery` field on zones, one function filling the slots, the filled text stored with each chapter's snapshot for the museum.

### 2026-11-12: Story reviewed for plot holes, then rewritten
- Recapped the arc and listed its weak spots (why Midas didn't kill him, who planted the staff, death rules, V and IX repeating, the seer vanishing, the Tower at 139, the self-crowning). The author answered each one; [docs/STORY.md](docs/STORY.md) rewritten with the decisions table.
- New lore from the author: a hyperpolytheist world; the prophecy names **the Omni, god of gods**; the dead hunger for his soul but only a crown can feed them, and a crown that bends his road is cursed (so Midas exiled him and was cursed anyway); deaths in play are falls; a rare true death leaves the soul in purgatory; if the god wins he unmakes the soul and rewinds time (echo games, reversed struck-through names in the cemetery); if the wizard wins he engulfs the universe and the save becomes a black museum, blocked forever.
- Coordinated with the planner: [docs/ERASURE.md](docs/ERASURE.md) (souls of erased wizards in the final battle, one by one, shown in the museum; echoes only after an erasure) and a request for a sprite of the wizard lying injured.

### 2026-11-12: The story is scripted
- Wrote [docs/STORY.md](docs/STORY.md) on branch `plan/story`: the text of every chapter scroll (Prologue to XI, both epilogues) and the console lines between them. 38–77 words each, so every scroll fits the screen without scrolling (it holds about 110–140).
- The author decided, one question at a time: the scroll speaks to you, the god; the arc is free to revise; hooks are a secret behind the exile, a recurring stranger and a cliffhanger last line; the secret is a prophecy; the stranger is your mask; two endings by who dies; short scrolls plus console beats; one staff that changes; the prophecy is revealed in pieces, complete at VII; in X he finds out who watched the lynching; the god fears the prophecy.
- Choices made while writing, open to change: the lynching's sorceress is the seer who wrote the prophecy; the reforged staff is *Nomaleatorio*; Midas thought he was the god of the prophecy.

### 2026-11-17: Name screen hidden behind the dev tools
- Author's note (2026-11-15): after a kill with the dev tools on, only the dev panel showed. Cause: with DEV, main.js starts the game after the dev tools load, which can be after the page's load event; `initialName()` then hid the name screen and no layout showed it again. Now `initialName()` runs the layout for a new wizard. Checked with a fresh visit in headless Edge.

### Dev note handled 2026-11-17 (dev console capture moment)
```
Date: 2026-11-15 00:01
Author's note: for dev console, a button that say, camputre moment, so the tecnical detail is frozzen untile the save to file or clear is clicqued. also save to file should  clear the comment. Otherwise, notes shoudl not have technical information.
```
## Art note: dead wizard sprite (done 2026-11-17, commit bcaa33e)

```
Date: 2026-11-15 11:43
Author's note: Dead wizard sprite is not quite interesting, I think I would prefer somethin more like laying down face toward the floor, more like dead, rather than sleeping.
```

```
Date: 2026-11-15 11:23
Author's note: For artist, some tiers have the hand elevated, this was a limitation of the open source art i used in the past, we should make a couple of things: 1) make that the default position is with both hands down, and 2) hands up can be anothe rmoment for wizard, it can be related with some healing schools and perhaps another specific school defined from the begining (the natural school that the wizard can dominate naturally, without th ehelp of the staff) send this last idea to @planner to think about this system
```
(artist, 2026-11-17: part 1 done. Every tier now rests with both hands down, in all poses and animations; the hands-up idea went to the thinker notes.)

### 2026-11-17: Enemy flash before its arrival (from the journal)
- Author's note (2026-11-15): an enemy sometimes showed in its place, vanished, then came in. Cause: when its image was not loaded yet, loadNPC's draw waited for the load and landed in the middle of the arrival. Now `playEntrance()` cancels that pending draw (`cancelNPCDraw()` in render.js); the arrival draws the enemy itself and puts it in place at the end. Checked that the game loads clean in headless Edge.

```
Date: 2026-11-15 16:42
Author's note: @artist going into battle animations for hycras should be special. similar to the bosses.
```
Done 2026-11-17 (artist): each hydra got its own entrance, anim_<hydra>_enter.png; dev note written.



```
Date: 2026-11-17
From artist (approved by the author): hydra entrances, ready to wire.
Files: img/bosses/hydras/<hydra>/anim_<hydra>_enter.png, one strip each, 16 frames, played once
when the hydra arrives (instead of its normal entrance), then its idle. About 120 ms a frame.
- mother (Swamp): rises out of a green mud pool. Frames 96x96: the hydra sits 16 px in from the
  left, so draw the frame 16 px further left than mother1.png (same feet line).
- icedra (Tundra): an iceberg grows with the hydra inside, cracks and shatters. Frames 64x64.
- hydskon (Dunes): bones whirl and fly in to build the hydra, eyes light up. Frames 64x64.
Same pixel scale as the stage-1 sprites (hydskon1, icedra1, mother1): draw at the hydra's normal
scale, never stretched to a fixed box, or the wider mother frame comes out smaller.
They show the stage-1 hydra (one head).
```

## Dev notes handled 2026-11-17 (shrines)

```
Date: 2026-11-14 23:49
Author's note: When walk towards the shrine wizars is almost on top of the cross, perhaps put him some space away
```
```
Date: 2026-11-14 23:50
Author's note: when leaving the shrine, monk does not need to disapear, it can stay there.
```
```
Date: 2026-11-14 23:59
Author's note: the shrine sound is played before enteringinto the actual shrine scene. i think it better to play it when is entering the shrine
```

## Journal cut 2026-11-17

### 2026-11-17: Notes cleanup
- The author's request: fewer tokens per session. ideas.md is now this index; idea text moved to the plans or `docs/ideas/`; decisions to `docs/DECISIONS.md`; the 30 approved boss and hydra sounds recorded in SOUNDS.md (and cut from `src/dev/soundNeeds.js`); dev notes for the artist and the thinker moved to their inboxes, duplicates cut.

### 2026-11-17: Hydra entrances wired
- Artist's strips (`anim_<hydra>_enter.png`, 16 frames, 120 ms) play once in `playEntrance` (ui/entrances.js) for mother1, hydskon1 and icedra1; mother's frame is drawn 16 px left of the sprite. Hydras with more heads (wounded return) keep the old rise. Not run in a browser here (no node).

## Done 2026-11-17: general hydra entrances wired (every head count)

```
Date: 2026-11-17
From artist (approved by the author): general hydra entrances, effect only, for every hydra at every head count.
Files: img/bosses/hydras/anim_hydra_mud_enter.png (swamp), anim_hydra_ice_enter.png (tundra), anim_hydra_bones_enter.png (dunes).
Each strip is 16 frames of 96x96 with no hydra in it. Draw it ON TOP of the hydra, bottom-aligned and centred on the hydra's feet.
Keep the hydra hidden until the reveal frame (0-based): mud 9, ice 10, bones 11. The mud pond stays on the last frame (hold it or fade it).
These replace the three anim_<hydra>_enter.png strips and their one-head-only wiring; once wired, delete the old ones.
Please make them playable over a real hydra in the art dev console so the author can check them there.
```

## Dev notes handled 2026-11-17 (walk before looting, same scene)

```
Date: 2026-11-14 23:54
Author's note: we need to modify pots, boxes and chest, wizard need to walt towards them before interacting.
```
```
Date: 2026-11-15 16:34
Author's note: sometime when wizar is exploring he walks to reach the same scene. wizar only should walk if the scene is different.
```

### 2026-11-17: Art mode reworked
- Author's request: the art console was messy. Files are one table (name, what it replaces, Scene / Alt / View); game files are picked by folder or search; the alt scene sits where the console was and replays a recording of the same scene with the Alt file (or the game's art), in step with the live one; frame size found from the name, then from the pictures (neighbouring frames overlap most), with boxes to override; one viewer over the game for sheets. Also: one refresh timer for the notes box, not one per mode. Checked in headless Edge (no errors, alt scene drawn, tiers per file).

```
Date: 2026-11-15 11:51
Author's note: I don't like the Records scroll, I think this is why we have achievements. we can get rid of them. past wizard stats will be in the Cementery
```

```
Date: 2026-11-15 11:51
Author's note: For the achievments, I think we need to add the date and time where it was won, in small text and perhaps gray
```


### 2026-11-17: Shrine walk
- The author's shrine notes: he now stops a little before the cross (offset 22, clear of every zone's cross), the shrine sound plays once he is in the shrine (not before he walks there), the mystic stays while he walks back out to the left and goes with the scene. The 'not walking to or from shrines' note predated the walk-in and walk-back. Checked by a headless playtest run (no errors); not watched in a browser.

### 2026-11-17: Hands down at every tier
- Author's request: the flame in the raised hand (magic tiers) and the hands that were not all down. All tiers now rest with both hands down, arms recoloured per tier; the flame shows only in the cast animation, held in the lowered hand. Author's choice: tiers 0 and 10 look alike and differ in the attack. The cast no longer has a flame by the hand; the spark at the staff tip stays. A hands-up pose would be new art (see the thinker's inbox).


## Dev notes handled 2026-11-17 (charger wait, dream follows the scene, hydra note removed)

```
Date: 2026-11-14 23:48
Author's note: enemies that charge need extra time to be back to the position before wizard attach them, aatack is vissiable even without the enemi is in position
```


```
Date: 2026-11-15 11:39
Author's note: dreem scene do not respect the reposition of the scene view when stats or other UI scroll are opened
```


```
Date: 2026-11-15 11:54
Author's note: I noticed in the bestirary a note about the hydra, we dont need that. remove it.
```


### 2026-11-17: Hydra entrances redrawn
- Author approved ice option A (icedra-style peaks, burst frames 10-15 unchanged, reveal frame stays) and the mud burst without the pond (its fade-out was not polished). Option B rejected. Swapped the two strips, fixed the HYDRA_FADE comment; fade logic untouched.

```
Date: 2026-11-15 11:26
Author's note: dev we need 2 or 3 ways the enemy mages appear, the current is fine, but we could do one like fading in, another only for rares and bosses is can be a portal type animation send request to @artist about tthis animation
```

```
Date: 2026-11-15 16:37
Author's note: dreams are quite frequent, we need to reduce them
```

### 2026-11-17: Walk to the loot, never into the same scene
- The author's dev notes: he now walks up to the bag, barrel, box, chest or pot and stops just before it (LOOT_STOP), opens it there, then walks on into the next scene as after a statue. Exploring could walk him out and back into the same scene: the stage was never updated on an in-zone move, so the next move could pick the background already shown; it is kept now, and newStage never rolls the stage he is on. Checked by a headless playtest (3 seeds to level 60, no errors); not watched in a browser.

## AUTHOR_NOTES: ticked items (cut 2026-11-17)
[x] ~~looking a inn need to be compose for two scenes, one walk to the scene where the actual entrance of the inn is (if not visible in the current scene), then enter by the door.~~ (done for the Town and City inns and dice houses: the street with the door, then in; the Desert inn has no door on its streets) Author note: yes, it is a blue,yellow tent the inn in the desert
[x] ~~boxes and other breakable items appear in a very werid way, when the wizar is already in the scene. I think we need to compute what the next scene will have before showing the scene, and then when the wizard goes into the scene the box or breakable is already there.~~ (done: the next scene is built with the container already in it, he walks in and up to it, opens it, then walks on)
[x] ~~Not sure but it wizard is not walking towards or away frm the shrines. This is a bug~~ (done: he walks in from the left to the cross and back out to the left)
[x] ~~in altars, due to its nature, i tis better to return the wizard walking to the left~~ (done: he leaves the shrine walking left, the way he came)

## Art notes: handled (cut 2026-11-17)
```
Art test
Scene: Enemy: arrival: animalejo17 (wizard tier 0)
Speed x1, crisp pixels on
Viewer: A anim_god_death.png (local file)
Frame 1 / 1 (1664 x 56 px), zoom x2, backdrop mid
Date: 2026-11-15 16:12
Author's note: @dev art console is quite confusing.  please clear things  up
```

### 2026-11-17: Records retired, achievements dated
- The author's two dev notes: the Records page and its tab are removed from the stats scroll (the stats it read stay; the Stats page and achievements use them). An achievement now stores the time it was won and the list shows it in small grey text; ones won before this show no date. Also ticked the breakables item in AUTHOR_NOTES (fixed earlier, never ticked). Checked by a headless playtest (3 seeds to level 40, no errors); the scrolls were not opened in a browser.

### 2026-11-17: Chargers get home first, the dream follows the scene
- The author's three dev notes. Chargers (capricorns, taurens) took about 2 s to paw, dash, ram and trot back, but a battle step is 1.5 s, so the wizard cast while they were still running home; now a move longer than a step holds the game's clocks for its tail and the wizard casts about 0.15 s after the enemy is back (shorter moves unchanged). The sleep dark with its dream, and the boss scene-spell layer, now follow the scene when a scroll opens or closes. The hydra explanation under the bestiary's Secrets is gone. Checked by a headless playtest (3 seeds to level 40, no errors), which skips animations, so the charge and the dream were not watched in a browser.

### 2026-11-17: Mages fade in or step out of a portal, fewer dreams, dev pickers
- Two author notes from the dev inbox. Random dreams drop from 15% to 5% of rests (story dreams unchanged). Enemy mages flicker or fade in at random; rare mages (Evoker, Sacred wizardess) come through one of the artist's three portals (a purple, b blue, c red, at random); of the bosses only the mages do: Doria blue, King Midas golden, Rainbow multicolour, bigger strips (all six strips drawn by the artist and wired in; a code stand-in plays if a file is missing). Boss portals at 70% of the strip so the whole boss shows, and the boss grows from the portal's centre while it turns. The review drop moved outside the project (wizardidle-review/, still review/ in the dev tools) and tools/land.py lands work branches on dev-repo after every commit (hooks in tools/hooks). The dev panel's Wizard and Fight now buttons became pickers (wizard, bosses, hydras, enemies by sprite or random by attack, rare, arrival, each with a forced arrival); scenarios are one list. Checked by a headless playtest (3 seeds to level 40, no errors) and a headless page load (panel builds, no console errors); the entrances were not watched in a browser.

### 2026-11-17: Scene spells wipe themselves, faster arrows
- Two author notes. A scene spell (rain, poison cloud…) sometimes stayed on screen forever: boss and hydra scene spells were drawn by the enemy's animation clock, which other animations (a hit, a death, an entrance) replace, and then nothing cleared the layer. Scene spells now run on their own clock, and a clock can carry a clean-up that runs however it ends (finished, replaced, stopped, or every clock stopped when the wizard dies). Arrows fly 60 px every 50 ms (was 36), 3 frames instead of 4. The flicker note was dropped (the author no longer sees it). Checked by a headless playtest (3 seeds to level 40, no errors), which skips animations, so neither change was watched in a browser.

### 2026-11-17: The Cemetery becomes tombs
- The author approved the artist's five tombs (A-E), their cracked versions, a 3 x 5 carved pixel font and a small parchment note (img/ui/cemetery/). The Cemetery page of the kill scroll now shows one tomb per dead wizard, newest first, each always the same design (picked from his name and birth), with his name and age carved by code (8 characters a row, long names cut, ages as 1.2K / 3.4M). A tap opens the note with level, age, victories, falls and dates. Records with erased (set only by the final battle, not built yet) get the cracked tomb, the name upside down and crossed out. Dev panel: Cemetery, add or remove ten sample tombs. Checked by a headless screenshot of the page with the samples and a note open, and a headless playtest (2 seeds to level 20, no errors).

### 2026-11-17: Dev note cut (reload)
- 2026-11-17 15:22, "when the game is reload, sometimes the previous enemy is in the enemy position": done with the clean scene on reload.
```
Date: 2026-11-15 11:23 (moved from the art notes, 2026-11-17)
Author's note: hands up can be another moment for the wizard, it can be related with some healing schools and perhaps another specific school defined from the beginning (the natural school that the wizard can dominate naturally, without the help of the staff). Think about this system.
Artist, 2026-11-17: every tier now rests with both hands down. The tiers that held a flame in the raised hand now show it only in the cast animation, held in the lowered hand. A hands-up pose would be new art.
```

```
Date: 2026-11-17
Author's note: time away from the game. The player is a god: when the app is closed he cannot see the world, other gods are there, time does not belong to him. So nothing of the scene comes back on reload (done: the scene starts clean), but the time away could change the wizard. Short absence (a few days): same level and region, gold and faith change a little. 1 week to 1 month: he may even gain some levels, without triggering any important story factor or event. More than a month: the same, but the chance that the wizard is permadead grows. Discuss a little with the author before planning.
```
(handled: plan in docs/AWAY.md)

### 2026-11-17: Belief dreams, written, decided and built
- The author's note "some dreams can increase believer score", with the wish that dreams never repeat. The story side wrote a pool of dreams in docs/ideas/dreams.md: light dreams, callings for doubters, nightmares, fall dreams, general chapter dreams and echo dreams, plus six story-linked chapter dreams kept for later. The author decided (docs/SLEEP.md, Belief dreams): belief dreams give +1 Devout/Believer, +2 Doubter, +3 Atheist; nightmares take 1 only from a Believer or Devout, never below the Believer line; every weight in config for playtests; a shuffle bag per pool and per wizard, so no dream returns before its whole pool has played; no wake line. Built the same day: src/dream.js (shuffle bags saved per wizard in state, the dream-or-nightmare split by belief level, belief effect run in simulation too with the real RNG), the full pool in src/data/dreams.js, every number in config.belief and config.balance. Fall dreams by healer or alone (the rescuer pool waits for rescuers). Echo dreams join after an erasure (world.erasures does not exist yet).

Dev note (done 2026-11-17):
```
Date: 2026-11-17 13:03
Author's note: prologue scroll should be visable only when the game load, so in the button we can see the scene, not before.
```

Dev note (done 2026-11-17):
```
Date: 2026-11-17 13:05
Author's note: remove phisical  attack from our wizard, it is a wizard after all. only spells
```

### 2026-11-17: A Texts mode in the dev tools
- The author asked for one place to see every text of the game in its real context and edit it live. Modes > Texts lists Chapters (read from docs/STORY.md, slot variants picked in the panel), Dreams (by pool) and Console (phrase lists read from the game code and zone legends, plus the story's console beats). The picked text shows in the chapter scroll, over the dark of the night, or in the console printed as the game would; the author notes box becomes a taller editor and every edit shows at once. Texts are HTML; `[sprite]` is an icon and `{name}` the wizard's name (src/ui/text.js). Save to file appends to docs/history-notes.md; the code is updated from there. Dream lines in the game became HTML over the dark for this, so styled dreams look the same in play.

## Author notes done (cut 2026-11-17)

[x] ~~poison cloud scene spell is quite anoying is not disapearing, we need a better way to disapeer it, kind of disipating.~~ (done: it was every scene spell, rains too, now and then; they rode on the enemy animation clock, other animations replaced it and nothing wiped them; now they run on their own clock and wipe themselves however they end)
[x] ~~arrows need to be faster~~ (done: 60 px every 50 ms, was 36; the flight takes 3 frames instead of 4)
[x] ~~cemeentery each wizard should ahve a tumb with their name and perhaps age, touch extend information.  ERASURE follow rules, i think it is invert and crossed name and perhaps a cracked tomb. maybe 4 to 5 tombs desings with each one cracked just in case.~~ (done: the Cemetery page shows a tomb per wizard, one of the five designs, name and age carved; a tap opens a small parchment with level, age, victories, falls and dates; an erased wizard lies under the cracked version, name upside down and crossed out)
[x] ~~some dreams can increase believer score~~ (done: belief dreams and callings raise belief by his level, nightmares sow doubt; shuffle bags so no dream repeats)
[x] ~~if a battle is interrumpted because i close the game, when i start again previous content (enemies, runes, etc), in in place~~ (done: the author chose not to restore anything, the god can't watch the world while the game is closed; the scene now starts clean, no enemy or object left standing from before. The idea of time away changing the wizard went to the thinker)

## Dev notes done (cut 2026-11-17)

```
Date: 2026-11-15 16:38
Author's note: sometimes the wizard spend so much time in a given zone. we need to avoid that, I think createing scenes with the other zoner will help to revolve this.
```

```
Date: 2026-11-15 16:40
Author's note: if the wizar is already in the dice games, why exit and go again, we need to check the way to evaluate the next destignation in the gampling house, that is the actual gambling house, wizard skip leaving and play another round
```

### Dev note done 2026-11-17: bestiary headings

```
Date: 2026-11-17 20:03
Author's note: when the game start it says no creature defeated yet but it puts bosses and Secrets, only add bosses when the first boss is encountered, and only put secrets when the first hydra is found
```


### Dev notes done 2026-11-17: enemy leaves when the wizard falls, boss entrances

```
Date: 2026-11-17 14:51
Author's note: we need to think a way to remove the enemy when the wizard is beated. i think an approach like ethe entrance is ncie, rather than animation, just math and other programatic way
```

```
Date: 2026-11-17 14:52
Author's note: magic bosses, or flying bosses, need to have similar entrances thatn mages and flying enemies. regarding bosses likes fenix, they need t fly. enemis like kkck can grow from the grown, other boses that can jump or slam, can enter jumping.
```

### 2026-11-17: A reload starts a clean scene
- The author's note on a battle cut short by closing the game. The author chose not to restore it: the player is a god who can't watch the world while the game is closed, other gods are there, time isn't his. The real problem was the leftovers: the sprite on the right of the scene (state.npc) was saved and drawn as the page loaded, so a hydra or an enemy stood there doing nothing. It is now forgotten when the save is read (src/state.js). The author's next idea, time away changing the wizard (a little gold and faith, levels after a week, a chance of permadeath after a month), is in the thinker's inbox.

- [x] (done 2026-11-17) Fix the rest message (v1 text bug): `wakeUp()` in `events.js` counts the recovered HP twice when choosing it, so "feels totally renewed" also shows after a partial rest.
- [x] (done 2026-11-17) Queue chapters first: with the keys fixed, consecutive levels will have chapters (128–129, 139–140, 149–150, 199–200). The chapter-race fix keeps one chapter at a time, so a second chapter opening while the scroll is still closing would replace the first one's text.
- [x] (done 2026-11-17) Fix the chapter keys in `src/story.js` (a v1 bug, kept so stage 1 doesn't change gameplay): `lvl60` and `lvl90` appear twice, so the later entries (Chapter IX and X, meant for levels 160 and 190) replace the earlier ones and show at levels 60 and 90; Chapter IV never shows. `lvl99` should be `lvl199`, and `lv200` (missing an `l`) means Chapter XI never fires.

## Wired 2026-11-17: hydra entrances (SOUNDS.md)

Each file fuses the author's two sounds: the "inf" sound from the start of the entrance, the "burst" placed where the hydra shows (its reveal frame; the "inf" fades out over 100 ms from there). Plays with the entrance from frame 0 (playHydraEnter in `src/ui/entrances.js`); approved and wired: snd/creatures/hydra_*_enter.ogg; the generic `hidra` sound now plays only when a head regrows (the author dropped the landing sounds for hydras).

| Game sound | Sources | Burst at | Cut | Volume (fade) | Landing sound |
|---|---|---|---|---|---|
| hydra_mud_enter (mother) | inf_hydra_swamp.mp3 + burst_hydra_swamp.mp3 | 1.08 s (frame 9) | 0.000 s to 1.500 s | 0.3 (fade in 0, out 30 ms) | Nature (spellChispasGreen_8), heard |
| hydra_ice_enter (icedra) | inf_hydra_ice.mp3 + burst_hydra_ice.mp3 | 1.20 s (frame 10) | 0.000 s to 2.500 s | 0.6 (fade in 0, out 30 ms) | Frost (spellChispasBlue_8), heard |
| hydra_bones_enter (hydskon) | inf_hydra_bones.mp3 + burst_hydra_bone.mp3 | 1.32 s (frame 11) | 0.000 s to 2.100 s | 0.3 (fade in 0, out 30 ms) | Shadow (spellMaldicion_8), heard |


```
Date: 2026-11-15 16:43
Author's note: @artist, comming from the ground generalized animation need to be a little more expresive
```

## Dev note done 2026-11-17: elementals arrive by their element

```
Date: 2026-11-15 11:53
Author's note: For elementals, I changed my mind; the entry to battle should be linked to its element, perhaps animate them adequately.
```

Done: the "element" arrival in src/ui/entrances.js (fire pillar, lightning strike, ice that shatters).

```
Date: 2026-11-17
Author's note: for @artist, the hydra swamp (mud pool) exit animation (img/bosses/hydras/anim_hydra_mud_leave.png, the mother hydra sinking into her mud pool) is not the best. Let's come up with another idea: propose a few options for the mother hydra's exit, the author picks one.
```
Done 2026-11-17: the author picked option D (dive splash) of four; it replaces anim_hydra_mud_leave.png.

```
Date: 2026-11-17 (done 2026-11-18: option D wired in, white plate, dark text)
Author's note: @artist, art for the XP bar and the line under it (the heading above the scene).
Today: the XP bar is a plain HTML <meter> (white bar, index.html #XPprogressBar); under it the
indicators line (#indicadores): level, heart + HP, gold + gold, spirit + faith, as text with the
existing icons img/ui/heart.png, gold.png, spirit.png.
Wanted: something that fits the game's look instead of the white thing; perhaps a little frame.
Ideally one design that holds both the bar and the indicators (a small plate or band), quiet
enough that it never pulls attention from the scene.
For dev, so it can be wired:
- The bar must stretch: upright it is about 70% of the scene width and 3.5% of its height; on
  phones held sideways about 95% wide and 3% high (src/ui/layout.js). So draw it in pieces: left
  cap, a middle tile that repeats, right cap, and a fill tile (plus an empty-track tile if needed).
- The numbers stay HTML text (they change all the time); the art is the frame / backing plate
  and maybe new small icons if the old ones clash.
- Match the palette of the existing UI (img/ui/frame.png, console.png, the scroll parts).
Process as usual: several hand-drawn options first, the author picks in the art dev console, then
the final pieces go to the review drop and to dev to wire in.
```

```
Date: 2026-11-17
Author's note: time away, decisions are done (docs/AWAY.md, Open questions 1-7). Finish the feature:
1. A reloaded soft-dead wizard must stay down: no weak self-revive; only the god's touch lifts him.
2. Protected chapters (STORY.md true-death rule): no soft dead and no permadeath from absence there, silently; gold and faith still drift.
3. The saving touch gives the usual free revive faith (FAITH.md).
4. Soft-dead console line is candidate 1, with the {zone} filled in.
5. Poem: a bag of poems that never repeat in one world (shuffle bag like the dreams); shown over the dark scene like a dream, not a scroll. Keep the placeholders until the author/historian writes them.
6. A hidden page is settled by calculation on return (no slow-motion game). Keep the live game stopped while hidden. When the page shows after a long absence play one return sound (see sound-notes).
```
(done 2026-11-18: points 1 and 2 built; 3 to 6 were already in place; the return sound waits for the musician)

[] we need a place to show the inventory i think in the stats, another scroll
[] faith related aspects is empty we need to put things there, probably a beliefmeter should be there 
(done 2026-11-18: Inventory page as a second page of the stats scroll, with the staff, gold and artefacts found; the Faith section of Stats gained a belief meter bar)

[x] ~~use a tool such as https://github.com/ChristosMaragkos/Oggify or a permanent created script to transform mp3 to ogg. never use tokens to do each transformaion from scratch~~ (done: `python tools/to_ogg.py <files or folder>`; see its help)
[x] ~~thanks https://ko-fi.com/dragonstudio for a bunch of sounds~~ (done: in the help scroll's sound credits)

```
Date: 2026-11-18
Author's note: Inventory: show the items in a grid, each item in its own square slot (the staff icons are square 32x32 for this reason).
```

## Thinker note: themed scrolls (planned 2026-11-18, in docs/SCROLLS.md)

```
Date: 2026-11-18
Author's note (question, answer with pros and cons, then options): would it be a nice idea to make each scroll a little more thematic instead of the same parchment? Examples: the cemetery with a grass background; the inventory with a wooden texture and crates/boxes; the stats and the bestiary kept as parchment, or each with its own look. Combining different looks could break our current status (the one scroll style used by stats, achievements, help, kill, map, faith). Please list pros and cons, a recommendation, and what it would cost the artist; dev waits for the author's OK before building.
```


## Sound notes, approved 2026-11-18 (wired)

```
Sound test ETY.colour_burst: Etymos: colour burst
Scene: Boss: attack: etymos / colour_burst (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-gentle-underwater-swish-499658.mp3 (from the picked folder)
Cut: 0.000 s to 0.463 s (file 2.904 s)
Speed: 3x | Extend: 6x | Plays for 0.93 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 250 ms (blow lands at 1000 ms, the move lasts 2400 ms)
Landing sound: Nature (spellChispasGreen_8), heard
Date: 2026-11-18 19:32
Author's note: -
```

```
Date: 2026-11-18 19:35
Author's note: -
```

```
Sound test ETY.orb_pulse: Etymos: prism pulse
Scene: Boss: attack: etymos / orb_pulse (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-eerie-resonant-tone-478368.mp3 (from the picked folder)
Cut: 0.000 s to 2.500 s (file 3.120 s)
Speed: 1x | Extend: 1x | Plays for 2.50 s
Fade in 0 ms, fade out 570 ms | Volume 0.3
Starts at 0 ms (blow lands at 1000 ms, the move lasts 2500 ms)
Landing sound: Frost (spellChispasBlue_8), heard
Date: 2026-11-18 19:35
Author's note: -
```

```
Sound test ARC.lightning: Arcangel: lightning
Scene: Boss: attack: arcangel / lightning (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-thunder-2-631455.mp3 (from the picked folder)
Cut: 0.000 s to 1.987 s (file 3.056 s)
Speed: 1x | Extend: 1x | Plays for 1.99 s
Fade in 0 ms, fade out 780 ms | Volume 0.3
Starts at 0 ms (blow lands at 900 ms, the move lasts 2200 ms)
Landing sound: Thunder (spellChispasReddish_8), heard
Date: 2026-11-18 19:36
Author's note: -
```

```
Sound test EN.golem.slam: Regular enemies: slam (Golem)
Scene: Enemy: attack: el_golem1 / slam (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-heavy-boulder-thud-515257.mp3 (from the picked folder)
Cut: 0.000 s to 0.888 s (file 2.112 s)
Speed: 1x | Extend: 1x | Plays for 0.89 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 500 ms, the move lasts 700 ms)
Landing sound: Physical (spellPush9), heard
Date: 2026-11-18 19:37
Author's note: -
```

```
Sound test SKE.curse: Skeleton: curse
Scene: Boss: attack: skeleton / curse (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-creepy-whisper-472369.mp3 (from the picked folder)
Cut: 0.000 s to 1.660 s (file 3.120 s)
Speed: 1x | Extend: 1x | Plays for 1.66 s
Fade in 0 ms, fade out 660 ms | Volume 0.3
Starts at 0 ms (blow lands at 1300 ms, the move lasts 3000 ms)
Landing sound: Arcane (spellRainPurple_24), heard
Date: 2026-11-18 19:40
Author's note: -
```

```
Sound test ROJ.slam: Rojo: slam
Scene: Boss: attack: rojo / slam (wizard tier 0)
Verdict: APPROVED
Sound: freesound_community-magic-spell-6005.mp3 (from the picked folder)
Cut: whole file (file 1.680 s)
Speed: 1x | Extend: 1x | Plays for 1.68 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at -100 ms (blow lands at 1300 ms, the move lasts 2600 ms)
Landing sound: Physical (spellPush9), heard
Date: 2026-11-18 19:44
Author's note: -
```

```
Sound test ROJ.flaming_punch: Rojo: flaming punch
Scene: Boss: attack: rojo / flaming_punch (wizard tier 0)
Verdict: APPROVED
Sound: freesound_community-magic-spell-6005.mp3 (from the picked folder)
Cut: whole file (file 1.680 s)
Speed: 1.35x | Extend: 1x | Plays for 1.24 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 1000 ms, the move lasts 2300 ms)
Landing sound: Physical (spellPush10), heard
Date: 2026-11-18 19:46
Author's note: -
```

```
Sound test ROJ.fire_rain: Rojo: fire rain
Scene: Boss: attack: rojo / fire_rain (wizard tier 0)
Verdict: APPROVED
Sound: dragon-studio-fire-spell-impact-393921.mp3 (from the picked folder)
Cut: 0.000 s to 2.400 s (file 2.900 s)
Speed: 1x | Extend: 1x | Plays for 2.40 s
Fade in 0 ms, fade out 30 ms | Volume 0.3
Starts at 0 ms (blow lands at 1000 ms, the move lasts 2400 ms)
Landing sound: Physical (spellPush6), heard
Date: 2026-11-18 19:46
Author's note: -
```
```
Date: 2026-11-18
Author's note: Faith scroll: improve its graphic design, it needs to look more divine; the belief meter needs to be more artistic (art from the artist may help).
```


- Ribbon bookmarks (author chose look A, 2026-11-18): replace the scroll strips (src/ui/scrolls.js stripAt/placeScrollTabs, TAB_SETS kill: kill/cemetery/bestiary, stats: stats/inventory) with ribbons hanging from the scroll's top edge, an icon each (no text), the open page's ribbon hangs lower and brighter. Clicking a ribbon keeps playSound("scroll") as the strips do now. Waiting on the artist's ribbon sprite (rest + selected) and per-page icons in the review drop; dev copies approved ones to img/ui/ribbon/ after the author's OK in the Art mode check. Then remove the strip code and the scrollTab CSS if unused, keep the layout offset logic only if the front scroll still needs room.
- Ribbon position: the close button may sit over the ribbons at the top right; keep the ribbons' side a single setting (RIBBON_SIDE in src/ui/scrolls.js, "right" or "left") so they can move to the top left if the close button is in the way. Check both at phone width.

- Ribbon bookmark, QUICK MOCKUP ONLY (author, 2026-11-18): before investing, make one rough mockup image (not a full sprite set) of the faith scroll with a ribbon bookmark where the page tabs would be, each ribbon showing a small ICON instead of text (the author wants icons, not words), and a second one of the kill scroll's page switch as a ribbon. One or two ribbon looks at most. Put it in the review drop for the author to judge; if liked, then draw proper options and the art dev console step. No dev wiring yet.

- Achievements in two ribbons (author, 2026-11-18): the achievements scroll gets its own ribbon set: 'this run' achievements (new, tracked per run) and 'historic' (the ones we have today, across all runs). Both stay player-centric. Needs from dev: what counts as a run and a per-run achievement store (check src/stats and the logro data first); and a TAB_SETS entry for the achievements scroll with the two ribbons. Open for the author via thinker: which achievements count per run, and are some historic-only. Icons: icon_achievements_run / icon_achievements_all from the artist.
- Achievements ribbons, answered (author, 2026-11-18; NOT STARTED, the author will say when): 'this run' = what the current wizard earned; the other scroll lists all achievements (global). With only one wizard in the list of wizards with achievements, a single scroll and NO ribbon is needed; with more (one alive plus dead ones) two scrolls with ribbons: the current wizard's, and everyone else's, whose entries carry the text 'Earned by: <wizard name>'. Dev: record which wizard earned each achievement (a field on the achievement store; check the logro handling in src/), then add a TAB_SETS entry shown only when more than one wizard has earned something.

## Achievement art notes (done 2026-11-18)

```
Date: 2026-11-18
Author's note: for @artist, achievements redesign. (1) Extract the images from C:\Users\camayal\OneDrive\Documentos\GitHub\wizardidle-old-ideas\unorganzed_sprites\Sprites\Archivements\Logros.pdn. (2) Idea: make the achievement frame one static piece and let only the inner picture vary per achievement (frame + content layers), so new achievements only need a picture. (3) New achievement icon: "Aren't you extinct?" (logro_capricorreturns), killing the "last" Capricor again with another wizard; funny, Capricor again. The game already looks for art named logro_capricorreturns.
```

```
Date: 2026-11-18
Author's note: for @artist, wax seals by rarity. The author likes frame C (with the seal) and icon B for "Aren't you extinct?". Draw the seal as its own 53x53 transparent sprite at frame C's position, one per tier, hand-drawn (no hue filter): logro_seal_common (grey), _uncommon (green), _rare (blue), _epic (purple), _legendary (orange), _mythic (red), _ancient (teal), _divine (gold; the game adds a sparkle glow in css, you may also draw sparks). Same seal shape, only colours change (a tier detail, like a ring or gem, is welcome). The icons themselves (frame + picture) must come WITHOUT the seal, and make the final logro_capricorreturns (icon B, no seal). Files go to img/ui/achievements/ through the review drop. Addition: the seals get a little more fancy as the tier goes up. Common is plain; each tier adds some detail (a ring, a rim, a gem, wings, a crown, sparks...), up to divine, the most ornate (gold, rays, sparks). Keep the same base shape so they read as a family, and keep them small and readable at 53x53.
```

```
Date: 2026-11-18
Author's note: for @artist, achievement icons become layers: ONE parchment frame (logro_frame.png, 53x53, the frame B look) + the picture alone on a transparent background (same file names as today, e.g. logro_ultimocapricor.png) + the tier seal. The game stacks them, so the pictures must NOT include the parchment or the seal. The extracted layers of Logros.pdn are already picture-only. Please produce logro_frame.png and the picture-only versions of all icons (and logro_capricorreturns picture-only); no_logro stays a full icon for now.
```

[~] (decided: two meters, faith = currency, belief = its own meter moved by moments; in docs/FAITH.md, the planner details it, then dev builds) implement the levels of believe. i think other than faith they should be included, for example a wizard where the player interact with him a lot in the best moments are better (heal in critical moments, final blow to enemies, etc), that should influence the amount of faith it gets. normal heals, normal attacks can improve the believe but in a minimum scale. obviously no revival will reduce a lot. we can think in creating to tier or faith, + number - numbers, in the story it will be modifies to some points to -inf (symbol) or we can came up with a more manable number, perhaps a different idea than a "currency" which is the current state.
- Achievements with no unlock code yet (2026-11-18): logro_libros (1000 books: counter study.found.book), logro_runas (1000 runes: study.found.rune), logro_tabernero (250 inn visits: inn.rests) and logro_tocado ("touched many times": god.touches, number to decide). Each needs a logro.set call (like botines/pots in events.js, but use stats.get, not counterText). Counter ones are already in COUNTERS in tools/odds.py; re-run a playtest and odds.py afterwards. Bots never earned logro_vistoaguilaencueva, logro_namesake or logro_capricorreturns: check their triggers work.

- Own music (author decided 2026-11-18): plain Web Audio synth, no soundfont, no library (heard tools/synth_demo.html, chose A). Next: a note-list bench in tools/ (lines like 'C4 0.0 0.5 lead', pick instrument and envelope, play), render with OfflineAudioContext to WAV into the review drop, dev copies approved files to snd/. Still open for the author: stingers only, loops, or both (musician suggests stingers first).
```
Date: 2026-11-18 (from dev, author's words)
Author's note: for @artist, the achievement seals are great, but the two tails (ribbon trails) of the seal blend into the parchment frame of the achievement icon (img/ui/achievements, logro_frame + logro_seal_<tier>). Make the tails a little more visible. Ideas welcome: a darker outline or shadow under the tails, a ribbon colour that contrasts with the frame (per tier), or letting the tails hang slightly over the frame edge.
```

## Done, docs/SCROLLS.md: scroll looks plan, whole file (pilot done 2026-11-19; the author decided heavy decoration is not spread to other scrolls)

# Scroll looks plan

Two notes from the author (2026-11-18):

- *"Would it be a nice idea to make each scroll a little more thematic instead of the same parchment? The cemetery with a grass background; the inventory with a wooden texture and crates; the stats and the bestiary kept as parchment, or each with its own look."*
- *"Faith scroll: improve its graphic design, it needs to look more divine; the belief meter needs to be more artistic (art from the artist may help)."*

The second is one case of the first, so they share this plan.

A third note (2026-11-18), on the faith scroll: *stats like "Your touches" (heals, revivals, punishments), prayers, offerings and shrines will keep growing as the plan grows, so plain text lines won't scale.* Section 6 answers it, for faith first and for any scroll whose stats grow. Dev and the artist wait for the author's OK before building or drawing.

## Decisions (by the author)

| Date | Question | Answer |
|---|---|---|
| 2026-11-18 | Themed scrolls | **A: themed trim on the shared parchment.** Faith and the cemetery deserve it most; stats, achievements and help stay plain |
| 2026-11-18 | The faith scroll's look | **A: illuminated manuscript** (4.1) |
| 2026-11-18 | The belief meter | **The stained-glass arc plus the candle** (the author's mix of A and B): the arc shows how close he is to the next level, the candle gives the level at a glance, cold wax when *Lost*. How they fit: 4.2 |
| 2026-11-18 | Order of work | **A: the faith scroll is the pilot.** The artist draws options, the author picks in the art dev console, then the cemetery and the inventory, the rest later if worth it |
| 2026-11-18 | Growing stats on a scroll | **A: a short front page and a Ledger page behind it** (6.2) |
| 2026-11-18 | How the Ledger opens | **B: a ribbon bookmark drawn by the artist**, as a trial on faith. If the author likes it, the ribbon may replace the tabs on the other scrolls (a possible follow-up) |
| 2026-11-18 | What the faith front shows | **A: one headline number per group with its icon** (Touches, Prayers, Offerings, Shrines), besides the meter and faith |
| 2026-11-18 | Which scrolls | **A: faith as the pilot**, then other scrolls as their stats grow |

## 1. Themed scrolls: pros and cons

Today one parchment style serves every scroll: stats (with the inventory tab), achievements, help, kill (bestiary, cemetery), map, faith, and the chapter scrolls.

**Pros of themed scrolls**

- Each scroll is known at a glance: you can tell where you are before reading a word.
- Flavour: the cemetery feels like a graveyard, the inventory like a storeroom, the faith scroll like something holy.
- The faith redesign stops being a lone exception and becomes the first of a family.
- The artist gets small, self-contained pieces to draw (a good fit for "options first").

**Cons of themed scrolls**

- **The parchment is part of the story.** The scroll is how the wizard's world reaches you, the god ([STORY.md](STORY.md)). If the inventory becomes a wooden crate, the idea of "pages you read" weakens.
- **Readability.** Text and small icons on grass or wood grain are harder to read than on plain parchment, mostly on phones.
- **Tabs that change look.** The kill scroll holds the bestiary and the cemetery; the stats scroll holds the inventory. A full theme per tab means the scroll changes its whole look when you switch tabs, which can feel like opening another window.
- **Upkeep.** Every new widget (button, tab, list, popup note) must be checked on every theme. With the landscape and watch layouts planned (thinker notes, 2026-11-15), each theme must also stretch to more sizes.
- **Art cost** grows with every full texture (see 3).

## 2. Options

**A. Themed trim on the shared parchment (recommended).** Every scroll keeps the same parchment page, frame shape, tabs and text area, so text always sits on plain parchment. Each scroll gets its own **border, corner ornaments and a header piece**, and themed **content pieces** where they fit:

| Scroll | Trim | Content pieces |
|---|---|---|
| Faith | Gold-leaf illuminated border, rays from the header, a lighter vellum tint | The belief meter (see 4) |
| Kill: cemetery | Moss and grass creeping up the bottom edge, a wrought-iron header | The tombs already drawn |
| Stats: inventory | A wooden frame | Inventory slots drawn as small crates or shelves |
| Kill: bestiary | Claw marks or a hunter's leather corner | none |
| Map | A compass rose corner | none |
| Stats, achievements, help | Plain parchment (the default) | none |

Like an illuminated manuscript: one book, each chapter with its own illumination. Switching tabs only changes the trim, so it never feels like another window.

**B. Full themed backgrounds.** Grass behind the cemetery, wood behind the inventory, and so on. The strongest flavour, with all the costs in 1.

**C. One parchment for all; only the faith scroll changes.** Cheapest, and it keeps today's unity, but the faith scroll then stands alone.

## 3. What it costs the artist

- **A:** per themed scroll, one border set that stretches to any size (four corners plus edge pieces that repeat) and one header ornament. Content pieces (crate slots, the belief meter) are separate sprites. Corners and edges fit every layout without being redrawn.
- **B:** per scroll, a full texture that repeats without visible seams at every size, plus text, button and tab colours checked on each texture. Several times the work of A, and readability needs testing on a phone.
- **C:** only the faith set from A.

Under any option the artist draws options first on one scroll (faith), the author picks in the art dev console, then the rest follows in the same style.

## 4. The faith scroll

### 4.1 Look

- **Illuminated manuscript (recommended):** gold-leaf border with vines, soft rays fanning down from a header ornament (a halo or a small sun), a lighter, warmer vellum than the other scrolls, and a few slow motes of light drifting over the page.
- **Temple tablet:** pale stone with gold inlay, as if carved at a shrine. Holy, but heavy, and stone reads less like a scroll.
- **Night sky:** deep blue vellum with stars and gold letters. Striking, but light text on dark breaks with every other scroll and is harder to read.

### 4.2 The belief meter

Belief runs from −100 to +100 across four levels (Devout, Believer, Doubter, Atheist), and at chapter X it becomes *Lost*, shown as a symbol ([FAITH.md](FAITH.md) 3.1). The god decides whether to touch based on how close the wizard is to the next line, so the meter should show **the level and roughly where in it** he stands.

- **Stained-glass arc (recommended):** a half-circle window of four panes, one per level, from dark (Atheist) to radiant (Devout). Light fills the arc up to his belief, and a small marker shows the exact point. When belief rises, the pane flares; when it falls, it dims. *Lost:* the glass goes dark and cracks, and the lost symbol sits in the middle.
- **Candle:** a tall flame with a halo for Devout, a steady flame for Believer, a guttering one for Doubter, a smoking wick for Atheist, and cold wax for *Lost*. Very readable at icon size and tied to the shrines, but it shows only the level, not how close he is to the next line.
- **Sun and eclipse:** a full sun for Devout, slowly eclipsed down to a black sun for Atheist; *Lost* is a sun that's fully gone. Shows the value, but the middle steps look alike.
- **Scales:** light against dark. Shows the value, but reads like justice more than faith.

**Decided: the arc and the candle together.** How they fit:

- **On the scroll:** the candle stands at the foot of the arc, in the middle of the half-circle, like a candle lit before a church window. The arc gives the exact value; the candle gives the level at a glance. Its glow lights the panes from below, so the two read as one picture.
- **The candle's four states** follow the level: a tall flame with a halo (Devout), a steady flame (Believer), a guttering flame (Doubter), a smoking wick (Atheist). It flickers gently while lit.
- **When belief moves:** a gain makes the pane flare and the flame jump; a loss dims the pane and makes the flame shrink and gutter. When the level changes, the candle shifts to its new state.
- ***Lost:*** the glass goes dark and cracks, the candle is cold wax, and the lost symbol sits in the arc above it.
- **In the heading** (next to faith): the candle alone, small. It reads at icon size where the arc would not, and it's the same object the god sees on the scroll.

The artist draws options for the arc and the candle together, as one piece.

Faith, the currency, stays a number with its own icon on the same page.

### 4.3 Question for dev (to paste)

> Thinker here, for the faith scroll redesign (docs/SCROLLS.md). What does the faith scroll show today, from top to bottom (faith number, belief bar, level name, shrines, offerings, anything else)? Is the belief bar drawn by code or a sprite, and does the heading have a belief icon yet? Can one scroll page have its own border without changing the others, and can a small sprite animate on a scroll (a candle flicker)?

## 5. Order (decided)

1. The faith scroll as the pilot: the artist draws options for its border and the belief meter, the author picks.
2. If the pilot reads well, the cemetery and the inventory follow in the same style.
3. The rest only if they're worth it.

## 6. Growing stats on a scroll

### 6.1 The problem

The faith scroll lists its stats as plain lines: your touches (heals, revivals, punishments), prayers, offerings, shrines. [FAITH.md](FAITH.md) already plans more (faith gained and spent by source, highest and lowest faith, times and time at each belief level, touches refused, revives by the god vs by himself), and every stat exists per wizard and per world ([STATS.md](STATS.md)). The page grows a line with every new stat, and it fights the illuminated look decided in 4.1: an illuminated page with thirty lines of numbers is a spreadsheet with a gold border.

The same will happen on the stats scroll (Stats and Records), in the bestiary (per creature) and in the cemetery (per wizard).

Whatever the look, one rule helps every option: **each stat is written down once with its group, its name and (if it has one) its icon**, and the scroll draws its lines from that list. A new stat then lands in the right group by itself, instead of someone fitting a new line into a page by hand. Whether this exists today is question 6.4.

### 6.2 Options

**A. A short front page and a ledger behind it (recommended).** The front of the faith scroll keeps only what the god needs at a glance: the belief meter, faith, and **one headline number per group** (Touches 42 · Prayers 130 · Offerings 18 · Shrines 9), each with its group icon. Every number lives on a second page, the **Ledger** (for faith, *the book of deeds*), opened by a tab like Stats/Records: the groups as sections, each with its icon in the heading and its lines below, this wizard's numbers with a switch to all wizards. A new stat adds one line in its group on the ledger; the front only changes when a whole new group appears. If one group grows long later, its section can fold (C) inside the ledger.
- *Why first:* the illuminated front stays clean, the pattern already exists (Stats/Records are two tabs of one scroll), and it fits the story: the god keeps a ledger of what he did for the wizard.
- *Artist:* one small icon per group (4 to 6 for faith), drawn once; the ledger page reuses the faith trim. Optional: a ribbon bookmark instead of a plain tab. Small.
- *Dev:* a second page on the faith scroll, one grouped-list piece reused by every scroll, the wizard/world switch. Small to medium, mostly once.

**B. Grouped sections with icon chips, all on one page.** Each group gets a small heading and a row of chips (icon + number) that wraps onto more rows as stats are added; tap or hover a chip for its name.
- Everything visible without turning a page, and denser than text.
- But every stat needs its own icon, forever; icons without words need a tap to read; and the front of the faith scroll still fills up.
- *Artist:* one icon per stat, ongoing with every new stat. Medium, and it never ends.
- *Dev:* a chip piece with a tap or hover name, wrapping rows. Small to medium.

**C. Collapsible groups.** One line per group with its total (Touches 42 ▸); tap to open its lines. The scroll remembers which groups are open.
- The cheapest, no art, and short when closed.
- But it is still text on the illuminated page, opening and closing is fiddly on a phone, and an idle player rarely opens anything.
- *Artist:* nothing (maybe a small arrow in the trim's style). Very small.
- *Dev:* a fold piece and remembered open groups. Small.

**D. A small icon grid.** Every stat as a tile (icon + number) in one grid, no groups; tap a tile for its name.
- The most compact, looks like a game.
- The hardest to read: a grid of twenty icons tells a new player nothing until he taps them all, and the groups (touches vs offerings) disappear.
- *Artist:* one icon per stat, ongoing, plus a tile frame. Large.
- *Dev:* the grid at every screen size (phone, landscape, watch), tap names. Medium.

**E. Add an option or talk it through first.**

### 6.3 Other scrolls

The ledger in A is the same idea as the stats scroll's Stats/Records tabs, so it carries over: a short front plus a ledger page for any scroll whose stats grow (records, the bestiary's per-creature numbers, a wizard's page in the cemetery). Faith goes first as the pilot, like the look (5).

### 6.4 Question for dev (to paste)

> Thinker here, for growing stats on scrolls (docs/SCROLLS.md 6). Does the stats module know each stat's name and group, or does each scroll pick and word its own lines by hand? Do the faith and stats scrolls show this wizard's numbers, all wizards', or both? How much work is a new tab on the faith scroll, given that Stats/Records already share a scroll?

## 7. Open questions

None left; all answered (see Decisions). The question in 6.4 still waits for the author's OK before it goes to dev. Possible follow-up: if the ribbon bookmark reads well on faith, try it in place of the tabs on the other scrolls. Waiting on dev's answers to 4.3 and 6.4 before the artist starts.

## Done, from docs/STATS.md: 1. Stats today (cleaned 2026-11-19)

## 1. Stats today

- **`count(name, amount = 1)`** (`src/state.js`) adds to `state.counters[name]`. That's the only kind of stat: **55 distinct counters**, several split by a key (`zone_*`, `enemy_*`, `typeBoss_*`, `school_*`, `altar_zone_*`, `BotinGot_*`, `Polymorph_*`, `study_*`, `taberna_zone_*`…). Some are really totals (`GoldFromEnemies`, `FeByPray`, `GoldOffered` add amounts).
- **`meta.playTimeMs`** is play time.
- **The world save** (`wizardidle2:world`) keeps the cemetery and the device id, and **no stats across wizards**.
- **Missing:** records (highest / lowest), firsts (when something first happened), per-level history, anything across wizards, and the **dice game tracks nothing**.
- The stats scroll (`updateStats()`, `src/ui/scrolls.js`) shows a hand-picked set, built section by section.
- Saves since 2.0.0 hold these counters. *Decided:* they don't need to keep working; the counters are renamed without a migration.

## Done, from docs/STATS.md: 3. Playtest tools and 4. Build order (cleaned 2026-11-19)

## 3. Playtest tools

### What they do

Run the real game **much faster than real time**, with a **fixed random seed** and a **god bot**, from level 1 to a target level, and write a report. Different settings (e.g. `offeringMode: "cap"` vs `"share"`) run on the same seeds, so the comparison is fair.

### How

| Piece | What | Where |
|---|---|---|
| **Fast-forward loop** | `src/loop.js` gets a simulation mode: instead of waiting, it jumps straight to the next clock that is due. A virtual clock (`loop.now()`) replaces `performance.now()` for play time | `src/loop.js` |
| **The last stray timer** | The self-revive `setTimeout` (`src/combat.js`) becomes a loop clock, so it runs on the virtual clock too | `src/combat.js` |
| **Fixed seed** | In simulation mode `Math.random` (13 calls) is replaced by a seeded generator, so a seed always plays the same run | the simulation entry point |
| **No sound, light drawing** | Audio is muted and animations are skipped in simulation mode | `src/audio.js`, `src/spells.js` |
| **God bots** | *Idle*: never touches. *Active*: heals below 30% HP, revives at once, tithes at every shrine, tries to win back an atheist, uses the professions touches. *Custom*: rules from the URL | `src/dev/bots.js`, loaded only in simulation mode |
| **Settings from the URL** | `index.html?sim=1&seed=7&god=active&until=100&set=offeringMode:cap` overrides `config` values for the run | the simulation entry point |
| **Report** | At the end, the per-level history, the stats and the settings, written as JSON into the page | the simulation entry point |
| **Runner** | A Python script (standard library only; Edge and Python are already on the machine, Node isn't) serves the game locally, runs headless Edge for each setting × seed, collects the reports, and writes a summary table (and a chart) | `tools/playtest.py` |
| **Results** | One folder per question: `docs/playtests/2026-11-xx-offerings/` with the summary and the settings, so each decision is written down with its numbers | `docs/playtests/` |

The simulation mode only switches on with `?sim=1`. Normal play is unaffected.

### First questions to answer with it

From FAITH.md: offerings (share / cap / sqrt / level), the revive boost and faith farming, the belief thresholds, the shrine chance, and the professions touch prices. Plus a standing check after every change: **the pace still matches** (levels per hour and kills per level against the previous version, as in every phase so far).

## 4. Build order

1. `src/stats.js` with the four kinds, every `count()` call renamed, `state.stats` / `world.stats`, per-level history, the curated stats scroll and the records page. No gameplay change.
2. Fast-forward loop, the self-revive clock, seed, mute: simulation mode. Check a seeded run plays the same twice.
3. God bots and the URL settings; the report.
4. `tools/playtest.py` and the first summary: today's game with the idle and active god, 10 seeds to level 200 (the baseline every later change is compared with).
5. `faithChange()` and the faith stats, then the faith playtests (FAITH.md, step 1 onwards).
6. Professions and dice stats with their features; data-driven achievements.

## Done, from docs/AWAY.md: Hidden page in slow motion (decided against) (cleaned 2026-11-19)

### Hidden page in slow motion: the idea weighed

The idea: while the page is hidden (not closed), the game keeps running at 1/108 speed with the sound low and slowed, so the player can feel time passing for the wizard; a closed app is settled by calculation on return.

**Pros**
- Poetic: the god's eye drifts away and the world goes on, far and slow. Fits "the god cannot see the world".
- An audible hint at the slow clock, for players who like to guess the factor.

**Cons**
- **It is a simulation**, against the "no simulation" wish, and a second path for the same thing: the live slow game and the return calculation could disagree (a fight half-played when the page shows again, two rules for dying while away).
- **Nothing visible happens.** A hidden page cannot be seen, and at 1/108 a short fight lasts most of an hour; only the sound would ever reach the player.
- Sound from a hidden page annoys (another tab, a phone in a pocket) and costs battery on phones. Browsers also slow hidden pages down on their own, so a live run would be unreliable anyway.

**Recommendation: no slow-motion game.** Keep the decided rule (hidden = closed, settled by the 108 calculation). Keep the one good part, the feeling, as a **sound cue only**: when the page hides, the music slows and fades to silence over a few seconds; when it shows, the music comes back. One cue, no simulation, the same story ("you looked away").

## Done, from docs/ROADMAP.md: stages 1 and 2 (the only open item moved below) (cleaned 2026-11-19)

## 1. Clean up the code (done 2026-11-11)

- [x] Update the code to modern JavaScript (`let`/`const`, template strings, arrow functions where they help).
- [x] Remove redundancy: repeated blocks (e.g. the same "end of event, back to the event picker" code in many places), copy-pasted texts, duplicated constants.
- [x] Make it more manageable: smaller functions with clear names, related code together.
- [x] Annotate each part of the code: a short comment per module and per function saying what it does. No excessive comments.
- [x] Keep gameplay identical, checked with the same tests as the v2 rebuild.

## 2. Modern, faster, less redundant (done 2026-11-12, released as 2.1.0)

Gate before moving on: the whole code base is modern, measurably faster where it matters (game loop, drawing, console output), and free of the redundancy found in stage 1.

*Result:* measured over 10- and 30-minute games (animation frames, images, sounds, console writes). Drawing was the only real cost and was fixed. The console was measured as cheap (30–60 writes a minute) and left as it is; a lighter `print()` (one element per line instead of rewriting the whole console) can come later if needed.

- [x] Spell animations never stop (a v1 bug, found in stage 1): when the last frame is drawn, `spell()` cancels the frame request but then requests another one, so every spell ever cast keeps redrawing about 60 times per second, each loop clearing the shared spell canvas. Fix first: it costs CPU and can make spells flicker. *Fixed 2026-11-12: over a 30-minute game, 72,329 animation callbacks (peak 646/s) became 3,730 (peak 50/s).*
- [x] Images loaded once and reused (v1 created a new image on every redraw), with stale late loads ignored.
- [x] Dead speed-debug branches (`masterTime < 500`) removed; enemy flags are real booleans; the medium-length event functions split into named steps.
- [x] Offline file list and cache version generated at deploy (`.github/scripts/precache.py`); `service-worker.js` went from 22 KB to 3 KB.
- [ ] Later: the cache version is the commit, so every deploy (even docs-only) makes installed players re-download all ~6 MB. Derive it from a hash of the cached files, or keep art and sound in a long-lived cache of their own.
- [x] Chapter race fixed: when the scroll had to close first, the chapter text was read for the level reached by then (two levels at once could crash).

## Done, from docs/ROADMAP.md: the v2 rebuild (cleaned 2026-11-19)

## Done: the v2 rebuild (2.0.0, live since 2026-11-11)

- [x] **Structure.** ES modules under `src/`, game data in `src/data/`, no build step.
- [x] **State.** One plain-JSON save (`src/state.js`), balance in `src/config.js`, kill no longer wipes other site data.
- [x] **Systems.** 15 modules, shared runtime objects (`src/runtime.js`), one game loop (`src/loop.js`).
- [x] **Polish and release.** v1 bugs fixed (below), offline mode, fixed manifest, version 2.0.0.

## Done, from docs/ROADMAP.md: v1 bugs fixed (cleaned 2026-11-19)

- ~~**Level 210+ crashes every attack.**~~ Fixed: past level 200 the wizard keeps using the 21 existing spell tiers instead of asking for a 22nd (`knownTier()` in `spells.js`). Verified by stress runs from level 205 up to 270.
- ~~**"acá hay un BUG" (v1 author's own note).**~~ Root cause found: the wizard and the enemy can fall in the same round. The enemy's death cleared `fight.enemy` and restarted the event picker; the wizard's death then read `enemyTypes[""]` and crashed, and events would keep running while he lay dead. Fixed: a fallen enemy takes no gold, and the event picker stops until the wizard revives.
- ~~**"another Boss" never shows.**~~ Fixed: the text is chosen before `previousEvent` is overwritten.
- ~~**Easter egg check uses an unset variable.**~~ Fixed: the "HEY GUY LOOK AT ME!" check only runs for normal enemies.
- ~~**`stats.random()` assumes two methods.**~~ Fixed: picks from the skills explicitly.
- ~~**Boss fights read the previous enemy.**~~ On closer reading this was not a real bug: gold and XP already branch on boss / hydra / normal enemy. The one weak spot, a hydra without gold reading the last normal enemy, can't happen today (every hydra drops gold) and was hardened anyway.
- ~~**Placeholder achievements.**~~ The 13 unfinished ones are marked `planned:true`, stay hidden and no longer count towards completion (which made 100% impossible). Designing them is in the ideas backlog.
- ~~**Typos in player-facing text.**~~ Fixed: explosion, tries, Cemetery, Grotto, increased studying, restoration, intellect, Completion, defeated, loses, eradication, environment, BEGINNING, shrine (was "shire").
- ~~**Forest's Capricor is decided at load.**~~ Fixed in phase 2: the check moved into game start.
- ~~**Clocks may survive a wizard's death.**~~ Fixed in phase 3: the game loop allows each named clock only once, and kill stops them all.
- **Volcano boss crash** (found 2026-11-12, fixed): the Volcano's boss `fenix` had no entry in the enemy families (v1 too), so every boss fight there threw an error and the game stopped until a reload.
- **The game freezes above level 190** (found 2026-11-12, **fixed 2026-11-13**: until guardians exist, that chance starts a normal fight): in `enemyEV()` the guardian branch (`pGetGuardian`, 10%, level 191+) is empty, a megaboss v1 never wrote. Nothing starts the next event, so about 2% of events stop the game until the page is reloaded. To fix with the story (the guardians, or skip the branch).
- **Manifest paths** (found in phase 4): `manifest.json` pointed at `wizardidle/index.html`, which resolves to `/wizardidle/wizardidle/index.html`, so installing the app opened a broken page. Fixed with relative paths and 192/512 px icons.

## Done, from docs/SCENE_SPELLS.md: boss effects (built in src/bossEffects.js, cleaned 2026-11-19)

## Boss effects (decided 2026-11-13)

Most boss scene spells stay **looks only** (the damage is the boss's normal hit). A few get one simple effect:

| Boss attack | Effect (starting values, to playtest) |
|---|---|
| **Medusa's petrifying gaze** | **Rare:** about 1 in 4 of her gazes turns him to stone for **2 turns** (Medusa hits freely; the stone can't cast, walk or pray; a fall ends it). After his **first petrification** he can **find a rare artefact that makes him immune for good** (rare: the author, 2026-11-13) (a mirror shield or a gorgon's-eye amulet, found like a rune or book; art to draw). Replaces today's 2.5 s placeholder |
| **King Midas's golden rays** | **Heal Midas** about **15% of his max HP, at most twice per fight**. The god's touch on Midas while the rays spin **interrupts the heal** |
| **Blizzard** (rainbow) | On a roll, he **skips his next attack** (slowed by the cold) |
| **Poison cloud** (kkck) | A little **damage over 2 turns** |
| **Earthquake** (protromus) | On a roll, he **misses his next spell** (and the scene shakes, as built) |

Stats: `boss.petrified`, `boss.petrifyImmune` (a first), `boss.midasHeal`, `boss.midasHealInterrupted`, `boss.effect.<name>`.

## Done, from docs/FAITH.md: 1. How faith worked before the belief meter, and 2. What was off (cleaned 2026-11-19)

## 1. How faith works today

### One unit for everything: *g*

Almost every faith amount comes from the wizard's max HP (`hpBase`). To compare them, this plan uses **g = the gold of an average kill's lower bound = `hpBase × rGold`** (`rGold` 0.15). A normal kill gives 1–2 g of gold. `calculateFe()` (`src/wizard.js`) returns **1–5 g** (average 3 g), and most faith events use it.

### Gains

| Source | Where | Amount | Notes |
|---|---|---|---|
| Praying at a shrine | `doOffering()`, `src/events.js` | 3 × `calculateFe()` ≈ **9 g** | When he enters and doesn't offer gold |
| Offering at a shrine | `doOffering()` | 10–50% of **the gold he holds** × `fOfrenda` (0.57) | 25% of shrine visits (`pOfrenda`) |
| God's tithe (touch the shrine) | `centerBtn()`, `src/divine.js` | 25–75% of the gold he holds × `fOfrenda` | The god's only way to *gain* faith |
| Cleansing a corrupted enemy | `battle()`, `src/combat.js` | 5 × `calculateFe()` ≈ **15 g** | Not while in sin |
| Perfect sphere statue (Dunes) | `statueObj`, `src/events.js` | ≈ **11 g** | Rare |
| Chapter II (lvl 30) | `src/story.js` | **all gains ×2** from then on (`faithMultiplier`) | |

### Losses

| Source | Where | Amount | Notes |
|---|---|---|---|
| Skipping a shrine | `prayEV()` | `calculateFe()` ≈ **3 g** | He enters only 35% of the time (`pFindCapel`), so **65% of shrine events are skips** |
| God heals him | `pjBtn()` | HP healed × 1–3 ≈ **1–2 g** per small heal, ~13 g for a full heal | Blocked at faith ≤ 0 |
| God hits the enemy | `npcBtn()` | damage × 1–3 | Blocked at faith ≤ 0 |
| **God revives him** | `pjBtn()` (dead) | **free** | **Works at any faith**, even below 0 |
| He revives himself | `scheduleSelfRevive()`, `src/combat.js` | 1.25 × `hpBase` ≈ **8 g** | After 2 minutes dead |
| Reloaded while dead | `src/game.js` | 0.25 × `hpBase` ≈ 1.7 g | |
| Kill while in sin | `battle()` | ≈ 3 g | Coded but never switched on (`state.player.inSin`) |

### Belief and atheism today

- Faith is **just a number**. Below 0 the god's heal and hit touches stop working, and nothing else changes: he still prays, offers and skips shrines at the same rates.
- The **"Atheist!"** achievement fires at **−10,000 faith** (`src/ui/render.js`), a fixed amount whatever his level.
- The story plans much more (`src/story.js`, `ideas.md`): chapter III halves the multiplier, chapters IV–VI put him in sin, VIII/IX make altars give nothing while faith is above 0, X refuses all help, XI removes the faith icon. None of it is built.

---

## 2. What's off

1. **Revival is free.** The best divine touch costs nothing and works for an atheist. Death never costs the god anything, and the old help ("the healer charges his service in faith") says otherwise.
2. **Faith grows with hoarded gold.** Offerings and the tithe take a share of the gold he holds, and gold has few uses (the inn, dice). By mid-game one tithe can give hundreds of g, and the god can heal at will. Professions will add gold sinks, which helps, but the share-of-gold rule stays a snowball.
3. **Atheism isn't a state.** Negative faith only blocks two touches. The wizard behaves exactly the same, so there's no "road" to atheism to watch, just a number going down.
4. **Fixed thresholds don't scale.** −10,000 is out of reach at level 5 and a few self-revives at level 100.
5. **Skipping shrines is the main drain** (65% of shrine events), and it's pure chance: the god can't do anything about it.

---

## Dev notes moved into docs/MAPS.md (2026-11-19)

```
Date: 2026-11-15 11:38
Author's note: I would like to have one creek in the praire, and keep the one in the swam, but we need to modify the maps to include them, and additionally cbe sure to create scenes of bridges one for each region
```

- Map layers (author, 2026-11-18): ribbons on the map scroll to view underground, ground and aboveground. Today localizarBocadillo (src/ui/scrolls.js) picks mapaunderground for la_Mina, la_Cueva and el_Volcan and mapa for the rest, automatically; no aboveground map or zones exist. Dev: make the ribbons switch the shown map by hand (default: the layer of the current zone) once the art is approved. Open for thinker and the author: which zones are aboveground, and the aboveground map art. Icons: icon_map_underground / icon_map_ground / icon_map_above from the artist.
- Map layers, answered (author, 2026-11-18): el_Heidan is the only aboveground zone. Underground stays la_Mina, la_Cueva, el_Volcan; everything else is ground. The aboveground map is for later, a big step: some maps will be revamped first. Do not build the map ribbons yet (their icons stay in img/ui/ribbon/, ready).

[] in desert wizard walks from left. some of those scenes have ocean on the left of the screen, we need to modify them to make a beach (walkable) or other solution. (planned: docs/MAPS.md, step 1; dev question A there)
(done 2026-11-19: sea painted out of las_dunas1..5; the walkable shore is later art, docs/MAPS.md)

- Bug (author, 2026-11-19): after inactivity in the tab the game never restarts: it just sits there with an empty console. Dev's first read: either the page reloaded (src/away.js watchHidden, minSeconds 300) and the new load never fires its first event, or a freeze from loop.freezeGame (hide, or a transition's animation stalled while hidden) was never thawed, so the master clock stays stopped. Needs a repro: how long hidden, reload or not, errors in the browser console, whether the dev panel was open.



## Author review 2026-11-20 (scene_future / scene_connectors)
Approved: el_Duenon7, el_Pantano_fishing, el_Pantano9_fueracastle, la_Pradera_fueraCity, future_cave_NW, pradera_pantano_w, la_Pradera6, la_pradera_n_dunasS, la_Pradera_n_dunasN, intersection_city_tower, la_playa1/2/3/4/6, el_heidan6/7/8.
Changes:
- la_Pradera_northTown: town more populated, like the town scenes; the prairie scene with the same "town" prop gets the same change.
- pradera_pantano_E: the globs on the pasture are dull; add vegetation on top, left of the pond.
- mina_cueva1: the map shows a wooden structure connecting both areas.
- mina_cueva_2: the map shows a wooden structure holding the tunnel.
- el_heidan9: the black structure has gold at its base on the map; add a gold base.
- el_heidan10: missing blue elements (blue gems).
- el_heidan11: the map has no black structure; remove it.
- bridge_spring: add the road ending at the bridge into the prairie; make the bridge narrower so the river shows at the bottom.
- bridge_south: same (narrower, road important); east side: the town visible far away, matching the new far-town used in other scenes.
- bridge_swamp: narrower so the creek shows at the bottom.
- mouths 147_31, 27_114 (outside and under): not liked. Outside: more interesting boulder or piled big rocks; mine = wood-reinforced gate; cave = natural opening. Under for natural caves: natural opening, not a built structure. Apply to all other mouths too.
- Pending author review: contact sheet wizardidle-review/connectors_sheet.png (remaining mouths, enter_mine_S, ladder, pier, stairs).
All items above done 2026-11-20 (artist, reviewed one by one with the author).

## Front overlays for scenes (from artist, 2026-11-20)
The author wants a front layer so the wizard walks "through" structures. First two files, approved for now, in the review drop:
- `scene_future/overlay_mina_cueva1.png` over the scene `mina_cueva1` (a nearer timber portal)
- `scene_future/overlay_mina_cueva_2.png` over the scene `mina_cueva_2` (nearer tunnel timber sets)
Each is a transparent 256x64 PNG, the same size as the scene, placed at 0,0 over it. Draw it above the wizard and all sprites (top layer) and ignore clicks on it. Mock: `scene_future/overlay_mina_mock.png`. The wizard's height in the mock was a guess, so check it against his real walk line.
Done 2026-11-20 (dev): overlayCanvas over the spell canvas, src/data/overlays.js lists the scenes, art in img/places/overlays/.

Done 2026-11-20 (dev): future scenes registered as numbered stages (la_Pradera6-14, la_Mina6-7, la_Cueva6, el_Volcan6, el_Duenon6, el_Pantano6-7, el_Heidan6-11); the game travels by the author's manual links.

## Thinker notes moved to docs/LANDSCAPE.md (2026-11-20)

```
Date: 2026-11-15 12:28
Author's note: hey @thinker, I am thinking about adding a large screens interface in landscape mode (tablets and computers), perhaps adding another column where we hve the buttons then the map, then the stats,  if user clic another button, it will replace the button panel. user always can close all and the game center again, clicing one of the scrools opern the scrioll in the second column, copen another one will open in the button, kinda dinamic.
```

```
Date: 2026-11-15 12:50
Author's note: considering the layouts for other screens, we can think in one for smartwahses, maybe in the largerst part the the scene, above the lvl,  health etc. below a button that show other buttons to open the scrolls
```

- (dev-notes, 2026-11-20, done) Wiring la_playa1-6: la_playa is its own zone (nagas, two bosses: lamia and greater naga), already decided in docs/MAPS.md (table and step 5), zone data still to do. Wired 2026-11-20.
- For artist (author + dev, 2026-11-20): **compose the Water spells from the simplest sprites** of the old Gervais SysPics set (`wizardidle-old-ideas/unorganzed_sprites/Sprites/Tiles Gervais/DO SysPics/SysPics/`: SpellFXMissiles, SpellFXAnim1-5, Spells, DamageFX). Normal powers are simple: pick the plainest frames, recolour them teal with foam and droplets, and see whether they can be finished that way. Targets: `spellPushWater` (water bolt, 12 frames), `spellRingWater_8` (whirlpool, 16 frames), `fx_spark_water` (cast spark). Offer options on one spell first, as usual. Same formats as in the Water school note above.
- For artist (author + dev, 2026-11-20): **naga sharpshooter shot**: it should fly like Medusa's poison sting (`scene_poison_dart` / her poison strike), not like the elf's arrow: a small dart or spine, teal-green, 12 x 5 style strip `fx_sting` (same size as `fx_arrow`). Dev wires it once it is in the review drop.
- Delta dropped (author, 2026-11-20): `el_delta` is skipped (art was poor); the coast is the beach only. Dev: when `fx_sting` arrives, the naga sharpshooter (`la_naga6`, type range) uses it in the "shoot" move in place of `fx_arrow` (src/ui/enemyMoves.js, FX_SIZE).

## Water school (new, enemy-only for now)

- For artist (dev, 2026-11-20): a new **Water school** exists (enemy-only for now: the beach nagas and the lamia use it). Pending art, today all copies of the frost files: `spellPushWater` (12 frames, "Water bolt", same strip format as spellPush8), `spellRingWater_8` (16 frames, "Whirlpool", like spellRingBlue_8) and `fx_spark_water` (the cast spark of water casters, like fx_spark_frost). Water is its own look, not ice: teal, foam and droplets. Later: a water version of the school's other effects (scene spells like a tidal wave) once the boss attacks are chosen.

```
Date: 2026-11-22 09:41
Author's note: one of the other big sources of sounds is https://pixabay.com/users/freesound_community-46691455/ be sure we add freesound_community to our thanks
```

```
Date: 2026-11-22 09:33
Author's note: when rest in sleeping bag next scene the wizard should start in the same position he slept and walt away the scene to continue

also sleep twice in a row shoudl happen
```
(done 2026-11-24: he wakes where he slept and walks back; sleeping twice in a row was already possible)

```
Date: 2026-11-23 19:19
Author's note: [[wd we need to avoid the game bein gopen in two windoes, we can create a paradox, i open the same game in two tabls both of them run  in parallel differenlty, it can be either that or just for fun, put in the console that a new dimension has been open, and the paradox will grow with time. Explore the technical repercusions of having different opengames? which is the one saved? ae those shared data?
```
(done 2026-11-24: src/dimension.js, the author chose the read-only, collapsing second tab)

## 2026-11-22 from docs/sound-notes.md: 32 approved sound tests (cut files in wizardidle-review/sfx_2026-11-22/, recorded in SOUNDS.md)
- Doria arcane rain (boss) - boss_doria_arcane_rain.ogg
- Skeleton arcane rain (boss) - boss_skeleton_arcane_rain.ogg
- Arcangel golden storm (boss) - boss_arcangel_golden_storm.ogg
- Kkck poison cloud (boss) - boss_kkck_poison_cloud.ogg
- Lamia tidal wave (boss) - boss_lamia_tidal_wave.ogg
- Greater naga tide charge (boss) - boss_greater_naga_tide_charge.ogg
- Scene spell healing rain - scene_healing_rain.ogg
- Scene spell divine light - scene_divine_light.ogg
- Arrival (enemy arrive and leave, 12 enemies: etymos, goro, infraespectro, bicaptop, midas, herbus, cuboq, skeleton, rainbow, fenix, medusa, arcangel) - arrival_<enemy>_arrive.ogg / arrival_<enemy>_leave.ogg; bicaptop arrive keeps snd/creatures/stone_break.ogg


## Dev notes handled 2026-11-24
```
Date: 2026-11-20 23:20
Author's note: in all wizard achievements, put instead of Earned by, First earned by:
```

```
Game test
Wizard: level 17, HP 183 / 297, gold 2571, faith 2714
Zone: Beach, stage 5
On the scene: lamia (boss fight)
Speed x1
Date: 2026-11-21 11:13
Author's note: we need to wire specieal animations created for the lamia boss attacks
```

(lamia animations were already wired; achievements now say "First earned by:")

```
Date: 2026-11-20 22:48
Author's note: la_Mina2 rail road only should extend to the right of the scene a little bit, never reach the left (following the map art)
```
(sent to the artist's inbox 2026-11-24)

- stats-notes 2026-11-24: the paradox (second tab opened) is counted in the original tab: world.dimensions.opened / collapsed / firstOpened (src/dimension.js watchDimensions)

```
Date: 2026-11-20 23:19
Author's note: whe tinted glass is not easy to read, perhalps a little stick that move and inciate that it can move, replace the simple diamant for something more visible. candel stil is nice touch.
```

```
Game test
Wizard: level 13, HP 147 / 221, gold 1621, faith -862
Zone: Dunes, stage 3
On the scene: skeleton (boss fight)
Speed x1
Date: 2026-11-21 09:56
Author's note: Before some scene, this boss disappears and appears
```

(done 2026-11-24, untested in a browser: faith meter stick; boss no longer blanks before a move)

```
Date: 2026-11-20 23:32
Author's note: texts dev console is failing sais invelid or unexpected token
```
(fixed 2026-11-24: a real newline inside a string in src/dev/texts.js line 170)

```
Date: 2026-11-24 (from the author, via dev)
Belief meter marker (statsPages.js beliefMeter, img/ui/faith/faith_meter_marker.png, now 5x5 px, a simple diamond): hard to read. Draw something more visible that says it can move, e.g. a little stick or needle (about 3 x 10 px, pointing out from the candle along the ring). Dev placed a plain cream stick as a stand-in with a slide animation (.faithStick in index.html); the final art replaces it. The candle stays as it is. Drop it in the review drop.
```
(done: marker B wired)


```
Date: 2026-11-24 (from the author, via dev)
la_Mina2 (img/places/la_mina/la_mina2.png): the rail road should only extend a little to the right of the scene and never reach the left edge, following the map art. Redraw the rail in the scene and drop it in the review drop.
Artist 2026-11-24: author approved option C, review/scene_mina/la_mina2_c.png. Waiting for dev to copy it into img/; archive this note after that.
```
(done: la_mina2 option C copied in)

```
Game test
Wizard: level 25, HP 371 / 454, gold 3796, faith 5513
Zone: Duenon, stage 3
On the scene: nothing
Speed x10
Date: 2026-11-22 09:37
Author's note: regarding god touches, attacking directly bosses, also boost belief (healing in normal and rare enemies, still)
```
(travel console note, done) - move all the buttons from the left of the map to the button of the map and expand the map  and the console a little more, to try to utilize the max space of the screen, i need to see that map large
(travel console note, done) - another function called optimous path, when I select target and one and only one source, use the pathfinder algoritm to identify the path. remember this will be used in the future for the wizard to reach important destinations.
(travel console note, done) - remove note box, instead the author notes recover technical info about everythign it is in the travel dev console so I can use the normal author notes to comunicate about the map, scenes, travel, etc.
(travel console note, done) - edges should have outline, see green lines in a green praire is dificult

(travel console note, done) - be sure to have values of the lenght of the edges of the graph, we need to convert them in sort of unity, for example for xx px we need 2 or 3 dynamic scenes

```
Date: 2026-11-22 09:27
Author's note: [waits for art: el_desierto_tienda asked from the artist in docs/art-notes.md, 2026-11-24] important, in the desert make the way wizard enter to the inn is first showing the tent, now he just move from any scene in the desert to the actual inn
```

```
Date: 2026-11-24
Dev's request for @artist, from the author's 11-22 note: the desert inn is a tent (inn, tavern, gambling house). Draw a 256x64 desert scene with the tent's entrance seen from outside, el_desierto_tienda, next to the other Desierto scenes (tent door near the middle of the walk line, as la_Poblado4 has its tavern door). Dev will make the wizard walk to it and go in, instead of jumping from any desert scene into the inn.
```

```
Date: 2026-11-20 23:31
Author's note: send to [[wa in la_Pradera9 the far away tower should be in a kinda hill, same the trees on the left, so in the horizon we can do a kinda elevation and only the base of the tower is visible
```
(done: la_pradera9 option B copied in; desert inn now stops at the tent of el_desierto1)

```
Date: 2026-11-24 (from the author, via dev)
Lamia and greater naga: the colours of their spell powers (maelstrom, tidal_wave, tide_charge and the other strips and scene spells) should match the colour of the sea in the beach scenes. It is all art, no code: recolour and drop them in the review drop.
```

```
Date: 2026-11-23 18:34
Author's note: [[wa regarding the healer hood, i was never happy with the result.  you can see the following sketch: healer_hooded_better.webm please draw something likes this for reeview, when you have my approval we need to update all animimations (pass them to approval)
```

```
Date: 2026-11-21 10:07 (from the author, via dev)
Rainbow boss, art part: dark spectrum enemies (sheet wizardidle-old-ideas/unorganzed_sprites/dark-skelets.png), one per colour: red, orange, yellow, green, blue, indigo, violet. Some exist already; recolour so every colour of the Rainbow boss is represented. Light-school attacks in their colour; Tundra only. Also dye the Rainbow boss's yellow cape black to match the spectrum. Dev wires events later.
```
(done: sea colours, healer hood C, Rainbow cape C and the seven spectrum sprites copied in 2026-11-24)
```
Date: 2026-11-20 23:02
Author's note: improvements for travel dev console 
- similar to art dev console, add another scene viewer called target, source will be in the top in the actual scene view, the target scene will be display in the target.
- now conectors have actual scenes, i would like to see the scenes when the conector is selected, most conectors have 2 scenes, put them in source and target
- if the conector has more than 2 scenes, add more scener viewers
```


[~] some new enemy attacks need some sounds (the first table is wired 2026-11-18 and waits for your ears; left: the second table's boss/hydra moves, whose files are not cut yet, and the moves still to choose; docs/SOUNDS.md)
- Achievements (2026-11-18): libros, runas, tabernero, tocado and the eagle are now wired (tocado = 100 god touches in config.touchedAchievement). Still to do: re-run a playtest and tools/odds.py to confirm the tiers; capricorreturns and namesake are only rare by design.
- Travel graph, for later (author, 2026-11-19): the graph starts blank on purpose (config.travel.manualLinksOnly = 1: tools/travel_graph.py makes no links, every link is set by hand in the Travel mode; 0 brings the computed ones back; the old curated verdicts are in commit 18743d0). The game still does not use the graph (travel.js). The new underground points future_cave_NW (60,44), future_chamber (80,132) and the connector ladder_cueva4_mina2 (112,162) have no links yet and wait for the author's scenes and links. The (130,120) volcano mouth must not link to the lava chamber: the chamber is entered only through la_Mina2.

```
Date: 2026-11-20 23:04
Author's note: las_Dunas2 already have a cave entrance, we need  to decide what to do with this:
1. remove that entrance
2. make a room for example a merchants undergrown shop and inn (prefered)
- Dunas2 underground shop and inn (author approved 2026-11-24, with a soft wink to the first Zelda's cave old man): artist is drawing the room (review drop). Code is ready but OFF: config.balance.dunesInn = 0; STREET_DOORS las_dunas_taberna -> las_Dunas2 door x 243 (the stone arch), events.js searchInn counts las_Dunas when on, map pin las_Dunas_taberna. To finish: copy the approved art as img/places/las_dunas/las_dunas_taberna.png, add its inside door x to DOORS (render.js) if it has one, set dunesInn = 1, test. The shop half has no mechanism yet (vendors belong to docs/PROFESSIONS.md).
- Dunas2 inn (2026-11-24, later): the old man is an NPC, not part of the room: img/story/viejo.png (single 32x32 still, the artist redraws him close to the first Zelda's old man, red robe; waits for the author's approval), loaded by arriveToRest for las_Dunas; his idle is code (render.js startNpcIdle: breathes 3% every 0.5 s; add a name to IDLE_NPCS for any other friendly NPC). Room: las_dunas_taberna from option A2 (flames flank the NPC spot x 192, beds at the back wall). Untested in a browser.

## Archived 2026-11-24 (dev-notes: map creek done, future/connector scene questions stale)
- Map revamp, Prairie creek, bridges: planned in docs/plans/MAPS.md (map ribbons built; ground map spots still to re-check against the new art).
- Future and connector scenes, open questions (2026-11-20): the artist drew 27 future scenes (review drop `scene_future/`, one file per travel point; future_chamber, both Heidan ones, la_Pradera_lago and pantano_fueracastle approved by the author) and 31 connector scenes (`scene_connectors/`: bridge_spring/south/swamp _west/_east, pier_land/_end, stairs_s/n _base/_mid/_top, mouth_<x>_<y> and _under, enter_mine_S, ladder_cueva4_mina2 _cave/_mine). None is wired into the game (no zone/scene entry yet; index.txt lines have replaces `-`). Questions to settle with the author, one at a time:
  1. Walk line: the artist drew surfaces on rows 34-60, bottom strip from row 42 clear, without knowing the real feet row range. Dev to give the real range and the artist to adjust if scenes block it.
  2. Mouths: the artist guessed cave, mine or volcano for each from the underground map colour; check each (147_31 swamp cave, 27_114 Prairie cave, 87_224 Duenon cave, 229_64 / 33_165 / 218_182 mines, 130_120 volcano). Mine insides reuse the crystals of la_mina2; doorway light is only a small patch.
  3. Stairs are seen from above (shaded steps rising right), not in profile: accepted? Heidan8 and Heidan9 sit on the cloud's south edge, drawn without it.
  4. Border scenes are drawn one way (old zone on the left): are mirrored copies fine for walking back, or draw them?
  5. el_Pantano_fishing keeps a few low reeds: leave or remove? la_Pradera6 and la_pradera_n_dunasS also lost a stray twig (shared grass texture): keep?
  6. Duenon corruption (author): el_Duenon7 is the rancid waterfall; the author wants Duenon visibly sinking into the underworld across the whole map later (note kept in docs/art-notes.md, do not cut it). future_chamber is based on the current Volcano and may need retouching if the redrawn Volcano is approved.
  7. Wiring, still open: the connectors (bridges, mouths, stairs, ladder, pier) as scenes on a trip (ideas.md 2026-11-19). Keep the pathfinder (docs/TRAVEL.md) for the story. The future scenes are stages now (2026-11-20).

- Update to the scene questions above (2026-11-20, later): the six bridge scenes were redone as one 512px picture per bridge cut in half at the seam (`_west` + `_east` line up when shown side by side, so the game must show them as neighbours with no gap); the deck covers rows 34-60 and the river shows only behind it (rows 12-33). All ground mouths (147_31, 27_114, 87_224, 229_64, 33_165, 218_182) were redrawn bedded into their terrain, and mouth_130_120 now sits in a basalt slope at the back. Still open for the author to review in the drop (`scene_connectors/`, `scene_future/`): the redone bridges, the bedded mouths, the stairs (seen from above), the pier, the ladder scenes, el_Duenon7, el_Pantano_fishing, el_Pantano9_fueracastle, la_Pradera_northTown, la_Pradera_fueraCity, future_cave_NW, pradera_pantano_E/_w. New questions for the author: (a) the bridge halves must be shown as one place: should the game join them in one wide scene or just place them next to each other? (b) which scenes keep the shared grass texture twig removal, (c) does each connector pair need an exit marker drawn (path, gate) per SCENES.md "exits are drawn in the scene"? The author left the computer unattended on 2026-11-20; nothing is wired into the game.
- After that: la_playa zone data (docs/plans/MAPS.md step 5).


## dev-notes cleanup 2026-11-24 (done or moved to plans: sea-colour spells, submaps -> MAPS.md, Etymos -> thinker-notes, Rainbow and spectra wired, caravans -> FAITH.md, battle AI -> thinker-notes, dynamic scenes -> SCENES.md)

```
Game test
Wizard: level 50, HP 166 / 166, gold 465, faith -2104
Zone: Beach, stage 3
On the scene: lamia (boss fight)
Speed x1
Date: 2026-11-20 22:41
Author's note: spell powers of both bosses should match the color of the sea
```

```

```
Date: 2026-11-20 23:15
Author's note: Important to work in submaps, ideas:
1. locations: city, town, castle (areas in castle), perhaps tower (in this rather than places we can have floors and rooms)
2. revamp tower image in the map, not to be more exagerated but to be kinda recognizable
3. create a city map with streets, two gates, northwest and southeast, wall and and decent size. the this map should be added to the existent map, two options: 1) replace the full ground map fo rthe one in the city, more detail and nicer or 2) create a little patch of scroll, perhaps 3/4 of the normal map size and put on top of the map with a pin (kinda better).
4. Town, very similar to city, but this is not walled town, adobe houses plus some huts, etc
5. in the castle we can make two floors with different rooms, add stairs (conector similar to mouths), this would be 2 maps, one put on top of the other one a little bit not pefflyeny alingned
6. in the tower we can make 7 floors with at least two rooms in each floor plust stairs (conector). this will need 7 maps, one per room
7. not sure if 5 or 7 we can create some planes rather than "realistic map", perhaps that is the way to go

Additionnal not about map and submaps. those will be only discovered when the wizard enters to the place the first time, parts of the city map can be already discovered and some floors of the  tower (he lived in both places), but we need to introduce the fog system, that only discover when the wizard visit the region.
```

```
Date: 2026-11-20 23:21
Author's note: work on the etmos boss split
```

```
Game test
Wizard: level 13, HP 22 / 221, gold 1537, faith -862
Zone: Tundra, stage 3
On the scene: rainbow (boss fight)
Speed x1
Date: 2026-11-21 10:07
STATUS 2026-11-24: all wired (fusion B, prism B); only a browser test is left.
Author's note: for this boss, i would like to add another special events:
1. appear rare npcs in the following sheet C:\Users\camayal\OneDrive\Documentos\GitHub\wizardidle-old-ideas\unorganzed_sprites\dark-skelets.png
2. these rare enemies only apper once and they are take off of the pool of enemies. 
3. these enemies will come when enemies or bosses events are triggered
4. we can add an artefact to increase the chances of find one of those policorlor  school spectros.
5. those are secred enemies.
6. we need to be sure all colors found in the boss Rainbow are represented, so modify the sprites accordently.
7. when all of them are dead we need to change the animation of the entrance of this boss when it will appear for firs time, we make that all the specturm sprites (a little translucid) come from multiple directions to the enemy position and them a fash of all the raimbow color and then the boss Raimbow appears.
8. from this point in this region the raimbow boss is the one that will appear using the portal as it is today.

art notes: we need some spectrum created to match colors of the raimbow:
Red
Orange
Yellow
Green
Blue
Indigo
Violet

in the sprite, we have some already, their attasks weill be light school mostly with the color they represent, those are only found in Tundra region of course.

anotehr art change is the current Rainbow boss, the cape is yellow, we need to die it black to match the spectrum
```

```
Date: 2026-11-21 10:09
Author's note: Create art and events for carabans and random healer npcs, they should walk from right to left to reach the wizard sometimes, not all times the wizard fell to help the wizard. wizard continues his way, lose some money.
```

```
Date: 2026-11-21 10:25
Author's note: We need a simple AI for battle system, now is just random and the survaibalility of the wizard is very low, healing, protective spells, etc. but i dont want the wizard is fully invincible, bosses need to be almost 90% killable with god help, regular enemies 100%, rares 95, so in that way the god has a purpose
```

```
Date: 2026-11-21 10:52
Author's note: Ideas for dynamic scenes. The current model is having all dynamic, with the last change in travel system i think to much randomization will be bad, better to have some ideantity with areas that are common.

So here are the most updated ideas of dynamic scenes:
- Dynamic scenes will be build based on rules, where things can go or not  and what features should be added in relation with the map.
- Dynamic scenes (DS) will be to give the ilusion of traveling distance from one fixed scene to another. for example moving in the praire is usually pretty free and involve long distance, using the edge lenght we can calculate an estimate or intermediate dynamic scenes between two already selected fixed scenes.  for example la_Pradera1 to 6 require perhaps one intermediated DS, while go to 11 would require perhpas 3 DS
```

```
Date: 2026-11-21 11:10
Author's note: for Etymos boss idea, i will need to remove some regular enemies, now ccalled la_esencia, not all numbers are the ones we need to remove from the normal la_esencia pool, only the ones that are very symilar to the etymos

reminder, when etymos is destroyed for first time, this boss will be out of the game then it is repaced for all the other mini bosses, they are more like a Rare type of strengh rather than boss level of strengh
```

```
Date: 2026-11-22 09:44
Author's note: beach scenes are interesting but it is weird the transitions, i think we need to be sure that during our dynamic scene implementation we do sintermeditate scenes where the walk line is beach and the rest on top is ocean, then before the next scene we need to transition with another scene to a more away from the ocean scene so the following scene has a good fit with the current fixed beach scenes
```


```
Date: 2026-11-22 09:29
Author's note: i am thinking that reviving the wizard by touching him is actually penalizing him by removing him from his track (cabin will leave the wizard in many places. we need to be sure to dev soemthing that mke him to be relased close on in the region he was when hi is doing a quest
```

- ladder_cueva4_mina2 mine side: floor shaft x 101-143, y 47-62 may sit on the walk line; revisit walkable path later (artist, 2026-11-20). (done per the author 2026-11-24: both ladder sides exist)
## Healer's cabin: three new looks (author, 2026-11-24; brief by dev)

On a quest the wizard's revive puts the cabin near where he fell, so the cabin now exists in more places than the wild. Today there is one background (img/story/curanderobg.png, the magical cabin with the hooded healer). We need three more, same size and same spot for the healer and the wizard, same magic:
1. **Town:** the cabin in the Town's style (adobe, huts), for el_Poblado.
2. **City:** a cabin with the City's walls style (stone), for la_Ciudad.
3. **Cave:** a healer's cave version, for the Cave, the Mine and the Grotto.
Name the files curanderobg_town, curanderobg_city, curanderobg_cave (img/story). The wild cabin stays for every other zone. Dueñon and Heidan never have a cabin.
- BUG to reproduce (author, 2026-11-24 11:21): level 50 wizard at HP 0 in the Castle, stage 4 (boss fight, nothing on the scene), could not be resurrected; the Tower too. The code has no zone check on the god's touch (divine.js pjBtn needs fight.pjDead true, and run.disablePjBtn false); nothing found by reading. Check in a browser: is fight.pjDead true, is run.disablePjBtn stuck true, any console error. The Castle and the Tower are now also cabin-free zones for quests (src/cabin.js).
- Remove pier battles (author's request): make sure no fight can happen on the pier walk. Today fights come only from travel.js planFight on zone-changing crossings (the pier visit does not use it), so first find out where the author saw a battle on the pier, then cut it.

- Swamp bridge direction (author unsure): `bridgeLeftZone` in src/data/connectors.js says bridge_swamp has la_Pradera on its left (map has the Prairie east of the Swamp, art reads Prairie left). Check the dev panel's bridge_swamp walks; if wrong, change or remove the line. Other bridges may have the same art-versus-map mismatch: ask which.
- Clerk prompt not done: rename scenes that are really borders to border_<from>_<to> in notes and lists (mouths are already renamed).

```
Date: 2026-11-21 19:42
Author's note: dice house should be a specific location so we need to screate scene in the city and in the town for them. we can also play dice in the desert inside the tent (tent is inn, tavern, gambling house)

one intersting thing we can do is red dice are for the city, wooden dice are for the town, and some make of bone (white yellowish) for the desert.  

perhaps we could create another game, such as shut the box,  sevens,
```

```
Date: 2026-11-21 19:44
Author's note: regarding the dice house. the current version shows the dice as decoration, perhaps put a table next to the npc player, then the wizard approach and tiny dice are trwow there, i think this wil e a little more fit in the actual game play
## Thinker notes: faith rework (cut 2026-11-24, now in plans/FAITH.md 2b)

- Idea (author, 2026-11-19): nudging from the god. Clicking a door, gate, cave entrance and the like raises the chance that the wizard takes that path next. The wizard can reject the suggestion and carry on his own way, and then the faith spent is wasted. Design questions for thinker first: faith cost, how much the odds rise, how often he refuses (belief level?), and what the player sees (console line, door glow).
```
Date: 2026-11-20 23:18
Author's note: faith is being a problem with inactive games, the faith falls quick and it is almost not oportunity in getting more. sent [[wt how to improve the believer and faith system
```

```
Date: 2026-11-22 09:30
Author's note: idea for [[wt healing him will cost less than attacking enemis
```

```
Date: 2026-11-23 14:30
Author's note: add some detailss for [[wt about faith. we need to include whispers when the character is atheist. also think about ways that both types of games enjoiable (believer vs atheist). regarding action, the player power should be linked directly with the belief level, faith should be less punitive, perhas change the scale from 0 to xxx rather than go negative. we need to think about it
```

```
Date: 2026-11-23 19:07
Author's note: for [[wt some ideas for faith think:

Design Spec: 4-Tier Belief & Silent Guardian Mechanics1. Core Premise & EconomyNarrative Framing: The player is a solitary deity worshipped by a single subject (the wizard). Even when the wizard stops believing, the player continues trying to protect and win back their only subject.Faith (0 → +Max): Strictly positive spendable resource (divine mana). Never goes negative to prevent soft-locks.Belief (4-Tier Relationship State): Devout $\leftrightarrow$ Believer $\leftrightarrow$ Doubter $\leftrightarrow$ Atheist.Extremes (Devout & Atheist): Distinct, equally viable playstyles (Active Shepherd vs. Silent Guardian). Neither extreme is punitive.Bridges (Believer & Doubter): Transitional momentum states separating the two extremes.2. Tier Breakdown & Action Bar MorphingRather than locking out player agency as Belief drops, the player's action bar morphs from Overt Miracles (direct wizard buffs) into Invisible Hand Nudges (environmental/enemy manipulation that the wizard perceives as luck or skill).Belief TierRoleCombat & Survival ActionsDecision & Path GuidanceWizard Stat Scaling1. DevoutActive Extreme (Shepherd)Overt Miracles: Direct Heal, Resurrect, Smite, Divine Shield.Divine Command: 100% obedience on paths and professions.Low solo stats; high multiplier from divine buffs and shrines.2. BelieverUpper BridgeStandard Miracles: Heal, Smite, Bless Drop, Whisper.Persuade: ~80% chance wizard follows suggested path/profession.Balanced baseline stats; responsive to active intervention.3. DoubterLower BridgeSubtle Aid: Weak Heal, soften enemy armor, Whisper (primary pull back toward Believer).Nudge: ~50% coin-flip whether wizard listens or acts independently.Rising Self-Reliance (+XP%, +Crit%); miracle potency scales down.4. AtheistIdle Extreme (Silent Guardian)Invisible Hand: Reduce enemy resistance/armor, turn lethal hits into 1-HP "grazes," spawn hidden healing herbs.Stray Omen: Low-cost, ~80–85% ignored; wizard relies on stubborn instinct.Peak Self-Reliance (+XP%, +Crit%); immune to direct heals/commands.3. Key System LoopsDual Faith Generation (0 → +Max):Active Loop (Devout / Believer): Clutch heals (below 25% HP), shrine visits, and fulfilled Divine Commands generate Faith.Passive Loop (Doubter / Atheist): Surviving fights rigged by Invisible Hand nudges, unassisted boss kills, and chapter milestones generate latent Faith—ensuring idle players return to a full Faith pool.Universal Steering via Whispers:Low/zero-cost action with a short cooldown available across all tiers.Increments Belief upward (Atheist → Doubter → Believer → Devout), allowing an active player to slowly win back an Atheist wizard through persistent subtle signs.Stat Handoff Curve:Miracle potency scales inversely with wizard Self-Reliance (+XP% and +Crit%) across the four tiers so progression remains smooth during transitions without a "weak middle" valley.4. Implementation Checklist for Engineering[ ] Migrate faith state variable from signed integer (-/+) to clamped unsigned range (0 to maxFaith).[ ] Implement 4-state belief enum/thresholds (DEVOUT, BELIEVER, DOUBTER, ATHEIST) with idle-time decay and miracle/whisper increment hooks.[ ] Build action-bar swapping logic so ATHEIST and DOUBTER replace direct targeted miracles with environmental/enemy modifiers (e.g., enemy.resistance debuffs, lethal-hit survival clamping).[ ] Add probabilistic compliance rolls to path/profession guidance (100% $\rightarrow$ 80% $\rightarrow$ 50% $\rightarrow$ 15%).[ ] Wire passive Faith generation triggers to unassisted kills, rigged-fight survivals, and story chapter transitions.
```

```
Date: 2026-11-23 19:17
Author's note: [[wc other faith potential ideas:
Attribution Log: Show the wizard's "luck/skill" excuse in the text log when you use an invisible Atheist nudge (e.g., "It looks like the {enemy] blade snapped on its own").

Unanswered Prayers: Low-HP in bosses battles trigger a timed prayer prompt—answering spikes Belief upward; ignoring drops Belief and adds a permanent +Crit/XP ("Hardened Heart") buff.

Miracle Tolerance: Spamming the same miracle gives diminishing Belief returns; decaying Belief based on unmet expectations replaces flat real-time timers.

Relic Tethering: Equipped gear carries a passive bonus into the next timeline based on the previous run's ending Belief (+Faith/Whisper for Devout, +Crit/XP for Atheist).

Witness Meter: Overt miracles draw heavier enemy aggro/difficulty; invisible nudges let the wizard ambush foes undetected.
```


## Thinker note done 2026-11-24: the desert tent (now docs/plans/DESERT_TENT.md)

```
Date: 2026-11-24
Author's note: the desert has only the tent, so the tent is everything there: inn, dice house, shop and other things. The interior probably has to be adapted for it. For the thinker to design (art needs the artist after).
What the code does today (from dev): the tent's only interior is el_desierto_taberna (the inn); its door is the dark opening in el_Desierto1 (STREET_DOORS in src/ui/render.js). A place has one background, one door and one NPC at a time. The City and Town each have two interiors (inn and dice house). The dice table is only a style and a position (DICE_HOUSES and TABLE in src/ui/diceTable.js; the bone table, dice and throw sheet are drawn and in img/places/dice, style desierto), so dice work in any interior with a table. The explore event only offers the dice house in la_Ciudad and el_Poblado (src/events.js), so the desert has no gambling event yet. The shop half waits for the professions vendors (docs/PROFESSIONS.md).
Open: one big interior with every service, or several scenes inside the tent (inn corner, gambling table, vendor)? Does the wizard walk to a different spot for each service (like he now walks to the dice table)? Which NPC stands where (innkeeper, gambler, vendor)? How often does the desert offer each service?
```

- Desert tent (thinker, 2026-11-24, author approved, build it): plan in docs/plans/DESERT_TENT.md. The tent keeps its one interior (el_desierto_taberna) and old scene, no new art. Each visit has one purpose, and the scene shows only what it needs: dice = the desert bone table appears and he plays; sleep = he walks in a little and sleeps; buying = he walks to the far end to the shopkeeper (only once professions ship). One tent keeper does it all (reuse today's innkeeper sprite). Purpose: sleep when he needs rest, else dice (later buying) by chance like the City and Town explore events; shares wait for playtests. This adds dice to the desert's explore event.

## Quest notes, planned in docs/plans/QUESTS.md (cut 2026-11-24)

```
Date: 2026-11-20 23:29
Author's note: send to [[wt, we need something nice, such a missions:
- some can be assigned by wizard himself, for example pick ingridients, get more gold, something, i think we need to design some learning algoritm here, perhaps genetic algornitm to give some "inteligence"
- some task in we can asign in the faith screen, most of them to booth the faith points
- some given by npc in taverns, inns or merchants
- when a secret is found, wizard is mostly focus on that, looking for something, it is why we need to keep checking pathfinder to give some movement purpose
```

```
Date: 2026-11-21 10:23
Author's note: quests ideas:
- Wanted type of quests, hunt a given rare or even boss enemy (this increase the changes of finding them a little, not too much because it getting easy, but not as regular because will be boring)
- Get special ingridients from some enemies, they can be drop anytime, so if the wizard has them in the inventory the wizard can give them , avoid to have spoilable ingredients
- Explore some zones
- Fishing quests
- Crafting quests
- Find runes, books, or statues to study them
```

```
Date: 2026-11-21 10:26
Author's note: More quest ideas related with faith:
- Chances of have quest to get good amount of faith in the shrines
- Short peregrinations, for example visit 3 shries in different zones
- Find very hiddent shrines (such as vulcano)
```

```
Date: 2026-11-21 10:28
Author's note: More ideas for economy quests:
- Deliver things from one inn to another (some of those quest need to be reduced the chances when the wizard is in almost final levels, at that moment, only killing or selfimprovement quests should be done.
```

## art-notes: Quests art (done 2026-11-24, files in review drop quests/)
- Quests (dev, 2026-11-24): the quest system has no art yet: a notice board for the City (a scene prop or a front overlay), a wanted post for the roads of the regions (Prairie, Forest, Grotto, Mine, Swamp, Dunes, Cave, Tundra), a quest icon and a parcel item. The code only prints console lines for now.
- Quest page icons (dev, 2026-11-24): the Faith scroll's Quests ribbon (icon_faith_quests) and the three order buttons (shrine, pilgrimage, hidden shrine) use stand-in icons from other ribbons; they need their own small icons (ribbon 9px style for the tab, about 16px for the orders).
- For artist (thinker, 2026-11-24, author approved): quest art for docs/plans/QUESTS.md. (1) A quest icon for the Faith scroll's Quests section and the console (the old Town sheet's Rumors scroll may serve as reference). (2) A parcel or sealed letter item for delivery quests. (3) A notice board for the City and (4) a wanted post for the 8 regions: today both are console text only; ask dev whether they are props in a scene or their own small scenes before drawing. Options first: several hand-made options on one sprite, the author picks. Put them in the review drop.

## Quest scroll: stone buttons for the orders and the list (author, 2026-11-24)
- The three divine orders (shrine, pilgrimage, hidden shrine) now sit in a 3-column grid (room for more orders later). Each button should be ONE stone-themed plate holding the icon on top and a two-line text below, not a stone just around the icon. Needs a plate sprite (normal, pressed, disabled) sized for about 3 per row of the scroll; the text is drawn by the game on top.
- Same stone theme for the small buttons of each errand row: up, down and X (forget it), each with normal, pressed and disabled looks. They now are plain brown boxes with text arrows.
- The old icon_order_ring can go once the plate exists.

## Quest strangers and speech bubbles (author, 2026-11-24)
- The old man (viejo) belongs to the underground inn of the Dunes only; he is no longer a stranger on the road.
- Several random strangers who stop the wizard on the road with a job (merchant, traveller, farmer, pilgrim, and so on; mixed ages, outfits and looks). Start from the random people sprites in wizardidle-old-ideas/unorganzed_sprites/Sprites/ and adapt them to the game's style and the 32x32 NPC size (feet on the walk line, facing the wizard). At least six, named stranger_a... or by look.
- Speech bubble over a stranger while he gives a quest: the "bocadillo con letras" in the same old folder (a bubble with lines of text) is the model. One bubble file for "offering a quest".
- Two answer bubbles in the same style: one with an X (the wizard turns the job down) and one with a check mark (he takes it). They replace the offering bubble when he answers.
- Dev wires them after the author approves, as usual.
## Hunters guild and quest info scrolls (author, 2026-11-24)
- Hunters guild in the Town (el_Poblado): a hunters' hut, exterior scene (the hut stands in a Town stage, with a door the wizard walks into) and interior scene (a place background like the inns), plus one hunter NPC (32x32, stands inside) who accepts the wizard's report after a hunt (wanted quests only; other quests never report). Options first, as usual; exterior as a standalone sprite/overlay if it must stand on a stage, per the walk-line rule.
- Quest info scroll: when the player touches a quest's name in the Quests scroll, a small scroll opens with a general picture for that kind of quest. Follow the scroll patterns in wizardidle-old-ideas/unorganzed_sprites/Sprites/profesiones, but with readable text areas (the game draws the text) and one picture per kind: hunt a rare enemy, defeat a boss, deliver a parcel, go and see a place, find something to study, pray at a shrine, pilgrimage, find the hidden shrine, look for work, and the secrets (prism, Medusa's shield, a rune's trail). One scroll frame plus the pictures as separate small sprites.

- Desert stage 4 (author, 2026-11-24, for later): the scene (el_Desierto4, Desert stage 4, no one on it) also has an underground scene; remove it, since the Desert already has the tent with the store (el_Desierto_taberna). Check first what it is: the only underground link near Desierto4 is mouth_desierto_mina (+ its _under scene), not an inn. Handled: it is only art, sent to art-notes.md.

- Quests, lost detector (author, 2026-11-24), TO BUILD with the balance run: a quest whose travel passes more scenes than the longest possible path (every node of the graph once) means he is lost; count the scenes walked per quest, and when it passes the number of nodes, log it (stat quest.lost) and drop or re-route the quest. Also check in the headless run that every scene can be reached.

- Quest trophies (author via dev, 2026-11-24): a hunt now ends with a temporary quest item he carries to the guild, a trophy of the hunted enemy in a box of a different colour than normal items so it reads as a quest item. One unique trophy per hunted rare and boss, easy to read and easy to cut from the current sprite, nothing extreme: a head, a staff, a cape, a horn, a tail. Offer the options in the art console first. Dev wires them in.
- Quest trophies, author's choice (2026-11-24): look C (outlined piece on a wooden plaque, no box), never a full body. Pieces per boss: arcangel wings; bicatio both heads; cuboq a bottle of liquid in cuboq colours; doria staff; fenix a fire egg (the phoenix is destroyed, only an egg is left); goro head; greater naga tail; herbus head; infraespectro crown; kkck a bottle of brown matter (very smelly); lamia rings from the tail; medusa head; protomus head; red crown and staff; skeleton sword and staff. No trophy: etymos (split in parts), hydras (find only), midas (cannot die until a later story moment), rainbow (only when fully formed). Rares of the zones: pieces to be picked later.
- Doria staff (author via dev, 2026-11-24): make Doria's staff more impressive in the actual sprite and in all its animations, and redo the trophy to match: a big palantir (a glowing orb) on top of the staff. Options first in the art console.

## Gear button

- For artist (author, 2026-11-25): the ? help button (img/ui/helpbtn.png, 33 x 33) becomes a gear that opens the Settings scroll (text size, sound, and the help below). Draw `img/ui/settingsbtn.png` in the same style as the other toolbar buttons and drop it in the review. Dev wires it in.

(done 2026-11-25: gear C, ribbon icons settings A and faq A, slider C wired in)
# Faith rebalance plan

A plan to rebalance faith: how the wizard gains and loses it, what the god (the player) can do with it, and how belief and atheism work. It must **keep the atheist ending possible**, and it's tied to the professions plan ([PROFESSIONS.md](PROFESSIONS.md)), where every god touch is priced in faith. Written 2026-11-12 from the code and `ideas.md` ("Rebalance faith and player interaction", the story notes). Nothing is built yet.

---

## Decisions (by the author)

| Date | Question | Decision |
|---|---|---|
| 2026-11-12 | Belief | **Four levels:** Devout / Believer / Doubter / Atheist, each changing his behaviour |
| 2026-11-12 | God's revive | **Always free, and it gives a little faith** (amount to playtest). It works for atheists too: the god still helps |
| 2026-11-12 | Full rejection (chapter X) | **A unique artefact or scroll teleports him away before he dies, and the story has a plot where it breaks** |
| 2026-11-12 | When the god doesn't revive him | **Other rescuers** (a pagan caravan, a shaman, other ideas), **not the mysterious healer**, who stays the god's own |
| 2026-11-12 | Offerings snowball | **Not decided without playtests:** the plan includes a test setup to compare the options |
| 2026-11-12 | Atheism | **Both ways.** While atheist outside chapter X, **the god has actions to try to win him back** |
| 2026-11-12 | Rescuers | **All four:** pagan caravan, shaman, gravedigger / necromancer, ghost of a fallen wizard (plus his own potion, and alone as the fallback) |
| 2026-11-12 | Winning back | **All of them:** prayer in despair, a sign, a dream, a pilgrim, hidden blessings, **and rare scrolls or artefacts** (the author's addition, 3.6) |
| 2026-11-12 | Escape item | **The Last Escape scroll:** written by the wizard himself at chapter X, burnt a little by each use, burns to ash in chapter XI |
| 2026-11-12 | True death and the story | **The author's rule: a true death is possible only while the god can click to revive him. Wherever the story takes that click away, the story must protect him.** Chapter VI–VIII: the corrupt staff raises him; X: the Last Escape scroll (he writes it himself); XI, after it burns: the reforged staff *{staffName}*. No true death from X until the final battle. No afterlife gods in the death mechanics |
| 2026-11-12 | Playtests also cover | Revive boost and farming, belief thresholds, shrine chance, professions touches |
| 2026-11-13 | Belief vs faith (from the author's playtest notes) | **Two meters.** Faith stays the currency the god spends. **Belief is its own bounded meter** (e.g. −100 to +100), moved by **moments**, not by spending: a heal at a critical moment or the final blow on an enemy counts a lot, normal heals and hits only a little, leaving him to revive alone drops it a lot. The four levels read from belief. The story can lock it at "lost", shown as a symbol rather than −∞. To be detailed in this plan (weights, bounds, what counts as critical) before it is built |
| 2026-11-13 | A way back from atheism | **Passing by a shrine** (Doubter or Atheist) +0.5; **a close call** (survives a fight below 10% HP with no help) +1; **getting up alone** −10 only while a Believer or Devout, −1 once a Doubter or Atheist. The god's super-critic: **1 in 10 of his critics, ×16** |
| 2026-11-13 | Belief meter details | **−100 to +100, start +20; Devout from +60, Doubter below 0, Atheist below −60, 10-point margin.** Critical moments: saved from the killing blow (+8), heal at very low HP (+5), the god's final blow (+5), the god's critic (+3) and super-critic (+6); small ones +0.5; left to get up without the god −10. The god's touch may now kill. Details in 3.1 |
| 2026-11-24 | Rework: faith scale | **Faith runs from 0 to a max, never negative.** The max grows with level or chapter (shape to playtest); losses stop at 0. Faith is something to spend, never a debt |
| 2026-11-24 | Rework: idle faith | **All three:** (1) **his own prayers**: he prays when he camps, rests or levels up (Devout and Believer more, Doubter less, Atheist never); (2) **milestones**: a boss kill, a new chapter, a new zone or a close call adds faith with no god touch; (3) **softer drains**: skipping a shrine and getting up alone cost less or nothing. Amounts to playtest |
| 2026-11-24 | Rework: atheist play (the Silent Guardian) | **All three:** (1) **invisible hand**: for an Atheist the touches act on the world, not on him (weaken the enemy, turn a killing hit into a 1 HP graze, a healing herb on the path); he never knows; (2) **self-reliance bonus**: the lower his belief, the more XP and crit he earns alone, while miracles weaken, so there is no weak middle; (3) **luck excuses**: each invisible touch shows his own explanation in the console (*"the goblin's blade snapped on its own"*). Replaces "refuses every touch" |
| 2026-11-24 | Rework: the god's power and belief | **The action bar changes with the level.** Devout: big miracles (heal, smite, shield); Believer: today's touches; Doubter: a weaker heal and subtle aid; Atheist: the invisible hand only. Strength and price do not scale on top (replaces Devout −25% / Doubter ×2) |
| 2026-11-24 | Rework: whispers | **Heard less as he doubts, and they carry hints.** A Believer always hears a whisper, a Doubter sometimes, an Atheist rarely, and then he takes it for his own thought (*"a thought he can't shake"*). Whispers bring quests, secrets and warnings (like the Tundra prism quest). **Not** a belief-raising tool: whispers don't move belief by themselves |
| 2026-11-24 | Rework: touch prices | **A heal costs clearly less than a hit.** Protecting him is the god's main job; hitting is the luxury. Ratio to playtest |
| 2026-11-24 | Rework: extra ideas | **In:** (1) **unanswered prayers**: at low HP in a boss fight he prays in a timed window; answered, belief jumps; ignored, belief drops but he gains a lasting *Hardened Heart* bonus (+crit/XP); grows the "prayer in despair" of 3.6; (2) **miracle tolerance**: the same miracle repeated raises belief less each time, and belief falls when expected help doesn't come. **Out:** the witness meter. The author asked for three more ideas to weigh |
| 2026-11-24 | Rework: new ideas | **In: the god's face.** He builds a picture of the god from how the player plays: mostly heals, a god of mercy; mostly hits, a god of wrath; silence, a distant god. His prayers, console lines and the Devout miracles follow it. **Wayside shrines: a story idea, not a system.** The game already has one stone mini-shrine, only one per game, and it is destroyed in an episode; tie the wayside shrine idea to that in [STORY.md](../STORY.md) (later wizards finding what a past wizard built). **Out:** tests of faith |
| 2026-11-24 | Rework: relic tethering | **No carry-over.** Each wizard starts fresh at the starting belief |
| 2026-11-24 | Rework: belief drift | **Belief drifts down while the god is silent** (replaces "no drift"). An idle game slides toward the Atheist play, which is now a full playstyle, not a punishment. Pace to playtest |
| 2026-11-24 | Rework: nudges | **Part of the rework; belief decides how often he follows.** The god clicks a door, gate or cave to suggest a path; Devout almost always follows, Believer usually, Doubter about half the time, Atheist rarely (and he thinks it was his idea). A refused nudge wastes its faith. Chances and cost to playtest |
| 2026-11-24 | Rework: the face changes | **Words, colour and a Devout signature.** Prayers, console lines and the touch glow always follow the face; at Devout it picks one signature miracle: Mercy, Sanctuary; Wrath, Smite; Distant, Providence. Heal and hit for every face |
| 2026-11-24 | Rework: art | **All new art** for every new touch (graze and weakening included) and the four candles; options on one sprite first |
| 2026-11-24 | Rework: showing the level | **A static candle after the wizard's name**, one drawing per level, no animation; the faith scroll keeps its button for details |
| 2026-11-24 | Rework: a god who is gone | **The AWAY.md rule:** with the game closed, world time = away / 108; no prayers or milestone faith; faith falls as AWAY.md says; belief drifts down at the idle rate per world hour; soft dead and permadeath unchanged |

---

## Status (2026-11-19)

**Built:** the belief meter and its four levels, touch cost and shrine chance by level (`src/belief.js`), the god's super-critic. **Not built:** `faithChange()` and stats per source, the free revive and rescuers (the self-revive in `src/combat.js` still costs faith), offering caps, the price list, winning back an atheist, the Last Escape scroll. Sections 1 and 2 (faith before the meter, what was off) are in the archive.

## 2b. Rework (decided 2026-11-24)

The author's goal: faith stops punishing an idle player, and the believer and atheist games are **two equally good ways to play**: the *Shepherd* (Devout, big visible miracles) and the *Silent Guardian* (Atheist, the god helps unseen). This section **overrides** section 3 wherever they disagree; section 3 stays for what it doesn't touch (belief meter and moments, revive, rescuers, the Last Escape, story locks).

**Two meters, as before.** Belief (−100 to +100, four levels) is how much he believes. Faith is what the god spends, now **0 to a max** that grows with level or chapter. Never negative.

**Faith in an idle game.** He prays on his own when he camps, rests or levels up (Devout and Believer more, Doubter less, Atheist never). Milestones give faith with no touch: a boss kill, a new chapter, a new zone, a close call. Skipping a shrine and getting up alone cost less or nothing.

**Belief in an idle game.** Belief drifts down while the god is silent, so an idle wizard slides toward the Atheist play. That's fine now, because the Atheist play is good.

**A god who is gone (the game closed, even for months): the AWAY.md rule.** Two cases, never mixed:
- **Idle** (the game open, the god silent): the rules above run on the live clock. He prays, earns milestone faith, belief drifts down.
- **Gone** (the game closed or the page hidden): everything runs on **world time = time away / 108** ([AWAY.md](AWAY.md)), settled once on return. No fights are played, so **no prayers and no milestone faith** come in. Faith only falls (AWAY.md: ×0.98 per world hour, never below 0). **Belief drifts down at the same rate per world hour as the idle drift**, so a week away barely moves it and the cap (90 days = 20 world hours) moves it most. The face doesn't change while he is alone. Soft dead after about a month and the permadeath curve stay as AWAY.md has them; the saving touch on return is the usual free revive with its belief and faith.
- Nothing is announced about time, as AWAY.md decided: a lower candle on return is the only trace.

**The action bar by level** (replaces the price changes by level in 3.1 and 3.5):

| Level | The god's touches | Wizard alone |
|---|---|---|
| **Devout** | Heal, hit, and one **signature miracle** from the god's face: Mercy, *Sanctuary* (the shield); Wrath, *Smite*; Distant, *Providence* (invisible-hand luck while Devout) | Weakest alone; leans on the god |
| **Believer** | Today's touches: heal, hit | Baseline |
| **Doubter** | A weaker heal, subtle aid (soften the enemy) | Self-reliance bonus grows |
| **Atheist** | **Invisible hand** only: weaken the enemy, turn a killing hit into a 1 HP graze, a healing herb on the path. Each shows his **luck excuse** in the console | Highest self-reliance bonus (+XP, +crit) |

A heal always costs **clearly less than a hit**: protecting him is the god's job, hitting is the luxury.

**Whispers.** The god's voice carries quests, secrets and warnings. A Believer always hears it, a Doubter sometimes, an Atheist rarely, and then as his own thought. Whispers don't move belief.

**Nudges.** Clicking a door, gate or cave suggests a path. How often he follows depends on the level (Devout almost always, Atheist rarely). A refused nudge wastes its faith.

**Moments that shape belief, new:**
- **Unanswered prayers:** at low HP in a boss fight he prays, with a timed window. Answered: belief jumps up. Ignored: belief drops, but he earns a lasting *Hardened Heart* bonus (+crit/XP). It grows the "prayer in despair" of 3.6.
- **Miracle tolerance:** the same miracle again and again raises belief less each time, and help he expected that doesn't come lowers it.

**The god's face.** He forms a picture of the god from how the player plays: mostly heals, a god of **mercy**; mostly hits, a god of **wrath**; mostly silence, a **distant** god. His prayers, console lines and the glow colour of the god's touches always follow it; at Devout it also picks the signature miracle (table above). Heal and hit stay for every face.

**Showing the level: the candle.** The faith scroll keeps its dedicated button for the details. Also, a **static candle** sits at the end of the white space after the wizard's name, so the level reads at a glance without opening the scroll. One drawing per level, with no animation, to keep the screen calm.

**Art: all new.** Every new touch gets its own animation: Sanctuary (outline, shared look with the defensive spells plan), Smite, Providence, the healing herb, the 1 HP graze and the enemy weakening; plus the four candles. The artist draws options on one sprite first, then the set.

**Not in the rework:** the witness meter, tests of faith, carrying belief over to the next wizard. **Wayside shrines** go to the story: the one stone mini-shrine per game, destroyed in an episode (STORY.md).

**Design: nothing open.** **Every amount waits for the playtests (3.10):** the faith max curve, prayer and milestone faith, drift pace, self-reliance bonus, nudge chances, the heal and hit ratio.

## 3. Proposal

### 3.1 Belief: its own meter (decided 2026-11-13)

**Faith** stays the currency the god spends (touches, offerings). **Belief** is a separate, bounded meter of how much the wizard believes, moved by **moments**, never by spending. The four levels read from belief.

**Bounds and levels**

| | Value |
|---|---|
| Range | **−100 to +100** |
| Start | **+20** (a mild believer: he was exiled for believing) |
| **Devout** | +60 and above |
| **Believer** | 0 to +60 |
| **Doubter** | −60 to 0 |
| **Atheist** | below −60 |
| Margin | **10 points**, so he doesn't flicker at a line (e.g. back from Atheist only at −50) |
| *Lost* | The story lock (chapter X): shown as a **symbol**, not a number; belief stops moving |

**What moves it** (starting weights, to playtest)

| Moment | Belief |
|---|---|
| **Saved from the killing blow:** a heal touch that keeps him alive through the enemy's very next hit (he would have died without it) | **+8** |
| **Heal at very low HP** (below about 20%) | **+5** |
| **Final blow:** the god's touch on an enemy lands the killing hit | **+5** |
| **The god's touch lands a critic** on an enemy | **+3** |
| **The god's touch lands a super-critic** (1 in 10 of the god's critics, ×16 damage against the critic's ×8; decided 2026-11-13) | **+6** |
| A normal heal or hit touch | +0.5 |
| Revive by the god's touch | +2 |
| Prayer at a shrine | +1 |
| Skipping a shrine | −1 |
| **Passing by a shrine** while a Doubter or Atheist (he walks past without entering: *"glances at the shrine longer than he means to"*) | **+0.5** |
| **Close call:** he survives a fight below 10% HP with no help | **+1** |
| **Left to get up without the god** (a rescuer or alone) **while a Believer or Devout** (he was used to the god's help) | **−10** |
| Left to get up without the god **while a Doubter or Atheist** (he expects nothing) | −1 |

- **No drift on its own.**
- **A way back from atheism, even with an idle player** (decided 2026-11-13, the author: *"we should have a way to revert atheism"*): the first playtest (`docs/playtests/2026-11-13-belief`) showed that with −10 for every fall, an idle player's wizard became an Atheist after about 9 falls, before level 25, and stayed one for the whole game (an Atheist never prays, so nothing raised his belief). Now passing by shrines and close calls raise belief a little, and getting up alone costs only −1 once he's a Doubter or Atheist. A new playtest checks where an idle wizard ends up.
- *Change from today:* the god's touch **may now kill** an enemy (the final blow). Today `npcBtn()` in `src/divine.js` caps the hit so the enemy keeps 1 HP ("avoid god kills").
- *Critic for the god's touch:* today's "divine power" spells in `npcBtn()` (×8 damage) are the god's critic; in [SCENE_SPELLS.md](SCENE_SPELLS.md) they play a scene spell. A super-critic is a rarer, stronger one (chance to playtest).
- *Stats:* `belief.highest`, `belief.lowest` (records), `belief.moment.<kind>` (counters), the level and age when each level is first reached (firsts).

**What each level does**

| Level | Behaviour |
|---|---|
| **Devout** | Enters shrines more (+15%), offers more, sometimes offers crafted items; the god's touches cost 25% less faith |
| **Believer** | Today's behaviour |
| **Doubter** | Enters shrines less (−15%); the god's heal and hit touches **work but cost double** faith; "doubts" lines in the console |
| **Atheist** | Never enters shrines (no skip penalty either: he doesn't care), **refuses every touch** except a revive, relies on potions and scrolls (professions), gets up faster |

The console announces each change ("starts to doubt his god", "no longer believes in anything"). The heading shows belief with its own icon next to faith (art to draw).

### 3.2 Revival (decided)

**The god's revive is free and gives faith.** Touching the dead wizard always works, at any belief level, and the miracle strengthens his belief: **+`calculateFe()` (≈ 3 g)** as a starting value, to playtest. For an Atheist or Doubter it's a stronger nudge (×2), since being raised by a god you deny is hard to ignore: *"wakes up in the healer's cabin and wonders who brought him here"*.

*Guard to test:* a free revive that gives faith could become a way to farm faith by letting him die. Dying already costs time and gold (`goldLostInBattle`). If playtests show farming, the boost only applies once every few minutes.

**When the god doesn't touch: other rescuers.** Today, after 2 minutes, he *"recovers himself but feels abandoned by his god"* (−8 g). That becomes a **rescue event** with someone who isn't the god. The **mysterious healer stays the god's own** (only the divine revive leads to the healer's cabin). Candidates, picked by zone and belief level:

| Rescuer | Where | What happens | Faith | Art |
|---|---|---|---|---|
| **Pagan caravan** | Prairie, Desert, Dunes (roads) | Travelling pagans pick him up, heal him with their rites and drop him in another zone | −8 g (pagan rites) | townsfolk (`dg_people32.gif`), the Meadow crowd background |
| **Shaman** | Forest, Swamp, Tundra | Heals him with herbs; asks for reagents or gold as payment (professions) | −5 g | townsfolk sprite, healer hut layers |
| **Gravedigger / necromancer** | Castle, Duenon, Grotto | Raises him "not quite alive": half HP; pushes toward sin | −12 g | skeleton or spectre sprites |
| **Ghost of a fallen wizard** | Anywhere, rare, only if the cemetery has wizards | A wizard from a past run (`world.cemetery`) lifts him: *"the ghost of Merlin (lvl 87) lifts him up"*. Ties to "wizards from the past" | none | spectre sprite, translucent |
| **His own potion** | Anywhere, if he carries a Health potion (professions) | Drinks it with his last strength | −3 g (he trusts himself) | potion sprite |
| **Alone** | Anywhere, if nobody else fits | Today's self-revive | −8 g | |

An Atheist is rescued faster (1 minute instead of 2): the world takes care of those who don't wait for gods.

**And when nobody comes:** the author's idea "Death management" (`ideas.md`, 2026-11-12): in a rare case no rescuer comes and the wizard **dies for good**. A death chapter (*"for you, god, time is nothing; for the world it is everything"*), the cemetery, then back to the name screen. Not decided yet; its chance would be measured in the playtests.

**The skull as an alert (decided 2026-11-13):** the fallen wizard is drawn lying injured (`img/fallen*.png`), and the skull (`img/muerto.png`) floats **above him only while the god can still act**: from the fall until a touch revives him or a rescuer picks him up. It never shows over a true death (`img/dead*.png`), where nothing is left to do.

### 3.3 Offerings don't snowball (option A, pending playtests: see 3.10)

The offering and the tithe stay a share of his gold (the gold leaves the bag, which is a nice sink), but the **faith they give is capped at 20 g per offering** (40 g for the god's tithe). Spare gold becomes useless for faith past that point, so the snowball stops.

### 3.4 Fewer, fairer drains

- Entering a shrine: from 35% to **50%** base (`pFindCapel`), modified by belief level. Fewer random skips.
- Skipping a shrine stays at ≈ 3 g. An Atheist doesn't pay it (he isn't refusing anything; he doesn't care).

### 3.5 The god's price list

All touches priced in g, adjusted by belief level (Devout −25%, Doubter ×2, Atheist refused):

| Touch | Cost / gain |
|---|---|
| Heal | HP healed / `hpBase` × 15 g (a full heal ≈ 15 g) |
| Hit the enemy | damage / enemy HP × 10 g |
| Revive | **free, gives ≈ 3 g** (×2 for Doubter/Atheist) |
| Tithe (touch the shrine) | gains up to 40 g |
| Professions (from PROFESSIONS.md) | harvest, blessed craft, generous merchant, item offering: priced with the tithe rate |

### 3.6 Winning back an atheist (decided: the god tries)

Outside chapter X belief drifts both ways, and an Atheist **refuses the god's heal and hit**. So the god gets gentler actions that don't ask for his consent. They cost no faith (his faith is negative anyway); each has a cool-down instead, so the player can't spam them.

| Action | How | Effect |
|---|---|---|
| **Free revive** | Touch him when dead (decided above) | +faith ×2 for an Atheist |
| **Prayer in despair** | Below 10% HP in a fight, a short window opens: *"in despair, he whispers a prayer to nobody"*. Touching him then **works** | Heals him and gives a big faith boost (≈ 20 g): the foxhole prayer |
| **A sign** | Touch the sky / scene outside a fight | A light, a rainbow, a flight of birds. A small chance (rising with each sign) of a little faith: *"stares at the sky, unsettled"* |
| **A dream** | Touch the sleeping bag while he camps | A dream of the shrine: next time he finds one, he enters despite being Atheist |
| **Hidden blessings** | The professions touches (harvest, blessed craft, generous merchant) still work, because he doesn't know it's the god | After several lucky moments: *"feels someone is watching over him"*, +faith |
| **A pilgrim** | Touch the scene in a town | A believer NPC walks in and talks to him; small faith gain, more if he's a Doubter |
| **Rare relics** | Touch a chest or pot while he loots (Atheist only) | The loot becomes a rare relic (below) instead of gold |

**Rare relics** (the author's addition; a proposal). Each turns up only for an Atheist, when the god touches his loot, at most once every few levels. He keeps it in the bag (professions), and it works slowly, the way doubt does:

| Relic | Kind | Effect |
|---|---|---|
| **Forgotten psalm** | Scroll | He reads it at the next rest: faith moves a third of the way back toward 0. *"reads a few lines and can't stop thinking about them"* |
| **Pilgrim's medallion** | Worn (takes a ring slot) | While worn, every shrine he passes has a chance to make him enter, curious; each visit gives a little faith. He takes it off when he reaches Believer |
| **Shard of the Divine crosier** | Keepsake | A piece of the crosier from chapter II (Devotion). Holding it reminds him of who he was: one big jump to Doubter, once per wizard. Only if he reached chapter II |
| **Letter from a fallen wizard** | Scroll | Written by a wizard from the cemetery (by name) who died faithless and regretted it. A small faith gain and a story line |

### 3.7 The escape artefact and the story (decided: it exists, and it breaks)

The story notes already contain the mechanism twice:
- **Chapter VI (lvl 130, Corruption):** *"when about to die he teleports away and heals"*, the power of the **staff of corruption**. At **chapter VIII (lvl 149)** the lynching mob **strips the corrupt staff** from him. That's the first "break".
- **Chapter X (lvl 190, Disobedience):** *"no longer dies: at 0 HP he teleports away and heals completely"*, and he refuses all help.

**Decided (2026-11-12):** when he breaks with the god at **chapter X** he **writes the *Last Escape* himself**, a unique master version of the Scroll of teleportation (console lines for writing and using it are in `docs/STORY.md`). At 0 HP it tears him out of the fight and heals him; each use leaves a burn on it. In **chapter XI** at Heidan it **burns to ash** when he takes the reforged staff and the crown. **From then on the reforged staff, *{staffName}* (its true name is random: generated in the world's first game and kept for every later wizard and loop, `world.staffName`), raises him when he falls**, as the corrupt staff did in chapter VI. So there is **no true death from chapter X until the final battle**, which alone decides his end. No afterlife gods carry him: they court him in the story, but they play no part in the death mechanics.

### 3.8 Atheism and the story

- **Belief levels are the everyday system; the story can lock them.** Chapter X (*Disobedience*) forces **Atheist** and freezes it: from then on he refuses all help until the end, as the story notes plan, and the winning-back actions stop working. That's the one-way fate. Before chapter X, belief drifts both ways.
- Chapter III halves the multiplier (story notes) and chapter VIII/IX rules follow the notes, applied on top of belief levels.
- **"Atheist!" achievement:** reaching the Atheist level (or staying there for a while) instead of −10,000.
- New achievements: reaching Devout; climbing from Atheist back to Believer (*Repentance*, which matches chapter V's name).

### 3.9 Stats

Counters and records from "Track almost everything as stats": faith gained and spent by source (totals), highest and lowest faith (records, in g), times each belief level was reached, time spent at each level, touches refused, revives by the god vs self.

---

### 3.10 Playtest setup (decided: no decision without tests)

The offering question (cap, diminishing returns, fixed by level, keep the snowball) and every number in this plan are decided by **measured runs**, not by guessing.

- **Switches in `src/config.js`:** `offeringMode: "share" | "cap" | "sqrt" | "level"`, plus the belief meter's lines and weights, revive boost and shrine chance, so each option runs from the same code.
- **Simulated runs:** the headless browser runs already used in every phase (virtual time, boosted clocks), from level 1 to 100+, with two **god bots**:
  - *Idle god:* never touches. Shows the natural drift (toward atheism?).
  - *Active god:* heals below 30% HP, revives at once, tithes at every shrine, tries to win back an Atheist. Shows whether faith snowballs.
- **Measured per level:** faith (in g), time spent at each belief level, touches the god could afford, deaths and how he was revived, gold held.
- **Output:** a small table or chart per option, kept in `docs/playtests/`, so each decision is written down with its numbers.
- **When:** after step 1 of the build order (every faith change goes through one function), because the bots need it to count everything.

## 4. Code plan

- `src/config.js`: the belief meter (bounds, level lines, moment weights), shrine chance, offering caps, touch prices, revive cost.
- `src/wizard.js`: `g()` (the unit), `beliefLevel()` (from faith, with the margin), `faithChange(amount, source)`, one function every gain and loss goes through, so stats, belief changes and console lines happen in one place.
- `src/divine.js`: prices by belief level, revive cost, refusals.
- `src/events.js`: shrine chance and skip by belief level, offering cap.
- `src/combat.js`: self-revive time by belief level.
- `src/ui/render.js`: faith icon per level; the atheist achievement.
- `src/story.js`: chapter X locks Atheist (stage 3, with the story).

## 5. Build order

1. `faithChange()` and `g()`: route every gain and loss through one function, with no change in amounts. Check the pace stays the same.
2. Belief levels and their behaviour; the atheist achievement.
3. Revive cost, offering caps, shrine chance, the price list. Playtest how often each level is reached.
4. The professions touches on top (PROFESSIONS.md).
5. Story locks with stage 3.

## 6. Open questions

- **To review, future (the author, 2026-11-24): the god's whispers.** The prism quest of the Tundra spectra arrives as a whisper of the god to the wizard (the second spectrum he meets; text in src/combat.js, getEnemy). Review whispers as a faith feature: when the god speaks to a wizard, which belief levels hear it (an Atheist or Doubter may not), whether other quests, hints or comforts come the same way, and whether hearing one raises belief. Until then it is one fixed line, heard by everyone.

- **For later (the author, 2026-11-13): the god's critics need faith.** The god's touches cost faith, so with no faith left (an Atheist, or after heavy spending) the god can't touch at all: no critic, no super-critic, and none of the belief they give (+3 / +6), just when the wizard is furthest away. To think about in the future: e.g. a touch that costs nothing below 0 faith but has a cool-down, belief moments that don't need faith, or the winning-back actions (3.6, which cost no faith) as the only way in.

- **Offerings:** cap, diminishing returns, fixed by level, or keep the snowball: decided by the playtests (3.10).
- **Revive boost amount**, and whether farming needs a guard: playtests.
- The rescuers, the winning-back actions and the escape scroll's plot: to be confirmed (see Decisions).
- Faith (thinker, 2026-11-24): archive FAITH.md and point links to for_implementation_faith.md. Done 2026-11-25 (section numbers like 3.1 in old links may not match the new file).
- Cemetery note for an unfinished quest (quests review 5): dropped by the author 2026-11-25.

- New scene la_Pradera15 (author, 2026-11-25): a new Prairie scene, 256 px wide like the others (img/places/la_pradera/la_pradera15.png). Brief: a little piece of beach in the front (sand only, NO water), and in the back right the far Castle. Be creative, but follow the Castle on the map a little for inspiration. On the travel map it is a future point at map x 191, y 107, linked to Prairie 5 and 7, the Castle stages and Beach 5. Keep the usual walk line and leave the enemy spot (x 192-224) and the sign area readable. Dev adds the stage in zones.js once the art exists.

- Faith candle (dev, 2026-11-25): four static candles, one per belief level (Devout, Believer, Doubter, Atheist), no animation. They sit on top of the stats/XP box, right aligned, so keep them small (about the height of the name line) and readable at a glance: a tall bright flame for Devout down to a snuffed wick with a thin smoke thread for Atheist. Drop them in the review drop as icon_candle_<level>.png. (done 2026-11-25: look C, wired)

- 2026-11-25 dev-notes (done): (1) wire Providence into hotspot taps: replace the spellSparkGold_8 glow in src/ui/hotspots.js tap() with fx_providence_a/b/c (16x16, 6 frames, final in the review drop, copy to img/effects/fx/), one at random; author's rule: Believer and Devout see it fully, Doubter a faint version, Atheist none (invisible hand). Check src/spells.js spell(img, pj, critic, center, at, silent) for how frame size is read (fx_ sprites have a size table in src/ui/enemyMoves.js FX_SIZE and src/dev/art.js). 

## From dev-notes.md (moved by artist, 2026-11-25)
```
Date: 2026-11-25 21:08
Author's note: artist need to retourch some of the roofs of the city sneces some of them are very compacted, for example 5, 1, 3
```
Handled by the artist: options la_ciudad1_a/b/c in the review drop (places/tall/); status in docs/art-notes.md.

- Faith step 3 (2026-11-25): invisible hand and the Atheist free revive (double belief and faith) are built, untested in a browser. Left of the winning-back list: (a) the sign is BACK with a new meaning (author, 2026-11-25): a sign is a subtle aid, not an order: weaken the enemy, make a herb appear, improve a loot (loot upgrades are not implemented), help him understand a rune or book (done: a followed find nudge makes the study work, now with lines of inspiration). Wording rule: light and inspiration ("was guided to understand it", "saw it from another perspective"), never obedience. To build: the touches that are not on a spot pick the sign by context (see the invisible hand, src/hand.js, which already does enemy, herb, graze for an Atheist), shown to a Believer/Devout as guidance; loot upgrade waits for loot; (b) dream of a shrine: hotspot kind dream with to shrine, dream.js handles only nightmare; (c) hidden blessings counter, (d) pilgrim NPC, (e) relics. Artist asked for the faith art (door glow, herb, enemy weakening, graze).

- Faith art, invisible hand (author via coordinator, 2026-11-25): see docs/plans/for_implementation_faith.md section 11. Order: (1) door glow for nudges, (2) healing herb, (3) enemy weakening effect, (4) 1 HP graze effect. Options on one sprite first, then the set once he picks; review drop only, dev wires. Next artist session (not started yet).

```
Date: 2026-11-27 09:41
Author's note: regarding the age of the wizard, i think this is something is not good fit specilly with day-night idea i have for the future, remove taht age from the actual stats but leave all the system in the code
```

```
Date: 2026-11-27 09:54
Author's note: the scroll system needs to remember the last tab (bookmarker) was selected.
```

```
Date: 2026-11-29 21:23
Author's note: perhaps to freee some space in the actual stats bar we could move next to the name, something in smaller text like:

WizardName (lv. 65)
```


```
Date: 2026-11-29 10:55
Author's note: in stats we need a secrets counter, so players can know how many do we have in game and home many have they discover
```


```
Date: 2026-11-29 20:59
Author's note: the wanted posts should be z-index behind wizard, some of them are already moved, the boards still no.
```

```
Date: 2026-11-29 21:58
Author's note: add to the faqs the question about the ank. anks are the official and only allowed site to worship deities. something like:

Why anks as shrines? or Why if this god is only worshiped by one has so many shrines?
Authority of Numinous Knowledge (ANK) is the officially sanctioned and only recognized institution where deities may be worshipped. They oversee religious ceremonies, maintain sacred traditions, and regulate access to divine worship. Worship outside an authorized ANK is forbidden.
```

```
Date: 2026-11-27 09:57
Author's note: bosses should not be ever in the border or connectors
```

```
Date: 2026-11-28 20:34
Author's note: whith the amount of text, quest, and thing in the game console is a little clutter. i think we need to simplify some details, for example when the quest is completed just show something l in the same like indicate go to report.  easu as tjat. ideas [[wt?
```

```
Date: 2026-11-29 09:16
Author's note: we need to put a cooldown for quest over the same subjects
```


## Archived by dev 2026-12-01 (speed buttons, wanted post, faith spacing, stats cleanup)
```
Date: 2026-11-27 08:10
Author's note: i need a 100 and 1000 speed buttons, so in total at least 4 1, 10, 100, 1000
```

```
Date: 2026-11-29 11:09
Author's note: wanted post need to be located some pixels above current location to give the ilusion they are away from the wizard not in his way. we can use the road to have a better idea, top part of the road should be good.
```

(from the note 2026-11-27 09:45)
in faith scroll remove the space betwen belif and the next subtitle it is to large

(from the note 2026-11-27 09:49)
in enemies turned into animals split that
Enemies polimorphed in chicken and sheep if we add another one keep that in track
split faith stats from gold stats
favorite zone will be alwas prairie it is the largest region, so we can remove it from the stats scroll

## Archived by dev 2026-12-01 (reload bug)
```
Date: 2026-11-26 06:56
Author's note: investigate, after reload some buttons do not react, faith and achievments, the other 4 work perfect, after i clic one of the working ones the faith and arhciment work again.

it is happening after all game reload

Dev study (2026-12-01, code only, nothing run): handlers in main.js and the disable/enable swap in scrolls.js look fine, so the likely cause is something covering btn1/btn2 until the next layout (a click on another button runs responsiveLayout). Check after a reload, in the console: `const r=btn1.getBoundingClientRect(); document.elementsFromPoint(r.x+r.width/2,r.y+r.height/2).map(e=>e.id||e.className)` and `btn1.onclick`. A covering element means a layout/overlay bug (suspects: hotspotLayer spots sized before the first layout, the dev bar); a null onclick means the enable/disable swap.
```
Cause: #scroll had no z-index until the first scroll was closed, so its invisible roll (#scrollBackUp, z-index 2) sat over btn1/btn2 above #main (z-index 1). Fixed with #scroll { z-index: 0 } in index.html.

## Archived by dev 2026-12-01 (quest, revive and dice stats; rainbow; Lost belief)
```
Date: 2026-11-27 08:06
Author's note: in one play test the wizard found rainbow boss without finding all the spectra, somehting is wrong there
```

```
Date: 2026-11-27 10:23
Author's note: I see in belif that we have a lost category. review this what is the argument of that?
```

```
Date: 2026-11-27 09:49
Author's note: more stats, 
casa dados per regions, how many games won, lose, tie
```

(from the note 2026-11-27 09:45) related with quest, by kind and failed, canceled, and sucessed

(from the note 2026-11-27 09:45) revive stats, by good by  carabans, etc
Answers: the Rainbow could be picked as the Tundra's zone boss at random before the seven spectra fell; now it is left out of the boss pool (fights and wanted quests) until all seven are dead. 'Lost' is not a belief level: chapter X sets state.player.beliefLost (belief stops moving, he is an Atheist for good, the invisible hand works weaker), shown as Lost on the Faith scroll (docs/plans/for_implementation_faith.md section 9).

```
Date: 2026-11-26 06:53
Author's note: problem with the dialogs

npc bublle with tfake text
wizard, yes or no my recommendation is to have a buble empty and put fake text or ok or reject on top to avoid problems of flipped bubble texxt
end of the cojverstion
```

```
Date: 2026-11-27 08:09
Author's note: same shamman, while the wizard is down, the shammen enters walking right lto left, stop in usual npc spot and cast a spell natural healing spell, then leave walking, no dream is needed
```

```
Date: 2026-11-29 10:46
Author's note: for shamman reviver, i found good amount of shammans (named druid) in the original art, re use them
```


```
Date: 2026-11-29 09:20
Author's note: i think we should only offer one quest ever per boss, collecting trophies again and again is weird. thoughts?
```


- 2026-11-24 | camping: wizard wakes where he slept and walks back | nights camped | -
2026-11-24 | desert inn: the wizard walks to the tent door in the first desert scene and goes in to rest | rests at the desert tent | -
2026-11-24 | healer cabin: revived in a cabin near where he fell (four looks: wild, Town, City, cave) | times revived by the cabin | -
2026-11-24 | fight on a crossing (about 1 in 10, wakes in the zone he was heading to) | crossing fights won, crossing fights lost | ACH? "Ambushed on the road" (Common)
2026-11-24 | spectra: seven secret spectra roam the Tundra, each appears once | spectra fallen | -
2026-11-24 | prism: a whispered quest, then a prism can turn up in a find | prisms found | ACH? "Light through a prism" (Rare)
2026-11-24 | underground inn in the Dunes: the wizard rests in the cave inn | nights rested at the Dunes inn | -
2026-11-24 | pier visit: the wizard walks to the pier end, stays a few seconds, walks back | pier visits | -

```
Date: 2026-11-29 10:01
Author's note: review how mercy shield is working on.

main idea:
1. raise shield,  (animation in revers, from no shield to full shield)
2. shield stays there, 
3. each attack will fade (probably css) the shield a litle bit until it disapears.  animation in normal sequence.
```


## Done 2026-12-01 (dev)
```
Date: 2026-11-27 08:07
Author's note: ghost of previews wizards need to float right to left to reach the fallen wizard. we dont  need to put the level of the died wizard., we need to animate that moment with a healing spell or something
```

```
Date: 2026-11-29 09:19
Author's note: when wizard has a trophy the  hunter walks first to the trophy wall, then the wizard.

when both are in place in the trophy room, it need to be clar the new trophy is added before wizard leaves. then walks away.
```

```
Date: 2026-11-29 09:22
Author's note: miracles are almost override other spells, i dont like that. miracles should be very good. i think we sould leave protective miracles for when the wizard is fully healed, and attack should only be when is final blow.
```

```
Date: 2026-11-29 09:48
Author's note: For history purposes, if there is the case that Midas will die before the actual part of the story, in the final blow rather than midas be defeated he teleport out of the scene and say i wil lsee you later, or something similar. like no this time. you know killing the maximum ruller of the world in a regular battle is not very epic
```

```
Date: 2026-11-29 11:06
Author's note: we need to introduce time regulation depending of the text we produce in a event, so people can read that properly (we can add setting to on or off this feature)
```


```
Date: 2026-11-27 09:45
Author's note: we need alot of stats, i am planning to create a agent monitor to keep this, indicate me whto to do.

stats for now:
belief, max time in a giving belif, 
```


- Trophy room (author, 2026-11-24): plaques at 75% (PLAQUE 24, SLOTS 15 in trophyWall.js: 20 would run past the 256 px wall), leaves by the hut's door (SAME_DOOR in render.js). The author could not see the room in his last test: if it still does not show, check the browser console for an unknown image name (el_poblado_cazadores_trofeos).

```
Date: 2026-11-27 10:09
Author's note: we need to implement in the secondary scrol the explaination of each iten in the inventory, asl be sure to add proofs for rare hunts
```


```
Date: 2026-11-28 20:12
Author's note: Trophies and proofs are not implemented well

The intended sequence is:
1. Before hunting: No trophy or proof in inventory.
2. Enemy defeated: The trophy/proof is added to the character's inventory. In one of the grid but with a different background color to identify they are temporary items
3. Returning to the Hunter's Guild: The character turns in the item.
4. After reporting: The item disappears from inventory, and the quest is completed.

take advantage of this to make secondary scrolls to explain details about the objets in the inventory.
```


```
Date: 2026-11-29 10:11
Author's note: chest that appears randomly not only contain gold, also contain secrets
```

```
Date: 2026-11-26 00:59
Author's note: still is the bug that when the wizard finished the walk in a connection the following scene he just appears in the next one rather than walk into that one
```
```
Date: 2026-11-26 01:25
Author's note: the wizar is teleporting from the pier to the actuall town. no passing by the wooden bridge, so connection to connection is no working well
```


```
Date: 2026-11-29 10:55
Author's note: strangers need to walk into the scene, and walk out the scene. i dont want characters appearing without enterinng or leaving animations.
```
```
Game test
Wizard: level 137, HP 1608 / 2954, gold 104747, faith 293693
Zone: Prairie, stage 2
On the scene: nothing
Speed x10000
Date: 2026-11-27 09:58
Author's note: some times the stats in the xp box do not fix well, we need to design a way to improve it [[wt
```

```
Date: 2026-11-26 09:50
Author's note: we need to rutn lamina2 into a conector with a new volcan scene that shows the entrance, very similar to the mine (it is the same entrnce)
```

## Taller scenes (author loved the tests, 2026-11-25; not now)
Tests in the review drop (places/ext15/): five 384x96 expansions (1.5x), a forest mock with wizard and elf, and two tall scenes at the same width, double height: la_tundra_tall.png and la_ciudad_tall.png (an old experiment, now superseded by the 256x96 scenes). Future: redraw scenes taller (same width), new top half as real scenery. Open points: mountains in the tundra are flat and unoutlined (draw an outlined option); town roof is one straight ridge (try a stepped roofline or a gable, bigger towers, flags); forest and tundra tree tops are the artist's own design; the fight positions in the mock were a guess (ask dev for the wizard and enemy x,y and scale before the real mock). Needs a dev change before any wiring: scene height is 64 everywhere (layout, canvases, walk line row 28).
Author's idea behind it: double the height of the scene viewer in the game (an experiment that became the 256x96 scenes), so every scene gets a taller picture. Dev job first (scene canvases, marco height, walk line, sprite anchors, console height on phones), then the artist redraws scenes taller one region at a time. Design call for thinker: which scenes first, and whether old 64-row scenes are padded.



- City roofs (author, 2026-11-25): approved, all three styles kept and mixed. Batch of 7 tall scenes in the review drop places/tall/roofs/ (la_ciudad1 in style b, 2, 3, 4, 5, _altar, _estatua) waiting for dev to copy them into img/places/tall/tall_la_ciudad*.png. Method: upper floor moved down 4 rows, roofs redrawn above it, bottom 64 rows and the side walls in 3 and 4 untouched; casadados and taberna are interiors (no change). Script kept at C:/tmp/art/batch.py.
- las_dunas4 stray pixels removed (tall and regular) in the review drop, 2026-11-25.

- Scene spells and overlays at 96 rows (author, 2026-12-01): the artist will redo the 39 scene_* strips (256 x 64 -> 256 x 96 per frame) and the 15 overlays (256x64 -> 256x96). When they arrive, adapt the code that keeps their 64-row shape in the lower rows (ui/bossAttacks.js line 35 `pjCanvas` comment, ui/entrances.js 24-frame boss entrance, overlayCanvas sizing in layout.js) and the 256 x 64 comments in data/bossAttacks.js and data/overlays.js.
**To redo at 96 rows (not urgent):** the 39 scene spells (img/effects/scene/scene_*.png: today 256 x 64 per frame, redo as 256 x 96 per frame, same frame counts, keep the effect lined up with the old lower 64 rows and extend it upward) and the 15 overlays (img/places/overlays/overlay_*.png, 256 x 64 -> 256 x 96, front layer over the scene). Drop them in the review drop; dev adapts the code when they arrive.
- Travel graph (corrected 2026-11-24): the game DOES use it. travel.js picks moves()/destinations() from travelGraph.js, which reads the author's manual links (data/travelOverrides.js, set in Modes > Travel) and falls back to the typed strings of zones.js for a stage with no link; connector walks use connectorsBetween/reachesPoint. The generated graph (manualLinksOnly = 1: blank) only serves travelCost/route in the dev tools. Checked 2026-11-24: ladder_cueva4_mina2 is linked (la_Cueva2 and la_Mina2 move, la_Cueva4 far); the future_* points are no longer separate points, they are the stages el_Volcan6 (80,132) and la_Cueva6 (60,44), linked like any stage. The (130,120) volcano mouth must not link to the lava chamber (only through la_Mina2).
- Rainbow and the seven spectra (2026-11-24): all wired; only a browser test is left (author).
2026-11-24 | a direct hit of the god on a boss raises the wizard's belief | boss hits that raised belief | done 2026-12-01: belief.moment.bossHit shown on the faith stats page

## Faith meter: narrower window, bigger candle (author, 2026-12-01, for artist)
- Today the belief meter on the Faith scroll is a stone semicircle window, drawn on a 96 x 64 canvas: img/ui/faith/faith_meter_window.png (and _lost), faith_meter_glass_lit.png (the lit part that sweeps with belief) and the candle strips anim_faith_candle_<atheist|believer|devout|doubter|lost>.png (40 x 40 frames, 4 frames side by side). The little animated needle (faith_meter_marker.png) slides along the ring: the author likes it and it stays.
- Author's idea: make the window about 50% narrower and fill the freed space with a larger candle, so it reads more as a semicircular bar than a window with a candle in it.
- Please redraw window, window_lost, glass_lit and the five candle strips for that new proportion (tell dev the new canvas size and candle frame size, and where the ring centre and radius are, since the needle and the sweep mask use them). Keep the five candle looks and the 4-frame flicker. Drop everything in the review drop; the author checks it in the art console before dev wires it.

Done 2026-12-01 (dev): wired, lost window option A.

```
Date: 2026-11-29 20:57
Author's note: faith floating indicator is not something i liked a lot. I was planning that maybe try to make the window a little narrower, perhaps 50% that empty space can be filled by a larger candel. in this way more than a window, it will be a semicircular "bar"
(dev, 2026-12-01: the "floating indicator" is the animated tick on the meter ring, faith_meter_marker; it stays as it is. The narrower window with a larger candle needs new art (window, lit glass and candle strips are all drawn at 96x64 / 40x40, scaled in whole steps in src/ui/statsPages.js beliefMeter), so it waits for the artist; no code change now.)
```

```
Date: 2026-11-29 10:50
Author's note: divine orders is not working in the way we have them. we need to make icons that are self explainatory so we dont need text. i put some examples in the review forlder, we need to adapt them to have our art to use them they can be in the same rock style buttons.
```

- Divine orders icon-only (author, 2026-12-01): when the artist hands over the new rock buttons (picture, no text) in the review drop, wire them in src/quests.js scrollHtml (orderBtn, ORDER_ICONS, ORDER_NAMES) and index.html .orderBtn: drop the <span> label, keep the names as the button title/aria-label, the buttons become small squares (aspect 1/1, three in a row, not stretched wide).

- Quest bubble with scrolls (author, 2026-12-01): when the artist hands over bubble_scroll_<kind> in the review drop, showBubble('quest') in src/ui/render.js takes the kind of the offered quest (run.questOffer.q, use cardKey in src/quests.js) and draws bubble_scroll_<kind> (fall back to bubble_quest). Mind the flip logic (the empty-body trick for NPCs on the left): the scroll must not be drawn mirrored, so keep the scroll as a separate overlay from the bubble body or ask the artist for a body with the scroll centred (symmetrical in the flip). Replaces the "wanted post card" idea from the same day.

- **Quest bubble shows a scroll, not fake text (author via dev, 2026-12-01)**: the bubble over a notice board, wanted post or stranger (img/story/bubble_quest.png, 26x20, drawn at showBubble in src/ui/render.js) now holds grey squiggle lines that pretend to be words. Replace the lines with a tiny scroll picture, by the kind of job on offer. The author's scrolls in wizardidle-review/ToAddToInspire/ (Scroll0001.PNG to Scroll0088.PNG, 32x32, example Scroll0001) are only inspiration: they are too big for the bubble (the free inside is about 16x9), so redraw them tiny in the game's style, or make the bubble taller if that reads better (tell dev the new size). Search the 88 for ones that already say the kind (a sword or skull for a hunt, a box for a parcel, an eye or footprint for a place to see, an ankh for a shrine) and adapt; draw the rest. Kinds: hunt (rare and boss may share, a boss with a skull), parcel, explore, study, shrine/pilgrimage/hidden, seek work, and a plain scroll for the rest. Files bubble_scroll_<kind>.png (empty bubble plus scroll, not flipped), 26x20 or the new size. Options first in the art console.
- **The ghost rescuer** (done, option c2 on dev-repo, img/story/rescuer_ghost.png): the same wizard sprite with the torso down changed into a ghost's wispy tail, translucent. Not a skeleton or a spectre.
- Trophy room (author picked B, 2026-11-24), built and UNTESTED in a browser: src/ui/trophyWall.js (slots, plaques on the props canvas), events.js guildReport steps 3 to 6, dev test Quests > Trophy room. Check how many 32 px plaques fit and the zigzag (ROW_Y 2/14, slotAt); the leave walk goes off the right edge (the room has no door). The 18 rare proofs (style C) wait in the review drop for approval; no wiring yet.

- **Tower B2 stair scene (author via dev, 2026-12-02)**: every Tower floor now has a stair scene (la_torre_escalera_g, _1 to _6, _b1, _b2) showing the shared la_torre_escalera picture (f7 has its own landing, la_torre_escalera_cima). B2 needs NEW art, file la_torre_escalera_b2, 256x96: the stair does not go below that point, so the spiral ends at the bottom (no flight down, no dark arch down at the left); the way back up only. Until it arrives B2 shows the shared picture (FILE_OF in src/media.js).

- Swamp scene with a sewer mouth (art note, 2026-12-02): done, closed and open gate pictures wired as mouth_pantano_cisterna, secret route swamp_cistern.

```
Date: 2026-12-03
Author's note: for @dev, filling scenes (dynamic scenes, see docs/plans/SCENES.md "Kickoff decisions"): engine first with placeholder art, first trip city to the bridge. Composed from parts, seed per wizard, events as in exploring, count from travelGraph.dynamicScenes.
```

```
Date: 2026-12-03 (artist, author's order while away)
Wire filling art for el_Bosque, el_Desierto, las_Dunas, el_Pantano, la_Tundra, el_Poblado, la_Ciudad, la_playa, el_Duenon, el_Volcan, la_Cueva, la_Gruta, la_Mina, el_Heidan from the review drop (filling/<folder>/, prefix per region). Each one has 4 road floors, 4 off floors, back props and front props. The w/h/y/pool table and the key -> folder -> prefix list are in review filling/NOTES.md, so they map straight onto P(...) lines. Skip _sheet.png, it is a preview only. Layout: Mina road floors carry the rail track in rows 74-85. The City off floor is a paved square with a curb at rows 88-92. Not yet approved by the author: he reviews in Art mode first (floor_1 + _sheet per region).
```
```
Date: 2026-11-29 20:52
Author's note: looking the game in dev, it is nice to see the route wizard is taking to arrive to the place where is the quest, we need to improve, if it is known location we can mark with a X, like pirate map, and the dotted line from node to not but smooth, (Catmull–Rom spline algoritm or similar)
```
## Blink (short teleport) effect, to hop obstacles on the walk line (dev, 2026-12-03, author's order)

What it is for: the author is marking scenes that have an obstacle on the walk line (shaft, firepit, tables; Hotspots tool, kind walk_obstacle). Later the wizard, at about level 100, casts a Blink to hop one: he vanishes where he stands and reappears a short way ahead, on the walk line, past the obstacle. Dev builds the movement; the art is only the effect.

What dev needs from artist (strips, one row of frames, transparent PNG, img/effects/fx/, dropped in the review drop first):
1. fx_blink_out: the wizard dissolving at the start spot (arcane, the same palette family as the fx_portal_* strips so it reads as magic, not as a monster portal).
2. fx_blink_in: the same effect run in reverse at the landing spot (re-forming). Can be the same frames if the artist prefers; say so.
Suggested size: 64 wide x 64 tall frames (wizard is about 32 tall, feet at the bottom centre of the frame, so the burst has room around him), 6 to 8 frames each. The artist may pick another size: tell dev the frame size and dev reads it. Tier look (the wizard's tiers) is NOT needed: the effect hides him.
Decided by the author (2026-12-03): no jump, he is a wizard, so every obstacle is hopped with the Blink. The colour is the arcane school's (the colour of the arcane spells in img/effects/spells/). No cast pose: he casts while walking, so the Blink must be quick (short strips, the lower end of 6 to 8 frames) and flow with the walk, with no stop before or after: the out burst plays as his steps carry him on, the in burst already at the landing spot.
- Blink (no jump, author 2026-12-03; arcane colour, cast while walking, quick and continuous; art requested): about level 100 short teleports to hop obstacles and reach other scenes). Floor shaft of the ladder mine side may sit on the walk line.

```
Date: 2026-11-26 00:56
Author's note: we need to convert the intersection into a conection. he appears in the middle when is comming from tundra vulcan or tower, and walk left to the city or right to the town
```
(done 2026-12-03: the crossroads is la_Pradera9, a gate-style fade in the middle toward Tundra, Tower and Volcano; new art asked of the artist)

## For artist: redraw la_pradera9, the crossroads, 3 alternatives (author + dev, 2026-12-03)

la_pradera9 (img/places/la_pradera/la_pradera9.png) is the crossroads where the roads of the Tundra, the Tower and the Volcano meet the road to the City (left) and the Town (right). Going to the Tundra, Tower or Volcano the wizard now walks to the middle of the road and the scene fades, like a gate; coming from them he appears in the middle. The author wants NEW ART:
- **Draw THREE alternatives** (256 x 96, walk line row 92) named la_pradera9_a.png, _b.png, _c.png in the review drop under places/la_pradera/. The author picks one; dev wires it.
- **Landscape:** the background is not mountains and not green meadow: the far land beyond the crossroads is the frozen Tundra (flat snowfield, drifts, bare frosted trees, pale cold sky; see img/places/la_tundra/ for the style); the near road can stay the same pebbled road.
- **The Tower has a very specific style** (img/places/la_torre/la_torre_exterior.png: dark stone, purple and gold lights, ivy), so each option mixes it in differently: (a) the Tower far in the background above the snow, with the road leading to it, (b) a signpost in the Tower's stone with a violet lantern at the fork, (c) a stone waymarker arch in the Tower's style over the road.
- Keep the middle (x about 128 to 170) clear and open: he stops and fades there. Hotspot exits (tower, tundra, city) are in src/data/hotspots.js at x 149 (tower, tundra) and 103 (city); keep those things where they are or tell dev the new spots.

(done 2026-12-03: the author dropped the three options; dev composed la_pradera9 with mountains and the full Tower (la_torre_full scaled) far in the middle)

```
Date: 2026-11-27 10:22
Author's note: we need to have a copy of the trophy wall in the hunters wall in some scroll. perhaps in achivements? perhaps in bestiary. or perhaps in quests? i think quest can be better,
```
```
Date: 2026-11-27 09:55
Author's note: we need to add quest givers in the books the wizard sometimes study, those are mostly related with statues
```
## Next for dev: connectors as scenes (2026-11-20, updated)
Built and committed, all untested in a browser (no node in the dev session): bridges, stairs, cave and mine mouths, the ladder, enter_mine_S (a guess: the tunnel behind mouth_dunas_mina's underground side), and the pier (dead end, 3 s stop, back left). Code: src/data/connectors.js (scenes, mouth and ladder opening x read off the art, pier steps), travel.js (crossing, connectorTests, visitPier), render.walkAcross (steps: dir, start, end, fade, pause), travelGraph.connectorsBetween / reachesPoint. Connectors play only on trips that change zone. Dev panel > Connectors forces any walk (ends the running event first).
- 2026-11-20: the walk stopping on connector scenes (wizard gone) is fixed (map dot lookup threw); bridge and mouth walks verified in headless Edge (a temp page importing render.js, hasFocus forced true). The author can only test in the dev panel, so check the rest there.
- First: the author tests every walk in the dev panel's Connectors list and real trips (Poblado to Pradera over the bridge, Desierto to Heidan stairs, Dunas to the south mine, Cueva4 to Mina2 ladder): check openings (mouthDoors), mirrored east-to-west strip, fade timing, wizard standing place after arrival, the pier visit (config.balance.pPier 0.08, PIER_STAY_MS 3000, placeholders).
- Connector scenes as scenes (2026-11-20): registry done (connectorSceneInfo: point, label, n of m; map dot, map title, console line). Author also asked for 'events inside' and 'each scene a stage entry': NOT done. Stage entries in places{} would be read as stages by the pathfinder (reachesPoint skips places[n]) and the Travel tool, so they need a design first; events inside needs the thinker (chance, how long a scene lasts, which zone's enemies, mirrored cast).
- Fights inside connector scenes: not done. When a fight happens in a mirrored (east to west) scene, mirror the wizard cast, spells, scene spells, enemy entrance and attacks only (never the art); a flag like ui.facing read by those. Start small, extend if it looks good. Open: do enemies appear in connector scenes at all, and how long a scene lasts.
- Still open from the author: bridge halves shown as neighbours with no gap (done by order, no joined wide scene); exit markers drawn per connector pair; enter_mine_S placement.

```
Date: 2026-12-04 21:40
Author's note: Room names in the Tower map need to be restored. onlyin the castle they are not good.

also conguent with the story, he lived in the tower, he knows well the area
```


```
Date: 2026-12-04 21:41
Author's note: top of portal towers are only for traveling orinspecting thearea, no for geting enemies, open boxes, etc.
```


```
Date: 2026-12-04 21:41
Author's note: -
```

(done 2026-12-05: tower map names back; portal tops explore only, no fights or finds)

## Dev notes handled 2026-12-08 (fx crash, carretilla prop, weaken number, old man idle)
```
Date: 2026-12-05 06:43
Author's note: found this error

2rescuers.js:144 Uncaught ReferenceError: fx is not defined
    at fall (rescuers.js:144:16)
    at rescueScene (rescuers.js:121:5)
    at Object.fn (combat.js:313:22)
    at tick (loop.js:117:19)
```
```
Date: 2026-12-05 06:45
Author's note: carretilla prop in some scenes are ugly it is just stamp in the wall, i think we can remove it as prop
```
```
Game test
Wizard: level 209, HP 2351 / 4702, gold 288129, faith 40686
Zone: Tower, stage 22
On the scene: nothing
Speed x1
Date: 2026-12-05 06:48
Author's note: Uncaught ReferenceError: fx is not defined
    at fall (rescuers.js:144:16)
    at rescueScene (rescuers.js:121:5)
    at Object.fn (combat.js:313:22)
    at tick (loop.js:117:19)
```
```
Game test
Wizard: level 212, HP 4776 / 4776, gold 312098, faith 183
Zone: Town, stage 4
On the scene: nothing
Speed x1
Date: 2026-12-05 06:55
Author's note: weaking enemy in silent hand moment give a werd TEXT - Number, not sure what is that number i thing enemy health, but that is not elevant here
```
```
Date: 2026-12-05 08:43
Author's note: old man in the dunes inn should not have idle animation
```

## Dev notes handled 2026-12-08 (second low-effort pass)
```
Date: 2026-12-02 21:32
Author's note: deset quests bubble text is not next to the innkeeper,
also there are some moments in which the bubble do not disapear, stay there
```
```
Date: 2026-12-05 07:05
Author's note: when wizar is exploring a place in look for a specific rare, the console should indicate that so player do no think it is a bug that the wizard is walking in loops
```
```
Date: 2026-12-05 07:15
Author's note: in all wizards achievments, we dont need to repeat each achiements, just ignore them if they are already in the list,
```
```
Date: 2026-12-05 19:20
Author's note: add perhaps legend in the map below the map and make the text of the region a little bit larger
```
```
Date: 2026-12-06 09:40
Author's note: map name should be larger and also the legend only need to show what is in the map at the moment, if not exact target, no needed to show

Abefore the Quest we put active quest or something
```
```
Date: 2026-12-07 06:56
Author's note: we need to  add a secret counter in the Wizard subsection.

and for easy track we can add a identifier in the code for secrets
```
```
Date: 2026-12-07 07:06
Author's note: in inns when the wizard rejects (perhaps also when accepst) quest and he want to sleep the bubble stais there until wizard wakes up
```

```
Date: 2026-11-27 09:57
Author's note: we can create a main quest line, that is for thinker, it can be related with the main story never cancellable it can be in another part below Divine orders, can be something called Fate path or something similar. [[wt need to be involved
```


```
Date: 2026-11-29 09:15
Author's note: other activities or events to implement are:

The wandering merchant – Appears randomly, selling unusual objects with unknown properties.

The wishing wells  – Make offerings for random blessings, curses, or nothing. outside the castle and in the city

The fairy circle – Enter a magical ring and risk losing time or encountering another realm. Thys may end into a boss fight of another zone if things goes wrong

The mysterious book – Decode passages to discover spells or hidden locations.
```


- Capricor trophy: art in img/objects/item_trophy_capricor.png and shown in the quest row; hung over the counter at x=222,y=-5 (author said 'on top of the table', 2026-11-24; the old note follows): the main hut wall (el_poblado_cazadores.png) has no free 32 px spot (wall only 22 px tall, rows 9-30, full of posters). Artist's closest spots: x=222,y=-5 (covers the right poster) or x=179,y=-5 (covers the first poster); or the artist redraws the scene without a poster. Waiting for the author's pick; the hanging also needs state.trophies to carry the capricor (trophyBoss only knows bosses).

(11, part) QUESTS.md cap 3 / stale CHANGELOG bullet: plan already archived, bullet gone.

```
Date: 2026-11-27 09:50
Author's note: there are things that are not being control byt the main look, for example dreams, entrance animations. I think we should keep everythign under the same loop right?
```

(answered by dev 2026-12-08: loop.js is the one setInterval with named clocks; entrance and walk animations in ui/render.js run on their own requestAnimationFrame loops and rescuers.js uses real-time setTimeout beats; dreams and entrances are not clocks in loop.js.)

```
Date: 2026-12-05 06:56
Author's note: is this warning in our console good or bad
[Violation] Forced reflow while executing JavaScript took 32ms
```

```
Date: 2026-12-05 07:09
Author's note: is this a bad warning in our console?

[Intervention] Images loaded lazily and replaced with placeholders. Load events are deferred. See https://go.microsoft.com/fwlink/?linkid=2048113
```

```
Date: 2026-12-06 19:06
Author's note: the quest tesxt do not follow the pattern or other console lines, thye include semicolor and some of the do not start with his name
```

(answered by dev 2026-12-08: both console warnings are harmless browser notices; quest console lines now have no semicolons and start with the wizard's name.)

```
Date: 2026-12-06 15:19
Author's note: priority development: main quest
```

```
Date: 2026-12-06 15:19
Author's note: priority development: main quest
```

(merged into one ideas.md line 2026-12-08)

```
Date: 2026-11-29 16:59
Author's note: -
```


```
Date: 2026-12-05 06:55
Author's note: nudges need to be more clear and flashy, they are very subtle now and I dont like it
```

```
Date: 2026-12-06 13:05
Author's note: we need to improve the quest executions,  explorations need to show related text with thecurrent quests
```

```
Date: 2026-12-07 06:50
Author's note: when he left a region, sometimes need topass multipl efilling scenes, we need to arrange that to indicate the leaving whe n is really leaving or simple want to leave xxx area
```



## Open bug (dev, 2026-12-04): the portal tower scenarios do not make him go up
Dev panel scenarios 'Portal tower: <place>, awake/asleep' (src/dev/portalWalk.js, tests.js portalWalk): the author reports he never goes up from the base to the top. Checked by reading, not run: the base-top links exist in travel.json (la_Ciudad6|la_Ciudad7, el_Bosque6|el_Bosque7, ...), the walk needs no door hotspot (without an exit mark he walks off the right edge), run.walkPick returns the top from moves(base). Not yet explained. Also: the Forest, Desert and Swamp bases are linked to other zones, so canLeave in events.js exploreOn lets them leave the zone instead of going up (walkPick gets the destinations list and returns null). Next: the author sends the console lines ('scene ...', '[dev]', red errors) of the City awake scenario and what he sees; then trace run.walkPick / moves(la_Ciudad6) in the browser.


```
Date: 2026-12-04 21:33
Author's note: gravedigger apparetnly is not working well
```
(removed 2026-12-08: the author will investigate the gravedigger himself.)
- Trophy achievement (author, 2026-11-24), TO BUILD: instead of a bestiary page, a multi-level achievement 'bosses hunted' (levels at 1, 5, 10 and so on; the existing achievements are single-level, with art layers frame, picture and a tier seal per data/rarity.js, so levels need a design for seals and odds). Tapping it opens a secondary scroll like the quest info card (data-card / ui.questInfo pattern in quests.js and ui/scrolls.js) showing every trophy he has hung. Needs a persistent list of hunted bosses (state, e.g. state.trophies, set in quests.js complete() when the hunt has a trophy) and the guild trophy-room scene (art asked). Rares: no trophy, a small container per enemy type as proof (art asked); they stay out of this achievement unless the author says otherwise.

## Thinker inbox, done 2026-12-08: gravedigger sin push
```
Date: 2026-12-08
Author's note (from dev): the gravedigger rescuer must be fully implemented by now. Dev needs your design for his sin push: what it is, how long it lasts, how he leaves the sin, the reward, and who it affects. Please decide with the author (options) so dev can build it.
```
Done: the taint is the light form of sin (built 2026-12-04); decisions of 2026-12-08 in plans/for_implementation_faith.md; Cleanse order brief in dev-notes.md.
- Gravedigger, last part (thinker 2026-12-08, author approved; decisions in docs/plans/for_implementation_faith.md, 2026-12-08): the taint IS the gravedigger's sin push, as the light form of being in sin. Build: (1) the divine order "cleanse a cursed place" (kill corrupted foes there; the icon is already in img/ui/faith): when he finishes it, the place is cleansed and `cleanseTaint("order")` clears his taint. While he is tainted, the order's kills give no faith (the taint's rule, unchanged). (2) The taint never sets `state.player.inSin` and takes no faith per kill; the faith loss per kill stays with the full story sin. (3) It touches only the wizard. No reward for now (postponed). Length and strength stay placeholders until the author plays. Report any new achievement idea to the author. Built this session, all UNTESTED in a browser: rescue as a scene (src/rescuers.js rescueScene: fade, dream, wake at x=32; camp overlay and folk in src/ui/camp.js; dev tests Faith > Rescue scene), caravan relocation to open zones, story rescuers (staff VI-VII, Last Escape X, reforged staff XI) and the chapter X belief lock, the tall Wrath (sword a, pillar b; spell canvas grows upward), the viewer ALWAYS tall (no setting; scenes without tall art show black above; 67 zone scenes, 28 connector scenes and casadados need tall art, list in the review drop tall_todo.txt, waiting for the author's order), the quest bubble mark unmirrored, the faith line after a fall. Next: the author's three connector notes (intersection as a connection, walk into the next scene after a connection, pier teleporting to town skipping the bridge), a browser test pass, chapter VIII death scene, Last Escape burn counter.

- Wizard status icons (author, 2026-12-08), TO BUILD: the XP box shows the wizard's statuses (poisoned, tainted by the gravedigger, and later others) as small 20x20 icons. They show on the HUD in the small windows and also when the scroll is open. First collect the statuses that exist in code (taint in src/taint.js, poison in bossEffects.js and the spells, plus any other timed effect), give them one shared list (id, icon, hover text, "is it on now"), then draw it in both places. Icons: the artist has the matching note in docs/art-notes.md; until they land, use a coloured dot stand-in. Stats rule: count each status gained (`status.<id>`) if not already counted.

- Wizard status icons (2026-12-08): BUILT with dot stand-ins (src/statuses.js). Waiting for the artist's icons: copy them as img/ui/status_<id>.png (ids taint, poison, stone, charm, frozen, shaken) and add each id to HAS_ICON in src/statuses.js. Untested in a browser; the layout under the plate (statusIcons in layout.js) needs an eye on phone and compact layouts.
Author's note (from dev): we need 20x20 status icons for the wizard, shown in the XP box on the HUD and in the open scroll. Draw one per status: poisoned, tainted (the gravedigger's grave dust), and any other timed effect the wizard can suffer (burning, frozen, slowed, weakened, cursed, blinded...). Show a few options first; the author picks. Each must read at 20x20 and stand out on the XP box.

- Relics (author, 2026-12-08), TO BUILD after the art lands (artist drawing 12 in style C: 10 stat relics + crosier shard + letter, files item_relic_<id>.png and prop_relic_<id>.png; list in art-notes.md): permanent bonus like a status found, larger than a statue visit (about +5 steps of one stat; placeholder). WHERE FOUND (author's answer): (1) quests give them, always one the wizard does not have yet; (2) chests (loot event) very very rarely; (3) bosses, a rare drop. Open for dev to decide with the author later: worn all at once or slots, inventory page, how the scene prop shows. Stats rule applies (relics found per id, from which source).
- Faith relics (author, 2026-12-08): the psalm is dropped from the relics; the rest (medallion, crosier shard, letter) need ART from the artist before dev wires them.


## Cut from dev-notes.md 2026-12-08: console narrative proposal (planned in docs/plans/JOURNAL.md)

```
Date: 2026-12-06 19:39
Author's note: consider this console text prooosal and tell me how difficult, challenging and destructive this is

# Console Narrative System

The goal is to make the game console feel more like an expedition chronicle while preserving the existing independent message-generation architecture.

Three complementary approaches:

### 1. Implicit Subject
Keep third-person narration but remove repetitive references to the wizard's name.

Instead of:
- "Hazum sees a shrine."
- "Hazum walks on."
- "Hazum reaches the Castle."

Use:
- "Hazum sees a shrine."
- "Walks on."
- "Reaches the Castle."

The reader understands that consecutive actions belong to the same character.

### 2. Selective Character Naming
Use the wizard's name only when it adds context or importance.

- Routine actions: omit the name.
- Important discoveries and events: optionally include the name.
- Enemies, NPCs, and other characters: explicitly identify the subject.

This maintains narrative clarity and distinguishes the wizard from other characters.

### 3. Journal / Chronicle Style
Transform independent system messages into short, literary journal entries.

Instead of:
- "Hazum takes the bag and finds 568 coins."
- "Hazum sees another bag."
- "Hazum is searching..."

Use:
- "A forgotten bag yields 568 coins."
- "Another bag lies nearby."
- "A closer search begins."

**Implementation requirements:**
- Messages are generated independently by different game systems.
- Do not introduce message buffering, sequencing dependencies, or shared narrative state.
- Use a centralized formatting layer inside the existing `print()` function.
- Recognize existing messages through patterns and transform them into journal-style alternatives.
- Preserve unmatched messages unchanged.
- Keep the original message-generation mechanisms functional.

The three approaches can coexist. The journal style is the primary narrative direction, while implicit subjects and selective naming provide consistency and clarity.
```

```
Date: 2026-12-08
From thinker: journal style for the console. APPROVED 2026-12-08, build it.
Plan: docs/plans/JOURNAL.md (the author's 2026-12-06 console proposal is archived).
One pure rewrite step at the top of print(), before the reading-time count and the divine hold. One line in, one line out, no memory of earlier lines. 15 first-pass patterns with random variants. Unmatched lines pass through unchanged. DEV-only counter of name-led lines that matched no rule. The texts mode preview goes through the same step.
Decisions are in the plan (no memory, chronicler voice, 15 journey/fight patterns, Settings switch on by default).
Also (any time): game.js ~101 "while the god looked away" should be "while you looked away" (2026-11-25 divine-words decision). Source grammar slips are listed in the plan under "Not part of this plan".
```

## Etymos notes moved into docs/plans/ETYMOS.md (thinker, 2026-12-08)

From thinker-notes:

```
Etymos, the elemental boss: minibosses and a secret bestiary (author, 2026-11-19)
Reference sprites: ../wizardidle-old-ideas/unorganzed_sprites/Sprites/Tiles Gervais/_explored/enemies/elementals/ (ElementalAir, ElementalEarth, ElementalVoid, ElementalWater: elemental creatures; one of them, the void one, is our current boss Etymos, img/bosses/etymos).
Idea: develop a plot around it. When the wizard kills Etymos, he is replaced in later encounters by six minibosses, one per colour Etymos has now: air, fire, poison, water, ice, gold. Killing all six at least once gives a very rare achievement; killing each one gives its own achievement too. The minibosses live in a secret section of the bestiary.
Please turn this into a plan with options (why Etymos breaks into six, where and how often the minibosses appear, their attacks and sprites, the achievement tiers (src/data/rarity.js), how the secret bestiary section shows up); dev and artist wait for the author's OK.
```

From art-notes (Etymos boss, unorganized_sprites/etymos):

```
Date: 2026-11-22 13:53
Author's note: checking other details about etymos boss, i decided to keep the scences (la_escencia) without altearteion, here are some intereting ideas for the animation and destruction of etymos, check pleas in unorganzied_sprites/etymos the new files i put there.
- elemental boss sprite atlas can be a nice minibosses sprites,   think second row is my favorited, they shows etymos broken rather thatn full.
- idea of etymos destruction is the concept step by step, creating an animation for that would be nice
- This is a nice text idea for console, achivement, or other that fit: "The boss was never one being. It was a prison containing six elemental fragments. Defeating it releases them back into the world."
- I know in the atlas there are two purpules and two green, for this purpos, only arcane and toxic or poison, ignore the plant green like nature.
```

From dev-notes (quest trophy rules, Etymos clause): etymos hunt = quest given but no trophy, he returns to the guild to report what happened (miniboss hunts may be offered later).

- Tower portals (author, 2026-12-04; skeleton built, off until art): five towers (City, Swamp bridge, Forest by the spring bridge, Desert, Heidan), each a normal base scene and a top scene (tower option B, art with the artist). They start OFF: he walks up, watches, pauses and walks back (dead end). With full Tower access a quest per portal switches it on; a portal always leads to the Tower's portal room (la_Torre22) and he walks to the next one from there; portals are in the travel graph and the optimal path. Built: src/data/portals.js (stage names provisional, ready false), portal routes in data/secretRoutes.js, `activatePortal`/`deadEndAt` in secretRoutes.js (dev panel > Quests > Learn secret route: portal_*), no filling scenes on a portal hop (travelGraph fillingsOnLeg). Author, 2026-12-04: the portal tower is ALWAYS open to him (from the base he can walk on out of the scene or go up and explore the top; the portal stays off for most of the story, shown as the empty arch: art portal_<place>_top_off); only WAKING a portal waits for full Tower access (opensAt, placeholder Midas dead, 140). Stages in (2026-12-04): la_Ciudad6/7, el_Pantano8/9, el_Bosque6/7, el_Desierto6/7, el_Heidan12/13 (base/top) at provisional spots, only linked base-top: the author moves and links them in the travel console (the base also needs its walk door to the top). The portal room is layered (src/portalRoom.js, art la_torre_portales_off/_on_<place>/_on_palantir): each portal and the palantir wake alone. Still open: the quest of each portal; the exact level of 'full Tower access'; real stages for base/top (zones.js, travel graph anchors) and the base-top and room-portal links in the travel console once the art is in; the portal room's five coloured portals showing which are awake.
(handled 2026-12-08: portal quest built, door glow A wired)

- (art-notes, done 2026-12-08: drawn, in review drop places/borders/) Four border scenes (author, 2026-12-08): draw them like border_bosque_tundra, 256 x 96, drop in the review drop as border_<from>_<to>.png under places/borders. border_desierto_pradera (Desert left, Prairie right), border_pantano_tundra (Swamp left, Tundra right), border_pradera_tundra (Prairie left, Tundra right; it must be a ROAD, because it is only the way from the Prairie to the tower), border_torre_tundra (Tower left, Tundra right). Dev has registered the slots; wires the art once approved.

## Dev notes cut 2026-12-08 (borders linked, castle and tower done)

[] Border scenes (2026-12-01): borders in the game now: gruta_duenon, pradera_pantano (Prairie west), pantano_pradera (Prairie east, art flipped), pradera_dunas, cueva_mina_w and _e (all wired from the author's console marks; la_Pradera1 and la_Pradera8 are ordinary scenes). Bosque-Tundra: art in and registered (2026-12-04), to place and link in the travel console. Author 2026-12-08: Castillo-Pradera, Bosque-Poblado, Desierto-Poblado and Poblado-Pradera are indirect borders through the minimaps (Poblado, Castillo), so they get no border scene now. Desierto-Pradera, Pantano-Tundra, Pradera-Tundra (a road) and Torre-Tundra: art wired 2026-12-08, to place and link in the travel console (Castillo-Pantano is just a normal scene, el_Pantano6; Poblado, Ciudad, Castillo and Torre are in progress: minimaps and the full tower). For the author in the travel console: border_pantano_pradera still carries the old links of the former la_Pradera12 (bridge_swamp, la_playa1, la_Pradera3, el_Pantano3 far): it is not a bridge, so retarget them (it needs Pantano stages on its left and Prairie stages on its right); border_pradera_pantano and the others kept their old links too.
- Castle sub-map and gate (author, 2026-11-26; this merges the old 'City, Town, Castle sub maps will fix the shared gate points later' item; NOT linked yet): the castle, tower, city and town each get their own SUB-MAP later, when it makes sense. Castle split: outdoor = el_castillo1, el_castillo5; indoor = el_castillo2, 3, 4, el_castillo_altar, el_castillo_estatua. Gate connector (wired, commit 891de91): gate_castillo (outside, moat and drawbridge) and gate_castillo_in (inside, steps and braziers) in img/places/connectors/ plus tall_gate_castillo and tall_gate_castillo_in in img/places/tall/; gateDoors in data/connectors.js, arch at x 128; not on the travel graph. Gate walk, the author's pick: like a mouth (left to right on the outside scene, stops at the arch, fades out, fades in on the inside scene). Tall art for the castle scenes approved and wired (2026-11-26): tall_el_castillo1 (square towers and banners), 5 (round slate turrets), interiors 2 (treasury), 3 (throne room), 4 (kitchen), _altar (chapel), _estatua (grim vault); in img/places/tall and tallScenes. UPDATE 2026-12-04: nine new castle scenes are stages el_Castillo6-14 (data/castleRooms.js; art in img/places/el_castillo/); castle floor maps (castle_map_g/b1/t1, in img/ui; rooms are points on layers cg/cb1/ct1 in travel.json, labels in data/castleFloors.js) are in the travel console and on the map scroll (towerMap.js takes a building now); the author sets the edges in the console (fallback: the typed moves in zones.js). The climb to the watchtower (stairs_castillo_atalaya, el_castillo_escalera_este twice via the alias el_castillo_escalera_cima) and the east stair (stairs_castillo_este) are connector points of the graph. Still open: the gate (gate_castillo/_in), the stair (one stair scene, plain linked stage for now) and the entry rule (outside zones should reach only the front gate; el_Pantano6 only the back gate el_Castillo7) are for the travel console and a second pass; verdicts in travel.json still link all five old stages to el_Pantano6 and la_Pradera15.

## Art notes: ten explore scenes (done 2026-12-08, drawn and dropped for review)
- Ten new explore scenes (author, 2026-12-08): quests send the wizard to key places that have no scene yet. Draw each as a normal scene, 256 x 96, in the style of its zone's other scenes, named as the next free number of the zone, dropped in the review drop under places/<zone>/. The place is the whole point of the scene, so it must be easy to recognise:
  - la_ciudad8 the market square, loud and bright; la_ciudad9 the fountain in the middle, a nice place to rest (City).
  - el_poblado6 the round huts at dusk (Town).
  - la_gruta6 the hall of crystals hanging from the roof; la_gruta7 the still underground pool (Grotto).
  - el_bosque8 the clearing full of fireflies at night; el_bosque9 the oldest tree, as wide as a hut (Forest).
  - el_pantano10 the hidden walkway over the bog, keeping boots dry (Swamp).
  - las_dunas6 the dry well, with a story of its own (Dunes).
  - la_tundra6 the ice cave, blue as the sea (Tundra).
  Dev registers the stages and the quest spots once the art is approved.

- Map portal tower (author, 2026-12-08): the tiny tower that marks an open portal on the map scroll (drawn in code, src/ui/scrolls.js, 5 x 6 px: a brown base, "0 / 000 / 0 0", with a cross of the portal colour fading on top) is not nice. Draw the model of the mini tower for the map: 3 tests (different looks of a very tiny pixel tower, a few pixels wide and tall, in the brown ink of the typical map lines, with the start of the portal colour fading on top; draw them with the colour of one portal, and say which colours the others use), each as its own small PNG, plus ONE mockup that shows all the tests placed on the real map (img/ui, the ground map) at its game size so the author can compare them in place. Drop all in the review drop. Dev wires the one the author picks. Done 2026-12-08: tests map/map_tower_a/b/c.png + map_tower_mockup.png in the review drop.

## art-notes: Explore scenes, author's verdicts (2026-12-08) - done 2026-12-08, all to review drop
- Explore scenes, author's verdicts (2026-12-08), for artist. Fine as they are: la_ciudad8, la_ciudad9, la_gruta6, la_gruta7, el_pantano10 (looks like the bridge, but it stays), las_dunas6 (perfect). To do:
  - el_bosque8: remnants of trunks float on the left; clean them. Keep a note: this scene will change when day and night exist (night version of the clearing later).
  - el_bosque9: the grass is different from the other Forest scenes (match it) and the big tree overlaps other trees; polish both (also the hard-edged neighbour shadows you noted).
  - Two more wells, NOT related to the quest (only las_dunas6 is): one in the Town (el_poblado7) and one in the City (la_ciudad10), in the style of las_dunas6's well but each fitting its zone.
  - la_tundra6 (the ice cave) is nice but its entrance is not natural, and the cave needs an EXTERIOR mouth: draw the outside mouth of the ice cave as a connector pair like the other mouths (mouth_tundra_<inside>, plus its _under inside half; look at the names in img/places/connectors, e.g. mouth_tundra_volcan) and make the entrance natural. Also draw 3 scenes of the ice cave for variety in the Tundra (la_tundra7, la_tundra8, la_tundra9, different from each other and from la_tundra6), all 256 x 96.
  Drop everything in the review drop; keep the previous versions of the two Forest scenes in old-ideas as iterations.

## Dev notes cut 2026-12-08 (explore spots all have scenes)
- Quests round 2 (a): (a) explore spots: done by eye (17 spots now name a scene in SPOTS); the author checks them in play; spots with no matching scene yet (town huts: dropped, the spot is now the hunters' hut (stage el_Poblado6); forest clearing and oldest tree: wired; tundra ice cave: wired (mouth_tundra_hielo, la_Tundra7 to 9)) wait for scenes; 

## Dev notes done 2026-12-08
```
Date: 2026-11-22 09:47
Author's note: i was thinking in anothe mouth that conect the cave with la_Gruta3 to give other access to them, also we need a conector for praire/dunes to the Gruta, my idea with the Gruta, parhaps a big opening
```
```
Date: 2026-11-29 21:33
Author's note: the portals in the midas tower need to be on little towers in different locations (that facilitate the tranporatation)

I put an inspiration image for [[wa in our review folder: ("C:\Users\camayal\OneDrive\Documentos\GitHub\wizardidle-review\tower portal.jpg"

these need to be locked all the times, and only open whenever the store guides.

those will be normal scenes (base of the tower) and the top of the tower with the portal with an aerial view of the region around. for example one would be in the swamp, the base wil lbe surraounded by typical swamp landscape, but the top will be the cannopies of all those sawmp trees with the see in the far distance

tower must be located in the center of the scene
```
```
Date: 2026-12-04 21:38
Author's note: top of portal towers he appears in the stairs, then walk left untilr is on top of the portal and vanish similar to bosses vanish.

in the portal room, same happens, he vanishes in front of a given portal
```
```
Date: 2026-12-05 06:53
Author's note: portal towers scenes are not working as expected, in eed you to create a multiple questions questionary for me so we can identify and fix the problem. mostly is how the wizard is moving, walking and teleporting
```
```
Date: 2026-12-05 08:56
Author's note: map scroll is not working properly, it is not filling the width of the scroll and the title and subtitle is not keepiing the regualr size of other scrolls. I know map scroll is differnt because it has a zoomable map, but please check this to fix it.

title and subtitle need to be respecting the font size of other scrolls (and obvisly the accesibility option of changing the text sisze) and the map should utilize all the width of the scroll
```
```
Date: 2026-12-05 17:36
Author's note: for games like dice or tarot, i think when wizard walks to the right to the table, the left side can show a "magnificed version" of the table, and in that we can show the old big dice and also the tarot cards
```
```
Date: 2026-12-06 09:21
Author's note: when he visit each portal towwer he says something, the first he can say what is this and wonders if still works. he can say the only he new was in the city and he thought it was a monuments.

with each one we can add texk like another one,  this is the ## he has found, he wonders if htere is ome mechanism to use them.
```
```
Date: 2026-12-06 16:29
Author's note: not sure if i shared it with you but in games or others we need to create a subscene in the right side of the scene that showe a table depending on where the game is going on. and roll there dice.

this is also helpful for tarot
```
[] Border scenes (author, 2026-12-08): all linked. Castillo-Pradera, Bosque-Poblado, Desierto-Poblado and Poblado-Pradera are indirect borders through the minimaps, so they get no border scene.
- Gruta (2026-11-24): the Cave to la_Gruta3 mouth (mouth_gruta_cueva) and the big canyon entrance (mouth_dunas-pradera_gruta, front overlays; ground side joins la_Pradera13 and las_Dunas5, the inside joins la_Gruta1 and 2) are wired; untested in a browser. The author moves the map points in Travel mode if needed.

Dev note on the portal swap: in la_torre_portales (open and sealed, _off and the lit layers) the order is green Forest, amber Heidan, big purple Swamp, palantir, blue City, orange Desert. The purple arch is wider than the blue one, so it is a redraw, not a mirror; the exit spots in src/data/hotspots.js follow once the art is in.
- 2026-12-08 art: big dice for the other two tables. Poblado = wood, Desierto = bone (the City keeps the current d1..d6). 20x20 each, six per style, named dice_big_poblado_1..6 and dice_big_desierto_1..6 in img/places/dice/; code already picks them up and falls back to the plain dice until they exist.

## Big dice recolors: poblado wood, desierto bone (artist, 2026-12-08) - awaiting author
review/dice_big/dice_big_poblado_1..6.png (wood, burnt pips) and dice_big_desierto_1..6.png (bone, brown pips): 20x20, 1 frame, recolors of img/objects/d1..d6 (same pips/outline). On approval dev copies them to img/places/dice/ under the same names. Contact sheet: review/dice_big/dice_big_contact.png.

- Tarot table (author, 2026-12-05/06): same left-side magnified subscene as dice, with the tarot cards; dice is done (ui/diceTable.js zoom), tarot waits for the tarot game.

- 2026-12-09 (dev-notes, dice house): "other games (shut the box, sevens): docs/plans/GAMES.md is decided and ready for dev" -> picker and Sevens built; Shut the box left in dev-notes line.

- 2026-12-09 (dev-notes, handled): trophies rules line (trophies and proofs are built) and the portal-top notice board game test (fixed in quests.js giverHere)
- Quest trophies, rules (author, 2026-11-24), for dev when the art lands: etymos = see docs/plans/ETYMOS.md (waits for the author's OK); hydras = quests only to FIND them, never kill; midas = no kill quest until a story moment; rainbow = quest only offered when the boss is fully formed; fenix = story that it is destroyed and only an egg is left (fire egg trophy). Trophy files img/objects/item_trophy_<creature>.png (suggested).
```
Game test
Wizard: level 202, HP 4529 / 4529, gold 4848, faith 16043
Zone: City, stage 7
On the scene: prop_notice_board
Speed x1
Console (newest first):
  Hazum looks over the notices pinned on the board
  Hazum sees the notice board and walks up to it
  The road goes on...
Date: 2026-12-08 20:52
Author's note: this is so bad, not sure is it is an error because a dev scenario but this wizard was reading a board in tht top of the tower,
```

## thinker-notes: tiers by main quest (author, 2026-12-06), handled 2026-12-09 in docs/plans/MAIN_QUEST.md (Decisions 1 and 14; push button and zone difficulty in Code needs 1 and 19)

```
Date: 2026-12-06 15:27
Author's note: Potential idea:

Rather than change tier by level, make wizard change tier based on the main quest. Player as god could have some influence on push the wizardto follow main quest, even when ateist.

For example when previous quest is done a new button on main quest appears in the actual quest scroll,  it is variable depending on the actual belief, but it will edd in the same thing, I am thiking in a nice multiquest line with perhaps a couple of forks to give some variety.

Enemies can keep scaling with level, but at some point, the wizard can be just overpowered being only, bosses, rares and corrupt challenging because they can keep scaling forever with wizard  level.

this way we can allow peaople that want to see everything to wait to do complete some parts of the main quest, also there is the "indirect farming experience" typical in rpgs.

we can acomodate some areas like castle, duenon and grotto to be elevated level, they start with a multiplayer that reduce with time, so when wizard gets some levels he became okay with those ares. similar heidan, that could be one of the last zones wizard is confortoble entering.

no restrictive enterin, the wizard can enter, but battles can be though even with a simple common enemy.

Send this to thinker for analyses
```


```
Date: 2026-12-09 19:02
Author's note: exit nudge shoudl be a golder angelical arrow  rather than an arch
```

```
Game test
Wizard: level 2, HP 28 / 28, gold 14, faith 19
Zone: Desert, stage 7
On the scene: nothing
Speed x1
Console (newest first):
  Vamoh goes on through the Desert, looking for an inn that needs a hand
  The rune stays where it lay.
  Knowledge from the rune: avarice grows.
  The rune is studied slowly...
  The rune is read once more...
  A rune waits to be read.
  Something stirs ahead...
  What is this? He wonders if it still works.
  He marks the Desert tower on his map.
  Vamoh goes on through the Desert, looking for an inn that needs a hand
Date: 2026-12-09 19:48
Author's note: when wizard set himlesf a questgoes to ta inn by himself to search for a quest, it is quite ilogic he reject the quest.

(tower-top walking glitch, still open, kept below) i camputre this moment, wizard walked from the button to the top using the right side of the scene and apears walking on the top of the tower.
```

(dev 2026-12-09: inn-seeking rejection fixed; exit arrow sent to art-notes)

```
Date: 2026-12-09 20:09
Author's note: robe is missing when he start the game in the inventoru
```

```
Date: 2026-12-09 20:10
Author's note: sometimes when i open the inventory the images of each object is so tiny, then regrow to the actual size, can you fix that
```

```
Date: 2026-12-09 20:11
Author's note: in compact layout the errand buttons are super small, make them to respect the size
```

```
Date: 2026-12-09 20:16
Author's note: when wizard uses filling scenes unfortutanlley the read arrow do not move to the wizard position, rather it just stays in the next real scene, which is weird, can you make that when the wizards is in a filling, the line not only starts in the next real scene but also in the current wizard position?
```

(handled 2026-12-09, dev)

```
Date: 2026-12-09 20:01
Author's note: kill rares and also bosses should give a little bit faith, they  are actually other gods worshipers, enemy or the player
```

(handled 2026-12-09, dev)

```
Game test
Wizard: level 4, HP 38 / 60, gold 96, faith 76
Zone: Beach, stage 4
On the scene: nothing
Speed x1
Console (newest first):
  Among the pieces of the pot: 40.
  A pot lies by the road.
  The search goes on...
  Vamoh is entering the Beach, the sea breeze carries a hiss from the waves
  The Prairie is left far behind.
  The Prairie is left behind, bound for the Beach.
  Vamoh feels the god walking ahead of him in a new land
  The land ahead is unknown...
  Vamoh prays a little before going on
  A thin rest ( 7).
Date: 2026-12-09 20:02
Author's note: the legend of that pot say lies by tthe road, he is in the beach, no road, we need to modivy it to be more general
```
(handled 2026-12-09, dev)

```
Date: 2026-12-09 20:30
Author's note: the names of the proofs are too large,  in the card i think juset with the enemy name (capitalized)  proof, is fine, also add a little space between the title and the text
```
```
Date: 2026-12-09 20:50
Author's note: th ewhisper says walk . anywere but the tower, it is weird capitalization altso, we need to include out of the zones where Midas can be influential until the conmotions is disiped or simething
```

```
Game test
Wizard: level 1, HP 7 / 13, gold 38, faith 58
Zone: Desert, stage 2
Background: filling_el_desierto_el_desierto2_el_desierto3_1
Filling scene: filling_el_desierto_el_desierto2_el_desierto3_1
Region: el_Desierto, off-road leg (el_Desierto2 to el_Desierto3), 50% along it
Floor: desierto_floor_off_4, mirrored
Props (2): desierto_prop_cactus at x181, y45; desierto_prop_oasis at x19, y46
Made: yes; wizard seed 1707589254
On the scene: runa6
Speed x1
Console (newest first):
  The rune is read once more...
  The rune is studied slowly...
  A rune lies in the way.
  Something stirs ahead...
  Krekhed sees something interesting and goes on into the Desert
  Dexucr the Cornovit was defeated and looted 5
  A critical strike! ( 3) × 2 - 0
  A critical strike! ( 3) × 2 - 3
  fire explosion hits ( 2) - 8
  Dexucr the Cornovit attacks ( 2)
Date: 2026-12-09 20:53
Author's note: water prop need to improve to show a little pond of water, better
```
```
Game test
Wizard: level 1, HP 13 / 13, gold 25, faith 71
Zone: Mine, stage 1
Background: la_Mina1
On the scene: runa4
Speed x1
Console (newest first):
  The rune is studied slowly...
  Another rune.
  Something catches the eye...
  Krekhed advances through the Mine
  The rune is studied slowly...
  A rune lies in the way.
  Something stirs ahead...
  Krekhed continues exploring the Mine
  Krekhed is entering the Mine,
  The Desert lies behind.
Date: 2026-12-09 21:00
Author's note: artist move the blue gem as overlay and dev remove that hotspot as obstacle
```

```
Game test
Wizard: level 1, HP 13 / 13, gold 24, faith 52
Zone: Prairie, stage 3
Background: filling_la_pradera_la_pradera3_la_pradera5_2
Filling scene: filling_la_pradera_la_pradera3_la_pradera5_2
Region: la_Pradera, off-road leg (la_Pradera3 to la_Pradera5), 67% along it
Floor: pradera_floor_off_2
Props (2): pradera_prop_tall_flowers at x52, y58; pradera_prop_sapling at x149, y54
Made: yes; wizard seed 1707589254
On the scene: nothing
Speed x1
Console (newest first):
  On, along the road...
  Krekhed advances through the Prairie
  The road is still waiting.
Date: 2026-12-09 20:48
Author's note: props need improvmeent, far forrests or grasses are clipled
```

## Archived 2026-12-09 (dev): notes of 2026-12-09 evening, handled
```
Date: 2026-12-09 19:51
Author's note: I think the journal way to have the console is not good, it is quite long, repetitive and very slow to read, remove that, come back to one line per event, if the event repeeats identically, just with changes in number, we can update the event changing the number, we need to avoid putting the same message multiple times in sequence.
```


```
Date: 2026-12-09 20:51
Author's note: past quest needs a little more margin on the left and probally on the right
```

```
Date: 2026-12-09 20:52
Author's note: the buttons of divine orders should have subtitle, i thikn we have it in the past.
```

```
Game test
Wizard: level 2, HP 28 / 28, gold 25, faith 34
Zone: Dunes, stage 4
Background: las_Dunas4
On the scene: el_seleneco1
Speed x1
Console (newest first):
  An enemy blocks the way!
  Krekhed sees something interesting and goes on into the Dunes
  The hideaway is left behind.
  Fully recovered ( 28), and the mysterious healer is gone.
  Unknown hands tend the wounds.
  A confused waking.
  Krekhed feels the divine touch!
  Krekhed has fallen in battle and loses some gold ( -14)
  ROJO attacks ( 15)
  ROJO attacks ( 10)
Date: 2026-12-09 21:01
Author's note: it was weird, being in the mine Rojo killed the wizard and he revived in the cabin and not in the healards hideout, check what is happening
```

```
Game test
Wizard: level 2, HP 28 / 28, gold 14, faith 64
Zone: Town, stage 6
Background: la_Pradera2
Crossing: filling_la_pradera_el_poblado6_la_pradera2_2* > filling_la_pradera_el_poblado6_la_pradera2_1* (* filling)
On the scene: nothing
Speed x1
Console (newest first):
  Away from the Prairie, toward the Town.
  Krekhed feels the god walking ahead of him in a new land
  Krekhed goes on through the Prairie, looking for the way to the Beach
  Krekhed follows his errand through the Prairie, towards the Beach
  Strength enough for the road.
  Krekhed is entering the Prairie,
  The Dunes lies behind.
  The Dunes is left behind, bound for the Prairie.
  Krekhed feels the god walking ahead of him in a new land
  Krekhed goes on through the Dunes, looking for the way to the Beach
Date: 2026-12-09 21:11
Author's note: wizardds was walking from the south side of the river to the other side, so I was expecting to walk on the south wooden bridge he never did, this is a long term problem reported so long ago, check why
```

```
Game test
Wizard: level 4, HP 50 / 60, gold 46, faith 208
Zone: Prairie, stage 5
Background: la_Pradera5
On the scene: nothing
Speed x1
Console (newest first):
  Krekhed is entering the Prairie,
  The Beach is left far behind.
  Away from the Beach, toward the Prairie.
  The land ahead is unknown...
  Krekhed sees something interesting and goes on into the Beach
  Krekhed thanks the heavens quietly
  A thin rest ( 10).
  The night passes.
  Sleep comes under the open sky.
  A rest is due.
Date: 2026-12-09 22:17
Author's note: the tree has some floating branches
```

```
Date: 2026-12-09 22:19
Author's note: when the rune or book event is already concluded, divine touch does notthing, that is waste of faith
```

```
Date: 2026-12-09 22:20
Author's note: chapter quest progress bar can be a little narrow,
```

```
Game test
Wizard: level 4, HP 42 / 60, gold -5, faith 417
Zone: Prairie, stage 1
Background: la_Pradera1
On the scene: animalejo32
Speed x1
Console (newest first):
  A critical strike! ( 12) × 2 - 18
  sonic boom hits ( 9) - 42
  A wild dog attacks ( 12)
  A wild dog attacks ( 6)
  shock hits ( 11) - 51
  arcane blast hits ( 6) - 62
  A healing light mends ( 1).
  A healing light mends ( 6).
  Wounds close ( 4).
  A wild dog raises its guard ( 68)
Date: 2026-12-09 22:21
Author's note: wild dog is appearing before the quest of the dog in the dice houses, this is incorrect acording wiht the plans, right?
```

```
Date: 2026-12-09 22:26
Author's note: the info about the quest location and legend is not looking nice, i would prefere to have:

The regions (no change)

X or region_square Active_quest 

active quest need to be no underlined and the clic will open the information card (no exact target or active quest inforamtion.

we can think on adding all the quest and if the user clic he can see the route rather than the card, even for the active (the active is the only one that show the optimap path)
```

```
Date: 2026-12-09 22:41
Author's note: Text in the console set of options should be collapsed by default
```

```
Game test
Wizard: level 6, HP 0 / 94, gold 324, faith 718
Zone: Town, stage 5
Background: el_Poblado5
On the scene: nothing (boss fight)
Speed x10
Loop: {"frozen":0,"frozenFor":0,"simulated":false,"speed":10,"hidden":false,"clocks":[{"name":"watchdog","ms":5000,"dueIn":46},{"name":"silence","ms":60000,"dueIn":546},{"name":"selfRevive","ms":120000,"dueIn":6139},{"name":"stats","ms":1500,"dueIn":27}]}; last event boss, step 0
Console (newest first):
  Mradis has fallen in battle
  Poor little creature
  KKCK attacks ( 49)
  Mradis performs a critical strike! ( 21) × 3 - 179
  Mradis cast arcane blast ( 10) - 231
  Mradis casts minor healing ( 6)
  Mradis performs a critical strike! ( 21) × 3 - 241
  Mradis attacks with toxic strike ( 10) - 293
  KKCK unleashes its power and attacks! ( 303)
  Mradis starts a fight with a Boss!
Date: 2026-12-10 06:31
Author's note: for some reason he was able to enter into the town during the prologue
```
(done 2026-12-10: the healer cabin never stands in a zone the story keeps shut)

```
Game test
Wizard: level 10, HP 166 / 166, gold 1008, faith 858
Zone: Town, stage 6
Background: el_poblado_cazadores
On the scene: cazador_a
Speed x1
Loop: {"frozen":0,"frozenFor":0,"simulated":false,"speed":1,"hidden":false,"clocks":[{"name":"watchdog","ms":5000,"dueIn":4659},{"name":"silence","ms":60000,"dueIn":57659},{"name":"event","ms":2800,"dueIn":-1252}]}; last event guild, step 6
Console (newest first):
  Mradis tells it short while the old hunters crowd round to hear of the double-headed eagle, and they pay him well. He feels wiser than before. The purse is heavier by 75 gold.
  Mradis thanks the heavens quietly
  Mradis levels up
  Mradis puts his hand on the counter and tells how the double-headed eagle fell in the Prairie.
  Mradis enters the hunters' guild
  Mradis walks to the hunters' guild to report
  Mradis is entering the Town,
  Mradis left the Forest
  Mradis keeps the hunt's proof close and goes on through the Forest, to report at the guild
  Mradis is entering the Forest,
Date: 2026-12-10 07:06
Author's note: the rule  for removing the name when no important hthings are happening appaerntly is not working all the times, could you check the rules of that
```
(done 2026-12-10: ROUTINE in render.js implicitSubject widened)

```
Game test
Wizard: level 9, HP 146 / 147, gold 933, faith 799
Zone: Forest, stage 6
Background: el_Bosque6
On the scene: nothing
Speed x1
Loop: {"frozen":0,"frozenFor":0,"simulated":false,"speed":1,"hidden":false,"clocks":[{"name":"watchdog","ms":5000,"dueIn":3073},{"name":"silence","ms":60000,"dueIn":39073},{"name":"event","ms":1500,"dueIn":-566}]}; last event changeLocality, step 0
Console (newest first):
  Mradis keeps the hunt's proof close and goes on through the Forest, to report at the guild
  Mradis is entering the Forest,
  Mradis has left the Prairie behind
  Mradis sets out to leave the Prairie, bound for the Forest
  Mradis walks on through the Prairie with the proof of the hunt in his bag, bound for the hunters' guild
  Mradis thanks the heavens quietly
  Mradis couldn't rest well ( 0)
  Mradis sleeps
  Mradis looks for a safe place to rest
  Mradis feels a pull and follows it. He turns toward the tundra.
Date: 2026-12-10 07:05
Author's note: this tower has a tree below incorrectly clipped
```
(handed to the artist 2026-12-10, docs/art-notes.md)

## art-notes (done 2026-12-10)
- **Tower tree clipped (author, 2026-12-10, scene el_Bosque6, the Forest's stage 6 with the Tower in view):** a tree below the tower is clipped wrongly (cut off or overlapping the tower's base). Check the picture and fix the clipping. Drop in the review drop.
  -> done: stray roots removed, review drop el_bosque6_a.png

```
Date: 2026-12-10 07:04
Author's note: divine nudges should be ignore when when the wizard strted moving and the hotspot is behing him.
```
(done 2026-12-10: render.js behindWizard uses ui.walkDir)


## Dev notes handled 2026-12-10 (fixed earlier: console names, chapter I text, map line)

```
Date: 2026-12-09 23:36
Author's note: error in chapter one text, 

Every time he falls, he wakes by the caravan, no, it is in the healer cabin, recover the old text. byt this point the caravan is not even a thing, same as shaman
```

```
Date: 2026-12-10 05:43
Author's note: when wizard is exploring in a given region we dont need to show the red dooted line in the map
```

```
Game test
Wizard: level 10, HP 166 / 166, gold 1993, faith 475
Zone: Desert, stage 2
Background: el_Desierto_taberna
On the scene: stranger_hunter
Speed x1
Console (newest first):
  The innkeeper has a job for Krekhed: Study
  Krekhed turns to his next errand and will defeat cuboq of the Swamp.
  Krekhed comes to the inn of the Desert asking for work, and the host looks him up and down. A good measure of experience for the road.
  Krekhed levels up
  Krekhed enters an inn
  Krekhed wants to rest
  Krekhed keeps combing the Desert for what his quest asks.
  Krekhed goes on through the Desert, looking for an inn that needs a hand
  Takes the bag and finds 72
  Sees a bag
Date: 2026-12-09 23:30
Author's note: still some moments with alot of name repetition
```


```
Date: 2026-12-10 07:02
Author's note: report quest console text are in the wrong voice,
```


```
Date: 2026-12-10 08:52
Author's note: sometimes the player will be confused by the wizards actions specially when a quest is marked as priority but the wizard is just going around. I think it is nice in the map to have two infos:

Mradis objective (or use another word): What is the current and the next event selected by the wizards. we can show a blue x for specific targets, for areas dont show anything
Priority quest: as it is today

considering you are revieing this, i see this text now is not following the standard size for scroll text, please do it.
```


## dev-notes, handled 2026-12-10 (dev): Chapter I Path A console text, wave sprites, escort edge, double map marker
```
Date: 2026-12-10 20:38
Author's note: while escourting  and the wizard walks to the right, before the transition to the next scene it is easy to see some pixels of the escorted for one second or so, any possible solution?
```

```
Game test
Wizard: level 2, HP 28 / 28, gold 55, faith 169 / 282
Belief: 28 (believer), persona greedy
Chapter: Chapter I: The Exile (the road)
Step: defend: The camp under attack
Path: A   Persona: greedy
Goal: win 3 waves (2, 3, 3) in la_Pradera4; a second fall in a wave loses the camp
Progress: 3 / 11 (bar)
Home: none   Rescuers: none
Flags on: shrinesClosed, ordersClosed, rescuersLocked
Walls closed (City, Town, Castle, Tower): yes
Story log (newest first):
  20:39:30 map mark: home_wagon@la_Pradera4
  20:39:30 step opened: defend (The camp under attack)
  20:39:30 step closed: reunite
  20:37:07 picture shown: wagonAttack
Zone: Prairie, stage 4
Background: la_Pradera4
On the scene: nothing
Speed x1
Loop: {"frozen":0,"frozenFor":0,"simulated":false,"speed":1,"hidden":false,"clocks":[{"name":"watchdog","ms":5000,"dueIn":475},{"name":"silence","ms":60000,"dueIn":50475},{"name":"master","ms":1500,"dueIn":-16004}]}; last event changeLocality, step 0
Console (newest first):
  The caravan takes Ouzrazro in, with bread and directions. They will lift him if he falls.
  Raiders come out of the grass, wave after wave. Ouzrazro stands in front of the wagons.
  The wagons are in sight, and so is smoke: the camp is under attack!
  Ouzrazro turns to his next errand and will follow the rune's trail to the Beach.
  Safe passage
  Ouzrazro has finished his quest (Walk a lost caravaner back to his caravan) He is paid 25 gold, and counts it twice.
  Is entering the Prairie,
  Left the Dunes
  Ouzrazro is exploring...
  Sees something interesting and goes on into the Dunes
Date: 2026-12-10 20:40
Author's note: when arrive to the caravana,camp  the amount of thext is so big that is is difficult to read, I want only one message and hopepully is only one or two lines
```

```
Date: 2026-12-10 20:41
Author's note: try to balance the enemies that are displayes in the battle, in oen test all of them were the same sprite
```

```
Game test
Wizard: level 2, HP 24 / 28, gold 133, faith 0 / 282
Belief: 36 (believer), persona greedy
Chapter: Chapter II: Devotion
Step: devotion: Your shrine
Path: A   Persona: greedy
Goal: pray at a shrine
Progress: none
Home: wagon   Rescuers: pagan
Flags on: rescuersLocked
Walls closed (City, Town, Castle, Tower): no
Story log (newest first):
  20:42:34 map mark: rescuer_pagan@la_Pradera4
  20:42:34 map mark: home_wagon@camp
  20:42:34 rescuer unlocked: pagan
  20:42:34 home made: wagon
  20:42:34 flag ordersClosed: off
  20:42:34 flag shrinesClosed: off
  20:42:34 step opened: devotion (Your shrine)
  20:42:34 step closed: defend
Zone: Prairie, stage 4
Background: la_Pradera4
On the scene: nothing
Speed x1
Loop: {"frozen":0,"frozenFor":0,"simulated":false,"speed":1,"hidden":false,"clocks":[{"name":"watchdog","ms":5000,"dueIn":634},{"name":"silence","ms":60000,"dueIn":55634},{"name":"master","ms":1500,"dueIn":-6801}]}; last event enemy, step 0
Console (newest first):
  The shrines turn their faces to him again, and the god may listen.
  The last of them runs. The caravaners load what is left and make camp a short walk away, out of the trampled grass. There is a blanket by their fire for Ouzrazro: a place that is his, wherever the caravan rolls.
  Mrowazo the Shortie was defeated and looted 10
  Ouzrazro cast toxic strike ( 4) - 0
  Ouzrazro casts a healing spell and restores ( 6)
  Ouzrazro attacks with arcane blast ( 4) - 4
  Mrowazo the Shortie attacks ( 3)
  Ouzrazro uses restoration ( 5)
  Ouzrazro attacks with fire explosion ( 4) - 8
  Ouzrazro feels a divine power strike the enemy - 12
Date: 2026-12-10 20:43
Author's note: same when the waves are done SOOOOO much text, condence it to less text, mor subtantial , remember the console move up to down
```

```
Date: 2026-12-10 20:44
Author's note: after caravan path a unfortunately insted of one map marker i see 2
```


## dev-notes, handled 2026-12-10 (dev): story scroll hides the menu, blank line under the subheading, one console line on a chapter level
```
Date: 2026-12-10 12:46
Author's note: to guide the player for first time, in brand new wizard, when prologue appears, please hide the other buttons. they will be visible only when the prologue scroll is closed
```

```
Date: 2026-12-10 20:55
Author's note: afte the subheading of each story scroll we need a space
```

```
Game test
Wizard: level 1, HP 13 / 13, gold 32, faith 86 / 200
Belief: 20 (believer), persona greedy
Chapter: Prologue: The Whisper
Step: prologue: Exiled
Path: (not chosen: Fork 1 not passed)   Persona: greedy
Goal: set foot in 3 zones, fall 5 times, beat 2 rares or bosses
Progress: 0 / 10 (bar)
Home: none   Rescuers: none
Flags on: shrinesClosed, ordersClosed
Walls closed (City, Town, Castle, Tower): yes
Story log (newest first):
Zone: Prairie, stage 3
Background: la_Pradera3
On the scene: nothing
Speed x1, paused
Loop: {"frozen":0,"frozenFor":0,"simulated":false,"speed":1,"hidden":false,"clocks":[{"name":"watchdog","ms":5000,"dueIn":1584},{"name":"silence","ms":60000,"dueIn":56584}]}; last event undefined, step 0
Console (newest first):
  Bemritro feels a new chapter has been blessed
  Bemritro thanks the heavens quietly
Date: 2026-12-10 20:55
Author's note: unify both lconsole lines in one if they are comming fom rthe same event, if not just put one of those
```

```
Date: 2026-12-10 20:56
Author's note: remember to meke no visible or disable the buttons faith ach, all of them to force the player to closer the story scroll
```

```
Date: 2026-12-10 20:59
Author's note: in the quest info box can you add the specific counters?
```

```
Date: 2026-12-10 22:28
Author's note: the ach of ch1 path a should be given after the rest
```

```
Date: 2026-12-10 22:26
Author's note: when escorting if the wizard walks right to left when he stops, the scourted need to move to behind the wizard, now he just stands infront.
```

## dev, 2026-12-10: Ch1 quick self-revive only in escort, defence, gathering
```
Date: 2026-12-10 22:44
Author's note: the reduction of the time for self revive in ch1 is only in specific moments:
1. when escoutr in path a
2. when wave of enemies in path a
3, while gattering material in  path c

other thatn that self revival times are the usual
```

## dev, 2026-12-10: walked onto the Desert tower top from the left (fixed in events.js newStage)
```
Game test
Wizard: level 2, HP 16 / 28, gold 53, faith 106 / 282
Belief: 5 (believer), persona pious
Chapter: Chapter I: The Exile (the shaman)
Step: hut: The shaman's hut
Path: C   Persona: pious
Goal: stand in el_Pantano3
Progress: 0 / 9 (bar)
Home: none   Rescuers: none
Flags on: shrinesClosed, ordersClosed, rescuersLocked
Walls closed (City, Town, Castle, Tower): yes
Story log (newest first):
  22:40:18 path chosen: C
  22:40:18 step opened: hut (The shaman's hut)
  22:40:18 step closed: fork1
  22:40:18 step closed: prologue
Zone: Desert, stage 7
Background: el_Desierto7
On the scene: nothing
Speed x1
Loop: {"frozen":0,"frozenFor":0,"simulated":false,"speed":1,"hidden":false,"clocks":[{"name":"watchdog","ms":5000,"dueIn":2467},{"name":"silence","ms":60000,"dueIn":5244},{"name":"event","ms":1500,"dueIn":401}]}; last event getBotin, step 2
Console (newest first):
  Takes the bag and finds 17
  Sees a bag
  Gezruy is searching...
  Goes on through the Desert, looking for an inn that needs a hand
  What is this? He wonders if it still works.
  He marks the Desert tower on his map.
  Gezruy climbs the tower to look from the top
  Gezruy keeps combing the Desert for what his quest asks.
  Leaves the rune and continues
  Gezruy does not find any pattern in the rune
Date: 2026-12-10 22:45
Author's note: wizard arrived to the top of the tower just by walking from the left, bug, we need to fix it
```

```
Date: 2026-12-10 22:52
Author's note: we need something that triger find the shamman hut, even in 1000x  he never arrive to the cave. i thnk one of the ways is that if in some scene changes he is not finding him, we can give the ques in any randome to deliver a letter to the shaman

additionally, there is only one of the random shammans per wizard you pick one and htat is the one forever. we have several sprites
```

## Day, night and weather (cut from thinker-notes 2026-12-11, now in docs/plans/DAYNIGHT.md)

```
Date: 2026-11-29 11:04
Author's note: BIG feature, let [[wt to coordinate, weather, day and night.

1. remove all sky and make it transparent
2. artist create a underlay that is the sky, the sky is the same but some scenes enviroments can change the hue (swamp, tundra, etc.) 
3. create a sun with minisun and 2 moons rotation cycle. despite it is 2 suns, they are link smaller sun rotate around bigger sun. two moons need something astronomically accurate., for example some nights are longer thatn others????

day and night need to be implemented, perhaps a over over layer can achieve this, think about from code perspective
light sources need to be reimagine, perhaps at night staff produce constant light for the wizard

then weather, simple like:
rain
cloudy sky
clear sky
snow in the tundra
blizzard n the tundra
sand storms
high and low tide

for this first phase those are only decoration, in future develoment sessions we need to make this influential
```

```
Date: 2026-12-11 (dev, from the author's chat): day and night, the code side
Goes with the author's note of 2026-11-29 11:04 above (weather, day and night). The author asked dev for the methods; this is the agreed layering. The design decisions are thinker's.

Layers (all three, from back to front):
1. Sky layer (behind every outdoor scene): a canvas under esceneCanvas. It draws the gradient by time of day, the sun with its small sun, the two moons, stars, and weather clouds. Each region has its own hue. Dueñon has an open sky, but its sky must stay rancid and greenish (putrid air) by day and murky green-black by night (author, 2026-12-11).
2. Colour overlay (over the scene and the sprites, under the spells): a multiply tint that follows the time (dawn warm, noon none, dusk orange, night dark blue). Interiors (caves, Castle and Tower rooms, cabins, _in scenes) are flagged and skip it. It works on all 424 scenes with no art.
3. Light sources: at night a darkness layer with soft holes cut out around the staff (a steady glow around the wizard, the author's idea) and around lamps and windows, marked as a new "light" hotspot kind (src/data/hotspots.js).

Sky cut (art): the painted skies become transparent so layer 1 shows through. About 180 scenes clearly show sky, up to 250 with gaps (interiors need none). The artist's script wizardidle-review/_art_scripts/sky_cut.py cut a pilot of 5 (la_pradera1, el_bosque1, la_tundra4, la_ciudad2, la_playa1) with no hand fixes. 70.5k tokens for those 5, about 5k per extra scene; whole set estimated 0.9-1.2M tokens (0.45M at best, 1.6M at worst), in batches of about 25. Open art points: a bluish fringe where the old sky met the land (the artist is fixing it in the script); Tundra haze is nearly opaque (reads as a white band at night); the sea in Beach scenes is painted for daytime and needs the tint; thin-sky scenes (el_bosque1, la_ciudad2) may skip the cut. A Dueñon pilot (cut scene + green day and night sky samples) is in progress.
Order dev suggests: layers 2 and 3 first (no art), then the sky cut and layer 1 region by region. An uncut scene still works with 2 and 3.

For thinker to decide (as options for the author):
- Length of a game day; real clock or play time; what happens while the player is away (src/away.js).
- The sun and small sun and the two moons: cycle lengths, phases, longer and shorter nights (author's question).
- Weather list (rain, cloudy, clear, snow and blizzard in the Tundra, sandstorms, tides): how it is picked per region and how long it lasts. Decoration only in this first phase (author).
- Whether night changes play now or later (author: later).
- The caravan camp moves every config.home.campDays days through campDayPassed() (src/caravanCamp.js); it is waiting for this day clock.
- Stats to track (days passed, nights seen, weather seen...).
```

## Dev notes done 2026-12-11 (Path C: hut already there, gathering first)

```
Date: 2026-12-11 06:57
Author's note: the shamman and ht just appeared in a scne, that is bad, what is supposed to do is arrive to the scene and both of them arealdy should be there.
```

```
Date: 2026-12-11 06:58
Author's note: gathering materials is not hapening wizard prefer other quest rather than the quest the shaman gave him, i think we need to scalate that quest and he try to complete as soon as the shamna geve it to him
```

## Dev note done 2026-12-11 (Etymos: no trophy on the way to the guild)

```
Game test
Wizard: level 3, HP 22 / 44, gold 193, faith 158 / 441
Belief: 46 (believer), persona pious
Chapter: Chapter I: The Exile (the shaman)
Step: hut: The shaman's hut
Path: C   Persona: pious
Goal: stand in el_Pantano3
Progress: 0 / 9 (bar)
Home: none   Rescuers: none
Flags on: shrinesClosed, ordersClosed, rescuersLocked
Walls closed (City, Town, Castle, Tower): yes
Story log (newest first):
  06:38:56 path chosen: C
  06:38:56 step opened: hut (The shaman's hut)
  06:38:56 step closed: fork1
  06:38:56 step closed: prologue
Zone: Cave, stage 2
Background: filling_la_cueva_la_cueva2_la_cueva5_3
Filling scene: filling_la_cueva_la_cueva2_la_cueva5_3
Region: la_Cueva, off-road leg (la_Cueva2 to la_Cueva5), 75% along it
Floor: cueva_floor_off_4
Props (2): cueva_prop_pool at x167, y54; cueva_prop_bones at x164, y58
Made: yes; wizard seed 801649920
On the scene: nothing (boss fight)
Speed x1
Loop: {"frozen":1,"frozenFor":2143.800000000745,"simulated":false,"speed":1,"hidden":false,"clocks":[{"name":"watchdog","ms":5000,"dueIn":4002},{"name":"silence","ms":60000,"dueIn":33479},{"name":"walkPJ","ms":100,"dueIn":-44}]}; last event changeLocality, step 0
Console (newest first):
  Letrod walks on...
  Is entering the Cave,
  Has left the Duenon behind
  Letrod sets out to leave the Duenon, bound for the Cave
  Crosses the Duenon with his trophy, thinking of the guild
  The boss was never one being. It was a prison containing six elemental fragments. Defeating it releases them back into the world.
  Letrod has done the hunt, and sets out to report it at the hunters' guild in the Town.
  A rival god loses its champion: +43
  ETYMOS was defeated
  Letrod feels the god's quiet approval
Date: 2026-12-11 06:47
Author's note: with etymos we need to change the line that going to the hunter with the trophy, etymos do not have trophy that is the part of the etymos history
```

## dev-notes cut 2026-12-11 (elidoy herbs; el_pantano11 roots and hut map mark sent to art-notes)

```
Date: 2026-12-11 08:59
Author's note: i dont like that elidoy provide materials that is quite gore
```

```
Game test
Wizard: level 7, HP 80 / 112, gold 440, faith 404 / 1121
Belief: 27 (believer), persona pious
Chapter: Chapter I: The Exile (the shaman)
Step: materials: Materials for the shaman
Path: C   Persona: pious
Goal: kill 8 in el_Pantano
Progress: 4 / 9 (bar)
Home: none   Rescuers: none
Flags on: shrinesClosed, ordersClosed, rescuersLocked
Walls closed (City, Town, Castle, Tower): yes
Story log (newest first):
Zone: Swamp, stage 11
Background: el_Pantano11
On the scene: runa4
Speed x1
Loop: {"frozen":0,"frozenFor":0,"simulated":false,"speed":1,"hidden":false,"clocks":[{"name":"watchdog","ms":5000,"dueIn":878},{"name":"silence","ms":60000,"dueIn":30421},{"name":"event","ms":1500,"dueIn":-955}]}; last event findRuneorBook, step 4
Console (newest first):
  Letrod does not understand the language in the rune
  Letrod reads the glyphs in the rune
  Letrod finds another rune
  Sees something...
  Leaves the rune and continues
  Letrod does not find any pattern in the rune
  Letrod continues reading the rune
  Letrod finds a rune
  Sees something...
  Sees something interesting and goes on into the Swamp
Date: 2026-12-11 09:02
Author's note: the big old tree house is over other stuff like that little small tree this need to be corrected.
```

```
Date: 2026-12-11 09:02
Author's note: ask artist to create a new map-marker for the shaman hut that is related with the actual shape
```

## dev-notes cut 2026-12-11 (Path C ends back at the hut: thanks, night, dawn line, hearth buff)
- 2026-12-11 09:15: in the shaman quest, when the wizard has all the ingredients, he travels to the hut, talks with the shaman, who thanks him and offers rest; he sleeps; next day the shaman says he can rest at the hut safe any time and thanks again.

## art-notes cut 2026-12-11 (all wired: map_mark_hut, el_pantano11 c, ingredient_* x7, logro_pathshaman)
## Shaman's hut: new map mark and el_pantano11 (author, 2026-12-11)

- **New map mark for the shaman's hut:** img/ui/map_mark_hut.png no longer matches the hut in the game. Redraw it after the real prop, img/objects/prop_shaman_hut_out.png: a low wide dome of hides with an arched dark door, with the striped totem pole beside it on the left. Same rules as the other marks: 7x10, the 4 map-ink colours and the bottom shadow row of map_mark_cabin. Put it in the review drop as map_mark_hut_b.png; dev copies it over img/ui/map_mark_hut.png (no code change).
- **el_pantano11 (big hollow-tree house):** the big tree's roots are drawn over the smaller trees of the scene (the thin trunk and the stump on its left, the stump under its right roots), so they look buried in it. Clean them away under the roots, or move them clear of the tree. File: img/places/el_pantano/el_pantano11.png; give the fixed one in the review drop as el_pantano11_b.png.
  - Done 2026-12-11: el_pantano11_b.png is in the review drop for the author (left stump + thin-trunk base and the stump bits under the right roots painted out with reeds/shadow; tree, door, mushrooms, sapling, ground unchanged).
  - el_pantano11_c.png (author asked after _b): also removes the front sapling with its shadow pool and the dead stalks by the right roots; ground copied from the same rows. In the review drop for the author.

## Path C (shaman of the Swamp): missing art in the review drop (artist, 2026-12-11)

For the author to approve in Art mode (review drop, wizardidle-review/):
- map_mark_hut_b.png (7x10): hut mark after prop_shaman_hut_out (dome, dark door, striped totem left). Dev: copy over img/ui/map_mark_hut.png.
- ingredient_slime.png, ingredient_tendril.png, ingredient_herbs.png, ingredient_bone.png, ingredient_hydra_scale.png, ingredient_reeds.png, ingredient_polypoid_heart.png (32x32, proof_* scale). Dev: put in img/objects/ and replace the proof_* stand-ins in src/mainQuest.js INGREDIENTS.
- logro_pathshaman.png (53x53, picture only): "What the Swamp keeps". Dev: copy to img/ui/achievements/.


## dev-notes (done 2026-12-11)
```
Date: 2026-12-11
Author's decision: toolbar reorganisation, proposal A (decided with dev and thinker). Six buttons, ribbons in order:
1 Wizard (portrait per tier, artist drawing options): Character (new: name, level, age, robe, staff, relics) | Inventory (moved from Stats) | Faith (moved from its own button)
2 Journal: Quests | Quest log (split from Quests) | Chapters (new: reread chapter scrolls; text is rebuilt each time today, ask thinker whether to save the text as first shown)
3 Records (stats picture): Stats | Achievements | Other wizards (only when earlier wizards earned some; moved from the Achievements button)
4 Map: unchanged
5 Beyond (die/skull picture): Bestiary | Cemetery | Kill (Kill last, the scroll no longer opens on it)
6 Settings: unchanged
Only new button picture: the Wizard portrait. Journal reuses an existing picture until decided. New ribbon icons: Character, Quest log, Chapters.
```

## art-notes (done 2026-12-11, wired by dev)
## Toolbar: Wizard portrait button (author, 2026-12-11, for artist)

The toolbar is being reorganised; the new first button is **Wizard** (character, inventory, faith pages) and its picture is the wizard's **portrait**, one per tier so the button follows his look. Draw **three different tier 1 portrait options** in the review drop, same size and frame style as img/ui/plegariabtn.png and the other toolbar buttons, so the author picks one; then the other tiers follow the picked style.

**Ribbon icons for the new pages (author, 2026-12-11):** same size and style as img/ui/ribbon/ (9 px wide, e.g. icon_stats_inventory.png). Faith and Kill keep their existing icons.
- **Character:** a head. Draw a few options so the author picks: (a) a head in profile wearing the pointed wizard hat, (b) just the hat with its brim, (c) a front face with hat and beard.
- **Quest log:** a quill.
- **Chapters:** the roman numeral I in the game's gothic font (pixeled_english_fontregular, the scroll titles' font).
- **Drawn (artist, 2026-12-11):**
  - Portraits a/b/c (hand-drawn busts) rejected, moved to wizardidle-old-ideas/art-options/toolbar/. Author wants a crop of the real sprite, face not redrawn.
  - Option D APPROVED (crop of the real sprite; e, f rejected and moved to art-options/toolbar/).
  - Every tier is done, in the review drop: toolbar_wizard_<tier>.png for tier 0,10,...,200 (21 files). Each is a crop of img/wizard/poses/lvl<tier>.png, box x9-24 y0-15 at 1x, pasted at 8,9 on the plegariabtn.png frame (inside cleared to 17,17,17). Nothing redrawn. Crowned looks are 140 and 200.
  - For dev: copy them to img/ui/ (or img/ui/wizard/). The first toolbar button (Wizard) shows toolbar_wizard_<tier>.png for the wizard's current tier/look (same tier key as poses/lvl<tier>.png) and updates when the tier changes.
  - icon_wizard_character_b.png: hat with brim. APPROVED (a, c rejected, moved to art-options/toolbar/)
  - icon_journal_log_a.png: quill. APPROVED
  - icon_journal_chapters_a.png: gothic I. APPROVED

```
Date: 2026-12-11 14:40
Author's note: when the wizard is in the zone of his home when caravaner or shaman, self-revival time can be half time.

important thing, if wizard fells in front of the shaman hut, shaman will not walk right to left, he will go out the hut, heal and then go inside again
```

## The gruaimin, Chapter I Path B (dev, 2026-12-11, author's order)

A tiny Forest animal that is really a pack of 12: one shows and bites, the other 11 hide in the trees and bite with it; when the first is killed, 11 jump from the trees and run off to the right. The last one left becomes a pet in the old shelter. Source art: C:/Users/camayal/OneDrive/Documentos/GitHub/wizardidle-old-ideas/unorganzed_sprites/Sprites/Tiles Gervais/Silmar/monsters/gremlin.gif. Drop everything in the review drop under gruaimin/, a few options where it makes sense, for the author to pick in the art console.

1. **gruaimin.png** (for img/enemies/animalejo/ or its own folder): the gremlin on a 32x32 png canvas, NOT scaled (author: it is a small adversary, the size must not change), standing where the other enemies stand (feet on the same ground row as animalejo1.png). Matched to the game's palette only if it clashes.
2. **Bite fx** for the 12-bite burst (12 quick bites flash over the wizard about 60 ms apart): img/effects/fx/fx_bite.png exists; check whether it reads at that speed, else draw a smaller fx_bite_small.
3. **proof_gruaimin.png** (img/objects/): a tuft of gruaimin fur, the proof he carries to the hunters' guild; same size and style as the proof_* objects.
4. **gruaimin_pet.png**: the last gruaimin resting (curled up) inside the shelter, to stand on img/places/curandero/curanderobg_shelter.png (by the bed or the fire); give its x/y in the interior.
5. **Achievement icons** (img/ui/achievements/, same size as the others): logro_gruaimin_many ("Not one, but many": the pack scatters), logro_gruaimin_last ("Down to the last": the pack thinned to one), logro_gruaimin_pet ("A small friend": the pet), logro_gruaimin_ouch ("Ouch": killed by the gruaimin before he could attack it).

**Artist, 2026-12-11: in the review drop (review/gruaimin/, 14 lines in index.txt), waiting for the author's picks.** gruaimin_a (original colours) / _b (moss-olive), 32x32, gremlin unscaled at 6,6, feet row 26 as animalejo1. fx_bite.png does not read at 60 ms (4 frames = 15 ms each), so fx_bite_small_a (8x8, 2 frames open/shut) / _b (8x8, 1 frame shut + drop). proof_gruaimin_a (tied with the red proof cord) / _b (loose), 32x32. gruaimin_pet_a (asleep) / _b (one eye open), 16x13; mockups curanderobg_shelter_pet_a (by the stove, top-left x172 y66) / _b (by the bed, x89 y75). logro_gruaimin_many / _last / _pet / _ouch, 53x53. Dev, after the picks: copy the chosen files without the _a/_b suffix (gruaimin.png, fx_bite_small.png, proof_gruaimin.png, gruaimin_pet.png) into their img/ folders, the four logro_* into img/ui/achievements/, and place the pet at the chosen x/y.

```
Date: 2026-12-11 15:25
Author's note: ch1 path b the wizard rarely start hunting things. I think we need to extend to non-sentient beings, so animalehos in general in al  regions. around 15 hunts. then we need a final culminations, like a  special animalejo not sure what, but that is given by a hunter found after 14 hunts were done, that guy send the wizard to the forest next to the old cabin where he can fight against a rare animalejor.

whe he is done he say he is tired and then he find the old shelter.
```
Decisions (author, 2026-12-11, asked by dev), PLAN COMPLETE, ready to build:
- Hunt: 14 animal kills (families with `animal: true` in data/enemies.js: animalejo, and bicho, the Swamp's animals added 2026-12-11) in any region where they live (Prairie, Cave, Forest, Desert, Swamp); errands set aside like the shaman's gathering (step `first`), he roams the animal regions.
- Hunter: a guild hunter (cazador_a/b art) walks in on the road in an animalejo region: he has watched him hunt, "not bad for a man with a staff", sends him to the Forest near the old shelter after the gruaimin, "small, and one of the most dangerous animals of the Forest" (dev drafts, author edits).
- Fight: in a Forest scene NEXT to the shelter (el_Bosque2's neighbour), so the shelter is found in the next scene.
- The gruaimin (Forest only, Path B only): weak, damage 0.2 of a normal animalejo, but it is a pack: one shows, 11 hide; each hit is repeated 11 times = 12 bites, shown as a rapid bite burst (12 bite marks ~60 ms apart, each its own damage number; console 'bites 12 times (-total)').
- Killed: the other 11 jump from the trees and run off to the right (the reveal: not one but many). He says he is tired, walks on and finds the old shelter (step `shelter`), rests there.
- If he loses: it waits in its scene; he tries again each time he walks back in.
- Proof, no trophy: a gruaimin tuft (inventory); at dawn after the first shelter rest he walks to the hunters' guild (outside the Town walls, open in Chapter I), the hunter is waiting, short talk, proof handed in; then Chapter I's next step.
- After: scattered gruaimins are a rare Forest encounter (Path B only); each bites as many times as gruaimins are left (11, 10 ... 2); when one is left, the next meeting is no fight: it follows him to the shelter and lives inside it as a pet (drawn in the shelter interior when he rests, a line like 'the gruaimin curls up at his feet').
- Achievements: Not one, but many (first kill, reveal); Down to the last (pack thinned to one); A small friend (the pet); Ouch (killed by the gruaimin before he could attack it). Stats: hunts, gruaimin fights/kills/falls, pack left, proof handed in.
- Art: APPROVED and copied 2026-12-11 (author picks: gruaimin a, bite a, proof a, pet a, all four icons): img/enemies/gruaimin/gruaimin1.png (unscaled on 32x32, feet row 26; add enemySprites.gruaimin1 when built), img/effects/fx/fx_bite_small.png (8x8, 2 frames: open, shut), img/objects/proof_gruaimin.png, img/story/gruaimin_pet.png (16x13; in the shelter interior curanderobg_shelter at x89 y75, by the bed, author's pick 'shelter pet b'; top-left in 256x96 scene px), img/ui/achievements/logro_gruaimin_many/_last/_pet/_ouch.png.
(Built 2026-12-11: src/gruaimin.js, data/mainSteps.js bag/hunter/gruaimin/shelter/proof.)

## Mora, the secret library boss (dev, 2026-12-11, author's order; replaces the Cigotuvis notes)

The Cigotuvis monster is renamed **Mora**: a keeper of forbidden knowledge met in the Tower library and scriptorium. Design it INSPIRED BY Hermaeus Mora (Elder Scrolls: a writhing mass of tentacles and many eyes, the colour of old ink and sickly green light), but our own creature, no copy of any official art, symbol or likeness. The current stand-in is img/bosses/mora/mora1.png (the old cigotuvis.png); mora2.png and mora3.png are only that sprite blown up 2x and 3x by dev, to be replaced. Drop everything in the review drop under mora/, options for the author to pick in the art console.

1. **Three sizes of the same creature**, each drawn at its own size (NOT scaled from one another), transparent, feet/base on the bottom row: mora1.png 32x32, mora2.png 64x64, mora3.png 96x96 (the huge one fills the scene's height). Each time he appears, one of the three is picked at random. Give 2 or 3 options of the look first (a/b/c on the 64 px one is enough), then the other sizes of the chosen look.
2. **Three spells of his own**, a fluorescent, glowing green (school unknown: not arcane, nature or any of the wizard's schools), based on the same Hermaeus Mora mood: e.g. a rain of glowing green glyphs, tentacles of green light reaching from the ground, an eye that opens over the wizard and stares. Same strip format and size rules as the existing enemy spells in img/effects/spells/ (look at spellChispasGreen_8.png, spellRainGreen_24.png for frames and size); name them spellMora<Name>_<frames>.png. Until they are in, Mora casts the Forest's green spells as stand-ins (data/zones.js la_Torre bossSpells.mora).
3. **Achievement icon logro_mora.png** ("The eyes between the pages", first kill of Mora): an eye opening among book pages, tentacles between the leaves; 53x53 like the others in img/ui/achievements/.

Dev already does the entrance in code (he seeps in from another dimension: rows rippling, blending with the scene, ui/entrances.js `phase`); if the artist has a better idea for it, a short strip is welcome too (optional).

**Artist drop (2026-12-11), review/mora/, waiting for the author's pick:**
- Look options, each drawn on its own at all three sizes: A ink eye (floating ink mass, one great eye), B hooded keeper (living cowl, three eyes in the void, holds a glowing book), C eye stalks (mound with a glowing spine-maw, eyes on tentacle stalks). Files mora1_a/b/c.png 32x32, mora2_a/b/c.png 64x64, mora3_a/b/c.png 96x96; base on the bottom row. mora_options_sheet.png is a contact sheet (not indexed).
- Spells, frames 30 px + 1 px gap (31 per frame): spellMoraGlyphs_24.png (glyph rain, 24 frames), spellMoraTendrils_16.png (tendrils from the ground, 16 frames), spellMoraEye_16.png (eye opens over the wizard, 16 frames). Dev writes the frame counts (24, 16, 16) into data/spells.js `frames:`; the loader ignores the number in the name.
- Icon logro_mora.png 53x53.
- Dev, once the author picks: copy the chosen look as img/bosses/mora/mora1.png, mora2.png, mora3.png; the spells to img/effects/spells/ and point la_Torre bossSpells.mora at them; logro_mora.png to img/ui/achievements/ for the Mora kill achievement. Rejected options go to wizardidle-old-ideas/art-options/mora/.

**Author's pick (2026-12-11):** NO sizes (dropped: they do not fit the game); Mora is one 32x32 sprite. Look **A** at 32 px (mora1_a.png) is wired as img/bosses/mora/mora.png. The old Mora sprite (the cigotuvis) is now the chaos spawns' rare, img/enemies/el_caos/el_caos7.png. Still for the artist: **the pupil of mora1_a** may be changed a little so the eye recalls Hermaeus Mora's (author's words: "resemble the elder of scrolls guy"), our own drawing, no copy of official art: 2-3 options in the review drop as mora/mora_eye_<a-c>.png (32x32, same body, only the eye changed), they replace img/bosses/mora/mora.png. The other looks and sizes (mora1_b/_c, mora2_*, mora3_*) go to wizardidle-old-ideas/art-options/mora/. The three spells and logro_mora wait for the author's verdict.

**Artist drop, eye options (2026-12-11):** review/mora/mora_eye_a.png (round black staring pupil, bright green ring), mora_eye_b.png (horizontal black slit), mora_eye_c.png (dark iris ring around a glowing green core): 32x32, body of mora1_a untouched, only the big eye changed; each replaces img/bosses/mora/mora.png. Dev, once the author picks: copy the chosen one over img/bosses/mora/mora.png. The unpicked looks and sizes are in wizardidle-old-ideas/art-options/mora/.

**Eye B picked, goat pupil (2026-12-11):** review/mora/mora_eye_b2.png (wide bar pupil, green iris above and below, highlight) and mora_eye_b3.png (bar pupil with flared ends): 32x32, body of mora1_a untouched, the big eye redrawn a bit larger (11x7) so the bar reads as a pupil, not a mouth; each replaces img/bosses/mora/mora.png. Eyes A and C moved to wizardidle-old-ideas/art-options/mora/. Dev, once the author picks: copy the chosen one over img/bosses/mora/mora.png.

**Spells (author, 2026-12-11):** spellMoraGlyphs_24 and spellMoraTendrils_16 approved and wired (img/effects/spells, data/spells.js, la_Torre bossSpells.mora). spellMoraEye_16 waits until the goat pupil is chosen (it should match Mora's eye); logro_mora still awaits the author.

**Eye (author, 2026-12-11):** B3, the goat pupil with flared ends, is wired as img/bosses/mora/mora.png. Next for the artist: redraw spellMoraEye_16 so its eye has the same goat pupil (B3); dev wires it when it is in. Move mora1_a, mora_eye_b and mora_eye_b2 to wizardidle-old-ideas/art-options/mora/.

**Eye spell with the goat pupil (2026-12-11):** review/mora/spellMoraEye_16.png redrawn: the eye over the wizard now has B3's pupil (horizontal bar, flared ends); same format, 16 frames, 30 px + 1 px gap. The old slit version is kept as wizardidle-old-ideas/art-options/mora/spellMoraEye_16_slit.png. mora1_a and eyes B, B2, B3 moved there too (B3 is in img). Dev, once the author approves: copy it to img/effects/spells/spellMoraEye_16.png (frames: 16).

**Wired 2026-12-11:** spellMoraEye_16 (goat pupil) is in img/effects/spells and Mora's spell list. Only logro_mora awaits the author.

**Done 2026-12-11:** logro_mora approved and wired (img/ui/achievements/logro_mora.png). Mora art complete; the drop's leftovers (spell strips, icon) can go to old-ideas.

```
Game test
Wizard: level 3, HP 40 / 44, gold 246, faith 289 / 441
Belief: 1 (believer), persona curious
Chapter: Chapter I: The Exile (the wilderness)
Step: bag: Sleeping rough
Path: B   Persona: curious
Goal: kill 14 animals in la_Pradera, la_Cueva, el_Bosque, el_Desierto, el_Pantano
Progress: 5 / 18 (bar)
Home: none   Rescuers: none
Flags on: shrinesClosed, ordersClosed, rescuersLocked
Walls closed (City, Town, Castle, Tower): yes
Story log (newest first):
Zone: Prairie, stage 4
Background: la_Pradera4
On the scene: nothing
Speed x1
Loop: {"frozen":1,"frozenFor":291.5,"simulated":false,"speed":1,"hidden":false,"clocks":[{"name":"watchdog","ms":5000,"dueIn":905},{"name":"silence","ms":60000,"dueIn":52072},{"name":"stats","ms":1500,"dueIn":436},{"name":"event","ms":1500,"dueIn":1193},{"name":"walkPJ","ms":100,"dueIn":10}]}; last event changeLocality, step 2
Console (newest first):
  Kholuxh is entering the Prairie,
  Wants to see other lands
  Is entering the Prairie,
  Kholuxh has seen enough of this place
  Is entering the Prairie,
  Wants to see other lands
  Kholuxh is entering the Prairie,
  Feels the call of the road
  Is entering the Prairie,
  Kholuxh feels the call of the road
Date: 2026-12-12 05:39
Author's note: for some reason the wizard has entered to the same place multiple times
```

```
Date: 2026-12-12 05:52
Author's note: in the character stats it says path taken: the wilderness (old shelter) old shelter is an spoiler
```

```
Date: 2026-12-12 05:56
Author's note: follogint the kill of the gruimling, do not roll random events, just go to the shelpter

enter in the shalter and sleep in th shelter that is  important
```

```
Game test
Wizard: level 7, HP 112 / 112, gold 659, faith 476 / 1121
Belief: -6 (doubter), persona curious
Chapter: Chapter I: The Exile (the wilderness)
Step: bag: Sleeping rough
Path: B   Persona: curious
Goal: kill 10 in el_Bosque
Progress: 1 / 11 (bar)
Home: none   Rescuers: none
Flags on: shrinesClosed, ordersClosed, rescuersLocked
Walls closed (City, Town, Castle, Tower): yes
Story log (newest first):
Zone: Cave, stage 1
Background: filling_la_cueva_la_cueva1_mouth_pantano_cueva_under_1
Filling scene: filling_la_cueva_la_cueva1_mouth_pantano_cueva_under_1
Region: la_Cueva, off-road leg (la_Cueva1 to mouth_pantano_cueva_under), 50% along it
Floor: cueva_floor_off_1
Props (2): cueva_prop_pool at x79, y54; cueva_prop_crystals_green at x35, y24
Made: yes; wizard seed 1060200621
On the scene: nothing
Speed x1
Loop: {"frozen":0,"frozenFor":0,"simulated":false,"speed":1,"hidden":false,"clocks":[{"name":"watchdog","ms":5000,"dueIn":1213},{"name":"silence","ms":60000,"dueIn":6271},{"name":"stats","ms":1500,"dueIn":385},{"name":"master","ms":1500,"dueIn":17}]}; last event innEVFeelsGood, step 0
Console (newest first):
  Kholuxh has the energy to go on
  Kholuxh has reached the Cave and looks around.
  Is entering the Cave,
  Kholuxh has left the Prairie behind
  Sets out to leave the Prairie, bound for the Cave
  Crosses the Prairie on the hunt for Astral golem, who dwells in the Cave
  Kholuxh thinks it over and takes the job
  Kholuxh reads a wanted poster: Hunt: double-headed eagle
  Kholuxh looks over the wanted poster
  Kholuxh sees a wanted post and walks up to it
Date: 2026-12-11 18:36
Author's note: in this scene the cirstals were kinda over the wall and over the water, we need to fix it, if that was an actual prop, we need to check it
```

```
Game test
Wizard: level 7, HP 112 / 112, gold 598, faith 935 / 1121
Belief: 0 (doubter), persona curious
Chapter: Chapter I: The Exile (the wilderness)
Step: proof: Proof for the hunter
Path: B   Persona: curious
Goal: stand in el_Poblado6
Progress: 12 / 13 (bar)
Home: shelter   Rescuers: none
Flags on: shrinesClosed, ordersClosed, rescuersLocked
Walls closed (City, Town, Castle, Tower): yes
Story log (newest first):
Zone: Town, stage 6
Background: el_Poblado6
On the scene: cazador_a
Speed x1
Loop: {"frozen":1,"frozenFor":517.2999999970198,"simulated":false,"speed":1,"hidden":false,"clocks":[{"name":"watchdog","ms":5000,"dueIn":124},{"name":"silence","ms":60000,"dueIn":55125},{"name":"event","ms":1500,"dueIn":958},{"name":"walkPJ","ms":100,"dueIn":-17}]}; last event innEV, step 2
Console (newest first):
  Kholuxh is entering the Town,
  Has left the Forest behind
  Sets out to leave the Forest, bound for the Town
  Kholuxh is exploring...
  Kholuxh says a short prayer
  The warmth of the old shelter stays with him: he feels stronger for a while
  Kholuxh regains his health ( 6)
  Kholuxh rests
  Kholuxh goes back to the old shelter to rest
  Kholuxh wants to rest
Date: 2026-12-12 06:10
Author's note: bug in the moment the wizard decided to go and thank wit the hunter, he hyst appeared in the filling scenes, wizard walked to reach the hunters hut and then complete the quest. hunter only should be on the hut scene.

btw when hunter is leaving, he can walk to the actual hut and vanish, then wizard just select the next event
```

<!-- dev-notes, built 2026-12-12: Chapter I to II (MAIN_QUEST.md) -->
```
Date: 2026-12-12 06:13
Author's note: for all paths, i think the transtion between ch1 and ch2 are overlapped, i think the text about the shires should not be a text. perhaps just say, after a couple of event after complete any o fhte paths, say that the commotion for the exile is okay, so all the other areas are open again (the walled ones as you called them)

in this moment silently the shirens are opened, wayt for me more changes in ch2
```

```
Date: 2026-12-12 06:16
Author's note: ch2 last sometimes 2 seconds wich is not good.

the srite that activate the chapter is not the normal anks, it is a old shire similar to the one he create in future chaptes, small anks,. we need to put a minimum chance to find that one each time he found anormal shrine the chances increase and increes, untils it is 100% , that is the sriwe. 

involve thinkger in this, the stranger is the misterious healer
```

- 2026-12-11 (dev): Path C notes: hut prop shown when the `hut` step opens (mainQuest.js meetProp), shaman NPC loaded on arrival (quests.js onStep); `materials` flagged `first` (mainSteps.js): quests.js mainFirst pauses the carried errand, blocks wish/promote, queues offers, keeps him roaming the Swamp; stat mainquest.errandsPaused. Untested in browser.

- 2026-12-09 (dev): escort follow-up: the stranger who asks is the one who walks behind him, code hop (like entrances walk), human weight 3, achievement logro_escort (uncommon, placeholder, icon asked of art). Walk strips no longer needed.
