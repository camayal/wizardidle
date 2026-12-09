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

## Next session (2026-12-09): where dev stopped

**Built so far (all committed on dev-repo, none run in a browser; checks are in TO_TEST_IN_BROWSER.md):**
- Q1 main quest slot and card (`state.main.step/done`, `src/data/mainSteps.js` placeholder prologue + fork1, card above Errands, push button).
- Q2 `midasDead` flag; Q4 revive home for Path A (caravan) and C (shaman); Q5 flags `shrinesClosed`, `ordersClosed`; Q6 flags `towerUpper`, `towerB2`; Q18 robe second lines.
- Q3 flag `volcanoSealed`; Q16 flag `rescuersLocked`, `unlockRescuer`, `rescuerFind` (placeholders in config.rescuer).
- All flags live in `state.main.flags` (src/mainQuest.js header lists them). Nothing sets them yet: the chain does.

**Questions left, with what each needs:**
- **Q7 DONE 2026-12-09 (bots.js option story=1; needs real steps in mainSteps.js to go further than fork1). Old text:** `src/dev/bots.js` only plays the god; add a bot step per chain step (`completeStep`) so playtests reach later chapters.
- **Q8 DONE 2026-12-09 (zoneHardness() in mainQuest.js, flag zoneHard, hardMult/hardUntil on el_Duenon in zones.js; Castle, Grotto, Heidan still to mark). Old text:** enemies scale with level only; add a per-zone multiplier field (zones.js) that fades as he levels (Dueñon first; Castle, Dueñon, Grotto, Heidan), never a locked entry.
- **Q9 DONE 2026-12-09 (pathFromPersona() in mainQuest.js, step field `fork:'persona'`; pairing greedy A, curious B, pious C is my placeholder). Old text:** `state.quests.persona` (greedy, pious, curious) can pick Fork 1 (A, B, C); needs the pick rule and `setPath`.
- **Q10 escort:** delivery exists (quests.js); a companion walking beside him is new (steer, bubbles). Also IX healer companion.
- **Q12 spare an enemy:** the enemy touch only weakens (`handWeakenEnemy`) or hurts; add a "spared" outcome (hunters, riot meter).
- **Q13 story slots:** story.js is keyed by level; add a `⟨path⟩` slot and step keys; the I texts need replacing by hand.
- **Q14 humanoid tag:** DONE 2026-12-09: `humanoid:true` on ten families in data/enemies.js (orcs, ogres, demons left out: author may add), stat `kill.humanoids` skips Heidan and Dueñon (combat.js).
- **Q15 stranger enemy:** a one-spell enemy for City, Town and Desert; reuse NPC art.
- **Q17 DONE 2026-12-09 (`noRescuerAtAll()` in mainQuest.js, used by away.js; the fight fall already gets up alone). Old text: no true death without a rescuer:** with no rescuer `pickRescuer` returns null and he gets up alone after the dark; check what a dead wizard does and clamp (Path B: healer carries him).

**Other todos:** `HOME_SCENES` in src/homes.js needs the author's scene picks (wagon first); link spare scenes el_pantano11 and el_bosque11 in Modes > Travel; map marks for found caravan/hut; Mine wall and surface mouth two-state art; real chain steps per chapter (author texts); Fork 1 pick, step goals; thinker to record the healer-cabin rule in MAIN_QUEST.md.

## Author's answer, 2026-12-09: who is escorted in Protection
- Any stranger on the road. The main-quest escorts are the same escort quests as the side ones (quests.js kind `escort`, the asking stranger walks behind him). Still open: what a failed main-quest escort does (a main escort has `target.main` and is not lost on a fall yet).
