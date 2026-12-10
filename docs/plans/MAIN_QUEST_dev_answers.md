# Main quest: dev's answers to the 18 questions (2026-12-09, from the code, nothing built)

1. `state.quest` is one slot (id, kind, target, phase); `cancel` clears it. A chain needs its own slot `state.main` and its own card (not cancellable); side quests and orders stay as they are.
2. Below level 140 Midas "escapes" at the last blow (combat.js `midasEscapes`, stat `kill.midasEscaped`); from MIDAS_FALLS_AT he dies like a boss. No flag set, no scroll opened: a `midasDead` flag is new.
3. Not yet. The graph is data/travel.json links; a flag filter in `travelGraph.moves/destinations` plus one new link entry is small and touches no other route.
4. Yes. cabin.js decides where the cabin stands; reviveEV (events.js) and `pickRescuer` (rescuers.js) take a fixed place with a few lines. `composeHome` (homes.js) already draws the shelter, hut and wagon scenes.
5. Shrines are gated by belief (`isAtheist`), orders by belief level; a story flag check is a one-line add in each. Rescuers are by ZONE today (BY_ZONE), all available from level 1, no locks.
6. TOWER_ROOMS has library, pentagram, torture, crypt, throne room, dungeons, portals (sealed one too). No floor is locked by a flag today; the upper floors need a gate.
7. Dropped by the author (2026-12-10): no bots for the chain.
8. Enemies scale with the zone's data and the wizard level; no per-zone difficulty number. A multiplier per zone is one new field.
9. `state.quests` keeps `personality` (a number tilting greedy, pious, curious). Three traits can pick a path; the staff of the choice is a new rule.
10. Delivery exists (parcel to an inn or a stranger, quests.js). No escort: a companion that walks with him is new (steer, bubbles).
11. Item slots show a 2-em icon, 3.5-em box; the card takes `{sprite, name, text}`, text per wizard. A second line is just more text (giveRobe needs the duplicate guard changed for Decision 24).
12. No. The enemy touch only weakens (`handWeakenEnemy`) or hurts; "spared" needs a new outcome.
13. The chapter table in story.js is keyed by level; new slots and step keys are new code, and the I texts have to be replaced by hand.
14. No humanoid tag; enemies have families (data/enemies.js). A `humanoid` flag per family is a small table.
15. No special one-spell enemy. There are NPCs/townsfolk art for quests, reusable; a "stranger" enemy is new (zones enemies list + a hit point of 1).
16. Not today. Rescuers have no lock state: `unlocked` flags in `state` plus an encounter event (walk-in find) are new.
17. With no rescuer (`pickRescuer` returns null) he gets up alone after the dark; today a dead wizard with no rescuer lies until his death rolls, so the new rule must clamp that.
18. Yes: card text is free HTML; two lines is a list in the item, shown together.

## STANDING RULES (author, 2026-12-10)
- REVIVE RULE (author, 2026-12-10, FINAL; do not reopen): a revive is NEVER at a home. The player's touch ALWAYS means the mysterious healer's cabin (the default, every path, every chapter). If the player does not touch him, the neglected-revival rescuers act (src/rescuers.js pickRescuer), chosen by what he has unlocked and where he is. A home (caravan camp, shaman's hut, old shelter) is only for RESTING: full rest + the hearth buff, plus its picture and map mark. Code: cabin.js and events.js reviveEV have no home branch; mainQuest.js has no homeSpot/questHomeSpot (removed). The story exceptions, neither of them a home: the Path A escort fall (the escorted helps him up, no cabin) and the Path A camp defence (the caravan's healers lift him in the camp, once per wave; your touch there is taken for them too, no cabin, no belief change; author, 2026-12-10).
- Bots: no work on bots or playtest scenarios (not useful); ignore every bot todo below.

## Dev todos to retake (2026-12-09)

