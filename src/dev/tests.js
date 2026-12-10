// Wizard Idle v2 - dev tools: the dev panel (only while developing).
//
// Loaded by main.js only when DEV is true in config.js; the deploy sets it to false, so
// players never get this file. A panel beside the game (src/dev/panel.js) has menus:
//   - modes, opened in a panel on the other side: sounds (src/dev/sounds.js), art
//     (src/dev/art.js) and texts (src/dev/texts.js); the game waits while one is open;
//   - scenarios: each one saves the wizard, reloads the page, prepares the wizard (level,
//     zone, HP...) and forces the first event, then says what to check;
//   - pickers (lists plus a button) that change the running game at once: the wizard (level,
//     pose, animation, gifts), a boss, a hydra, an enemy (exact or random by attack, rare,
//     arrival), each fight with a chosen arrival;
//   - a few quick actions (speed, pause...);
//   - a command line that runs any typed code; `dev` gives access to the game objects.
//
// Adding a test means adding one entry to `scenarios` or `actions`, or an option to a picker.

import { config } from '../config.js';
import { saveGame, state, world } from '../state.js';
import { fight, run, ui } from '../runtime.js';
import { fillingInfo } from '../fillingScenes.js';
import { stats } from '../stats.js';
import { godFace } from '../miracles_spells.js';
import * as loop from '../loop.js';
import { enemySprites, enemyTypes } from '../data/enemies.js';
import { bossesOf, places, zones } from '../data/zones.js';
import { addXP, setLevelValues } from '../wizard.js';
import { pauseToggle } from '../game.js';
import { clearNPC, drawWizard, drawWizardPose, enterPlace, leavePlace, loadNPC, playWizardAnim, print, showStage, updateHeading, walkAcross, walkToWall } from '../ui/render.js';
import { ARRIVALS, PORTALS, entranceKind } from '../ui/entrances.js';
import { meleeMoveOf } from '../ui/enemyMoves.js';
import { endEvent, nextEvent } from '../events.js';
import { carryAway, rescueScene, rescuerOf } from '../rescuers.js';
import { connectorTests, regionTrip, stagesFor, withFight } from '../travel.js';
import { SPECTRA, SPECTRA_ZONE } from '../spectra.js';
import * as quests from '../quests.js';
import * as secretRoutes from '../secretRoutes.js';
import * as midas from '../midas.js';
import { PORTALS as TOWER_PORTALS } from '../data/portals.js';
import { SECRET_ROUTES } from '../data/secretRoutes.js';
import { TROPHY_ROOM, hang, wizardStop } from '../ui/trophyWall.js';
import * as travelGraph from '../travelGraph.js';
import { cabinSpot } from '../cabin.js';
import { scrollOpen } from '../ui/scrolls.js';
import { sidePanel } from './panel.js';
import { EFFECTS, playAll, playEffect } from './textfx.js';
import { buildNotesBox, setNoteSource } from './notes.js';
import { startTowerWalk } from './towerWalk.js';
import { startPortalWalk, startPortalTour } from './portalWalk.js';
import { tests as mainTests, runMainTest, prepareMainTest } from './mainQuestTests.js';

const PENDING_KEY = 'wizardidle2:devScenario';   // scenario to prepare after the reload
const SPEED_KEY = 'wizardidle2:devSpeed';
const HIDDEN_KEY = 'wizardidle2:devBarHidden';    // hidden from Help > Developer tools
const EVENT = { enemy: 1, explore: 2, shrine: 3, inn: 4, study: 5 };

// ---------------------------------------------------------------- helpers for scenarios

// Put the wizard at the start of a level, with full HP (no level-up message or chapter).
function setLevel(lvl) {
    state.player.lvl = lvl;
    setLevelValues();
    state.player.xp = state.player.xpPast;
}

// XP just short of the next level, so the next XP gained levels up.
function almostLevelUp() {
    state.player.xp = state.player.xpNext - state.player.xpPerEnemy * 0.01;
}

// Enough XP that the next XP gained crosses two levels at once.
function twoLevelsAhead() {
    const p = config.balance;
    state.player.xp = Math.pow(state.player.lvl + 1, p.rXP) * p.factorHP - state.player.xpPerEnemy * 0.01;
}

// Enough XP that the next XP gained reaches level `target` in one go.
function xpToReach(target) {
    const p = config.balance;
    state.player.xp = Math.pow(target - 1, p.rXP) * p.factorHP - state.player.xpPerEnemy * 0.01;
}

function moveTo(zone) {
    state.zone.current = zone;
    if (!places[zone + state.zone.stage]) state.zone.stage = [1, 2, 3, 4, 5].find((n) => places[zone + n]) || 1;     // a stage the zone has (the Beach has no 5)
}

// The first sprite with a flag (rare, corrupted) whose family lives in some zone.
function findSprite(flag) {
    for (const [zoneName, zone] of Object.entries(zones)) {
        const families = zone.enemies.toLowerCase().split(',');
        const sprite = Object.keys(enemySprites).find((s) => enemySprites[s][flag] && families.includes(s.replace(/\d+$/, '')));
        if (sprite) return { zone: zoneName, sprite };
    }
}

// Config values changed only until the forced event has run.
const overridden = [];
function override(group, values) {
    for (const [key, value] of Object.entries(values)) {
        overridden.push([group, key, config[group][key]]);
        config[group][key] = value;
    }
}
function restoreOverrides() {
    for (const [group, key, value] of overridden.splice(0)) config[group][key] = value;
}

// The next enemy event is a normal enemy (no boss, hydra or level 190+ guardian).
function normalEnemy() {
    override('balance', { pGetBoss: 0, pGetHydra: 0, pGetGuardian: 0 });
    return EVENT.enemy;
}

// The next explore event is a plain walk, which gives half an enemy's XP (no loot, dice
// house or zone change; the Town always has the dice house, a v1 bug, so leave it).
function walkForXP() {
    if (state.zone.current == 'el_Poblado') moveTo('la_Pradera');
    override('balance', { pDados: 0 });
    override('baseStats', { pBotin: 0, pChangeZone: 0 });
    return EVENT.explore;
}

// ---------------------------------------------------------------- scenarios
// setup() runs after the reload, before the game starts. It edits the wizard and returns
// the first event to force ({ event, enemy }). `check` is what to look at.

// The Tower walks (src/dev/towerWalk.js): he stands in the Tundra at a stage that leads to the Tower, level 200 (every floor open), and only walks.
function towerWalk(mode, seen) {
    setLevel(200);
    state.zone.current = 'la_Tundra';
    state.zone.stage = [1, 2, 3, 4, 5].find((n) => travelGraph.destinations(`la_Tundra${n}`).includes('la_Torre1')) || 1;
    state.towerSeen = seen;
    startTowerWalk(mode);
    return {};
}

// The portal tower walks (src/dev/portalWalk.js): he stands at the base of a region's portal tower at level 200 and goes up; awake, he steps through to the Tower's portal room.
function portalWalk(id, awake) {
    const q = TOWER_PORTALS[id];
    setLevel(200);
    state.routes = (state.routes || []).filter((r) => r !== `portal_${id}`);
    if (awake) secretRoutes.activatePortal(id, 'dev');
    state.zone.current = q.zone;
    state.zone.stage = Number(q.base.match(/\d+$/)[0]);
    state.towerSeen = true;
    startPortalWalk(id);
    return {};
}

