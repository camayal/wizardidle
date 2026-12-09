// Wizard Idle - the dice houses' game picker (docs/plans/GAMES.md): which game a visit plays, another round (the same game after a
// win, a different one after a loss), the end of a visit and the results every game reports (streak, house visits).
// Games: "654" (six, five, four), "sevens", "box" (shut the box).

import { config } from '../config.js';
import { state } from '../state.js';
import { run } from '../runtime.js';
import { stats } from '../stats.js';
import { pickRandomItem } from '../utils.js';
import { endEvent, nextEvent, startEvent } from '../events.js';
import { hideDiceZoom } from '../ui/diceTable.js';
import { leavePlace, printIn, showStage, wizardName } from '../ui/render.js';
import { sixfivefour } from './sixFiveFour.js';
import { sevens } from './sevens.js';
import { shutBox } from './shutBox.js';
const print = printIn('dice');

// The house of each zone, what its table offers and its favourite (the City has every table; the Town and the tent add one each).
const HOUSE = { la_Ciudad: 'city', el_Poblado: 'poblado', el_Desierto: 'desierto' };
const MENU = { city: ['654', 'sevens', 'box'], poblado: ['654', 'box'], desierto: ['654', 'sevens'] };
const FAVOURITE = { city: '654', poblado: 'box', desierto: 'sevens' };
const READY = ['654', 'sevens', 'box'];      // built so far
const DOOR = {
    '654': ['The gambler throws five dice onto the table. Six, five, four tonight.', 'The gambler shakes the five dice: six, five, four.'],
    box: ['The gambler sets a wooden box on the table and opens its six tiles. Shut the box tonight.', 'A box with six tiles, one to six: the gambler calls for shut the box.'],
    sevens: ['The gambler rattles a cup of six dice. Sevens tonight.', 'Six dice in a cup: the gambler calls for sevens.'],
};
const START = { '654': () => sixfivefour(), sevens: () => sevens(), box: () => shutBox() };

export const houseOf = () => HOUSE[state.zone.current] || 'city';

// The game of this visit (or round): the house's menu, its favourite weighted heavier (placeholder, waits for playtests); after a loss
// any game but the one he just lost at, if the menu has another.
function pickGame(again) {
    if (READY.includes(run.diceTest.force)) return run.diceTest.force;      // dev tests
    let menu = MENU[houseOf()].filter((g) => READY.includes(g));
    if (again && again.outcome === 'loss' && menu.length > 1) menu = menu.filter((g) => g !== again.game);
    if (again && again.outcome !== 'loss' && menu.includes(again.game)) return again.game;
    const weighted = menu.flatMap((g) => Array(g === FAVOURITE[houseOf()] ? config.balance.diceFavourite : 1).fill(g));
    return pickRandomItem(weighted.join(','));
}

function begin(again) {
    const game = pickGame(again);
    if (again && game !== again.game) print(`<i>${wizardName()} asks for a different game, for a change of luck.</i>`);
    run.diceLast = { game, outcome: '' };
    print(`<i>${DOOR[game][Math.floor(Math.random() * DOOR[game].length)]}</i>`);
    START[game]();
}

// Walking into the house (the explore event, while a dev test's config changes still stand): the visit keeps its own copy of them.
export function enterDiceHouse() {
    const b = config.balance;
    run.diceTest = { force: b.diceForce, rig: b.sevensRig, again: b.pDadosAgain };
}

// The first tick inside: a new visit.
export function beginDiceVisit() {
    stats.count(`dice.house.${houseOf()}`);
    begin(null);
}

// Every game reports how it ended: 'win', 'loss' or 'tie' (for the wizard).
export function noteResult(game, outcome) {
    run.diceLast = { game, outcome };
    if (outcome === 'win') {
        stats.count('dice.winStreak');
        stats.max('dice.streak', stats.get('dice.winStreak'));
    } else stats.reset('dice.winStreak');
}

// After the last beat of a game: another round at the table, or out through the door.
export function afterRound() {
    if (state.player.gold > 0 && Math.random() < run.diceTest.again) {
        print(`${wizardName()} ${pickRandomItem('stays for another round,asks for one more game,orders a drink and plays again')}`);
        stats.count('dice.anotherRound');
        endEvent();
        startEvent(() => begin(run.diceLast));
        return;
    }
    print(`${wizardName()} exits the gaming house`);
    run.tentDice = false;
    hideDiceZoom();      // the game is over: the magnified table goes as he gets up
    run.restAtInn = false;      // the gambler stays in his place while the wizard walks out (leavePlace clears him as the scene fades)
    endEvent();
    leavePlace(showStage, nextEvent);       // out through the dice house's door
}
