// Wizard Idle - filling scenes (docs/plans/SCENES.md): the scenes shown between two nodes of the travel graph, so a trip has length.
// Made on the fly for whatever region the leg is in (the region of the stage at its end), composed from parts picked by the wizard's seed.
//
// Floors: `floors[zone]` = art names of the full 256x96 floors (img/places/filling/<zone>/); a region without them uses its own scenes as placeholders.
//         A floor may be mirrored; the four of a region share their edge columns so any two join. Only for road legs (roadNodes).
// Props: `props[zone]` = [{ art, y, h, w, front, x? }] pictures laid over the floor, the seed picks `propsPerScene` of them and, unless the prop has a
//        fixed `x`, an x in 16..240-w; `front` ones also go in the front layer (over the wizard). A prop never covers the walk band (WALK_BAND) unless it is `front`.
// Road floors and props only fit a leg that runs ALONG the road: the pictures are built on the road scenes (road at rows 68-92). Any other leg of the
// region keeps the placeholder floors (its own scenes) and no props. `roadNodes` = the points a road leg joins (both ends of a leg must be in it).
export const roadNodes = { la_Pradera: ['la_Pradera7', 'la_Pradera8', 'la_Pradera9', 'la_Pradera15'] };      // to confirm with the author: the stages whose scenes show the road
export const floors = { la_Pradera: [1, 2, 3, 4].map((n) => `pradera_floor_${n}`) };
const P = (name, w, h, y, front = false) => ({ art: `pradera_prop_${name}`, w, h, y, front });
export const props = {
    la_Pradera: [
        P('tree_apple', 32, 30, 37), P('tree_small', 12, 14, 53), P('bush', 26, 19, 48), P('signpost', 15, 14, 53), P('fence', 38, 15, 51),
        P('rock', 13, 8, 59), P('flowers', 13, 8, 59), P('tuft', 21, 20, 47), P('puddle', 32, 11, 55), P('log', 13, 6, 61), P('stump', 6, 5, 62),
        P('front_grass_tall', 17, 16, 80, true), P('front_grass_wide', 36, 12, 84, true), P('front_branch', 32, 11, 85, true), P('front_bush', 26, 11, 85, true),
    ],
};
export const propsPerScene = 2;

// Regions that never get filling scenes for now (the Tower has its own walks, doors and stairs; the Castle waits).
export const noFilling = new Set(['la_Torre', 'el_Castillo']);

// The strip of the scene the wizard walks along (art px, top and bottom of the scene's 96 rows): the road, rows 68-92 in the Prairie scenes; no ordinary prop may cover it.
export const WALK_BAND = { top: 68, bottom: 92 };
