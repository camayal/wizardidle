// Wizard Idle - Sevens at the dice houses (docs/plans/GAMES.md): six dice, pairs that add up to 7 are set aside, most sevens wins.
// The rules are in sevensRules.js; this file plays them on the event clock, one console line and one throw per beat, and pays the bet.

import { getRandomInt, roundNumbertoLetter } from '../utils.js';
import { config } from '../config.js';
import { state } from '../state.js';
import { run, ui } from '../runtime.js';
import { stats } from '../stats.js';
import * as loop from '../loop.js';
import { startEvent } from '../events.js';
import { hopEnemy, hopWizard } from '../combat.js';
import { spell } from '../spells.js';
import { clearDice, diceSound, layDice, setDiceCount, throwDice } from '../ui/diceTable.js';
import { playSound } from '../audio.js';
import { printIn, updateHeading, wizardName } from '../ui/render.js';
import { art } from '../media.js';
import { beliefLevel } from '../belief.js';
import { logro } from '../achievements.js';
import { afterRound, noteResult } from './diceHouse.js';
import { compare, gamblerKeeps, playTurn, wizardKeeps } from './sevensRules.js';
const print = printIn('dice');

const GAMBLER = '<i>Gambling man</i>';
const HABIT = { la_Ciudad: 'sharp', el_Poblado: 'careful', el_Desierto: 'bold' };      // each house's gambler (docs/plans/GAMES.md)
const diceImg = (n) => `<img class='imgInConsole' height='${ui.em}' src='${art(`d${n}`)}'/>`;
const faces = (list) => list.map(diceImg).join('');
const count = (n) => ['no sevens', 'one seven', 'two sevens', 'three sevens'][n];

// A seven sits in a column of the zoom panel (spot c on top, c + 3 below); the other dice take the free spots, top row first.
const freeSpots = (pairs) => [...Array(3 - pairs).keys()].map((i) => i + pairs).concat([...Array(3 - pairs).keys()].map((i) => i + pairs + 3));
function pairedSpots(pairs) {
    const rest = {};
    pairs.forEach(([a, b], c) => { rest[c] = a; rest[c + 3] = b; });
    return rest;
}

// Everything one turn shows, as beats: [{ text, show }]; `show` throws or lays the dice.
function turnBeats(name, who, turn, byWizard) {
    const beats = [];
    turn.rolls.forEach((r, i) => {
        const before = pairedSpots(turn.pairs.slice(0, r.pairsBefore)), free = freeSpots(r.pairsBefore);
        const kept = { ...before }, thrown = {};
        r.stayed.forEach((d, k) => { kept[free[k]] = d; });
        r.thrown.forEach((d, k) => { thrown[free[r.stayed.length + k]] = d; });
        const total = r.pairsBefore + r.newPairs.length;
        const found = r.newPairs.length ? `${count(r.newPairs.length)}${total > r.newPairs.length ? `, ${count(total)} in all` : ''}` : (total ? `no new seven (${count(total)} so far)` : 'no seven');
        const first = i === 0;
        const head = first ? `${name} rolls ${faces(r.thrown)}` : r.stayed.length ? `Keeping the high dice ${faces(r.stayed)}, he rolls ${faces(r.thrown)}` : `The loose dice roll again: ${faces(r.thrown)}`;
        const allFirst = first && turn.allFirst;
        beats.push({ text: allFirst ? `${head}: three sevens on the first roll! Sevens all round!` : `${head}: ${found}`, show: () => { if (first) clearDice(); throwDice(byWizard, thrown, kept); }, roll: true, byWizard });
    });
    const loose = turn.loose.length ? `, ${turn.looseSum} on the loose dice ${faces(turn.loose)}` : '';
    beats.push({ text: `${name} ends with ${count(turn.sevens)}${turn.sevens < 3 ? loose : ''}`, show: () => layDice({ ...pairedSpots(turn.pairs), ...Object.fromEntries(turn.loose.map((d, k) => [freeSpots(turn.pairs.length)[k], d])) }) });
    return beats;
}

// Dev tests (config.balance.sevensRig): dice that always show the same faces in turn.
const RIGS = { allFirst: [6, 1, 5, 2, 4, 3], tie: [1], mythical: [3, 3, 3, 4, 4, 4] };
function rigged() {
    const faces = RIGS[run.diceTest.rig];
    let i = 0;
    return faces ? () => (faces[i++ % faces.length] - 1) / 6 + 0.01 : null;
}