function portalTour() {
    setLevel(200);
    for (const id of Object.keys(TOWER_PORTALS)) secretRoutes.activatePortal(id, 'dev');
    const first = TOWER_PORTALS[Object.keys(TOWER_PORTALS)[0]];
    state.zone.current = first.zone;
    state.zone.stage = Number(first.base.match(/\d+$/)[0]);
    state.towerSeen = true;
    startPortalTour();
    return {};
}

const scenarios = [
    { name: 'Portal tower: grand tour (all five, awake)', check: 'Only walking. Per tower: up (he melts away at the door), down, out to another scene, back to the base, up, into the portal and the Tower portal room; then through the portal of the next tower onto its top. Console: [tour] portal <name>, then [tour] all portals done.', setup() { return portalTour(); } },
    ...Object.keys(TOWER_PORTALS).flatMap((id) => [
        { name: `Portal tower: ${TOWER_PORTALS[id].name}, awake (up and through to the Tower)`, check: 'Only walking. The base scene, the door, the top with the portal lit (colour swirl), then he steps through and arrives in the portal room of the Tower with the portal lit there.', setup() { return portalWalk(id, true); } },
        { name: `Portal tower: ${TOWER_PORTALS[id].name}, asleep (up, a pause, back down)`, check: 'Only walking. The base, the top with the empty arch, a short pause and he walks back down to the base.', setup() { return portalWalk(id, false); } },
    ]),
    {
        name: 'Tower walk: first visit, every room (down, then up)',
        check: 'Only walking. The pan plays and fades into the gate, then he visits the basements, then the ground floor up to floor 7 through the doors and stairs. The console says [tour] done and lists any room he could not reach.',
        setup() { return towerWalk('tour', false); },
    },
    {
        name: 'Tower walk: back again, random rooms (no pan)',
        check: 'Only walking. No pan: he arrives at the gate scene and goes to a random room on a random floor, again and again ([random] lines in the console).',
        setup() { return towerWalk('random', true); },
    },
    {
        name: "Tarot: find the old reader's cabin (her clearing, Forest scene 10)",
        check: 'Level 30 in the Forest, cabin not found yet. The next explore finds it (find chance 100%): a console line about smoke and a card over a door, the map gets a mark in the Forest, the achievement "The cabin in the woods" and the Stats page section "The old reader". Leave and come back to the scene: the cabin stands there, with smoke.',
        setup() {
            setLevel(30);
            state.player.gold = Math.max(state.player.gold, 5000);
            state.tarot = { found: false, lastLvl: -99 };
            state.marks = (state.marks || []).filter((m) => m !== 'tarot_cabin');
            moveTo('el_Bosque'); state.zone.stage = 10;
            override('tarot', { pFind: 1 });
            override('baseStats', { pBotin: 0, pChangeZone: 0 });
            return { event: EVENT.explore };
        },
    },
    {
        name: "Tarot: a reading at the old reader's (cabin found, she opens)",
        check: 'Level 30, cabin found, in the her clearing, Forest scene 10 with 5000 gold. The next explore he knocks (100%): the stop at her door, the candlelit cabin, the old woman, the fee, three face-down cards on the magnified panel (a random back), each turned with one reading line, her closing line, and he leaves; the smoke goes out in the scene (cooldown 4 levels). Check the Stats page, the achievement "Crossed her palm", and the console lines read well.',
        setup() {
            setLevel(30);
            state.player.gold = Math.max(state.player.gold, 5000);
            state.tarot = { found: true, lastLvl: -99 };
            if (!(state.marks || []).includes('tarot_cabin')) (state.marks = state.marks || []).push('tarot_cabin');
            moveTo('el_Bosque'); state.zone.stage = 10;
            override('tarot', { pKnock: 1 });
            override('baseStats', { pBotin: 0, pChangeZone: 0 });
            return { event: EVENT.explore };
        },
    },
    {
        name: 'Chapter: level 9 to 10',
        check: 'Walks on, levels up, and the level 10 chapter scroll opens once. Closing it resumes the game.',
        setup() { setLevel(9); almostLevelUp(); return { event: walkForXP() }; },
    },
    {
        name: 'Two levels at once with a chapter (9 to 11)',
        check: 'Levels 10 and 11 at once: the level 10 chapter text shows, no error in the browser console (v1 crashed here).',
        setup() { setLevel(9); twoLevelsAhead(); return { event: walkForXP() }; },
    },
    {
        name: 'Two chapters at once (9 to 30)',
        check: 'Jumps to level 30: the Chapter I scroll opens; closing it opens Chapter II (the shrine), and only closing that one resumes the game.',
        setup() { setLevel(9); xpToReach(30); return { event: walkForXP() }; },
    },
    {
        name: 'Boss fight',
        check: 'A Boss (red name, boss icon) with 2.5x HP; winning pays 5x gold.',
        setup() {
            override('balance', { pGetBoss: 1, pGetGuardian: 0, pGetHydra: 0 });
            return { event: EVENT.enemy };
        },
    },
    {
        name: 'Wizard falls (1 HP)',
        check: 'The wizard falls. Touch him to revive, or wait for the self-revive (2 min, 12 s at speed x10), which costs faith.',
        setup() { state.player.hp = 1; return { event: normalEnemy() }; },
    },
    {
        name: 'Shrine and offering',
        check: 'Enters a shrine, offers gold, prays; the faith gained is shown.',
        setup() {
            override('baseStats', { pFindCapel: 1, pOfrenda: 1 });
            state.player.gold = Math.max(state.player.gold, 1000);
            return { event: EVENT.shrine };
        },
    },
    {
        name: 'Inn rest (City)',
        check: 'Tired, rests at the inn, wakes up.',
        setup() { moveTo('la_Ciudad'); state.player.hp = Math.floor(state.player.hpBase / 2); return { event: EVENT.inn }; },
    },
    {
        name: 'Sleep: Town inn, with a dream',
        check: 'Walks in, pays, walks slowly to the middle of the inn, the scene goes dark, the chapter dream shows over the dark, he is back in his place, walks out.',
        setup() {
            moveTo('el_Poblado');
            run.storyDream = 'chapter';
            state.player.gold = Math.max(state.player.gold, 1e9);       // enough for a bed at any level
            state.player.hp = Math.floor(state.player.hpBase / 2);
            return { event: EVENT.inn };
        },
    },
    {
        name: 'Sleep: camping, with a dream',
        check: 'He walks a few steps, lays the sleeping bag, the dark with the dream after a fall (a nightmare, reddish), he wakes where he slept and walks on to another scene from there.',
        setup() {
            moveTo('el_Bosque');
            run.storyDream = 'fall';
            state.player.hp = Math.floor(state.player.hpBase / 2);
            return { event: EVENT.inn };
        },
    },
    {
        name: 'Dice house 6-5-4 (City)',
        check: 'Enters the gaming house and walks to the red table; the 6-5-4 game plays (dice thrown from the left by him, from the right by the gambler, banked dice stay) and ends, he walks out, gold changes.',
        setup() {
            moveTo('la_Ciudad');
            override('balance', { pDados: 1 });
            override('baseStats', { pBotin: 0 });
            state.player.gold = Math.max(state.player.gold, 1000);
            return { event: EVENT.explore };
        },
    },
    {
        name: 'Dice house 6-5-4 (Town)',
        check: 'Same as the City one with the wooden table and wooden dice.',
        setup() {
            moveTo('el_Poblado');
            override('balance', { pDados: 1 });
            override('baseStats', { pBotin: 0 });
            state.player.gold = Math.max(state.player.gold, 1000);
            return { event: EVENT.explore };
        },
    },
    {
        name: 'Dice in the desert tent',
        check: 'Walks to the tent door, goes in, the bone table is on the scene, he walks to it and plays (the gambler stands at the right, by the counter); on leaving the table is gone and so is the gambler. A night in the tent shows no table.',
        setup() {
            moveTo('el_Desierto');
            override('balance', { pDados: 1 });
            override('baseStats', { pBotin: 0 });
            state.player.gold = Math.max(state.player.gold, 1000);
            return { event: EVENT.explore };
        },
    },
    {
        name: 'Dice: Shut the box (Town)',
        check: 'Plays Shut the box at the wooden table: the box with six tiles on the zoom panel, shut tiles flip as he rolls (two dice, then one once the open tiles add up to 6 or less), a tiny box with matching pixels on the small table, the gambler plays careful; fewest left open wins and the bet is paid; the panel is gone once he walks out.',
        setup() {
            moveTo('el_Poblado');
            override('balance', { pDados: 1, pDadosAgain: 0, diceForce: 'box' });
            override('baseStats', { pBotin: 0 });
            state.player.gold = Math.max(state.player.gold, 1000);
            return { event: EVENT.explore };
        },
    },
    {
        name: 'Dice: Shut the box (City)',
        check: 'Shut the box at the red table (sharp gambler); same checks as the Town: tiles flip, tiny box matches, result paid, panel gone on leaving.',
        setup() {
            moveTo('la_Ciudad');
            override('balance', { pDados: 1, pDadosAgain: 0, diceForce: 'box' });
            override('baseStats', { pBotin: 0 });
            state.player.gold = Math.max(state.player.gold, 1000);
            return { event: EVENT.explore };
        },
    },
    {
        name: 'Dice: Sevens (City)',
        check: 'Plays Sevens at the red table: six big dice, each seven pushed together in one column, the sixth die rests on the small table too; the gambler plays sharp; the result is paid; the zoom panel is gone once he walks out.',
        setup() {
            moveTo('la_Ciudad');
            override('balance', { pDados: 1, pDadosAgain: 0, diceForce: 'sevens' });
            override('baseStats', { pBotin: 0 });
            state.player.gold = Math.max(state.player.gold, 1000);
            return { event: EVENT.explore };
        },
    },
    {
        name: 'Dice: Sevens (desert tent)',
        check: 'Sevens at the bone table (bold gambler: he always rerolls on the last roll); the zoom panel is gone once he walks out.',
        setup() {
            moveTo('el_Desierto');
            override('balance', { pDados: 1, pDadosAgain: 0, diceForce: 'sevens' });
            override('baseStats', { pBotin: 0 });
            state.player.gold = Math.max(state.player.gold, 1000);
            return { event: EVENT.explore };
        },
    },
    {
        name: 'Dice: Sevens all round (City)',
        check: 'Three sevens on his first roll: the game ends at once, the gambler does not roll, the bet pays a bonus; the zoom panel is gone once he walks out.',
        setup() {
            moveTo('la_Ciudad');
            override('balance', { pDados: 1, pDadosAgain: 0, diceForce: 'sevens', sevensRig: 'allFirst' });
            override('baseStats', { pBotin: 0 });
            state.player.gold = Math.max(state.player.gold, 1000);
            return { event: EVENT.explore };
        },
    },
    {
        name: 'Dice: Mythical seven (City)',
        check: 'The first throw is 3-3-3-4-4-4: three sevens at once, the "Mythical seven" and "Seven seven seven" achievements unlock, the gambler does not roll.',
        setup() {
            moveTo('la_Ciudad');
            override('balance', { pDados: 1, pDadosAgain: 0, diceForce: 'sevens', sevensRig: 'mythical' });
            override('baseStats', { pBotin: 0 });
            state.player.gold = Math.max(state.player.gold, 1000);
            return { event: EVENT.explore };
        },
    },
    {
        name: 'Dice: Sevens tie (City)',
        check: 'Nobody finds a seven, equal loose dice: nobody wins and the bet comes back; the zoom panel is gone once he walks out.',
        setup() {
            moveTo('la_Ciudad');
            override('balance', { pDados: 1, pDadosAgain: 0, diceForce: 'sevens', sevensRig: 'tie' });
            override('baseStats', { pBotin: 0 });
            state.player.gold = Math.max(state.player.gold, 1000);
            return { event: EVENT.explore };
        },
    },
    {
        name: 'Dice: 6-5-4 forced (City)',
        check: 'The picker says six, five, four at the door and the five-dice game plays (five dice on the panel, not six); the zoom panel is gone once he walks out.',
        setup() {
            moveTo('la_Ciudad');
            override('balance', { pDados: 1, pDadosAgain: 0, diceForce: '654' });
            override('baseStats', { pBotin: 0 });
            state.player.gold = Math.max(state.player.gold, 1000);
            return { event: EVENT.explore };
        },
    },
    {
        name: 'Dice: 6-5-4 forced (desert tent)',
        check: 'Six, five, four at the bone table; the zoom panel is gone once he walks out.',
        setup() {
            moveTo('el_Desierto');
            override('balance', { pDados: 1, pDadosAgain: 0, diceForce: '654' });
            override('baseStats', { pBotin: 0 });
            state.player.gold = Math.max(state.player.gold, 1000);
            return { event: EVENT.explore };
        },
    },
    {
        name: 'Dice: another round (City)',
        check: 'The door line names a game; after a win he stays at the table with the same game, after a loss he asks for a different one "for a change of luck" (the panel stays between rounds and goes when he finally leaves). Five dice for 6-5-4, six for Sevens in the same visit.',
        setup() {
            moveTo('la_Ciudad');
            override('balance', { pDados: 1, pDadosAgain: 0.8 });
            override('baseStats', { pBotin: 0 });
            state.player.gold = Math.max(state.player.gold, 5000);
            return { event: EVENT.explore };
        },
    },
    {
        name: 'Level 210 fight',
        check: 'The fight works and the wizard sprite shows (v1 crashed attacking at level 210+).',
        setup() { setLevel(210); return { event: normalEnemy() }; },
    },
    {
        name: 'Hydra (Swamp)',
        check: 'A hydra fight; each head cut off grows back as a bigger hydra. Note: marks the hydra mystery solved for this wizard.',
        setup() {
            moveTo('el_Pantano');
            state.hydraMysteryResolved = true;
            override('balance', { pGetHydra: 1, pGetGuardian: 0 });
            return { event: EVENT.enemy };
        },
    },
    {
        name: 'Rare enemy',
        check: 'The enemy name has (RARE); winning gives double XP.',
        setup() { const f = findSprite('rare'); moveTo(f.zone); return { event: normalEnemy(), enemy: f.sprite }; },
    },
    {
        name: 'Corrupted enemy',
        check: 'Winning cleanses the corrupted enemy and gains faith.',
        setup() { const f = findSprite('corrupted'); moveTo(f.zone); return { event: normalEnemy(), enemy: f.sprite }; },
    },
    {
        name: 'Guardian chance (level 191)',
        check: 'Above level 190 the guardian chance starts a normal fight (v1 froze here until a reload).',
        setup() { setLevel(191); override('balance', { pGetGuardian: 1 }); return { event: EVENT.enemy }; },
    },
];

