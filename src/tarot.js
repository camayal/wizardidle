// Wizard Idle - the old reader of the Forest (docs/plans/TAROT.md). A hidden cabin: a rare Forest search finds the path, then he
// may knock at her door (config.tarot.scene) once in a while. She takes a fee and turns three plain random cards, one console
// line each. A reading is flavour: no win, no payout, no belief, no effect on the game. The table is ui/tarotTable.js.

import { config } from './config.js';
import { state } from './state.js';
import { run, ui } from './runtime.js';
import { stats } from './stats.js';
import { logro } from './achievements.js';
import { playSound } from './audio.js';
import { pickRandomItem, roundNumbertoLetter } from './utils.js';
import { endEvent, nextEvent, startEvent } from './events.js';
import { enterPlace, leavePlace, printIn, showStage, updateHeading, wizardName } from './ui/render.js';
import { CABIN_BG, clearSpread, layOut, turn } from './ui/tarotTable.js';
import { showTarotZoom } from './ui/diceTable.js';
import { DECK, deal3, readingLine } from './data/tarot.js';
const print = printIn('journey');      // the console category (Settings: Text in the console)

let hand = [];                // the three cards of this reading

const own = () => (state.tarot = state.tarot || { found: false, lastLvl: -99 });
const blocked = (lvl) => config.tarot.noLevels.some(([a, b]) => lvl >= a && lvl <= b);       // a story event holds or pulls him
const feeNow = () => Math.max(config.tarot.feeMin, Math.round(state.player.gold * config.tarot.feeShare));
const here = () => state.zone.current + state.zone.stage === config.tarot.scene;

// Called on each explore event: finds her cabin (rare), or takes him to her door. True when a reading began (the event is hers).
export function tarotVisit() {
    const lvl = state.player.lvl, t = own();
    if (state.zone.current !== 'el_Bosque' || blocked(lvl) || run.towerWalk) return false;
    if (!t.found) {
        if (Math.random() >= config.tarot.pFind) return false;
        t.found = true;
        (state.marks = state.marks || []).push('tarot_cabin');
        stats.count('tarot.found');
        logro.set(logro.logro_tarotfound);
        print(`<i>${wizardName()} follows a thread of chimney smoke between the trees and finds a small cabin with a carved card over its door</i>`);
        return false;
    }
    if (!here() || lvl < t.lastLvl + config.tarot.cooldownLevels || state.player.gold < feeNow() || Math.random() >= config.tarot.pKnock) return false;
    knock();
    return true;
}

function knock() {
    print(`${wizardName()} ${pickRandomItem('knocks at the old reader\'s door,sees smoke from the chimney and knocks,goes to have the cards read')}`);
    hand = [];
    run.previousEvent = 'tarot';
    enterPlace(CABIN_BG, 'tarot_reader');
    startEvent(reading);
}

// One beat of a reading, on the event clock: sit, pay, deal, turn the three cards, her last word, leave.
function reading() {
    run.multipleEventsCounter += 1;
    const step = run.multipleEventsCounter, name = wizardName();
    if (step === 1) {
        print(`<i>${name} sits at the round table. The old woman looks him over and holds out her hand</i>`);
    } else if (step === 2) {
        const fee = Math.min(feeNow(), Math.floor(state.player.gold));
        state.player.gold -= fee;
        stats.add('tarot.gold.spent', fee);
        updateHeading();
        playSound('coins');
        print(`<i>${name} pays</i> ${ui.goldIcon}${roundNumbertoLetter(fee)}<i>. She counts it twice and begins to shuffle</i>`);
    } else if (step === 3) {
        hand = deal3();
        layOut(hand);
        showTarotZoom(true);
        print('<i>She lays three cards face down on the cloth</i>');
    } else if (step <= 6) {
        const i = step - 4, card = hand[i];
        turn(i);
        print(readingLine(card, i));
        stats.count(`tarot.card.${card.id}`);
        stats.count(`tarot.suit.${card.suit}`);
        if (card.suit === 'major') stats.count('tarot.majors');
        stats.first(`tarot.first.${card.id}`);
    } else if (step === 7) {
        print(`<i>"That is all the cards will say,"</i> she tells him, <i>and gathers them up</i>`);
        stats.count('tarot.readings');
        own().lastLvl = state.player.lvl;
        logro.set(logro.logro_tarotfirst);
        // distinct cards seen (summary line of the Stats page): the first-seen stats of this wizard
        stats.max('tarot.distinct', DECK.filter((c) => stats.get(`tarot.first.${c.id}`)).length);
    } else {
        print(`${name} thanks her and steps out into the trees`);
        run.restAtInn = false;
        endEvent();
        clearSpread();
        showTarotZoom(false);
        leavePlace(showStage, nextEvent);
    }
}
