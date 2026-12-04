// Wizard Idle - the four belief fixes (docs/plans/for_implementation_faith.md, Decisions 2026-12-03). Each is behind its own
// switch in config.belief (fixHeld, fixPride, fixUnseen, fixSaturation). Decided 2026-12-03: A, B (no floor) and C are on, D is off; numbers are placeholders until the author plays.
// Numbers are placeholders for the belief sims (tools/faith_balance.py, group beliefix).
//   A held Devout: at Devout a hard fight that ends with no touch (or a first touch that comes late) costs belief.
//   B pride:       a close call won alone, or a boss killed with no touch, lowers belief instead of raising it.
//   C unseen hand: the invisible hand's luck gives no belief (no blessings, no close-call credit for what it did).
//   D saturation:  plain touches in a row count less each time down to nothing (applied in belief.js beliefMoment).

import { config } from './config.js';
import { state } from './state.js';
import { fight } from './runtime.js';
import { playTime } from './stats.js';
import { beliefLevel, beliefMoment } from './belief.js';

const b = () => config.belief;
let lowSince = 0, minShare = 1, handUsed = false;       // this fight (not saved)

export function fixesFightReset() { lowSince = 0; minShare = 1; handUsed = false; }

// A: before each enemy hit, remember how low he has been and since when.
export function fixesWatchHp() {
    const p = state.player, share = p.hp / p.hpBase;
    minShare = Math.min(minShare, share);
    if (share < b().heldHpLine && !lowSince) lowSince = playTime();
}

// A: the god's first touch of a fight (called before it is counted): late if he waited low for too long.
export function fixesTouch() {
    if (!b().fixHeld || fight.godHelped || beliefLevel() != "devout" || !lowSince) return;
    if (playTime() - lowSince > b().heldLateMs) beliefMoment("heldLate");
}

// A and B: the fight is over (won or fallen) with the god's touch or without it.
export function fixesFightEnd(won) {
    fixesWatchHp();
    if (fight.godHelped) return;
    const hard = fight.bossCombat || minShare < b().heldHpLine;
    if (b().fixHeld && hard && beliefLevel() == "devout") beliefMoment("heldMissed");
    if (b().fixPride && won && fight.bossCombat) beliefMoment("prideBoss", b().prideFloor);
}

// C and B: the close call after a won fight, in place of the plain closeCall moment.
export function fixesCloseCall() {
    if (b().fixPride) beliefMoment("prideCloseCall", b().prideFloor);
    else if (b().fixUnseen && handUsed) return;       // the hand did it, he gets no credit
    else beliefMoment("closeCall");
}

export function fixesHandUsed() { handUsed = true; }
