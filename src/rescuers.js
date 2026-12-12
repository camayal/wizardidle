// Wizard Idle - who gets him up when the god doesn't (docs/plans/for_implementation_faith.md, section 9, step 7).
// Picked by the zone where he fell: the caravan (Prairie, deserts, dunes, beach) and the shaman (Forest, Swamp, Tundra) once unlocked, the castle's gravedigger always, or a ghost of the cemetery (rare, anywhere, only once an echo exists);
// otherwise he gets up alone. Text only for now (no scenes or art yet). `hp` is the share of his HP he stands up with (getting up alone leaves him as he fell, near 0), `share` scales the faith the self-revive costs
// (1 = today's), `fellow` is what the console says. Numbers: config.rescuer (placeholders).

import { config } from './config.js';
import { state, world } from './state.js';
import { pickRandomItem, YesOrNot } from './utils.js';
import { stats } from './stats.js';
import { zones } from './data/zones.js';
import { destinations } from './travelGraph.js';
import { fx, clearNPC, loadNPC, loadBackground, npcVisit, printIn, showStage, sleepInDark, updateHeading, walkLeftThroughScene, wizardName } from './ui/render.js';
import { pickDream } from './dream.js';
import { flag, mainPath, mainStep } from './mainQuest.js';
import { run, ui } from './runtime.js';
import { hideTableau, showTableau } from './ui/camp.js';
import { markup } from './ui/text.js';
import { spell } from './spells.js';
import { homeKindAt, homeDoorX } from './homes.js';

const print = printIn('fight');

// The art in the game: the pagans' camp (src/ui/camp.js), the shaman and the gravedigger (img/story/rescuer_<kind>.png, 32x32 stills at the enemy's place)
// and the ghost (an animated strip, camp.js).
const RESCUER_ART = new Set(["pagan", "shaman", "digger", "ghost"]);
const STAY_MS = { pagan: 5000, ghost: 4500 };     // how long the rescuer stays once the light is back (the others 3 s)
const CAMP_ZONES = new Set(["la_Pradera", "el_Desierto", "las_Dunas", "el_Bosque", "la_Tundra"]);     // open scenes where the caravan's camp fits (no swamp firepit, castle, caves, mines)

const BY_ZONE = {
    la_Pradera: "pagan", el_Desierto: "pagan", las_Dunas: "pagan", la_playa: "pagan",
    el_Bosque: "shaman", el_Pantano: "shaman", la_Tundra: "shaman",
};      // anywhere else he gets up alone (the gravedigger is the castle's and always comes there, pickRescuer)

const RESCUERS = {
    pagan: { share: 1, hp: 0.7, carry: true, text: "A pagan caravan revives him" },
    shaman: { share: 0.6, hp: 0.5, text: "A shaman revives him with herbs" },
    digger: { share: 1.5, hp: 0.5, text: "A gravedigger raises him with a warning" },
};

// Where the story takes the god's click away, the story itself protects him (the plan, section 9: true death rule). Chapters VI and VII:
// the corrupt staff; X: the Last Escape scroll (heals him fully); XI: the reforged staff. Chapter VIII (149-159) is the story's own death
// scene (not built), so it is left to the usual rescuers. No faith cost: faith is locked there.
function storyRescuer() {
    const lvl = state.player.lvl;
    if (lvl >= 130 && lvl < 149) return { who: "staff", share: 0, hp: 0.5, text: "The corrupt staff drags him up" };
    if (lvl >= 190 && lvl < 200) return { who: "escape", share: 0, hp: 1, text: "The Last Escape heals him" };
    if (lvl >= 200) return { who: "reforged", share: 0, hp: 0.5, text: `${world.staffName || 'Orrovan'} drags him up, burning` };
    return null;
}

// The stranger of Chapter I's main escort (Path A) is with him: if he falls, the escorted is the one who helps him up (author, 2026-12-09).
export const mainEscortOn = () => !!state.quest && state.quest.kind === "escort" && !!state.quest.target.main;
export const CARAVAN_HEALER = { who: "healer", share: 0, hp: 0.7, text: "A healer of the caravan tends him and gets him back on his feet" };
const ESCORTED = { who: "escorted", share: 0, hp: 0.6, text: "The stranger he was escorting kneels beside him and helps him up" };

// { who, share, text } of the rescuer, or null when he gets up alone.
export function pickRescuer() {
    const story = storyRescuer();
    if (story) return story;
    if (mainEscortOn()) return { ...ESCORTED };
    if (state.zone.current == "el_Castillo") return { who: "digger", ...RESCUERS.digger };      // the castle's gravedigger always comes when the player does not (neglected_revival)
    const dead = world.cemetery.filter((w) => w.name);
    const echo = !!world.erasures && world.erasures.length > 0;      // ghosts only walk once the world has been erased at least once
    if (echo && dead.length && YesOrNot(config.rescuer.ghostChance, 0)) {
        const ghost = dead[Math.floor(Math.random() * dead.length)];
        return { who: "ghost", share: 0, hp: 0.25, text: `The ghost of ${ghost.name} floats in and lifts him up` };
    }
    const kind = BY_ZONE[state.zone.current];
    if (kind && rescuerLocked(kind)) return null;      // the story keeps them locked until he helped them or finished their path
    return kind ? { who: kind, ...RESCUERS[kind] } : null;
}

