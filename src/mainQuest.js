// Wizard Idle v2 - the main quest's state (docs/plans/MAIN_QUEST.md): his path from Fork 1 and the story flags.
// `state.main = { path, flags }`, saved per wizard. Path 'A' = the caravan, 'B' = the old shelter, 'C' = the shaman; '' until Fork 1 is done.
// Flags are plain names set by story steps; the game reads them where the story changes a rule:
//   midasDead      Midas died in a fight (combat.js)
//   shrinesClosed  every shrine turns him away (belief.js shrineChance, quests.js)   ordersClosed  the god's orders are barred (quests.js)
//   towerUpper     the Tower's floors 4 to 7 and the throne room are open, whatever his level  towerB2  Basement 2 is open (data/towerFloors.js)
// Nothing sets the path or the closing/opening flags yet: the chain that does is still to be built.
import { state } from './state.js';

const main = () => state.main || (state.main = { path: '', flags: {} });
export const flag = (name) => !!main().flags[name];
export const setFlag = (name, on = true) => { main().flags[name] = !!on; };
export const mainPath = () => main().path || '';
export const setPath = (p) => { main().path = p; };

// Where a revive lands for a path with a home that moves him (the caravan's camp in A, the shaman's hut in C); null for B and for no path.
// The scenes are the placeholders of src/homes.js.
const HOME_SPOT = { A: { zone: 'la_Pradera', stage: 2, home: 'wagon', rescuer: 'pagan' }, C: { zone: 'el_Pantano', stage: 3, home: 'hut', rescuer: 'shaman' } };
export const homeSpot = () => HOME_SPOT[mainPath()] || null;