- **Prop scenes:** `HOME_SCENES` in src/homes.js lists the scenes that may carry each prop (wagon on a meadow looked wrong: scale and perspective). The author picks scenes by eye; look at each with Art mode or `composeHome` before adding it. Wagon first: it needs a scene with room (a camp clearing), not a plain meadow.
- **Spare scenes:** el_Bosque11 and el_Pantano11 are in zones.js and the travel graph as unlinked dots (2026-12-10): the author links them in Modes > Travel; then put something in them.
- **Path setting:** nothing calls `setPath`, `setFlag('shrinesClosed' | 'ordersClosed' | 'towerUpper' | 'towerB2')` yet: the chain (Code need 1) does.
- **Still open from the 18 answers:** Q1 main slot and card, Q3 Volcano flag block, Q8 zone difficulty, Q9 path from personality, Q10 escort, Q12 spared enemies, Q13 story slots, Q14 humanoid tag, Q15 stranger enemy, Q16 rescuer locks and finds, Q17 no true death without a rescuer.

## Author's answer, 2026-12-09: the healer's cabin
- The rule behind it: the wizard must not be teleported to a random cabin while he does his quests (cabin.js keeps the cabin near the path on a quest). Your touch is always the healer's cabin (REVIVE RULE).

## Next session (2026-12-09, updated at the end of the day): where dev stopped

**Built (all committed on dev-repo, none run in a browser; checks are in TO_TEST_IN_BROWSER.md):**
- Slot and card (`state.main.step/done`, `src/data/mainSteps.js`: only `prologue` and `fork1`), push button, flags in `state.main.flags` (list in src/mainQuest.js header): midasDead, shrinesClosed, ordersClosed, towerUpper, towerB2, volcanoSealed, rescuersLocked, zoneHard. Nothing sets them yet: the chain does.
- Fork 1 (Q9): finishing `fork1` sets `state.main.path` from his personality (greedy A, curious B, pious C, placeholder pairing), `pathFromPersona()`. Q4 homes/revive, Q16 rescuer locks and random finds, Q17 `noRescuerAtAll()` (away.js), Q8 `zoneHardness()` (Dueñon x2 fading to level 150, flag zoneHard), Q14 `humanoid` tag and stat `kill.humanoids`, Q7 bot option `story=1`, starting traits (quests.js TRAITS, Nature line on Stats).
- Escort (Q10): quest kind `escort` (quests.js): the stranger who asks walks behind him (render.js drawEscort, code hop, hidden while fight.enemy, Blink and portal go along), done on arrival in the target zone, lost if he falls (not when `target.main`), achievement Safe passage (icon asked of art), stat quest.escort.fled.

**Author's change, 2026-12-09:** Chapter I Path A is no longer "help a caravan cross dangerous territory": it is **helping a lost caravaner reunite with his caravan**, an escort quest (a road stranger walks behind him to where the caravan camps). Recorded in MAIN_QUEST.md (Decisions table, art table) and the author's Main Quest Structure.txt in the review drop. **Fights (author's second edit):** creatures attack the caravaner (more enemies, low difficulty); if he falls, the escorted helps him: a revive by your touch skips the healer's cabin and the console tells it as the escorted's doing. This also answers the failure rule for THIS main escort: a fall is not a loss, it is a rescue by the stranger (code: in the main escort, `onFall` must not fail it; `rescuers.js` needs a rescuer kind `escorted`, `pickRescuer` returns it while the main escort is on; more enemies and low difficulty = a zoneHardness-like multiplier on enemy count, to design). The provisions and directions, the caravan as rescuer and the home stay.

**Done 2026-12-09 (second session):** chain starts at birth; `reunite` step with main escort (quests.js ensureMainEscort/mainEscortDone); fork sets rescuersLocked. **Walled zones done (wallsClosed, derived from the step).** **Rescuer `escorted` done.** **Still open of item 1:** provisions item, Paths B and C.

**Next (in this order):**
1. **Chapter I chain (Path A first; the escort part is built):** start the chain at the prologue; enforce the walled zones (City, Town, Castle, Tower) during Chapter I; set `rescuersLocked`; step "reunite a caravaner": make an escort with `target.main`, the camp as target (a scene or zone: `HOMES.wagon`, la_Pradera2 is the placeholder), the asking stranger a road stranger; on done `unlockRescuer('pagan')`, give provisions, `completeStep('A')`; add the steps to mainSteps.js (`fork1.next` becomes `{A, B, C}`).
2. **Failed main escort:** answered for Path A (a fall = the escorted helps him, see above). Still open for the Protection (Fork 3) escorts: same rule or not.
3. **Q13 story slots:** done for Chapter I (story.js chapterOneText); step keys for other chapters wait for their texts.
4. **Q12 spare:** built 2026-12-09 as the WIZARD's choice (not the god's touch): `spareable` flag, `spareChance()`; the riot link waits for hunters (thinker must fix Decision 15). **Q15 citizen enemy:** built 2026-12-09 (flag `rampage`, family `ciudadano`, placeholder sprite; the artist's 20 citizens replace it; Chapter IV's chain sets the flag).

