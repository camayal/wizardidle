// Wizard Idle - dev: the portal tower scenarios (src/dev/tests.js). He stands at the base of a region's portal tower and only walks: through the door
// up to the top; if the portal is awake he steps through to the Tower's portal room, if it sleeps he looks at the empty arch, pauses and walks back down.
// travel.js asks `run.walkPick(origin, list)` before the quest steering (same hook as the Tower walks); run.towerWalk keeps every event an explore, no fights.
import { run } from '../runtime.js';
import { PORTALS, PORTAL_ROOM } from '../data/portals.js';

export function startPortalWalk(id) {
    const p = PORTALS[id];
    run.towerWalk = { mode: 'portal', seen: new Set(), target: null, done: false, all: [] };      // events: only exploring; no fights on the way
    run.walkPick = (origin, list) => {
        if (origin === p.base) return list.includes(p.top) ? p.top : null;      // up the tower
        if (origin === p.top) return list.includes(PORTAL_ROOM) ? PORTAL_ROOM : list.includes(p.base) ? p.base : null;      // awake: through the portal; asleep: back down
        return null;
    };
}
