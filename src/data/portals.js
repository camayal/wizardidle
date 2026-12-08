// Wizard Idle - the tower portals (docs/dev-notes.md, "Tower portals"; the author's design, 2026-12-04).
// Five towers stand in the world, each two normal scenes: the BASE (the tower in its surroundings, a door) and the TOP (he appears there
// after the door; the portal is up here). The portals start OFF: he walks up, watches, pauses and walks back (a dead end, like the Tower's
// dungeon). When he has full access to the Tower, a quest per portal switches it ON (src/secretRoutes.js activatePortal): the top then
// links to the Tower's portal room, so a portal always takes him to the Tower and from there he walks to another one. They join the
// travel graph as secret routes (data/secretRoutes.js), so route() and the quests count them as a short way.
// base and top: the stages (data/zones.js, art in img/places/<zone>/, the top's front merlons in overlays), placed provisionally: the author moves
// them and links them in the travel console (Modes > Travel). The top shows the empty arch (<zone>_portal_off) until the portal wakes (media.js).
// ready: false keeps them out of the random finds (only a quest wakes a portal).
import { TOWER_STAGE, TOWER_LOCKS } from './towerFloors.js';
export const PORTAL_ROOM = TOWER_STAGE.la_torre_portales;      // the Tower's portal room (floor 6): where every portal leads
export const PORTAL_OPENS_AT = TOWER_LOCKS.midasDead;      // provisional: "full Tower access" is still to be decided with the author
export const PORTALS = {
    ciudad:  { name: 'the City portal',        zone: 'la_Ciudad',  base: 'la_Ciudad6',  top: 'la_Ciudad7',  ready: false },
    pantano: { name: 'the Swamp bridge portal', zone: 'el_Pantano', base: 'el_Pantano8', top: 'el_Pantano9', ready: false },
    bosque:  { name: 'the Forest portal',       zone: 'el_Bosque',  base: 'el_Bosque6',  top: 'el_Bosque7',  ready: false },
    desierto:{ name: 'the Desert portal',       zone: 'el_Desierto',base: 'el_Desierto6',top: 'el_Desierto7',ready: false },
    heidan:  { name: 'the Heidan portal',       zone: 'el_Heidan',  base: 'el_Heidan12', top: 'el_Heidan13', ready: false },
};
// The colour of each portal (the Tower's portal room, same as the art): the spark on its map mark once it is awake.
export const PORTAL_COLOR = { ciudad: '#4fc3f7', pantano: '#d946ef', bosque: '#4ade80', desierto: '#fb923c', heidan: '#facc15' };
// Where the awake portal stands on every tower's top scene (the arch in the art spans x 90-127): he walks here to step through, and appears here coming out of it.
export const PORTAL_TOP_X = 108;
