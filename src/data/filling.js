// Wizard Idle - filling scenes (docs/plans/SCENES.md): the scenes shown between two nodes of the travel graph, so a trip has length.
// Made on the fly for whatever region the leg is in (the region of the stage at its end), composed from parts picked by the wizard's seed.
//
// Floors: `floors[zone].road` / `.off` = art names of the full 256x96 floors (img/places/filling/<zone>/) for a leg along the road and for any other leg;
//         a region (or a kind) without them uses its own scenes as placeholders. A floor may be mirrored; the floors of a region share their edge columns
//         so any two join (the road ones also differ from the off-road ones only in the road rows).
// Props: `props[zone].road` / `.off` = [{ art, y, h, w, front, x? }] pictures laid over the floor, the seed picks `propsPerScene` of them and, unless the prop
//        has a fixed `x`, an x in 16..240-w; `front` ones also go in the front layer (over the wizard). A prop never covers the walk band (WALK_BAND) unless it is `front`.
// A leg is a road leg when the author marks it in Modes > Travel (travel.json `roads`): the road pictures are built on the road scenes (road at rows 68-92).
const n4 = (name) => [1, 2, 3, 4].map((n) => `pradera_${name}_${n}`);
export const floors = { la_Pradera: { road: n4('floor'), off: n4('floor_off') } };
const P = (name, w, h, y, front = false) => ({ art: `pradera_prop_${name}`, w, h, y, front });
const front = [P('front_grass_tall', 17, 16, 80, true), P('front_grass_wide', 36, 12, 84, true), P('front_branch', 32, 11, 85, true), P('front_bush', 26, 11, 85, true)];
const meadow = [P('tree_apple', 32, 30, 37), P('tree_small', 12, 14, 53), P('bush', 26, 19, 48), P('rock', 13, 8, 59), P('flowers', 13, 8, 59), P('tuft', 21, 20, 47),
    P('log', 13, 6, 61), P('stump', 6, 5, 62)];
export const props = {
    la_Pradera: {
        road: [...meadow, P('signpost', 15, 14, 53), P('fence', 38, 15, 51), P('puddle', 32, 11, 55), ...front],
        off: [...meadow, P('rocks', 20, 10, 56), P('shrub', 18, 9, 57), P('sapling', 9, 12, 54), P('tall_flowers', 14, 9, 58), ...front],      // no signpost or fence in open meadow
    },
};
export const propsPerScene = 2;

// Regions that never get filling scenes for now (the Tower has its own walks, doors and stairs; the Castle waits).
export const noFilling = new Set(['la_Torre', 'el_Castillo']);

// The strip of the scene the wizard walks along (art px, top and bottom of the scene's 96 rows): the road, rows 68-92 in the Prairie scenes; no ordinary prop may cover it.
export const WALK_BAND = { top: 68, bottom: 92 };
