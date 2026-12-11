// Wizard Idle v2 - everything the game remembers, and saving it.
//
// v1 stored ~150 separate localStorage entries, each key and value encoded with thx()
// (base-36 char codes). Now there is one object, `state`, saved as plain JSON:
//
//   wizardidle2:save   the current wizard (deleted when the wizard is killed)
//   wizardidle2:world  what outlives a wizard: the cemetery and the device id
//
// Nothing else in localStorage is touched, so other games on the same domain
// (including the legacy v1 copy) keep their saves.

import { config } from './config.js';
import { getRandomInt } from './utils.js';

const SAVE_KEY = 'wizardidle2:save';
const WORLD_KEY = 'wizardidle2:world';
const SAVE_EVERY_MS = 2000;
const MAXSTAGES = 5;

function newState() {
    return {
        version: 2,
        firstUse: true,             // true until the player names the wizard and starts
        meta: {
            createdAt: new Date().toISOString(),
            playTimeMs: 0,
            lastSeen: 0,            // Date.now() when the god last watched (saved on hide and close); src/away.js
            softDead: false,        // fallen while the god was away: stays down until the god's touch (src/away.js)
            awayHours: 0,           // world hours he has lain soft dead without a touch; resets on the touch
        },
        player: {
            name: '',
            lvl: 0,
            age: 19,
            xp: 0,
            xpNext: 0,
            xpPast: 0,
            hp: 0,
            hpBase: 0,
            attack: 0,
            gold: getRandomInt(10, 50),
            faith: getRandomInt(10, 35),
            faithMultiplier: 1,       // doubles at chapter II (devotion)
            belief: config.belief.start,  // his belief, -100 to +100 (src/belief.js)
            beliefLevel: "believer",  // devout, believer, doubter, atheist (he starts a Believer: +20)
            beliefLost: false,        // the story's lock (chapter X): belief stops moving
            beliefSince: 0,           // play time (ms) when he reached his current level (time per level)
            enemyHpRange: 0,
            enemyAttackRange: 0,
            xpPerEnemy: 0,
            lastBattleGold: 0,
            taintedAt: 0,             // the gravedigger's taint (src/taint.js): play time (ms) it began, 0 = clean
            inSin: false,             // planned in v1 (lose faith after killing), never switched on
        },
        zone: {
            current: 'la_Pradera',      // a new wizard wakes in the Prairie, exiled from the Tower (Prologue)
            last: 'la_Torre',
            stage: Math.floor((Math.random() * MAXSTAGES) + 1),
            stay: 0,                  // events since he arrived in this zone (src/events.js, restless)
        },
        dreamBags: {},                // dream pool -> ids still to play, shuffled (src/dream.js)
        dreamLast: {},                // dream pool -> the dream played last
        npc: '',                      // sprite currently on the right side of the scene
        forceEvent: '',               // debug: comma-separated event numbers to force
        hydraMysteryResolved: false,
        towerSeen: false,             // he has seen the Tower's camera pan on his first arrival (src/ui/towerPan.js)
        petrifiedOnce: false,         // Medusa turned him to stone at least once (src/bossEffects.js)
        artefacts: [{ sprite: 'item_robe_tier0', name: 'His first robe', text: 'The brown robe of his years in the Tower. It still smells of ink and dust. He was exiled in it.' }],                // what he carries: { sprite, name } of each artefact found (the inventory page)
        petrifyImmune: false,         // he found the artefact against her gaze
        fragments: { broken: false, killed: [] },   // the six fragments of Etymos (src/fragments.js): broken once per wizard
        spectra: { killed: [], met: 0, quest: false, prism: false, fused: false },   // the seven secret spectra of the Tundra (src/spectra.js)
        routes: [],                   // ids of the secret routes he knows (src/secretRoutes.js, data/secretRoutes.js)
        midas: { zone: '', found: false, linked: false },      // Midas's orb and the palantir (src/midas.js)
        main: { path: '', flags: { shrinesClosed: true, ordersClosed: true, rescuersLocked: true }, step: 'prologue', done: [], rescuers: {} },      // the main quest (src/mainQuest.js): his path ('A' caravan, 'B' shelter, 'C' shaman) and the story flags, the current step of the chain and the steps done
        tarot: { found: false, lastLvl: -99 },      // the old reader's cabin (src/tarot.js): found once (a map mark 'tarot_cabin'), and the level of his last reading
        marks: [],                    // discoveries drawn on his map (src/ui/mapMarks in scrolls.js): ids like 'portal_ciudad' once he has seen that portal tower
        quest: null,                  // the quest he is on: { kind, giver, text, target, phase, ... } (src/quests.js); the healer's cabin stays near his path (src/cabin.js)
        quests: { queue: [], log: [], persona: ['greedy', 'pious', 'curious'][Math.floor(Math.random() * 3)] },   // quests waiting, the last finished, his personality (src/quests.js)
        travelFavor: false,           // planned in v1 (map travel once god loves the wizard), never unlocked
        hydraHeads: {},               // hydra name -> current number of heads
        hydraHealth: {},              // hydra name -> share of its HP left after a fight it survived
                                      //   (the author: its wounds stay; it heals only when a head grows)
        sacredNames: {},              // the two sacred wizards keep the name they first got
        statBonus: {},                // skill -> gained on top of config.baseStats
        stats: { 'explore.zone.la_Ciudad': 1, 'combat.combo': 0 },  // see src/stats.js (v1: idx_*)
        history: [],                  // one line per level-up (src/stats.js)
        achievements: {},             // achievement name -> time won (ms)
    };
}