// ---------------------------------------------------------------- quick actions (no reload)
// Shown in the dev panel by group; sub starts a small heading inside the group.

const actions = [
    { group: 'Modes', name: 'Sounds', run() { openMode('sounds'); } },
    { group: 'Modes', name: 'Art', run() { openMode('art'); } },
    { group: 'Modes', name: 'Travel', run() { openMode('travel'); } },
    { group: 'Modes', name: 'Areas', run() { openMode('areas'); } },
    { group: 'Modes', name: 'Hotspots', run() { openMode('hotspots'); } },
    { group: 'Modes', name: 'Music', run() { openMode('music'); } },
    { group: 'Modes', name: 'Texts', run() { openMode('texts'); } },

    { group: 'Console', name: 'Text effects: play all (one every 2.8 s)', run() { playAll(); } },
    ...EFFECTS.map((e) => ({ group: 'Console', name: `Text effect: ${e.name}`, run() { playEffect(e); } })),

    ...quests.KINDS.map((k) => ({ group: 'Quests', name: `Offer a quest: ${k}`, run() { const q = quests.makeQuest(k, 'dev'); devPrint(q ? (quests.offer(q) ? `quest: ${q.text}` : 'queue full: turned down') : 'no such quest could be made'); } })),
    ...Object.keys(SECRET_ROUTES).map((id) => ({ group: 'Quests', name: `Learn secret route: ${id}`, run() { devPrint(secretRoutes.learn('dev', id) ? `learned ${id}` : `${id}: already known`); } })),
    { group: 'Quests', name: "Midas's orb: find it (to his inventory)", run() { devPrint(midas.findOrb() ? `found (it lay in ${midas.orbZone()})` : 'already found'); } },
    { group: 'Quests', name: 'Palantir: link it to the orb (needs the orb)', run() { devPrint(midas.linkPalantir() ? 'linked' : 'needs the orb, or already linked'); } },
    { group: 'Quests', name: 'Portal room: light every element (portals + palantir)', run() { for (const id of Object.keys(TOWER_PORTALS)) secretRoutes.activatePortal(id, 'dev'); midas.findOrb(); midas.linkPalantir(); devPrint('all portals awake, palantir linked'); } },
    { group: 'Quests', name: 'Offer a secret (jumps the queue)', run() { const q = quests.makeQuest('study', 'dev'); devPrint(q && quests.offer(q, { secret: true }) ? `secret: ${q.text}` : 'not taken'); } },
    { group: 'Quests', name: 'Quest state (current, queue, personality)', run() { const Q = quests.qs(), q = quests.current(); devPrint(q ? `${q.kind} ${q.phase} searched ${q.searched}: ${q.text}` : 'no quest'); devPrint(`queue ${Q.queue.length}: ${Q.queue.map((x) => x.text).join(' | ')}; personality ${Q.persona}; wish would be ${quests.wishKind()}`); } },
    ...['inn', 'board', 'post', 'human'].map((g) => ({ group: 'Quests', name: `Offer from the ${g} now (answers in 4 s: touch NPC / door to suggest)`, run() { devPrint(quests.meetNow(g) ? 'offer waiting' : 'nothing offered (queue full?)'); } })),
    { group: 'Quests', name: 'Reachability: stages the walk can reach from each stage', run() { const all = Object.keys(travelGraph.byName); const bad = all.map((n) => [n, quests.reachable(n).size]).filter(([, k]) => k < all.length); devPrint(bad.length ? `${bad.length} of ${all.length} stages cannot reach every stage: ${bad.slice(0, 12).map(([n, k]) => `${n} (${k})`).join(', ')}` : `all ${all.length} stages reach every stage`); } },
    { group: 'Quests', name: 'Trophy room: hang all 15 trophies and go in (to see how many fit)', run() { for (const b of quests.TROPHIES) hang(b); enterPlace(TROPHY_ROOM); devPrint(`${quests.TROPHIES.length} trophies hung`); } },
    { group: 'Quests', name: 'Trophy room: take every trophy down', run() { state.trophies = []; devPrint('wall emptied'); } },
    { group: 'Quests', name: 'Trophy room: both walk right out of the hall, hunter turns at the wall, wizard walks to the plaque spot, the next trophy is hung', run() { state.trophies = (state.trophies || []).filter((b) => b !== 'midas'); const hunter = 'cazador_a'; enterPlace('el_poblado_cazadores', hunter, () => { devPrint('hunter in the hall'); setTimeout(() => walkToWall(TROPHY_ROOM, hunter, wizardStop(), () => { devPrint('hunter turned at the wall, wizard at the plaque spot'); setTimeout(() => { hang(quests.TROPHIES.find((b) => !state.trophies.includes(b))); devPrint('trophy hung (it must show now)'); setTimeout(() => leavePlace(showStage, () => devPrint('left the hut, the test is over')), 1500); }, 1500); }), 1500); }); } },
    { group: 'Faith', name: 'Midas escape: Midas with 1 HP, wizard under level 140 (he must teleport away, no hoard)', run() { if (state.player.lvl >= 140) { devPrint('level 140 or more: Midas really dies; lower the level first (wizard picker)', true); return; } liveFight(() => { run.forceBoss = 'midas'; return bossIn('la_Torre'); }, ''); const w = setInterval(() => { if (fight.enemy == 'midas' && fight.enemyHP > 1) { fight.enemyHP = 1; clearInterval(w); } }, 100); setTimeout(() => clearInterval(w), 20000); } },
    { group: 'Faith', name: 'Miracle rules: make the god Mercy (heals) so touches raise the shield only when fully healed', run() { stats.add('god.heals', 100); devPrint('god face now: ' + godFace() + ' (touch to heal in a fight: the shield rises only when the touch leaves him at full HP)'); } },
    { group: 'Faith', name: 'Miracle rules: make the god Wrath (hits): the strike falls only below 30% enemy life', run() { stats.add('god.hits', 1000); devPrint('god face now: ' + godFace() + ' (touch the enemy: a plain touch until it is under 30% life, then the Wrath strike finishes it)'); } },
    { group: 'Console', name: 'Reading time: print a short, a long and a very long line (the story waits after the long ones; Settings > Time to read long lines)', run() { print('A short line.'); print('A long line of the journey that goes on and on so the reader needs a few more seconds to follow every word of it before the next thing happens.'); print('A very long line of the journey, with many words, meant to hold the story for the full four seconds: the wizard walks along the road, remembers an old song about the king and the exile, hums it quietly, stops to look at the sky, and then goes on.'); devPrint('watch how long the next event waits'); } },
    ...['pagan', 'shaman', 'digger', 'ghost', 'staff', 'escape', 'reforged'].map((k) => ({ group: 'Faith', name: `Rescue scene: ${k} (${k == 'pagan' ? 'caravan walks in, fade, camp, thanks and gold, walks out' : k == 'shaman' ? 'walks in, herbs, asks gold, walks out' : k == 'ghost' ? 'fade, dream, floats in and heals' : k == 'digger' ? 'fade, dream, the gravedigger beside him' : 'fade, dream, regular healing spell'})`, run() { const r = rescuerOf(k); rescueScene(r, () => { if (r.carry) carryAway(); drawWizard(); }, () => { devPrint(`${k} rescue done`); nextEvent(); }); } })),
    { group: 'Quests', name: 'Cancel the quest (the god)', run() { devPrint(quests.cancel() ? 'cancelled' : 'no quest'); } },
    { group: 'Game', name: 'Cabin: where would it stand now?', run() { const c = cabinSpot(); devPrint(`cabin: ${c.zone}${c.stage}, background ${c.bg}`); } },
    { group: 'Game', name: 'Speed x1', run() { setSpeed(1); } },
    { group: 'Game', name: 'Speed x10', run() { setSpeed(10); } },
    { group: 'Game', name: 'Speed x100', run() { setSpeed(100); } },
    { group: 'Game', name: 'Speed x1000', run() { setSpeed(1000); } },
    { group: 'Game', name: 'Speed x10000', run() { setSpeed(10000); } },
   
    { group: 'Game', name: 'Pause / resume', run() { pauseToggle(); devPrint(run.pause ? 'paused after this event' : 'resumed'); } },
    { group: 'Game', name: 'Crisp pixels on / off', run() {
        ui.crisp = !ui.crisp;
        document.documentElement.classList.toggle('crisp', ui.crisp);
        drawWizard();
        if (state.npc) loadNPC(state.npc);
        devPrint(ui.crisp ? 'crisp pixels' : 'smoothed (as before 2.2)');
    } },
    { group: 'Game', name: 'Back to the game (end the scene, next event)', run() { closeMode(); resetScene(); nextEvent(); } },

    { group: 'Cemetery', name: 'Add sample tombs (all five, whole and erased) and open it', run() {
        world.cemetery = world.cemetery.filter((w) => !w.sample);
        const names = ['Orin', "D'Arcy", 'Zephyra', 'Barnaby the Bold', 'Maë-Lin'];
        const day = (n) => new Date(Date.now() - n * 864e5).toISOString();
        ['a', 'b', 'c', 'd', 'e'].forEach((tomb, i) => {
            for (const erased of [false, true]) world.cemetery.push({ sample: true, tomb, erased,
                name: erased ? `${names[i]} II` : names[i], lvl: [12, 57, 140, 199, 210][i], age: [37, 112, 1234, 9, 3400000][i],
                born: day(40 - i * 3), died: day(20 - i * 3), kills: 50 * (i + 1), falls: i * 2 });
        });
        saveGame();
        ui.scrollViews.kill = 'cemetery';
        scrollOpen('kill');
        devPrint('10 sample tombs added (top row whole, cracked ones are the erased)');
    } },
    { group: 'Cemetery', name: 'Remove the sample tombs', run() {
        world.cemetery = world.cemetery.filter((w) => !w.sample);
        saveGame();
        devPrint('sample tombs removed');
    } },
];

