# Dev notes

The one notes file: new improvements, bugs, and the author's talk with dev. Notes saved from the dev tools' notes box (dev mode) and typed ones, newest last: the date and the
author's comment (technical details only when a moment was captured). A later note on the same test replaces an
earlier one.

## Open items from the old play-test list (2026-11-18)

[] SKIP UNTIL 2026-11-26 (author): Border scenes (end of one zone, start of the next): the author wants the list of missing ones first; artist reviews map, coords and scenes (2026-11-24). Planned in docs/plans/MAPS.md.

- SKIP UNTIL 2026-11-26 (author): Own music (2026-11-18): built as code, no WAVs: Music mode in the dev console (src/dev/music.js, src/synth.js, songs/). Still open for the author: where songs play in the game, stingers only, loops, or both (musician suggests stingers first). The musician can drop songs as <name>.song.txt in the review drop.


- Travel graph (corrected 2026-11-24): the game DOES use it. travel.js picks moves()/destinations() from travelGraph.js, which reads the author's manual links (data/travelOverrides.js, set in Modes > Travel) and falls back to the typed strings of zones.js for a stage with no link; connector walks use connectorsBetween/reachesPoint. The generated graph (manualLinksOnly = 1: blank) only serves travelCost/route in the dev tools. Checked 2026-11-24: ladder_cueva4_mina2 is linked (la_Cueva2 and la_Mina2 move, la_Cueva4 far); the future_* points are no longer separate points, they are the stages el_Volcan6 (80,132) and la_Cueva6 (60,44), linked like any stage. The (130,120) volcano mouth must not link to the lava chamber (only through la_Mina2).

- Rainbow and the seven spectra (2026-11-24): all wired; only a browser test is left (author).

