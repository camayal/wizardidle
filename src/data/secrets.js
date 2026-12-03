// Wizard Idle v2 - the game's secrets, for the "Secrets found" line of the Stats page.
// One entry per secret: `found` reads the stats or state that its discovery already writes.
// Add a line here when a new secret is built; the total on the page follows by itself.

import { zones } from './zones.js';
import { SPECTRA } from '../spectra.js';
import { state } from '../state.js';
import { stats } from '../stats.js';
import { SECRET_ROUTES } from './secretRoutes.js';

const hydras = [...new Set(Object.values(zones).map((z) => z.hidrasName).filter(Boolean))];

export const SECRETS = [
    ...SPECTRA.map((colour) => ({ name: `spectrum ${colour}`, found: () => ((state.spectra && state.spectra.killed) || []).includes(colour) })),
    ...hydras.map((h) => ({ name: `hydra ${h}`, found: () => stats.get(`seen.hydra.${h}`) > 0 || stats.get(`kill.hydra.${h}`) > 0 })),
    { name: 'the prism', found: () => stats.get('quest.secret.prism') > 0 },
    { name: "Medusa's shield", found: () => stats.get('quest.secret.medusa') > 0 },
    { name: "a rune's trail", found: () => stats.get('quest.secret.rune') > 0 },
    ...Object.entries(SECRET_ROUTES).map(([id, r]) => ({ name: r.name, found: () => stats.get(`secret.route.${id}`) > 0 })),
    { name: 'a hidden shrine', found: () => stats.get('quest.secret.hidden') > 0 },
];
