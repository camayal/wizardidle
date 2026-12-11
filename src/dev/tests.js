// Wizard Idle v2 - dev tools: the dev panel (only while developing).
//
// Loaded by main.js only when DEV is true in config.js; the deploy sets it to false, so
// players never get this file. A panel beside the game (src/dev/panel.js) has:
//   - modes, opened in a panel on the other side (sounds, art, travel, areas, hotspots, music, texts);
//     the game waits while one is open;
//   - quick actions (speed, pause, back to the game), a command line and the author's notes box.
// (The old scenarios, pickers and main quest tests were removed; tag devtools-v1 has them.)

import { config } from '../config.js';
import { state, world } from '../state.js';
import { fight, run, ui } from '../runtime.js';
import { fillingInfo } from '../fillingScenes.js';
import * as loop from '../loop.js';
import { zones } from '../data/zones.js';
import { pauseToggle } from '../game.js';
import { clearNPC, drawWizard, loadNPC, showStage, updateHeading } from '../ui/render.js';
import { endEvent, nextEvent } from '../events.js';
import { sidePanel, placeAll } from './panel.js';
import { buildNotesBox, setNoteSource } from './notes.js';
import * as wizardTools from './wizardTools.js';
import * as chapterTools from './chapterTools.js';
import * as switches from './switches.js';
import * as saves from './saves.js';
import * as ultragod from './ultragod.js';
import { faithMax } from '../faith.js';
import { beliefLevel } from '../belief.js';

const SPEED_KEY = 'wizardidle2:devSpeed';
const HIDDEN_KEY = 'wizardidle2:devBarHidden';    // hidden from Help > Developer tools
const EVENT = { enemy: 1, explore: 2, shrine: 3, inn: 4, study: 5 };

// The next event (only the next one) is this one; the game runs it normally.
function forceNext(event, name) {
    run.forceOnce = event;
    devPrint(`the next event is forced: ${name}`);
}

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

    { group: 'Force', name: 'Fight', run() { forceNext(EVENT.enemy, 'fight'); } },
    { group: 'Force', name: 'Explore', run() { forceNext(EVENT.explore, 'explore'); } },
    { group: 'Force', name: 'Shrine', run() { forceNext(EVENT.shrine, 'shrine'); } },
    { group: 'Force', name: 'Inn', run() { forceNext(EVENT.inn, 'inn'); } },
    { group: 'Force', name: 'Study', run() { forceNext(EVENT.study, 'study'); } },

    { group: 'Game', name: 'Speed x1', run() { setSpeed(1); } },
    { group: 'Game', name: 'Speed x10', run() { setSpeed(10); } },
    { group: 'Game', name: 'Speed x100', run() { setSpeed(100); } },
    { group: 'Game', name: 'Speed x1000', run() { setSpeed(1000); } },
    { group: 'Game', name: 'Pause / resume', run() { pauseToggle(); devPrint(run.pause ? 'paused after this event' : 'resumed'); } },
    { group: 'Game', name: 'Crisp pixels on / off', run() {
        ui.crisp = !ui.crisp;
        document.documentElement.classList.toggle('crisp', ui.crisp);
        drawWizard();
        if (state.npc) loadNPC(state.npc);
        devPrint(ui.crisp ? 'crisp pixels' : 'smoothed (as before 2.2)');
    } },
    { group: 'Game', name: 'Back to the game (end the scene, next event)', run() { closeMode(); resetScene(); nextEvent(); } },

];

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
        `Wizard: level ${p.lvl}, HP ${Math.floor(p.hp)} / ${Math.floor(p.hpBase)}, gold ${Math.floor(p.gold)}, faith ${Math.floor(p.faith)} / ${Math.floor(faithMax())}`,
        `Belief: ${Math.round(p.belief)} (${beliefLevel()}), persona ${(state.quests || {}).persona}`,
        ...chapterTools.statusLines(),
        'Story log (newest first):',
        ...chapterTools.storyLines(8).map((l) => '  ' + l),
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
const modeTools = () => ({ resetScene, setSpeed, devPrint, closed() { mode = null; modeName = ''; widePanel(true); setNoteSource(gameDetails); resetScene(); nextEvent(); } });

