// Wizard Idle - the Tower's floor maps (docs/plans/TOWER.md). Each floor has a 250 x 250 map picture (img/ui/tower_map_<id>.png, no
// text on it: the names are drawn over it by ui/towerMap.js). All positions are in map pixels of that picture, like the world maps.
// `y` is where the floor's square sits in the floor column on the right of every picture (x 232), for the click targets.
// Labels: [text, x, y]. ROOM_AT: the scene's place on a floor (the wizard's marker), until the Tower graph (dev tool, floor layers
// f7 ... fb2) gives every room its own point: then pointSpot() takes over and this table can go.
export const FLOORS = [
    { id: '7', name: 'Floor 7', y: 82, labels: [['Bedchamber', 79, 75], ['Observatory', 155, 75], ['Trophy hall', 178, 144], ['Study', 56, 144], ['Map room', 117, 187]] },
    { id: '6', name: 'Floor 6', y: 93, labels: [['Throne room', 118, 72], ['Portal room', 120, 186]] },
    { id: '5', name: 'Floor 5', y: 104, labels: [['Council chamber', 119, 69], ['Greenhouse', 55, 130], ["Seers' chamber", 186, 130], ['Grand library', 118, 192]] },
    { id: '4', name: 'Floor 4', y: 115, labels: [['Treasury', 89, 78], ['Hall of a\nHundred\nGods', 183, 131], ['Altar room', 87, 184]] },
    { id: '3', name: 'Floor 3', y: 126, labels: [['Lecture hall', 120, 70], ['Pentagram study', 59, 131], ["Scribes' study", 182, 130], ['Library', 119, 192]] },
    { id: '2', name: 'Floor 2', y: 137, labels: [['Infirmary', 88, 78], ['Duelling hall', 184, 131], ['Barracks', 89, 184]] },
    { id: '1', name: 'Floor 1', y: 148, labels: [["Petitioners' hall", 117, 69], ['Statue hall', 58, 131], ['Dining hall', 183, 131], ['Kitchen', 119, 192]] },
    { id: 'G', name: 'Ground floor', y: 159, labels: [['Entrance hall', 119, 81], ['Main door', 118, 187]] },
    { id: 'B1', name: 'Basement 1', y: 171, labels: [['Torture room', 156, 72], ["Jailer's post", 185, 128], ['Special cell', 160, 181], ['Ring of cells', 78, 186], ['Ring of cells', 70, 76]] },
    { id: 'B2', name: 'Basement 2', y: 184, labels: [['Cistern', 88, 77], ['Crypt', 184, 130], ['Vault', 87, 184]] },
];

export const floorOf = (id) => FLOORS.find((f) => f.id === id);
export const layerOfFloor = (id) => `f${String(id).toLowerCase()}`;       // the layer name in the travel graph: f7, fg, fb1
export const floorOfLayer = (layer) => FLOORS.find((f) => layerOfFloor(f.id) === layer);
export const mapFile = (id) => `tower_map_${String(id).toLowerCase()}`;

const R = (floor, x, y) => ({ floor, x, y });
// The Tower's rooms as stages: stage ids are zone + number everywhere in the code, so the rooms are la_Torre2, la_Torre3... (la_Torre1 is the
// exterior), in this order; the picture of each is named by its room (media.js reads TOWER_STAGE). The names are for humans (the dev tools, this
// file); the graph, zones.js and the code use the numbers. Add new rooms at the END so no number moves.
export const TOWER_ROOMS = ['la_torre_entrada', 'la_torre_vestibulo', 'la_torre_antesala', 'la_torre_cocina', 'la_torre_comedor', 'la_torre_estatua', 'la_torre_barracas', 'la_torre_duelo', 'la_torre_enfermeria', 'la_torre_aula', 'la_torre_galeria', 'la_torre_pentagrama', 'la_torre_scriptorium', 'la_torre_altar', 'la_torre_panteon', 'la_torre_tesoro', 'la_torre_biblioteca', 'la_torre_consejo', 'la_torre_herbolario', 'la_torre_videntes', 'la_torre_portales', 'la_torre_portales_sellado', 'la_torre_trono', 'la_torre_dormitorio', 'la_torre_estudio', 'la_torre_mapa', 'la_torre_telescopio', 'la_torre_trofeos', 'la_torre_calabozos', 'la_torre_calabozos2', 'la_torre_carcelero', 'la_torre_celdas', 'la_torre_tortura', 'la_torre_boveda', 'la_torre_cisterna', 'la_torre_cripta'];
export const TOWER_STAGE = Object.fromEntries(TOWER_ROOMS.map((room, i) => [room, `la_Torre${2 + i}`]));
export const ROOM_AT = {
    la_torre_entrada: R('G', 119, 81), la_torre_vestibulo: R('G', 118, 187),
    la_torre_antesala: R('1', 117, 69), la_torre_estatua: R('1', 58, 131), la_torre_comedor: R('1', 183, 131), la_torre_cocina: R('1', 119, 192),
    la_torre_enfermeria: R('2', 88, 78), la_torre_duelo: R('2', 184, 131), la_torre_barracas: R('2', 89, 184),
    la_torre_aula: R('3', 120, 70), la_torre_pentagrama: R('3', 59, 131), la_torre_scriptorium: R('3', 182, 130), la_torre_galeria: R('3', 119, 192),
    la_torre_tesoro: R('4', 89, 78), la_torre_panteon: R('4', 183, 131), la_torre_altar: R('4', 87, 184),
    la_torre_consejo: R('5', 119, 69), la_torre_herbolario: R('5', 55, 130), la_torre_videntes: R('5', 186, 130), la_torre_biblioteca: R('5', 118, 192),
    la_torre_trono: R('6', 118, 72), la_torre_portales: R('6', 120, 186), la_torre_portales_sellado: R('6', 120, 186),
    la_torre_escalera_cima: R('7', 117, 168), la_torre_estudio: R('7', 56, 144), la_torre_mapa: R('7', 117, 187), la_torre_dormitorio: R('7', 79, 75),
    la_torre_telescopio: R('7', 155, 75), la_torre_trofeos: R('7', 178, 144),
    la_torre_carcelero: R('B1', 185, 128), la_torre_calabozos: R('B1', 78, 186), la_torre_calabozos2: R('B1', 70, 76), la_torre_celdas: R('B1', 160, 181), la_torre_tortura: R('B1', 156, 72),
    la_torre_cripta: R('B2', 184, 130), la_torre_boveda: R('B2', 87, 184), la_torre_cisterna: R('B2', 88, 77),
};
// The portal room is one place with two looks: sealed at first, open once the story opens it. Both scenes are linked the same way in the
// travel graph (stages for la_torre_portales and la_torre_portales_sellado, both to the throne room), so the game only picks which one to show.
// The story is keyed by player level (story.js), so `lvl` is the wizard's level; the look flips at Chapter X (lvl 190), when the wizard takes
// control of the Tower. Whether the room can be reached at all is the lock below (it opens when Midas dies, 140).
export const PORTALS_OPEN_LVL = 190;
export function portalScene(lvl, openFrom = PORTALS_OPEN_LVL) {
    return TOWER_STAGE[lvl >= openFrom ? 'la_torre_portales' : 'la_torre_portales_sellado'];
}

