// Wizard Idle v2 - the main quest's state (docs/plans/MAIN_QUEST.md): his path from Fork 1 and the story flags.
// `state.main = { path, flags }`, saved per wizard. Path 'A' = the caravan, 'B' = the old shelter, 'C' = the shaman; '' until Fork 1 is done.
// Flags are plain names set by story steps; the game reads them where the story changes a rule:
//   midasDead      Midas died in a fight (combat.js)
//   shrinesClosed  every shrine turns him away (belief.js shrineChance, quests.js)   ordersClosed  the god's orders are barred (quests.js)
//                  (both set by the Prologue; shrinesClosed ends at the reopening, step `reopen`; ordersClosed at the forgotten shrine, step `devotion`)
//   rescuersLocked the caravan and the shaman only revive once unlocked (Path A or C done, or found at random and paid; rescuers.js)
//   zoneHard       zones with hardMult are tougher, fading with his level (zoneHardness below)
//   rampage        the staff's rampage (Chapter IV): citizens turn up as enemies, one hit point each, in the City, Town and Desert (combat.js)
//   volcanoSealed  the Volcano's stages are never offered (travelGraph.js) until the story clears it
//   towerUpper     the Tower's floors 4 to 7 and the throne room are open, whatever his level  towerB2  Basement 2 is open (data/towerFloors.js)
// The chain (src/data/mainSteps.js) sets the path (Fork 1) and, from Chapter IV on, the rampage and zoneHard flags; the other flags are still to be set by their chapters.
import { state, world } from './state.js';
import { zones, places } from './data/zones.js';
import { setCamp, ensureCamp } from './caravanCamp.js';

const main = () => state.main || (state.main = { path: '', flags: {} });
export const flag = (name) => !!main().flags[name];
export const setFlag = (name, on = true) => { main().flags[name] = !!on; };
export const mainPath = () => main().path || '';
export const setPath = (p) => { main().path = p; };

// Chapter I walls (author's structure, 2026-12-09; the Prologue too, 'anywhere but the Tower'): while the current step belongs to the Prologue or Chapter I the City, the Town, the Castle and the Tower are shut: no
// walk leads into them (travelGraph.js destinations) and no errand names them (quests.js hasStages). Derived from the step, so there is no flag to clear.
const WALLED = ['la_Ciudad', 'el_Poblado', 'el_Castillo', 'la_Torre'];
export function wallsClosed(zone) {
    const s = mainStep();
    return !!s && (s.chapter.startsWith('Chapter I:') || s.chapter.startsWith('Prologue')) && WALLED.includes(zone);
}

// REVIVE RULE (author, 2026-12-10, final): a revive NEVER takes him to a home. The player's touch = the mysterious healer's cabin (src/cabin.js, events.js reviveEV), always.
// If the player does not touch him, the neglected-revival rescuers decide, by what he has unlocked and where he is (src/rescuers.js pickRescuer). A home (camp, hut, shelter)
// is only for resting (events.js searchInn/wakeUp: full rest and the hearth buff) and for its picture and map mark.

// The home he has made (Chapter I's convergence): 'wagon' (A, the caravan's camp), 'shelter' (B, the old shelter in the Forest), 'hut' (C, the shaman's hut);
// '' until the path's last step is done. Camping in the zone of his home is a full rest and gives the hearth buff (events.js wakeUp).
// `props` are the homes whose picture shows in their scene (src/homes.js homeKindAt), added the moment he finds them.
const HOME_ZONE = { wagon: 'la_Pradera', shelter: 'el_Bosque', hut: 'el_Pantano' };
export const homeKind = () => main().home || '';
// The caravan's elder has a name (the god knows every name, author 2026-12-10): made once per wizard and kept.
export const elderName = () => main().elder || (main().elder = randomName(false));      // every person of the world is named by the game's name engine (combat.js; author, 2026-12-10); a name already kept stays
export function setHome(kind) { main().home = kind; stats.count(`home.made.${kind}`); }
export const showProp = (kind) => { const p = main().props || (main().props = []); if (!p.includes(kind)) p.push(kind); };
export const hideProp = (kind) => { main().props = (main().props || []).filter((k) => k !== kind); };
export const propShown = (kind) => (main().props || []).includes(kind);
// A `meet` step's picture (the shaman's hut) stands in its scene from the moment the step opens, so he walks into a scene that already has it (author, 2026-12-11: the hut popped up after he arrived).
const meetProp = (s) => { if (s && s.meet && s.finish && s.finish.prop) showProp(s.finish.prop); };
// The caravan's camp moves (src/caravanCamp.js): its land is the region it is pitched in now.
const homeZone = () => homeKind() === 'wagon' ? (main().camp && places[main().camp.stage] ? places[main().camp.stage].zone : '') : HOME_ZONE[homeKind()];
export const atHome = () => !!homeKind() && state.zone.current === homeZone();
// A caravaner or a shaman's man is lifted sooner in the land of his home (author, 2026-12-11): combat.js scheduleSelfRevive waits config.rescuer.homeShare of the time.
export const homeRevive = () => atHome() && ['wagon', 'hut'].includes(homeKind());
export const homeName = () => ({ wagon: "the caravan's camp", shelter: 'the old shelter', hut: "the shaman's hut" }[homeKind()] || 'home');
// The hearth buff: after a night at home, for config.home.buffMin minutes of real time, more XP and harder blows (config.home xp and dmg shares).
export function startHomeBuff() { main().buffUntil = Date.now() + config.home.buffMin * 60000; stats.count('home.buffs'); }
export const homeBuffLeft = () => Math.max(0, (main().buffUntil || 0) - Date.now());
export const homeBuff = (what) => homeBuffLeft() > 0 ? config.home[what] : 0;

