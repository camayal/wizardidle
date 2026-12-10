// Wizard Idle - dev: tests of the main quest, one entry per step or part of a step (docs/plans/MAIN_QUEST.md). Like the scenarios of tests.js, but kept apart:
// each one saves the wizard, reloads the page and, before the game starts, puts the main quest at that step with everything before it done (flags, props, map
// marks, rescuers, home), then moves him to where the step plays. `check` says what to look at. Adding a test = one entry in `tests` below.
import { state, saveGame } from '../state.js';
import { MAIN_STEPS, FIRST_STEP } from '../data/mainSteps.js';
import { devOpenStep } from '../mainQuest.js';
import { config } from '../config.js';
import { setCamp, moveCamp } from '../caravanCamp.js';

const KEY = 'wizardidle2:devMainTest';

// The steps from the start up to (not including) `target`, following the path at the fork.
function chainTo(target, path) {
    const out = [];
    let id = FIRST_STEP;
    while (id && id !== target && !out.includes(id)) {
        out.push(id);
        const n = MAIN_STEPS[id].next;
        id = typeof n === 'object' ? n[path] : n;
    }
    return id === target ? out : null;
}

// Main quest state as if everything before `target` had been done on `path`, then `target` opens.
function at(target, path, { zone, stage, level = 5, gold = 0 } = {}) {
    const before = chainTo(target, path);
    if (!before) { console.warn(`[dev] step ${target} is not on path ${path}`); return; }
    const m = state.main = { path: before.includes('fork1') ? path : '', flags: {}, step: '', done: [], rescuers: {}, props: [] };
    state.marks = (state.marks || []).filter((k) => !/^(home_|rescuer_)/.test(k));
    for (const id of before) {
        const s = MAIN_STEPS[id];
        (s.on || []).forEach((f) => { m.flags[f] = true; });
        (s.off || []).forEach((f) => { m.flags[f] = false; });
        m.done.push(id);
        const d = s.finish;
        if (d) {
            if (d.unprop) m.props = m.props.filter((k) => k !== d.unprop);
            if (d.prop) m.props.push(d.prop);
            if (d.mark) state.marks.push(d.mark);
            if (d.home) m.home = d.home;
        }
        if (s.unlock) m.rescuers[s.unlock] = true;
    }
    if (m.path) m.flags.rescuersLocked = true;
    state.quest = null;
    if (state.quests) state.quests.queue = [];
    state.player.lvl = Math.max(state.player.lvl, level);
    state.player.gold = Math.max(state.player.gold, gold);
    if (zone) { state.zone.current = zone; state.zone.stage = stage || 1; }
    devOpenStep(target);
}
const here = (scene) => ({ zone: scene.replace(/\d+$/, ''), stage: Number(scene.match(/\d+$/)[0]) });

