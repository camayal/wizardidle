// Wizard Idle - Midas's teleport artefact and the palantir in the Tower's portal room (docs/thinker-notes.md; the quest itself is still to be planned).
// When Midas knew the danger of the wizard he hid and sealed it: `state.midas` = { zone: where it lies (a different random zone for each wizard),
// found: he carries it, linked: the palantir answers to it }. The art: item_midas_orb (inventory), prop_midas_orb (isometric, lying somewhere),
// the portal room with the palantir dormant (la_torre_portales, la_torre_portales_sellado) and linked (la_torre_portales_linked, media.js).
import { state } from './state.js';
import { stats } from './stats.js';
import { printIn } from './ui/render.js';
const print = printIn('quests');

// Zones the orb may be hidden in: not the Tower itself, not Dueñon (its own secret) and not the settlements.
export const HIDING_ZONES = ['la_Pradera', 'el_Bosque', 'el_Pantano', 'las_Dunas', 'la_Tundra', 'el_Volcan', 'el_Desierto', 'la_Gruta', 'la_Mina', 'la_Cueva', 'la_playa', 'el_Heidan'];

const mine = () => state.midas || (state.midas = { zone: '', found: false, linked: false });
// Where the orb lies for this wizard: fixed by his seed (the first time asked), so it does not move.
export function orbZone() {
    const m = mine();
    if (!m.zone) {
        let h = 2166136261;
        for (const c of `${state.seed}:midas`) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
        m.zone = HIDING_ZONES[(h >>> 0) % HIDING_ZONES.length];
    }
    return m.zone;
}
export const orbFound = () => mine().found;
export const palantirLinked = () => mine().linked;

// He finds the orb: it goes to his inventory page.
export function findOrb() {
    const m = mine();
    if (m.found) return false;
    m.found = true;
    state.artefacts.push({ sprite: 'item_midas_orb', name: "Midas's orb" });
    stats.count('midas.orbFound');
    stats.first('midas.firstOrb');
    print("<i>He holds Midas's sealed orb.</i>");
    return true;
}
// He brings it to the palantir and it answers (by chance, decided by the quest): the portal room shows the palantir lit.
export function linkPalantir() {
    const m = mine();
    if (!m.found || m.linked) return false;
    m.linked = true;
    stats.count('midas.palantirLinked');
    stats.first('midas.firstLink');
    print('<i>The palantir wakes and answers the orb.</i>');
    return true;
}
