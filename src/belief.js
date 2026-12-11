// Wizard Idle v2 - belief: how much the wizard believes in his god (docs/plans/FAITH.md 3.1, decided
// by the author on 2026-11-13). Faith stays the currency the god spends; belief is its own
// meter, -100 to +100, moved by moments (a heal that saves him, the god's final blow...), never
// by spending, and it doesn't drift on its own. The four levels read from it. The numbers are
// starting values in config.belief, to tune with playtests.

import { config } from './config.js';
import { state } from './state.js';
import { flag } from './mainQuest.js';
import { playTime, stats } from './stats.js';
import { printIn, wizardName } from './ui/render.js';
const print = printIn('divine');      // the console category (Settings: Text in the console)
import { logro } from './achievements.js';

const LEVELS = ["atheist", "doubter", "believer", "devout"];
const ANNOUNCE = {
    devout: "is filled with devotion for you",
    believer: "believes in you again",
    doubter: "starts to doubt you",
    atheist: "no longer believes in anything",
};
const b = () => config.belief;

// The level for a value, with no margin: the lines are at atheist, doubter (0) and devout.
function rawLevel(value) {
    if (value >= b().devout) return "devout";
    if (value >= b().doubter) return "believer";
    if (value >= b().atheist) return "doubter";
    return "atheist";
}

// The line he must reach to climb into a level (the margin applies on the way up only, so he
// doesn't flicker at a line: back from Atheist only at -50).
function lineFor(level) {
    return { doubter: b().atheist, believer: b().doubter, devout: b().devout }[level];
}

export function beliefLevel() {
    return state.player.beliefLevel || "believer";
}

// A moment moves belief (kind is the config weight's name; stats count each kind). Nothing moves
// once the story has locked it ("lost").
// `floor` (optional) stops a negative moment from taking belief below that value (nightmares).
let lastKind = "", repeats = 0;       // miracle tolerance (not saved)
const SATURATING = ["touch", "critic", "superCritic", "bossHit", "finalBlow"];      // fix D: what plain help is made of; the big moments (saved, answered prayer, low-HP heal) keep their weight
let plainRun = 0, lastPlainAt = -1e12;
// The god's act (a sign in the sky, the touch on the sleeping bag, a pilgrim; src/winback.js): for a while an Atheist feels the shrines he
// passes and the dreams that call him. Without it they move nothing (decided 2026-12-03: only the god's choices win him back).
let actAt = -1e12;
export function winbackAct() { actAt = playTime(); stats.count("winback.acts"); }
export function godActedLately() { return playTime() - actAt <= b().actWindowMs; }

export function beliefMoment(kind, floor) {
    if (state.player.beliefLost) return;
    const weight = b().weights[kind];
    if (!weight) return;
    const p = state.player;
    if (b().fixAct && beliefLevel() == "atheist" && b().actGated.split(",").includes(kind) && !godActedLately()) {
        stats.count(`belief.gated.${kind}`);      // an Atheist's way back that waited for the god
        return;
    }
    if (floor !== undefined && weight < 0 && p.belief <= floor) return;
    let gain = weight;
    if (weight > 0 && b().fixSaturation && SATURATING.includes(kind)) {      // fix D: plain touches in a row count less, down to nothing (src/fixes.js)
        const now = playTime();
        if (now - lastPlainAt > b().saturationRestMs) plainRun = 0;
        lastPlainAt = now;
        gain = weight * Math.max(0, 1 - b().saturationStep * plainRun++);
    } else if (weight > 0 && b().toleranceKinds.split(",").includes(kind)) {      // miracle tolerance: the same kind in a row counts less each time
        repeats = kind == lastKind ? repeats + 1 : 0;
        lastKind = kind;
        gain = weight * Math.max(b().toleranceFloor, 1 - b().toleranceStep * repeats);
    }
    const before = p.belief;
    p.belief = Math.max(b().min, Math.min(b().max, p.belief + gain));
    if (floor !== undefined && weight < 0) p.belief = Math.max(p.belief, floor);
    stats.add(`belief.gain.${kind}`, p.belief - before);      // the real change per source (the belief playtests; not shown on the Stats page)
    stats.count(`belief.moment.${kind}`);
    stats.max("belief.highest", Math.round(p.belief));
    stats.min("belief.lowest", Math.round(p.belief));
    updateLevel();
}

// Dev tools (src/dev/wizardTools.js): put belief at a value and let the level follow the real way (margin, announce line). Nothing once the story has locked it.
export function setBeliefDev(value) {
    if (state.player.beliefLost) return false;
    state.player.belief = Math.max(b().min, Math.min(b().max, value));
    updateLevel();
    return true;
}

function updateLevel() {
    const p = state.player, now = beliefLevel(), raw = rawLevel(p.belief);
    let next = now;
    if (LEVELS.indexOf(raw) < LEVELS.indexOf(now)) next = raw;                  // down: at once
    else if (LEVELS.indexOf(raw) > LEVELS.indexOf(now)) {                       // up: past the margin
        for (const level of LEVELS.slice(LEVELS.indexOf(now) + 1, LEVELS.indexOf(raw) + 1)) {
            if (p.belief >= lineFor(level) + b().margin) next = level;
        }
    }
    if (next == now) return;
    stats.add(`belief.time.${now}`, playTime() - (p.beliefSince || 0));     // ms of play at each level
    p.beliefSince = playTime();
    p.beliefLevel = next;
    stats.first(`first.belief.${next}`);
    stats.count(`belief.reached.${next}`);
    if (next == 'atheist') logro.set(logro.logro_hategod);
    print(`<span style='color:#7a4fa0'>${wizardName()} ${ANNOUNCE[next]}</span>`);
}

// Self-reliance, 0 to 1: nothing at +20 (where he starts) or above, full at -100. The lower his belief, the more
// XP and crit he earns on his own (faith plan, section 5).
export function selfReliance() {
    return Math.max(0, Math.min(1, (20 - state.player.belief) / 120));
}

// What a touch costs at his level (Devout cheaper, Doubter double); null when he refuses it
// (an Atheist refuses every touch but a revive).
export function touchCost(faith) {
    const level = beliefLevel();
    if (level == "atheist") return null;
    return faith * (level == "devout" ? b().devoutTouchCost : level == "doubter" ? b().doubterTouchCost : 1);
}

// The chance he enters a shrine, from his level (an Atheist never does).
export function shrineChance(base) {
    const level = beliefLevel();
    if (level == "atheist" || flag("shrinesClosed")) return 0;      // the story can shut the shrines (src/mainQuest.js)
    return Math.max(0, Math.min(1, base + (level == "devout" ? b().devoutShrine : level == "doubter" ? b().doubterShrine : 0)));
}

// Doubters and Atheists are on the way out: some moments weigh differently for them.
export function isDoubting() {
    const level = beliefLevel();
    return level == "doubter" || level == "atheist" || !!state.player.beliefLost;
}

export function isAtheist() {
    return beliefLevel() == "atheist" || !!state.player.beliefLost;       // the story's lock (chapter X) makes him one for good
}
