// Wizard Idle - Shut the box at the dice houses (docs/plans/GAMES.md): six tiles, shut tiles that add up to the roll, the fewest left open wins.
// The rules are in boxRules.js; this file plays them on the event clock, one console line and one throw per beat, and pays the bet.

import { getRandomInt, roundNumbertoLetter } from '../utils.js';
import { config } from '../config.js';
import { state } from '../state.js';
import { ui } from '../runtime.js';
import { stats } from '../stats.js';
import * as loop from '../loop.js';
import { startEvent } from '../events.js';
import { hopEnemy, hopWizard } from '../combat.js';
import { spell } from '../spells.js';
import { clearDice, diceSound, setBox, setDiceCount, throwDice } from '../ui/diceTable.js';
import { playSound } from '../audio.js';
import { printIn, updateHeading, wizardName } from '../ui/render.js';
import { art } from '../media.js';
import { beliefLevel } from '../belief.js';
import { logro } from '../achievements.js';
import { afterRound, noteResult } from './diceHouse.js';
import { TILES, compare, gamblerChoice, playTurn, wizardChoice } from './boxRules.js';
const print = printIn('dice');

const GAMBLER = '<i>Gambling man</i>';
const HABIT = { la_Ciudad: 'sharp', el_Poblado: 'careful', el_Desierto: 'bold' };      // each house's gambler (docs/plans/GAMES.md)
const ALL = Array.from({ length: TILES }, (_, i) => i + 1);
const diceImg = (n) => `<img class='imgInConsole' height='${ui.em}' src='${art(`d${n}`)}'/>`;
const faces = (list) => list.map(diceImg).join('');
const tiles = (list) => list.length > 1 ? `the ${list.slice(0, -1).join(', the ')} and the ${list[list.length - 1]}` : `the ${list[0]}`;

// Everything one turn shows, as beats: [{ text, show }]; `show` throws the dice and sets the box. The dice rest on the zoom's spots 3 and 4.
function turnBeats(name, turn, byWizard) {
    const beats = [];
    turn.rolls.forEach((r, i) => {
        const total = r.thrown.reduce((a, b) => a + b, 0), rest = Object.fromEntries(r.thrown.map((d, k) => [3 + k, d]));
        const text = r.shut.length ? `${name} rolls ${faces(r.thrown)} and shuts ${tiles(r.shut)}${r.open.length ? '' : '. The box is shut!'}` : `${name} rolls ${faces(r.thrown)}: nothing open makes ${total}`;
        beats.push({ text, show: () => { if (i === 0) clearDice(); setBox(r.open); throwDice(byWizard, rest); }, roll: true, byWizard });
    });
    if (turn.open.length) beats.push({ text: `${name} stops with ${turn.score} left (${turn.open.join(', ')})`, show: () => setBox(turn.open) });
    return beats;
}

// Start a game of Shut the box: place the bet, play both turns up front with the rules, then show them one beat per tick.
function shutBox() {
    setDiceCount(5);
    clearDice();
    const habit = HABIT[state.zone.current] || 'sharp', level = beliefLevel();
    const bet = getRandomInt(state.player.gold * 0.1, state.player.gold * 0.5);
    playSound('coins');
    state.player.gold -= bet;
    stats.count('dice.games');
    stats.count('dice.box.played');
    stats.add('gold.dice.bet', Math.round(bet));
    stats.max('dice.biggestBet', Math.round(bet));
    updateHeading();
    setBox(ALL);
    print(`${wizardName()} sits down to shut the box with a bet of ${ui.goldIcon}${roundNumbertoLetter(bet)}`);

    const mine = playTurn(Math.random, (opts, open) => wizardChoice(level, opts, open));
    const theirs = mine.shutAll ? null : playTurn(Math.random, (opts, open) => gamblerChoice(habit, opts, open, Math.random));
    const beats = [...turnBeats(`${wizardName()} `, mine, true)];
    if (theirs) beats.push({ text: `The gambler takes the box: all six tiles open again`, show: () => { clearDice(); setBox(ALL); } }, ...turnBeats(GAMBLER, theirs, false));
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
        const bonus = mine.shutAll ? Math.round(bet * config.balance.boxBonus) : 0;      // placeholder, waits for the sim
        const won = pot + bonus;
        print(`${wizardName()} wins ${ui.goldIcon}${roundNumbertoLetter(won)}${theirs ? ` (${mine.score} left against ${theirs.score})` : ' at once'}`);
        outcome = 'win';
        playSound('coins');
        spell('spellCoins', true);
        state.player.gold += won;
        stats.add('gold.dice.won', won);
    } else if (result < 0) {
        print(`The gambler wins ${ui.goldIcon}${roundNumbertoLetter(pot)} (${theirs.score} left against ${mine.score})`);
        outcome = 'loss';
        playSound('coins');
        spell('spellCoins', false);
    } else {
        print(`Nobody won: ${mine.score} left on both sides`);
        state.player.gold += bet;
    }
    updateHeading();
    const word = { win: 'wins', loss: 'losses', tie: 'ties' }[outcome], short = { win: 'won', loss: 'lost', tie: 'tied' }[outcome];
    stats.count(`dice.${word}`);
    stats.count(`dice.zone.${zone}.${word}`);
    stats.count(`dice.box.${short}`);
    if (mine.shutAll) { stats.count('dice.box.shut'); logro.set(logro.logro_shutbox); }
    stats.min('dice.box.best', mine.score);
    noteResult('box', outcome);
    clearDice();
    afterRound();
}

export { shutBox };