// The story locks (docs/plans/TOWER.md, "What unlocks when"), by the wizard's level like the rest of the story. Levels that move the doors:
// 139 the staff drags him in (floors 4, 5 and the throne room open), 140 Midas dies (the portal room, floor 7 and B2 open), 149 the lynching
// (the mages shut floors 6 and 7: the stair stops at floor 5), 200 Chapter XI (floors 6 and 7 reopen). Floors G, 1, 2, 3 and B1 are always open.
export const TOWER_LOCKS = { climb: 139, midasDead: 140, shut: 149, reopen: 200 };
// The room a Tower stage id ("la_Torre24") stands for, or '' for the exterior and any other stage.
export const roomOfStage = (stage) => { const n = /^la_Torre(\d+)$/i.exec(stage); return n && Number(n[1]) >= 2 ? TOWER_ROOMS[n[1] - 2] || '' : ''; };
// True when the story keeps this stage shut at that level.
// `opened` (the main quest's flags, src/mainQuest.js): `towerUpper` opens floors 4 to 7 and the throne room, `towerB2` opens Basement 2, whatever the level.
// `sealUpper` (the main quest is running, travelGraph.js): floors 4 to 7 and the throne room stay shut until `towerUpper` (Chapter VII), whatever his level (MAIN_QUEST.md Decision 35).
export function towerLocked(stage, lvl, opened = {}, sealUpper = false) {
    const room = roomOfStage(stage);
    if (!room) return false;
    const L = TOWER_LOCKS, floor = ROOM_AT[room].floor;
    if (opened.towerB2 && floor === 'B2') return false;
    if (opened.towerUpper && ['4', '5', '6', '7'].includes(floor) || opened.towerUpper && room === 'la_torre_trono') return false;
    if (sealUpper && (['4', '5', '6', '7'].includes(floor) || room === 'la_torre_trono')) return true;
    if ((floor === '6' || floor === '7') && lvl >= L.shut && lvl < L.reopen) return true;      // the mages close the top
    if (floor === '4' || floor === '5' || room === 'la_torre_trono') return lvl < L.climb;
    if (floor === '6' || floor === '7' || floor === 'B2') return lvl < L.midasDead;      // the portal room, the king's room, what they hid
    return false;
}
// The scene and the map marker are looked up by stage id (lowercase), so every room is also listed under its number.
for (const [room, stage] of Object.entries(TOWER_STAGE)) if (ROOM_AT[room]) ROOM_AT[stage.toLowerCase()] = ROOM_AT[room];
// The stair scene of every floor: the same picture (la_torre_escalera, media.js FILE_OF) in the centre of each map; f7 has its own landing
// (escalera_cima); B2 has its own picture because the stair does not go below it.
for (const f of ['G', '1', '2', '3', '4', '5', '6', 'B1', 'B2']) ROOM_AT[`la_torre_escalera_${f.toLowerCase()}`] = R(f, 125, 125);
// The five numbered stages of the Tower are these rooms (their pictures: media.js FILE_OF).
ROOM_AT.la_torre6 = ROOM_AT.la_torre_mapa;
