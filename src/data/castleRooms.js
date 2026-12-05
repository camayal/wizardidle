// Wizard Idle - the Castle's rooms as stages (art: img/places/el_castillo/; maps, floors and links: wizardidle-review/ui/castle_maps/castle_maps_labels.md).
// Like the Tower (data/towerFloors.js): stage ids are zone + number everywhere in the code, so the new rooms are el_Castillo6, el_Castillo7...
// (el_Castillo1 to 5 keep their old pictures: back yard, storage room, great hall, kitchen, patio); the picture of each is named by its room
// (media.js reads CASTLE_STAGE_PICTURE). Add new rooms at the END so no number moves. A picture may serve two stages (none does now: the basement stair hall, el_Castillo24, has its own picture, the stair ends there).
// The east stair (el_castillo_escalera_este) and the climb to the watchtower are connector scenes, not rooms (data/connectors.js, stairScenes).
export const CASTLE_ROOMS = ['el_castillo_cuartel', 'el_castillo_trasera', 'el_castillo_escalera', 'el_castillo_celdas', 'el_castillo_atalaya',
    'el_castillo_adarve_n', 'el_castillo_adarve_e', 'el_castillo_adarve_s', 'el_castillo_adarve_w',
    'el_castillo_almacen_ne', 'el_castillo_almacen_sw', 'el_castillo_armeria', 'el_castillo_tortura', 'el_castillo_barracas', 'el_castillo_letrinas',
    'el_castillo_torre_ne', 'el_castillo_torre_se', 'el_castillo_torre_sw', 'el_castillo_escalera_b1', 'el_castillo_altar', 'el_castillo_estatua'];
export const CASTLE_STAGE_PICTURE = Object.fromEntries(CASTLE_ROOMS.map((room, i) => [`el_Castillo${6 + i}`, room]));
// True for a castle room that is not one of the five old stages: a way into the castle never ends in these, and they never leave the zone.
export const isCastleRoom = (stage) => { const n = /^el_Castillo(\d+)$/i.exec(stage); return !!n && Number(n[1]) >= 6; };
// The chapel (el_Castillo25) and the grim vault (el_Castillo26) are ordinary scenes here; the shrine and statue events still use their own places (el_Castillo_altar, el_Castillo_estatua).
// The old five, for the floor lists below.
export const CASTLE_OLD = { el_Castillo1: 'Back yard', el_Castillo2: 'Storage room', el_Castillo3: 'Great hall', el_Castillo4: 'Kitchen', el_Castillo5: 'Patio' };
