# Ideas & development journal

The index of Wizard Idle v2: where the project stands, one line per idea, and the latest journal. Each idea's text lives in its plan or topic file: open only the one you are working on.

- Release notes → [CHANGELOG.md](CHANGELOG.md) · the route ahead → [docs/ROADMAP.md](docs/ROADMAP.md) · file map and rules → [docs/MAP.md](docs/MAP.md)
- Settled choices and why → [docs/plans/DECISIONS.md](docs/plans/DECISIONS.md) (add rows at the end; no need to read it)
- Finished things go to [docs/ARCHIVE.md](docs/ARCHIVE.md) with `cat >>`; never read it.
- The author's old notes and art sources (2014–2018) live outside the repo, in the sibling folder `wizardidle-old-ideas/`.

## Where we are

- **Branch:** `dev-repo` (v2 work). `main` is the live site, so merge only when playable.
- **Released:** 2.2.0 live since 2026-11-18 (animations, arrivals, boss attacks, belief, bestiary, cemetery, XP bar; 2.1.0 on 2026-11-12: cleanup and speed). **Now:** stage 3a; the dev test bar, the stats module and the playtest tools are built, with a baseline. **Next:** the faith stats and playtests ([for_implementation_faith.md](docs/plans/for_implementation_faith.md)); then the story with the faith rebalance.
- **Live:** [camayal.info/wizardidle](https://camayal.info/wizardidle/) serves 2.2.0 from `main`; `/legacy/` serves the frozen `v1.0.0` tag (not linked anywhere).

## Inboxes (notes from the dev tools, one per role)

[dev](docs/dev-notes.md) · [art](docs/art-notes.md) · [sound](docs/sound-notes.md) · [thinker](docs/thinker-notes.md). Each role reads only its own; a note for another role is moved there, and a handled note is cut to the archive.

## Ideas (one line each; the text is in the linked file)

New idea: one line here, its text in the matching file. Nothing here is a commitment.

**With a plan**
- Map revamp: ground and aboveground maps, delta and beach with nagas, bridges, border scenes → [docs/plans/MAPS.md](docs/plans/MAPS.md)
- Faith rebalance, belief levels, rescuers → [docs/plans/for_implementation_faith.md](docs/plans/for_implementation_faith.md)
- Hotspots (nudging by clicking the scene): design waits for approval → [docs/plans/HOTSPOTS.md](docs/plans/HOTSPOTS.md)
- Professions: reagents, items, vendors → [docs/plans/PROFESSIONS.md](docs/plans/PROFESSIONS.md)
- Stats for almost everything, playtest tools → [docs/plans/STATS.md](docs/plans/STATS.md)
- Souls of erased wizards in the final battle → [docs/plans/ERASURE.md](docs/plans/ERASURE.md)
- Scene spells for bosses and the wizard → [docs/plans/SCENE_SPELLS.md](docs/plans/SCENE_SPELLS.md)
- Soft sleep, dreams and nightmares → [docs/plans/SLEEP.md](docs/plans/SLEEP.md)
- Dynamic scenes, map of places, exits → [docs/plans/SCENES.md](docs/plans/SCENES.md)
- The story script, every scroll → [docs/STORY.md](docs/STORY.md) (review page in `artefacts_tests/`)

**Story** → [docs/ideas/story.md](docs/ideas/story.md)
- Finish chapters III–XI and the final battle (the 2018 arc, the "in sin" switch)
- King Midas hits ×4 · wizards from the past help · story notes kept in `src/story.js`
- Death management: a rare true death · the fallen and dead sprites (skull as a warning)
- Story art: the hooded healer, his true form, the shrine · bosses return except Midas, the Tower refills, the staff's random name

**World** → [docs/ideas/world.md](docs/ideas/world.md)
- Map revamp: fog, inner maps, travel favour · dynamic scenes from the author's layers · discoveries in the scene

**Creatures** → [docs/ideas/creatures.md](docs/ideas/creatures.md)
- The old creature list · new races and statues with art ready (nagas, salamanders, yaktaurs…)

**Other** → [docs/ideas/extras.md](docs/ideas/extras.md)
- The 13 placeholder achievements · real offline mode · background notifications · levelling pace (XP per enemy)
- Unused sprites (card game, town, shops, boss crowns) · pixel-art UI tiles · ideas from the v1 code comments · what's already built

---

## Journal

Newest first; keep the last three, cut older ones to the archive.

### 2026-11-25: Long phone screens
- Later the same day: more settings (prefs.js: volume steps, wake lock, shake, vibrate, fightLines; state.js exportSaveText/importSaveText; combat.js marks round lines `print(..., true)` = minor). Buttons (export, import, reset): the author picked C (red seal, made 14 px tall): img/ui/settings_btn_rest/down.png as a 3-slice border-image on `.setBtn` (caps 8, middle repeats, --bu = one art pixel). Map scroll title is always Map, region name under the map (zoneName).
- New src/prefs.js (text size, sound; `wizardidle2:prefs`). layout.getEM multiplies the em by heightScale (tall phones: H/W over 16:9, cap 1.3) x browser root font / 16 x the chosen size; layoutPortrait sizes the toolbar from the same height factor (tb, step 4% gap, heading grows, name plate narrows; btnClose follows column 3). Gear button (settingsbtn, replaces ?) opens the help scroll with two ribbons, settings and faq (ui.scrollViews.help, TAB_SETS.help); settings are lines of name + control (slider/switches, drawToggle takes any on/off); the version is 2.3.0-dev since 2.2.0 had been left unchanged through all the new work; the sound is a switch (scrolls.drawToggle, toggle_* art, look A), the text size is a slider drawn by scrolls.drawSlider from the artist's slider_* pieces (3-slice track on a canvas, ticks, CSS thumb). Not seen in a browser (no node here): check a 20:9 phone, the large sizes in the console and scrolls, the toolbar and the slider. More settings later.

### 2026-11-24: Fights on crossings
- A crossing (travel.js crossing/planFight) may stop for a plain fight: render.walkAcross steps carry fightSpot and fight(resume); crossFight stops the event clock, mirrors pjCanvas/npcCanvas/spellCanvas with CSS (render.setFacing, ui.facing; bossAttacks shake keeps the mirror), combat.startCrossingFight runs getEnemy(plain) and defeatEnemy calls run.crossFightDone instead of nextEvent; a fall calls run.crossFightAbort (shows the destination stage). Spot 0 going right, 160 (mirror image) going left, so nothing jumps. config.balance.pFightInCrossing (0.1); stat travel.crossingFights. Simulation: 20-30 crossing fights per 40-level run, no errors. Not seen in a browser: check the mirrored look (boss-free), the god's touch areas swapped, the scene spells (full-scene ones are not mirrored on purpose). Dev panel > Connectors has a 'Walk it with a fight' button (travel.withFight) to test it at once. Idea: mirror the full-scene spell too, and tune the chance after playtests.

### 2026-11-24: First border scene
- border_gruta_duenon wired: a border is a static scene joining two regions, walkable both ways, no events yet (vocabulary in docs/MAP.md). `borderScenes` in data/connectors.js, `crossing` in travel.js picks the direction by the zone on its left; art in img/places/borders (media.js rule border_). Point linked to la_Gruta2/3 and el_Duenon1/2 by hand edits of travelOverrides, graph regenerated. Not tested in a browser. Idea: when more borders arrive, mirrored art or enemies inside could be a design call.

### 2026-11-20: Scene art wired, front overlays
- The artist's review queue is done: two files replace game art (la_pradera2, ground map stone bridge), the rest is copied into img/places/future, connectors and overlays with media.js rules. A front layer (overlayCanvas, src/data/overlays.js) draws over the wizard for mina_cueva1 and mina_cueva_2; untested in a browser (no way to run it here). Later the same day: the future scenes became numbered stages in zones.js and the game travels by the author's manual links only (src/travelGraph.js moves/destinations, old strings as the fallback). Open: la_playa1-6 need a zone (enemies, boss) before they can be stages; connector halves (bridges, mouths, stairs) are art in img/places/connectors, not yet shown on a trip; floor shaft in ladder mine side vs the walk line.

### 2026-11-17: Bestiary headings, the enemy leaves, boss entrances
- Stats for most of the game (the author's decision, docs/plans/DECISIONS.md): every stat now also counts per world, so achievements (the player's, decided today) outlive permadeath. New counters for wins, damage, falls by enemy, zone and level, time away (soft dead, permadeath, saved by the touch), the dice house, dreams seen, chapters, the kill button and the cemetery; the list is in docs/plans/STATS.md. Achievement ideas wait in the thinker's inbox. A 4-run simulation to level 40 ran clean.
- The elementals arrive by their element (the author's dev note): a new "element" arrival in src/ui/entrances.js under the artist's strips, the author's picks (img/effects/fx/fx_elemental_<fire|thunder|frost>_enter: fire A flame pillar, thunder A single strike, frost B crystal crown; 10 frames of 48 x 48, body from the reveal frame). A first version drawn by code was dropped (frost not nice enough). They leave by fading out while drifting towards the wizard (the author). The entrance plays its school's sound (Fire, Thunder, Frost, like the spells). Checked frame by frame in a headless browser.
- The bestiary's Bosses heading waits for the first boss met, Secrets for the first hydra.
- When the wizard falls the enemy leaves its own way in, backwards (playLeave in src/ui/entrances.js), instead of vanishing at once. Ten bosses that walked in now arrive by what they are: two new kinds, slam (a heavy leap, squash and shake) and slither. The dev tools' Enemy: arrival has "arrive" and "leave" for every sprite. A 2-seed simulation to level 40 (185 falls) ran clean; the look still needs the author's eye.
- Mage boss portals (Doria, Midas, Rainbow) grown to 90% of their art (70% was too small; King Skeleton's arch stays full size). The killing blow now takes the wizard's last HP when it lands (enemyAttack in src/combat.js freezes the game until then), so he no longer falls before a boss's scene spell reaches him; the author checked both in the game.
- The rest message no longer counts the recovered HP twice (wakeUp in src/events.js), so "totally renewed" shows only after a full recovery.
- Chapter keys fixed in src/story.js (IX at 160, X at 190, the Heidan event at 199, XI at 200; Chapter IV now shows at 90). Chapters with text queue up (chapterRead in src/story.js, called when the scroll closes), so two close together no longer overwrite each other; dev test "Two chapters at once (9 to 30)".
- tools/to_ogg.py: whole mp3/wav/flac files or folders to game .ogg (mono, game names, skips existing unless --force); cut_sounds.py now shares its writer. Ticks the author's Oggify note.
- Hydra entrance sounds: the author's inf + burst pairs fused per hydra (burst on the reveal frame), cut and volumed in the Sound mode, wired in playHydraEnter (src/ui/entrances.js); getHydra plays the generic `hidra` only on a regrow.

### 2026-11-17: Prologue after the scene, a wizard of spells only
- Two dev notes. The Prologue opened before the scene was drawn: the first run levels the wizard from 0 to 1 before the scene and the wizard are on screen. A chapter scroll now waits for the scene's background and the wizard's sprite (whenSceneReady in src/ui/render.js) and pauses the game at once, so nothing starts behind it.
- "It is a wizard after all, only spells": the three Physical staff hits left his spell tiers (tier 0 keeps five spells, tier 1 two); bosses keep them in their bossSpell lists, and the staff still breaks pots and crates. The cast animation's staff slash went with them. A 2-seed simulation to level 40 ran clean.

### 2026-11-17: Time away, numbers and code
- Built docs/plans/AWAY.md: lastSeen in the save, settlement on load (src/away.js, formulas in src/awayMath.js, numbers in config.away, texts in src/data/awayTexts.js as placeholders: soft-dead line candidate 1, poem draft A). Estimates table added to AWAY.md. Left for later: the hidden-page slow motion and the slowed sound (thinker advises only a sound fade cue; not built, needs the audio module to track the music); reloading a soft-dead wizard still gives the old weak self-revive (the "left again without touching" answer is pending); the protected-chapter rule (no absence death there) is not applied yet; the poem is on a scroll, not over the dark scene as the thinker briefed.
- Wired the artist's ground effects (fx_ground_a-c, fx_ground_boss_a-c in img/effects/fx; the d pair was dropped as not nice enough) into the "rise" entrance and leave (src/ui/entrances.js): a random one of three per arrival, 1 art px per sprite px, ground row on the feet, sprite raised by the effect's own frames (a/b show at frame 3, up at 7; c at 1 and 5). Boss set is picked by sprite width, so Herbus and kkck leaving use it; kkck still arrives with his own dirt mound. Hydra leave strips (anim_hydra_<effect>_leave) wired in leaveHydra: the hydra sinks behind the ground line, hidden by frame 9. Not seen in a live browser by me; only a headless run to level 20 for load errors.
- 2026-11-18 (dev): time away finished: soft dead is saved (state.meta.softDead, awayHours) so a reload or a quick second visit keeps him down and the hours add up; protected chapters (config.away.protectedLevels) never fall or die from absence. The slowed return sound is not wired: it needs the musician's file and a rule in media.js.
- 2026-11-18 (dev): removed the dev panel's freeze on a hidden page (src/dev/tests.js); dev sessions run on like the live game.
- 2026-11-18 (dev): away poem is a shuffle bag of the thinker's 8 poems (world.poemBag), shown by poemInDark in src/ui/render.js; scroll path removed. Still open: the slowed return sound (musician).
- 2026-11-18 (dev): Inventory = second tab of the stats scroll (statsPages.js inventoryPageHtml, state.artefacts saved when an artefact is found); belief meter bar in the Faith section; away poems added to the Texts mode. The staff has no icon yet (img/objects/stuff.png is a pile, not a staff): ask the artist for a staff icon.
- 2026-11-18 (dev): the belief meter lives in a Faith scroll on the prayer button (btn4, next to the map), not in Stats; faith lines moved there.
- 2026-11-18 (dev): the dev panel's own freeze is gone and src/away.js watchHidden now runs in dev too: hidden = frozen, long absence = reload and settle, same as live.
- 2026-11-18 (dev): the artist's five staff icons (img/objects/staff_<design>.png) are on the Inventory page; statsPages.js maps each tier to its design.
- 2026-11-18 (dev): inventory is a grid of square slots (slotHtml in src/ui/statsPages.js, inline styles, slot = 3.5 em); not run in a browser yet. Asked the thinker about themed scroll backgrounds (cemetery grass, wooden crates), in thinker-notes.
- 2026-11-18 (dev): wired the approved move sounds (first SOUNDS.md table): playSoundAt in audio.js, MOVE_SOUND by family in enemyMoves.js, attackSounds in data/bossAttacks.js. Not tried by ear yet. Left: the second table (Midas, Rojo, Fenix, Goro, Skeleton, Rainbow... their files are not cut yet) and the 'still to choose' list.
- 2026-11-18 (dev): src/dev/notes.js noteText: in the 'sound' mode the live details always go in the note (they were only kept after Capture, so the author's approvals saved as '-'). Six empty entries dropped from docs/sound-notes.md; the author must re-save the approvals. Musician has nothing to cut yet.
- 2026-11-18 (dev): wired the second batch of approved sounds (25 boss moves + Golem slam): tools/sound_cuts.txt now takes speed/extend/fade out; attackSounds + mutedLanding in data/bossAttacks.js; negative start holds the boss animation back (lead in ui/bossAttacks.js); spell() got a silent flag. Conflicts (Rojo slam/punch, Skeleton curse, Arcangel lightning) kept the SOUNDS.md files. Not run in a browser or heard by me.
- 2026-11-18 (dev): tools/synth_demo.html: one tune played by a plain Web Audio synth (A) and by a WebAudioFont soundfont (B, jsdelivr), so the author can hear both before choosing how to make our own music. Asked the musician: feasible; author leans plain Web Audio first. Not heard or run by me.
- 2026-11-18 (dev): wired the faith scroll redesign: img/ui/faith/ (media.js rule), #scrollText[data-page] set in scrollOpen for per-scroll CSS, beliefMeter in statsPages.js is layered (conic mask for the lit glass), updateFaith skips identical html so the candle keeps animating. Not seen in a browser by me.
- 2026-11-18 (dev): the author heard both synth demos and chose A, the plain Web Audio synth (no soundfont, no library). Next, if asked: a note-list bench in tools/ and a render to WAV for snd/. Still open: stingers, loops or both.
- 2026-11-18 faith scroll: level name in title font, spaced caps, stars, per-level colour, more space before stats (docs/SCROLLS.md has no note on the label; art for it would be a later sprite option).
- 2026-11-18 ribbon bookmarks wired for the kill and stats scrolls (RIBBON_SIDE in src/ui/scrolls.js, default left because the close button is top right); achievements (this run / historic) and map layer ribbons wait on decisions in docs/dev-notes.md.

- 2026-11-18 (dev): achievements ribbons wired: cemetery entries carry an `achievements` map (menu.js realKill, away.js dieAway); tabPages() in src/ui/scrolls.js shows run/all ribbons only when world.cemetery holds earned achievements. Old/sample cemetery entries simply have none.
- 2026-11-18 (dev): achievements list spacing: .achRow cells in index.html (padding 0.7em, wider icon gap); tweak there if still tight
- 2026-11-18 (dev): logro_capricorreturns added (combat.js: cemetery has logro_ultimocapricor); art requested in docs/art-notes.md (icon + static frame idea). Faith meter bug: faithBtn filled before display:block so clientWidth was 0.
- 2026-11-18 (dev): rarity tiers in src/data/rarity.js (set from the achievement-rates playtest + judgment); rule: re-run the playtest when adding an achievement (MAP.md). Next: artist makes one seal colour per tier (frame C, icon B for capricorreturns).
- 2026-11-18 (dev): achievement layers (logro_frame, picture-only logro_*, logro_seal_<tier>) approved and wired in img/ui/achievements; no_logro still a full icon (could become frame grey + lock).
- 2026-11-18 (dev): tools/odds.py (bootstrap of playtest runs + random quitting, counters projected); logro.set stores first.achievement.<name>. Found: libros, runas, tabernero, tocado have no trigger in code yet (no logro.set call). Never seen by bots: tocado, capricorreturns, eagle, namesake. Leaving numbers (25% in hour 1, mean 15 h) are guesses.
- 2026-11-18 (dev): rarity tiers re-set from tools/odds.py output; hydramystery and never-seen ones kept by judgment.
- 2026-11-18 (dev): wired logro_libros, logro_runas, logro_tabernero, logro_tocado (100 god touches, config.touchedAchievement) and the missing eagle trigger (combat.js, cave sprites animalejo12/13); namesake compare now ignores case. Belief meter already built (belief.js), its dev note archived. Next: playtest + odds.py re-run.
- 2026-11-18 (dev): own music built as code, no WAVs (author's call): src/synth.js (text song format + Web Audio player), src/dev/music.js (Music mode: edit, play, Save to game), songs/ folder, serve.py /songs POST and /__list/songs. Musician drops <name>.song.txt in the review drop. Next: decide where songs play in the game (stingers, loops or both).
- 2026-11-18 (dev): wired the 8 seals with wider notched tails (artist option A, author approved); art note archived. Unused rare options b/c/d left in the review drop for clerk.
- 2026-11-18 (dev): ribbon icon losing rows when opened: placeScrollTabs now snaps the ribbon pixel size and positions to whole device pixels (src/ui/scrolls.js). Not seen in a browser; if it still happens, look at the ribbon art itself.
- 2026-11-18 (dev): bestiary ribbon icon hidden by the page (author, second report; pixel snapping did not fix it): ribbon z-index 1000 and the gap after the title is now measured in placeScrollTabs so the page starts below the open ribbon. Not seen in a browser.
- 2026-11-18 (dev): author found the bestiary ribbon bug is the slow page build (many sprites): ribbon now repaints before the page renders (setTimeout 0), both ribbon bodies stay loaded (toggle display), bestiary imgs decoding=async. Idea: build the bestiary in chunks or lazy-load sprites if it is still slow.
- 2026-11-18 (dev): wired the artist's C15 ribbons (18x29) and ten 9x9 icons; RIBBON_W 18, RIBBON_ICON 9, RIBBON_H_REST/OPEN 25/29, icon at x 3, y 7 (11 open) in src/ui/scrolls.js. Trial files C/C13 etc. left in the review drop for clerk.
- 2026-11-18 (dev): ribbons too large (author): RIBBON_SCALE 2 -> 1.5 (still snapped to whole device pixels); ribbons start RIBBON_TOP=3 ribbon px below the roll's top with scrollBackUp z-index 2 over ribbons z-index 1, so the roll covers their first rows. Not seen in a browser.
- 2026-11-18 (dev): ribbon test per author: ribbons now hang over the top of the roll (RIBBON_TOP 0, z-index 3 over the roll's 2), RIBBON_SCALE 1.8. The tucked-under-the-roll look is RIBBON_TOP 3 + ribbon z-index 1 if wanted back.
- 2026-11-18 (dev): ribbon test 2: RIBBON_SCALE 1.6, RIBBON_TOP -2 (starts above the roll, over it) because at 0 the start looked mid-roll.
- 2026-11-18 (dev): ribbon test 3: RIBBON_SCALE 1.5, RIBBON_TOP -6 (4 ribbon px higher still, author).
- 2026-11-18 (dev): ribbon test 4: RIBBON_SCALE 1.55, RIBBON_TOP -5.
- 2026-11-18 (dev): ribbon position and size approved by the author at scale 1.55, top -5. Note: ribbon pixel size is rounded to whole device pixels (placeScrollTabs), so scale changes jump in steps on some window sizes; kept because the author likes the current look.
- 2026-11-18 (dev): RIBBON_SCALE 1.51 (author).
- 2026-11-18 (dev): RIBBON_SCALE back to 1.5 (author).
- 2026-11-19 (dev): toolbar dead at start fixed: disableMainButtons no longer overwrites saved handlers on a second call; enable only restores saved ones.
- 2026-11-19 (dev): docs cleanup: SCROLLS.md archived whole (pilot done, no spread to other scrolls); STATS, AWAY and ROADMAP trimmed to what is still open; finished parts in docs/ARCHIVE.md.
- 2026-11-19 (dev): docs cleanup 2: SCENE_SPELLS boss effects and FAITH sections 1-2 archived; FAITH has a status paragraph. SCENES.md is untouched: no scene engine exists yet.
- 2026-11-19 (dev): step 1 of docs/plans/MAPS.md done: the sea strip at the left edge of las_dunas1..5 is painted out (the artist's files, approved by the author). New bug noted in dev-notes: the tab never restarts after inactivity (empty console), needs a repro.
- 2026-11-19 (dev): installed the approved maps (img/ui/mapa.png = mapa_b4, img/ui/mapaboveground.png = mapaboveground_b); mapLayerFor in src/ui/scrolls.js picks the map (el_Heidan aboveground), used by the map button and the marker. Heidan map x/y kept as they were (they sit on the new clouds). Not run in a browser yet. Left in docs/plans/MAPS.md: the beach zone la_playa, the portals as the wizard's path, bridge and border scenes, the walkable Dunes shore.
- 2026-11-19 (dev): map scroll ribbons built (MAP_PAGES in src/ui/scrolls.js, ui.scrollViews.map); Heidan spots moved onto the aboveground map (3 = NE portal, 4 = SE stairs, 5 = SE portal, altar = ruby pedestal). Not run in a browser. Ground map spots still to re-check against the new art.
- 2026-11-19 (dev): ground map spots checked on the new mapa.png; only the Dunes (and la_Mina5) sat in the sea and were moved to the beach sand. Others fine.
- 2026-11-19 (dev): fixed the game not starting: the map ribbons commit had deleted disableMainButtons, enableMainButtons and updateAchievements from src/ui/scrolls.js (restored).
- 2026-11-19 (dev): map scroll title shows just "Map" on layers the wizard is not on (long names overlapped).
- 2026-11-19 (dev): installed the approved underground map (option F2 from the review drop) as img/ui/mapaunderground.png. Bookmark icons (cloud, mountain, cave) still being drawn by the artist.
- 2026-11-19 (dev): installed map bookmark icon set 2 (cloud, mountain, cave) into img/ui/ribbon/icon_map_*.png.
- 2026-11-19 (dev): freeze after hibernation: the save beat in src/state.js now reloads when it wakes late (>= away.minSeconds) without a visibility event. Root cause of the empty clock list (all clocks gone, nothing queued) not found; if it still freezes, check the browser console for the [away] warning and red errors. Added loop.loopInfo().
- 2026-11-19 (dev): the freeze after a long inactive tab also happens on main on the author's phone (so not only laptop hibernation). The late-wake reload (1a2e2f9) is on dev-repo only; verify on the phone once released. Root cause (all clocks gone) still open.
- 2026-11-19 (dev): freeze root cause found: src/game.js start() only called nextEvent when settleAway returned "none", so "drift" (away 5+ min, not fallen) never started the master clock. Fixed; also an events.js watchdog (startWatchdog, loop.idle) restarts the picker after 20 s with no clock, unless fallen/paused.
- 2026-11-19 (dev): installed the approved ground map with the reworked Prairie bridge (artist option C4: volcano spring joins the river in a Y, S-curved river, Prairie extended into the south gulf) as img/ui/mapa.png. The Prairie bridge is now near map pixel (125,145) and the river runs a bit further south: map spots by the old channel and on the south Prairie coast still to re-check (docs/plans/MAPS.md question B open).
- 2026-11-19 (dev): checked every existing map spot (stage x,y in src/data/zones.js) against the new ground map C4: all on land, none moved. Spots for the future scenes, from the artist, as x,y fractions of the 250 px map: Prairie bridge 0.5,0.58 (125,145); Swamp bridge 0.724,0.2 (181,50); beach la_playa about 0.916,0.32 (229,80), author still to choose between the north-east beach and the south-west palm sand. No place data exists for these yet, so nothing to wire until the scenes are built.
- 2026-11-19 (dev): author decided: la_playa = north-east beach; the south-west palm sand is a second beach, only next to the lake and only reachable from the surrounding zones (recorded in docs/plans/MAPS.md). Needs its own zone/destinations design later.
- 2026-11-19 (dev): installed the approved aboveground map rework (artist option C2: puffy cloud edges, 14 decorative clouds) as img/ui/mapaboveground.png. Portals and stair arrivals unchanged, so the Heidan spots stay valid.
- 2026-11-19 (dev): author corrected: the south-west palm sand is the Dunes (las_Dunas), not a separate beach zone. MAPS.md updated.
- 2026-11-19 (dev): installed the underground map rework (artist option G2, warm brown rock) as img/ui/mapaunderground.png as a base to keep working on. Author wants the ground-map cave and mine entrances to match it exactly (with the artist).
- 2026-11-19 (dev): installed underground option G2b (G2 with the three mine ends aligned to the ground entrances, plus daylight at the six entrances) as img/ui/mapaunderground.png, base for more cave-like work with the artist.
- 2026-11-19 (dev): installed underground option H2 (more cave-like caves: side nooks, pillars, sheen) as img/ui/mapaunderground.png. Entrances unchanged; mine and volcano unchanged.
- 2026-11-19 (dev): installed the ground map with the south road, second bridge (centre 166,162) and fisher's pier (artist option P1b; pier tip 150,171, centre 150,168) as img/ui/mapa.png. The Prairie bridge (125,145) crosses only the volcano spring; the south is also reachable over the Dunes' sand land bridge. The pier is a new place still to add. Travel network (generated edges + water test from the art) proposed, awaiting the author's go.
- 2026-11-19 (dev): wrote docs/TRAVEL.md: the travel graph plan (nodes = scenes plus waypoints, generated edges with soft terrain costs, Dijkstra, travelCost/route interface, built to serve the dynamic scenes; rivers cost, rocks walkable). Not built; waiting for the author's go.
- 2026-11-19 (dev): built the travel graph (TRAVEL.md steps 1-3 and 5): tools/travel_graph.py, src/data/travelGraph.js, src/travelGraph.js, config.travel. Derived destinations match the old strings about 70%; the game still uses the old ones, switch waits for the author. Overlay as a PNG only.
- 2026-11-19 (dev): built the travel overlay as a dev mode (Modes > Travel, src/dev/travel.js): map per layer, click a scene for its cheapest paths coloured move/destination/too far. Untested in a browser (no node here); step 6 still waits for the author.
- 2026-11-19 (dev): Travel mode curation: shift-click a pair, set green/yellow/red/auto, save to src/data/travelOverrides.js (applied by travelGraph.js), capture map + verdicts to docs/travel-captures/. Clicking an edge line itself is not supported (pairs are picked by their scenes). Untested in a browser.
- 2026-11-19 (dev): Travel mode reworked (source/target lists, weight buttons, change coord, save regenerates graph; game stops while open). Untested in a browser (no node here). Later: click on an edge line itself.
- 2026-11-19 (dev): Travel mode: add future-scene and connector points (travelPoints), red drawn see-through. Untested in a browser.
- 2026-11-19 (dev): Travel mode shows direct links only (neighbors() in travelGraph.js, config.travel.difficultLimit 150), bigger circles. The game adapter moves()/destinations() still use shortest-path costs: when step 6 happens they should become the direct green/yellow links.
- 2026-11-19 (dev): Travel mode: layer buttons beside the map, per-spot count of green+yellow direct links. Untested in a browser.
- 2026-11-19 (dev): Travel mode: weight buttons moved above the map, Delete source point removed (dangerous). Untested in a browser.
- 2026-11-19 (dev): Travel graph reset on the author's request: config.travel.manualLinksOnly = 1 makes tools/travel_graph.py write 0 edges, travelOverrides emptied (old state in commit 18743d0). Set it to 0 to get the computed links back.
- 2026-11-19 (dev): el_volcan scenes recoloured (dark basalt rock, approved version A, from the artist); the new underground map waits for approval.
- 2026-11-19 (dev): new underground map installed (artist option A + ladder + chamber floor). Travel points added on 'under': future_cave_NW (60,44), future_chamber (80,132), ladder_cueva4_mina2 (112,162). The (130,120) volcano mouth and the chamber link: the graph is blank, author links by hand.
- 2026-11-19 (dev): Travel mode: source marked with a black dot, link numbers removed, several targets by shift-click (tgts list). Untested in a browser (no node here).
- 2026-11-19 (dev): Travel mode: small number beside each spot = its manual links (red 0 = not done). Untested in a browser.
- 2026-11-19 (dev): aboveground map installed (artist: crisp A, ground at 50%, stairs B with cloud puffs). Same 250x250, so travel points on 'above' keep their spots.
- 2026-11-19 (dev): Travel mode: Deselect all and Hide/Show numbers buttons (showNums). Untested in a browser.
- 2026-11-19 (dev): Travel mode: weight buttons under the layer buttons (left of the map); layers ordered above, ground, under. Untested in a browser.
- 2026-11-19 (dev): aboveground map replaced by artist option clouds_a (small cloud islets at both stair ends). Ground map clouds at the stairs: with the artist.
- 2026-11-19 (dev): Travel mode: Deselect all and Hide numbers moved to the left column. Untested in a browser.
- 2026-11-19 (dev): Travel mode: plain click on another layer than the source picks a target (cross-map links). Untested in a browser; if it still fails the author should say what happens.
- 2026-11-19 (dev): ground map replaced by artist option clouds_c_v2 (5 sky-colour clouds over each stair tip). Only open sea changed; map spots unaffected.
- 2026-11-19 (dev): Travel mode: Tools section, Align to source, Future<->connector switch, notes per added point (travelPoints[].note, kept by serve.py, <=500 chars). Notes only editable once the point is in the graph (save + reload). Untested in a browser.
- 2026-11-19 (author, idea): in the future every connector (bridges, stairs, ladder...) becomes a real scene; for now they are the important links of the travel graph. Switch them with the Future<->connector button when each gets its scene. The three built-in bridges are generator waypoints and can't be switched yet.
- 2026-11-20 (dev): Travel mode: future=circle, connector=square (pending points too, they showed a fixed square so the Future<->connector switch looked dead); verdict counter is per page session (touched set). Untested in a browser.
- 2026-11-20 (dev): Travel mode: selected added points list their type (circle/square) above the link info; shapes bigger. Swap logic itself read fine; if it still fails the author should say which point and what the tip says.
- 2026-11-20 (dev): Travel mode: link list moved under the map; a new source clears the targets. Untested in a browser.
- 2026-11-20 (dev): Travel mode: pending points magenta; Future<->connector works on built-in bridge/pier/stairs (travelPoints entry with the same name; travel_graph.py changes that node's kind instead of adding one). Bridges still cancel river price by name list, whatever their type. Untested in a browser.
- 2026-11-20 (dev): Travel mode: future scenes magenta, pending = dashed outline; Check connections button (lost(): components over neighbors(), all but the biggest group are ringed and listed). Cave-mouth twins and the castle's five scenes count as one spot each. Untested in a browser.
- 2026-11-20 (dev): artist drew 27 future + 31 connector scenes in the review drop; open questions saved in docs/dev-notes.md (walk line rows, mouth types, mirrors, wiring). Nothing wired yet.
- 2026-11-20 (dev): bridges as scenes on a trip: src/data/connectors.js lists the scenes, travelGraph.connectorsBetween finds the bridges of a trip, render.walkAcross plays them (east to west mirrors only the walk). Untested in a browser (no node here). Later the same day: stairs (up right, down left) and mouths (stop at the opening, fade, walk on) too, openings read off the art in data/connectors.js; only zone-changing trips cross connectors. Ladder (door steps, positions 150 and 122 read off the art) and a dev panel Connectors picker (travel.connectorTests) added. enter_mine_S plays as a tunnel step after (in) or before (out) the underground side of mouth_dunas_mina (a guess). Fights inside connector scenes and jumps still to do. Pier: an explore branch (events.js, config.balance.pPier) plays pier_land, pier_end (3 s stop), then back left; placeholder numbers.
- 2026-11-20 (dev): connector walks died on scenes.js localizarBocadillo (places[scene] undefined, so the wizard stayed off screen); fixed. Trick for next time: headless Edge (msedge --headless=new --dump-dom, tools/serve.py) with a temp module page calling render functions, document.hasFocus forced true, logging to document.title.
- 2026-11-20 (dev): connector scenes registered as scenes (connectors.js connectorSceneInfo; map dot via travelGraph.pointSpot). Events inside and stage entries wait for thinker: chance, scene length, enemy list of a connector (zone it joins? either side?), mirrored cast.
- 2026-11-20 (dev): walkAcross ends with him standing in his place (no walk-in after the last connector scene), author's request.
- 2026-11-20 (dev): bridge overlays wired (overlays.js, img/places/overlays); spring wall shifted 3 rows (feet row 60). Leaving inn/dice house now exits to the street at the door and walks right into the next scene (render.leavePlace).
- 2026-11-20 (dev): TRIAL walk line +2 px everywhere (headLevel 0.109375 -> 0.1015625, layout.js + game.js); revert by restoring the number if scenes look floaty.
- 2026-11-20 (dev): trial walk line raised to 6 px (headLevel 0.0859375); overlays drawn for feet row 60 will need shifting up if kept.
- 2026-11-20 (dev): trial walk line now 4 px (headLevel 0.09375); overlays drawn for feet row 60 need shifting up 4 rows if kept.
- 2026-11-20 (dev): taller bridge overlays + 6 stairs overlays wired (overlays.js).
- 2026-11-20 (dev): south and swamp bridge overlays cut 2 top rows (rail was too tall).
- 2026-11-20 (dev): south and swamp rails cut 2 more rows (4 total); the stairs front railings were disliked and removed from the game; artist asked for short ornaments instead.
- 2026-11-20 (dev): stairs newel-post overlays wired to test (overlays.js); LANDSCAPE.md plan exists, question 1 answered (columns appear when needed).
- 2026-11-20 (dev): Beach zone wired: la_playa scenes, ten naga sprites (la_naga), bosses lamia and greater_naga, couple-of-bosses support. Open: names of our own for the champion and oracle, real boss attacks, beach altar, water spells.
- 2026-11-20 (dev): Water school added (placeholder art/sound copied from frost); art and sound notes left. Next: boss attacks for the lamia and greater naga once the author picks them.
- 2026-11-20 (dev): beach boss attacks and sea-jump entrance chosen by the author (lamia: maelstrom, tidal wave, serpent gaze; greater naga: tide charge, fury slaps, coil crush); notes left for artist and musician; media.js now finds anim_<boss>_ files of bosses with an underscore in the name.
- 2026-11-20 (dev): beach boss moves wired with placeholder strips and scenes (lamia charm via config.balance.charmChance, a placeholder number); entrance and sounds pending.
- 2026-11-20 (dev): water bolt, whirlpool, spark and the naga sting art approved and wired (the sharpshooter shoots fx_sting). The delta is dropped; the beach is the only coast zone. Next: sea-jump entrance, boss move sounds.
- 2026-11-20 (dev): lamia sea-jump entrance (entrances.js, kind seaJump) as a trial; the greater naga follows if the author likes it (move him to the seaJump list). Splash sound pending.
- 2026-11-20 (dev): lamia jump starts in the visible sea; lamia and greater naga added to the medium boss box (render.js npcBox); the greater naga keeps the sand rise (author likes it).
- 2026-11-20 (dev): lamia jump faster; greater naga sandBurst entrance (burrow with a sand palette, bigger); dev console lists one boss per line (run.forceBoss). Artist asked for the real beach boss powers.
- 2026-11-20 (dev): la_playa6 renamed la_playa5 (the Beach now has scenes 1-5; the author's numbering slip). Maelstrom scene spell final art wired; tidal wave art awaits the author's verdict.
- 2026-11-20 (dev): lamia strips, naga tide charge (strip + scene) and both 64 px sprites wired; fury slaps and coil crush get a path (he moves to the wizard) and an optional attack.hit frame; their strips are being redone by the artist.
- 2026-11-24 (dev): greater naga fury slaps and coil crush final art wired; the beach bosses' art is complete (sounds pending). Docs reorganized into docs/plans by the clerk; dev-notes/sound-notes/ideas tidy postponed by the author.
- 2026-11-24 (dev): committed the author's map-spot and travel-override edits, regenerated the travel graph, cleaned synth.js (dead commented copy removed), added tools/midi_to_song.py (MIDI to song text). Idea: a Music-mode button to import a .mid straight in the browser (needs the converter ported to JS); songs are not played anywhere in the game yet.
- 2026-11-24 (dev): freesound_community added to the in-game credits (the other Pixabay names in docs/SOUNDS.md still wait for the author's word).
- 2026-11-24 (dev): camping wake-up walk done. Desert tent entrance needs a new scene (el_Desierto tent exterior): asked from the artist in art-notes; wire it in STREET_DOORS/DOORS of render.js when it arrives.
- 2026-11-24 (dev): second-tab paradox built (src/dimension.js, read-only mode in state.js); untested in a browser (no node). Test: open two tabs of the game with ?dimension=1. Idea: more glitch kinds later (rain of letters, scene tearing).
- 2026-11-24 (dev): second-tab guard closed: read-only until claimed (state.js allowSaving), localStorage heartbeat fallback without Web Locks. Untested in a browser.
- 2026-11-24 (dev): the 29 approved sfx are wired (snd/creatures; attackSounds; arrivalSound in entrances.js). Untested in a browser. Open: healing_rain and divine_light sounds have no caster; Medusa poison strike, whirlwind, eclipse still unchosen.
- 2026-11-24 (dev): "First earned by" done; lamia attack animations were already wired. The la_Mina2 rail is in the art (la_mina2.png): for the artist, left in dev-notes.
- 2026-11-24 (dev): faith meter stick (statsPages.js, .faithStick in index.html) and the boss-blank-before-a-move fix (ui/bossAttacks.js: canvas cleared at the first frame, not at the start) done, untested in a browser. The Texts console error is fixed (a newline inside a string, texts.js:170). The belief meter marker art and the la_Mina2 rail are in art-notes for the artist.
- 2026-11-24 (dev): belief meter marker art B (needle on a bead, 5x11) wired in place of the stand-in stick; untested in a browser.
- 2026-11-24 (dev): travel console edge outline + note box removed; la_mina4 option A copied in; sea-coloured boss spells are art, sent to art-notes. la_Mina2 option C waits for the author's yes.
- 2026-11-24 (dev): la_mina2 option C copied in; rail note archived.
- 2026-11-24 (dev): boss hits raise belief (config.belief.weights.bossHit 1.5), heal touch costs x0.5 (config.belief.healCostFactor), travel console layout + Optimal path done; all untested in a browser, numbers are first guesses. Left in the travel note: source/target scene viewers, edge length as dynamic scenes.
- 2026-11-24 (dev): dynamic scene count per edge (travelGraph.dynamicScenes, config.travel.pxPerScene 40) shown in the travel console; the rate is a guess to tune. Not used by the game yet.
- 2026-11-24 (dev): desert tent entrance wired (STREET_DOORS el_desierto_taberna -> el_Desierto1, door x 180 read off the art by eye; check it); la_pradera9 option B copied in. Untested in a browser. Leaving the desert inn still has no inside door x (DOORS), so he leaves by the plain walk.
- 2026-11-24 (dev): approved art copied in (sea spells, Rainbow cape C, healer hood C, tavern A for el_poblado, spectrum x7 in img/enemies/spectrum). Left: tavern fix for la_ciudad and el_desierto taverns (artist), Rainbow spectrum event wiring (dev).
- 2026-11-24 (dev): Travel console scene viewers: the game scene is the source's first scene, Alt/Alt2... viewers sit in the console's place (like art mode; connectorScenesOf in data/connectors.js). Untested in a browser (no node). Author's travel links committed.
- 2026-11-24 (dev): checked that the game does use the travel graph (travel.js -> travelGraph.js moves/destinations from the author's manual links, zones.js strings as fallback); the old dev-notes line saying otherwise was stale and is corrected. Open: border scenes list (artist reviews map/coords/scenes first).
- 2026-11-24 (dev): Dunas2 underground inn code scaffolded behind config.balance.dunesInn (off) while the artist draws the room; the shop half waits for the professions vendors.
- 2026-11-24 (dev): Dunas2 underground inn wired (art A2 + old man D, config.balance.dunesInn = 1, NPC idle by code in render.js IDLE_NPCS). Idea for later: a blink or sway idle needs art; shop half = professions vendors.
- 2026-11-24 (dev): Rainbow spectra wired (src/spectra.js, hooks in combat.js, events.js, entrances.js, state.spectra; config pSpectrum, prismSpectrumBoost, prismChance, all placeholders). Waiting on the author's pick of fusion A/B/C and prism A/B/C in the review drop (wizardidle-review/rainbow/); the fusion strips are 256x64, so playStripEnter needs a wide-frame option when wired. Untested in a browser (no node).
- 2026-11-24 (dev): spectra: fusion B and prism B wired; last spectrum dead -> achievement logro_spectra (icon pending, artist options in the review drop) and the Rainbow comes at once with the fusion (run.forceOnce/forceBoss); dev console Spectra tab. Untested in a browser (no node).
- 2026-11-24 (dev): dev-notes cleaned: finished or already-planned notes (sea-colour spells, submaps, Etymos, spectra, caravans, battle AI, dynamic scenes, beach transitions) moved to the archive; kept open: border scenes, music, travel notes, connectors, dice house, revive near the quest, Gruta mouth.
- 2026-11-24 (dev): healer cabin near the quest path (src/cabin.js: cabinSpot, state.quest, nearest allowed stage by travelCost; no cabin in Dueñon/Heidan; looks wild/town/city/cave, art pending, LOOK_ART lists the ones wired). Untested in a browser (no node). The quest system itself is not built: it must set state.quest.
- 2026-11-24 (dev): the four cabin looks wired (img/story/curanderobg_wild/town/city/cave); scrolls.js hides the map dot for any curanderobg*. Clerk may clear the round-one options in review/healer.
- 2026-11-24 (dev): mouth_gruta_cueva (Cave to Grotto crack) registered: ENTRANCES in tools/travel_graph.py, mouthDoors 160/160, three links in travelOverrides (la_Gruta3 | mouth ground side, la_Cueva2 | under side), art swapped to the ground=Grotto convention. Big canyon opening waits for the artist's redraw.
- 2026-11-24 (dev): big Grotto canyon entrance wired as mouth_dunas-pradera_gruta (+ _under), overlays in img/places/overlays (data/overlays.js), links la_Pradera13 and las_Dunas5 to the ground side, la_Gruta1 and 2 to the inside. Untested in a browser.
- 2026-11-24 (dev): pier excluded from planFight (travel.js), so no fight can land on a pier scene. The pier visit never used planFight, so if the author still saw a fight near the pier it was a neighbouring bridge or border crossing: ask which.
- 2026-11-24 (dev): dev connector walks got From/To stage pickers (devWalk in src/dev/tests.js); the old walk always ended in the start stage, which looked like a teleport back after a crossing fight. Untested in a browser (no node).
- 2026-11-24 (dev): crossFight waits for run.spellUntil (set in spells.js for every spell) before un-mirroring, so the last spell frames stay mirrored. Untested in a browser.
- 2026-11-24 (dev): dev connector walks pick From/To by themselves (travel.js stagesFor: first stage pair whose crossingSteps equals the walk; crossing() split into crossingSteps + planFight). Untested in a browser.
- 2026-11-24 (dev): pier_land.png replaced by the artist's grass version (pier is in the Prairie); pier_end had no sand.
- 2026-11-24 (dev): walkWizardTo moves by requestAnimationFrame (same 11 px per 100 ms), frame still every 100 ms; the 100 ms clock is a fallback for background tabs. Untested in a browser. If still clippy, the 4-frame walk strip is the next suspect (artist: more frames), the loop's 50 ms tick is not involved now.
- 2026-11-24 (dev): mouth labels built from zones[].name (connectors.js mouthLabel) instead of the raw Spanish point names. Clerk asked to sweep grammar in console strings and update the FAQ.
- 2026-11-24 (dev): wakeUp after camping calls exploreOn() (extracted from the event picker's last branch) instead of walking back to offset 0, so he walks on from where he woke. Not another random event: other events assume offset 0. Untested in a browser.
- 2026-11-24 (dev): las_dunas2.png sign moved from x 208 to 150 (enemy stands at x 192-224); sand patched by copying the strip 26 px left. Swamp bridge direction checked: map and art agree (Prairie west), bridgeLeftZone stays (the swamp stages sit west of the bridge point), only its comment fixed. Crossing fights are in code (mirrored right to left, not stairs/ladder/pier), never seen in a browser. Only border scene is border_gruta_duenon, already named right.
- 2026-11-24 (dev): dice table wired: src/ui/diceTable.js (own propsCanvas under the characters, table at x148 y27, five dice spots, tumble strip 14 x 40 px mirrored for the gambler, faces 4 px), render.js loadBackground shows it and goInside walks him to WIZARD_AT_TABLE (80); sixFiveFour.rollTurn throws the dice instead of the old spellMiniDados_18 (entry left in data/spells.js, now unused). Untested in a browser: check his stand spot, the table position and the walk away. Desert style art is in img/places/dice, waits for the tent.
- 2026-11-24 (dev): dice throws only the dice in play: tumble sheet is now five rows (one die per resting spot, 560 x 200), banked dice stay on the table (sixFiveFour banked{}, diceTable throwDice(byWizard, rolled, kept), clearDice between turns); a mirrored throw uses the mirrored spot's row. Untested in a browser.
- 2026-11-24 (dev): dice tables shortened to 21 px (waist height), table y 27 -> 36 so its floor line stays; beer table in both dice-house backgrounds moved 20 px left.
- 2026-11-24 (dev): the gambler (jugon) stays while the wizard walks out of the dice house: clearNPC moved from sixFiveFour into leavePlace's fade callback (render.js). Untested in a browser; the other callers of leavePlace still clear the NPC before it, as before.
- 2026-11-24 (dev): desert tent dice (docs/plans/DESERT_TENT.md): run.tentDice + TENT_DICE in diceTable.js, explore event allows el_Desierto, goInside walks to the table when the interior has no door, leavePlace clears the NPC on doorless interiors too, dev scenario 'Dice in the desert tent'. Untested in a browser. The tent keeper sprite is still jugon (overlaps the counter); buying visits wait for professions.
- 2026-11-24 (dev): the desert tent has a street door but no door inside: goInside now fades him in at his place (then to the table for dice) and leavePlace fades him out where he stands, instead of walking out right and back in. Also changes the desert inn sleep (same entry and exit). Untested in a browser.
- 2026-11-24 (dev): jugon_poblado and jugon_desierto (32x32, same layout as jugon) wired through GAMBLER in events.js; the NPC name only picks the sprite (no name checks anywhere else). Untested in a browser.
- 2026-11-24 (dev): quests engine built (src/quests.js, config.quests placeholders): state.quest {kind, giver, text, target, phase, searched, secret, reward}, state.quests {queue, log, persona}; steer/mode in travel.js and events.js (restless and changeZoneChance off while on a quest, search forces the kind's event with rising odds, a long search goes down the queue), hooks onKill/onShrine/onStudy/onInn, wishes by needs + personality; dev tests group Quests. Untested in a browser; the sim only checked that it loads. Still to build: Faith scroll orders and cancel (by belief), inn offers (touch NPC/door), quest scroll page, cemetery note for an unfinished quest, quest icon and parcel art stand-ins, stats for the bots. Idea: restrict targets by level (late zones too early now).
- 2026-11-24 (dev): quests part 2: offers (inn host at arriveToRest, board in the City and wanted posts in 8 regions via exploreEV/readBoard), the touch suggests (npcBtn = take, centerBtn = leave) and belief decides (config.quests.obey), kind 'seek' (go and ask for work), Faith scroll Quests section with Forget it and three god orders (statsPages.js, scrolls.js click handler). Console text only: no board/post art. A 3-seed sim to level 60 now takes ~22 h of play instead of ~15 h: quests slow progress, to check in the playtests. Not done: cemetery note for an unfinished quest.
- 2026-11-24 (dev): quest giver 'human': SAFE_ZONES in quests.js (placeholder list), config.quests.pHuman 0.01, sprites comerciante/viejo loaded as NPC in exploreEV, cleared after the answer in readBoard.
- 2026-11-24 (dev): Faith scroll split into Faith and Quests ribbons (TAB_SETS.faith); quest rows with up/down/drop (godMove, godDrop in quests.js; Q.manual stops the nearest-first sort); orders as buttons on top. Stand-in icons from other ribbons; untested in a browser (no node here). Idea: quest-kind icons from the author's old sprites.
- 2026-11-24 (dev): map shows the quest route (questPath in quests.js, drawQuestPath svg in scrolls.js); drawn once when the map opens or a ribbon is tapped, not live. Untested in a browser. Idea: also show it live and mark the next stage.
- 2026-11-24 (dev): secret quests (SECRETS in quests.js: prism from spectrumSeen, rune via config.quests.pRune, hidden at first Volcano arrival), atheist rule (makeQuest returns null for shrine kinds, orders disabled). Story movement limits not built: no such limits exist in the code yet, so quest targets ignore them until the story adds them. Untested in a browser. Idea: a queued shrine quest could be dropped when he turns atheist.
- 2026-11-24 (dev): map quest path gated by belief (believer or devout only), per the author's decision in QUESTS.md. Untested in a browser.
- 2026-11-24 (dev): map path replaced belief gating: line only with DEV, ring only when the quest names the place (questNamesPlace; only the prism quest is excluded). Untested in a browser.
- 2026-11-24 (dev): quest history folded (ui.questLogOpen, .questLogToggle); lists up to 10. Untested in a browser.
- 2026-11-24 (dev): author's art picks: ribbon icon = exclamation (one-colour style), order buttons = stone ring file + independent middle symbols (stacked in code), parcels a/b/c random per delivery, City board A, wanted posts a/b/c random per region; artist finalizing, dev wires after. Zones with no quest giver at all (no inn, board or post): el_Castillo, el_Duenon, el_Heidan, el_Volcan (only the first-arrival hidden-shrine whisper), la_Torre, la_playa. Idea: put secrets there later (like the Volcano whisper), and mind the story movement limits.
- 2026-11-24 (dev): quest art wired: img/ui/ribbon/icon_faith_quests, img/ui/faith/icon_order_* (ring + mid stacked in CSS .orderIcon), img/objects/prop_* and item_parcel_a-c; props drawn with loadNPC in readBoard (npcBox: prop_wanted_post is 24 wide). The parcel shows only in the quest row, not at the inn. Untested in a browser.
- 2026-11-24 (dev): quest scroll layout: .questOrders 3-col grid, .orderBtn (whole button), subtitles Divine orders / Errands, <br> after the title. Art asked in docs/art-notes.md (stone plate; up/down/X). Untested in a browser.
- 2026-11-24 (dev): board/post props appear on arrival (events.js exploreEV, READ_SPOT=122 untested position); offer rates cut (inn .3>.12, board .08>.03, post .05>.02, human .01>.004, wish .04>.02). Artist started on the quest stone plates.
- 2026-11-24 (dev): travel phase picks explore with config.quests.pTravelExplore (0.75) in quests.eventPick; search phase unchanged.
- 2026-11-24 (dev): seek quests (his own wish) only target inns; board/post only by chance in exploreEV. Artist options for the stone plates await the author's pick (review/quests/stone, A/B/C).
- 2026-11-24 (dev): stone art wired (img/ui/faith/order_plate_*, btn_up/down/x_*; CSS vars --n/--p/--d set inline by STATES in quests.js; click handler now matches [data-quest]). Old icon_order_ring removed. Untested in a browser; plate text size .7em and symbol offsets are guesses.
- 2026-11-24 (dev): order plate text was pushed out of the plate by a % padding (relative to width); now absolutely placed at 52% from top, white with a shadow.
- 2026-11-24 (dev): Past quests heading is now a plain .subtitles span (+ .questLogToggle for the click), same as the other subtitles.
- 2026-11-24 (dev): order plate text 0.7em -> 0.95em.
- 2026-11-24 (dev): turnUp sets q.cool (config.quests.turnUpCooldown 8) and resets q.searched; eventPick skips the roll while q.cool>0. Cause of the repeats: searched kept growing so the find chance sat at findMax 0.6 per event.
- 2026-11-24 (dev): quest page headings Divine orders / Errands use the title font, centred, 1.6em (.questHead), still red; Past quests unchanged.
- 2026-11-24 (dev): headings back to the plain .subtitles markup of the other pages; Past quests centred (block).
- 2026-11-24 (dev): wakeUp cleared the NPC before leavePlace; now only when camping (events.js wakeUp).
- 2026-11-24 (dev): orderWait message full width (grid-column 1/-1), grey italic as NONE_YET.
- 2026-11-24 (dev): HUMANS = comerciante only (viejo stays in the Dunes inn). Art asked: strangers + offer / X / check bubbles (art-notes.md). To wire after approval: stranger list in quests.js HUMANS, bubble drawn over the NPC during readBoard/offer, swapped at decideOffer.
- 2026-11-24 (dev): prop_* NPCs drawn on overlayCanvas (render.js drawFrontProp/clearFrontProp, cleared by clearNPC). Untested in a browser.
- 2026-11-24 (dev): strangers + bubbles wired (img/story/stranger_*, bubble_quest/yes/no; render.js showBubble on overlayCanvas; readBoard has a 4th step for humans; decideOffer returns accept). Bubble offset (-14,-14 sprite px) is a guess. Untested in a browser.
- 2026-11-24 (dev): quests.offerKind weighted by config.quests.offerKinds per giver (placeholder weights).
- 2026-11-24 (dev): offerKinds split wanted into rare/boss (quests.js beginOffer passes how to MAKERS.wanted); wishes use pWantedRare 0.7.
- 2026-11-24 (dev): secret quest 'medusa' (quests.js SECRETS/onArtefact; started in bossEffects at the first petrify, completed in events findRuneOrBook artefact branch; target zone el_Desierto, forced event = study). Secrets now: prism, medusa, rune, hidden. Untested in a browser.
- 2026-11-24 (dev): secret quests ask before X (scrolls.js askForgetSecret, ui.questConfirm, quests.isSecretAt); note uses parchmentNote like killClick. Untested in a browser; note position (right of X, under the row) is a guess.
- 2026-11-24 (dev): big quest request from the author (guild report, texts per boss/rare school, scroll spacing + info scrolls, step-by-step meetings with bubbles, rejection by belief/personality/god touch). Order chosen: meetings first. Art asked for guild + info scrolls (art-notes.md).
- 2026-11-24 (dev): readBoard is now 5 beats (call out / stop-or-ignore / job told / answer / leave); quests.attentionBegin/stops, config.quests.pStop + stopCurious; suggest() also nudges the first choice; bubbles on boards drawn on npcCanvas. TODO of the same request: guild report (needs art), texts per boss/school, scroll spacing + info scrolls, inn bubbles. Untested in a browser.

- 2026-11-24 dev: hunt stories in src/data/questTexts.js (10 per boss, 10 per school); author to review wording. Next: scroll spacing + info scrolls, guild report (art options in review/guild awaiting author pick), inn bubbles.

- 2026-11-24 dev: inn meeting in beats (offer, answer, then sleep); bubble floats at the NPC spot when the inn draws no keeper (tune position). Errand rows spaced 0.9em.

- 2026-11-24 dev: finish narratives (DONE_STORIES) and key places (SPOTS) in questTexts.js; known zones refused with a line (config.quests.pKnownPlace). Guild report later will reuse the hunter NPC with an interaction.

- 2026-11-24 dev: quest info scroll wired (img/ui/quests, infoCard in quests.js); guild art being redone (hunter in strangers' anatomy, big hut F as the whole stage).

- 2026-11-24 dev: guild wired (event 6 guildEV, quests.guildTell/guildPay, img/places/el_poblado/el_poblado_cazadores*). Pending: 8 new strangers in review/guild/strangers await the author.

- 2026-11-24 dev: reward lines (REWARD_STORIES) and boosted study quests (study_book/rune/statue/text stories with {gain}); studyBoost=2 placeholder.

- 2026-11-24 dev: LINES (questTexts.js) = belief-based lines for the god's touch; quest lines no longer use the colon form.

- 2026-11-24 dev, state for the next session (quest system nearly done): all untested in a browser (no node here). Open: (1) 8 new strangers in wizardidle-review/guild/strangers/ wait for the author's verdict, then add the approved ones to HUMANS in quests.js and copy to img/story; (2) tuning guesses to check when playing: bubble spot at inns with no keeper (render.js showBubble), guild door x (render.js STREET_DOORS 128 / DOORS 25), READ_SPOT 122, info card text positions (index.html .questFrame), config.quests numbers (pStop, studyBoost 2, stepTime 2800, pKnownPlace .15, offerKinds); (3) author reviews all texts in Texts mode (questTexts.js); (4) stale CHANGELOG bullet 'Past quests centred and red'; (5) the old option files in the review drop (quests/stone, strangers options) can be cleaned.
- 2026-11-24: walk line reverted to row 28 in normal scenes; raised (row 24) only in connector scenes, via headLevelShare(scene) set in loadBackground and layout.
- 2026-11-24: quest limit doubled (queueMax 3 to 7, 8 in all) at the author's request.
- 2026-11-24: Volcano statue stop moved 18 px back (STATUE_BACK in events.js); tune the number if still on lava.
- 2026-11-24: quest postponement fixed (promote first, then push; 3rd demotion or lone quest is abandoned and a wish replaces it; config.quests.maxDemotions 3). Full review list in docs/dev-notes.md.
- 2026-11-24: wanted post/board shown on scene entry (new onScene hook in pickRandomBackgroundForCurrentZone), walk-out after reading, post 4 px back (npcBox). Untested; tune the 4 px.
- 2026-11-24: border exit fix: last border step enters from OFF_LEFT (step.border flag in travel.js, render.js walkAcross).
- 2026-11-24: quests round 2 partly done: paused-first order, boss mult 2.5, huntFell fail (onFall in combat.js wizardFalls), log 20, per-kind stats, achievements draft; delivery/explore/trophy/balance run listed in docs/dev-notes.md.
- 2026-11-24: explore quests tied to a scene (target.scene, startPhase in quests.js); SPOTS scene numbers still to fill. Split-zone routing on the investigate list.
- 2026-11-24: SPOTS scene numbers filled by eye for 17 spots; uncovered spots listed in dev-notes. Uncovered spots handed to art-notes.md.
- 2026-11-24: colons removed from quest texts (questTexts.js, offer lines in quests.js); explore.scene.* stat; scene-tied explore refused when scene already seen. Map ring dropped (dev option only). Lost detector (scenes walked > number of nodes) noted in dev-notes.

- 2026-11-24: lost detector built (quests.onStep from travel.js, finish 'lost'); dev Reachability test; headless balance run still open. Trophy art asked of artist.

- 2026-11-24 (author): trophy wall. After a hunt he reports at the guild, then walks to the empty side of the round hut (a plain wall, no door), hangs his trophy in the next free spot (zigzag, not in a line, to use the space), takes his reward and leaves. The bestiary shows an image of that wall. Author 2026-11-24: no thinker needed, the artist draws the wall scene (asked in art-notes.md); the bestiary is replaced by an achievement (see dev-notes); trophies are the item_trophy_<creature>.png sprites in the review drop.

- 2026-11-24: 15 boss trophies and Doria's violet staff wired (trophyOf in quests.js, art in img/objects and img/bosses/doria). Rares have no trophy yet.
- 2026-11-24 (dev): Help FAQ rewritten from the code and the plans (scrolls.js updateHelp): 16 new Q&As, answers fixed (free revive, atheist refuses touches, quests suggestions). The 108 stays a hint only: no FAQ line names time away. Bestiary mention in the Kill entry goes if the bestiary is replaced by the achievement.
- 2026-11-24 (dev): travel.js changeLocality case 2: the "is entering to" line is printed in walkAcross's changeScene callback (after the connector scenes), not before. Untested in a browser.
2026-11-25 — long screens: XP plate beside button row 2 (u capped by width/150), name max 12 chars.
2026-11-25 — export save sealed with salted FNV-1a checksum (state.js seal); import refuses edited text.
2026-11-25 — art in: la_playa_estatua (option B) + dune statue shore. Beach statue is not live: needs a statueObj entry (name, effect) = design call for thinker; STATUE_X for la_Playa ~190 fits B.
2026-11-25 — wishes = seek only; Dunes inn counts as an inn (seek, delivery); old man uses offerKinds.oldman (artefact job = medusa quest while petrifiedOnce and not immune).
2026-11-25 — version = 2.19.<commits>: tools/version.py + tools/hooks/pre-commit (dev-repo only, avoids merge conflicts on work branches); big-change list in docs/VERSIONS.md.
2026-11-25 — 8 new road strangers wired (img/story, quests.HUMANS).
2026-11-25 — text audit applied (TEXT_AUDIT.md); toolbar reordered faith/ach/stats + map/kill/settings. Left from the audit (no literal match): combat.js 132,140,326,330,530,546; events.js 37-39,45,326,554-555,634-636; travel.js 206-212; scrolls.js 504,518,519,549 p0ss link; enemies lower-case names; questTexts 227-313 splices.
2026-11-25 — art-notes: taller scenes idea (x15 and double-height tests loved by author; needs dev work on scene height before wiring).
2026-11-25 — author's idea: double the scene viewer height in game (256x128). Dev work needed: marcoH/sceneH in layout.js, canvas sizes, walk line row 28, sprite anchors; on phones it eats console space (check tall screens).
- 2026-11-25: FAITH.md archived, links point to for_implementation_faith.md; QUESTS.md queue cap fixed; stale CHANGELOG sentence cut. Also: a quest paused by a secret now resumes first (sort in promote()).

- 2026-11-25: delivery rework: stranger recipient (quests.handOver, events readBoard 'recipient'); untested in a browser.
- 2026-11-25: render.walkAcross: after a plain connector's last scene he stands in his place (no walk-in); mouths with a fade and borders unchanged.
- 2026-11-25: faith stage 1 (for_implementation_faith.md 13.1): src/faith.js faithChange()/faithMax(), config.faith placeholders; hategod achievement moved to belief atheist; playtest docs/playtests/2026-11-25-faith-stage1 runs. Next: stage 2 (action bar by level, self-reliance, candle art).
- 2026-11-25: faith step 2 (code part): selfReliance(), doubter heal factor, equal touch cost; candle waits for art; decisions recorded in for_implementation_faith.md.
- 2026-11-25: hotspots build step 1 (src/nudge.js, src/ui/hotspots.js, src/dev/hotspots.js, data/hotspots.js, serve.py /hotspots/save); next: steps 2-4 (automatic spots, steering).
- 2026-11-25: hotspots steps 2-4 + divine sparkle (printDivine); sim bot nudge=1; next: author places exit/mouth/place spots in Modes > Hotspots, then browser test.
- 2026-11-25: Hotspots mode: regions + thumbnails, connectors/mouths/borders listed; Tower: 4 exit spots placed (torre1 door right, torre2 door left, torre3 archway, torre5 gate). Zone scenes seen (Pradera1/14, Pantano1-3) show no mouth art: mouth scenes are only walked in a crossing.
- 2026-11-25: faith step 3 part 1: the invisible hand (src/hand.js, config.hand): Atheist touches weaken the enemy, arm a graze, or grow a herb; untested in a browser. Left in step 3: the winning-back actions (sign, dream, pilgrim, relics, hidden blessings).
- 2026-11-25: borders/bridges crossed in reverse: mirrored scene (loadBackground mirror, step.mirror) with dir always 1; bubble un-mirrored on npcCanvas; untested in a browser (no node). Stairs still walk left going down.
- 2026-11-25: touch spots shrunk to 32x32 (layout.divineSpots, render.placeDivine); bubble follows a mirrored enemy; author will test and log bugs for bridges, stairs and mouths.
- 2026-11-25: dev panel Regions (tests.js regionWalk, travel.regionTrip): from/to region walk through real connectors; untested in a browser. Bubble stays only for NPCs at the right spot.
- 2026-11-25: Regions report box (ui.trace in render.js); front overlay mirrored with its scene; untested in a browser.
- 2026-11-25: bridges no longer mirrored (connectors work both ways); only borders mirror. Author tests and shares Regions reports.
- 2026-11-25: westward bridge ends: walkIn step flag, he walks into the new area from the right edge (render.walkAcross); untested in a browser.

- 2026-11-25 Regions picker: with no connector, prefers a pair the game links directly. Correction: Prairie-Dunes goes stage by stage through the links (Pradera14 > Dunas3); no border art exists for it, only Gruta-Duenon has one. Picker now walks that route.

- 2026-11-25 Travel map: border_gruta_duenon_png (future, magenta) renamed to the connector border_gruta_duenon, graph regenerated. la_Pradera15 stays a future point; art note added for its scene.

- 2026-11-25 Travel: a stale tool page saved links under old mouth names (mouth_64_170 etc.) and the _png border point again; renamed back, graph regenerated. Pradera15 art brief put in art-notes.md for the artist.

- 2026-11-25 Travel console: shows the graph build time (travelGraphBuilt, written by tools/travel_graph.py). Note: tools/serve.py already regenerates the graph on every Save.

- 2026-11-25 tools/serve.py save kept only verdict keys matching \w+|\w+, so every link to mouth_dunas-pradera_gruta and mouth_playa-pradera_mina was dropped on each save. Regex now allows hyphens; 13 links restored from git. Restart serve.py to load the fix.

- 2026-11-25 Travel map: new point kind 'border' (triangle); serve.py accepts it; border_gruta_duenon set to border. Restart serve.py.

- 2026-11-25 Travel console: point type as three radios. Border crossings already roll the crossing fight like connectors (planFight takes every step); they are mirrored so he always walks left to right there.

- 2026-11-25 Travel console: stage types (travelKinds in travelOverrides.js, saved by serve.py); la_Pradera14 is a border. Display only for now: the game does not read it.

- 2026-11-25 Prairie 15 wired: img/places/la_pradera/la_pradera15.png (artist, option A + road from Prairie 7), stage in zones.js at 191,107 of the map, future point dropped from travelPoints, graph regenerated.

- 2026-11-25 Regions report: Dunas5>Gruta1 and Mina5>Dunas2 walked plain because no manual path crosses the mouth (Dunas5-mouth far; no Mina stage linked to mouth_dunas_mina_under) so the old typed lists answer; Gruta1/2 linked to the outside mouth point was a shortcut, removed.

- 2026-11-25 Travel: enter_mine_S point and links removed from travelOverrides, graph regenerated. The tunnel scene (connectors.js addScenes, travel.js MINE_TUNNEL) stays; remove it too if the author wants no tunnel scene.

- 2026-11-25 Travel tool rebuilt for stability (author asked): src/data/travel.json is the one data file (saved, verdicts, positions, points, kinds), travelOverrides.js only loads it (JSON import) and applies moved scene positions to places; serve.py writes it verbatim, backs the old one up (docs/travel-backups, 60 kept), refuses a stale page (base stamp), then runs travel_graph.py; the tool starts from the file (not the graph) and drops stale drafts; generator reads the JSON and fails loudly. Untested in a browser: no node here.

- 2026-11-25 travel_graph.py GROUND_TWINS: mouth_dunas-pradera_gruta_under is a ground node 12 px right of its door (was an underground node); tool pos() follows. Other mouths unchanged.

- 2026-11-25 Console: print() inserts the new line in front instead of rebuilding innerHTML, so the dlNew sparkles of a divine line are not cut by the next line; printDivine removes the class after 2.6 s. Untested in a browser.

- 2026-11-25 Author reinstated the signature miracles (Sanctuary, Smite, Providence) in the faith plan; artist asked for options. Dev builds them in step 5 with the god's face.

- 2026-11-25 Faith candle wired: img/ui/faith/icon_candle_<level>.png (artist, look C), <img id=faithCandle> in the heading, laid out in layoutXPPlate (20 art px tall at most, right aligned above the plate), src set in showHeading from beliefLevel (lost -> atheist); pjName clipped with an ellipsis. Untested in a browser; landscape/tall layouts worth a look.

- 2026-11-25 Miracle variants decided by the author: looks grow with belief level (Doubter 1, Believer 2, Devout 3) for Sanctuary and Smite, Providence random; recorded in for_implementation_faith.md (to confirm the exact mapping). Artist finals in the review drop.

- 2026-11-25 Providence = the visible effect of environment touches (hotspot taps: runes, books, doors, mouths...), random among its three looks; not for heal or attack touches. Recorded in the faith plan. Wiring idea: replace the spellSparkGold_8 glow in src/ui/hotspots.js with fx_providence_a/b/c once approved.

- 2026-11-25 Quest steering fixed: travelGraph.js rebuild() now builds edges from the manual links only (Accessible 5, Difficult difficultMin), quests.js bestOf adds the step cost. The generated graph (src/data/travelGraph.js) is no longer used for routes; only its nodes. No-quest picks stay uniform random over linked stages (the author's decision).

- 2026-11-25 Providence wired into hotspot taps: sprites copied as img/effects/spells/spellProvidence_a-c (spells.js entries with size 16, gap 0; spell() now reads size/gap per sprite, 30/1 by default). Belief gating (Doubter faint, Atheist none) waits for belief levels.

- 2026-11-25 God-line sparkles: brighter glow, infinite twinkle in css; render.js print() counts newer lines on each .dlNew[data-after] (2) and removes the class; 12 s timer is the fallback.

- 2026-11-25 God-line sparkles multicolour: five dot layers (white, pink, cyan, green, amber) plus a slow hue-rotate in css .dl.dlNew::after.

- 2026-11-25 God-line effect redone (multicolour was too much): css dlText (normal > gold with black shadow > normal) then gold sparkles delayed 1.9 s; render.js holds new print() lines for DIVINE_HOLD_MS (2.6 s) after a divine line and flushes them in order.

- 2026-11-25 Fix: the full step cost I added to quests.js bestOf kept quest wizards inside their zone (playtest: 2-19 zone changes per run against 131-166); now the step cost is only a 1/1000 tie-break. Manual-only routing stays. Idea: a Difficult exit could still be avoided when an Accessible one is as good, needs a test with quests.

- 2026-11-25 Cause of the wizard circling the City on a Desert quest: events.js newStage() (after NPC/loot events, live only) re-rolled the stage among 1..5 of the zone, breaking the route now that routing uses only the manual links (Pradera1 routes back through the City). newStage now picks among moves(origin), steered by the quest. The simulation never ran newStage, which is why playtests missed it.
- 2026-11-25 Console text switches: print() takes a category (printIn('x') per module, dreams line in events.js, printDivine = divine); prefs line_<id>. Not yet: a master all-off switch, per-line categories inside events.js (shrine prayers could be 'divine'), nightmares are visual only (no console line).
- 2026-11-25 Console fit: each print is a div.cl; fitConsole() hides lines whose bottom passes the console height (also on ResizeObserver). Not live-tested. Option if it looks bad: uniform line height, confetti for level-ups/achievements instead of big text.
- 2026-11-25: console shows a grey 'no text will show' note when all console text switches are off (render.js consoleNotice, called from the Settings switches).
- 2026-11-25: taller_scene branch: tall viewer wired (ui.tallScene, layout.js extra rows, frame_tall.png, tall_<scene> art in img/places/tall via tools/wire_tall.py). Not tested in a live browser. Ideas: scene spells could use the whole tall scene; the console jumps in size when walking between tall and regular scenes until all are redone.
- 2026-11-25: when every scene, spell and effect exists in the tall format, drop the regular art and make the Taller scene viewer a toggle that only shows the 64-row view (author's plan).
- 2026-11-25: scrolls follow the taller viewer: their height leaves room for the taller scene below (layout.js scrollH, scrolls.js scrollOpen).
- 2026-11-25 Idea (author): console text effects per event kind (achievements, level up, divine text, bad things, others) so the console can keep one text size and still be lively; the current divine text is not liked. Not started: needs the author's pick of the effect for each kind (options first), then print() categories (printIn) carry the effect.
- 2026-11-25 (dev): beach altar (artist, option B + shells + algae) wired: img/places/la_playa/la_playa_altar.png and img/places/tall/tall_la_playa_altar.png (added to tallScenes.js by hand, not by wire_tall.py, so the other drop scenes are not wired yet). Waiting for the author's go: 13 Heidan and 6 Beach tall scenes in the review drop. Also src/dev/textfx.js + index.html .fx* classes: Dev panel > Console previews nine candidate console text effects; nothing in the game uses them yet.
- 2026-11-25 (dev): author's verdict on the nine text effects: divine B and C dropped; A (whisper) kept for some events (which, open); level up kept (the triangle glyph showed as a square, now a css shape); achievement without the frame; bad, dream, loot approved; blessing becomes the divine-text candidate, more gold than orange. Nothing wired to events yet.
- 2026-11-25 (dev): wire_tall.py run: 13 Heidan and 7 Beach tall scenes wired (90 tall scenes in all). They only show with Settings > Taller scene viewer on. Untested in a browser.
- 2026-11-25 (dev): text effects applied: render.fx(kind, html) wraps a line in .fx<Kind> (css in index.html), off when prefs.textFx is false (Settings > Text in the console > Text effects). printDivine now uses Bless (gold) and the old .dl sparkle css/bookkeeping is gone. Wired: level up (wizard.js, no more 1.5em text), achievement (achievements.js), Bad (fallen, abandoned, loses hope, Medusa stone, poison), Dream, Loot (gold loot lines and boss hoards). Not used yet: Whisper (which events?), other bad lines (hydra, enemy hits), belief.js purple lines. Untested in a browser.
- 2026-11-25 (dev): quests were too rare (author): config.quests pWish .02>.06, pInnOffer .12>.3, pBoard .03>.08, pHuman .004>.03 (strangers, the main lever), pPost .02>.06. All placeholders; to test with the playtest tools (quests per hour) and tune.
- 2026-11-25 (dev): quest bubble mirrored (render.showBubble: flipped unless the scene is the mirrored overlay case), tail points at the head. Checked strangers: all 15 img/story/stranger_*.png are in quests.HUMANS, nothing waits in the review drop. Untested in a browser.
- 2026-11-25 (dev): level up effect no longer scales the text (it grew to 1.18x during the pop); it fades in with a small rise and the green sweep, same size as every line.
- 2026-11-25 (dev): Hotspots tool: kind legend + new kind idea (field note, kept by tools/serve.py hotspots_post, ignored by nudge.touchSpot). Untested in a browser.
- 2026-11-25 (dev): hotspots evaluated: 7 idea notes became exits (town x2, swamp, castle, tower, tundra, city), Dunas/Desierto taverns = place inn, ladder labels. Left as notes for thinker: gold x2, rune/skeleton, secret place (Pradera4), dice house event. Untested in a browser.
- 2026-11-25 (dev): faith step 3, winning back: free revive doubled for an Atheist (belief and faith). Left: sign (needs a sky/scene tap target), dream shrine (hotspot kind dream with to: shrine, dream.js only knows nightmare), hidden blessings, pilgrim, relics. Untested in a browser.
- 2026-11-25 (dev): city roofs (artist, author approved) copied into img/places/tall for the 7 tall city scenes. las_dunas4 stray-pixel fix still waits for the author in the review drop.
- 2026-11-25 (dev): signs redefined by the author (subtle aids: weaken enemy, herb, loot upgrade, understanding a rune/book; inspiration wording, never "obey"). Devout nudge lines and guided study lines rewritten; the rest of the sign is in dev-notes. Untested in a browser.
- 2026-11-25 (dev): las_dunas4 stray pixels fix wired (regular and tall), author approved.
- 2026-11-25 (dev): faith step 3 winning back built in src/winback.js (sign by context, pilgrim, dream of a shrine via the bag touch or a dream hotspot with to: shrine, hidden blessings in hand.js); untested in a browser (no node here). Left: relics (need loot hooks on chests and pots), loot upgrade sign, a sky/scene tap target, pilgrim and dream art.
- 2026-11-25 (dev): author picked faith art (weaken B, graze C, herbs a-c plus the mushrooms, no door glow: Providence at the spot centre); wired in hand.js, placement is the spell default and not seen in a browser. Sanctuary and Smite art not in the review drop or img/ yet.
- 2026-11-25 (dev): mushroom sprites had the magenta background; made transparent. Check any other sprite taken from ToAddToInspire for it.
- 2026-11-26 (dev): Sanctuary rules recorded in for_implementation_faith.md Decisions (heal bonus of a Mercy god, 1/2/3 hits by belief level, boss hit = one hit). Art redrawn by the artist, in the review drop, not yet approved or wired (step 5).
- 2026-11-26 (dev): author picked the miracle art: Sanctuary c (nested layers by belief), Smite c below Devout and a at Devout; recorded in the faith plan, wire in step 5. Rule from the author: ask him questions as multiple choice always.
- 2026-11-26 (dev): step 5 part 1 built: god's face (src/miracles.js), Sanctuary (hits 1/2/3, uses per fight 1/2/3 = author's cooldown, no extra faith) and Smite wired; untested. Sanctuary shows as a 4-frame flash per absorbed hit, not nested layers or a held frame: idea, a persistent shield drawn by hits left. Still step 5: unanswered prayers, miracle tolerance, the face shaping prayers/console lines/glow colour, Distant's Providence.
- 2026-11-26 (dev): step 5 part 2 built: unanswered prayers + Hardened Heart + miracle tolerance (repeats only; 'expected help that doesn't come' not done). Not done in step 5: face shaping prayers/console lines, Distant's Providence at Devout, Hardened Heart achievement (needs an entry in data/achievements.js and rarity.js and an icon), 'one per face at Devout' achievements.
- 2026-11-26 (dev): Distant's Providence built as a free graze (my reading of 'invisible-hand luck while Devout'; could also weaken enemies or send herbs). Step 5 left: face shaping lines, achievements, expected-help tolerance.
- 2026-11-26 (dev): step 5 done. Achievements have no icon files in img (checked); rarity tier 'rare' is a guess, run tools/odds.py. Faith plan next: steps 4, 7, 8.
- 2026-11-26 (dev): step 4 built (own prayers, milestones, silence drift live and away, softer drains), all untested. Silence = no faith spent on a touch, sign, nudge or hand (see NOT_ACTS in faith.js). Left in the plan: offering amounts and the faith max curve to playtest. Next: steps 7, 8 or a browser test pass.
- 2026-11-26 (dev): step 7 text-only rescuers built. Left: rescuer scenes/art, pagan relocation, gravedigger half HP, the skull above the fallen wizard, own potion (needs an item), the true death rule (step 8).
- 2026-11-26 (dev): pagan caravan relocation built (carryAway). Gravedigger sin push NOT built: inSin has no way to switch off outside the story, so it needs a design (for thinker: how long, how he leaves sin).
- 2026-11-26 (dev): rescue scene staging and step 8 story locks coded (untested). Left: art wiring (RESCUER_ART, CAMP_SCENE), own potion (needs a potion item), gravedigger sin push (needs thinker), chapter VIII death scene, the Last Escape 'burns a little' counter, 'faith icon gone' in XI.
- 2026-11-26 (dev): Wrath wired (sword a, pillar b, 64x96) with a taller spell canvas. Waiting on author picks: shaman, ghost, mule, pagans; then a strip player for ghost, mule, campfire and the camp scene.
- 2026-11-26 (dev): rescuer art wired (camp overlay, shaman b32, ghost, pagans, mule still). Idea: the caravan camp as a roadside event in other zones (the overlay works on any open scene). Left: gravedigger art, sin push (thinker), own potion.
- 2026-11-26 (dev): viewer always tall; scenes with no tall art show black above. Artist: list of scenes still without tall art needed (tools/wire_tall.py). The old 64-row-only code paths (ui.tallScene false) are now dead and could be cleaned.
- 2026-11-26 dev: tools/faith_sim.py runs faith playtests in prayers; sim set= takes group.key; first results in docs/playtests/2026-11-26-faith-*; idle/active faith hits the cap (~220 prayers) by L100.
- 2026-11-26 dev: wired 14 tall scenes (la_tundra, el_bosque). Underground options (cueva1, gruta3, mina1, volcan3, duenon4 canyon) wait for the author's A/B.
- 2026-11-26 dev: wired 39 tall underground scenes (cueva, gruta, mina, duenon, volcan). Left: el_castillo, la_torre, casadados and 28 connectors still lack tall art; tundra/bosque were already in.
- 2026-11-26 dev: removed enter_mine_S (scene, image, MINE_TUNNEL in travel.js); mouth_dunas_mina uses plain doorSteps.
- 2026-11-26 dev: wired 32 tall scenes (9 mouth pairs, ladder, border, stairs, 5 curanderobg); tools/wire_tall.py is stale (it prefixes tall_ again; drop files already carry it). Left without tall art: el_castillo, la_torre, casadados, pier already in.
- 2026-11-26 dev: wired the castle gate pair (gate_castillo / gate_castillo_in, 128 door x, gateDoors in connectors.js); no travel link: which castle stages are outside/inside is the author's call.
- 2026-11-26 dev: wired the 7 castle tall scenes (el_castillo1-5, altar, estatua); tallScenes now 184 entries, all files verified.
- 2026-11-26 dev: removed leftover img/places/casadados.png and its media.js rule; nothing loaded the bare name (precache list is generated at deploy).
- 2026-11-26 dev: removed tower door exit hotspots (la_torre1/2/3) per author; nothing else referenced them.
- 2026-12-01 dev: tabs remembered (removed 3 resets in menu.js; map still opens on his own layer), age line off the Stats page, level moved into #pjName as small '(lv. N)'; no new stats (UI only). Untested in a browser.
- 2026-12-01 dev: ANK FAQ entry; props (board, wanted posts) moved to a new backPropCanvas layer behind the wizard; Secrets found line in Travels stats from src/data/secrets.js (add new secrets there; chests with secrets still open). Untested in a browser.
- 2026-12-01 dev: quest subject cooldown (config.quests.subjectCooldown 4, makeQuest retries 6 times, state.quests.recent, stat quest.cooldownSkipped for playtests only); hunt-done console line shortened. Bosses in borders/connectors already impossible (crossing fights use getEnemy(true)); wanted posts already set 4 px back since 11-24. Untested in a browser.
- 2026-12-01 dev: Stats page: favourite zone off, Gold and Faith split (Faith now + Given to you under Faith), polymorph lines per animal from spell.polymorph.* keys; no new stats. Archived the done notes (speed buttons, faith spacing, wanted post). Studied the reload bug (dead Faith/Achievements buttons) from code only: no cause found, see the note in docs/dev-notes.md.
- 2026-12-01 dev: reload bug found with the author's elementsFromPoint check (top element at btn1 was scrollBackUp): #scroll had no z-index, so its invisible roll (z 2) sat above #main (z 1) until the first close set zIndex 0; added #scroll { z-index: 0 } in index.html. Untested in a browser.
- 2026-12-01 dev: stats shown: quest.<kind>.<done|failed|lost|abandoned|cancelled> (already counted), new revive.by.<rescuer>, revive.alone and dice.zone.<zone>.<wins|losses|ties>; Rainbow now in the Tundra's boss pool only after the seven spectra (spectra.js reachableBosses; combat bossPool, quests wanted). Left open from the 11-27 stats note: longest time at one belief level. Untested in a browser.
- 2026-12-01 dev: scroll jumping fix (from code, not reproduced): Stats and Faith pages are rebuilt on a timer; the rebuild shortened the page for a moment (ribbon gap reset to 0 to measure, faith header image with no height while loading), which clamped scrollTop. Now scrollTop is kept in updateStats, updateFaith and placeScrollTabs, and the header image has height 80. Untested in a browser; if it still jumps, check the Quests page images next.
- 2026-12-01 dev: real cause of the scroll jump: placeScrollTabs measured the title with getBoundingClientRect (viewport-relative), so the --ribbonGap under the title grew by the scroll offset at every refresh (Stats redraws every 1.5 s) and pushed the text; now it adds box.scrollTop. Untested in a browser.
- 2026-12-01 dev: bubble marks drawn upright on an empty flipped body (render.js showBubble); shaman rescuer walks in, casts, walks out (render.js npcVisit, rescuers.js), 3 druid looks added (img/story/rescuer_shaman2-4). Untested in a browser. Price inflation passed to thinker. Not found in code: 'one quest per boss ever' (dev-notes 11-29 09:20 still open).
- 2026-12-01 dev: one boss hunt per wizard (state.quests.bossHunts, set when the hunt is made in quests.js MAKERS.wanted). Untested.
- 2026-12-01 dev: stats explore.pier, revive.cabin, travel.crossingWon/Lost shown with inn.*, spectra.*; Mercy shield persistent canvas (spells.js raiseShield/fadeShield/dropShield, assumes frame 0 of spellMercyShield is the full shield); inventory shows carried hunt trophies/proofs (quests.js carried). Not done: hunter walks to the trophy wall first, inventory item scrolls, parcels in inventory. Untested in a browser. Potential achievements: 'Ambushed on the road' (Common), 'Light through a prism' (Rare), awaiting approval.

- 2026-12-01 dev: five small notes done (trophy room order, miracle rules, ghost float+heal, read-time setting, Midas escape); all untested in a browser (no node). Ideas: read-time could scale with text size; Midas escape could get a teleport animation.
2026-12-01 | dev | level smaller by the name; tent keeper nudged 8px left; Belief section on Faith stats page (belief.* stats already existed); trophy wall SLOTS is 15 (20 overflows 256 px), image name checked ok
2026-12-01 | dev | inventory item cards (tap a slot); chests may hold a rune-trail secret (config.quests.pChestSecret 0.03 placeholder); trophy/proof sequence audited in code: added at the kill, shown dashed, gone at guildPay, matches the note; idea: card text for new artefacts goes in ARTEFACT_TEXT (statsPages.js)
2026-12-01 | dev | secondary scroll (card) and alert scroll (parchment) unified in src/ui/scrollCards.js; cemetery tombs use the card (local close); class killNote/tombNote now alertNote; untested in a browser, check the tomb card text fits (4 lines) and a tap closes it
2026-12-01 | dev | tomb names carved at 7 letters max (6 + dot), age line stays 8; full name is on the card
