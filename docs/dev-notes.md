# Dev notes

The one notes file: new improvements, bugs, and the author's talk with dev. Notes saved from the dev tools' notes box (dev mode) and typed ones, newest last: the date and the
author's comment (technical details only when a moment was captured). A later note on the same test replaces an
earlier one.

- Provisions (author, 2026-12-09): the end of the Path A escort only prints "bread and directions"; no item is given. Placeholder on purpose: decide what it is when the eating system is developed.

## Open items from the old play-test list (2026-11-18)

## Castle and tower (kept from the connectors section, 2026-11-26)

- Dice house (2026-11-24): the iso round table with five tiny dice is wired in the City and Town houses (src/ui/diceTable.js; the wizard walks to the table and away; the throw is mirrored for the gambler); untested in a browser. The desert tent plays dice too (see the Desert tent item), with a gambler look per house (jugon, jugon_poblado, jugon_desierto). Dice games (docs/plans/GAMES.md): the picker, Sevens and Shut the box are built (2026-12-09, untested in a browser; the Shut the box rules were never run, no node here); the sim, the achievements and the bonus numbers (sevensBonus, boxBonus) are open.

- Dunas2 underground inn is in the game (2026-11-24, untested in a browser; the shop half still waits for the professions vendors, docs/PROFESSIONS.md).
- Healer cabin on a quest (2026-11-24): done in code and the four looks are wired (src/cabin.js); untested in a browser. Waiting: the quest system must set state.quest. The open-door curanderobg.png is kept for the final battle.

- Mouth names (2026-11-24): mouths are now mouth_<outside zone>_<inside zone> (pantano_cueva, pradera_cueva, duenon_cueva, playa_mina, dunas_mina, desierto_mina, tundra_volcan, gruta_cueva, pradera_gruta); a mouth reached from two outside zones lists both joined by - (mouth_dunas-pradera_gruta, mouth_playa-pradera_mina). Rename again in connectors.js, travel_graph.py ENTRANCES and the png files if the author prefers other names.

## Next session (dev), 2026-11-24
- Keep testing crossing fights with Dev panel > Connectors > "Walk it with a fight" (mirrored when the walk goes right to left); not seen in a browser yet.