**Other todos:** `HOME_SCENES` in src/homes.js needs the author's scene picks (wagon first); spare scenes el_Bosque11 and el_Pantano11 (now unlinked dots in Modes > Travel); map marks for found caravan/hut (wired 2026-12-10); Mine wall and surface mouth two-state art; real chain steps per chapter (author texts); thinker to record the healer-cabin rule in MAIN_QUEST.md; achievements still waiting for the author's yes: none besides Safe passage (approved).

## Author's answer, 2026-12-09: who is escorted in Protection
- Any stranger on the road. The main-quest escorts are the same escort quests as the side ones (quests.js kind `escort`, the asking stranger walks behind him). Still open: what a failed main-quest escort does (a main escort has `target.main` and is not lost on a fall yet).

## Notes for the next session (written 2026-12-09, after the third session of the day; the author clears the context when the artist is done)

**Built this session (all committed on dev-repo, none run in a browser, checks in TO_TEST_IN_BROWSER.md):**
- Chain starts at birth (`state.main.step = 'prologue'`); Path A step `reunite` = main escort (quests.js ensureMainEscort / mainEscortDone, target.main, placeholder camp la_Pradera2); finishing Fork 1 sets `rescuersLocked`.
- Chapter I scroll text with place/path/faith slots (story.js chapterOneText; `<echo>` waits for loops).
- Q12: the WIZARD spares (never the god): `spareable` flag in data/enemies.js, `spareChance()` (quests.js), `enemySpared` (combat.js), config.spare, stat combat.spared; nobody is flagged yet; the riot link waits for hunters. MAIN_QUEST.md Decision 15 corrected.
- Q15: citizen enemy: family `ciudadano` (humanoid + citizen, 1 HP), flag `rampage`, config.rampage, combat.js rampageCitizen, stat kill.citizens; placeholder sprite img/enemies/ciudadano/ciudadano1.png (a copy of stranger_lad).
- Chapter I walls: `wallsClosed(zone)` (mainQuest.js), derived from the current step ('Chapter I:' chapter): travelGraph destinations and quests hasStages.
- Rescuer `escorted` (rescuers.js; divine.js escortedHelps): a fall during the main escort = the stranger helps him up, no cabin, no faith cost (share 0), no roseAlone belief penalty (combat.js).

**Waiting on the artist (review drop `wizardidle-review`; the author approves in Art mode):**
- **Citizens: DONE 2026-12-09.** All 30 approved and wired as ciudadano1..30 (max 30). Only the art-notes item is left to cut to the archive (done in the same commit if present).
- **Riot torch B approved** (mob torch, 16x24; `ui/faith/riot/torch_b_unlit.png`, `torch_b_lit.png`, strip `anim_riot_torch_lit.png` 4 frames of 16x24, ~120 ms): file it in `img/ui/faith/` only when the Crown tab and the riot meter are built (Chapter VII); torches are 4 slots for the riot meter. Leave the artist's torch note until then.