// ---------------------------------------------------------------- pickers (lists plus a button)

const HYDRA_NAMES = { mother: 'Swamp hydra', icedra: 'Ice hydra', hydskon: 'Dunes hydra' };
const HYDRA_ZONE = { mother: 'el_Pantano', icedra: 'la_Tundra', hydskon: 'las_Dunas' };
const HYDRA_MAX = { mother: 10, icedra: 5, hydskon: 5 };
const LEVELS = [1, 5, 9, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 189, 190, 191, 200, 209, 210];
const POSES = ['fallen', 'dead', 'stone'];
const ANIMS = ['cast', 'walk', 'pray', 'fall_sit', 'fall_dead', 'petrify', 'unpetrify'];
const MOVES = ['slash', 'thrust', 'smash', 'shoot', 'charge', 'pounce', 'slam'];
const GIFTS = {
    '+1000 gold': () => { state.player.gold += 1000; },
    '+1 million gold': () => { state.player.gold += 1e6; },
    '+faith (one level of HP)': () => { state.player.faith += state.player.hpBase; },
    'Full HP': () => { state.player.hp = Math.floor(state.player.hpBase); },
    'Half HP': () => { state.player.hp = Math.floor(state.player.hpBase / 2); },
    '1 HP (falls at the next blow)': () => { state.player.hp = 1; },
};