function newWorld() {
    return {
        deviceId: Math.random().toString(36).substr(2, 16),
        cemetery: [],                 // { name, lvl, age, born, died } of every killed wizard
        achievementHistory: {},       // first wizard to earn each achievement: achievement name -> { time, by }
        stats: {},                    // lifetime stats across wizards (src/stats.js)
    };
}

function read(key) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        console.warn(`[save] could not read ${key}`, e);
        return null;
    }
}

// Nothing is written or forgotten until the tab is known to be the original (allowSaving, src/dimension.js);
// another dimension (a second tab) stays read-only for good.
let readOnly = true;

export function allowSaving() {
    readOnly = false;
}

export function makeReadOnly() {
    readOnly = true;
    saving = false;
}

function write(key, value) {
    if (readOnly) return;
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.warn(`[save] could not write ${key}`, e);
    }
}

// Saved values are laid over a fresh state, so a save from an older v2 build
// picks up any field added since.
function merge(base, saved) {
    for (const [key, value] of Object.entries(saved)) {
        if (value && typeof value === 'object' && !Array.isArray(value) && base[key] && typeof base[key] === 'object') {
            merge(base[key], value);
        } else {
            base[key] = value;
        }
    }
    return base;
}

export const state = newState();
export const world = newWorld();
merge(state, read(SAVE_KEY) || {});
merge(world, read(WORLD_KEY) || {});
// Older worlds stored achievements only on each cemetery entry. Build the unique historic
// record once, preserving the earliest entry found for each achievement.
if (!world.achievementHistory) world.achievementHistory = {};
for (const dead of world.cemetery || []) {
    for (const [name, time] of Object.entries(dead.achievements || {})) {
        if (!world.achievementHistory[name]) {
            world.achievementHistory[name] = { time: typeof time == "number" ? time : 0, by: dead.name };
        }
    }
}
// Nothing of the scene comes back: while the game was closed the god (the player) could not
// watch the world, and what was on the right of the scene has gone its way. The layout draws
// state.npc as the page loads, so it is forgotten here, before anything is drawn.
state.npc = '';

let saving = true;

export function saveGame() {
    if (!saving) return;
    if (!document.hidden) state.meta.lastSeen = Date.now();     // a hidden page keeps the moment it was left
    write(SAVE_KEY, state);
    write(WORLD_KEY, world);
}