// True death rule (decision 25): while the caravan and the shaman are locked and no ghost of the cemetery can lift him, nobody can revive him,
// so he is never left soft dead or killed for good while away (away.js). The ghost ends the protection (decision 28). The digger is bound to a zone and does not count.
export function noRescuerAtAll() {
    if (!flag('rescuersLocked')) return false;
    const got = main().rescuers || {};
    return !got.pagan && !got.shaman && !world.cemetery.some((w) => w.name);
}

// Zone difficulty (Q8): a zone with `hardMult` and `hardUntil` in data/zones.js (placeholders) hits and holds more while the story flag `zoneHard`
// is set, and the extra fades out as he levels: full at level 0, gone at `hardUntil`. Never a locked entry. 1 when off.
export function zoneHardness(zone = state.zone.current) {
    const z = zones[zone];
    if (!z || !z.hardMult || !flag('zoneHard')) return 1;
    return 1 + (z.hardMult - 1) * Math.max(0, 1 - state.player.lvl / z.hardUntil);
}

// ---- the chain: one slot beside the side quests and the god's orders; it cannot be cancelled or forgotten ----
// `state.main.step` is the id of the current step (src/data/mainSteps.js), '' when none; `done` lists the ids finished, in order.
import { MAIN_STEPS, FIRST_STEP } from './data/mainSteps.js';
import { beliefLevel } from './belief.js';
import { stats } from './stats.js';
import { config } from './config.js';
import { printIn, showStage } from './ui/render.js';
import { run } from './runtime.js';
import { enemySprites, enemyTypes } from './data/enemies.js';
import { pickRandomItem } from './utils.js';
import { randomName } from './combat.js';
import { logro } from './achievements.js';
const print = (t) => printIn('quests')(t);      // looked up on use: render.js and this file import each other
import { unlockRescuer } from './rescuers.js';
import { openChapterOne, openChapterTwo } from './story.js';
import { wizardName } from './ui/render.js';
const markOnMap = (key) => { const m = state.marks || (state.marks = []); if (!m.includes(key)) m.push(key); };

