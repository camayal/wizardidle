// Wizard Idle - the wizard's statuses, one shared list: id, hover text, colour (the stand-in dot until the artist's icon lands),
// and "is it on now". The XP box (ui/render.js showHeading) and the scroll bar (ui/scrollHud.js) both draw from here.
// Gains are counted as stats.count("status.<id>") where each status starts (taint.js, bossEffects.js).
// To add one: a line in `statuses`, and the stats.count where it starts. When an icon exists, put its id in HAS_ICON.

import { fight } from './runtime.js';
import { isTainted } from './taint.js';
import { homeBuffLeft } from './mainQuest.js';

const HAS_ICON = new Set(["poison", "taint", "stone", "charm", "frozen", "shaken", "home"]);      // ids with img/ui/status_<id>.png (all six wired)
const ICON_FILE = { home: "home_buff" };      // an icon whose file is not status_<id> (the hearth buff's campfire, img/ui/home_buff.png)

export const statuses = [
    { id: "taint",  text: "Tainted by the gravedigger: heals work weaker",   color: "#6a7a52", on: () => isTainted() },
    { id: "poison", text: "Poisoned: a little damage each turn",             color: "#7ac040", on: () => fight.poisonTurns > 0 },
    { id: "stone",  text: "Turned to stone: cannot act",                     color: "#9a9a9a", on: () => fight.stoneTurns > 0 },
    { id: "charm",  text: "Charmed: skips his attack",                       color: "#d060c0", on: () => Boolean(fight.charmed) },
    { id: "frozen", text: "Frozen by the blizzard: skips his attack",        color: "#70c8f0", on: () => Boolean(fight.skipAttack) },
    { id: "shaken", text: "Shaken by the earthquake: his next spell misses", color: "#b08040", on: () => Boolean(fight.missSpell) },
    { id: "home",   text: "Rested at home: more XP and harder blows for a while", color: "#e08030", on: () => homeBuffLeft() > 0 },      // the hearth buff (mainQuest.js startHomeBuff)
];

export function activeStatuses() {
    return statuses.filter((s) => s.on());
}

// The icons now on, as html, each `px` wide and high (hover text on each). "" when none.
export function statusIconsHtml(px) {
    return activeStatuses().map((s) => {
        const base = `width:${px}px;height:${px}px;margin-right:${Math.round(px / 6)}px;flex:none;box-sizing:border-box;`;
        return HAS_ICON.has(s.id)
            ? `<img title="${s.text}" src="img/ui/${ICON_FILE[s.id] || `status_${s.id}`}.png" style="${base}image-rendering:pixelated">`
            : `<span title="${s.text}" style="${base}display:inline-block;border-radius:50%;background:${s.color};border:1px solid #000"></span>`;
    }).join("");
}
