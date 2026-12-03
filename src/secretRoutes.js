// Wizard Idle v2 - learning secret routes (src/data/secretRoutes.js). `state.routes` lists the ids he knows.
import { SECRET_ROUTES } from './data/secretRoutes.js';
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
    const id = (state.routes || []).find((k) => SECRET_ROUTES[k] && SECRET_ROUTES[k].hpCost && SECRET_ROUTES[k].links.some(([x, y]) => (x === a && y === b) || (x === b && y === a)));
    if (!id) return;
    const lost = Math.min(Math.floor(state.player.hp * SECRET_ROUTES[id].hpCost), Math.max(0, state.player.hp - 1));
    state.player.hp -= lost;
    stats.count(`secret.route.walked.${id}`);
    stats.add('secret.route.hpPaid', lost);
    print(`<i>The crossing tears at him: he loses ${lost} health.</i>`);
    updateHeading();
}