// ---- the caravan and the shaman start locked in the main quest (flag `rescuersLocked`) ----
// Path A done unlocks the caravan, Path C done the shaman (the chain calls `unlockRescuer`); a wizard who did not take that path can still meet
// them by chance, once Fork 1 has a path: the caravan parked in an open scene, the shaman's hut in the Swamp. He helps them with gold and they revive him from then on.
const FIND_ZONES = { pagan: CAMP_ZONES, shaman: new Set(["el_Pantano"]) };
const NAMES = { pagan: "a pagan caravan parked beside the road", shaman: "a shaman's hut half hidden in the reeds" };
export const rescuerLocked = (kind) => flag("rescuersLocked") && (kind == "pagan" || kind == "shaman") && !unlockedRescuers()[kind];
const unlockedRescuers = () => (state.main && (state.main.rescuers = state.main.rescuers || {})) || {};
export function unlockRescuer(kind) {
    if (unlockedRescuers()[kind]) return;
    unlockedRescuers()[kind] = true;
    stats.count(`rescuer.unlocked.${kind}`);
    if (kind == "pagan" && state.main && state.main.home == "wagon") return;      // the caravan is his home: the camp's own mark shows them (src/caravanCamp.js)
    if (!(state.marks || []).some((k) => k.startsWith(`rescuer_${kind}@`))) (state.marks = state.marks || []).push(`rescuer_${kind}@${state.zone.current}${state.zone.stage}`);      // the map remembers where they are (src/mapMarks.js)
}
// Called on each explore event: once Chapter I is over (Fork 1 done and its path finished), a locked rescuer may turn up: the caravan parked by the road or
// the shaman's hut. The gold he gives opens the rescuer. Returns the kind met ("pagan" or "shaman", the scene is shown by events.js meetRescuer) or "".
export function rescuerFind() {
    const step = mainStep();
    if (!flag("rescuersLocked") || !mainPath() || run.towerWalk || (step && /^(Prologue|Chapter I:)/.test(step.chapter))) return "";
    for (const kind of ["pagan", "shaman"]) {
        if (!rescuerLocked(kind) || !FIND_ZONES[kind].has(state.zone.current) || Math.random() >= config.rescuer.pFind) continue;
        const cost = Math.max(config.rescuer.findMin, Math.round(state.player.gold * config.rescuer.findShare));
        stats.count(`rescuer.met.${kind}`);
        if (state.player.gold < cost) { print(`<i>${wizardName()} comes upon ${NAMES[kind]}, but has nothing to give them</i>`); return kind; }
        state.player.gold -= cost;
        stats.add("gold.givenToRescuers", cost);
        updateHeading();
        unlockRescuer(kind);
        print(`<i>${wizardName()} comes upon ${NAMES[kind]} and helps them with ${cost} gold. They will take him in if he falls</i>`);
        return kind;
    }
    return "";
}
// The still that stands at the enemy's place while he meets them (events.js meetRescuer): the caravan's elder, the shaman.
export const FIND_SPRITE = { pagan: "rescuer_pagan_elder", get shaman() { return shamanSprite(); } };
// One shaman per wizard (author, 2026-12-10): the first time the shaman shows, one of the four is picked and kept (state.main.shaman).
const SHAMANS = ["rescuer_shaman", "rescuer_shaman2", "rescuer_shaman3", "rescuer_shaman4"];
export const shamanSprite = () => state.main.shaman || (state.main.shaman = SHAMANS[Math.floor(Math.random() * SHAMANS.length)]);
export const rescuerOpen = (kind) => !rescuerLocked(kind);

// The pagan caravan drops him in another zone (a neighbour of the stage where he fell). Nothing happens if the stage has no way out.
export function carryAway() {
    const to = destinations(state.zone.current + state.zone.stage).filter((d) => CAMP_ZONES.has(d.match(/\D+/).toString()));
    if (!to.length) return;
    const spot = pickRandomItem(to.join(","));
    state.zone.current = spot.match(/\D+/).toString();
    state.zone.stage = Number(spot.match(/\d+/));
    state.zone.stay = 0;
    stats.count("death.carried");
    showStage();
    print(`Carried to the ${zones[state.zone.current].name}.`);
}

// The rescue as a scene (the author, 2026-11-26): no lifting animation. He fades out, the dream of the fall plays, and in the dark
// he is set where the rescuer waits (the caravan's camp in another zone; the others beside him, in place); then the light is back,
// the rescuer stays a moment and leaves. `rise()` (combat.js) stands him up in the dark; `done()` goes on with the next event.
// The console keeps one short sentence: the first line, or the first two when the first stops mid-sentence.
function consoleDream(dream) {
    const [a, b] = dream.lines;
    const line = !/[.!?]$/.test(a) && b ? `${a} ${b}` : a;
    return line.replace(/[,.]$/, '');
}

