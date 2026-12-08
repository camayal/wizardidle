// Wizard Idle - dev: the portal tower scenarios (src/dev/tests.js). He stands at the base of a region's portal tower and only walks: through the door
// up to the top; if the portal is awake he steps through to the Tower's portal room, if it sleeps he looks at the empty arch, pauses and walks back down.
// travel.js asks `run.walkPick(origin, list)` before the quest steering (same hook as the Tower walks); run.towerWalk keeps every event an explore, no fights.
import { run } from '../runtime.js';
import { PORTALS, PORTAL_ROOM } from '../data/portals.js';
import { portalOn } from '../secretRoutes.js';

export function startPortalWalk(id) {
    const p = PORTALS[id];
    run.towerWalk = { mode: 'portal', seen: new Set(), target: null, done: false, all: [] };      // events: only exploring; no fights on the way
    run.walkPick = (origin, list) => {
        if (origin === p.base) return list.includes(p.top) ? p.top : null;      // up the tower
        if (origin === p.top) return list.includes(PORTAL_ROOM) ? PORTAL_ROOM : list.includes(p.base) ? p.base : null;      // awake: through the portal; asleep: back down
        return null;
    };
    run.walkLeaves = (origin) => origin === p.top && portalOn(id);      // only an awake portal's top leaves the zone (through the portal); events.js exploreOn asks, so the Forest, Desert and Swamp bases stay and go up
}

// The grand tour: all five portals awake. For each tower: up and down once, out to another scene and back to the base, up again, through the portal to the
// Tower's portal room; from the room through the next tower's portal (he arrives on its top), and so on, to the last one.
export function startPortalTour() {
    const order = Object.keys(PORTALS);
    let i = 0, down = false, explored = false;
    run.towerWalk = { mode: 'portal', seen: new Set(), target: null, done: false, all: [] };
    run.walkPick = (origin, list) => {
        const cur = PORTALS[order[i]];
        if (origin === PORTAL_ROOM) {
            if (++i >= order.length) { console.log('[tour] all portals done'); run.walkPick = null; return null; }
            const next = PORTALS[order[i]];
            down = false; explored = false;
            console.log(`[tour] portal ${order[i]}`);
            return list.includes(next.top) ? next.top : null;
        }
        if (origin === cur.top) { if (!down) { down = true; return list.includes(cur.base) ? cur.base : null; } return list.includes(PORTAL_ROOM) ? PORTAL_ROOM : null; }
        if (origin === cur.base) {
            if (!down || explored) return list.includes(cur.top) ? cur.top : null;
            explored = true;
            return list.find((s) => s !== cur.top && s !== cur.base) || (list.includes(cur.top) ? cur.top : null);      // out to another scene
        }
        return list.includes(cur.base) ? cur.base : null;      // back to the base from the other scene
    };
    run.walkLeaves = (origin) => origin === PORTAL_ROOM || (origin === PORTALS[order[i]].top && down);      // leaving the zone only through a portal, never by chance
}