- Desert tent (2026-11-24): dice visits built (run.tentDice puts the bone table in el_desierto_taberna; the Desert's explore event can pick dice; the gambler jugon stands in for the tent keeper). Untested in a browser. Left: buying visits once professions ship. (Tent keeper sprite note dropped by the author 2026-12-08: he reports it when he sees it again.)

- Quests (author, 2026-12-08): the story comes first; the open quest jobs (small jobs fading, story limits, secrets without a giver, headless test, split zones, delivery letters/scrolls) wait until the story is done; do not bring them up before 2026-12-21 (author, 2026-12-08).
- Quests (thinker, 2026-11-24): ENGINE DONE in src/quests.js (queue, route, search, wishes, dev tests); Offers (inn, board, posts), belief-decided suggestions and the Faith scroll Quests section are done too; Secrets starting quests, atheist rules, the Quests page with reorder/cancel, the map path and the quest art are done too (2026-11-24); STILL TO DO: small jobs fading near the last levels, quest targets respecting story movement limits (none exist yet), secrets for the zones with no giver, playtest the slowdown (level 60 took ~22 h instead of ~15 h in a 3-seed sim). The author OK'd building docs/plans/QUESTS.md (Decisions section). First kinds: wanted, explore, study, shrine bounty, pilgrimage, hidden shrine, delivery; ingredients and crafting wait for professions, fishing later. No balance numbers in the plan: use placeholders in config.js and note them for playtests. Art (quest icon, parcel) goes to the artist after the author's OK.

- Quests review (dev, 2026-11-24), read from the code, nothing run. FIXED: postponing a quest after a long search (it was re-picked at once; now demoted, dropped on the 3rd time or when alone, then a wish). STILL OPEN: (2) fixed 2026-11-25: paused quests sort first; (3) done: a named spot is a scene the quest walks to; (4) done 2026-11-25: the giver hands him the parcel, a delivery goes to an inn host or to a stranger waiting on the road (config.quests.pDeliverStranger .5), untested in a browser; (5) dropped by the author 2026-11-25: no cemetery note for an unfinished quest; (6) small jobs fading near the last levels, targets respecting story movement limits, secrets for zones with no giver: not built; (7) no automated quest tests (dev/tests.js has only manual offer buttons): a headless quest simulation would help; (8) split zones (crossing another zone to reach a cut-off stage) unchecked; (9) the 8 new strangers in wizardidle-review/guild/strangers/ await the author; (10) tuning guesses untested in a browser: pStop, studyBoost, stepTime, pKnownPlace, offerKinds, inn bubble spot with no keeper, guild door x, READ_SPOT, info card text positions; offers are rare (pHuman .004, pBoard .03), wishes only fire with an empty queue (pWish .02); hunt XP is flat (xpMult 12) for rare and boss alike; level 60 took ~22 h instead of ~15 h in a 3-seed sim; (11) old option files in the review drop can be cleaned.
- Quests round 2 (author, 2026-11-24), STILL TO BUILD: (a) explore spots: DONE, every spot has its scene (2026-12-08); (b) delivery rework: DONE in part (stranger waiting in the next scene of a safe zone, parcel only; letters and scrolls, and the populated scenes City, Town, tent, pier, bridges, are still to do); (c) hunt trophy: DONE for the 15 bosses (shown in the quest row while carried to the guild; zone rares have none yet, pieces to be picked; the trophy wall idea is in ideas.md); (d) balance run (the lost detector and a reachability dev test are built; the headless run itself is still to do): a simple headless run of the quest values (offer rates, queue use, XP/gold per quest vs normal play); (e) INVESTIGATE LATER, split zones: a quest aimed at a stage cut off behind another zone's crossing (bridge, mouth): does quest routing (steer/bestOf, one step at a time) walk the right crossings or loop? The headless run should test it. Slowdown goal waits for the story's target time.

## Next session (dev), 2026-11-25 handoff
Read first: docs/plans/for_implementation_faith.md (section 13 build order) and docs/plans/HOTSPOTS.md (Decisions at the end). Do not re-read the code; this is where things stand.
- Faith built so far: step 1 (src/faith.js, cap), step 2 code part (self-reliance, weaker Doubter heal, equal touch cost). The candle is wired (2026-11-25, untested in a browser). Next steps: 3 invisible hand for Atheists and the winning-back actions; 4 prayers, milestones, softer drains, belief drift; 5 unanswered prayers, miracle tolerance, the god's face (the signature miracles are BACK, the author reinstated them 2026-11-25: Sanctuary, Smite, Providence); 7 rescuers; 8 story locks. Playtest with `python tools/playtest.py` (bots in src/dev/bots.js, `nudge=1` makes a nudging god).
- Hotspots built (steps 1 to 4), none tested in a browser: src/nudge.js, src/ui/hotspots.js, src/dev/hotspots.js (Modes > Hotspots, regions with thumbnails), src/data/hotspots.js (only the Tower: torre1 door, shelves, palantir; torre2 door; torre3 archway), the quests.js steering, divine console lines (printDivine, css sparkles). The author places more spots: exits, mouths, places, dreams. Mouth scenes are only walked in a crossing, so mouth spots go where art shows an entrance (none found yet).
- Open from the quests review: (6) small jobs fading near the last levels, targets respecting story limits, secrets for zones with no giver; (7) a headless quest test; (8) split zones. Delivery rework is partly done (stranger recipient); letters, scrolls and the populated scenes are not.
- Untested in a browser and worth a look first: bridge arrival (no walk-in after the last bridge scene), stranger parcel delivery, Information scroll, sparkle lines, the Hotspots mode.
- Next for dev (2026-11-25 handoff, faith art and hotspots): (1) Providence tap look done (spellProvidence_a/b/c); the belief rule (Believer and Devout full, Doubter faint, Atheist none) waits for belief levels. (2) Sanctuary and Smite looks by belief level (docs/plans/for_implementation_faith.md Decisions, mapping to confirm with the author) are step 5, not built. (3) Door glow done 2026-12-08 (option A); weaken and graze are in; healing herb art (artist waits for the author's order, suggested: door glow first). (4) Hotspots: author did not say which part to continue. (5) Travel tool rebuilt (data in src/data/travel.json): untested in a browser; restart tools/serve.py before using it.
- Relics (2026-12-08): BUILT, art wired and shown in the scene: found by a quest, a chest or a boss, the prop lies in the scene, he walks to it and takes it (events.js takeRelic, run.relicPending), then the next event. Open: crosier shard and letter never given until their belief effects exist; worn all at once. Untested in a browser.
- Faith step 3 left (2026-11-25): winning back is built (src/winback.js, hand.js lucky()), untested in a browser. Left: relics (medallion, crosier shard, letter: need loot hooks on chests and pots and an inventory use), the loot-upgrade sign, a sky/scene tap target for the sign, art for pilgrim and dream. Artist asked for door glow, herb, enemy weakening, graze.

- Handoff 2026-11-26 (dev, faith plan): steps 1-5 and 7 built, step 4 too, all untested in a browser (no node on the dev machine). Rescuers are text only (src/rescuers.js, called from scheduleSelfRevive in src/combat.js): zone picks pagan/shaman/gravedigger, 5% ghost; each heals him (hp share) and scales the faith cost. To do for rescuers (caravan relocation, fade-dream-wake staging and the story locks done 2026-11-26, untested): wire the art (RESCUER_ART, CAMP_SCENE in src/rescuers.js), gravedigger sin push (built 2026-12-04 as the taint; Cleanse order left, see the brief below), the skull above the fallen wizard, own potion (needs an item). Then step 8 (story locks). Miracle spells are in src/miracles_spells.js (Mercy shield, Wrath strike, Last luck); prayers in src/prayers.js; milestones/silence drift in src/milestones.js.

- Handoff 2026-11-26 (dev, end of session): rescuers are DONE except the own potion (needs a potion item and loot hooks); the gravedigger's sin push is the taint (built 2026-12-04), with the Cleanse order left (brief below).

```
Date: 2026-11-27 09:33
Author's note (POSTPONED to the week of 2026-12-15, author 2026-12-08): i need a play test dev console, i already create x1000, but i would like to see plots of every important parameter to follow in the right
```

Dev check 2026-12-08, by reading: zones el_Castillo, el_Duenon and la_Gruta do pick him (BY_ZONE), the art rescuer_digger.png exists, the taint is wired in combat.js and the scene is src/rescuers.js fall(); nothing found wrong. Needs the author's description (what he sees, which zone) or the Faith > Rescue scene: digger test.

- Faith leftovers (own potion for rescuers, Cleanse order, relic leftovers: crosier shard, letter) POSTPONED until 2026-12-21 (author, 2026-12-08). Do not list as todo before then.

- Tarot idea (author, 2026-12-08): later, cards could give boosts for a period of time or curses (lower critical, more attack, noticeable effects). It reverses the "flavour only" decision of docs/plans/TAROT.md, so it is for thinker: which effects, how long, per card or per suit, how it ties to the story and balance. Today's reading text: templates only (data/tarot.js).

- Tower-top walk glitch (author, 2026-12-09, Desert): the wizard walked from the bottom to the top of a portal tower using the right side of the scene and showed walking on top of the tower. Dev could not find it by reading (door spots Desierto6 x118-138, Desierto7 x142-188); needs the scene and a screenshot.

```
Game test
Wizard: level 11, HP 60 / 184, gold 2289, faith 431
Zone: Prairie, stage 7
Background: filling_el_poblado_bridge_south_el_poblado1_1
Filling scene: filling_el_poblado_bridge_south_el_poblado1_1
Region: el_Poblado, road leg (bridge_south to el_Poblado1), 50% along it
Floor: poblado_floor_1
Props (2): poblado_prop_front_sacks at x40, y87 (in front); poblado_prop_sack_bucket at x36, y45
Made: yes, with a front layer; wizard seed 1707589254
Crossing: filling_la_pradera_el_poblado1_la_pradera7_1* (* filling)
On the scene: nothing
Speed x1
Console (newest first):
  Krekhed left the Town
  Leaves the Town behind, the trail of cuboq leads to the Swamp
  Krekhed is entering the Town,
  Krekhed has left the Prairie behind
  Crusub the Tocand was defeated and looted 54
  Krekhed cast arcane blast ( 32) - 0
  Crusub the Tocand attacks ( 29)
  Krekhed attacks with arcane blast ( 29) - 19
  Crusub the Tocand attacks ( 29)
  Krekhed casts a healing spell and restores ( 14)
Date: 2026-12-09 23:51
Author's note: bucket and sac are over the wall, in the poblado props cannot go that high
```

```
Game test
Wizard: level 2, HP 28 / 28, gold 7, faith 204 / 282
Belief: 30 (believer), persona greedy
Chapter: Prologue: The Whisper
Step: prologue: Exiled
Path: (not chosen: Fork 1 not passed)   Persona: greedy
Goal: set foot in 3 zones, fall 5 times, beat 2 rares or bosses
Progress: 8 / 10 (bar)
Home: none   Rescuers: none
Flags on: shrinesClosed, ordersClosed
Walls closed (City, Town, Castle, Tower): yes
Story log (newest first):
Zone: Desert, stage 2
Background: el_Desierto_taberna
On the scene: stranger_traveller
Speed x1
Loop: {"frozen":1,"frozenFor":198.20000004768372,"simulated":false,"speed":1,"hidden":false,"clocks":[{"name":"watchdog","ms":5000,"dueIn":481},{"name":"silence","ms":60000,"dueIn":25481},{"name":"event","ms":1500,"dueIn":1301},{"name":"walkPJ","ms":100,"dueIn":2}]}; last event innEV, step 4
Console (newest first):
  Bemritro rests ( -18)
  Bemritro takes the job he came for
  The innkeeper has a job for Bemritro: Delivery
  Bemritro comes to the inn of the Desert asking for work, and the host looks him up and down. He has learned a great deal on the way.
  Bemritro says a short prayer
  Level UP!
  Bemritro enters an inn
  Bemritro is falling asleep
  Bemritro has reached the Desert and looks around.
  A double-headed eagle (RARE) was defeated
Date: 2026-12-10 21:01
Author's note: the quest giver line in this is too long
```

```
Date: 2026-12-10 21:13
Author's note: in ch2 pause the game before he leaves the shrine, and the game wait for the scroll is close
```

```
Date: 2026-12-10 21:34
Author's note: the line for quest travel (red dotted) is getting updated before time, i see, for example before the map changed to undergrown the read showed the undergrown route
```

```
Date: 2026-12-10 22:19
Author's note: when wizard go down the portal towers, it is better to leave the base of the tower scene
```

```
Game test
Wizard: level 3, HP 44 / 44, gold 39, faith 154 / 441
Belief: 36 (believer), persona greedy
Chapter: Chapter I: The Exile (the road)
Step: reunite: A lost caravaner
Path: A   Persona: greedy
Goal: meet the lost stranger on the road (explore), take him, walk him to the camp (Prairie 4)
Progress: 2 / 11 (bar)
Home: none   Rescuers: none
Flags on: shrinesClosed, ordersClosed, rescuersLocked
Walls closed (City, Town, Castle, Tower): yes
Story log (newest first):
  22:19:08 picture shown: wagonAttack
Zone: Town, stage 2
Background: el_Poblado2
On the scene: nothing
Speed x1
Loop: {"frozen":1,"frozenFor":1158.7999999523163,"simulated":false,"speed":1,"hidden":false,"clocks":[{"name":"watchdog","ms":5000,"dueIn":2684},{"name":"silence","ms":60000,"dueIn":52684},{"name":"walkPJ","ms":100,"dueIn":42}]}; last event getBotin, step 0
Console (newest first):
  Ouzrazro says a short prayer
  Ouzrazro levels up
  Breaks the barrel and finds 21
  Sees a barrel
  Ouzrazro is searching...
  Leaves the book and continues
  Ouzrazro is struck by a sudden inspiration reading the book and increases the avarice
  Ouzrazro thinks it over: "A good idea." He studies the book with care.
  Ouzrazro reads the glyphs in the book
  Ouzrazro finds another book
Date: 2026-12-10 22:22
Author's note: the leak to entering the town during ch1 still exists
```

```
Date: 2026-12-11 06:42
Author's note: in the mine there are two scenes that are identical, one is consider normal scene and th other is the coneccion with the vulvano chmber, i thin k that is an error, we need to explore this
```

```
Date: 2026-12-11 08:58
Author's note: mouth names and borders are too long in the map scroll and we dont need them, i think we can just put the zone he is comming from
```


```
Date: 2026-12-11 14:41
Author's note: i think developer telepor tclic is not working at all, i clic  with the option on an di do not see the wizard telepor when he move to another scene, sometimes it teleport after multiple scene (potential fillings)  check that
```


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

```
Date: 2026-12-11 15:45
Author's note: for boss trophies i would like to change a little bit, getting for example objects from each one rather than pieces of body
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
