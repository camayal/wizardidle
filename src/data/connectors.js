// Wizard Idle - connector points that are crossed as scenes on a trip (img/places/connectors/).
import { zones } from './zones.js';
// Bridge scenes are listed in the order they were drawn, west to east: going east to west the wizard sees
// them the other way round, walking right to left. Stairs rise to the right as drawn, so going up he walks
// right (base, mid, top) and going down he walks left (top, mid, base). A cave or mine mouth keeps the
// left to right walk: he stops at its opening, the scene fades into its twin, and he walks on from the
// opening there (docs/dev-notes.md, connectors as scenes).
export const connectorScenes = {
    bridge_south: ["bridge_south_west", "bridge_south_east"],
    bridge_spring: ["bridge_spring_west", "bridge_spring_east"],
    bridge_swamp: ["bridge_swamp_west", "bridge_swamp_east"],
};

// Bridges whose art has a known zone on its left (the swamp bridge: Prairie on the left, Swamp on the right, as on the map): going
// from that zone he walks left to right, from the other one right to left. The swamp stages sit west of the bridge point on the map,
// so the position test would send both ways east; this line fixes it. Other bridges follow the side he stands on.
export const bridgeLeftZone = { bridge_swamp: "la_Pradera" };

// Border scenes: a static scene joining two regions, no special rules but he can walk it either way. Drawn with the
// zone on its left and the zone on its right; going the other way he walks right to left over the same art.
// point -> { left: zone on the left, scene }.
export const borderScenes = {
    border_gruta_duenon: { left: "la_Gruta", scene: "border_gruta_duenon" },
    border_pradera_pantano: { left: "la_Pradera", scene: "border_pradera_pantano" },      // the Prairie's west edge
    border_pantano_pradera: { left: "el_Pantano", scene: "border_pantano_pradera" },      // the Prairie's east edge
    border_pradera_dunas: { left: "la_Pradera", scene: "border_pradera_dunas" },          // north and south on the map
    border_bosque_tundra: { left: "el_Bosque", scene: "border_bosque_tundra" },      // Forest on the left, Tundra on the right (the other way he sees it mirrored)
    // Slots waiting for art and for the travel console (author, 2026-12-08); not on the travel graph yet.
    border_desierto_pradera: { left: "el_Desierto", scene: "border_desierto_pradera" },
    border_pantano_tundra: { left: "el_Pantano", scene: "border_pantano_tundra" },
    border_pradera_tundra: { left: "la_Pradera", scene: "border_pradera_tundra" },        // a ROAD: the only way from the Prairie to the tower
    border_torre_tundra: { left: "la_Torre", scene: "border_torre_tundra" },
    border_cueva_mina_w: { left: "la_Cueva", scene: "border_cueva_mina_w" },
    border_cueva_mina_e: { left: "la_Cueva", scene: "border_cueva_mina_e" },
};

// The ground end of each stairs (the point on the Heidan cloud, the other end, only passes the trip on):
// its three scenes bottom to top, and the point at the top.
export const stairScenes = {
    stairs: { top: "stairs_above", scenes: ["stairs_s_base", "stairs_s_mid", "stairs_s_top"] },
    stairs_n_ground: { top: "stairs_N", scenes: ["stairs_n_base", "stairs_n_mid", "stairs_n_top"] },
    // The Castle's two climbs to the tower tops (points on the castle floor maps, graph layers cg and ct1). The watchtower is twice as high as the
    // defence towers, so its climb crosses the same stair picture twice (el_castillo_escalera_cima is an alias of el_castillo_escalera_este in
    // media.js, so each crossing is a step of its own); the east stair to the SE defence top crosses it once. Linked in the travel console.
    stairs_castillo_atalaya: { top: "stairs_castillo_atalaya_top", scenes: ["el_castillo_escalera_cima", "el_castillo_escalera_cima"] },
    stairs_castillo_este: { top: "stairs_castillo_este_top", scenes: ["el_castillo_escalera_este"] },
};
export const castleStair = (point) => String(point).startsWith("stairs_castillo");      // within the castle a stair is a crossing, like the Tower's