export const mainStep = () => (main().step && MAIN_STEPS[main().step]) ? { id: main().step, ...MAIN_STEPS[main().step] } : null;
export function startMain(id = FIRST_STEP) {
    if (main().step || main().done.length) return false;
    openStep(id);
    stats.count('mainquest.started');
    return true;
}
// A step opens: it becomes current, sets its flags, says its line and notes where its kill count starts.
function openStep(id, hush = false) {      // hush: the step opens without its line (the scene that follows speaks instead)
    main().step = id;
    const s = MAIN_STEPS[id];
    if (!s) return;
    (s.on || []).forEach((f) => setFlag(f, true));
    (s.off || []).forEach((f) => setFlag(f, false));
    if (s.kills) main().base = stats.get(s.kills.stat) || 0;
    if (s.explore) { main().seen = []; main().falls = 0; main().specials = 0; }
    if (s.forgotten) main().shrinesMet = 0;
    main().count = 0;
    main().met = false;
    if (s.defend) startDefence(s.defend);
    meetProp(s);
    if (s.say && !hush) print(`<i>${s.say.replaceAll('{name}', wizardName())}</i>`);
    stats.count(`mainquest.step.${id}`);
    if (s.auto) completeStep();
}
// What a goal asks (kill counts): { have, need } or null. The need is a placeholder in config.js.
export function mainProgress() {
    const s = mainStep();
    const wide = s && chapterWide(s);
    if (wide) return wide;
    return stepProgress(s);
}
// Chapter I's three paths: one bar for the whole road. Each step counts in units: the escort has three (he meets the stranger, takes him, reaches the camp), every
// enemy of the defence is one, a hunt counts its kills, finding a place is one.
const CHAPTER_PATHS = { A: ['reunite', 'defend'], B: ['bag', 'hunter', 'gruaimin', 'shelter', 'proof'], C: ['hut', 'materials', 'thanks'] };
function stepUnits(id) {
    const s = MAIN_STEPS[id];
    if (s.escort) return 3;
    if (s.defend) return s.defend.waves.reduce((a, b) => a + b, 0);
    if (s.hunt) return s.hunt.n;
    return 1;
}
function stepDone(s) {
    if (s.escort) { const on = [state.quest, ...((state.quests || {}).queue || [])].some((x) => x && x.target && x.target.main); return (main().met ? 1 : 0) + (on ? 1 : 0); }
    if (s.defend) { const d = main().def; return d ? d.killed : 0; }
    if (s.hunt) return Math.min(main().count || 0, s.hunt.n);
    return 0;
}
function chapterWide(s) {
    const list = CHAPTER_PATHS[main().path];
    if (!list || !list.includes(s.id)) return null;
    let have = 0, need = 0;
    for (const id of list) {
        const u = stepUnits(id);
        need += u;
        have += main().done.includes(id) ? u : id === s.id ? Math.min(u, stepDone(s)) : 0;
    }
    return { have, need, percent: true };
}
// The stranger has been met on the road (events.js meetCaravaner): the first unit of the escort.
export const noteMet = () => { main().met = true; };
function stepProgress(s) {
    if (s && s.hunt) return { have: Math.min(main().count || 0, s.hunt.n), need: s.hunt.n };
    if (s && s.defend) { const d = main().def || { waves: s.defend.waves, killed: 0 }; return { have: d.killed, need: d.waves.reduce((a, b) => a + b, 0) }; }
    if (s && s.explore) { const p = config.prologue; return { have: Math.min(exploreSeen(), p.zones) + Math.min(main().falls || 0, p.falls) + Math.min(main().specials || 0, p.rares), need: p.zones + p.falls + p.rares, percent: true }; }
    if (!s || !s.kills) return null;
    return { have: Math.max(0, (stats.get(s.kills.stat) || 0) - (main().base || 0)), need: config.rampage.count };
}
// Chapter I's quick self-revive, only during the caravan's escort (A: reunite), the camp's defence waves (A: defend) and the shaman's gathering (C: materials): a fall is quickly lifted (combat.js scheduleSelfRevive waits config.rescuer.quickMs). Travelling to the hut, Path B and the rest keep the usual wait.
export const quickRevive = () => { const s = mainStep(); return !!s && ['reunite', 'defend', 'materials'].includes(s.id); };
export const hasGoal = (s) => !!(s.hunter || s.escort || s.defend || s.explore || s.enter || s.at || s.hunt || s.kills || s.shrine || s.wait || s.forgotten);      // a step with a goal has no push button
// Called on each scene step (quests.js onStep): a step with a goal finishes itself when the goal is met.
export function mainTick() {
    ensureCamp();       // a wizard saved before the camp moved gets his camp pitched (src/caravanCamp.js)
    const s = mainStep();
    if (!s) return;
    meetProp(s);        // (a wizard already on the step gets it too)
    if (s.explore) { noteZone(); if (exploreDone()) completeStep(); }
    else if (s.enter && state.zone.current === s.enter) completeStep();
    else if (s.at && !s.meet && !s.fight && state.zone.current + state.zone.stage === s.at) completeStep();      // (a `fight` step ends when the fight is won, src/gruaimin.js)      // a step with `meet` ends with the meeting there (quests.js meetDue)
    else if (s.hunt) { if ((main().count || 0) >= s.hunt.n) completeStep(); }
    else if (s.kills) { const p = mainProgress(); if (p.have >= p.need) completeStep(); }
}
// The Prologue's goal: zones he has set foot in and falls since it opened (config.prologue).
const exploreSeen = () => (main().seen || []).length;
const exploreDone = () => exploreSeen() >= config.prologue.zones && (main().falls || 0) >= config.prologue.falls && (main().specials || 0) >= config.prologue.rares;
function noteZone() {
    const seen = main().seen || (main().seen = []);
    if (!seen.includes(state.zone.current)) { seen.push(state.zone.current); stats.count('mainquest.prologueZones'); }
}
// He fell (combat.js): the Prologue counts it.
export function mainFall() {
    const s = mainStep();
    if (s && s.explore) { main().falls = (main().falls || 0) + 1; stats.count('mainquest.prologueFalls'); mainTick(); }
}
// A kill (quests.js onKill): a hunt goal counts it when he stands in one of its zones.
// Chapter I, Path C's gathering (step `materials`, a hunt with `last`; author, 2026-12-11): each kill in the Swamp gives the shaman an ingredient of that creature,
// carried in the inventory until the step is done (quests.js carried); the last one comes only from the `last` rare (the Divine polypoid), which then turns up
// more often (quests.js eventPick, lastWanted). [the console line, the inventory name, the picture (img/objects/ingredient_*, approved 2026-12-11)]
const INGREDIENTS = { baba: ['a lump of slime', 'Slime', 'ingredient_slime'], polipoide: ["a polyp's tendril", 'Polyp tendril', 'ingredient_tendril'], el_elidoy: ['a pouch of marsh herbs from its belt', 'Marsh herbs', 'ingredient_herbs'],
    el_purbipco: ['a hollow bone', 'Hollow bone', 'ingredient_bone'], la_hidra: ['a hydra scale', 'Hydra scale', 'ingredient_hydra_scale'] };