// Normal enemies only (no boss or hydra), with what the filters need.
const BOSS_NAMES = new Set(Object.values(zones).flatMap(bossesOf));
const enemyList = Object.keys(enemySprites).filter((s) => {
    const family = s.replace(/\d+$/, '');
    return /\d$/.test(s) && enemyTypes[family] && !BOSS_NAMES.has(family) && !HYDRA_NAMES[family];
}).sort();
const familyOf = (s) => s.replace(/\d+$/, '');
const isCaster = (s) => enemySprites[s].type != 'melee' && enemySprites[s].type != 'range';

// Random picks: label -> test on a sprite.
const ENEMY_PICKS = {
    'random: any enemy': () => true,
    'random: caster (magic)': isCaster,
    'random: melee (any move)': (s) => !isCaster(s),
    ...Object.fromEntries(MOVES.map((m) => [`random: melee ${m}`, (s) => !isCaster(s) && meleeMoveOf(familyOf(s)) == m])),
    'random: rare': (s) => enemySprites[s].rare,
    'random: rare mage (portal a/b/c)': (s) => enemySprites[s].rare && entranceKind(s) == 'blink',
    'random: corrupted': (s) => enemySprites[s].corrupted,
    ...Object.fromEntries(['walk', 'fly', 'float', 'rise', 'jump', 'blink'].map((k) =>
        [`random: arrives by ${k == 'blink' ? 'magic (mages)' : k}`, (s) => entranceKind(s) == k])),
};
const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

