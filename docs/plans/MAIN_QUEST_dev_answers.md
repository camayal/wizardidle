# Main quest: dev's answers to the 18 questions (2026-12-09, from the code, nothing built)

1. `state.quest` is one slot (id, kind, target, phase); `cancel` clears it. A chain needs its own slot `state.main` and its own card (not cancellable); side quests and orders stay as they are.
2. Below level 140 Midas "escapes" at the last blow (combat.js `midasEscapes`, stat `kill.midasEscaped`); from MIDAS_FALLS_AT he dies like a boss. No flag set, no scroll opened: a `midasDead` flag is new.
3. Not yet. The graph is data/travel.json links; a flag filter in `travelGraph.moves/destinations` plus one new link entry is small and touches no other route.
4. Yes. cabin.js decides where the cabin stands; reviveEV (events.js) and `pickRescuer` (rescuers.js) take a fixed place with a few lines. `composeHome` (homes.js) already draws the shelter, hut and wagon scenes.
5. Shrines are gated by belief (`isAtheist`), orders by belief level; a story flag check is a one-line add in each. Rescuers are by ZONE today (BY_ZONE), all available from level 1, no locks.
6. TOWER_ROOMS has library, pentagram, torture, crypt, throne room, dungeons, portals (sealed one too). No floor is locked by a flag today; the upper floors need a gate.
7. Not yet. bots.js only plays the god; a chain needs a bot step per quest kind.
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

## Dev todos to retake (2026-12-09)

- **Prop scenes:** `HOME_SCENES` in src/homes.js lists the scenes that may carry each prop (wagon on a meadow looked wrong: scale and perspective). The author picks scenes by eye; look at each with Art mode or `composeHome` before adding it. Wagon first: it needs a scene with room (a camp clearing), not a plain meadow.
- **Spare scenes:** link el_pantano11 and el_bosque11 in Modes > Travel and put something in them.
- **Path setting:** nothing calls `setPath`, `setFlag('shrinesClosed' | 'ordersClosed' | 'towerUpper' | 'towerB2')` yet: the chain (Code need 1) does.
- **Home interiors:** the hut interior shows when a Path C revive rests; the wagon and the shelter have no revive look yet (the shelter is Path B's home).
- **Still open from the 18 answers:** Q1 main slot and card, Q3 Volcano flag block, Q7 bots, Q8 zone difficulty, Q9 path from personality, Q10 escort, Q12 spared enemies, Q13 story slots, Q14 humanoid tag, Q15 stranger enemy, Q16 rescuer locks and finds, Q17 no true death without a rescuer.

## Author's answer, 2026-12-09: the healer's cabin
- The healer's cabin works from the first fall, as today. Path B keeps it (revive in the healer's cabin). Paths A and C replace it with their homes (done in code: `homeSpot()`).
- The rule behind the locked paths: the wizard must not be teleported to a random cabin while he does his quests (cabin.js already keeps it near the path on a quest). Thinker: record it in MAIN_QUEST.md.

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

**Other todos:** `HOME_SCENES` in src/homes.js needs the author's scene picks (wagon first); link spare scenes el_pantano11 and el_bosque11 in Modes > Travel; map marks for found caravan/hut; Mine wall and surface mouth two-state art; real chain steps per chapter (author texts); thinker to record the healer-cabin rule in MAIN_QUEST.md; achievements still waiting for the author's yes: none besides Safe passage (approved).

## Author's answer, 2026-12-09: who is escorted in Protection
- Any stranger on the road. The main-quest escorts are the same escort quests as the side ones (quests.js kind `escort`, the asking stranger walks behind him). Still open: what a failed main-quest escort does (a main escort has `target.main` and is not lost on a fall yet).