// The left panel is wide when no mode is open.
function widePanel(wide) {
    if (bar && bar.panel) { bar.panel.maxWidth = wide ? 780 : 520; placeAll(); }
}

function openMode(name) {
    if (modeName == name) return;
    closeMode(false);
    widePanel(false);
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
    widePanel(true);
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

function setSpeed(factor) {
    loop.setSpeed(factor);
    try { sessionStorage.setItem(SPEED_KEY, factor); } catch (e) { /* private mode */ }
    if (bar) bar.speed.textContent = `speed x${factor}`;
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
function buildBar() {
    const panel = sidePanel('left', 'Dev tools');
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
    panel.body.innerHTML = `
        <div class="devStatus" style="border:1px solid #d8cfc0;background:#fff;padding:4px 6px;margin-bottom:4px;font-size:11px;height:12.5em;overflow:auto"></div>
        <div class="row" style="min-height:1.4em"><span class="muted devSpeed" style="display:inline-block;min-width:8em">speed x1</span></div>
        ${section('Switches', 'Switches (next spell, next attack, teleport)', switches.html())}
        ${section('Map', 'Chapter map', '<div class="devMap" style="font-size:11px"></div>')}
        ${section('Wizard', 'Wizard', wizardTools.html())}
        ${section('Saves', 'Checkpoints and new wizard', saves.html())}
        ${section('Force', 'Force the next event', `<div class="devList">${groupHtml('Force')}</div>`)}
        ${section('Modes', 'Modes', `<div class="devList">${groupHtml('Modes')}</div>`)}
        ${section('Game', 'Speed and game', `<div class="devList">${groupHtml('Game')}</div>`)}
        ${section('Command', 'Command line', `<div class="row"><input type="text" placeholder="e.g. dev.state.player.gold = 5000" spellcheck="false"></div>`)}
        <div class="note devCheck"></div>
        <div class="log" style="height:9em"></div>`;
    buildNotesBox(panel.body);

    panel.maxWidth = 780;       // wide while no mode is open (a mode opens beside the game: then it narrows)
    bar = { panel, root: panel.root, check: panel.body.querySelector('.devCheck'), speed: panel.body.querySelector('.devSpeed'),
        log: panel.body.querySelector('.log') };

    const handlers = { ...wizardTools.wire(panel.body), ...saves.wire(panel.body), ...switches.wire(panel.body), ...chapterTools.wire() };
    panel.body.onclick = (e) => {
        const d = e.target.dataset || {};
        if (d.run) { bar.check.textContent = ''; actions[d.run.slice(1)].run(); }
        else if (d.act && handlers[d.act]) handlers[d.act](e.target);
    };
    // the status box and the chapter map follow the game once a second
    const statusBox = panel.body.querySelector('.devStatus'), mapBox = panel.body.querySelector('.devMap');
    const paint = () => { try { statusBox.innerHTML = chapterTools.statusHtml(); if (mapBox.offsetParent) mapBox.innerHTML = chapterTools.mapHtml(); } catch (e) { statusBox.textContent = `status error: ${e.message}`; } };
    paint();
    setInterval(paint, 1000);
    panel.body.querySelector('[data-key="Command"] input').onkeydown = (e) => {
        if (e.key == 'Enter' && e.target.value.trim()) { runCommand(e.target.value); e.target.select(); }
    };

    // unfolded menus are remembered
    let open = ['Switches', 'Map'];       // the chapter tools start unfolded, the rest folded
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
}

// ---------------------------------------------------------------- start

let savedSpeed = 1;
try { savedSpeed = Number(sessionStorage.getItem(SPEED_KEY)) || 1; } catch (e) { /* private mode */ }
const newWizard = saves.prepareNewWizard();      // a new wizard was asked for: name and persona go in before the game starts
buildBar();
wizardTools.init(devPrint);
saves.init(devPrint);
chapterTools.init({ print: devPrint });
switches.init(devPrint);
ultragod.init({ print: devPrint, setSpeed });
setSpeed(newWizard ? 1 : savedSpeed);
setNoteSource(gameDetails);

// For the command line and the browser console.
window.dev = { state, world, config, run, fight, ui, loop, actions, wizardTools, chapterTools, switches, saves, setSpeed, openMode, closeMode, resetScene };