function pickerHtml() {
    const regionOpts = Object.keys(zones).map((z) => `<option value="${z}">${zones[z].name}</option>`).join('');
    const opts = (list, labels = list) => list.map((x, i) => `<option value="${x}">${labels[i]}</option>`).join('');
    const portals = Object.keys(PORTALS).map((x) => `portal:${x}`);
    const arrival = `<label>Arrival <select data-f="arrival"><option value="">its own way</option>${opts(ARRIVALS.map((x) => x == 'portal' ? 'portal' : x),
        ARRIVALS.map((x) => x == 'portal' ? 'portal (random a/b/c)' : x))}${opts(portals, portals.map((x) => x.slice(10).replace('_', ' ')))}</select></label>`;
    const bossZones = Object.keys(zones).filter((z) => zones[z].boss && enemyTypes[zones[z].boss]).flatMap((z) => bossesOf(zones[z]).map((b) => `${z}|${b}`));     // one line per boss
    const bossLabels = bossZones.map((v) => { const [z, b] = v.split('|'); return `${enemyTypes[b].name} (${zones[z].name || z})`; });
    return {
        Wizard: `
            <div class="row"><label>Level <select data-f="level">${opts(LEVELS)}</select></label>
                <button data-do="setLevel">Set</button><button data-do="levelDown">-1</button><button data-do="levelUp">+1 (level up)</button></div>
            <div class="row"><select data-f="look">
                <optgroup label="Poses">${opts(POSES.map((x) => `pose:${x}`), POSES)}</optgroup>
                <optgroup label="Animations">${opts(ANIMS.map((x) => `anim:${x}`), ANIMS)}</optgroup>
                <option value="stand">standing (back to normal)</option></select>
                <button data-do="look">Show</button></div>
            <div class="row"><select data-f="gift">${opts(Object.keys(GIFTS))}</select><button data-do="gift">Apply</button></div>`,
        Bosses: `
            <div class="row"><select data-f="boss">${opts(bossZones, bossLabels)}</select></div>
            <div class="row">${arrival}<label><input type="checkbox" data-f="petrify"> gaze always petrifies (Medusa)</label></div>
            <div class="row"><button data-do="boss">Fight</button></div>`,
        Hydras: `
            <div class="row"><select data-f="hydra">${opts(Object.keys(HYDRA_NAMES), Object.values(HYDRA_NAMES))}</select>
                <label>Heads <select data-f="heads"></select></label><button data-do="hydra">Fight</button></div>`,
        Connectors: `
            <div class="row"><select data-f="connector">${connectorTests().map((t, i) => `<option value="${i}">${t.label}</option>`).join('')}</select>
                <button data-do="connector">Walk it</button> <button data-do="connectorFight">Walk it with a fight</button></div>
            <div class="note">Plays a connector's scenes. The stages are picked by themselves: he is put in a stage whose real trip walks these scenes the same way, and he really arrives in the stage on the other side (zone, stage and background). While he walks, the game already counts him in that zone, as in a real crossing, so a fight is against its enemies. With a fight: he is stopped in the first scene that can have one (mirrored when the walk goes right to left), then walks on if he wins.</div>`,
        Regions: `
            <div class="row"><label>From <select data-f="regFrom">${regionOpts}</select></label>
                <label>To <select data-f="regTo">${regionOpts}</select></label> <button data-do="regionWalk">Go</button> <button data-do="regionBug">Bug here</button></div>
            <div class="row"><textarea id="regLog" rows="8" style="width:100%;font-size:11px" placeholder="the walk's report appears here"></textarea></div>
            <div class="row"><button data-do="regionCopy">Copy report</button></div>
            <div class="note">Puts him in a stage of the first region and makes him walk to the second, through the real border, bridge, mouth or stairs between them when there is one (the console says which stages and scenes). With no connector between them it is a plain walk out and in.</div>`,
        Spectra: `
            <div class="row"><select data-f="spectrum">${opts(SPECTRA.map((c) => `spectrum_${c}`), SPECTRA)}</select>
                <button data-do="spectrum">Fight it</button></div>
            <div class="row"><button data-do="spectraAllButOne">Kill 6 (leave the last)</button>
                <button data-do="spectraFusion">All dead: Rainbow + fusion now</button></div>
            <div class="row"><button data-do="spectraQuest">Give the quest</button><button data-do="spectraPrism">Give the prism</button>
                <button data-do="spectraReset">Reset spectra</button></div>
            <div class="note">The last one killed in the Tundra gives the achievement and brings the Rainbow with the fusion at once. Reset puts the seven back, takes the quest and the prism away and re-arms the fusion. The prism also multiplies how often they appear.</div>`,
        Enemies: `
            <div class="row"><select data-f="pick">${opts(Object.keys(ENEMY_PICKS))}<option value="exact">exact sprite (below)</option></select></div>
            <div class="row"><input type="text" data-f="sprite" list="devEnemyList" spellcheck="false" placeholder="sprite, e.g. el_hechicero10">
                <datalist id="devEnemyList">${enemyList.map((x) => `<option value="${x}">${enemySprites[x].rare ? 'rare ' : ''}${enemySprites[x].type}</option>`).join('')}</datalist></div>
            <div class="row">${arrival}<button data-do="enemy">Fight</button></div>`,
    };
}

// A connector walk: he starts in a stage whose real trip walks these steps and arrives in the stage at its end.
function devWalk(steps) {
    const stageOf = (k) => ({ zone: k.match(/\D+/)[0], stage: Number(k.match(/\d+$/)[0]) });
    resetScene();                   // the running event, walk and fight end first (also thaws the clocks)
    run.crossing = null;
    const pair = stagesFor(steps);
    if (pair) { Object.assign(state.zone, stageOf(pair.from)); showStage(); }
    const back = { current: state.zone.current, stage: state.zone.stage };
    if (pair) { const t = stageOf(pair.to); state.zone.current = t.zone; state.zone.stage = t.stage; devPrint(`walk from ${pair.from} to ${pair.to}`); }
    walkAcross(steps, () => { if (!pair) Object.assign(state.zone, back); showStage(); }, nextEvent);
}

// The pickers' buttons: f gives a list's value in the same section.
const pickerActions = {
    setLevel(f) { setLevel(Number(f('level'))); afterWizardChange(); },
    levelDown() { setLevel(Math.max(1, state.player.lvl - 1)); afterWizardChange(); },
    levelUp() { state.player.xp = state.player.xpNext; addXP(0); },
    look(f) {
        const [kind, name] = f('look').split(':');
        ui.petrified = false;
        if (kind == 'pose') drawWizardPose(name);
        else if (kind == 'anim') { if (name == 'unpetrify') ui.petrified = true; playWizardAnim(name); }
        else drawWizard();
    },
    gift(f) { GIFTS[f('gift')](); updateHeading(); },
    regionWalk(f) {
        const a = f('regFrom'), b = f('regTo');
        if (a === b) return devPrint('pick two different regions');
        resetScene();
        run.crossing = null;
        const log = document.getElementById('regLog'), t0 = performance.now();
        const note = (line) => { if (log) { log.value += `${((performance.now() - t0) / 1000).toFixed(1)}s ${line}
`; log.scrollTop = log.scrollHeight; } };
        if (log) log.value = '';
        ui.trace = note;
        const text = regionTrip(a, b, () => { note(`arrived: zone=${state.zone.current}${state.zone.stage} offset=${ui.wizardOffset} facing=${ui.facing}`); ui.trace = null; nextEvent(); });
        note(`region walk ${a} -> ${b}: ${text || 'no stages in a region'}`);
        devPrint(text ? `region walk ${text}` : 'no stages in a region');
    },
    regionBug() {       // marks the moment in the report, with where he stands and what is shown
        const log = document.getElementById('regLog');
        if (!log) return;
        log.value += `>>> BUG marked: scene=${ui.currentBackGround} zone=${state.zone.current}${state.zone.stage} offset=${ui.wizardOffset} facing=${ui.facing} mirrored=${ui.mirrored}
`;
        log.scrollTop = log.scrollHeight;
    },
    regionCopy() {
        const log = document.getElementById('regLog');
        if (log) { log.select(); navigator.clipboard.writeText(log.value).catch(() => document.execCommand('copy')); }
    },
    connector(f) { devWalk(connectorTests()[Number(f('connector'))].steps); },
    connectorFight(f) {
        const steps = withFight(connectorTests()[Number(f('connector'))].steps);
        if (!steps) { print('That walk has no scene that can have a fight (stairs, ladders and the pier cannot).'); return; }
        devWalk(steps);
    },
    boss(f) {
        const [zone, boss] = f('boss').split('|'), petrify = f('petrify');
        liveFight(() => {
            run.forceBoss = boss;
            if (petrify) override('balance', { petrifyChance: 1 });
            return bossIn(zone);
        }, f('arrival'));
    },
    spectrum(f) { liveFight(() => { moveTo(SPECTRA_ZONE); return { event: normalEnemy(), enemy: f('spectrum') }; }, ''); },
    spectraAllButOne() {
        state.spectra.killed = SPECTRA.slice(0, 6);
        state.spectra.fused = false;
        devPrint('six spectra dead: the next one (violet) is the last, in the Tundra');
    },
    spectraFusion() {
        state.spectra.killed = SPECTRA.slice();
        state.spectra.fused = false;
        liveFight(() => { run.forceBoss = 'rainbow'; return bossIn(SPECTRA_ZONE); }, '');
    },
    spectraQuest() { state.spectra.quest = true; devPrint('spectra quest given: the prism can turn up in finds'); },
    spectraPrism() {
        state.spectra.quest = state.spectra.prism = true;
        if (!state.artefacts.some((a) => a.name == 'prism')) state.artefacts.push({ sprite: 'item_prism', name: 'prism' });
        devPrint('prism in the pack');
    },
    spectraReset() {
        state.spectra = { killed: [], met: 0, quest: false, prism: false, fused: false };
        state.artefacts = state.artefacts.filter((a) => a.name != 'prism');
        devPrint('spectra reset');
    },
    hydra(f) { const h = f('hydra'); liveFight(() => hydraIn(HYDRA_ZONE[h], h, Number(f('heads')))); },
    enemy(f) {
        let sprite = f('sprite').trim();
        if (f('pick') != 'exact') {
            const list = enemyList.filter(ENEMY_PICKS[f('pick')]);
            if (!list.length) return devPrint(`no enemy for "${f('pick')}"`, true);
            sprite = pickRandom(list);
        } else if (!enemyList.includes(sprite)) return devPrint(`unknown sprite "${sprite}"`, true);
        devPrint(`fight: ${sprite} (${enemySprites[sprite].type}${enemySprites[sprite].rare ? ', rare' : ''})`);
        liveFight(() => enemyNamed(sprite), f('arrival'));
    },
};