// Simulation mode (src/dev/sim.js): a new wizard and an empty world, never read from or
// written to the saves.
export function freshStart() {
    saving = false;
    for (const key of Object.keys(state)) delete state[key];
    Object.assign(state, newState());
    for (const key of Object.keys(world)) delete world[key];
    Object.assign(world, newWorld());
}

// Move a wizard's achievements into the world history only when each achievement is earned
// for the first time. Later wizards keep their copy in the current-wizard tab only.
export function archiveAchievements(wizardName, achievements) {
    if (!world.achievementHistory) world.achievementHistory = {};
    for (const [name, time] of Object.entries(achievements || {})) {
        if (!world.achievementHistory[name]) {
            world.achievementHistory[name] = {
                time: typeof time == "number" ? time : 0,
                by: wizardName,
            };
        }
    }
}

// Kill the wizard: forget the current save (the world, with the cemetery, stays).
// Saving stops so nothing writes the old wizard back before the page reloads.
export function deleteSave() {
    saving = false;
    write(WORLD_KEY, world);
    if (!readOnly) localStorage.removeItem(SAVE_KEY);
}

// Save transfer between devices (Settings): the save and the world as one text, easy to copy and paste.
// A simple checksum (FNV-1a with a salt) seals the body: edited text is refused. It stops casual
// tampering only; the code is readable, so it is no real protection.
function seal(body) {
    let h = 0x811c9dc5;
    for (const c of 'wizardidle-seal:' + body) { h ^= c.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(36);
}

export function exportSaveText() {
    saveGame();
    const body = JSON.stringify({ save: read(SAVE_KEY), world: read(WORLD_KEY) });
    const text = JSON.stringify({ wizardidle: 2, body, sig: seal(body) });
    return btoa(unescape(encodeURIComponent(text)));
}

// Replace this device's save by an exported text and reload. Returns an error message, or '' when it went through.
export function importSaveText(text) {
    let data;
    try { data = JSON.parse(decodeURIComponent(escape(atob(text.trim())))); } catch (e) { return 'That is not a saved game.'; }
    if (!data || data.wizardidle !== 2 || typeof data.body !== 'string') return 'That is not a saved game.';
    if (data.sig !== seal(data.body)) return 'This saved game was changed, so it cannot be loaded.';
    try { data = JSON.parse(data.body); } catch (e) { return 'That is not a saved game.'; }
    if (!data.save && !data.world) return 'That is not a saved game.';
    saving = false;             // nothing writes the old wizard back before the reload
    try {
        if (data.save) localStorage.setItem(SAVE_KEY, JSON.stringify(data.save)); else localStorage.removeItem(SAVE_KEY);
        if (data.world) localStorage.setItem(WORLD_KEY, JSON.stringify(data.world));
    } catch (e) { saving = true; return 'This browser refused to store it.'; }
    location.reload();
    return '';
}

// The moment the god looks away: stored in the save (src/away.js settles it on the next load).
function saveLeaving() {
    state.meta.lastSeen = Date.now();
    saveGame();
}

// Reload without saving over the stored moment of leaving (a hidden page that stayed hidden long).
export function reloadAway() {
    saving = false;
    location.reload();
}

// The save beat also notices a sleeping computer: a laptop closed with the tab still shown fires
// no visibility event, so on waking the beat arrives far too late. That is time away too: reload
// without saving over the moment of leaving, and the load settles it (src/away.js).
let lastBeat = Date.now();
setInterval(() => {
    const gap = (Date.now() - lastBeat) / 1000;
    lastBeat = Date.now();
    if (saving && !document.hidden && gap >= config.away.minSeconds) {
        console.warn('[away] the page slept for ' + Math.round(gap) + ' s without a visibility event: reloading');
        return reloadAway();
    }
    saveGame();
}, SAVE_EVERY_MS);
window.addEventListener('pagehide', saveLeaving);
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') saveLeaving();
});

// Current value of a trainable skill: the base from config plus what this wizard gained.
export function stat(name) {
    return config.baseStats[name] + (state.statBonus[name] || 0);
}