export const tests = [
    { name: 'Prologue: the whisper (a new exile)', check: 'The Prologue card; he walks about seeing zones, falling and meeting rares or bosses; the bar fills.', setup: () => at('prologue', 'A', { level: 1 }) },
    { name: 'Fork 1: opens Chapter I by his personality', check: 'The Chapter I scroll opens, then the path step of his personality (greedy A, curious B, pious C).', setup: () => at('fork1', 'A') },
    { name: 'Path A: the lost caravaner (explore until he meets him)', check: 'After the scroll is closed the next explore shows a lost stranger; he offers to walk him back; the stranger walks behind him (facing the way he walks) to the camp (Prairie 4).', setup: () => at('reunite', 'A', { zone: 'la_Pradera', stage: 1 }) },
    { name: 'Path A: arrival at the camp (escort done)', check: 'Standing in the camp: the attacked wagon shows in the scene and the map mark; the defence starts at once.', setup: () => { at('defend', 'A', here('la_Pradera4')); } },
    { name: 'Path A: defence from the first wave', check: 'Five waves of one Prairie species (2, 2, 3, 3, 4); wave lines in the console; the chapter bar counts kills; the last one makes the wagon his home and the caravan a rescuer.', setup: () => at('defend', 'A', here('la_Pradera4')) },
    { name: 'Path A: defence, one kill from the last wave', check: 'Kill one more creature: the defence is won, the wagon picture, home set, caravan unlocked.', setup: () => { at('defend', 'A', { ...here('la_Pradera4') }); const d = state.main.def; d.wave = d.waves.length - 1; d.inWave = d.waves[d.wave] - 1; d.killed = d.waves.reduce((a, b) => a + b, 0) - 1; } },
    { name: 'Path A: defence, weak wizard (to see the healer)', check: 'He falls: a caravan healer lifts him once this wave (no faith lost, no belief change); a second fall in the same wave, with no touch from you, loses the camp and sends him to Path B. Your touch while he is down: the healers get the thanks.', setup: () => { at('defend', 'A', here('la_Pradera4')); state.player.hp = 1; state.player.lvl = 1; } },
    { name: 'Path A: defence, healer already used this wave', check: 'The next fall without your touch loses the camp at once (the wizard rises, the wagons burn, Path B opens).', setup: () => { at('defend', 'A', here('la_Pradera4')); state.main.def.healedWave = 0; state.player.hp = 1; } },
    { name: 'Path A: the caravan\'s camp as his home (stand in it)', check: 'A bare Prairie floor (no props) with the covered wagon (canvas top), not the goods cart; the map mark sits a little way off Prairie 4, not on it; he walks on to Prairie 4 through one filling scene; Prairie 4 shows no wagon.', setup: () => { at('devotion', 'A', { level: 10 }); setCamp(); Object.assign(state.zone, here(state.main.camp.stage)); } },
    { name: 'Path A: tired near the camp (rest walks him there)', check: 'In the Prairie with low health: "goes back to the caravan\'s camp to rest", he walks out and into the camp scene, sleeps by the wagon, wakes fully healed with the hearth buff, then walks on from the camp.', setup: () => { at('devotion', 'A', { zone: 'la_Pradera', stage: 1, level: 10 }); setCamp(); state.player.hp = Math.max(1, Math.round(state.player.hpBase / 3)); } },
    { name: 'Path A: the camp moves (as the day system will do)', check: 'The console says the caravan rolled on and names its region (Prairie, Desert, Tundra or Dunes); the map mark moves there; he starts in the new camp: another bare floor of that region with the house wagon, and he walks on to its anchor.', setup: () => { at('devotion', 'A', { level: 10 }); setCamp(); moveCamp(); Object.assign(state.zone, here(state.main.camp.stage)); } },
    { name: 'Path B: sleeping rough (hunt in the Forest)', check: 'He goes to the Forest and hunts; the bar counts kills; at the goal the shelter step opens.', setup: () => at('bag', 'B', { zone: 'el_Bosque', stage: 1 }) },
    { name: 'Path B: the old shelter (find Forest 2)', check: 'He walks to Forest 2; the shelter appears in the scene and on the map; it becomes his home.', setup: () => at('shelter', 'B', { zone: 'el_Bosque', stage: 1 }) },
    { name: 'Path C: the shaman\'s hut (find Swamp 3)', check: 'He walks to Swamp 3; the hut appears and is marked on the map.', setup: () => at('hut', 'C', { zone: 'el_Pantano', stage: 1 }) },
    { name: 'Path C: materials for the shaman', check: 'He hunts in the Swamp; at the goal the shaman is a rescuer and the hut is his home.', setup: () => at('materials', 'C', { zone: 'el_Pantano', stage: 3 }) },
    { name: 'Chapter II: devotion (pray at a shrine)', check: 'Shrines open again; his first prayer ends the step and opens the Chapter II scroll with the crosier.', setup: () => at('devotion', 'A', { zone: 'la_Pradera', stage: 1, level: 10 }) },
    { name: 'Chapter III: knowledge (pushed on)', check: 'A card with the push button only.', setup: () => at('knowledge', 'A', { level: 15 }) },
    { name: 'Chapter IV: the staff wakes (go to Dueñon)', check: 'The pull toward Dueñon; the zones get harder (zoneHard).', setup: () => at('staff', 'A', { level: 20 }) },
    { name: 'Chapter IV: the staff\'s hunger (citizens)', check: 'Citizens turn up as enemies in the City, Town and Desert; the bar counts them.', setup: () => at('hunger', 'A', { zone: 'la_Ciudad', stage: 1, level: 20 }) },
    { name: 'Chapter V: where the screaming stopped', check: 'The last card of the chain, with the push button.', setup: () => at('wake', 'A', { level: 25 }) },
    { name: 'Late find: the caravan parked (Path B, Chapter I over)', check: 'In the Prairie, while exploring, he comes upon the caravan (the elder shows, a tick if he pays); the map gets a mark. The chance is raised to certain for this test.', setup: () => { at('devotion', 'B', { zone: 'la_Pradera', stage: 1, level: 10, gold: 1000 }); config.rescuer.pFind = 1; } },
    { name: 'Late find: the shaman\'s hut (Path A, Chapter I over)', check: 'In the Swamp, while exploring, he comes upon the hut; same as above.', setup: () => { at('devotion', 'A', { zone: 'el_Pantano', stage: 1, level: 10, gold: 1000 }); state.main.rescuers.shaman = false; config.rescuer.pFind = 1; } },
];

export function runMainTest(index) {
    try { localStorage.setItem(KEY, String(index)); } catch (e) { return false; }
    saveGame();
    location.reload();
    return true;
}
// After the reload, before the game starts: prepare the wizard. Returns the test (for the panel's note) or undefined.
export function prepareMainTest() {
    let index;
    try { index = localStorage.getItem(KEY); localStorage.removeItem(KEY); } catch (e) { return; }
    const t = tests[index];
    if (index === null || !t || state.firstUse) return;
    t.setup();
    saveGame();
    return t;
}
