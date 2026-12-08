# Dev notes

The one notes file: new improvements, bugs, and the author's talk with dev. Notes saved from the dev tools' notes box (dev mode) and typed ones, newest last: the date and the
author's comment (technical details only when a moment was captured). A later note on the same test replaces an
earlier one.

## Open items from the old play-test list (2026-11-18)

[] Border scenes (2026-12-01): borders in the game now: gruta_duenon, pradera_pantano (Prairie west), pantano_pradera (Prairie east, art flipped), pradera_dunas, cueva_mina_w and _e (all wired from the author's console marks; la_Pradera1 and la_Pradera8 are ordinary scenes). Bosque-Tundra: art in and registered (2026-12-04), to place and link in the travel console. Still without a border: Bosque-Poblado, Castillo-Pradera, Desierto-Poblado, Desierto-Pradera, Pantano-Tundra, Poblado-Pradera, Pradera-Tundra, Torre-Tundra (Castillo-Pantano is just a normal scene, el_Pantano6; Poblado, Ciudad, Castillo and Torre are in progress: minimaps and the full tower). For the author in the travel console: border_pantano_pradera still carries the old links of the former la_Pradera12 (bridge_swamp, la_playa1, la_Pradera3, el_Pantano3 far): it is not a bridge, so retarget them (it needs Pantano stages on its left and Prairie stages on its right); border_pradera_pantano and the others kept their old links too.

- NOT YET (author, 2026-12-01): Own music (2026-11-18): built as code, no WAVs: Music mode in the dev console (src/dev/music.js, src/synth.js, songs/). Still open for the author: where songs play in the game, stingers only, loops, or both (musician suggests stingers first). The musician can drop songs as <name>.song.txt in the review drop.

## Castle and tower (kept from the connectors section, 2026-11-26)
- Castle sub-map and gate (author, 2026-11-26; this merges the old 'City, Town, Castle sub maps will fix the shared gate points later' item; NOT linked yet): the castle, tower, city and town each get their own SUB-MAP later, when it makes sense. Castle split: outdoor = el_castillo1, el_castillo5; indoor = el_castillo2, 3, 4, el_castillo_altar, el_castillo_estatua. Gate connector (wired, commit 891de91): gate_castillo (outside, moat and drawbridge) and gate_castillo_in (inside, steps and braziers) in img/places/connectors/ plus tall_gate_castillo and tall_gate_castillo_in in img/places/tall/; gateDoors in data/connectors.js, arch at x 128; not on the travel graph. Gate walk, the author's pick: like a mouth (left to right on the outside scene, stops at the arch, fades out, fades in on the inside scene). Tall art for the castle scenes approved and wired (2026-11-26): tall_el_castillo1 (square towers and banners), 5 (round slate turrets), interiors 2 (treasury), 3 (throne room), 4 (kitchen), _altar (chapel), _estatua (grim vault); in img/places/tall and tallScenes. UPDATE 2026-12-04: nine new castle scenes are stages el_Castillo6-14 (data/castleRooms.js; art in img/places/el_castillo/); castle floor maps (castle_map_g/b1/t1, in img/ui; rooms are points on layers cg/cb1/ct1 in travel.json, labels in data/castleFloors.js) are in the travel console and on the map scroll (towerMap.js takes a building now); the author sets the edges in the console (fallback: the typed moves in zones.js). The climb to the watchtower (stairs_castillo_atalaya, el_castillo_escalera_este twice via the alias el_castillo_escalera_cima) and the east stair (stairs_castillo_este) are connector points of the graph. Still open: the gate (gate_castillo/_in), the stair (one stair scene, plain linked stage for now) and the entry rule (outside zones should reach only the front gate; el_Pantano6 only the back gate el_Castillo7) are for the travel console and a second pass; verdicts in travel.json still link all five old stages to el_Pantano6 and la_Pradera15.
- Tower portals (author, 2026-12-04; skeleton built, off until art): five towers (City, Swamp bridge, Forest by the spring bridge, Desert, Heidan), each a normal base scene and a top scene (tower option B, art with the artist). They start OFF: he walks up, watches, pauses and walks back (dead end). With full Tower access a quest per portal switches it on; a portal always leads to the Tower's portal room (la_Torre22) and he walks to the next one from there; portals are in the travel graph and the optimal path. Built: src/data/portals.js (stage names provisional, ready false), portal routes in data/secretRoutes.js, `activatePortal`/`deadEndAt` in secretRoutes.js (dev panel > Quests > Learn secret route: portal_*), no filling scenes on a portal hop (travelGraph fillingsOnLeg). Author, 2026-12-04: the portal tower is ALWAYS open to him (from the base he can walk on out of the scene or go up and explore the top; the portal stays off for most of the story, shown as the empty arch: art portal_<place>_top_off); only WAKING a portal waits for full Tower access (opensAt, placeholder Midas dead, 140). Stages in (2026-12-04): la_Ciudad6/7, el_Pantano8/9, el_Bosque6/7, el_Desierto6/7, el_Heidan12/13 (base/top) at provisional spots, only linked base-top: the author moves and links them in the travel console (the base also needs its walk door to the top). The portal room is layered (src/portalRoom.js, art la_torre_portales_off/_on_<place>/_on_palantir): each portal and the palantir wake alone. Still open: the quest of each portal; the exact level of 'full Tower access'; real stages for base/top (zones.js, travel graph anchors) and the base-top and room-portal links in the travel console once the art is in; the portal room's five coloured portals showing which are awake.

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
- Capricor trophy: art in img/objects/item_trophy_capricor.png and shown in the quest row; hung over the counter at x=222,y=-5 (author said 'on top of the table', 2026-11-24; the old note follows): the main hut wall (el_poblado_cazadores.png) has no free 32 px spot (wall only 22 px tall, rows 9-30, full of posters). Artist's closest spots: x=222,y=-5 (covers the right poster) or x=179,y=-5 (covers the first poster); or the artist redraws the scene without a poster. Waiting for the author's pick; the hanging also needs state.trophies to carry the capricor (trophyBoss only knows bosses).

## Next session (dev), 2026-11-25 handoff
Read first: docs/plans/for_implementation_faith.md (section 13 build order) and docs/plans/HOTSPOTS.md (Decisions at the end). Do not re-read the code; this is where things stand.
- Faith built so far: step 1 (src/faith.js, cap), step 2 code part (self-reliance, weaker Doubter heal, equal touch cost). The candle is wired (2026-11-25, untested in a browser). Next steps: 3 invisible hand for Atheists and the winning-back actions; 4 prayers, milestones, softer drains, belief drift; 5 unanswered prayers, miracle tolerance, the god's face (the signature miracles are BACK, the author reinstated them 2026-11-25: Sanctuary, Smite, Providence); 7 rescuers; 8 story locks. Playtest with `python tools/playtest.py` (bots in src/dev/bots.js, `nudge=1` makes a nudging god).
- Hotspots built (steps 1 to 4), none tested in a browser: src/nudge.js, src/ui/hotspots.js, src/dev/hotspots.js (Modes > Hotspots, regions with thumbnails), src/data/hotspots.js (only the Tower: torre1 door, shelves, palantir; torre2 door; torre3 archway), the quests.js steering, divine console lines (printDivine, css sparkles). The author places more spots: exits, mouths, places, dreams. Mouth scenes are only walked in a crossing, so mouth spots go where art shows an entrance (none found yet).
- Open from the quests review: (6) small jobs fading near the last levels, targets respecting story limits, secrets for zones with no giver; (7) a headless quest test; (8) split zones. Delivery rework is partly done (stranger recipient); letters, scrolls and the populated scenes are not.
- Untested in a browser and worth a look first: bridge arrival (no walk-in after the last bridge scene), stranger parcel delivery, Information scroll, sparkle lines, the Hotspots mode.
- Next for dev (2026-11-25 handoff, faith art and hotspots): (1) Providence tap look done (spellProvidence_a/b/c); the belief rule (Believer and Devout full, Doubter faint, Atheist none) waits for belief levels. (2) Sanctuary and Smite looks by belief level (docs/plans/for_implementation_faith.md Decisions, mapping to confirm with the author) are step 5, not built. (3) Not done: door glow, enemy weakening, 1 HP graze, healing herb art (artist waits for the author's order, suggested: door glow first). (4) Hotspots: author did not say which part to continue. (5) Travel tool rebuilt (data in src/data/travel.json): untested in a browser; restart tools/serve.py before using it.
- Faith step 3 left (2026-11-25): winning back is built (src/winback.js, hand.js lucky()), untested in a browser. Left: relics (psalm, medallion, crosier shard, letter: need loot hooks on chests and pots and an inventory use), the loot-upgrade sign, a sky/scene tap target for the sign, art for pilgrim and dream. Artist asked for door glow, herb, enemy weakening, graze.

- Handoff 2026-11-26 (dev, faith plan): steps 1-5 and 7 built, step 4 too, all untested in a browser (no node on the dev machine). Rescuers are text only (src/rescuers.js, called from scheduleSelfRevive in src/combat.js): zone picks pagan/shaman/gravedigger, 5% ghost; each heals him (hp share) and scales the faith cost. To do for rescuers (caravan relocation, fade-dream-wake staging and the story locks done 2026-11-26, untested): wire the art (RESCUER_ART, CAMP_SCENE in src/rescuers.js), gravedigger sin push (needs thinker: duration and exit of inSin), the skull above the fallen wizard, own potion (needs an item). Then step 8 (story locks). Miracle spells are in src/miracles_spells.js (Mercy shield, Wrath strike, Last luck); prayers in src/prayers.js; milestones/silence drift in src/milestones.js.

- Handoff 2026-11-26 (dev, end of session): rescuers are DONE except the gravedigger's sin push (thinker: what it is, how long, how he leaves sin, reward, who it affects) and the own potion (needs a potion item and loot hooks). Built this session, all UNTESTED in a browser: rescue as a scene (src/rescuers.js rescueScene: fade, dream, wake at x=32; camp overlay and folk in src/ui/camp.js; dev tests Faith > Rescue scene), caravan relocation to open zones, story rescuers (staff VI-VII, Last Escape X, reforged staff XI) and the chapter X belief lock, the tall Wrath (sword a, pillar b; spell canvas grows upward), the viewer ALWAYS tall (no setting; scenes without tall art show black above; 67 zone scenes, 28 connector scenes and casadados need tall art, list in the review drop tall_todo.txt, waiting for the author's order), the quest bubble mark unmirrored, the faith line after a fall. Next: the author's three connector notes (intersection as a connection, walk into the next scene after a connection, pier teleporting to town skipping the bridge), a browser test pass, chapter VIII death scene, Last Escape burn counter.

```
Date: 2026-11-26 09:48
Author's note: lamina7 y lamina6 (now the borders border_cueva_mina_w and border_cueva_mina_e, 2026-12-01; for artist) need rework on the tall scene the junktion is not nice, perhaps the overlay need to be considered in the artistic desing
```

```
Date: 2026-11-26 09:48
Author's note: cueva6 needs that the little water has a small wall opening and look like a little cave with the pond inside
```

```
Date: 2026-11-27 08:05
Author's note: the caravan resque scene need to be revamp
```

```
Date: 2026-11-27 09:33
Author's note: i need a play test dev console, i already create x1000, but i would like to see plots of every important parameter to follow in the right
```

```
Date: 2026-11-27 09:50
Author's note: there are things that are not being control byt the main look, for example dreams, entrance animations. I think we should keep everythign under the same loop right?
```

```
Date: 2026-11-27 09:57
Author's note: we can create a main quest line, that is for thinker, it can be related with the main story never cancellable it can be in another part below Divine orders, can be something called Fate path or something similar. [[wt need to be involved
```

```
Date: 2026-11-27 10:01
Author's note: idea, we can create another tab called stat for nerd, it is hidden, just in information scroll we can hide an option to activate it, that will be plots for different things along the time, same plot differnt options.

options can be simple lines of text, bold when the stat is shown
```

```
Date: 2026-11-27 10:20
Author's note: [[wa improve past wizard gost, the lower part is weird, a little longer can be good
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
Date: 2026-11-29 09:15
Author's note: other activities or events to implement are:

The wandering merchant – Appears randomly, selling unusual objects with unknown properties.

The wishing wells  – Make offerings for random blessings, curses, or nothing. outside the castle and in the city

The fairy circle – Enter a magical ring and risk losing time or encountering another realm. Thys may end into a boss fight of another zone if things goes wrong

The mysterious book – Decode passages to discover spells or hidden locations.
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
Date: 2026-11-29 10:52
Author's note: i want a big change with tundra and wizard towwer regions. that should be a chain of mountains, so in some scenes in the prairie that that is visible of the distance we need to adapt them to make the chain of mountains, map also need to be modified
```

```
Date: 2026-11-29 10:52
Author's note: trapdoor in healers cabin is very drawer-looking now. can we improve that [[wa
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
Date: 2026-11-29 11:07
Author's note: we need to indicate clearly what is the dice houses in the scene art with a poster or similar.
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
Rest or hobby (fishing, gather ingredients, gambling, studying, etc)
```


```
Date: 2026-11-29 20:55
Author's note: In order to fit better with some modifications we have in the game, I think it is imperative to have an Alchemist hut in the swamp; this would be a merchant, quest giver, and also an inn.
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
Date: 2026-12-02 21:32
Author's note: deset quests bubble text is not next to the innkeeper,
also there are some moments in which the bubble do not disapear, stay there
```

```
Date: 2026-12-03 (dev, from the author's chat)
Full right-to-left (for [[wt first, then dev): make walks, battles, events, everything work both ways, so the Tower can be walked clockwise and anticlockwise and trips east to west or north to south get their own scenes. Today only crossings (walkAcross dir -1, mirror) and crossing fights (setFacing) go right to left; plain moves (walkThroughScene), events, shrines, inns, entrances and normal fights are left to right. Needs a trip heading (ui.heading, from map position or Tower room order) that picks the exit side, the entry side and the mirrored fight spot.
```


## Open bug (dev, 2026-12-04): the portal tower scenarios do not make him go up
Dev panel scenarios 'Portal tower: <place>, awake/asleep' (src/dev/portalWalk.js, tests.js portalWalk): the author reports he never goes up from the base to the top. Checked by reading, not run: the base-top links exist in travel.json (la_Ciudad6|la_Ciudad7, el_Bosque6|el_Bosque7, ...), the walk needs no door hotspot (without an exit mark he walks off the right edge), run.walkPick returns the top from moves(base). Not yet explained. Also: the Forest, Desert and Swamp bases are linked to other zones, so canLeave in events.js exploreOn lets them leave the zone instead of going up (walkPick gets the destinations list and returns null). Next: the author sends the console lines ('scene ...', '[dev]', red errors) of the City awake scenario and what he sees; then trace run.walkPick / moves(la_Ciudad6) in the browser.

```
Date: 2026-12-04 21:33
Author's note: gravedigger apparetnly is not working well
statue in the castleneed to be move a little be away from walking line
```

```
Date: 2026-12-04 21:38
Author's note: top of portal towers he appears in the stairs, then walk left untilr is on top of the portal and vanish similar to bosses vanish.

in the portal room, same happens, he vanishes in front of a given portal
```


```
Game test
Wizard: level 205, HP 4603 / 4603, gold 166700, faith 15384
Zone: Dunes, stage 2
On the scene: nothing
Speed x1
Date: 2026-12-05 06:37
Author's note: i  would like to switch the purple portal for the blue portal in positions, being the blue (city) in the middle of all of them
```







```
Date: 2026-12-05 06:53
Author's note: portal towers scenes are not working as expected, in eed you to create a multiple questions questionary for me so we can identify and fix the problem. mostly is how the wizard is moving, walking and teleporting
```



```
Date: 2026-12-05 06:55
Author's note: nudges need to be more clear and flashy, they are very subtle now and I dont like it
```

```
Date: 2026-12-05 06:56
Author's note: is this warning in our console good or bad
[Violation] Forced reflow while executing JavaScript took 32ms
```

```
Date: 2026-12-05 06:59
Author's note: i think we need to create a battery of god spells, and instead of casting random spells we should cast only those divine spells, including healing, wizard healing will be the same, divine healing different
```

```
Date: 2026-12-05 07:05
Author's note: when wizar is exploring a place in look for a specific rare, the console should indicate that so player do no think it is a bug that the wizard is walking in loops
```

```
Date: 2026-12-05 07:08
Author's note: ask artist to create some props for filling scenes per habitat were the wizard can use blink, so little obstacles, for example a bounder in the grotto, a lava patch in the magma chamber,  some logs on the road. we need to specify those props are walk obstacles, so when the filling scenes have them  we need to adapt them properly
```

```
Date: 2026-12-05 07:09
Author's note: is this a bad warning in our console?

[Intervention] Images loaded lazily and replaced with placeholders. Load events are deferred. See https://go.microsoft.com/fwlink/?linkid=2048113
```

```
Date: 2026-12-05 07:10
Author's note: blink spell is good but isi skinda exaggerated, i need artist soft it a little bit
```

```
Date: 2026-12-05 07:12
Author's note: water prop in swamp is not good,
```

```
Date: 2026-12-05 07:15
Author's note: in all wizards achievments, we dont need to repeat each achiements, just ignore them if they are already in the list,
```



```
Date: 2026-12-05 08:56
Author's note: map scroll is not working properly, it is not filling the width of the scroll and the title and subtitle is not keepiing the regualr size of other scrolls. I know map scroll is differnt because it has a zoomable map, but please check this to fix it.

title and subtitle need to be respecting the font size of other scrolls (and obvisly the accesibility option of changing the text sisze) and the map should utilize all the width of the scroll
```

```
Date: 2026-12-05 09:07
Author's note: ii am considering changing name to my name there is now a famus "Idle wizard" game so i want something unique.

some ideas another chat game me, not totally convinced

The Wrong God is my favorite. It's short and odd, and it tells new players their role right away. It also carries the twist that you're an outsider among a hundred gods.

Heard by One is the first line of the prophecy ("An exile, heard by a single god…"). It sounds mysterious, and it gets richer once players learn the verse.

Are You Listening? is the last line of your Prologue. It talks straight to the player, the same way your scrolls do.

Other directions

If you want to keep the hook, Idle Exile and The Exile's Prayer focus on the wizard. Omni and God of Gods point at the ending and the stakes. Time Is Nothing and The Unmaking lean on the loops and erasure, which suit a game you replay. Divine Idle and Faith Idle keep the genre word, which helps people find it in search. The Borrowed Staff draws on the staff that changes through the story.

I think i am more inclined for: The Wrong One

it is interesting, and the abrevieation can be just TWO

Send this to [[wt

```

```
Game test
Wizard: level 3, HP 27 / 44, gold 40, faith 96
Zone: Forest, stage 6
On the scene: nothing
Speed x1
Date: 2026-12-05 13:41
Author's note: this tower need polish the area were it is , it looks like crushing some trees
```

```
Date: 2026-12-05 17:36
Author's note: for games like dice or tarot, i think when wizard walks to the right to the table, the left side can show a "magnificed version" of the table, and in that we can show the old big dice and also the tarot cards
```

```
Date: 2026-12-05 19:20
Author's note: add perhaps legend in the map below the map and make the text of the region a little bit larger
```

```
Date: 2026-12-06 09:21
Author's note: when he visit each portal towwer he says something, the first he can say what is this and wonders if still works. he can say the only he new was in the city and he thought it was a monuments.

with each one we can add texk like another one,  this is the ## he has found, he wonders if htere is ome mechanism to use them.
```

```
Date: 2026-12-06 09:40
Author's note: map name should be larger and also the legend only need to show what is in the map at the moment, if not exact target, no needed to show

Abefore the Quest we put active quest or something
```

```
Date: 2026-12-06 13:05
Author's note: we need to improve the quest executions,  explorations need to show related text with thecurrent quests
```

```
Date: 2026-12-06 15:19
Author's note: priority development: main quest
```

```
Date: 2026-12-06 15:19
Author's note: priority development: main quest
```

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
Date: 2026-12-06 15:31
Author's note: Fix caravana props, some logs are on top of strangers, remove props
also talking about props, i need artist to check C:\Users\camayal\OneDrive\Documentos\GitHub\wizardidle-review\ToAddToInspire

and 

C:\Users\camayal\OneDrive\Documentos\GitHub\wizardidle-old-ideas\unorganzed_sprites\Sprites\Tiles Gervais

to extract all possible props we can use, in that way we can avoid some props that are not working wwell (the ones that are too flat).
```

```
Date: 2026-12-06 15:32
Author's note: develop quest regarding the dog, checknotes
```

```
Date: 2026-12-06 15:32
Author's note: we need minimap for village and city
```

```
Date: 2026-12-06 16:02
Author's note: i would like to change the rainbow spells for only multielemental (the special school)
```

```
Date: 2026-12-06 16:29
Author's note: not sure if i shared it with you but in games or others we need to create a subscene in the right side of the scene that showe a table depending on where the game is going on. and roll there dice.

this is also helpful for tarot
```

```
Date: 2026-12-06 19:06
Author's note: the quest tesxt do not follow the pattern or other console lines, thye include semicolor and some of the do not start with his name
```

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
Date: 2026-12-07 06:50
Author's note: when he left a region, sometimes need topass multipl efilling scenes, we need to arrange that to indicate the leaving whe n is really leaving or simple want to leave xxx area
```

```
Date: 2026-12-07 06:56
Author's note: we need to  add a secret counter in the Wizard subsection.

and for easy track we can add a identifier in the code for secrets
```

```
Date: 2026-12-07 07:05
Author's note: we need to balance the xp gained for multiple factors, for example hunting quest usually make wizard to go 2 levels, also  in 3 hours he cnan reach 41 levels. considering that probably we will separate  levels from quest progress we can try to balance this better
```

```
Date: 2026-12-07 07:06
Author's note: in inns when the wizard rejects (perhaps also when accepst) quest and he want to sleep the bubble stais there until wizard wakes up
```