// Three dice of one number and three of the other, the two making seven (3-3-3-4-4-4, 6-6-6-1-1-1, 5-5-5-2-2-2).
const mythical = (dice) => { const [a, b] = [...dice].sort(); return a + b === 7 && dice.filter((d) => d === a).length === 3 && dice.filter((d) => d === b).length === 3; };

// Start a game of Sevens: place the bet, play both turns up front with the rules, then show them one beat per tick.
function sevens() {
    setDiceCount(6);
    clearDice();
    const habit = HABIT[state.zone.current] || 'sharp', level = beliefLevel(), rng = rigged() || Math.random;
    const bet = getRandomInt(state.player.gold * 0.1, state.player.gold * 0.5);
    playSound('coins');
    state.player.gold -= bet;
    stats.count('dice.games');
    stats.count('dice.sevens.played');
    stats.add('gold.dice.bet', Math.round(bet));
    stats.max('dice.biggestBet', Math.round(bet));
    updateHeading();
    print(`${wizardName()} sits down for sevens with a bet of ${ui.goldIcon}${roundNumbertoLetter(bet)}`);

    const mine = playTurn(rng, (s) => wizardKeeps(level, s));
    const theirs = mine.allFirst ? null : playTurn(rng, (s) => gamblerKeeps(habit, s, mine, Math.random));
    const beats = [...turnBeats(`${wizardName()} `, 'wizard', mine, true), ...(theirs ? turnBeats(GAMBLER, 'gambler', theirs, false) : [])];
    let step = 0;
    loop.stop('event');
    startEvent(() => {
        if (step < beats.length) {
            const b = beats[step++];
            if (b.roll) { b.byWizard ? hopWizard() : hopEnemy(); playSound(diceSound()); }
            print(b.text);
            b.show();
            return;
        }
        settle(bet, mine, theirs);
    });
}

// Pay the bet and report the result.
function settle(bet, mine, theirs) {
    const result = theirs ? compare(mine, theirs) : 1;
    const zone = state.zone.current, pot = Math.round(bet * 2);
    let outcome = 'tie';
    if (result > 0) {
        const bonus = mine.allFirst ? Math.round(bet * config.balance.sevensBonus) : 0;      // placeholder, waits for the sim
        const won = pot + bonus;
        print(`${wizardName()} wins ${ui.goldIcon}${roundNumbertoLetter(won)}${theirs ? ` (${mine.sevens} sevens and ${mine.looseSum} loose against ${theirs.sevens} and ${theirs.looseSum})` : ' at once'}`);
        outcome = 'win';
        playSound('coins');
        spell('spellCoins', true);
        state.player.gold += won;
        stats.add('gold.dice.won', won);
    } else if (result < 0) {
        print(`The gambler wins ${ui.goldIcon}${roundNumbertoLetter(pot)} (${theirs.sevens} sevens and ${theirs.looseSum} loose against ${mine.sevens} and ${mine.looseSum})`);
        outcome = 'loss';
        playSound('coins');
        spell('spellCoins', false);
    } else {
        print(`Nobody won: ${mine.sevens} sevens and ${mine.looseSum} loose on both sides`);
        state.player.gold += bet;
    }
    updateHeading();
    const word = { win: 'wins', loss: 'losses', tie: 'ties' }[outcome], short = { win: 'won', loss: 'lost', tie: 'tied' }[outcome];
    stats.count(`dice.${word}`);
    stats.count(`dice.zone.${zone}.${word}`);
    stats.count(`dice.sevens.${short}`);
    if (mine.sevens >= 3) stats.count('dice.sevens.all');
    if (mine.allFirst) { stats.count('dice.sevens.allFirst'); logro.set(logro.logro_sevensall); }
    if (mythical(mine.rolls[0].thrown)) { stats.count('dice.sevens.mythical'); logro.set(logro.logro_mythicalseven); }
    if (mine.sevens === 0) stats.count('dice.sevens.none');
    if (mine.keptHigh) {
        stats.count('dice.sevens.kept');
        if (outcome === 'win') stats.count('dice.sevens.keptWon');
    }
    noteResult('sevens', outcome);
    clearDice();
    afterRound();
}

export { sevens };