// The pier is a dead end (the future fishing place): he walks out to its end, stops there, and walks back
// the way he came, right to left. One trip of steps for render.walkAcross; the stop is in ms.
export const PIER_STAY_MS = 3000, PIER_STOP = 100;
export const pierSteps = [
    { scene: "pier_land", dir: 1 },
    { scene: "pier_end", dir: 1, end: PIER_STOP, pause: PIER_STAY_MS },
    { scene: "pier_end", dir: -1, start: PIER_STOP },
    { scene: "pier_land", dir: -1 },
];

// Centre of each mouth's opening in its scene, in scene pixels (read off the art, art px of the scene's lower 64 rows).
export const mouthDoors = {
    mouth_tundra_volcan: 150, mouth_tundra_volcan_under: 169,
    mouth_pantano_cueva: 157, mouth_pantano_cueva_under: 171,
    mouth_pantano_cisterna: 156, mouth_pantano_cisterna_under: 128,      // the secret sewer into the Tower's Cistern (data/secretRoutes.js): the swamp side (closed or open gate picture by level, media.js) and a copy of the Cistern's art, no door drawn so he steps in at the middle
    mouth_desierto_mina: 138, mouth_desierto_mina_under: 166,
    "mouth_playa-pradera_mina": 171, "mouth_playa-pradera_mina_under": 166,
    mouth_pradera_cueva: 165, mouth_pradera_cueva_under: 171,
    mouth_dunas_mina: 152, mouth_dunas_mina_under: 166,
    "mouth_dunas-pradera_gruta": 170, "mouth_dunas-pradera_gruta_under": 170,      // the big canyon entrance into the Grotto (a front overlay each: he steps in behind the boulders)
    mouth_duenon_cueva: 140, mouth_duenon_cueva_under: 171,
    mouth_gruta_cueva: 160, mouth_gruta_cueva_under: 160,      // Grotto side (ground map, la_Gruta3) and Cave side (underground map, la_Cueva2): the crack
    mouth_tundra_hielo: 180, mouth_tundra_hielo_under: 28,      // the ice cave: outside (a hill with an icy arch) and inside (la_tundra6's art, only the right half of its arch shows, so the door is near its left edge)
    mouth_volcan_mina: 112, mouth_volcan_mina_under: 181,      // the lava chamber (el_Volcan4 art) and the mine side (la_Mina2's doorway, a copy of its art): both underground
    ladder_cueva4_mina2_cave: 150, ladder_cueva4_mina2_mine: 122,      // the ladder and the floor shaft
};
// The castle gate: a connector pair, outside (road, moat and drawbridge) and inside (steps and braziers); the gate arch is centred in both (art px of the lower 64 rows).
// Art and registry only: not on the travel graph yet (which castle stages are outside and inside is the author's call).
export const gateDoors = { gate_castillo: 128, gate_castillo_in: 128, gate_la_torre: 128, gate_la_torre_in: 128 };      // the Tower's gate pair (art in place, arch near the middle: check the x)
// A stage that is shown as a connector scene when he arrives from another zone (once he has seen it the first time): the Tower's exterior stage
// opens on the gate, outside. The exterior picture itself shows on the first visit (with the pan) and when he loads a game standing there.
export const arrivalScene = { la_Torre1: "gate_la_torre" };
// The Tower's floors are joined by the stair: when he decides to change floor he walks to the door of the floor's stair room (not through the whole
// room to the right edge), the scene fades, he crosses the floor's stair scene (la_torre_escalera_<floor>) and fades into the other floor's stair room.
// Floors from lowest to highest (the suffix of the stair points of the travel graph).
const STAIR_FLOORS = ['b2', 'b1', 'g', '1', '2', '3', '4', '5', '6', 'cima'];
export const towerStairFloor = (point) => { const m = /^la_torre_escalera_(.+)$/.exec(point); return m ? STAIR_FLOORS.indexOf(m[1]) : -1; };
export const STAIR_DOOR = 200;      // provisional: the door of every stair room (art px, near its right side) until each room's door is drawn
export const stairDoors = {};       // stage -> door x of that stair room, when it differs from STAIR_DOOR
export const STAIR_MID = 80;      // the stair scene fades out in its middle (his offset when he stands at the centre of the scene), going up or down
// A dead-end room (a room with one way in): he walks in left to right to `stop`, stays `stay` ms like at the pier's end, and leaves the way he came, right to left,
// into the next scene from its right edge. stage -> { stop: his offset, stay: ms }.
export const deadEnds = { la_Torre31: { stop: 100, stay: 3000 } };      // la_torre_calabozos2
// The Prairie crossroads (la_Pradera9, the road to the City and Town with the Tower far off): going to the Tundra, the Tower or the Volcano he walks to the
// middle of the road and the scene fades, like a gate (never to the far edge); coming from them he appears at the middle and walks on to his place.
// stage -> { hub: the zones on the far side, mid: his door x as a fallback when the scene marks no exit for that zone (Modes > Hotspots) }.
export const crossroadsStages = { la_Pradera9: { hub: ["la_Tundra", "la_Torre", "el_Volcan"], mid: 155 } };
export const DOOR_STOP = 48;     // the wizard's offset is the door minus this to stand in front of it

