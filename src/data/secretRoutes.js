// Wizard Idle v2 - secret routes: ways between two places that only a wizard who learned the secret can walk (both ways).
// A route is learned from a find (src/secretRoutes.js: chest, quest reward, stranger) and then its links join the travel graph
// (src/travelGraph.js). A stage a route ends in is never shut by the Tower's story locks: the secret is the way round them.
// links: pairs of stages or connector points. ready: false while the art is missing (it cannot be found yet).
export const SECRET_ROUTES = {
    duenon_pentagram: {
        name: 'the back stair to the Pentagram study',
        text: 'a worn stair behind the old stones of Dueñon that climbs, impossibly, into the Tower\'s Pentagram study',
        links: [['el_Duenon5', 'la_Torre13']],
        ready: true,
    },
    swamp_cistern: {
        name: 'the sewer mouth to the Cistern',
        text: 'a sewer mouth in the swamp whose tunnel runs under the tundra to the Tower\'s Cistern',
        links: [],      // waits for the swamp scene with the sewer mouth (art): mouth_pantano_cisterna and its twin, then the swamp stages that reach it
        ready: false,
    },
};