const REEDS = ['a bundle of reeds', 'Reeds', 'ingredient_reeds'];
const LAST_INGREDIENT = ['the heart of the Divine polypoid', 'Heart of the Divine polypoid', 'ingredient_polypoid_heart'];
export const ingredients = () => main().ingredients || [];
// The rare sprite the gathering waits for, while he is in its zones (else '').
export function lastWanted() {
    const s = mainStep();
    return s && s.hunt && s.hunt.last && (main().count || 0) >= s.hunt.n - 1 && s.hunt.zones.includes(state.zone.current) ? s.hunt.last : '';
}
// An ingredient from the creature `name` (sprite): false when it does not count (only the last rare does at the end).
function gather(s, name) {
    const last = (main().count || 0) >= s.hunt.n - 1;
    if (last && name !== s.hunt.last) return false;
    const [line, item, sprite] = last ? LAST_INGREDIENT : INGREDIENTS[(name || '').replace(/\d+$/, '')] || REEDS;
    (main().ingredients = main().ingredients || []).push({ name: `${item} for the shaman`, sprite });
    print(`<i>${wizardName()} takes ${line} for the shaman</i>`);
    stats.count('mainquest.ingredients');
    if (!last && (main().count || 0) + 1 === s.hunt.n - 1) print(`<i>One thing more, the shaman said: the heart of the Divine polypoid, the rarest creature of the Swamp.</i>`);
    return true;
}
export function mainKill(special, name) {
    const s = mainStep();
    if (s && s.explore && special) { main().specials = (main().specials || 0) + 1; stats.count('mainquest.prologueSpecials'); mainTick(); }       // a rare or a boss: the Prologue counts it
    if (s && s.defend) defenceKill(s);
    if (s && s.hunt && s.hunt.animal && !(enemyTypes[(name || '').replace(/\d+$/, '')] || {}).animal) return;      // Path B's hunt: only animals count (author, 2026-12-11)
    if (s && s.hunt && s.hunt.zones.includes(state.zone.current) && (!s.hunt.last || gather(s, name))) { main().count = (main().count || 0) + 1; stats.count('mainquest.hunted'); mainTick(); }
}
// Fork 1 is decided by his personality, no player sign (decision 3): greedy takes the road (A, the caravan), curious the wilderness (B, the old shelter),
// pious the shaman (C). The pairing is a placeholder (the author's call). Read straight from state.quests: no import of quests.js (it imports this file).
const PERSONA_PATH = { greedy: 'A', curious: 'B', pious: 'C' };
export const pathFromPersona = () => PERSONA_PATH[state.quests && state.quests.persona] || 'B';
const FORK_LOGRO = { defend: 'logro_pathcaravan', shelter: 'logro_pathshelter', thanks: 'logro_pathshaman' };      // (Path B's comes with the shelter, before the walk to the guild)
// A step is done: the next one follows (`pick` names the branch when the step forks), or the chain ends.
export function completeStep(pick) {
    const cur = mainStep();
    if (!cur) return false;
    if (cur.fork == 'persona' && !main().path) { setPath(pick || pathFromPersona()); setFlag('rescuersLocked'); stats.count(`mainquest.path.${main().path}`); openChapterOne(); }
    main().done.push(cur.id);
    if (FORK_LOGRO[cur.id] && (cur.id != 'defend' || run.simulation)) logro.set(logro[FORK_LOGRO[cur.id]]);      // the end of a Chapter I path (Path A's comes at dawn after the camp night, events.js campFarewellEV; author, 2026-12-10)
    const d = cur.finish;       // what finishing gives: a picture in its scene, a mark on the map, a home, a console line
    if (d) {
        if (d.unprop) hideProp(d.unprop);
        if (d.prop) showProp(d.prop);
        if ((d.prop || d.unprop) && !run.simulation) showStage();       // the picture stands in the scene he is in
        if (d.mark) markOnMap(d.mark);
        if (d.home) setHome(d.home);
        if (d.camp) setCamp(d.camp);       // the caravan's camp is pitched beside where it was won, and its map mark follows it from now on
        if (d.say) print(`<i>${d.say.replaceAll('{name}', wizardName())}</i>`);
        (d.off || []).forEach((f) => setFlag(f, false));      // flags that end with the step (the shrines at the reopening, the orders at the forgotten shrine)
    }
    if (cur.wait) stats.count('mainquest.reopened');
    if (cur.handIn) delete main().ingredients;      // the shaman's ingredients are handed over (step `thanks`, back at the hut)
    if (cur.unlock) unlockRescuer(cur.unlock);
    if (cur.id == 'devotion') openChapterTwo();      // Chapter II's scroll: he has just prayed at your shrine
    stats.count('mainquest.steps');
    stats.max('mainquest.furthest', main().done.length);
    const next = typeof cur.next === 'object' ? (cur.next[pick || main().path] || '') : (cur.next || '');
    if (next) openStep(next, !!(d && d.hush)); else main().step = '';
    return true;
}
// Chapter I's quiet tail (step `reopen`, MAIN_QUEST.md Chapter I to II): each master tick event (events.js event) counts; after config.reopen.events the step is done.
export function mainEvent() {
    const s = mainStep();
    if (!s || !s.wait) return;
    main().count = (main().count || 0) + 1;
    if (main().count >= config.reopen.events) completeStep();
}
// Chapter II (step `devotion`): every normal shrine he meets, entered or passed, whatever his belief, rolls whether his forgotten shrine is near instead (events.js prayEV).
// None before config.forgottenShrine.minShrines shrines met, then the chance grows with each one up to 100%, so the search always ends (Decision 31; placeholders).
// True: it is the forgotten shrine, and its zone and scene are kept (state.main.shrine; {shrineZone} of the chapter texts) for the later chapters and the museum.
export function forgottenRoll() {
    const s = mainStep();
    if (!s || !s.forgotten) return false;
    const f = config.forgottenShrine, met = main().shrinesMet || 0;
    const p = met < f.minShrines ? 0 : Math.min(1, f.chance + f.step * (met - f.minShrines));
    if (Math.random() >= p) { main().shrinesMet = met + 1; stats.count('mainquest.searchShrines'); return false; }
    main().shrine = { zone: state.zone.current, stage: state.zone.stage };
    (state.story || (state.story = {})).shrineZone = state.zone.current;
    stats.count('mainquest.forgottenFound');
    stats.min('mainquest.forgottenAfter', met);      // the fewest normal shrines met before it turned up
    return true;
}

