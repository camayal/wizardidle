// Wizard Idle - the gravedigger's taint (docs/plans/for_implementation_faith.md, Decisions 2026-12-03). The gravedigger raises him
// tainted: the god's heals work weaker, corrupted enemies come for him more often, and killing a corrupted enemy gives no faith,
// until a shrine visit, a boss kill, the Cleanse order (quests.js, kind cleanse) or enough time clears it.
// Numbers: config.taint (placeholders). Saved per wizard as state.player.taintedAt (play time in ms, 0 = clean).

import { config } from './config.js';
import { state } from './state.js';
import { playTime, stats } from './stats.js';
import { enemySprites, enemyTypes } from './data/enemies.js';
import { zones } from './data/zones.js';
import { pickRandomItem, YesOrNot } from './utils.js';
import { printIn, wizardName } from './ui/render.js';
const print = printIn('divine');

const CLEARED = { shrine: "feels the shrine wash the grave dust off him", boss: "feels the grave dust fall from him as the great foe dies", order: "is cleansed at your word", time: "has shaken the grave dust off at last" };

export function taintWizard() {
    const p = state.player;
    if (p.taintedAt) return;
    p.taintedAt = playTime() || 1;
    stats.count("taint.raised");
    stats.count("status.taint");
    print(`<span style='color:#5a6a4a'><i>The grave dust clings to ${wizardName()}: your heals work less well on him and corruption comes for him</i></span>`);
}

// Tainted now? A taint that has run out is cleared here, with its line.
export function isTainted() {
    const p = state.player;
    if (!p.taintedAt) return false;
    if (playTime() - p.taintedAt > config.taint.ms) { cleanseTaint("time"); return false; }
    return true;
}

export function cleanseTaint(how) {
    const p = state.player;
    if (!p.taintedAt) return;
    stats.add("taint.ms", Math.max(0, playTime() - p.taintedAt));
    p.taintedAt = 0;
    stats.count(`taint.cleansed.${how}`);
    print(`<span style='color:#5a6a4a'><i>${wizardName()} ${CLEARED[how]}</i></span>`);
}

// A heal on a tainted wizard works weaker (1 when clean).
export function taintHealFactor() {
    if (!isTainted()) return 1;
    stats.count("taint.healsWeakened");
    return config.taint.healFactor;
}

// While tainted, now and then the enemy is a corrupted one of the zone's families; undefined when none or not this time.
export function corruptedOf(zone) {
    return zones[zone].enemies.split(",").flatMap((fam) => {
        const key = fam.toLowerCase(), max = enemyTypes[key]?.max || 0;
        return Array.from({ length: max }, (_, i) => key + (i + 1)).filter((s) => enemySprites[s]?.corrupted);
    });
}
export function taintedEnemy(zone) {
    if (!isTainted() || !YesOrNot(config.taint.corruptChance, 0)) return undefined;
    const pool = corruptedOf(zone);
    if (!pool.length) return undefined;
    stats.count("taint.corruptedMet");
    return pickRandomItem(pool.join(","));
}
