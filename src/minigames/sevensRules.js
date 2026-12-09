// Wizard Idle - Sevens, the rules only (docs/plans/GAMES.md). Six dice, pairs that add up to 7 are set aside as sevens, up to three
// rolls, most sevens wins, then the higher sum of the loose dice. No game state, no screen: `rng` is any function returning [0, 1),
// so a sim or a test can run the same rules (tools/ and src/dev).

export const DICE = 6, ROLLS = 3, HIGH = 5;
const die = (rng) => 1 + Math.floor(rng() * 6);
const sum = (list) => list.reduce((a, b) => a + b, 0);

// The most sevens a roll allows: {pairs: [[a, b], ...], loose: [...]}.
export function pairUp(dice) {
    const pool = [...dice], pairs = [], loose = [];
    while (pool.length) {
        const a = pool.shift(), j = pool.indexOf(7 - a);
        if (j >= 0) pairs.push([a, pool.splice(j, 1)[0]]); else loose.push(a);
    }
    return { pairs, loose };
}

// Play one player's turn. `choose({ sevens, loose })` is asked before the last roll and says whether to keep the high loose dice
// (true) or reroll every loose die (false). Returns every roll (what flew, what stayed) and the score.
export function playTurn(rng, choose) {
    let pairs = [], loose = [], rolls = [], keptHigh = false;
    for (let n = 1; n <= ROLLS; n++) {
        const stay = [];
        let count = n === 1 ? DICE : loose.length;
        if (n === ROLLS && loose.some((d) => d >= HIGH) && choose({ sevens: pairs.length, loose: [...loose] })) {
            keptHigh = true;
            for (const d of loose) if (d >= HIGH) stay.push(d);
            count = loose.length - stay.length;
        }
        const thrown = Array.from({ length: count }, () => die(rng));
        const got = pairUp([...stay, ...thrown]);
        rolls.push({ thrown, stayed: [...stay], pairsBefore: pairs.length, newPairs: got.pairs, loose: got.loose });
        pairs = pairs.concat(got.pairs);
        loose = got.loose;
        if (pairs.length >= 3) break;
    }
    return { rolls, pairs, loose, sevens: pairs.length, looseSum: sum(loose), allFirst: rolls[0].newPairs.length === 3, keptHigh };
}

// 1 if turn `a` beats turn `b`, -1 if it loses, 0 if the bet comes back.
export function compare(a, b) {
    if (a.allFirst !== b.allFirst) return a.allFirst ? 1 : -1;
    if (a.sevens !== b.sevens) return a.sevens > b.sevens ? 1 : -1;
    return Math.sign(a.looseSum - b.looseSum);
}

// The wizard's one choice before the last roll (belief colours it, never the dice): a devout or believing wizard leaves it to fate and
// rerolls; a doubter keeps his high dice with two sevens in hand; an atheist always counts and keeps them.
export function wizardKeeps(level, { sevens }) {
    if (level === 'atheist') return true;
    if (level === 'doubter') return sevens >= 2;
    return false;
}

// The gambler's choice by habit (a house's gambler): sharp weighs the odds, careful keeps when level on sevens, bold rerolls.
export function gamblerKeeps(habit, state, target, rng) {
    if (habit === 'bold') return false;
    if (habit === 'careful') return state.sevens === target.sevens;
    const trial = (keep) => {
        let won = 0;
        const runs = 300;
        for (let i = 0; i < runs; i++) {
            const stay = keep ? state.loose.filter((d) => d >= HIGH) : [];
            const thrown = Array.from({ length: state.loose.length - stay.length }, () => die(rng));
            const got = pairUp([...stay, ...thrown]);
            const mine = { allFirst: false, sevens: state.sevens + got.pairs.length, looseSum: sum(got.loose) };
            won += compare(mine, target) + 1;
        }
        return won;
    };
    return trial(true) > trial(false);
}