**Next (main quest todos, in order):**
1. Provisions item given at the end of the Path A escort (mainEscortDone only prints now); decide what it is (bread? a travel bag artefact via robes.js-like data?) and ask the author with options.
2. Does a fall in a Protection (Fork 3) escort follow the same rule (the escorted helps him)? Ask with options.
3. Chapter IV steps: set flag `rampage` after the Dueñon wake, clear it at V (the chain), blackout, V wake; Chapter I steps for Paths B and C (author texts needed); real steps per chapter in mainSteps.js.
4. Still from the 18 answers: Q3 Volcano flag block set by the chain, Q5 shrines/orders closed by the chain, Q6 Tower floors gate by flag (set by the chain), Q11 item card second line (robe duplicate guard).
5. Other todos: HOME_SCENES picks (done: el_bosque2, el_pantano3, la_pradera4), spare scenes el_Bosque11 and el_Pantano11 (unlinked dots in Modes > Travel), map marks for found caravan/hut (wired 2026-12-10), Mine wall and surface mouth two-state art.

## Chapter I: what is left (updated 2026-12-10)

Chapter I is complete in code (MAIN_QUEST_STATUS.md has the detail). Done since the 2026-12-09 list: Paths B and C real tasks, the hearth buff, HOME_SCENES (author approved), map marks (wired), the scroll opened by Fork 1, the home interiors. Revive looks for the homes are dropped (REVIVE RULE). Left:
1. **The caravan camp as a moving home: BUILT 2026-12-10, not run in a browser.** Author's design, answered 2026-12-10:
   - The escort and the five waves stay at la_Pradera4.
   - Once won, the camp is a TRANSITORY node: one stage per caravan region (la_Pradera90, el_Desierto90, la_Tundra90, las_Dunas90, `transitory: true`, added by a loop in data/zones.js so tools/travel_graph.py never sees them). travelGraph.js adds their nodes at run time, places the active one 9 map px along one of its anchor's roads, and links it to the anchor only; the others are hidden.
   - The camp may sit at any leg of its region. Its picture is a bare filling floor of the region (road or off) with the home wagon `prop_wagon_house` (author, 2026-12-10: the covered wagon, option A, `mainquest/spare/wagon_home_a.png`; option B, the red-roofed house wagon, went to wizardidle-old-ideas). The attack at la_Pradera4 shows two wagons: the burning house wagon `prop_wagon_house_attack` (option B attack) at x 0 and the goods cart `prop_wagon_attack` at x 128, one behind the other like a caravan (HOMES.wagonAttack.also in src/homes.js).
   - The map mark is `home_wagon@camp`.
   - Rest: tired anywhere in the camp's region, he walks into the camp (walkThroughScene), skipping even the Desert tent inn.
   - Moves every `config.home.campDays` (3) days through `campDayPassed()` (src/caravanCamp.js). The day system calls it; nothing does yet, so the camp stays where it was first pitched (author: no stand-in timer).
   - Old saves get their camp pitched beside la_Pradera4 (ensureCamp in mainTick).
2. **Spare scenes** el_Bosque11 and el_Pantano11: LINKED by the author (travel.json: el_Bosque11-el_Bosque3, el_Pantano11-el_Pantano3). They play as plain stages now. Optional idea for later (dev note, not decided): someone living in them (alchemist, hermit...) using their unused interiors el_bosque11_in and el_pantano11_in.
3. **Provisions:** parked by the author until the eating system (dev-notes).
4. **Placeholder numbers** (hearth buff, persona pairing, defence waves, hunt counts, late-find gold): for future playtest sims, not now.
5. **Browser test** of everything (TO_TEST_IN_BROWSER.md).
Not for Chapter I: Chapters II to V gaps are in MAIN_QUEST_STATUS.md.