function afterWizardChange() {
    drawWizard();
    updateHeading();
    devPrint(`level ${state.player.lvl}`);
}

// What the notes box says when no mode is open: where the game stands.
// The last lines the console shows, newest first, as plain text (so a capture says what he was doing).
function consoleLines(count) {
    return [...document.querySelectorAll('#consoleContent .cl')].slice(0, count).map((l) => '  ' + l.textContent.replace(/\s+/g, ' ').trim());
}

function gameDetails() {
    const p = state.player, zone = zones[state.zone.current];
    const back = String(ui.currentBackGround || ''), fill = fillingInfo(back);      // the scene on show: a filling scene says what it is made of, so a wrong one can be traced
    const cross = run.crossing && run.crossing.steps ? `Crossing: ${run.crossing.steps.map((s) => s.scene + (s.filling ? '*' : '')).join(' > ')} (* filling)` : '';
    return [
        'Game test',
        `Wizard: level ${p.lvl}, HP ${Math.floor(p.hp)} / ${Math.floor(p.hpBase)}, gold ${Math.floor(p.gold)}, faith ${Math.floor(p.faith)}`,
        `Zone: ${zone ? zone.name : state.zone.current}, stage ${state.zone.stage}`,
        `Background: ${back || '(none)'}${ui.mirrored ? ', mirrored' : ''}`,
        ...(fill || []),
        ...(cross ? [cross] : []),
        `On the scene: ${state.npc || 'nothing'}${fight.bossCombat ? ' (boss fight)' : fight.hydraCombat ? ' (hydra fight)' : ''}`,
        `Speed x${loop.getSpeed()}${run.pause ? ', paused' : ''}`,
        `Loop: ${JSON.stringify(loop.loopInfo())}; last event ${run.previousEvent}, step ${run.multipleEventsCounter}`,
        'Console (newest first):',
        ...consoleLines(10),
    ].join(String.fromCharCode(10));
}

// ---------------------------------------------------------------- modes (the right panel)
// One mode open at a time: src/dev/sounds.js or src/dev/art.js. The game waits while it is open.

let mode = null, modeName = '';
const modeTools = () => ({ resetScene, setSpeed, devPrint, closed() { mode = null; modeName = ''; setNoteSource(gameDetails); resetScene(); nextEvent(); } });

function openMode(name) {
    if (modeName == name) return;
    closeMode(false);
    modeName = name;
    import(`./${name}.js`)
        .then((m) => { mode = m; return m.open(modeTools()); })
        .catch((error) => { modeName = ''; devPrint(`${name} mode failed: ${error.message}`, true); console.error(error); });
}

// Close the open mode (resume: the game goes on afterwards).
function closeMode(resume = true) {
    if (!mode) return;
    const m = mode;
    mode = null; modeName = '';
    m.close(resume);
}

// End whatever is happening (event, fight, walk, fade, scroll clocks) and put the wizard back
// in his place at full health, with no enemy on the scene.
function resetScene() {
    loop.stopAll();
    endEvent();
    Object.assign(fight, { bossCombat: false, hydraCombat: false, enemy: '', enemyAndNumber: '', enemyHP: 0,
        polymorphed: false, pjDead: false, autorevive: '', bossMultiplier: 1, bossGoldMultiplier: 1 });
    Object.assign(ui, { petrified: false, wizardOffset: 0, findSpot: null });
    run.pause = false;
    run.forceEntrance = undefined;
    state.player.hp = Math.floor(state.player.hpBase);
    clearNPC();
    showStage();
    drawWizard();
    updateHeading();
}

// A real fight now: the current event ends, setup() prepares it (zone, chances) and returns
// the event to force, which starts right away; config changes last until it is picked.
function liveFight(setup, arrival) {
    resetScene();
    const first = setup();
    showStage();
    run.forceOnce = first.event;
    run.forceEnemy = first.enemy;
    run.forceEntrance = arrival || undefined;
    const watch = setInterval(() => {
        if (run.forceOnce === undefined) { restoreOverrides(); clearInterval(watch); }
    }, 50);
    nextEvent();
}

function bossIn(zone) {
    moveTo(zone);
    override('balance', { pGetBoss: 1, pGetGuardian: 0, pGetHydra: 0 });
    return { event: EVENT.enemy };
}

// (this marks the hydra mystery solved for the current wizard)
function hydraIn(zone, hydra, heads) {
    moveTo(zone);
    state.hydraMysteryResolved = true;
    state.hydraHeads[hydra] = heads;
    override('balance', { pGetHydra: 1, pGetGuardian: 0 });
    return { event: EVENT.enemy };
}

function enemyNamed(sprite) {
    return { event: normalEnemy(), enemy: sprite };
}

function setSpeed(factor) {
    loop.setSpeed(factor);
    try { sessionStorage.setItem(SPEED_KEY, factor); } catch (e) { /* private mode */ }
    if (bar) bar.speed.textContent = factor == 1 ? '' : `speed x${factor}`;
}

// ---------------------------------------------------------------- running a scenario

function runScenario(index) {
    try { localStorage.setItem(PENDING_KEY, String(index)); } catch (e) { return devPrint('no localStorage', true); }
    saveGame();
    location.reload();
}

// After the reload: prepare the wizard and queue the forced event (main.js waits for this
// file before starting the game).
function preparePending() {
    let index;
    try {
        index = localStorage.getItem(PENDING_KEY);
        localStorage.removeItem(PENDING_KEY);
    } catch (e) { return; }
    const scenario = scenarios[index];
    if (index === null || !scenario) return;
    if (state.firstUse) return console.warn('[dev] create a wizard first');
    const first = scenario.setup() || {};
    run.forceOnce = first.event;
    run.forceEnemy = first.enemy;
    saveGame();
    // the overrides last until the forced event has been picked
    const watch = setInterval(() => {
        if (run.forceOnce === undefined) { restoreOverrides(); clearInterval(watch); }
    }, 50);
    return scenario;
}

