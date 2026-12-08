// Wizard Idle - finding relics (src/data/relics.js). A relic is kept as an artefact (state.artefacts, shown in the Inventory page) and
// raises its stat for good by config.relics.steps steps (a statue visit is 2). Sources, the author's answer 2026-12-08:
// a finished quest (always one he does not have yet), a chest (very, very rarely), a boss kill (rarely). Chances are placeholders.

import { config } from './config.js';
import { state } from './state.js';
import { stats } from './stats.js';
import { YesOrNot, pickRandomItem } from './utils.js';
import { statObj } from './wizard.js';
import { relics } from './data/relics.js';
import { printIn, wizardName } from './ui/render.js';
const print = printIn('journey');

const SOURCE_TEXT = { quest: "is given a relic for his trouble", chest: "finds a relic at the bottom of the chest", boss: "finds a relic among the great foe's belongings" };

export const ownedRelics = () => (state.artefacts || []).filter((a) => a.relic).map((a) => a.relic);

// Give one relic he does not have yet (a random one of the pool), from `source`. Returns true when one was given.
export function findRelic(source) {
    const have = ownedRelics();
    const left = relics.filter((r) => r.pool !== false && !have.includes(r.id));
    if (!left.length) return false;
    const r = pickRandomItem(left.map((x) => x.id)), relic = relics.find((x) => x.id === r);
    statObj.increase(relic.stat, config.relics.steps);
    state.artefacts.push({ sprite: `item_relic_${relic.id}`, name: relic.name, relic: relic.id, text: relic.text });
    stats.count("relic.found");
    stats.count(`relic.found.${relic.id}`);
    stats.count(`relic.from.${source}`);
    print(`<span style='color:#c8a040'><i>${wizardName()} ${SOURCE_TEXT[source]}: ${relic.name}. ${statObj[relic.stat].name} rises for good</i></span>`);
    return true;
}

// The hooks. A quest gives one at its chance; a chest or a boss at theirs.
export function relicFromQuest() { return YesOrNot(config.relics.questChance, 0) && findRelic("quest"); }
export function relicFromChest() { return YesOrNot(config.relics.chestChance, 0) && findRelic("chest"); }
export function relicFromBoss() { return YesOrNot(config.relics.bossChance, 0) && findRelic("boss"); }
