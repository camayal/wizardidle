// Wizard Idle v2 - the robes of the main quest (docs/plans/MAIN_QUEST.md).
//
// One robe icon per distinct robe colour (img/objects/item_robe_tier<N>.png); tiers that share a colour
// share the icon, so at that story moment he simply does not change robe. Robes are made by a ritual
// (never found), kept in the inventory as keepsakes and never worn again. The story moments that call
// `giveRobe` are not built yet: this is the data and the one call they will use.

import { state } from './state.js';
import { stats } from './stats.js';

// Tier -> the icon that stands for it (the lowest tier of its colour group).
export const ROBE_OF_TIER = { 0: 0, 1: 0, 15: 0, 2: 2, 10: 2, 3: 3, 16: 3, 4: 4, 18: 4, 19: 4, 20: 4, 5: 5,
    6: 6, 12: 6, 13: 6, 14: 6, 7: 7, 8: 8, 11: 8, 9: 9, 17: 9 };
export const robeSprite = (tier) => `item_robe_tier${ROBE_OF_TIER[tier] ?? 0}`;

// The robe of this tier goes to his inventory with its story line; false if he already keeps that one.
export function giveRobe(tier, name, text) {
    const sprite = robeSprite(tier);
    if (state.artefacts.some((a) => a.sprite === sprite)) return false;
    state.artefacts.push({ sprite, name: name || 'A robe', text: text || 'A robe he wore once. It keeps its story.' });
    stats.count('story.robes');
    stats.first('story.firstRobe');
    return true;
}