// ---------------------------------------------------------------- the dev panel (left side)

// Messages of the dev tools: in the panel's log (and the browser console), not in the game's.
function devPrint(text, error = false) {
    console[error ? 'warn' : 'log']('[dev]', text);
    if (!bar) return;
    const line = document.createElement('div');
    line.textContent = text;
    if (error) line.style.color = '#f88';
    bar.log.prepend(line);
    while (bar.log.childElementCount > 40) bar.log.lastChild.remove();
}

// Command line: runs typed code in the page (like v1's exe()), with `dev` for the game.
function runCommand(code) {
    try {
        const result = (0, eval)(code);
        devPrint(`> ${code}\n${String(result)}`);
    } catch (error) {
        devPrint(`> ${code}\nerror: ${error.message}`, true);
    }
}

const OPEN_KEY = 'wizardidle2:devOpenGroups2';     // which menus are unfolded, in this browser

let bar;
function buildBar(prepared) {
    const panel = sidePanel('left', 'Dev tools');
    const groups = [...new Set(actions.map((a) => a.group))];
    const button = (value, label, title = '') => `<button data-run="${value}" title="${title.replace(/"/g, '&quot;')}">${label}</button>`;
    const groupHtml = (g) => {
        let html = '';
        actions.forEach((a, i) => {
            if (a.group != g) return;
            if (a.sub) html += `<div class="devSub">${a.sub}</div>`;
            html += button(`a${i}`, a.name);
        });
        return html;
    };
    const section = (key, title, inner) => `<details data-key="${key}"><summary>${title}</summary>${inner}</details>`;
    const pickers = pickerHtml();
    panel.body.innerHTML = `
        <div class="row"><span class="muted devSpeed"></span></div>
        ${section('Modes', 'Modes', `<div class="devList">${groupHtml('Modes')}</div>`)}
        ${Object.entries(pickers).map(([key, inner]) => section(key, key, `<div data-picker="${key}">${inner}</div>`)).join('')}
        ${section('Scenarios', 'Scenarios (reload the page)', `<div class="row"><select class="devScenario">${scenarios.map((sc, i) => `<option value="${i}">${sc.name}</option>`).join('')}</select>
            <button data-do="scenario">Run</button></div>`)}
        ${section('Main quest', 'Main quest tests (reload the page)', `<div class="row"><select class="devMainTest">${mainTests.map((sc, i) => `<option value="${i}">${sc.name}</option>`).join('')}</select>
            <button data-do="mainTest">Run</button></div>`)}
        ${groups.filter((g) => g != 'Modes').map((g) => section(g, g, `<div class="devList">${groupHtml(g)}</div>`)).join('')}
        ${section('Command', 'Command line', `<div class="row"><input type="text" placeholder="e.g. dev.state.player.gold = 5000" spellcheck="false"></div>`)}
        <div class="note devCheck"></div>
        <div class="log"></div>`;
    buildNotesBox(panel.body);

    bar = { root: panel.root, check: panel.body.querySelector('.devCheck'), speed: panel.body.querySelector('.devSpeed'),
        log: panel.body.querySelector('.log') };

    const scenarioList = panel.body.querySelector('.devScenario');
    const showCheck = () => { bar.check.textContent = `Check: ${scenarios[scenarioList.value].check}`; };
    scenarioList.onchange = showCheck;
    const mainList = panel.body.querySelector('.devMainTest');
    mainList.onchange = () => { bar.check.textContent = `Check: ${mainTests[mainList.value].check}`; };
    panel.body.onclick = (e) => {
        const d = e.target.dataset || {};
        if (d.do == 'scenario') return runScenario(Number(scenarioList.value));
        if (d.do == 'mainTest') return runMainTest(Number(mainList.value));
        if (d.do) {                                 // a picker's button: read the lists of its section
            const box = e.target.closest('[data-picker]');
            const f = (name) => { const node = box.querySelector(`[data-f="${name}"]`); return node.type == 'checkbox' ? node.checked : node.value; };
            bar.check.textContent = '';
            return pickerActions[d.do](f);
        }
        if (d.run) { bar.check.textContent = ''; actions[d.run.slice(1)].run(); }
    };
    // the hydra's head list follows the hydra
    const hydra = panel.body.querySelector('[data-f="hydra"]'), heads = panel.body.querySelector('[data-f="heads"]');
    const fillHeads = () => { heads.innerHTML = Array.from({ length: HYDRA_MAX[hydra.value] }, (_, i) => `<option>${i + 1}</option>`).join(''); };
    hydra.onchange = fillHeads;
    fillHeads();
    // the level list starts at the wizard's level
    const level = panel.body.querySelector('[data-f="level"]');
    level.value = String(LEVELS.filter((l) => l <= state.player.lvl).pop() || 1);
    panel.body.querySelector('[data-key="Command"] input').onkeydown = (e) => {
        if (e.key == 'Enter' && e.target.value.trim()) { runCommand(e.target.value); e.target.select(); }
    };

    // unfolded menus are remembered
    let open = [];       // every menu starts folded
    try { open = JSON.parse(localStorage.getItem(OPEN_KEY)) || open; } catch (e) { /* private mode */ }
    for (const d of panel.body.querySelectorAll('details')) {
        d.open = open.includes(d.dataset.key);
        d.ontoggle = () => {
            const now = [...panel.body.querySelectorAll('details')].filter((x) => x.open).map((x) => x.dataset.key);
            try { localStorage.setItem(OPEN_KEY, JSON.stringify(now)); } catch (e) { /* private mode */ }
        };
    }

    // Help > Developer tools hides or shows the dev panel, remembered in this browser
    let hidden = false;
    try { hidden = localStorage.getItem(HIDDEN_KEY) == '1'; } catch (e) { /* private mode */ }
    panel.root.style.display = hidden ? 'none' : '';
    document.body.dataset.devPanel = hidden ? 'off' : 'on';     // read by the Settings switch
    document.addEventListener('wizardidle:toggleDevBar', () => {
        hidden = !hidden;
        panel.root.style.display = hidden ? 'none' : '';
        document.body.dataset.devPanel = hidden ? 'off' : 'on';
        try { localStorage.setItem(HIDDEN_KEY, hidden ? '1' : '0'); } catch (e) { /* private mode */ }
    });

    if (prepared) bar.check.textContent = `Running "${prepared.name}". Check: ${prepared.check}`;
    else if (preparedMain) bar.check.textContent = `Running "${preparedMain.name}". Check: ${preparedMain.check}`;
}

// ---------------------------------------------------------------- start

const prepared = preparePending();
const preparedMain = prepareMainTest();
let savedSpeed = 1;
try { savedSpeed = Number(sessionStorage.getItem(SPEED_KEY)) || 1; } catch (e) { /* private mode */ }
buildBar(prepared);
setSpeed(savedSpeed);
setNoteSource(gameDetails);

// For the command line and the browser console.
window.dev = { state, world, config, run, fight, ui, loop, scenarios, actions, setLevel, setSpeed, runScenario, openMode, closeMode };
