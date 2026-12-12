# Map of Wizard Idle

Read this before opening any code. Plain JavaScript modules, no build step; the game opens from index.html. Files marked (dev) load only while developing.

## Root

- index.html: the page shell; loads src/main.js. manifest.json, browserconfig.xml, favicon.ico: install-as-app info.
- service-worker.js: offline mode. Code files network first, art and sound cache first; each deploy gets its own cache.
- TO_TEST_IN_BROWSER.md: checklist of what was built but never run in a browser (the author deletes lines when tested; dev adds new ones). CHANGELOG.md: what changed per release. ideas.md: status, one line per idea (text in docs/ideas/ or the plans), the last three journal entries. README.md: public readme.

## src/ (core)

- dimension.js: one world, one tab: the first tab holds a browser lock and saves; other tabs are read-only "dimensions" that glitch and collapse (off in DEV unless ?dimension=1).
- synth.js: the game's own music: parses song text files (songs/<name>.txt, format in its header) and plays them live with Web Audio, no sound files. Not played anywhere in the game yet. tools/midi_to_song.py makes song files from .mid files.
- main.js: entry point. Connects the page buttons to the game; with `?sim=1` loads src/dev/sim.js, otherwise loads the dev panel when DEV is on.
- config.js: all balance numbers (`config`), the DEV switch (the deploy turns it off), `masterTime` (tick length) and other constants.
- state.js: `state` (the current wizard) and `world` (cemetery, outlives wizards); `saveGame`, `deleteSave`, `freshStart`. Plain JSON in localStorage, keys `wizardidle2:save` and `wizardidle2:world`.
- runtime.js: `fight`, `run`, `ui`: what the game keeps in mind while running. Never saved.
- game.js: name screen, loading a wizard, play time, pause, starting values of the runtime objects.
- loop.js: the one game loop. Named clocks (`every`, `stop`), speed, freeze/thaw, and `simulate/step` for the fast virtual clock.
- events.js: what happens on each master tick: the event picker and every event (explore, inn, shrine, statue, rune, book, loot, offering, revival).
- combat.js: choosing the enemy (normal, boss, hydra), each round, attacks, heals, polymorph, enemy names.
- spectra.js: the seven secret spectra of the Tundra (rare, once each), the prism quest flag (`state.spectra`) and the Rainbow's fusion entrance trigger.
- WALLS AND THE GUILD (author, 2026-12-11): the hunters' guild (quests.js GUILD_SCENE el_Poblado6) counts as the Town (GUILD_ZONE) but is an independent district OUTSIDE the walls: closed Town walls (Chapter I and others) never shut it. Story steps may send him there at any time.
- quests.js: quests (plan archived as completed_QUESTS): `state.quest` (current) and `state.quests` (queue, log, personality); kinds, the queue, steering the walk (`mode`, `steer`), the search and its odds, hooks (`onKill`, `onShrine`, `onStudy`, `onInn`), his own wishes, the offers of inns, the board and posts (`beginOffer`, `suggest`, `decideOffer`), the god's orders and cancel (`godOrder`, `godCancel`) and the Faith scroll section (`scrollHtml`). Numbers in config.quests (placeholders). Also: meeting beats with bubbles (`attentionBegin`, `stops`; events.js `readBoard`, inn beats in `searchInn`), the hunters' guild report (`guildTell`, `guildPay`; events.js `guildEV` = event 6), the quest info scroll (`infoCard`), narrated endings. data/questTexts.js: every quest text (hunt stories per boss and rare school, finish stories, key places `SPOTS`, reward lines, belief lines `LINES`); all listed in the Texts dev mode (Console, groups 'Hunt stories' and 'Quest finished').
- cabin.js: where the healer's cabin stands after a revive by touch (near the stage he fell at while `state.quest` is set; never in Dueñon or Heidan) and which look it has.
- bossEffects.js: extra effects of boss attacks (Medusa's stone gaze, Midas heal, blizzard skip).
- spells.js: spell sprite animation on the spell canvas and which spell is cast.
- wizard.js: levelling, XP, gold, faith from gold, trainable skills.
- belief.js: belief meter (-100 to +100), its four levels, shrine and touch costs.
- fixes.js: the four belief fixes behind switches (config.belief.fixHeld, fixPride, fixUnseen on, fixSaturation off; saturation lives in belief.js beliefMoment). Placeholders until the author plays; tools/belief_balance.py runs the sims. Also in belief.js: `winbackAct()` (the god's act: sign, bag dream, pilgrim, followed dream nudge; called from winback.js and nudge.js) opens a window (config.belief.actWindowMs) in which an Atheist feels passedShrine and dreamAtheist; outside it they are gated (stat belief.gated.*).
- taint.js: the gravedigger's taint (rescuers.js digger, combat.js `rise`): `taintWizard`, `isTainted`, `cleanseTaint(how)` (shrine in events.js prayEV, boss kill in combat.js, time; the Cleanse order is not built: call it with "order"), `taintHealFactor` (divine.js healByTouch), `taintedEnemy` (combat.js setUpEnemy). Numbers in config.taint; saved as state.player.taintedAt.
- divine.js: the god's three touches (wizard, scene, enemy).
- story.js: chapters unlocked by level, history scroll, story events; every chapter shown is kept word for word in `state.chapterBook` (keepChapter) for the Journal's Chapters page (chaptersPageHtml); `chapterHtml(key)` fills a chapter's text slots (place, faith, path, echo, {name}...). data/chapterTexts.js: the text of every chapter scroll (Prologue to Epilogue, `CHAPTER_TEXTS`), with the slot variants; the game and the Texts dev mode both read it.
- travel.js: changing zone and stage, picking backgrounds; crossings between zones (walk across connector and border scenes, `planFight`: a plain fight can stop him mid-scene, mirrored when he walks right to left).
- fillingScenes.js: filling scenes between fixed graph places (docs/plans/SCENES.md): count, seeded recipe (`state.seed`), composing floor + props + front layer into blob urls; data/filling.js has the real floors and props per region (only for legs the author marks as road in Modes > Travel, travel.json `roads`; other legs use placeholder floors) and the props per region, the regions without (Tower, Castle) and the walk band; `fillingLegs` reads the graph route leg by leg, travel.js `crossing()` puts them around the connector steps (or alone for a plain move), render.js `loadBackground` makes them on demand.
- travelGraph.js: the graph is the author's manual links (data/travel.json, from Modes > Travel): `moves(stage)` and `destinations(stage)` are what travel.js picks from (Accessible and Difficult links lead somewhere, Impossible none; a bridge, mouth or stairs point passes the trip on to the stages linked to it; a stage with no link falls back to the typed strings of zones.js). travelCost and route run over the same manual links only (nodes from data/travelGraph.js, tools/travel_graph.py; no generated edges) so quest routes match what he can walk (docs/TRAVEL.md).
- data/castleRooms.js: the Castle's rooms as stages el_Castillo6 to 24 (`CASTLE_ROOMS`, `CASTLE_STAGE_PICTURE` for media.js, `isCastleRoom`). data/castleFloors.js: its three floor maps (layers cg, cb1, ct1 of the travel graph, labels; shown in Modes > Travel > Castle... and on the map scroll). The Castle's stairs are connector points (data/connectors.js stairScenes, `castleStair`).
- data/overlays.js: the scenes that have a front layer (img/places/overlays/overlay_<scene>.png, drawn on overlayCanvas over the wizard and sprites).
- dev/travel.js: dev mode (Modes > Travel): the map of a layer with the cheapest paths from a clicked scene (green move, yellow destination, red too far).  Shift-click a second scene to set a manual verdict for the pair (saved in data/travel.json, applied by travelGraph.js).
- dev/areas.js: dev mode (Modes > Areas): draw normalized polygons over any world-map layer, give each area a name, drag nodes to refine them, right-click to remove one, and save directly to src/data/areas.js through the local server.
- mapMarks.js: what he has discovered, drawn on the world map (`state.marks`): kinds of mark (portal towers with their flash once awake) and the pictures to stack at each spot; add a kind there for any new map object.
- mapWalk.js: the way between two points of a world map kept on walkable ground: a search over a 250 px grid where the `_zone` polygons of data/areas.js (Modes > Areas) are land and everything else costs 5 times more; `walkWay` (the red line in ui/scrolls.js drawQuestPath, the wizard marker in fillingScenes.js fillingSpot) and `pointAlong`.
- achievements.js: unlocking and listing achievements.
- away.js: time away (plan archived as completed_AWAY): settles away time / 108 on load (faith, gold, levels, soft dead, permadeath and the poem) and reloads a long-hidden page. awayMath.js: its formulas; data/awayTexts.js: its texts; numbers in config.away.
- stats.js: counters, totals and records (`stats.count/add/max/min`), play time. Read by achievements and stats pages.
- audio.js: `playSound(name)`, volume 0.3 for every game sound.
- media.js: `art(name)` and `snd(name)` give file paths (see Media).
- utils.js: small pure helpers (random, chance, number format).

## src/data/ (content tables)

- enemies.js: families, sprite variants (`enemySprites`, `max` = how many numbered sprites), gold flag.
- areas.js: named, normalized polygons drawn in Modes > Areas and saved from the local dev server. Names ending in `_zone` match a zone ID; multiple suffix parts (for example `_N_zone` and `_S_zone`) are drawn as one quest region.
- zones.js: zones, stages, their enemies, boss, destinations.
- spells.js: spell sprite sheets (name_frames), school, display name.
- bossAttacks.js: each boss's attacks, frame counts, scene spell and its start frame.
- achievements.js: achievement list. dreams.js: the dream pool (plan archived as completed_SLEEP; texts in docs/ideas/dreams.md). src/dream.js picks tonight's dream (shuffle bags) and applies its belief effect.

## src/ui/ (drawing and menus)

- diceTable.js: the dice house table and its five dice on propsCanvas (img/places/dice/); the wizard throws from the left, the gambler mirrored; a magnified table (dice_zoom_<style>) with the big dice d1-d6 tumbling shows on the scene's left.
- render.js: heading (HP, XP, gold, faith), console, backgrounds, wizard and enemy drawing and idle animation.
- layout.js: sizes everything from the window, portrait or landscape; the text scale (screen height x browser text size x the player's choice) and the toolbar size come from prefs.js.
- prefs.js: device preferences (text size, sound) in `wizardidle2:prefs`; settings section at the top of the help scroll (scrolls.js updateHelp).
- menu.js: toolbar buttons: btn1 Wizard (Character, Inventory, Faith; its picture is his portrait per tier, render.js toolbarPortrait), btn2 Journal (Quests, Quest log, Chapters), btn3 Records (Stats, Achievements, Other wizards), btn4 Map, btn5 Beyond (Bestiary, Cemetery, Kill), btn6 Settings. scrolls.js: parchment scroll pages (updateWizard, updateJournal, updateRecords, updateKill, updateHelp, map; TAB_SETS lists the ribbons); the map legend explains the area and exact-target markers, and tapping the active quest opens its existing quest card. Zone-wide targets use matching `_zone` polygons from areas.js, drawn with a translucent fill and rounded corners, while exact scene, inn and shrine targets keep the X marker. statsPages.js: the Character, Inventory and Faith pages (Wizard scroll) and the Stats page (Records scroll). bestiary.js: kill scroll's bestiary page. cemetery.js: kill scroll's cemetery page (a tomb per dead wizard, name and age carved in the tomb font, the secondary scroll on tap; erased = cracked tomb). scrollCards.js: the two small scrolls over the main ones, secondaryScrollHtml (card with picture, title, text: quests, inventory, cemetery) and alertScroll (small parchment note: Kill and forget-quest confirmations).
- bossAttacks.js: plays boss attack strips, scene spells, earthquake shake, Medusa's gaze.
- enemyMoves.js: how normal enemies attack (sprite moved by code plus an effect).
- entrances.js: how enemies arrive (glide, float, rise, jump, flicker, walk; mages also fade in; rare mages and the mage bosses through fx_portal_* strips).
- towerMap.js: the Tower's and the Castle's floor maps (BUILDINGS: one pile at a time, closing and tapping remembered per building; the Castle's spot on the world map is gate_castillo or the castle's own spot) on the map scroll: a pile of loose pages over the world map, the wizard's floor straight on top, the others crooked; tap a square of the floor column to bring that floor up (page slides in from the bottom); room names are text over the pictures. Data in data/towerFloors.js (FLOORS with labels, ROOM_AT: scene -> floor and x/y until the Tower graph exists). `?tower=3` (dev) shows the pile anywhere.
- text.js: `markup(html, slots)`: game texts are HTML; `[sprite]` becomes an inline icon, `{name}` and other slots are filled.
- dom.js: `el(id)` shortcut. src/minigames/sixFiveFour.js: the dice game in town houses.

## src/dev/ (dev)

- tests.js: the dev panel (left): modes buttons, speed, pause, back to the game, command line, notes box. The old scenarios, pickers and main quest tests are gone (git tag devtools-v1 has them).
- chapterTools.js: read-only chapter tools of the dev panel (status box, chapter map, story log). switches.js: next spell / next enemy attack hit for a number (run.devHit, run.devEnemyHit in combat.js), next fight a boss or rare, filling scenes on/off (run.noFillings), map click teleport.
- wizardTools.js: level (through addXP), HP, faith (faithChange), belief (belief.js setBeliefDev), gold and personality controls. saves.js: named checkpoints of the whole save (localStorage, dev key) and the quick new wizard.
- ultragod.js: the ultragod bar floating under the scene (speed 1x/3x/10x/pause, >F >E >S >I >B forced next event, T map teleport, Fl fillings, S/L quick checkpoint) and an ULTRAGOD tick: while on, wizard touch = next enemy attack 1M, enemy touch = next spell 1M.
- panel.js: left and right side panels (float over the game on small screens).
- music.js: music mode: pick, edit and play a song (songs/ or the review drop's .song.txt), restarts on every edit, Save to game writes songs/<name>.txt.
- sounds.js: sounds mode: pick a scene and a sound, cut/speed/fade/volume, play together.
- art.js: art mode: a files table (review drop, local files, game files picked by folder), the scene and an alt scene under it to compare, frame size found by itself, one viewer for sheets.
- scenes.js: scene picker shared by both modes (wizard moves, enemies, bosses, spells, objects, backgrounds).
- soundNeeds.js: list of moves still needing a sound (delete a line when approved).
- texts.js: texts mode: drops of chapters (data/chapterTexts.js), dreams (data/dreams.js) and console lines (phrase lists read from the game code and zones, story beats from STORY.md); shows the picked text in the chapter scroll, the dark of the night or the console, and edits it live in the notes box.
- notes.js: notes box (in the texts mode it becomes the text's editor). review.js: reads the review drop.
- sim.js: fast simulation mode (`?sim=1&seed=7&god=active&until=100&set=name:value`). bots.js: the god bots it uses.

## tools/

- faith_balance.py: faith and belief sims (groups of bot gods and settings, plots) and belief_balance.py: the belief-fix sims (time share per level, belief by source). travel_graph.py: builds src/data/travelGraph.js from the maps and zones.js and checks it (--compare with the old strings, --paths <stage> <png> to draw the cheapest paths). serve.py: local server without caching, note saving, and the review drop at review/. land.py: lands a work branch on dev-repo in the main folder by itself (run after every commit by hooks/post-commit, with `git config core.hooksPath tools/hooks`). odds.py: achievement odds in a second from a playtest's odds-data.json (players who quit at random, counters projected, suggested tier). playtest.py: runs many simulations headless and writes docs/playtests/<date>-<name>/ (summary.md, runs.csv). cut_sounds.py: cuts the approved sounds of sound_cuts.txt into snd/. to_ogg.py: turns whole mp3/wav/flac files (or a folder) into game .ogg files, same settings; never convert sounds by hand.

## Vocabulary of places

- **Scene:** a static scene where things happen (a stage's background). All scenes are 256 x 96 art px (the viewer shows 96 rows); there is no short version (data/sceneRows.js: `SCENE_ROWS`, the rows the viewer shows). Art in img/places/<zone>/<scene>.png (healer's cabins in places/curandero/).
- **Connector:** a special scene made of two or more scenes that the wizard can walk in reverse (bridges, stairs, mouths, ladder, pier). data/connectors.js: `connectorScenes`, `stairScenes`, `mouthDoors`.
- **Border:** a static scene that joins two regions, no special rules other than the wizard can walk it in reverse (no battles or events inside, maybe in the future). Art in img/places/borders/border_<from>_<to>.png, drawn with the zone `left` on its left; data/connectors.js: `borderScenes`.

## How it connects

- Start: main.js, then game.js loads or creates `state`; loop.js starts the master clock every `masterTime`; each tick events.js picks an event.
- Everything the player sees is derived from `state` (saved) plus `fight/run/ui` (not saved); a fight is lost on reload. Saving happens through `saveGame`.
- Combat: an enemy event calls combat.js; each round the wizard casts (spells.js, wizard.js), the enemy answers (ui/enemyMoves.js, or ui/bossAttacks.js plus bossEffects.js for bosses). Kills feed wizard.js (XP, gold) and stats.js.
- Scenes: travel.js picks the zone, stage and background; render.js draws it; entrances.js brings enemies in.
- God and story: divine.js (touches) and belief.js (belief) change faith, HP and enemies; story.js unlocks chapters by level. Plans: docs/plans/for_implementation_faith.md, docs/plans/ERASURE.md.
- Every count goes through stats.js, so achievements and stats pages read one source.

## Media

Code asks by plain name; only src/media.js knows folders. A name that fits no rule is warned in the browser console during development.

- Images: img/wizard/<cast|walk|pray|fall|petrify|unpetrify>/ (anim_<name><tier>), img/wizard/poses/, img/enemies/<family>/ (el_golem1..., run_<sprite>, ram_<sprite>, polymorph/), img/bosses/<boss>/ (boss and anim_<boss>_<attack>), img/bosses/hydras/<hydra>/, img/effects/<spells|scene|fx>/ (spell*, scene_*, fx_*), img/places/<zone>/, img/story, objects, ui, ui/achievements, app.
- Sounds: snd/<schools|wizard|creatures|places|ui>/<name>.ogg. A new sound name needs a rule in media.js first.
- Sprite strips are one row of frames side by side; frame height is the image height. Usual frame width: equal to the height when the width divides evenly; spells 30x30 (1px gap); fx_* each their own size; scene_* 256x96; boss attacks 104x80 (boss 64x64 at 36,12); hydra strike/cast/idle 84 wide, grow 64 wide.
- Enemy variants are numbered (el_golem1, el_golem2...); `max` in data/enemies.js says how many.
- Sound volume: the game plays everything at 0.3; the sounds mode can try other volumes and notes them.
- Files from outside are renamed first (short, lowercase, `_`, the kind's prefix; source goes in docs, never the file name).
- The old root folder ogg/ is not used by the code.

## Dev tools

- Run: `python tools/serve.py` (port 8000, or give another), open http://localhost:8000. DEV in config.js must be true.
- Panels: left holds the dev menus; Modes open on the right: Sounds, Art, Texts, Areas. The game waits while a mode is open. Hide from Help, Developer tools.
- Notes box: type a comment; "Capture moment" freezes the technical details; "Save to file" appends to docs/sound-notes.md, docs/art-notes.md, docs/dev-notes.md or, from the Texts mode, docs/history-notes.md (the edited texts, to copy into the code) (localhost only, via serve.py).
- Review drop: the folder wizardidle-review/ beside the main folder, outside the project (tools/serve.py serves it at review/ from any working folder). Roles drop new art and sounds only there, never in img/ or snd/; dev copies an approved file into the game. Add a line to its index.txt: `date | who | file | game file it would replace, or - | short note`. Art and Sounds modes list them newest first. Delete handled lines and files.
- Achievements: every time one is added, give it a tier in src/data/rarity.js and re-run `python tools/playtest.py --name achievement-rates --seeds 12 --setting idle:god=idle --setting active:god=active` (its summary lists the share of runs earning each); the bots do not do everything (no studying, inns, runes), so judge those by hand.
- Playtests: `python tools/playtest.py` (see its help) or open index.html with `?sim=1`.

## docs/

- Top level (inboxes and index): ROADMAP.md: stages ahead. ARCHIVE.md: finished items, append-only, never read. dev-notes.md: the one notes file for the author (bugs, improvements, talk with dev). art-notes.md, sound-notes.md (saved from the dev tools box), thinker-notes.md (design notes moved there): role inboxes. MAP.md: this file.
- STORY.md: the story's design: notes per chapter, the console beats (the texts mode fetches them); the scroll texts themselves are in src/data/chapterTexts.js. Its review page is in artefacts_tests/ (README there); after changing STORY.md run `python artefacts_tests/build_story_scrolls.py`.
- SOUNDS.md: sounds pending (approved, to cut, to choose) (stays here: the musician role and the sounds mode use it). TRAVEL.md: plan to replace the hand-typed destinations with a graph computed from map coordinates (soft costs, bridges, built for the dynamic scenes) (stays here: travel code comments and tools point at it).
- plans/: feature plans still being built, with their decisions. DECISIONS.md (settled choices and why, append-only, not read in normal work), DAYNIGHT.md (day clock, suns and moons, region air, night light, rest and the clock; weather later), ERASURE.md (what follows the god's final win and erasure), ETYMOS.md (Etymos breaks into elemental fragments: minibosses, secret bestiary, achievements), for_implementation_faith.md (belief, faith, revive plan), LANDSCAPE.md (big-screen landscape: scrolls in columns beside the game, sharp scene snap), MAIN_QUEST.md (the fate path: the main quest chain, its forks, chapters by quest step, robes as inventory items), MAPS.md (map revamp: what is left of the coast, border scenes, Heidan, names on the maps), PROFESSIONS.md (reagents, recipes, vendors), QUEST_ACHIEVEMENTS.md (draft quest achievements), SCENES.md (filling scenes between fixed places), SCENE_SPELLS.md (the wizard's super-critic, staff and story scene spells), STATS.md (stat names and playtest tools). Finished plans are appended to wizardidle-old-ideas/completed_<NAME>.md.
- ideas/: idea text by topic (story.md, world.md, creatures.md, extras.md, dreams.md); ideas.md (root) lists them one line each. Open only the topic you work on.
- data/ (generated results): playtests/ (results of simulation runs, written by tools/playtest.py) and travel-captures/ (map snapshots from the travel mode, written by tools/serve.py). Both stay at docs/playtests/ and docs/travel-captures/ because the tools write there.
