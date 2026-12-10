// Wizard Idle v2 - the game loop.
//
// v1 ran the game on up to five independent setInterval timers (the master event clock,
// the clock of the current event, two animation clocks and the stats page clock). Each
// was started and stopped from many places, and some places started the master clock
// again without stopping it first. Every such leak left an extra invisible timer running
// events in parallel, and once its handle was overwritten nothing could ever stop it
// (v1's own note: "maybe some clocks are still running").
//
// Now there is one loop with named clocks. A clock exists at most once: starting it
// again replaces it. Killing the wizard stops them all.
//
//   every("master", event, 1500)   call event() every 1.5 s
//   stop("master")
//   stopAll()
//
// A clock can carry an onEnd clean-up: it runs however the clock ends (stopped, replaced by a
// clock of the same name, or stopAll), so a drawing that was cut short is still wiped.

const TICK_MS = 50;
const clocks = new Map();   // name -> { fn, ms, due }
let speed = 1;              // dev tools only: 10 runs every clock ten times faster
let simulated = false;      // simulation mode (src/dev/sim.js): a virtual clock
let virtualNow = 0;
let readUntil = 0;           // the story clocks wait until then so a long console line can be read (print in ui/render.js)
let frozen = 0, frozenAt = 0;       // scene transitions: the game's clocks wait (nested ok)
const GAME_CLOCKS = new Set(["master", "event", "selfRevive"]);

// While frozen, the game's events don't advance (animations still run); when thawed they go on
// from where they were, as if no time had passed.
export function freezeGame() {
    if (frozen++ == 0) frozenAt = now();
}
// How long the game has been frozen without a break (ms; 0 when it is not): a freeze nobody thaws shows here.
export const frozenFor = () => frozen ? now() - frozenAt : 0;
// Safety net (events.js watchdog): drop every freeze at once, the game's clocks go on from where they were.
export function forceThaw() {
    if (!frozen) return;
    frozen = 0;
    const paused = now() - frozenAt;
    for (const [name, clock] of clocks) if (GAME_CLOCKS.has(name)) clock.due += paused;
}
export function thawGame() {
    if (frozen == 0) return;
    if (--frozen == 0) {
        const paused = now() - frozenAt;
        for (const [name, clock] of clocks) if (GAME_CLOCKS.has(name)) clock.due += paused;
    }
}

// A long line was printed: the master and event clocks wait ms (at least what is left of an earlier wait), scaled by the dev speed.
export function holdForReading(ms) {
    readUntil = Math.max(readUntil, now()) + ms / speed;       // lines printed together add up
}

// The time clocks are measured in: real time, or the virtual time of a simulation.
export function now() {
    return simulated ? virtualNow : performance.now();
}

// Simulation mode: stop following real time; step() moves the clock instead.
export function simulate() {
    simulated = true;
    clearInterval(timer);
}

// Simulation mode: jump straight to the next clock that is due and run it.
// Returns false when no clock is running (nothing will ever happen by itself).
export function step() {
    let next = Infinity;
    for (const clock of clocks.values()) next = Math.min(next, clock.due);
    if (next === Infinity) return false;
    virtualNow = Math.max(virtualNow, next);
    tick();
    return true;
}

export function setSpeed(factor) {
    speed = factor;
}

export function getSpeed() {
    return speed;
}

function ended(clock) {
    if (clock && clock.onEnd) {
        try { clock.onEnd(); } catch (error) { setTimeout(() => { throw error; }); }
    }
}

export function every(name, fn, ms, onEnd) {
    const old = clocks.get(name);
    clocks.set(name, { fn, ms, due: now() + ms / speed, onEnd });
    ended(old);
}

export function stop(name) {
    const old = clocks.get(name);
    clocks.delete(name);
    ended(old);
}

export function stopAll() {
    const old = [...clocks.values()];
    clocks.clear();
    frozen = 0;
    old.forEach(ended);
}

export function isRunning(name) {
    return clocks.has(name);
}

function tick() {
    const time = now();
    for (const [name, clock] of clocks) {
        // a clock run earlier in this tick may have stopped or replaced this one
        if (clocks.get(name) !== clock || time < clock.due) continue;
        if (frozen && GAME_CLOCKS.has(name)) continue;
        if (time < readUntil && (name == "master" || name == "event")) continue;       // still reading
        // keep the rhythm; if the tab was asleep, don't fire a burst to catch up
        const ms = clock.ms / speed;
        clock.due = clock.due + ms > time ? clock.due + ms : time + ms;
        try {
            clock.fn();
        } catch (error) {
            // Like v1's timers, a clock keeps running after an error, and the other clocks
            // are not affected. The error is still reported to the console.
            if (typeof reportError === 'function') reportError(error);
            else setTimeout(() => { throw error; });
        }
    }
}

const timer = setInterval(tick, TICK_MS);

// True when nothing at all is scheduled (besides the named clock) and the game is not frozen:
// the chain of events ended without handing control on, unless he is waiting for the god.
export function idle(except) {
    if (frozen || simulated) return false;
    for (const name of clocks.keys()) if (name != except) return false;
    return true;
}

// Debugging: the names of the clocks running now.
export function clockNames() {
    return [...clocks.keys()].join(',');
}

// Debugging: the whole loop state (frozen depth, each clock and how late it is).
export function loopInfo() {
    const t = now();
    return { frozen, frozenFor: frozenFor(), simulated, speed, hidden: document.hidden,
        clocks: [...clocks].map(([name, c]) => ({ name, ms: c.ms, dueIn: Math.round(c.due - t) })) };
}
