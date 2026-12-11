// Wizard Idle v2 - what the game keeps in mind while it runs (never saved).
//
// In v1 these were loose global variables shared by the whole game. They're grouped here
// so every module can read and change them. Unlike `state` (src/state.js), none of this
// survives a page reload, exactly as in v1: a fight in progress is simply gone.
// Starting values are set in game.js, in the same order v1 set them.

// The current fight.
export const fight = {
    enemy: undefined,              // enemy family or boss/hydra name, e.g. "el_golem", "doria"
    enemyAndNumber: undefined,     // sprite of a normal enemy, e.g. "el_golem5"
    healedFrom: 0,                 // his HP before the god's last heal touch, until the enemy's next hit (belief)
    godHelped: false,              // the god touched him or the enemy in this fight (belief: close calls)
    handGraze: false,              // an Atheist's invisible hand is armed: the next killing hit leaves 1 HP (src/hand.js)
    enemyName: undefined,          // display name, e.g. "<i>Zubruwi</i> the Maro"
    enemyHP: undefined,
    enemyHPbase: undefined,
    spellEnemy: undefined,         // spell the enemy casts
    bossCombat: undefined,
    hydraCombat: undefined,
    hydra: undefined,              // hydra name in hydra fights, e.g. "mother"
    bossMultiplier: undefined,     // HP multiplier for bosses
    bossGoldMultiplier: undefined,
    polymorphed: undefined,        // enemy turned into a sheep or a chicken
    polymorphedAnimal: undefined,
    pjDead: undefined,             // the wizard has fallen
    autorevive: undefined,         // timer for the wizard's self-revive
    fallBy: "alone",               // who got him up after the last fall: "healer", "rescuer" or "alone"
    storyDream: "",                // the next rest has a story dream: "fall" or "chapter" (docs/plans/SLEEP.md)
    stoneTurns: 0,                 // boss effects (src/bossEffects.js): turns left as stone,
    charmed: false,                //   the lamia's charm (he skips his attack),
    skipAttack: false,             //   the blizzard's lost attack, the quake's missed spell,
    missSpell: false,              //   poison turns left, Midas's heals and the one coming
    poisonTurns: 0,
    midasHeals: 0,
    midasPendingHeal: 0,
};

// The flow of the current session.
export const run = {
    crossFightDone: undefined,     // a fight on a crossing is running: what to do when it is won (travel.js)
    crossFightAbort: undefined,    // and what to do if he falls in it
    leavingFar: null,              // the zone he set out to leave over several scenes, until the last one is behind him (travel.js)
    previousEvent: undefined,      // last event type, for texts like "finds another enemy"
    multipleEventsCounter: undefined,
    timeStart: undefined,          // loop.now() when play time was last counted
    pause: undefined,
    offer: undefined,              // gold asked at a shrine
    feGanada: undefined,           // faith just gained, for the message
    relicPending: null,            // a relic decided but not yet taken: { id, source } (src/relics.js, events.js takeRelic)
    objectToBreak: undefined,      // loot container: pot, chest, barrel...
    objectToStudy: undefined,      // rune or book (or "artefact")
    artefactName: undefined,       // the artefact against Medusa's gaze he just found
    restAtInn: undefined,
    restAtHome: false,         // camping in the land of his home (events.js): a full rest and the hearth buff
    homeInside: false,         // he went into his hut or shelter to rest (events.js): he leaves by its door
    tentDice: false,              // a dice visit to the desert tent: its bone table is on the scene (ui/diceTable.js)
    afterChapterExe: undefined,
    disablePjBtn: undefined,       // divine buttons temporarily blocked
    disableCenterBtn: undefined,
    simulation: false,             // simulation mode (src/dev/sim.js): no sound, no spell animations
    questAttn: null,               // a stranger trying to catch his attention: { hint } (src/quests.js)
    questOffer: null,              // a job waiting for his answer: { q, giver, hint } (src/quests.js)
    portalTrip: null,              // 'up' or 'portal' while a goUp / usePortal event is under way on a portal tower (events.js portalEV, travel.js randomPool)
    questGiver: '',                // the board or post his quest asked the next explore event to read
    questShrine: false,            // the quest's shrine turns up: the next shrine event is entered
    dreamShrine: false,            // he dreamt of a shrine: the next one he finds he enters, whatever his belief (src/winback.js, events.js prayEV)
    signAt: -1e9,                  // play time of the last sign and the last pilgrim (src/winback.js cool-downs)
    pilgrimAt: -1e9,
    signAt: -1e9,
    godDream: '',                // the god's touch on a dream spot: tonight's sleep will be this ('nightmare'), src/dream.js
    studyBook: false,              // a nudge at the shelves: the next study is a book, never a statue
    devTeleport: null,             // dev tools (src/dev/switches.js map click): { stage, go } the jump made as the next event (events.js event())
    nudge: null,                   // a followed nudge of the god waiting for his next decision (src/nudge.js)
    questInn: false,               // the quest's inn turns up: the next inn event goes in
    forceOnce: undefined,          // dev tools: event number for the next event only
    forceEnemy: undefined,         // dev tools: sprite for the next normal enemy, e.g. "animalejo13"
    forceBoss: undefined,          // dev tools: which boss of a zone comes next (combat.js)
    forceEntrance: undefined,      // dev tools: how the next enemy arrives, e.g. "portal" (ui/entrances.js)
};

// Screen layout and what's on screen.
export const ui = {
    facing: 1,                     // 1 as drawn, -1 while the characters are mirrored (a fight in a scene walked right to left)
    objectSize: undefined,         // main square size, depends on the window
    headLevel: undefined,
    squareSide: undefined,
    charWidth: undefined,
    charHeight: undefined,
    jumpSpace: undefined,          // how high characters hop when animated (v1: JUMPSPACE, set once at load)
    em: undefined,                 // base font size in px
    xpPercent: undefined,
    frameCounter: undefined,       // character animation frame
    sceneOnTop: undefined,
    currentBackGround: undefined,
    scrollCurrentContent: undefined, // which scroll is open: "wizard", "journal", "records", "map", "kill", "help", "history"
    pageHtml: "",                  // the Wizard or Journal page on screen, not redrawn while unchanged (ui/scrolls.js)
    chapterShown: null,            // the chapter open on the Chapters page (story.js)
    petrified: false,              // turned to stone by Medusa's gaze (ui/bossAttacks.js)
    wizardOffset: 0,               // how far right of his place the wizard walked (sprite px)
    findSpot: null,                // where a find lies in the scene (sprite px), see events.js
    crisp: true,                   // sprites drawn as sharp pixels (dev bar can switch it off to compare)
    scrollViews: { kill: "bestiary", wizard: "character", journal: "quests", records: "stats", map: "ground", help: "settings" },  // front page of each tabbed scroll (ui/scrolls.js)
    audio: undefined,              // last sound played
    goldIcon: undefined,           // <img> snippets sized to em, used in console messages
    spiritIcon: undefined,
    attackIcon: undefined,
    healIcon: undefined,
    heartIcon: undefined,
};
