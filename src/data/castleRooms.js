// Wizard Idle - the Castle's rooms as stages (art: img/places/el_castillo/, maps and links: wizardidle-review/ui/castle_maps/castle_maps_labels.md).
// Like the Tower (data/towerFloors.js): stage ids are zone + number everywhere in the code, so the new rooms are el_Castillo6, el_Castillo7...
// (el_Castillo1 to 5 keep their old pictures: back yard, storage room, great hall, kitchen, patio); the picture of each is named by its room
// (media.js reads CASTLE_STAGE). Add new rooms at the END so no number moves.
export const CASTLE_ROOMS = ['el_castillo_cuartel', 'el_castillo_trasera', 'el_castillo_escalera', 'el_castillo_celdas', 'el_castillo_atalaya',
    'el_castillo_adarve_n', 'el_castillo_adarve_e', 'el_castillo_adarve_s', 'el_castillo_adarve_w'];
export const CASTLE_STAGE = Object.fromEntries(CASTLE_ROOMS.map((room, i) => [room, `el_Castillo${6 + i}`]));
// True for a castle room that is not one of the five old stages: a way into the castle never ends in these, and they never leave the zone.
export const isCastleRoom = (stage) => { const n = /^el_Castillo(\d+)$/i.exec(stage); return !!n && Number(n[1]) >= 6; };
