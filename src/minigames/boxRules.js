// Wizard Idle - Shut the box, the rules only (docs/plans/GAMES.md). Six tiles, 1 to 6. Two dice while the open tiles add up to more than 6,
// then one die; shut open tiles that add up to the roll; no way to make the roll ends the turn; the score is what is still open, lower
// wins, every tile shut wins at once. No game state, no screen: `rng` is any function returning [0, 1), so a sim or a test can run the
// same rules (tools/ and src/dev).

export const TILES = 6;
const die = (rng) => 1 + Math.floor(rng() * 6);
const sum = (list) => list.reduce((a, b) => a + b, 0);
const ALL = Array.from({ length: TILES }, (_, i) => i + 1);

// Every set of open tiles that adds up to `roll`, each as an ascending list.
export function options(open, roll) {
    const found = [];
    const go = (i, left, picked) => {
        if (left === 0) { found.push(picked); return; }
        for (let k = i; k < open.length && open[k] <= left; k++) go(k + 1, left - open[k], [...picked, open[k]]);
    };
    go(0, roll, []);
    return found;
}

// The plain rule: the fewest tiles, and among those the highest ones.
function byPlain(a, b) {
    if (a.length !== b.length) return a.length - b.length;
    for (let i = a.length - 1; i >= 0; i--) if (a[i] !== b[i]) return b[i] - a[i];
    return 0;
}
export const plainChoice = (opts) => [...opts].sort(byPlain)[0];
// A devout wizard "simply shuts the highest tiles": the option holding the highest tile, then the highest sum.
export const highestChoice = (opts) => [...opts].sort((a, b) => b[b.length - 1] - a[a.length - 1] || sum(b) - sum(a))[0];

// The best play: the choice that leaves the lowest expected score (exhaustive, 64 boxes at most). Remembered per box.
const memo = new Map();
const ODDS2 = Array.from({ length: 11 }, (_, i) => [i + 2, (6 - Math.abs(i - 5)) / 36]);
const ODDS1 = Array.from({ length: 6 }, (_, i) => [i + 1, 1 / 6]);
function expected(open) {
    const key = open.join();
    if (memo.has(key)) return memo.get(key);
    let v = 0;
    if (open.length) for (const [roll, p] of sum(open) > TILES ? ODDS2 : ODDS1) {
        const opts = options(open, roll);
        v += p * (opts.length ? Math.min(...opts.map((o) => expected(open.filter((t) => !o.includes(t))))) : sum(open));
    }
    memo.set(key, v);
    return v;
}
export const bestChoice = (opts, open) => [...opts].sort((a, b) => expected(open.filter((t) => !a.includes(t))) - expected(open.filter((t) => !b.includes(t))))[0];

// Play one player's turn. `choose(opts, open)` picks one of the options. Returns every roll {thrown, shut, open (after)} and the score.
export function playTurn(rng, choose) {
    let open = [...ALL];
    const rolls = [];
    while (open.length) {
        const thrown = Array.from({ length: sum(open) > TILES ? 2 : 1 }, () => die(rng));
        const opts = options(open, sum(thrown));
        if (!opts.length) { rolls.push({ thrown, shut: [], open: [...open] }); break; }
        const shut = choose(opts, [...open]);
        open = open.filter((t) => !shut.includes(t));
        rolls.push({ thrown, shut, open: [...open] });
    }
    return { rolls, open, score: sum(open), shutAll: open.length === 0 };
}

// 1 if turn `a` beats turn `b`, -1 if it loses, 0 if the bet comes back.
export function compare(a, b) {
    if (a.shutAll !== b.shutAll) return a.shutAll ? 1 : -1;
    return Math.sign(b.score - a.score);
}

// Belief colours the wizard's one choice (never the dice): devout and believing leave it to fate and shut the highest tiles, a doubter
// follows the plain rule, an atheist counts and plays the best box.
export function wizardChoice(level, opts, open) {
    if (level === 'atheist') return bestChoice(opts, open);
    if (level === 'doubter') return plainChoice(opts);
    return highestChoice(opts);
}

// The gambler's choice by habit: sharp plays the best box, careful sometimes grabs the single high tile, anyone else plays plain.
export function gamblerChoice(habit, opts, open, rng) {
    if (habit === 'sharp') return bestChoice(opts, open);
    const single = opts.filter((o) => o.length === 1);
    if (habit === 'careful' && single.length && rng() < 0.35) return single[0];
    return plainChoice(opts);
}