// The wizard thanks the caravan and leaves them some gold (a share of his purse, config.rescuer.thanksShare).
function thankCaravan() {
    const gold = Math.floor(state.player.gold * config.rescuer.thanksShare);
    if (gold < 1) return print(`${wizardName()} thanks the caravan, but has nothing to give them`);
    state.player.gold -= gold;
    stats.add("gold.givenToCaravan", gold);
    stats.count("revive.caravanThanked");
    updateHeading();
    print(`${wizardName()} thanks the caravan and leaves them ${gold} gold`);
}

// The shaman asks for reagents or gold (author, 2026-12-01). Reagents wait for the professions: for now there are none, so he takes gold,
// a share of the purse (config.rescuer.shamanShare). He has already healed him; a wizard with no gold is healed all the same.
const reagentsOwned = () => 0;       // placeholder: the reagent count of the professions (docs/PROFESSIONS.md) goes here
function payShaman() {
    const gold = Math.floor(state.player.gold * config.rescuer.shamanShare);
    if (reagentsOwned() > 0 || gold < 1) return print(`The shaman asks for reagents or gold, but ${wizardName()} has neither to give, and he is healed all the same`);
    state.player.gold -= gold;
    stats.add("gold.givenToShaman", gold);
    stats.count("revive.shamanPaid");
    updateHeading();
    print(`The shaman asks for reagents or gold: ${wizardName()} pays ${gold} gold`);
}

export function rescueScene(rescuer, rise, done) {
    run.fallBy = "rescuer";
    if (rescuer.who == "shaman" && !run.simulation) {      // the author, 2026-11-27: no dream; he walks in from the right, casts a natural healing, walks out
        const atHut = homeKindAt(ui.currentBackGround) === "hut";      // he fell in front of the hut: the shaman steps out of its door, heals him and goes back in (author, 2026-12-11)
        if (atHut) stats.count("revive.shamanAtHut");
        npcVisit(shamanSprite(), () => { rise(); payShaman(); }, done, atHut ? homeDoorX("hut") : null);
        return;
    }
    const kind = rescuer.who, art = RESCUER_ART.has(kind) && !run.simulation;
    if (kind == "pagan" && art) {        // the author, 2026-12-01: the caravan walks in right to left, the leader reaches him, the scene fades into the camp
        showTableau("paganWalk", () => setTimeout(() => fall(rescuer, rise, done, true), 600));
        return;
    }
    fall(rescuer, rise, done, art);
}

// The fade, the dream and what is there when the light is back.
function fall(rescuer, rise, done, art) {
    const dream = pickDream();                   // the dream of the fall (run.storyDream = "fall"), played now instead of at the next rest
    const kind = rescuer.who;
    sleepInDark(dream, () => {
        const reset = () => { hideTableau(); clearNPC(); loadBackground(ui.currentBackGround, ui.mirrored); };     // the scene is reloaded so its front layer drops the camp
        if (kind == "pagan") {
            thankCaravan();
            if (!art) return done();
            setTimeout(() => walkLeftThroughScene(reset, done), 1800);      // he thanks them, then walks across in front of the camp and out; the next scene walks him in
        } else if (art) setTimeout(() => { reset(); done(); }, STAY_MS[kind] || 3000);       // a real-time beat; the game is thawed here
        else if (!RESCUER_ART.has(kind) && !run.simulation) { spell("spellHeal_8", true); setTimeout(done, 1500); }     // the story's helpers (staff, Last Escape): the regular healing spell, then on
        else done();
    }, () => {
        ui.wizardOffset = 0;                     // he wakes at his usual place
        if (art) showTableau(kind, kind == "ghost" ? () => spell("spellHeal_8", true) : null);      // the ghost floats in from the left, heals on arrival and fades away; before the move, so the new scene's front layer already has the camp
        rise();                                  // standing, healed, and the caravan carries him away
        if (art) loadBackground(ui.currentBackGround, ui.mirrored);
        if (art && (kind == "shaman" || kind == "digger")) loadNPC(kind == "shaman" ? shamanSprite() : `rescuer_${kind}`);       // a still at the enemy's place
    });
    if (dream) print(fx('Dream', `${wizardName()} dreams: ${markup(consoleDream(dream), { name: wizardName() })}`), false, false, 'dreams');
}

// For the dev tests: the rescuer of a kind ("pagan", "shaman", "digger") or the ghost.
const STORY_OF = {
    staff: { who: "staff", share: 0, hp: 0.5, text: "The corrupt staff drags him up" },
    escape: { who: "escape", share: 0, hp: 1, text: "The Last Escape heals him" },
    reforged: { who: "reforged", share: 0, hp: 0.5, text: `${world.staffName || 'Orrovan'} drags him up, burning` },
};
export const rescuerOf = (kind) => kind == "escorted" ? { ...ESCORTED } : kind == "ghost" ? { who: "ghost", share: 0, hp: 0.25, text: "A ghost lifts him up" } : STORY_OF[kind] || { who: kind, ...RESCUERS[kind] };
