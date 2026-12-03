// Wizard Idle v2 - secret routes: ways between two places that only a wizard who learned the secret can walk (both ways).
// A route is learned from a find (src/secretRoutes.js: chest, quest reward, stranger) and then its links join the travel graph
// (src/travelGraph.js). A stage a route ends in is never shut by the Tower's story locks: the secret is the way round them.
// opensAt: the wizard level (the story) before which the route can be neither found nor walked (default 0).
// hpCost: share of his current health the crossing costs (never kills him: he keeps at least 1).
// links: pairs of stages or connector points. ready: false while the art is missing (it cannot be found yet).
import { TOWER_LOCKS } from './towerFloors.js';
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
        // the swamp stages that reach the mouth (the same ones as the cave mouth), the mouth and its twin inside, then the Cistern
        links: [['el_Pantano1', 'mouth_pantano_cisterna'], ['el_Pantano2', 'mouth_pantano_cisterna'], ['el_Pantano3', 'mouth_pantano_cisterna'], ['mouth_pantano_cisterna', 'mouth_pantano_cisterna_under'], ['mouth_pantano_cisterna_under', 'la_Torre36']],
        opensAt: TOWER_LOCKS.midasDead,      // the Cistern is on B2, which the story opens when Midas dies
        ready: true,
    },
};
