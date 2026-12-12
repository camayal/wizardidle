// Wizard Idle v2 - game balance.
//
// In v1 these numbers were copied into every wizard's save on the first run, so changing
// one meant wiping saves to see the effect. Now they live here: edit a value and every
// wizard plays by the new rules on the next page load.
// Values and comments are the ones from v1's checkDB().

export const config = {
    // "Feel the divine touch": revivals, heals and hits by the god, added up (a first number to tune).
    touchedAchievement: 100,
    // Belief (docs/plans/FAITH.md 3.1, the author's starting values, to playtest): its own meter,
    // moved by moments; the level lines, the margin on the way up, and what each level changes.
    belief: {
        start: 20, min: -100, max: 100,
        devout: 60, doubter: 0, atheist: -60,  // lines: Devout from +60, Believer from 0, Atheist below -60
        margin: 10,
        lowHpLine: 0.2,                        // a heal below this share of his HP is a "very low HP" heal
        weights: {
            savedFromKillingBlow: 8,           // a heal touch that keeps him alive through the enemy's next hit
            lowHpHeal: 5,
            prayerAnswered: 10,                // the god heals him inside the prayer window (src/prayers.js)
            silence: -0.6,                     // one tick of the god's silence, no floor: a silent god's wizard falls into Atheist about level 30-60 (PLACEHOLDER, docs/playtests/2026-12-03-belief-setup)
            expectedMissed: -4,                // extra, when the ignored prayer came after he had learnt to count on the god
            prayerIgnored: -8,                 // the window closes with no answer (he also gains Hardened Heart)
            finalBlow: 5,                      // the god's touch kills the enemy
            critic: 3,                         // the god's touch lands a critic (the divine powers)
            superCritic: 6,
            touch: 0.5,                        // a normal heal or hit touch
            bossHit: 1.5,                      // a direct hit on a boss (extra to the touch itself; a first number to tune)
            revive: 2,
            reviveAtheist: 4,                  // the free revive of an Atheist counts double (winning him back, faith plan section 5)
            prayer: 1,                         // entering a shrine
            skippedShrine: -1,
            passedShrine: 0.5,                 // a Doubter or Atheist walks past a shrine (the way back, 2026-11-13)
            closeCall: 1,                      // he wins a fight below 10% HP with no help from the god
            roseAlone: -10,                    // he got up without the god, as a Believer or Devout
            roseAloneDoubting: -1,             //   ... as a Doubter or Atheist
            dreamDevout: 1,                    // a belief dream (docs/plans/SLEEP.md), by his level when he dreams it
            dreamBeliever: 1,
            dreamDoubter: 2,
            dreamAtheist: 3,                   //   (none while belief is lost)
            nightmare: -1,                     // a nightmare, only while Believer or Devout, never below nightmareFloor
            sign: 2,                           // a sign in the sky that gets through (src/winback.js), only for Atheist and Doubter
            blessing: 3,                       // several lucky moments: he feels watched over (hidden blessings)
            pilgrim: 1,                        // a believer talks to an Atheist in a town
            pilgrimDoubter: 2,                 //   ... and to a Doubter
            heldMissed: -25,                   // fix A, a hard fight ends with no touch while Devout (PLACEHOLDER, the strong values of the belief sims)
            heldLate: -12,                     // fix A, the first touch of a hard fight came late while Devout (PLACEHOLDER)
            prideCloseCall: -5,                // fix B, a close call won alone, in place of closeCall (PLACEHOLDER)
            prideBoss: -10,                    // fix B, a boss killed with no touch (PLACEHOLDER)
        },
        // The four belief fixes to simulate (docs/plans/for_implementation_faith.md, Decisions 2026-12-03; src/fixes.js).
        // Decided 2026-12-03: A, B (no floor) and C are on, D is off. All the numbers under them are PLACEHOLDERS until the author plays.
        fixHeld: 1,                            // A "held Devout": at Devout he expects help in a hard fight; none, or late, costs belief
        fixPride: 1,                           // B "pride": a close call won alone and a boss killed with no touch lower belief
        fixUnseen: 1,                          // C "unseen hand": the invisible hand and its luck give no belief (no blessings, no close-call credit)
        fixSaturation: 0,                      // D "saturation": plain touches stop raising belief when they come one after another
        heldHpLine: 0.3,                       // A: a fight is hard if he goes below this share of his HP (a boss fight always is)
        heldLateMs: 6000,                      // A: a first touch later than this after he went low is late (play time)
        prideFloor: -100,                      // B: pride never takes belief below this: -100 = no floor (a silent god's wizard falls into Atheist)
        saturationStep: 0.05,                  // D: each plain touch in a row counts this much less, down to nothing
        saturationRestMs: 300000,              // D: this long without a plain touch and the wonder is back (play time)

        fixAct: 1,                             // E "only the god's act": an Atheist moves on passing a shrine or a calling dream only if the god acted lately (a sign, the dream touch, a pilgrim; src/winback.js winbackAct)
        actWindowMs: 300000,                   // E: "lately" = this long after the god's act (play time; PLACEHOLDER)
        actGated: 'passedShrine,dreamAtheist', // E: the moments an Atheist only feels after an act
        nightmareFloor: 0,                     // a nightmare never takes belief below this (the Believer line)
        closeCallLine: 0.1,
        superCriticChance: 0.1,                // 1 in 10 of the god's critics (the author)
        superCriticMultiplier: 16,             // against x8 for a critic
        devoutTouchCost: 1.5, doubterTouchCost: 1,   // a Devout wizard pays more per heal and hit: the price of being highly involved (tools/faith_balance.py, docs/playtests/2026-12-03-faith-devout-cost)
        doubterHealFactor: 0.6,                // a Doubter's heal restores this share (the god's help works worse on a doubter)
        toleranceKinds: 'touch,lowHpHeal,critic,superCritic,savedFromKillingBlow,bossHit,finalBlow',   // the same miracle again and again counts less
        toleranceStep: 0.15, toleranceFloor: 0.3,
        selfXp: 0.3, selfCrit: 0.1,            // self-reliance: at the lowest belief he earns this much more XP and crit chance on his own (placeholders)
        healCostFactor: 1.5,                   // a healing touch costs this share of the faith an attack of the same size would (a first number to tune)
        devoutShrine: 0.15, doubterShrine: -0.15,
    },
    // Relics (src/relics.js): placeholders, tune with the playtests.
    relics: {
        steps: 5,                  // a relic raises its stat by this many steps (a statue visit is 2)
        questChance: 0.25,         // chance a finished quest gives one he does not have yet
        chestChance: 0.003,        // chance a chest holds one (very, very rare)
        bossChance: 0.08,          // chance a boss kill drops one (rare)
    },
    // The gravedigger's taint (src/taint.js): placeholders.
    taint: {
        ms: 900000,                // how long it lasts if nothing clears it sooner (play time)
        healFactor: 0.5,           // the god's heals on him work this share
        corruptChance: 0.3,        // chance an enemy is a corrupted one of the zone's families
    },
    // The invisible hand (an Atheist's touches, src/hand.js): placeholders, tune with the playtests.
    // The gruaimin pack (src/gruaimin.js, Chapter I Path B; author 2026-12-11): placeholders.
    gruaimin: {
        pack: 12,                  // how many there are: the first one he sees bites 12 times
        damage: 0.2,               // each bite is this share of a normal hit (author: 0.2 -> 0.15 on 2026-12-12, too dangerous; back to 0.2 the same day, 0.15 too easy)
        pRoam: 0.04,               // after Chapter I, Path B: chance a Forest fight is one of the scattered ones (PLACEHOLDER)
        pPet: 0.05,                // with one left: chance per Forest walk that it comes to him (PLACEHOLDER)
    },
    // The secret library boss (author, 2026-12-11): the Cigotuvis monster may stand in for a fight in a library scene (combat.js libraryBoss).
    libraryBoss: {
        p: 0.05,                   // PLACEHOLDER: chance per fight in a library scene
        scenes: ['la_Torre18', 'la_Torre14'],      // the Tower library (floor 5) and the scriptorium (floor 3); later libraries (City, sunken library) join here
    },
    rescuer: {
        ghostChance: 0.05,         // a fallen wizard's ghost lifts him up, if the cemetery has any
        shamanShare: 0.03,         // the shaman asks reagents or gold (reagents wait for the professions): this share of his gold (placeholder)
        thanksShare: 0.05,         // the wizard leaves the pagan caravan this share of his gold when it has saved him (placeholder, at least 1 when he has any)
        pFind: 0.03,               // per explore event, with the rescuers locked (main quest): he meets the caravan or the shaman's hut (placeholder, playtest)
        findShare: 0.1, findMin: 20,    // what helping them costs: this share of his gold, at least findMin (placeholders)
        quickMs: 4000,             // PLACEHOLDER: while the caravan's (A: reunite, defend) or the shaman's gathering (C: materials) Chapter I steps are on, he gets up after this long instead of selfrevivetime (mainQuest.js quickRevive)
        homeShare: 0.5,            // PLACEHOLDER: in the zone of his home, when it is the caravan's camp or the shaman's hut, his wait is this share (mainQuest.js homeRevive; author 2026-12-11)
        atheistMs: 60000,          // an Atheist is rescued sooner (the others wait selfrevivetime, 2 minutes)
    },
    milestone: {
        prayerFe: 1,               // his own prayer gives this many prayers' worth of faith (calculateFe)
        prayerChance: { devout: 1, believer: 0.75, doubter: 0.4, atheist: 0 },      // per rest and level up
        boss: 3, chapter: 5, zone: 2, closeCall: 1,                                 // milestone faith, in prayers' worth
        silenceMs: 600000,         // the god silent this long: belief drifts down by 1 per tick (a tick a minute while it lasts)
        silenceFloor: -100,        // ... no floor now: a silent god's wizard keeps falling into Atheist (decided 2026-12-03; 20, his start, was the old floor)
        awayFloor: 20,             // the drift while the game was closed keeps the old floor: one long absence must not make an Atheist
        driftPerWorldHour: 6,      // the same drift while the game is closed
        driftOnShrineSkipShare: 0.5,   // softer drains: skipping a shrine or getting up alone costs this share (nothing for a Doubter or Atheist)
    },
    prayer: {
        hpLine: 0.2,               // a boss fight below this share of his HP: he prays
        expectAfter: 3,            // god's touches since the last ignored prayer that count as help he expects
        windowMs: 8000,            // how long the god has to answer
        hardenedCap: 10,           // ignored prayers that count towards Hardened Heart
        hardenedCrit: 0.01,        // crit chance per ignored prayer
        hardenedXp: 0.02,          // XP bonus per ignored prayer
    },
    face: {
        minActs: 5,                // heals + hits needed before the god has a face (else Distant)
        sanctuaryHits: [1, 2, 3],  // hits a Sanctuary takes: Doubter, Believer, Devout
        sanctuaryPerFight: [1, 2, 3],   // Sanctuaries per fight, same order
        luckChance: { devout: 1, believer: 0.75, doubter: 0.5, atheist: 0 },   // Last luck: chance a killing hit leaves 1 HP (once per fight), by belief level
        strikeFinishShare: 0.3,    // Wrath strike: below this share of its life an enemy dies outright (a boss loses this share of its max life)
        smiteBonus: 1.5,           // a Smite hits this much harder than a plain touch
    },
    home: { buffMin: 20, xp: 0.15, dmg: 0.15, campDays: 3 },      // the hearth buff after a night at his home (src/mainQuest.js): real minutes, share more XP, share harder blows (placeholders until playtests); campDays: the caravan's camp moves every this many days (author, 2026-12-10; src/caravanCamp.js campDayPassed, called by the day system to come)
    reopen: { events: 2 },      // Chapter I's quiet tail: after the last step of any path (his home) this many master tick events pass, then the uproar over his exile dies down: the walls and the shrines reopen (mainQuest.js mainEvent; placeholder)
    forgottenShrine: { minShrines: 2, chance: 0.2, step: 0.2, revisit: 0.4, faithMult: 3 },      // Chapter II: after minShrines normal shrines met (entered or passed) each new one may be his forgotten shrine instead, at chance, plus step per shrine past the minimum, up to 100% (mainQuest.js forgottenRoll); after Chapter II a shrine he enters in its zone is his own at revisit, its prayer worth faithMult normal ones (events.js ownShrineEV; placeholders)
    prologue: { zones: 3, falls: 5, rares: 2 },      // the Prologue ends by itself once he has set foot in this many zones, fallen this many times and beaten this many rares or bosses (10 points in all, shown as a %; days will join when the day cycles exist; placeholders)
    tracks: { p: 0.5 },      // Chapter I, Path B (step `bag`): in a zone with animals, each normal fight has this chance to be one he has tracked down (src/combat.js trackedAnimal; author, 2026-12-12: the hunt took too long; placeholder)
    shamanLetter: { after: 12, p: 0.25, pLast: 0.3 },      // pLast: once only the Divine polypoid's heart is missing (step `materials`), each event in the Swamp has this chance to be a fight with it (quests.js eventPick; placeholder)
        // Chapter I, Path C (author, 2026-12-10): after this many scenes on the step `hut` without finding it, each scene change has this chance to bring a letter for the shaman that walks him there (src/quests.js mainLetterTick; placeholders)
    rampage: { count: 20, pCitizen: 0.5, zones: ['la_Ciudad', 'el_Poblado', 'el_Desierto'] },      // while the story flag `rampage` is on, this share of the fights in these zones is a citizen (placeholder)
    spare: { base: 0.2, persona: 0.2, trait: 0.1 },      // the wizard spares a `spareable` enemy (hunters, strangers) at the last blow: chance = base, + persona (pious) or - (greedy), +/- trait (src/quests.js spareChance); placeholders
    hand: {
        costFe: 2,                 // each touch costs this many prayers' worth of faith (calculateFe)
        weakenShare: 0.2,          // the enemy loses this share of its life
        herbShare: 0.3,            // a herb heals this share of his HP (50% to 150% of it)
        blessingEvery: 5,          // every this many lucky moments (hand, signs) he feels someone watches over him (belief.weights.blessing)
    },

    // Winning back a Doubter or an Atheist (docs/plans/for_implementation_faith.md section 5, src/winback.js): placeholders.
    winback: {
        signCooldownMs: 60000,     // play time between two signs
        signChance: 0.1,           // chance a sign in the sky gets through, plus signChanceStep for each sign sent, up to signChanceMax
        signChanceStep: 0.05,
        signChanceMax: 0.5,
        pilgrimCooldownMs: 120000, // play time between two pilgrims
    },

    // Faith, the god's currency (docs/plans/for_implementation_faith.md): placeholders, tune with the playtests.
    faith: {
        refHp: 13,                 // the HP at which feExp and capExp change nothing (the playtests: level 1 is about this)
        feExp: 1,                  // how a prayer's faith grows with his HP: 1 = in step with it (inflation), 0 = never grows (tools/faith_balance.py)
        capExp: 1,                 // the same for the faith maximum
        maxPerHp: 10,              // the most faith he can hold = hpBase x this (was 100; tools/faith_balance.py, docs/playtests/2026-12-03-faith-*)
        maxMin: 200,               // ... but never less than this
        reviveFe: 3,               // faith the god gets back from a revive, in prayers' worth (calculateFe); double for an Atheist (placeholder)
        rareFe: 0.5, bossFe: 1.5,   // faith for beating a rare or a boss, a follower of another god, in prayers' worth (calculateFe) (placeholders, to playtest)
        nudgeCostFe: 2,            // a nudge (touching a spot of the scene) costs this many prayers' worth of faith (calculateFe)
        nudgeFollow: { devout: 0.95, believer: 0.8, doubter: 0.5, atheist: 0.1 },      // how often he follows a nudge
        nudgeLife: 3,              // events a followed nudge waits for his next decision
        nudgeStudyBoost: 0.3,      // a nudge at a rune, statue or book adds this to the chance the study works (placeholder, never a sure thing)
        nudgeTravelLife: 10,       // ... a nudge to walk somewhere keeps steering him this many events (it ends on arrival)
    },
    // Time away (docs/plans/AWAY.md, first estimates, to playtest): away time / worldDivisor = world time.
    away: {
        worldDivisor: 108,         // 1 month away is about 6.7 world hours
        minSeconds: 300,           // shorter than this changes nothing (a reload, a quick look elsewhere)
        capDays: 90,               // elapsed time is capped (a clock set forward cannot farm): 20 world hours
        faithLossPerHour: 0.0157,  // share of his faith lost per world hour (compounds, never below 0): about 10% after a month away (6.7 world hours)
        goldLossPerHour: 0.005,    // gold only falls, by a random share up to this per world hour (up to about 3% in a month)
        levelsPerHour: 0.3,        // expected levels per world hour (his normal pace is 3 to 6)
        maxLevels: 3,              // most levels one absence can give, and never up to the next chapter level
        softDeadHours: 6.6,        // from here (a little under 1 month) he has fallen; the god can revive him
        deadRampHours: 13.3,       // about 2 months: permadeath chance is deadRampChance here
        deadRampChance: 0.7,
        deadCertainHours: 20,      // the cap: permadeath is certain
        protectedLevels: [[130, 139], [149, 159], [190, 200]],  // chapters VI, VIII, X and XI: the story takes the god's click away, so no soft dead and no permadeath there (STORY.md, true death rule)
    },
    // Travel graph (docs/TRAVEL.md): the cost of walking, in map pixels. tools/travel_graph.py reads
    // the terrain numbers, the game reads the limits. First guesses, tuned with the overlay.
    travel: {
        landCost: 1,               // one pixel of land
        roadCost: 1,               // one pixel of road (the sand of the beaches is not a road: no discount yet)
        riverCost: 60,             // a flat price per river crossing (none on a bridge)
        seaCost: 50,               // one pixel of sea or lake
        entranceCost: 15,          // a cave or mine mouth, between the ground and the underground
        stairsCost: 30,            // the sacred stairs up to Heidan
        accessibleCost: 5,         // a link set Accessible by hand in the dev tools: this cost
        difficultFactor: 3,        // a link set Difficult: its cost times this, at least difficultMin
        difficultMin: 100,
        difficultLimit: 150,       // a direct link dearer than this (a river crossing and more) is shown red in the dev tools
        sceneLength: 14,           // filling scenes: map pixels of straight distance per scene (the real length of the link, not its cost): Prairie4 to Prairie13 (20) = 1, Prairie4 to the pier (68, the longest) = 5
        fillingCost: 5,            // the route finder counts every filling scene of a leg as a fake node of this cost (like an accessible link), so legs with many scenes cost more
        fillingMax: 5,             // filling scenes: the most one leg gets
        searchDistance: 60,        // two spots this close (map pixels) get a direct edge
        destinationLimit: 45,      // a place this cheap away is a destination (the adapter)
        moveLimit: 45,             // a stage of the same zone this cheap away is a move
        manualLinksOnly: 1,        // 1: tools/travel_graph.py makes no links, every link is set by hand in the dev tools; 0: it computes them from the map
    },
    // Quests (docs/plans/QUESTS.md). Every number here is a PLACEHOLDER for the playtests (the plan gives none).
    secretRoutes: {
        pChest: 0.01,              // placeholder (not playtested): chance an opened chest holds the word of a secret route (src/secretRoutes.js)
    },
    quests: {
        queueMax: 7,               // quests waiting behind the current one (8 in all; was 3, 4 in all); a full queue turns new offers down
        pWish: 0.06,               // chance per event, with no quest, that he sets one himself (from his needs)
        findBase: 0.08,            // searching the target zone: chance per event that the target turns up...
        findStep: 0.03,            // ...plus this for every event already spent searching...
        findMax: 0.6,              // ...up to this
        searchPatience: 40,        // events of searching after which the quest moves down the queue (when another waits)
        maxDemotions: 3,           // the quest is dropped the 3rd time its search runs out (or at once when it is the only one); never a secret
        cleanseOrderKills: [3, 5], // placeholder: "Cleanse a cursed place" asks for this many corrupted creatures (min, max)
        huntOrderKills: [3, 5],    // placeholder: "Hunt in my name" (the god's order) asks for this many creatures (min, max)
        pWantedBoost: 1,           // placeholder: the forced fight when the wanted target "turns up" (1 = always that enemy)
        huntGoldMult: 3,           // a hunt (wanted creature, boss, the god's hunt order) also pays gold = hpBase * rGold * this (placeholder, half a parcel); a boss hunt x bossMult
        goldMult: 6,               // reward: gold = hpBase * rGold * this
        faithMult: 4,              // reward: faith = calculateFe() * this
        bossMult: 2.5,             // a boss hunt pays this many times the gold, faith and XP of a rare hunt (placeholder)
        subjectCooldown: 4,        // placeholder (not playtested): the last this many quest subjects (kind and target) are not offered again
        logMax: 20,                // finished quests kept in the log
        xpMult: 12,                // reward: XP = xpPerEnemy * this
        pilgrimageShrines: 3,      // zones to pray in
        traitWeight: 0.5,          // a starting trait's pull next to a personality's 1 (quests.js TRAITS)
        personality: 1.5,          // how much a personality (greedy, pious, curious) tilts the wish scores
        needNoise: 0.25,           // randomness added to each wish score, so he is not predictable
        acceptLine: 0.5,           // an offer he judges alone (no suggestion): taken when its score reaches this
        obey: { devout: 0.95, believer: 0.8, doubter: 0.4, atheist: 0.1 },   // chance he does what the god suggests or orders, by belief
        pInnOffer: 0.3,            // chance the host of an inn he enters has a job
        pBoard: 0.08,              // chance an explore event in the City reads the board
        pChestSecret: 0.03,        // placeholder (not playtested): chance an opened chest also holds a secret, a rune trail
        pPortalWhisper: 0.05,     // placeholder (not playtested): chance per event that, with the Tower open, the god whispers of a sleeping tower portal
        pRune: 0.01,              // chance a rune he finds starts a secret quest (the rune's trail to another zone)
        pDeliverStranger: 0.5,      // a delivery goes to a stranger waiting on the road instead of an inn host (placeholder)
        pHuman: 0.03,              // chance an explore event in a safe area meets a stranger with a job (was 0.004, very rare; raised 2026-11-25: strangers are the main way to get quests)
        pStudyQuest: 0.08,         // chance a successful study of a book or a statue also holds a job (placeholder, not playtested)
        fadeFrom: 100,             // small jobs (deliveries) are offered less from this level and not at all from fadeTo (placeholders; the notes say the last levels)
        fadeTo: 140,
        pPost: 0.06,               // chance an explore event in a region with a post reads it
        pTravelExplore: 0.75,      // on the way to a quest's target, chance each event is just exploring (walking on) instead of a random event
        pEscortFind: 0.1,          // on an escort's road, when he does not just walk on: chance the event is a find (book, rune, statue; very rare, about 1 in 40 events) instead of a fight (placeholder)
        turnUpCooldown: 8,         // events after the target turned up (a wanted enemy, a boss) before it can turn up again
        offerKinds: {              // how likely each kind is when a giver offers a job (weights, placeholders for the playtests)
            inn:   { rare: 3, boss: 1, delivery: 4, escort: 1, explore: 2, study: 1 },
            oldman: { artefact: 8, rare: 1, boss: 1, delivery: 2, explore: 1, study: 1 },     // the Dunes inn's old man; artefact only counts while an artefact job exists
            board: { rare: 4, boss: 2, delivery: 2, escort: 1, explore: 2, study: 1, shrine: 1 },
            human: { rare: 2, boss: 1, delivery: 3, escort: 3, explore: 3, study: 2, shrine: 1 },
            post:  { rare: 3, boss: 1 },       // hunts only
            book:  { explore: 3, rare: 2, boss: 1, shrine: 1 },     // a margin note in a studied book
            statue: { shrine: 3, pilgrimage: 1, explore: 2, boss: 1 },     // a line carved on a studied statue
        },
        stepTime: 2800,            // ms between the beats of a quest scene (meeting, guild): slower than the usual 1500 so the lines can be read
        studyBoost: 2,             // a study quest: the find gives its skill this many extra times
        pKnownPlace: 0.15,         // an explore offer names a place he already knows (he says so and goes on)
        pWantedRare: 0.7,          // a hunt he sets himself (a wish): chance it is a rare enemy rather than a boss
        pStop: { devout: 0.95, believer: 0.8, doubter: 0.55, atheist: 0.3 },   // a stranger calls: chance he stops to help instead of walking on, by belief
        stopCurious: 0.15,         // ...plus this for a curious nature
        orderWait: 15,             // events before the god can give another order from the Faith scroll
    },
    // Fixed rules of the world.
    // The old reader's cabin in the Forest (src/tarot.js, docs/plans/TAROT.md). Every number is a placeholder: no playtest yet.
    tarot: {
        scene: 'el_Bosque10',      // the Forest scene where her door stands: her clearing, reached from el_Bosque1
        pFind: 0.012,              // chance per Forest explore event that the path to her cabin turns up (until found)
        pKnock: 0.5,              // once found: chance per explore event in her scene that he knocks, when the cooldown has passed
        cooldownLevels: 4,         // levels he must gain between two readings (her chimney smoke is off meanwhile)
        feeShare: 0.04,            // the fee is this share of his gold...
        feeMin: 10,                // ...but never less than this (he cannot knock without it)
        noLevels: [[128, 160], [188, 200]],    // no find and no knock while a story event pulls him (VI to the lynching's aftermath, then X and XI); wider than the pulls themselves, to narrow later
    },
    balance: {
        dunesInn: 1,              // 1 = the underground inn of las_Dunas2 exists (turn on once its art is in img/places/las_dunas/las_dunas_taberna.png)
        rXP: 1.1,                  // XP curve exponent
        factorHP: 8,               // XP/HP scale factor
        rHP: 1.6483,               // HP per XP of the next level
        rEnemyXP: 16,              // enemies needed per level (roughly)
        rGold: 0.15,               // gold per HP
        enemyGoldMult: 1.5,         // gold of an ordinary kill = hpBase x rGold x this (tools/gold_balance.py; rGold itself also feeds faith and quests)
        bossGold: 30,              // a zone boss's hoard = a kill's gold x this
        hydraGold: 15,             // a hydra's, the same
        lootMax: 3,                // a container holds 1 to this many times the last kill's gold
        chestMult: 4,              // ... a chest times this more (barrel, box, pot and bag are x1)
        innMin: 2, innMax: 3,      // a bed costs this many times the last kill's gold (a random amount between the two)
        sacredDamageMultiplier: 1,
        pGoUp: 0.12,               // at a portal tower's base: chance an event is 'go up' (walk up the tower, look, come back); the first visit to each tower is always one (author, 2026-12-09)
        pFightInCrossing: 0.1,     // chance a walk across a border or connector (zone change) stops for a fight (0 = never)
        pGetBoss: 0.015,           // chance a fight is against the zone boss
        pGetGuardian: 0.1,         // megabosses
        pGetStatue: 0.08,
        dreamChance: 0.05,         // a rest has a random dream or nightmare (docs/plans/SLEEP.md); was 0.15, too frequent
        dreamBelieverNightmare: 0.25,  // share of dream nights that are nightmares for a Believer or Devout
        dreamDoubterNightmare: 0.75,   //   ... for a Doubter or Atheist
        echoDreamChance: 0.25,         // after an erasure, share of random dreams taken from the echo pool
        pGetHydra: 0.1,            // only once the hydra mystery is solved
        pDados: 0.1,               // was 0.2: too easy to get stuck in the dice game
        allowChangeZone: 1,        // 1 = use pChangeZone as is, 0 = never change zone
        zoneStayFree: 12,          // events in one zone before he grows restless (the author: he stayed too long)
        zoneStayPush: 0.05,        //   then each event adds this to the change-zone chance
        zoneStayMax: 40,           //   and after this many the next event takes him to another zone
        blinkLevel: 1,             // placeholder, level from which the wizard Blinks past a walk_obstacle (the author's notes say about 100; 1 so it can be seen while testing)
        pPier: 0.08,              // placeholder, chance an exploring wizard near the pier walks out on it (not playtested)
        diceForce: '',             // dev tests only: '654', 'sevens' or 'box' makes every visit play that game
        sevensRig: '',             // dev tests only: 'allFirst' (three sevens on his first roll), 'mythical' (3-3-3-4-4-4) or 'tie' (nobody ever finds a seven)
        diceFavourite: 2,          // a dice house's favourite game weighs this many times the others when a visit picks its game (placeholder, docs/plans/GAMES.md)
        sevensBonus: 0.5,          // Sevens: three sevens on the first roll pays this share of the bet on top of the pot (placeholder, waits for the sim)
        boxBonus: 0.5,             // Shut the box: shutting every tile pays this share of the bet on top of the pot (placeholder, waits for the sim)
        pDadosAgain: 0.35,         // after a dice game, chance he stays for another round (gold left)
        // boss effects (docs/plans/SCENE_SPELLS.md; starting values, to playtest)
        petrifyChance: 0.25,       // Medusa's gaze turns him to stone
        petrifyTurns: 2,
        artefactChance: 0.05,      // a find is the artefact against her gaze (after his first stone)
        pFragment: 0.05,           // placeholder, chance a fight in a fragment's region (after Etymos broke) is one of its fragments (not playtested)
        pSpectrum: 0.04,           // placeholder, chance a Tundra fight is a secret spectrum (not playtested)
        prismSpectrumBoost: 3,     //   times this with the prism in his pack
        prismChance: 0.05,         // placeholder, chance a find is the prism once the spectra quest is given
        midasHeal: 0.15,           // of Midas's max HP, per golden-rays heal
        midasHealsPerFight: 2,
        charmChance: 0.5,          // the lamia's serpent gaze: he skips his next attack (placeholder, like the blizzard)
        blizzardChance: 0.5,       // he skips his next attack
        earthquakeChance: 0.5,     // his next spell misses
        poisonTurns: 2,
        poisonDamage: 0.04,        // of his max HP, per turn
    },

    // Starting value of each trainable skill. Statues, runes and books raise them per
    // wizard; the save only stores what this wizard has gained (state.statBonus).
    baseStats: {
        pAttack: 0.6,              // attack chance
        fAttack: 1,                // mastery in magic arts
        pPolymorph: 0.025,         // polymorphism mastery
        fCritic: 2,                // critical multiplier
        pCritic: 0.2,              // critic chance
        pHeal: 0.17,               // heal chance (was 0.2)
        fHeal: 0.1,                // restoration knowledge
        pStudy: 0.1,               // intellect (was 0.25, lowered because studying triples)
        pBotin: 0.2,               // avarice (loot)
        pChangeZone: 0.35,         // exploration faculties
        pFindCapel: 0.35,          // devotion (shrines)
        pFindMaterials: 0.2,       // scavenger skills
        pOfrenda: 0.25,            // devotion for the tithe
        fOfrenda: 0.5678,          // generosity (was 1.3748)
    },
};

// Timing and limits (v1: loose globals at the top of main.js).
export const MAXSTAGES = 5;
export const MAXLINESINCONSOLE = 50;
export const RAREMULTIPLIER = 2;
export const masterTime = 1500;
export const selfrevivetime = 120000;

// Dev tools (src/dev/): the test bar at the bottom of the screen. On while developing;
// the deploy rewrites this line to false, so the live site never loads them.
export const DEV = true;
