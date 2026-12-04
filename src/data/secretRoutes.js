// Wizard Idle v2 - secret routes: ways between two places that only a wizard who learned the secret can walk (both ways).
// A route is learned from a find (src/secretRoutes.js: chest, quest reward, stranger) and then its links join the travel graph
// (src/travelGraph.js). A stage a route ends in is never shut by the Tower's story locks: the secret is the way round them.
// opensAt: the wizard level (the story) before which the route can be neither found nor walked (default 0).
// hpCost: share of his current health the crossing costs (never kills him: he keeps at least 1).
// points: connector points whose manual links (travel.json) only exist while the route is active. opens: stages the story locks do not shut then.
// links: pairs of stages or connector points. ready: false while the art is missing (it cannot be found yet).
import { TOWER_LOCKS } from './towerFloors.js';
import { PORTALS, PORTAL_ROOM, PORTAL_OPENS_AT } from './portals.js';
export const SECRET_ROUTES = {
    duenon_pentagram: {
        name: 'the back stair to the Pentagram study',
        text: 'a worn stair behind the old stones of Dueñon that climbs, impossibly, into the Tower\'s Pentagram study',
        links: [['el_Duenon5', 'la_Torre13']],
        hpCost: 0.5,      // a teleportation through the pentagram: half his health
        ready: true,
    },
    swamp_cistern: {
        name: 'the sewer mouth to the Cistern',
        text: 'a sewer mouth in the swamp whose tunnel runs under the tundra to the Tower\'s Cistern',
        // The author links the swamp stage(s) to the mouth by hand in the travel console (Modes > Travel); the code adds the rest: the mouth to its
        // twin and the twin to the Cistern. While the route is not active every manual link touching one of the points is hidden from the game.
        links: [['mouth_pantano_cisterna', 'mouth_pantano_cisterna_under'], ['mouth_pantano_cisterna_under', 'la_Torre36']],
        points: ['mouth_pantano_cisterna', 'mouth_pantano_cisterna_under'],
        opens: ['la_Torre36'],      // the Cistern: never shut by the story locks once the route is active
        opensAt: TOWER_LOCKS.midasDead,      // the Cistern is on B2, which the story opens when Midas dies
        ready: true,
    },
};

// The tower portals (data/portals.js) are routes too: switched on by a quest (activatePortal), never found at random (ready stays false).
// The link is the portal's top to the Tower's portal room, so the graph carries him there and a portal never leads to another portal.
for (const [id, p] of Object.entries(PORTALS)) {
    SECRET_ROUTES[`portal_${id}`] = {
        name: p.name, text: `${p.name}, awake`, portal: true, top: p.top, base: p.base,
        links: [[p.top, PORTAL_ROOM]], opens: [PORTAL_ROOM], opensAt: PORTAL_OPENS_AT, ready: false,
    };
}