// After Chapter II (author, 2026-12-12): his forgotten shrine joins the shrines of its zone. A shrine he goes into there is his own at config.forgottenShrine.revisit (placeholder).
export function ownShrineRoll() {
    const f = main().shrine;
    return !!f && (main().done || []).includes('devotion') && state.zone.current === f.zone && Math.random() < config.forgottenShrine.revisit;
}

// The push button's words change with his belief; the result is the same (author, 2026-12-06).
const PUSH = { devout: 'Lead him on', believer: 'Nudge him on', doubter: 'Push him on', atheist: 'Drag him on' };
export const pushText = () => PUSH[beliefLevel()] || PUSH.believer;
export function pushStep() {
    const s = mainStep();
    if (s && hasGoal(s)) return false;      // a step with a goal ends when the goal is met (escort: when the escort is done)
    if (!completeStep()) return false;
    stats.count('mainquest.pushed');
    return true;
}

// ---- Chapter I, Path A: the camp's defence (step `defend`) ----
// Waves of ONE species of the zone (picked when the step opens, never rare; each fight a different sprite of it), each wave a few enemies, fought in the camp's own scene. The fights are forced by
// quests.js eventPick (defenceFight). All waves beaten: the step finishes (the camp is his home, the caravan unlocks). A fall in the camp: the camp is lost and he takes Path B.
const inDefenceScene = (s) => state.zone.current + state.zone.stage === s.defend.scene;
function startDefence(d) {
    const humans = d.family ? [d.family] : zones[d.zone].enemies.split(',').filter((f) => enemyTypes[f.toLowerCase()] && enemyTypes[f.toLowerCase()].humanoid);      // the attackers: the step's family (rogues, el_pillo: author 2026-12-10), else the zone's humanoids
    const family = pickRandomItem((humans.length ? humans : zones[d.zone].enemies.split(',')).join(',')).toLowerCase();
    const sprites = Object.keys(enemySprites).filter((k) => k.replace(/\d+$/, '') === family && !enemySprites[k].rare && !/^animalejo(2[7-9]|3[0-2])$/.test(k));
    main().def = { species: family, sprites, waves: d.waves, wave: 0, inWave: 0, killed: 0, announced: false };      // one species, its looks varied fight by fight (author, 2026-12-10)
    stats.count('mainquest.defenceStarted');
}
// Called when an event is picked: while the camp is attacked and he stands there, the next fight is the species' (true), else false.
export function defenceFight() {
    const s = mainStep(), d = main().def;
    if (!s || !s.defend || !d || !inDefenceScene(s)) return false;
    if (!d.announced) { d.announced = true; print(`<i>Wave ${d.wave + 1} of ${d.waves.length} reaches the camp.</i>`); }
    const pool = (d.sprites || [d.species]).filter((k) => k !== d.last);      // never the same look twice in a row (an old save keeps its one sprite)
    run.forceEnemy = d.last = pickRandomItem((pool.length ? pool : [d.species]).join(','));
    return true;
}
function defenceKill(s) {
    const d = main().def;
    if (!d || !inDefenceScene(s)) return;
    d.killed++; d.inWave++;
    stats.count('mainquest.defenceKills');
    if (d.inWave < d.waves[d.wave]) return;
    d.wave++; d.inWave = 0; d.announced = false;
    stats.count('mainquest.defenceWaves');
    if (d.wave >= d.waves.length) { stats.count('mainquest.defended'); completeStep(); if (run.simulation) hideProp('wagonAttack'); else run.campFarewell = true; return; }      // the wagons stay for the caravaners' farewell (events.js campFarewellEV hides them)
    print(`<i>Wave ${d.wave} is broken. The caravaners cheer, but more are coming.</i>`);
}
// A fall in the camp (combat.js scheduleSelfRevive, divine.js): the caravan's healers lift him once per wave, and the god's revive is taken for them too (he does not
// think of a god: no belief change). Only when he falls again in the same wave with nobody lifting him, and the god does not revive him, is the camp lost.
export const defenceOn = () => { const s = mainStep(); return !!s && !!s.defend && !!main().def && inDefenceScene(s); };
export function defenceFallPlan() {
    if (!defenceOn()) return null;
    return main().def.healedWave === main().def.wave ? 'lost' : 'healer';
}
export function useDefenceHealer() { main().def.healedWave = main().def.wave; stats.count('mainquest.defenceHealed'); }
export function failDefence() {
    stats.count('mainquest.defenceFailed');
    logro.set(logro.logro_camplost);
    main().def = null;
    hideProp('wagonAttack');
    if (state.marks) state.marks = state.marks.filter((k) => k !== 'home_wagon@la_Pradera4');
    setPath('B');
    print(`<i>The camp is lost: the wagons burn and the caravaners scatter. ${wizardName()} will have to find another way to live in exile.</i>`);
    if (!run.simulation) showStage();
    main().done.push('defend');
    openStep('bag');
}
