// Wizard Idle - dev: the Tower walking scenarios (src/dev/tests.js). Only walking: every event is an explore, no fight, no zone change inside
// the Tower, so you can sit and watch him go through the rooms and the stairs.
//   tour:   first visit (pan included), then every reachable room: the basements first (down), then the ground floor and up to floor 7.
//   random: he has been here before (no pan, arrives at the gate), then goes to a random room on a random floor, again and again.
// travel.js asks `run.walkPick(origin, list)` before the quest steering, for rooms (moves) and for the zone to enter (destinations).
import { run } from '../runtime.js';
import { moves } from '../travelGraph.js';
import { places } from '../data/zones.js';
import { ROOM_AT } from '../data/towerFloors.js';
import { print } from '../ui/render.js';

const FLOOR_ORDER = ['B1', 'B2', 'G', '1', '2', '3', '4', '5', '6', '7'];      // the tour: down first, then up
const isRoom = (s) => /^la_Torre(\d+)$/.test(s) && Number(s.match(/\d+/)[0]) >= 2;
const floorOf = (s) => (ROOM_AT[s.toLowerCase()] || {}).floor;

// Shortest paths over the moves a wizard can take now (the story locks included): { prev } with origin -> stage chain.
function reach(origin) {
    const prev = { [origin]: null }, dist = { [origin]: 0 }, todo = [origin];
    while (todo.length) {
        const n = todo.shift();
        for (const m of moves(n)) if (!(m in prev) && places[m] && places[m].zone === 'la_Torre') { prev[m] = n; dist[m] = dist[n] + 1; todo.push(m); }
    }
    return { prev, dist };
}

function firstStep(prev, origin, target) {
    let n = target;
    while (prev[n] !== origin) n = prev[n];
    return n;
}

function pick(origin, list) {
    const w = run.towerWalk;
    if (!places[origin] || places[origin].zone !== 'la_Torre') return list.find((s) => s.startsWith('la_Torre')) || null;      // still outside: walk in
    if (isRoom(origin)) w.seen.add(origin);
    const { prev, dist } = reach(origin);
    const rooms = Object.keys(dist).filter(isRoom);
    let target = null;
    if (w.mode === 'tour') {
        const unseen = rooms.filter((r) => !w.seen.has(r));
        if (!unseen.length) {
            if (!w.done) { w.done = true; const missing = w.all.filter((r) => !w.seen.has(r)); print(`<i>[tour] done: ${w.seen.size} rooms seen, ${missing.length} not reachable now: ${missing.join(', ') || 'none'}</i>`); console.log('[tour] not reached:', missing); }
            target = rooms.filter((r) => r !== origin)[Math.floor(Math.random() * Math.max(1, rooms.length - 1))] || null;      // then he just wanders
        } else {
            unseen.sort((a, b) => FLOOR_ORDER.indexOf(floorOf(a)) - FLOOR_ORDER.indexOf(floorOf(b)) || dist[a] - dist[b]);
            target = unseen[0];
        }
    } else {
        if (!w.target || w.target === origin || !(w.target in dist)) {
            const others = rooms.filter((r) => r !== origin);
            w.target = others[Math.floor(Math.random() * others.length)] || null;
            if (w.target) print(`<i>[random] next: ${w.target} (floor ${floorOf(w.target)})</i>`);
        }
        target = w.target;
    }
    if (!target || !(target in prev)) return null;
    const step = firstStep(prev, origin, target);
    return list.includes(step) ? step : null;
}

// mode: 'tour' | 'random'
export function startTowerWalk(mode) {
    const all = Object.keys(places).filter(isRoom);
    run.towerWalk = { mode, seen: new Set(), target: null, done: false, all };
    run.walkPick = pick; run.walkLeaves = null;
}
