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
export const floors = { la_Pradera: { road: n4('floor'), off: n4('floor_off') } };   // the other regions are added below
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

// The other regions (the artist's sets in img/places/filling/<region>/, same shape as the Prairie's): road and off-road floors and props.
// A prop is [name, w, h, y, pool]: pool r = road legs only, o = off-road only, b = both; names starting `front_` also go in the front layer.
// Regions with no road legs marked yet keep their road sets ready for when the author marks some.
const region = (prefix, list) => ({
    floors: { road: [1, 2, 3, 4].map((n) => `${prefix}_floor_${n}`), off: [1, 2, 3, 4].map((n) => `${prefix}_floor_off_${n}`) },
    props: ['road', 'off'].reduce((out, kind) => ({ ...out, [kind]: list.filter((p) => p[4] === 'b' || p[4] === kind[0])
        .map(([name, w, h, y]) => ({ art: `${prefix}_prop_${name}`, w, h, y, front: name.startsWith('front_') })) }), {}),
});
const others = {
    el_Bosque: region('bosque', [['tree', 17, 26, 41, 'b'], ['bush', 26, 19, 48, 'b'], ['stump', 6, 5, 62, 'b'], ['log', 13, 4, 63, 'b'], ['rock', 13, 8, 59, 'b'], ['flowers', 13, 8, 59, 'b'], ['mushrooms', 29, 30, 37, 'b'], ['mushrooms_brown', 29, 30, 37, 'b'], ['sapling', 8, 12, 55, 'b'], ['fern', 15, 8, 59, 'b'], ['signpost', 15, 14, 53, 'r'], ['front_grass_tall', 17, 16, 80, 'b'], ['front_branch', 30, 11, 85, 'b'], ['front_fern', 15, 8, 88, 'b'], ['front_bush', 24, 11, 85, 'b']]),
    el_Desierto: region('desierto', [['cactus', 17, 22, 45, 'b'], ['cactus_b', 16, 20, 47, 'b'], ['skeleton', 28, 16, 51, 'b'], ['skull_pile', 28, 23, 44, 'b'], ['oasis', 50, 21, 46, 'b'], ['tumbleweed', 12, 9, 58, 'b'], ['bones', 17, 9, 58, 'b'], ['rock', 13, 8, 59, 'b'], ['pebbles', 14, 7, 60, 'r'], ['front_skull', 9, 9, 87, 'b'], ['front_tumbleweed', 12, 9, 87, 'b'], ['front_bones', 17, 9, 87, 'b']]),
    las_Dunas: region('dunas', [['signpost', 15, 23, 44, 'r'], ['skeleton', 21, 15, 52, 'b'], ['cactus', 17, 22, 45, 'b'], ['skull_pile', 28, 23, 44, 'b'], ['tumbleweed', 12, 9, 58, 'b'], ['bones', 17, 9, 58, 'b'], ['rock', 13, 8, 59, 'b'], ['pebbles', 14, 7, 60, 'b'], ['front_skull', 9, 9, 87, 'b'], ['front_tumbleweed', 12, 9, 87, 'b'], ['front_pebbles', 14, 7, 89, 'b']]),
    el_Pantano: region('pantano', [['twigs', 12, 8, 59, 'b'], ['puddle', 32, 11, 56, 'b'], ['mushrooms_orange', 31, 20, 47, 'b'], ['mushrooms_pink', 27, 28, 39, 'b'], ['willow', 20, 18, 49, 'b'], ['mushrooms', 29, 30, 37, 'b'], ['stump', 6, 5, 62, 'b'], ['log', 13, 4, 63, 'b'], ['reeds', 15, 11, 56, 'b'], ['front_reeds', 15, 11, 85, 'b'], ['front_grass_tall', 17, 16, 80, 'b'], ['front_branch', 30, 11, 85, 'b'], ['front_mushrooms', 16, 13, 83, 'b']]),
    la_Tundra: region('tundra', [['pine', 46, 60, 7, 'b'], ['pine_snow', 46, 60, 7, 'b'], ['dead_tree', 31, 62, 5, 'b'], ['pine_blue', 46, 60, 7, 'b'], ['snow_mound', 49, 27, 40, 'b'], ['pines_small', 41, 40, 27, 'b'], ['rock', 13, 8, 59, 'b'], ['ice', 10, 7, 60, 'b'], ['signpost', 15, 14, 53, 'r'], ['front_rock', 13, 8, 88, 'b'], ['front_twigs', 12, 8, 88, 'b'], ['front_snow_tuft', 14, 5, 91, 'b']]),
    el_Poblado: region('poblado', [['plant', 22, 27, 40, 'b'], ['cart', 32, 25, 42, 'b'], ['sack_barrel', 26, 27, 40, 'b'], ['sack_bucket', 32, 22, 45, 'b'], ['scarecrow', 26, 29, 38, 'o'], ['fence', 38, 15, 52, 'r'], ['crates', 22, 22, 45, 'b'], ['well', 18, 17, 50, 'b'], ['hay_bale', 18, 13, 54, 'b'], ['woodpile', 19, 11, 56, 'b'], ['trough', 20, 9, 58, 'b'], ['hens', 19, 10, 57, 'o'], ['front_grass_wide', 36, 12, 84, 'b'], ['front_crate', 12, 12, 84, 'b'], ['front_sacks', 13, 9, 87, 'b'], ['front_straw', 15, 6, 90, 'b']]),
    la_Ciudad: region('ciudad', [['lamp_post', 10, 26, 41, 'b'], ['barrel', 13, 18, 49, 'b'], ['signpost', 32, 30, 37, 'r'], ['cart', 32, 25, 42, 'b'], ['sacks', 26, 27, 40, 'b'], ['crates', 22, 22, 45, 'b'], ['bench', 20, 12, 55, 'b'], ['flower_box', 16, 9, 58, 'b'], ['well', 18, 17, 50, 'b'], ['front_bollard', 6, 12, 84, 'b'], ['front_crate', 12, 12, 84, 'b'], ['front_sacks', 13, 9, 87, 'b'], ['front_wheel', 11, 7, 89, 'b']]),
    la_playa: region('playa', [['palm', 20, 22, 45, 'b'], ['palm_b', 20, 22, 45, 'b'], ['boat', 20, 8, 59, 'b'], ['driftwood', 13, 4, 63, 'b'], ['starfish', 7, 7, 60, 'b'], ['shell', 7, 5, 62, 'b'], ['rock', 13, 8, 59, 'b'], ['pebbles', 14, 7, 60, 'b'], ['sandcastle', 13, 8, 59, 'o'], ['front_grass_wide', 36, 12, 84, 'b'], ['front_shells', 16, 5, 91, 'b'], ['front_starfish', 7, 7, 89, 'b']]),
    el_Duenon: region('duenon', [['candles', 25, 31, 36, 'b'], ['candles_b', 29, 30, 37, 'b'], ['skeleton_pile', 40, 44, 23, 'b'], ['bones', 17, 9, 58, 'b'], ['skull', 9, 9, 58, 'b'], ['skulls', 18, 9, 58, 'b'], ['flesh_spikes', 19, 9, 58, 'b'], ['pebbles', 14, 7, 60, 'b'], ['front_skull', 9, 9, 87, 'b'], ['front_bones', 17, 9, 87, 'b'], ['front_flesh_spikes', 19, 9, 87, 'b']]),
    el_Volcan: region('volcan', [['lava_pool', 45, 22, 45, 'b'], ['rock_spire', 10, 12, 55, 'b'], ['steam_vent', 11, 8, 59, 'b'], ['lava_crack', 13, 7, 60, 'b'], ['rock', 13, 8, 59, 'b'], ['rocks', 14, 7, 60, 'b'], ['obsidian', 7, 5, 62, 'b'], ['skull', 9, 9, 58, 'b'], ['front_rock', 13, 8, 88, 'b'], ['front_lava_crack', 13, 7, 89, 'b'], ['front_obsidian', 7, 5, 91, 'b']]),
    la_Cueva: region('cueva', [['stalagmites', 28, 29, 38, 'b'], ['stalagmites_b', 28, 28, 39, 'b'], ['stalagmites_c', 28, 30, 37, 'b'], ['crystals_blue', 32, 33, 34, 'b'], ['crystals_green', 70, 43, 24, 'b'], ['pool', 69, 13, 54, 'b'], ['mushrooms', 30, 31, 36, 'b'], ['rock', 13, 8, 59, 'b'], ['pebbles', 14, 7, 60, 'b'], ['bones', 17, 9, 58, 'b'], ['front_stalagmite', 28, 16, 80, 'b'], ['front_pebbles', 14, 7, 89, 'b'], ['front_rock', 13, 8, 88, 'b']]),
    la_Gruta: region('gruta', [['stalagmites', 30, 31, 36, 'b'], ['skeleton', 21, 15, 52, 'b'], ['skeleton_lying', 29, 16, 51, 'b'], ['bone_pile', 37, 44, 23, 'b'], ['tusks', 33, 47, 20, 'b'], ['skull', 9, 9, 58, 'b'], ['rock', 13, 8, 59, 'b'], ['pebbles', 14, 7, 60, 'b'], ['front_skull', 9, 9, 87, 'b'], ['front_bones', 17, 9, 87, 'b'], ['front_pebbles', 14, 7, 89, 'b']]),
    la_Mina: region('mina', [['crystal_red', 19, 17, 50, 'b'], ['crystal_blue', 19, 19, 48, 'b'], ['crystal_green', 19, 17, 50, 'b'], ['lantern', 17, 25, 42, 'b'], ['ore_cart', 18, 9, 58, 'r'], ['crates', 22, 22, 45, 'b'], ['barrel', 13, 18, 49, 'b'], ['pickaxe', 9, 7, 60, 'b'], ['rock', 13, 8, 59, 'b'], ['ore', 14, 7, 60, 'b'], ['front_pebbles', 14, 7, 89, 'b'], ['front_crystal_blue', 19, 16, 80, 'b'], ['front_ore', 14, 7, 89, 'b']]),
    el_Heidan: region('heidan', [['pillar', 11, 24, 43, 'b'], ['wheat', 26, 29, 38, 'b'], ['crystals', 27, 18, 49, 'b'], ['chest', 23, 27, 40, 'o'], ['shovel', 30, 18, 49, 'b'], ['pillar_broken', 11, 12, 55, 'b'], ['cloud_puff', 15, 6, 61, 'b'], ['front_cloud_puff', 15, 6, 90, 'b'], ['front_pillar_stub', 11, 12, 84, 'b'], ['front_cloud_wisp', 22, 6, 90, 'b']]),
};
for (const [zone, r] of Object.entries(others)) { floors[zone] = r.floors; props[zone] = r.props; }
export const propsPerScene = 2;

// Regions that never get filling scenes for now (the Tower has its own walks, doors and stairs; the Castle waits).
export const noFilling = new Set(['la_Torre', 'el_Castillo']);

// The strip of the scene the wizard walks along (art px, top and bottom of the scene's 96 rows): the road, rows 68-92 in the Prairie scenes; no ordinary prop may cover it.
export const WALK_BAND = { top: 68, bottom: 92 };
