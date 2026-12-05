// Wizard Idle - the Castle's three floor maps (img/ui/castle_map_<id>.png, 250 x 250, no text on the picture, diagonal like the world map).
// Like the Tower's floors (data/towerFloors.js) each floor is a layer of the travel graph (cg, cb1, ct1) where every room is a point the
// author moves in the travel console (Modes > Travel > Castle...). Labels: [text, x, y] in map pixels; `y` is where the floor's square sits
// in the floor column (x 232). The map scroll does not show these floors yet (towerMap.js is the Tower's); for now they are for the console.
export const CASTLE_FLOORS = [
    { id: 't1', name: 'Tower tops', y: 108, labels: [['Watchtower', 40, 107], ['North wall walk', 86, 80], ['East wall walk', 158, 96], ['South wall walk', 142, 168],
        ['West wall walk', 70, 152], ['NE top', 131, 50], ['SE top', 188, 141], ['SW top', 97, 198]] },
    { id: 'g', name: 'Castle ground floor', y: 119, labels: [['Front gate', 166, 193], ['Gatehouse', 152, 170], ['Guardroom', 117, 175], ['Patio', 120, 134],
        ['Back yard', 100, 105], ['Back gate', 85, 88], ['Kitchen', 65, 131], ['Chapel', 87, 167], ['Great hall', 152, 100], ['Stair hall', 48, 109],
        ['Grain store', 131, 50], ['Woodshed', 97, 198], ['Arms store', 168, 143], ['East stair', 188, 141]] },
    { id: 'b1', name: 'Castle basement', y: 133, labels: [['Storage room', 114, 124], ['Prison', 162, 110], ['Torture room', 109, 71], ['Barracks', 89, 175],
        ['Lavatory', 73, 149], ['Grim vault', 73, 93], ['Stair hall', 51, 109]] },
];
export const castleLayerOfFloor = (id) => `c${id}`;                               // the layer in the travel graph: ct1, cg, cb1
export const castleFloorOfLayer = (layer) => CASTLE_FLOORS.find((f) => castleLayerOfFloor(f.id) === layer);
export const castleMapFile = (id) => `castle_map_${id}`;
