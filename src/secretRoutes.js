// Wizard Idle v2 - learning secret routes (src/data/secretRoutes.js). `state.routes` lists the ids he knows.
import { SECRET_ROUTES } from './data/secretRoutes.js';
import { deadEnds } from './data/connectors.js';
import { config } from './config.js';
import { state } from './state.js';
import { stats } from './stats.js';
import { rebuild } from './travelGraph.js';
import { printIn, updateHeading } from './ui/render.js';
import { pickRandomItem, YesOrNot } from './utils.js';
const print = printIn('quests');

export const knows = (id) => (state.routes || []).includes(id);
// He learns a route (a chosen one, or a random one he does not know yet). `how`: where the word came from. Returns the id or ''.
export function learn(how, id) {
    if (id && SECRET_ROUTES[id] && SECRET_ROUTES[id].portal) return activatePortal(id.replace('portal_', ''), how) ? id : '';      // the dev panel lists portals with the routes
    const open = Object.keys(SECRET_ROUTES).filter((k) => SECRET_ROUTES[k].ready && !knows(k) && state.player.lvl >= (SECRET_ROUTES[k].opensAt || 0));
    id = id || (open.length ? pickRandomItem(open.join(',')) : '');
    if (!id || knows(id)) return '';
    (state.routes = state.routes || []).push(id);
    rebuild();
    stats.count('secret.route.found');
    stats.count(`secret.route.${id}`);
    stats.count(`secret.route.how.${how}`);
    print(`<i>He learns of ${SECRET_ROUTES[id].text}.</i>`);
    return id;
}

// An opened chest rarely holds the word of a route.
export function onChest() {
    if (YesOrNot(config.secretRoutes.pChest, 0) && learn('chest')) stats.count('loot.chestRoutes');
}

// He crosses from one stage to the next: if that step is a secret route with a price, his health pays it.
export function toll(a, b) {
    const portal = Object.entries(SECRET_ROUTES).find(([k, r]) => r.portal && knows(k) && r.links.some(([x, y]) => (x === a && y === b) || (x === b && y === a)));
    if (portal) { stats.count('portal.trips'); stats.count(`portal.trips.${portal[0].replace('portal_', '')}`); }
    const id = (state.routes || []).find((k) => SECRET_ROUTES[k] && SECRET_ROUTES[k].hpCost && SECRET_ROUTES[k].links.some(([x, y]) => (x === a && y === b) || (x === b && y === a)));
    if (!id) return;
    const lost = Math.min(Math.floor(state.player.hp * SECRET_ROUTES[id].hpCost), Math.max(0, state.player.hp - 1));
    state.player.hp -= lost;
    stats.count(`secret.route.walked.${id}`);
    stats.add('secret.route.hpPaid', lost);
    print(`<i>The crossing tears at him: he loses ${lost} health.</i>`);
    updateHeading();
}

// The tower portals (data/portals.js): off at the start, switched on by a quest. `id` is the portal's key ('ciudad'); true when it was off.
export const portalOn = (id) => knows(`portal_${id}`);
export function activatePortal(id, how = 'quest') {
    const key = `portal_${id}`;
    if (!SECRET_ROUTES[key] || knows(key)) return false;
    (state.routes = state.routes || []).push(key);
    rebuild();
    stats.count('portal.activated');
    stats.count(`portal.activated.${id}`);
    stats.first('portal.first');
    print(`<i>${SECRET_ROUTES[key].name} wakes: its portal now opens on the Tower.</i>`);
    discover(SECRET_ROUTES[key].base, true);      // an awake portal is a known tower: it is on the map
    return true;
}
// A switched-off portal's top is a dead end (he walks up, watches, pauses and walks back): the Tower's dungeon pattern, until the portal wakes.
const offTops = Object.fromEntries(Object.entries(SECRET_ROUTES).filter(([, r]) => r.portal).map(([k, r]) => [r.top, k]));
// The portal tower whose base is this stage: { id, top, awake } or null (events.js: the goUp and usePortal events).
export function portalAtBase(stage) {
    const hit = Object.entries(SECRET_ROUTES).find(([, r]) => r.portal && r.base === stage);
    return hit ? { id: hit[0], top: hit[1].top, awake: knows(hit[0]) } : null;
}
export const isPortalTop = (stage) => Object.values(SECRET_ROUTES).some(r => r.portal && r.top === stage);      // a portal tower's top: only for travelling and looking, no fights, chests or finds
export const deadEndAt = (stage) => deadEnds[stage] || (offTops[stage] && !knows(offTops[stage]) ? { stop: 100, stay: 3000 } : undefined);
// Map marks: seeing a portal tower's base or top puts a tiny tower on his map (state.marks), for good.
export function discover(stage, quiet = false) {      // quiet: no thoughts (a portal woken before he saw its tower, e.g. a dev test, still marks it)
    const hit = Object.entries(SECRET_ROUTES).find(([, r]) => r.portal && (r.base === stage || r.top === stage));
    if (!hit || (state.marks || []).includes(hit[0])) return;
    (state.marks = state.marks || []).push(hit[0]);
    stats.count('portal.found');
    stats.first('portal.firstFound');
    print(`<i>He marks ${SECRET_ROUTES[hit[0]].name.replace(' portal', ' tower')} on his map.</i>`);
    if (quiet) return;
    const n = state.marks.length, first = n == 1;
    const thought = hit[0] == 'portal_ciudad' ? 'It is the one he knew, and he had always taken it for a monument.' : first ? 'What is this? He wonders if it still works.' : '';
    const count = !first ? `That makes ${ORDINALS[n - 1] || n + 'th'} tower like it, and he wonders if some mechanism uses them.` : '';
    print(`<i>${[thought, count].filter(Boolean).join(' ')}</i>`);      // his first thoughts on each portal tower he finds
}
const ORDINALS = ['the first', 'the second', 'the third', 'the fourth', 'the fifth'];
// He stands at a dead end: a sleeping portal's top counts as a visit.
export function sleepingVisit(stage) {
    if (offTops[stage] && !knows(offTops[stage])) { stats.count('portal.asleepVisits'); stats.first('portal.firstAsleepVisit'); }
}
