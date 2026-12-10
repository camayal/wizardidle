// Wizard Idle - things he has discovered, drawn on the world map (state.marks, a list of keys, kept for good).
// A kind of mark is one entry of KINDS: `owns(key)` says which keys it handles and `resolve(key)` gives where it stands (a graph point)
// and the pictures to stack there, bottom first. A picture is {art, w, h, dx, dy}: art() name, size in map px (the map is 250 px wide),
// and where its bottom centre sits from the spot, in map px (dy negative = above); `twinkle` fades it in and out. A picture can change with the game (an awake portal
// adds its flash), so resolve() is asked every time the map is drawn. To add a new object to the map: push its key into state.marks
// (see secretRoutes.js discover) and add a kind here; nothing else needs to change (ui/scrolls.js drawMapMarks draws whatever this gives).

import { config } from './config.js';
import { SECRET_ROUTES } from './data/secretRoutes.js';
import { portalOn } from './secretRoutes.js';
import { campStage } from './caravanCamp.js';

const TOWER = { art: 'map_mark_tower', w: 7, h: 10, dx: 0.5, dy: 1 };
const CABIN = { art: 'map_mark_cabin', w: 7, h: 10, dx: 0.5, dy: 1 };
// the caravan's camp, the shaman's hut and the old shelter (approved 2026-12-10): `home_<kind>@<scene>` for his home, `rescuer_<kind>@<scene>` once he has helped them
const CAMP = { art: 'map_mark_camp', w: 7, h: 10, dx: 0.5, dy: 1 };
const HUT = { art: 'map_mark_hut', w: 7, h: 10, dx: 0.5, dy: 1 };
const SHELTER = { art: 'map_mark_shelter', w: 7, h: 10, dx: 0.5, dy: 1 };
const markOf = (key) => { const kind = key.split('@')[0].replace(/^(home|rescuer)_/, ''); return kind == 'shelter' ? SHELTER : (kind == 'hut' || kind == 'shaman') ? HUT : CAMP; };

const FLASH = { w: 15, h: 15, dx: 0.5, dy: -3, twinkle: true };      // its middle sits 2 px above the tower's top-centre (drawn at spot -7, -18); dx .5 keeps odd sizes on whole pixels

const KINDS = [
    // the old reader's cabin once he has found it (src/tarot.js)
    { owns: (key) => key === 'tarot_cabin', resolve: () => ({ point: config.tarot.scene, sprites: [CABIN] }) },
    // his home: wagon (camp), hut or shelter; `home_wagon@camp` is the caravan's camp wherever it is pitched now (src/caravanCamp.js)
    { owns: (key) => key.startsWith('home_'), resolve: (key) => ({ point: key.split('@')[1] === 'camp' ? campStage() : key.split('@')[1], sprites: [markOf(key)] }) },
    { owns: (key) => key.startsWith('rescuer_'), resolve: (key) => ({ point: key.split('@')[1], sprites: [markOf(key)] }) },
    { owns: (key) => key.startsWith('portal_') && !!SECRET_ROUTES[key],
      resolve(key) {
          const id = key.replace('portal_', '');
          return { point: SECRET_ROUTES[key].base, sprites: [TOWER, portalOn(id) && { ...FLASH, art: `map_flash_${id}` }].filter(Boolean) };
      } },
];

// What to draw for a mark: { point, sprites } or null when no kind knows the key.
export function resolveMark(key) {
    const kind = KINDS.find(k => k.owns(key));
    return kind ? kind.resolve(key) : null;
}