// Every connector scene as a scene of its own (the registry the map, the console and the tools read):
// scene (lower case) -> { point: the connector's name in the travel graph, label, n: place in its trip, of: scenes in the trip }.
// A connector joins two zones and is usually several scenes; "point" says where it sits on the map.
const SCENE_INFO = {};
const addScenes = (point, label, scenes) => scenes.forEach((s, i) =>
    { SCENE_INFO[s.toLowerCase()] = { point, label, n: i + 1, of: scenes.length }; });
for (const [c, scenes] of Object.entries(connectorScenes)) addScenes(c, `the ${c.replace("bridge_", "")} bridge`, scenes);
for (const [c, s] of Object.entries(stairScenes)) addScenes(c, castleStair(c) ? "the castle stair" : "the Heidan stairs", s.scenes);
addScenes("gate_castillo", "the castle gate, outside", ["gate_castillo"]);
addScenes("gate_castillo_in", "the castle gate, inside", ["gate_castillo_in"]);
addScenes("gate_la_torre", "the Tower gate, outside", ["gate_la_torre"]);
addScenes("gate_la_torre_in", "the Tower gate, inside", ["gate_la_torre_in"]);
addScenes("pier", "the pier", ["pier_land", "pier_end"]);
addScenes("ladder_cueva4_mina2", "the ladder between the cave and the mine", ["ladder_cueva4_mina2_cave", "ladder_cueva4_mina2_mine"]);
// A mouth's name is mouth_<outside zone(s)>_<inside zone> in the Spanish short names (pantano, cueva...): the label says them in English.
const zoneEnglish = (short) => { const k = Object.keys(zones).find((z) => z.toLowerCase().replace(/^(el|la|las)_/, "") === short); return k ? zones[k].name : ({ hielo: "the ice cave" })[short] || short; };
// A border's name is border_<left zone>_<right zone>[_w|_e] (Spanish short names, art with the left zone on its left).
for (const [b, d] of Object.entries(borderScenes)) {
    const [l, r] = b.replace("border_", "").split("_");
    addScenes(b, `the border between ${zoneEnglish(l)} and ${zoneEnglish(r)}`, [d.scene]);
}
const mouthLabel = (m) => { const [out, inside] = m.replace("mouth_", "").split("_"); return `the mouth from ${out.split("-").map(zoneEnglish).join(" / ")} to ${zoneEnglish(inside)}`; };
for (const m of Object.keys(mouthDoors).filter((k) => k.startsWith("mouth_") && !k.endsWith("_under"))) {
    addScenes(m, mouthLabel(m), [m]);
    addScenes(`${m}_under`, `${mouthLabel(m)}, inside`, [`${m}_under`]);
}
// The scenes of a connector point, in trip order (a mouth point has its twin inside as the second one).
export const connectorScenesOf = (point) => {
    const own = Object.entries(SCENE_INFO).filter(([, v]) => v.point === point).sort((a, b) => a[1].n - b[1].n).map(([k]) => k);
    return own.length && !own[0].endsWith("_under") && SCENE_INFO[`${own[0]}_under`] ? [...own, `${own[0]}_under`] : own;
};
export const connectorSceneInfo = (scene) => SCENE_INFO[String(scene).toLowerCase()];
export const connectorSceneNames = () => Object.keys(SCENE_INFO);

// Where the wizard's head sits, as a share of the scene (row 28 of 256 everywhere; row 24 in the connector scenes, whose overlays were drawn for the raised walk line).
export const headLevelShare = (scene) => connectorSceneInfo(scene) ? 0.09375 : 0.109375;
