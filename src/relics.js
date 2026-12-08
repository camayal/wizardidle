// Wizard Idle - finding relics (src/data/relics.js). A relic is kept as an artefact (state.artefacts, shown in the Inventory page) and
// raises its stat for good by config.relics.steps steps (a statue visit is 2). Sources, the author's answer 2026-12-08:
// a finished quest (always one he does not have yet), a chest (very, very rarely), a boss kill (rarely). Chances are placeholders.

import { config } from './config.js';
import { state } from './state.js';
import { run } from './runtime.js';
import { stats } from './stats.js';
import { YesOrNot, pickRandomItem } from './utils.js';
import { statObj } from './wizard.js';
import { relics } from './data/relics.js';
import { printIn, wizardName } from './ui/render.js';
const print = printIn('journey');

const SOURCE_TEXT = { quest: "is given something for his trouble", chest: "finds something at the bottom of the chest", boss: "finds something among the great foe's belongings" };

export const ownedRelics = () => (state.artefacts || []).filter((a) => a.relic).map((a) => a.relic);

// Decide one relic he does not have yet (a random one of the pool, not the one already waiting) from `source`: it is set in
// run.relicPending, and events.js shows it in the scene, he walks to it and takes it (takeRelic), then claimRelic gives it.
// Returns true when one is waiting.
function rollRelic(source) {
    if (run.relicPending) return false;
    const have = ownedRelics();
    const left = relics.filter((r) => r.pool !== false && !have.includes(r.id));
    if (!left.length) return false;
    run.relicPending = { id: pickRandomItem(left.map((x) => x.id)), source };
    return true;
}

// He has taken it: the stat rises for good, it goes to the Inventory, the console says so.
export function claimRelic() {
    const p = run.relicPending;
    run.relicPending = null;
    if (!p) return;
    const relic = relics.find((x) => x.id === p.id);
    statObj.increase(relic.stat, config.relics.steps);
    state.artefacts.push({ sprite: `item_relic_${relic.id}`, name: relic.name, relic: relic.id, text: relic.text });
    stats.count("relic.found");
    stats.count(`relic.found.${relic.id}`);
    stats.count(`relic.from.${p.source}`);
    print(`<span style='color:#c8a040'><i>${wizardName()} takes the ${relic.name}. ${statObj[relic.stat].name} rises for good</i></span>`);
}

// What he says when it shows (the relic's picture lies in the scene).
export function relicSeenLine() {
    const p = run.relicPending;
    return p ? `${wizardName()} ${SOURCE_TEXT[p.source]}: a ${relics.find((x) => x.id === p.id).name}` : '';
}

// The hooks. A quest gives one at its chance; a chest or a boss at theirs.
export function relicFromQuest() { return YesOrNot(config.relics.questChance, 0) && rollRelic("quest"); }
export function relicFromChest() { return YesOrNot(config.relics.chestChance, 0) && rollRelic("chest"); }
export function relicFromBoss() { return YesOrNot(config.relics.bossChance, 0) && rollRelic("boss"); }