## Next for dev: connectors as scenes (2026-11-20, updated)
Built and committed, all untested in a browser (no node in the dev session): bridges, stairs, cave and mine mouths, the ladder, enter_mine_S (a guess: the tunnel behind mouth_dunas_mina's underground side), and the pier (dead end, 3 s stop, back left). Code: src/data/connectors.js (scenes, mouth and ladder opening x read off the art, pier steps), travel.js (crossing, connectorTests, visitPier), render.walkAcross (steps: dir, start, end, fade, pause), travelGraph.connectorsBetween / reachesPoint. Connectors play only on trips that change zone. Dev panel > Connectors forces any walk (ends the running event first).
- 2026-11-20: the walk stopping on connector scenes (wizard gone) is fixed (map dot lookup threw); bridge and mouth walks verified in headless Edge (a temp page importing render.js, hasFocus forced true). The author can only test in the dev panel, so check the rest there.
- First: the author tests every walk in the dev panel's Connectors list and real trips (Poblado to Pradera over the bridge, Desierto to Heidan stairs, Dunas to the south mine, Cueva4 to Mina2 ladder): check openings (mouthDoors), mirrored east-to-west strip, fade timing, wizard standing place after arrival, the pier visit (config.balance.pPier 0.08, PIER_STAY_MS 3000, placeholders).
- Connector scenes as scenes (2026-11-20): registry done (connectorSceneInfo: point, label, n of m; map dot, map title, console line). Author also asked for 'events inside' and 'each scene a stage entry': NOT done. Stage entries in places{} would be read as stages by the pathfinder (reachesPoint skips places[n]) and the Travel tool, so they need a design first; events inside needs the thinker (chance, how long a scene lasts, which zone's enemies, mirrored cast).
- Fights inside connector scenes: not done. When a fight happens in a mirrored (east to west) scene, mirror the wizard cast, spells, scene spells, enemy entrance and attacks only (never the art); a flag like ui.facing read by those. Start small, extend if it looks good. Open: do enemies appear in connector scenes at all, and how long a scene lasts.
- Jumps and teleports: later (jump the shaft; about level 100 short teleports to hop obstacles and reach other scenes). Floor shaft of the ladder mine side may sit on the walk line.
- Still open from the author: bridge halves shown as neighbours with no gap (done by order, no joined wide scene); exit markers drawn per connector pair; enter_mine_S placement.
- Castle sub-map and gate (author, 2026-11-26; this merges the old 'City, Town, Castle sub maps will fix the shared gate points later' item; NOT linked yet): the castle, tower, city and town each get their own SUB-MAP later, when it makes sense. Castle split: outdoor = el_castillo1, el_castillo5; indoor = el_castillo2, 3, 4, el_castillo_altar, el_castillo_estatua. Gate connector (wired, commit 891de91): gate_castillo (outside, moat and drawbridge) and gate_castillo_in (inside, steps and braziers) in img/places/connectors/ plus tall_gate_castillo and tall_gate_castillo_in in img/places/tall/; gateDoors in data/connectors.js, arch at x 128; not on the travel graph. Gate walk, the author's pick: like a mouth (left to right on the outside scene, stops at the arch, fades out, fades in on the inside scene). Tall art for the castle scenes approved and wired (2026-11-26): tall_el_castillo1 (square towers and banners), 5 (round slate turrets), interiors 2 (treasury), 3 (throne room), 4 (kitchen), _altar (chapel), _estatua (grim vault); in img/places/tall and tallScenes.
- Tower portals (author, 2026-11-26; FUTURE, NOT built now; from docs/plans/TOWER.md decision 6): over time the wizard finds portals placed at set points across the world, for quick travel, as part of the story. The Tower's portal room (la_torre_portales, floor 6, opens when Midas dies) stays dormant set dressing until the thinker plans the network (idea in docs/ideas/world.md). Nothing to build yet.

- Dice house (2026-11-24): the iso round table with five tiny dice is wired in the City and Town houses (src/ui/diceTable.js; the wizard walks to the table and away; the throw is mirrored for the gambler); untested in a browser. The desert tent plays dice too (see the Desert tent item), with a gambler look per house (jugon, jugon_poblado, jugon_desierto). Still open from the author's 11-21 notes: other games (shut the box, sevens).

```
Date: 2026-11-22 09:47
Author's note: i was thinking in anothe mouth that conect the cave with la_Gruta3 to give other access to them, also we need a conector for praire/dunes to the Gruta, my idea with the Gruta, parhaps a big opening
```
- Dunas2 underground inn is in the game (2026-11-24, untested in a browser; the shop half still waits for the professions vendors, docs/PROFESSIONS.md).
- Healer cabin on a quest (2026-11-24): done in code and the four looks are wired (src/cabin.js); untested in a browser. Waiting: the quest system must set state.quest. The open-door curanderobg.png is kept for the final battle.
- Gruta (2026-11-24): the Cave to la_Gruta3 mouth (mouth_gruta_cueva) and the big canyon entrance (mouth_dunas-pradera_gruta, front overlays; ground side joins la_Pradera13 and las_Dunas5, the inside joins la_Gruta1 and 2) are wired; untested in a browser. The author moves the map points in Travel mode if needed.

- Mouth names (2026-11-24): mouths are now mouth_<outside zone>_<inside zone> (pantano_cueva, pradera_cueva, duenon_cueva, playa_mina, dunas_mina, desierto_mina, tundra_volcan, gruta_cueva, pradera_gruta); a mouth reached from two outside zones lists both joined by - (mouth_dunas-pradera_gruta, mouth_playa-pradera_mina). Rename again in connectors.js, travel_graph.py ENTRANCES and the png files if the author prefers other names.

## Next session (dev), 2026-11-24
- Keep testing crossing fights with Dev panel > Connectors > "Walk it with a fight" (mirrored when the walk goes right to left); not seen in a browser yet.

- Desert tent (2026-11-24): dice visits built (run.tentDice puts the bone table in el_desierto_taberna; the Desert's explore event can pick dice; the gambler jugon stands in for the tent keeper). Untested in a browser. Left: the tent keeper sprite (jugon overlaps the counter art at the right, the artist may redraw a keeper), and buying visits once professions ship.

- Quests (thinker, 2026-11-24): ENGINE DONE in src/quests.js (queue, route, search, wishes, dev tests); Offers (inn, board, posts), belief-decided suggestions and the Faith scroll Quests section are done too; Secrets starting quests, atheist rules, the Quests page with reorder/cancel, the map path and the quest art are done too (2026-11-24); STILL TO DO: small jobs fading near the last levels, quest targets respecting story movement limits (none exist yet), secrets for the zones with no giver, playtest the slowdown (level 60 took ~22 h instead of ~15 h in a 3-seed sim). The author OK'd building docs/plans/QUESTS.md (Decisions section). First kinds: wanted, explore, study, shrine bounty, pilgrimage, hidden shrine, delivery; ingredients and crafting wait for professions, fishing later. No balance numbers in the plan: use placeholders in config.js and note them for playtests. Art (quest icon, parcel) goes to the artist after the author's OK.

- Quests review (dev, 2026-11-24), read from the code, nothing run. FIXED: postponing a quest after a long search (it was re-picked at once; now demoted, dropped on the 3rd time or when alone, then a wish). STILL OPEN: (2) fixed 2026-11-25: paused quests sort first; (3) done: a named spot is a scene the quest walks to; (4) done 2026-11-25: the giver hands him the parcel, a delivery goes to an inn host or to a stranger waiting on the road (config.quests.pDeliverStranger .5), untested in a browser; (5) dropped by the author 2026-11-25: no cemetery note for an unfinished quest; (6) small jobs fading near the last levels, targets respecting story movement limits, secrets for zones with no giver: not built; (7) no automated quest tests (dev/tests.js has only manual offer buttons): a headless quest simulation would help; (8) split zones (crossing another zone to reach a cut-off stage) unchecked; (9) the 8 new strangers in wizardidle-review/guild/strangers/ await the author; (10) tuning guesses untested in a browser: pStop, studyBoost, stepTime, pKnownPlace, offerKinds, inn bubble spot with no keeper, guild door x, READ_SPOT, info card text positions; offers are rare (pHuman .004, pBoard .03), wishes only fire with an empty queue (pWish .02); hunt XP is flat (xpMult 12) for rare and boss alike; level 60 took ~22 h instead of ~15 h in a 3-seed sim; (11) docs/plans/QUESTS.md still says cap 3; stale CHANGELOG bullet 'Past quests centred and red'; old option files in the review drop can be cleaned.
- Quests round 2 (author, 2026-11-24), STILL TO BUILD: (a) explore spots: done by eye (17 spots now name a scene in SPOTS); the author checks them in play; spots with no matching scene yet (castle watchtower, city market and fountain, town huts, grotto, tower, forest, swamp walkway, dunes well, tundra ice cave) wait for scenes; (b) delivery rework: DONE in part (stranger waiting in the next scene of a safe zone, parcel only; letters and scrolls, and the populated scenes City, Town, tent, pier, bridges, are still to do); (c) hunt trophy: DONE for the 15 bosses (shown in the quest row while carried to the guild; zone rares have none yet, pieces to be picked; the trophy wall idea is in ideas.md); (d) balance run (the lost detector and a reachability dev test are built; the headless run itself is still to do): a simple headless run of the quest values (offer rates, queue use, XP/gold per quest vs normal play); (e) INVESTIGATE LATER, split zones: a quest aimed at a stage cut off behind another zone's crossing (bridge, mouth): does quest routing (steer/bestOf, one step at a time) walk the right crossings or loop? The headless run should test it. Slowdown goal waits for the story's target time.

- Quest trophies, rules (author, 2026-11-24), for dev when the art lands: etymos hunt = quest given but no trophy, he returns to the guild to report what happened (miniboss hunts may be offered later); hydras = quests only to FIND them, never kill; midas = no kill quest until a story moment; rainbow = quest only offered when the boss is fully formed; fenix = story that it is destroyed and only an egg is left (fire egg trophy). Trophy files img/objects/item_trophy_<creature>.png (suggested).

- Trophy achievement (author, 2026-11-24), TO BUILD: instead of a bestiary page, a multi-level achievement 'bosses hunted' (levels at 1, 5, 10 and so on; the existing achievements are single-level, with art layers frame, picture and a tier seal per data/rarity.js, so levels need a design for seals and odds). Tapping it opens a secondary scroll like the quest info card (data-card / ui.questInfo pattern in quests.js and ui/scrolls.js) showing every trophy he has hung. Needs a persistent list of hunted bosses (state, e.g. state.trophies, set in quests.js complete() when the hunt has a trophy) and the guild trophy-room scene (art asked). Rares: no trophy, a small container per enemy type as proof (art asked); they stay out of this achievement unless the author says otherwise.
- Trophy room (author picked B, 2026-11-24), built and UNTESTED in a browser: src/ui/trophyWall.js (slots, plaques on the props canvas), events.js guildReport steps 3 to 6, dev test Quests > Trophy room. Check how many 32 px plaques fit and the zigzag (ROW_Y 2/14, slotAt); the leave walk goes off the right edge (the room has no door). The 18 rare proofs (style C) wait in the review drop for approval; no wiring yet.
- Capricor trophy: art in img/objects/item_trophy_capricor.png and shown in the quest row; hung over the counter at x=222,y=-5 (author said 'on top of the table', 2026-11-24; the old note follows): the main hut wall (el_poblado_cazadores.png) has no free 32 px spot (wall only 22 px tall, rows 9-30, full of posters). Artist's closest spots: x=222,y=-5 (covers the right poster) or x=179,y=-5 (covers the first poster); or the artist redraws the scene without a poster. Waiting for the author's pick; the hanging also needs state.trophies to carry the capricor (trophyBoss only knows bosses).
- Trophy room (author, 2026-11-24): plaques at 75% (PLAQUE 24, SLOTS 20 in trophyWall.js), leaves by the hut's door (SAME_DOOR in render.js). The author could not see the room in his last test: if it still does not show, check the browser console for an unknown image name (el_poblado_cazadores_trofeos).

## Next session (dev), 2026-11-25 handoff
Read first: docs/plans/for_implementation_faith.md (section 13 build order) and docs/plans/HOTSPOTS.md (Decisions at the end). Do not re-read the code; this is where things stand.
- Faith built so far: step 1 (src/faith.js, cap), step 2 code part (self-reliance, weaker Doubter heal, equal touch cost). The candle is wired (2026-11-25, untested in a browser). Next steps: 3 invisible hand for Atheists and the winning-back actions; 4 prayers, milestones, softer drains, belief drift; 5 unanswered prayers, miracle tolerance, the god's face (the signature miracles are BACK, the author reinstated them 2026-11-25: Sanctuary, Smite, Providence); 7 rescuers; 8 story locks. Playtest with `python tools/playtest.py` (bots in src/dev/bots.js, `nudge=1` makes a nudging god).
- Hotspots built (steps 1 to 4), none tested in a browser: src/nudge.js, src/ui/hotspots.js, src/dev/hotspots.js (Modes > Hotspots, regions with thumbnails), src/data/hotspots.js (only the Tower: torre1 door, shelves, palantir; torre2 door; torre3 archway), the quests.js steering, divine console lines (printDivine, css sparkles). The author places more spots: exits, mouths, places, dreams. Mouth scenes are only walked in a crossing, so mouth spots go where art shows an entrance (none found yet).
- Open from the quests review: (6) small jobs fading near the last levels, targets respecting story limits, secrets for zones with no giver; (7) a headless quest test; (8) split zones. Delivery rework is partly done (stranger recipient); letters, scrolls and the populated scenes are not.
- Untested in a browser and worth a look first: bridge arrival (no walk-in after the last bridge scene), stranger parcel delivery, Information scroll, sparkle lines, the Hotspots mode.
- Next for dev (2026-11-25 handoff, faith art and hotspots): (1) Providence tap look done (spellProvidence_a/b/c); the belief rule (Believer and Devout full, Doubter faint, Atheist none) waits for belief levels. (2) Sanctuary and Smite looks by belief level (docs/plans/for_implementation_faith.md Decisions, mapping to confirm with the author) are step 5, not built. (3) Not done: door glow, enemy weakening, 1 HP graze, healing herb art (artist waits for the author's order, suggested: door glow first). (4) Hotspots: author did not say which part to continue. (5) Travel tool rebuilt (data in src/data/travel.json): untested in a browser; restart tools/serve.py before using it.
- Faith step 3 left (2026-11-25): winning back is built (src/winback.js, hand.js lucky()), untested in a browser. Left: relics (psalm, medallion, crosier shard, letter: need loot hooks on chests and pots and an inventory use), the loot-upgrade sign, a sky/scene tap target for the sign, art for pilgrim and dream. Artist asked for door glow, herb, enemy weakening, graze.

```
Date: 2026-11-26 00:56
Author's note: we need to convert the intersection into a conection. he appears in the middle when is comming from tundra vulcan or tower, and walk left to the city or right to the town
```

```
Date: 2026-11-26 00:59
Author's note: still is the bug that when the wizard finished the walk in a connection the following scene he just appears in the next one rather than walk into that one
```
- Handoff 2026-11-26 (dev, faith plan): steps 1-5 and 7 built, step 4 too, all untested in a browser (no node on the dev machine). Rescuers are text only (src/rescuers.js, called from scheduleSelfRevive in src/combat.js): zone picks pagan/shaman/gravedigger, 5% ghost; each heals him (hp share) and scales the faith cost. To do for rescuers (caravan relocation, fade-dream-wake staging and the story locks done 2026-11-26, untested): wire the art (RESCUER_ART, CAMP_SCENE in src/rescuers.js), gravedigger sin push (needs thinker: duration and exit of inSin), the skull above the fallen wizard, own potion (needs an item). Then step 8 (story locks). Miracle spells are in src/miracles_spells.js (Mercy shield, Wrath strike, Last luck); prayers in src/prayers.js; milestones/silence drift in src/milestones.js.

```
Date: 2026-11-26 01:25
Author's note: the wizar is teleporting from the pier to the actuall town. no passing by the wooden bridge, so connection to connection is no working well
```

- Handoff 2026-11-26 (dev, end of session): rescuers are DONE except the gravedigger's sin push (thinker: what it is, how long, how he leaves sin, reward, who it affects) and the own potion (needs a potion item and loot hooks). Built this session, all UNTESTED in a browser: rescue as a scene (src/rescuers.js rescueScene: fade, dream, wake at x=32; camp overlay and folk in src/ui/camp.js; dev tests Faith > Rescue scene), caravan relocation to open zones, story rescuers (staff VI-VII, Last Escape X, reforged staff XI) and the chapter X belief lock, the tall Wrath (sword a, pillar b; spell canvas grows upward), the viewer ALWAYS tall (no setting; scenes without tall art show black above; 67 zone scenes, 28 connector scenes and casadados need tall art, list in the review drop tall_todo.txt, waiting for the author's order), the quest bubble mark unmirrored, the faith line after a fall. Next: the author's three connector notes (intersection as a connection, walk into the next scene after a connection, pier teleporting to town skipping the bridge), a browser test pass, chapter VIII death scene, Last Escape burn counter.

```
Date: 2026-11-26 06:53
Author's note: problem with the dialogs

npc bublle with tfake text
wizard, yes or no my recommendation is to have a buble empty and put fake text or ok or reject on top to avoid problems of flipped bubble texxt
end of the cojverstion
```

```
Date: 2026-11-26 06:56
Author's note: investigate, after reload some buttons do not react, faith and achievments, the other 4 work perfect, after i clic one of the working ones the faith and arhciment work again.

it is happening after all game reload
```

```
Date: 2026-11-26 09:48
Author's note: lamina7 y lamina6 need rework on the tall scene the junktion is not nice, perhaps the overlay need to be considered in the artistic desing
```

```
Date: 2026-11-26 09:48
Author's note: cueva6 needs that the little water has a small wall opening and look like a little cave with the pond inside
```

```
Date: 2026-11-26 09:50
Author's note: we need to rutn lamina2 into a conector with a new volcan scene that shows the entrance, very similar to the mine (it is the same entrnce)
```

```
Date: 2026-11-27 08:05
Author's note: the caravan resque scene need to be revamp
```

```
Date: 2026-11-27 08:06
Author's note: in one play test the wizard found rainbow boss without finding all the spectra, somehting is wrong there
```

```
Date: 2026-11-27 08:07
Author's note: ghost of previews wizards need to float right to left to reach the fallen wizard. we dont  need to put the level of the died wizard., we need to animate that moment with a healing spell or something
```

```
Date: 2026-11-27 08:09
Author's note: same shamman, while the wizard is down, the shammen enters walking right lto left, stop in usual npc spot and cast a spell natural healing spell, then leave walking, no dream is needed
```

```
Date: 2026-11-27 08:10
Author's note: i need a 100 and 1000 speed buttons, so in total at least 4 1, 10, 100, 1000
```

```
Date: 2026-11-27 09:33
Author's note: i need a play test dev console, i already create x1000, but i would like to see plots of every important parameter to follow in the right
```

```
Date: 2026-11-27 09:45
Author's note: we need alot of stats, i am planning to create a agent monitor to keep this, indicate me whto to do.

stats for now:
related with quest, by kind and failed, canceled, and sucessed
revive stats, by good by  carabans, etc
belief, max time in a giving belif, 

in faith scroll remove the space betwen belif and the next subtitle it is to large
```

```
Date: 2026-11-27 09:49
Author's note: more stats, 
casa dados per regions, how many games won, lose, tie

in enemies turned into animals split that

Enemies polimorphed in chicken and sheep if we add another one keep that in track
split faith stats from gold stats

favorite zone will be alwas prairie it is the largest region, so we can remove it from the stats scroll
```

```
Date: 2026-11-27 09:50
Author's note: there are things that are not being control byt the main look, for example dreams, entrance animations. I think we should keep everythign under the same loop right?
```

```
Date: 2026-11-27 09:55
Author's note: we need to add quest givers in the books the wizard sometimes study, those are mostly related with statues
```

```
Date: 2026-11-27 09:57
Author's note: we can create a main quest line, that is for thinker, it can be related with the main story never cancellable it can be in another part below Divine orders, can be something called Fate path or something similar. [[wt need to be involved
```

```
Date: 2026-11-27 09:57
Author's note: bosses should not be ever in the border or connectors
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
Date: 2026-11-27 10:01
Author's note: idea, we can create another tab called stat for nerd, it is hidden, just in information scroll we can hide an option to activate it, that will be plots for different things along the time, same plot differnt options.

options can be simple lines of text, bold when the stat is shown
```

```
Date: 2026-11-27 10:09
Author's note: we need to implement in the secondary scrol the explaination of each iten in the inventory, asl be sure to add proofs for rare hunts
```

```
Date: 2026-11-27 10:20
Author's note: [[wa improve past wizard gost, the lower part is weird, a little longer can be good
```

```
Date: 2026-11-27 10:22
Author's note: we need to have a copy of the trophy wall in the hunters wall in some scroll. perhaps in achivements? perhaps in bestiary. or perhaps in quests? i think quest can be better,
```

```
Date: 2026-11-27 10:23
Author's note: I see in belif that we have a lost category. review this what is the argument of that?
```

```
Date: 2026-11-27 10:36
Author's note: for [[wt  when wizard got a top level when he is king again game play can change, small enemies can fly away, also he will be a little more in his tower, we need a dice house in the tower, the enemy is a magic entity that play games. his quest are only get rares and get bosses. but instead of he traverl to get the quest, hunters go to the tower to ask him it.

in that momen we need to implement an event called Throne (also useful after midas is killed). in thone he just sit in the throne for tome periods of time and people is comming asking for money, decisions or big quests or favors. 

other events are also okay but we need to design a mechanism that indicate the wizard to stay in tower a little more.

Traveling using the tower can be easy when is possible (check story) portals will be liknked to different areas in the world.

in quests we hacn have a final thing that detonates the final quest. Look ing for you. My main idea is after activate that depending of the belif  wizard find the way to find the healer cabin, and go there, use a knowdlesge got in previous chapter to open the trapdoor and decend

that is fine a spot, another knowdleat allow him to open a portal, that portal move the wizard to the divine realm 

there you are and the final battle starts.
```

```
Date: 2026-11-28 19:55
Author's note: i put all tarot cards in pixel art each card is 10x20px.

I would like to generate a card reader for the game, card reader  can appear misteriously in different places, we need to have the tent. 

card reader need to affect the game, kind of what tarot is suppose to "work"
```

```
Date: 2026-11-28 20:03
Author's note: Full tower needs some improvements. I love bannes and win 5 floor windows in version a, but  i love windoes for floor 4 and 7 in version c.

So in summary, a version full_a with floor 4 and 7 from version full_c.

so version d would be a mix of both towers.

not sure about the snowy aspect in version c. 

Additionally, y put some images about "mage towers" i think a full column-like building like now is not very interesting, changes in width give aa very intersting aspect to the tower, for example:
C:\Users\camayal\OneDrive\Documentos\GitHub\wizardidle-review\wizard-tower-screenshots-1.png
C:\Users\camayal\OneDrive\Documentos\GitHub\wizardidle-review\f0f7756c90f0128c7a440e01b645ddc2.jpg
C:\Users\camayal\OneDrive\Documentos\GitHub\wizardidle-review\d77d1a10823fba1705ae41e1f58b16bc.png

Say [[wa that get inspiration from these to see what we can have, from version d create 3 to 4 drafts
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
Date: 2026-11-28 20:34
Author's note: whith the amount of text, quest, and thing in the game console is a little clutter. i think we need to simplify some details, for example when the quest is completed just show something l in the same like indicate go to report.  easu as tjat. ideas [[wt?
```

```
Date: 2026-11-29 09:09
Author's note: along the lines with tarot, i would like to implement the following

Séance – Summon spirits to ask questions, uncover history, or negotiate with the dead. this should be only available when we have other wizards in the cementery  [[wt ask for implications and a plan

and perhaps
Dowsing – Use a pendulum or enchanted rod to locate buried treasures, underground water, or hidden entrances.
```

```
Date: 2026-11-29 09:15
Author's note: other activities or events to implement are:

The wandering merchant – Appears randomly, selling unusual objects with unknown properties.



The wishing wells  – Make offerings for random blessings, curses, or nothing. outside the castle and in the city


The fairy circle – Enter a magical ring and risk losing time or encountering another realm. Thys may end into a boss fight of another zone if things goes wrong


The mysterious book – Decode passages to discover spells or hidden locations.
```

```
Date: 2026-11-29 09:16
Author's note: we need to put a cooldown for quest over the same subjects
```

```
Date: 2026-11-29 09:19
Author's note: when wizard has a trophy the  hunter walks first to the trophy wall, then the wizard.

when both are in place in the trophy room, it need to be clar the new trophy is added before wizard leaves. then walks away.
```

```
Date: 2026-11-29 09:20
Author's note: i think we should only offer one quest ever per boss, collecting trophies again and again is weird. thoughts?
```

```
Date: 2026-11-29 09:22
Author's note: miracles are almost override other spells, i dont like that. miracles should be very good. i think we sould leave protective miracles for when the wizard is fully healed, and attack should only be when is final blow.
```

```
Date: 2026-11-29 09:23
Author's note: we need ai battle for sure
```

```
Date: 2026-11-29 09:47
Author's note: i loved my approach of putthing wizards name all the time in the console, but i am seeing this as tired repetition. send to Thinker for new ideas and check the console narrative style.
```

```
Date: 2026-11-29 09:48
Author's note: For history purposes, if there is the case that Midas will die before the actual part of the story, in the final blow rather than midas be defeated he teleport out of the scene and say i wil lsee you later, or something similar. like no this time. you know killing the maximum ruller of the world in a regular battle is not very epic
```

```
Date: 2026-11-29 10:01
Author's note: review how mercy shield is working on.

main idea:
1. raise shield,  (animation in revers, from no shield to full shield)
2. shield stays there, 
3. each attack will fade (probably css) the shield a litle bit until it disapears.  animation in normal sequence.
```

```
Date: 2026-11-29 10:11
Author's note: chest that appears randomly not only contain gold, also contain secrets
```

```
Date: 2026-11-29 10:14
Author's note: [[wa the tall version of el_bosque4 has some floating pixels on top of the spiderwebs
```

```
Date: 2026-11-29 10:16
Author's note: bosque_altar is having a weird arc on top of the ank, we can modify that, it is better to have a continous like of trees
```

```
Date: 2026-11-29 10:46
Author's note: we have two posters with a dog in both taverns we need to develop a secret with that.

there would be a very rare chance to find that dog in the town and city dog sprite is in the toadd folder is shared.

when the encounter happen it can happen multiple things:
1. wizard walks an pet the dog
2. dog leaves while the wizard walks towards the dog
3. dog is aggressive an bite the wizard when the reach the dog

if 3 happens next time wizard finds the dog will be in battle like a regular animalejo
if wizard kills the dog it will disapear from that wizard game, 

also after 3 happens, other dogs can appear in city and town as animalejo (only the one in the poster is special)
If the dog is killed we need to change the poster for other thing like a beerimage or similar, more tavern promotional.


multiple achiements need to be related with this event:
1. finding the dog, something like Wow the dog from the poster
2. when dog kills wizard in bite event (wizard need to be very low level to die here) -- legendari ach for sure
3. kill the dog in a battle
4. being killed by the dog in battle
5. being killed by the dog in battle and being bite by the dog

thoughts?
```

```
Date: 2026-11-29 10:46
Author's note: for shamman reviver, i found good amount of shammans (named druid) in the original art, re use them
```

```
Date: 2026-11-29 10:50
Author's note: divine orders is not working in the way we have them. we need to make icons that are self explainatory so we dont need text. i put some examples in the review forlder, we need to adapt them to have our art to use them they can be in the same rock style buttons.
```

```
Date: 2026-11-29 10:52
Author's note: i want a big change with tundra and wizard towwer regions. that should be a chain of mountains, so in some scenes in the prairie that that is visible of the distance we need to adapt them to make the chain of mountains, map also need to be modified
```

```
Date: 2026-11-29 10:52
Author's note: trapdoor in healers cabin is very drawer-looking now. can we improve that [[wa
```

```
Date: 2026-11-29 10:55
Author's note: in stats we need a secrets counter, so players can know how many do we have in game and home many have they discover
```

```
Date: 2026-11-29 10:55
Author's note: strangers need to walk into the scene, and walk out the scene. i dont want characters appearing without enterinng or leaving animations.
```

```
Date: 2026-11-29 10:56
Author's note: we need to get rid of inflation or making it a little less intense by level, 10 coins for a bed becaime 756 in lvl 55, make no sense
```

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
Date: 2026-11-29 11:06
Author's note: we need to introduce time regulation depending of the text we produce in a event, so people can read that properly (we can add setting to on or off this feature)
```

```
Date: 2026-11-29 11:07
Author's note: we need to indicate clearly what is the dice houses in the scene art with a poster or similar.
```

```
Date: 2026-11-29 11:09
Author's note: wanted post need to be located some pixels above current location to give the ilusion they are away from the wizard not in his way. we can use the road to have a better idea, top part of the road should be good.
```

```
Date: 2026-11-29 11:10
Author's note: BIG artist task. expand all the scene spells to the new scene viewer dimensions
```

```
Date: 2026-11-29 16:59
Author's note: we need a little pier outside the city
```

```
Date: 2026-11-29 16:59
Author's note: -
```

```
Date: 2026-11-29 17:15
Author's note: We need to make the system feel hungry, cook, buy food, be sure have rations, and eat when needed
```

```
Date: 2026-11-29 20:47
Author's note: For thinker:

I would like to systems:
Eat
Sleep already implemented but make more elaborated, for example, amke healing after battle just a healing power and done, but wizard start geting fatigue, with ay and night cycle this is imperative. camping still will be something, but he can have ambush attacts, or robberies
Rest or hobby (fishing, gather ingredients, gambling, studying checking for tarot houses, etc)
```

```
Date: 2026-11-29 20:52
Author's note: looking the game in dev, it is nice to see the route wizard is taking to arrive to the place where is the quest, we need to improve, if it is known location we can mark with a X, like pirate map, and the dotted line from node to not but smooth, (Catmull–Rom spline algoritm or similar)
```

```
Date: 2026-11-29 20:55
Author's note: In order to fit better with some modifications we have in the game, I think it is imperative to have an Alchemist hut in the swamp; this would be a merchant, quest giver, and also an inn.
```

```
Date: 2026-11-29 20:57
Author's note: faith floating indicator is not something i liked a lot. I was planning that maybe try to make the window a little narrower, perhaps 50% that empty space can be filled by a larger candel. in this way more than a window, it will be a semicircular "bar"
```

```
Date: 2026-11-29 20:59
Author's note: the wanted posts should be z-index behind wizard, some of them are already moved, the boards still no.
```

```
Date: 2026-11-29 21:04
Author's note: For thinker to consult artist. some of the old scenes have obstacles in the middle of the walkline. better approach to fix that:

1. redo all those scenes to move or remove them?"
2. detect and mark them, whenever the wizard encounter them he can jump (shot obstacles), of he can do a Blink (short distance wizard teleportation)

Teleportation will be important in the future, with more powerful wizard, he can jump dynamic scenes making travel from one point to another easy but not inmediate. That will be overpowered when he reach top parts of the midas tower where some strategicaly located tower points will be used as one of the main mechanisms for travel.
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
Date: 2026-11-29 21:49
Author's note: when Midas is defeated we need to add the event when enters in the towers room where the midas picture is that the wizard cast a fire spell the picture is in flmames and them burned. from that point that scene will only show the burned picture. (marked as secret)
```

```
Date: 2026-11-29 21:58
Author's note: add to the faqs the question about the ank. anks are the official and only allowed site to worship deities. something like:

Why anks as shrines? or Why if this god is only worshiped by one has so many shrines?
Authority of Numinous Knowledge (ANK) is the officially sanctioned and only recognized institution where deities may be worshipped. They oversee religious ceremonies, maintain sacred traditions, and regulate access to divine worship. Worship outside an authorized ANK is forbidden.
```
