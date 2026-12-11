// Wizard Idle - dev tools: simple switches on single things of the game (the author's choice instead of an automated chapter run).
// Next spell / next enemy attack hit for an exact number (two tiny hooks in combat.js: run.devHit, run.devEnemyHit), the next fight is a boss or a rare of the zone,
// and a click on the map sends the wizard travelling to the nearest scene of that map page by the real road (quests.js devTravelTo; teleport() below is the old jump, no longer wired).
import { state } from '../state.js';
import { fight, run, ui } from '../runtime.js';
import * as loop from '../loop.js';
import { places, zones, bossesOf } from '../data/zones.js';
import { enemySprites } from '../data/enemies.js';
import { travelGraph as g } from '../data/travelGraph.js';
import { clearNPC, drawWizard, showStage, updateHeading } from '../ui/render.js';
import { endEvent, nextEvent } from '../events.js';
import { devTravelTo } from '../quests.js';

let say = () => {};
export const init = (print) => { say = print; };

// The scenes (stages with a place) of a map page, with their spot on the 250 grid.
const pageOfLayer = (layer) => ({ under: 'underground' })[layer] || layer;
function scenesOnPage(page) {
    const out = [];
    for (const [stage, i] of Object.entries(g.anchors)) {
        const n = g.nodes[i];
        if (places[stage] && n && n[3] === 'scene' && pageOfLayer(n[0]) === page) out.push({ stage, x: n[1], y: n[2] });
    }
    return out;
}

// Show a scene now: the current event and fight end, nothing else is touched (HP, faith, story stay).
export function teleport(stage) {
    const m = /^(.*?)(\d+)$/.exec(stage);
    if (!m || !places[stage]) return say(`no scene ${stage}`, true);
    for (const n of String(loop.clockNames()).split(',')) if (n && n !== 'watchdog' && n !== 'silence') loop.stop(n);
    endEvent();
    Object.assign(fight, { bossCombat: false, hydraCombat: false, enemy: '', enemyAndNumber: '', enemyHP: 0, polymorphed: false, bossMultiplier: 1, bossGoldMultiplier: 1 });
    Object.assign(ui, { wizardOffset: 0, findSpot: null });
    run.crossing = undefined; run.forceEntrance = undefined; run.pause = false;
    state.zone.current = m[1]; state.zone.stage = Number(m[2]); state.zone.stay = 0;
    clearNPC();
    showStage();
    drawWizard();
    updateHeading();
    say(`teleported to ${stage}`);
    nextEvent();
}

let teleportOn = false;
function mapClick(e) {
    if (!teleportOn) return;
    const img = document.getElementById('backMapa');
    if (!img || !e.target.closest || !e.target.closest('#mapa')) return;
    const r = img.getBoundingClientRect();
    if (!r.width) return;
    const x = (e.clientX - r.left) / r.width * 250, y = (e.clientY - r.top) / r.width * 250;
    let best = null, bd = 1e9;
    for (const s of scenesOnPage(ui.scrollViews.map || 'ground')) { const d = Math.hypot(s.x - x, s.y - y); if (d < bd) { bd = d; best = s; } }
    if (!best || bd > 14) return say('no scene near that spot of this map page');
    e.preventDefault(); e.stopPropagation();
    const why = devTravelTo(best.stage);      // the real road, not a jump (author, 2026-12-10: the teleport broke things); a decided event comes first
    say(why || `travelling to ${best.stage}${run.forceOnce ? ' after the decided event' : ''}`, !!why);
}
document.addEventListener('click', mapClick, true);

const rareIn = (zone) => {
    const families = (zones[zone] ? zones[zone].enemies : '').toLowerCase().split(',');
    return Object.keys(enemySprites).find((k) => enemySprites[k].rare && families.includes(k.replace(/\d+$/, '')));
};

export function html() {
    return `<div class="row"><b>Next spell hits for</b> <input type="number" data-k="hit" value="99999999" style="width:8em"><button data-act="armHit">Arm</button><span class="muted" data-k="hitOn" style="display:inline-block;min-width:11em"></span></div>
        <div class="row"><b>Next enemy attack hits for</b> <input type="number" data-k="ehit" value="99999999" style="width:8em"><button data-act="armEHit">Arm</button>
            <button data-act="armEHit0" title="harmless">0</button><button data-act="enemyKills" title="the next enemy blow kills him (a fight starts if none is on): the real fall follows, healers, rescuers and revive included">kills him</button><span class="muted" data-k="ehitOn" style="display:inline-block;min-width:11em"></span></div>
        <div class="row"><b>Next fight is</b> <button data-act="nextBoss">a boss of this zone</button><button data-act="nextRare">a rare of this zone</button><button data-act="nextPlain">a plain enemy</button></div>
        <div class="row"><label><input type="checkbox" data-k="fill" checked> <b>Filling scenes on</b></label> <span class="muted">off: trips go straight from stage to stage</span></div>
        <div class="row"><label><input type="checkbox" data-k="tp"> <b>Click the map to travel</b></label> <span class="muted">open the map scroll, click a scene (the nearest one on that page): he travels there by the real road, one explore after another; an event already decided comes first</span> <span class="muted" data-k="tripOn"></span></div>`;
}
export function wire(root) {
    const k = (n) => root.querySelector(`[data-k="${n}"]`);
    k('fill').onchange = () => { run.noFillings = !k('fill').checked; say(run.noFillings ? 'filling scenes off' : 'filling scenes on'); };
    k('tp').onchange = () => { teleportOn = k('tp').checked; say(teleportOn ? 'map click travel: on (open the map and click)' : 'map click travel: off'); };
    setInterval(() => {
        k('hitOn').textContent = run.devHit ? `armed: ${run.devHit}` : '';
        k('ehitOn').textContent = run.devEnemyHit !== undefined ? `armed: ${run.devEnemyHit}` : '';
        k('tripOn').textContent = run.devTravel ? `on the way to ${run.devTravel}` : '';
    }, 500);
    return {
        armHit: () => { run.devHit = Number(k('hit').value) || 99999999; say(`the next spell hits for ${run.devHit}`); },
        armEHit: () => { run.devEnemyHit = Number(k('ehit').value) || 99999999; say(`the next enemy attack hits for ${run.devEnemyHit}`); },
        armEHit0: () => { run.devEnemyHit = 0; say('the next enemy attack does nothing'); },
        enemyKills: () => {      // an enemy kills the wizard: a killing blow armed, and a fight forced when none is on (the fall goes through combat.js as in play)
            run.devEnemyHit = 99999999;
            if (!fight.enemy) run.forceOnce = 1;
            say(fight.enemy ? 'the next enemy attack kills him' : 'the next event is a fight, and its first enemy attack kills him');
        },
        nextBoss: () => {
            const z = zones[state.zone.current], boss = z && bossesOf(z)[0];
            if (!boss) return say('this zone has no boss', true);
            run.forceBoss = boss; run.forceOnce = 1; say(`the next fight is the boss ${boss}`);
        },
        nextRare: () => { const r = rareIn(state.zone.current); if (!r) return say('no rare in this zone', true); run.forceEnemy = r; run.forceOnce = 1; say(`the next fight is the rare ${r}`); },
        nextPlain: () => { run.forceOnce = 1; say('the next event is a fight'); },
    };
}
