// Wizard Idle - dev tools: the ultragod bar (the author's idea, 2026-12-11: the dev panel is too full).
// A thin strip of one-letter shortcuts right under the scene viewer (it floats there, the layout is not touched):
// speed (1x > 3x > 10x > pause, rotating), the next event forced (>F fight, >E explore, >S shrine, >I inn, >B study),
// map-click teleport and filling scenes on/off (the same switches as the dev panel's), quick save S and quick load L
// (a dev checkpoint named "quick").
// The bar is always there in dev; its Ultragod tick (2026-12-11, replacing a Settings switch) turns the touches on: touching the wizard arms the next enemy attack for 1M, touching the enemy
// arms the next spell for 1M (run.devEnemyHit, run.devHit in combat.js). A fallen wizard's touch still revives him,
// and a touch on the scene with no enemy (a job giver) works as in play.

import { fight, run } from '../runtime.js';
import * as loop from '../loop.js';
import { pauseToggle } from '../game.js';
import * as switches from './switches.js';
import * as saves from './saves.js';

const ON_KEY = 'wizardidle2:ultragod';
const HIT = 1000000;
const EVENTS = [['F', 1, 'fight'], ['E', 2, 'explore'], ['S', 3, 'shrine'], ['I', 4, 'inn'], ['B', 5, 'study']];
const SPEEDS = [1, 3, 10];

let say = () => {}, setSpeed = loop.setSpeed, strip, on = false;

function speedLabel() { return run.pause ? 'II' : `${loop.getSpeed()}x`; }

// 1x > 3x > 10x > pause > 1x (any other speed goes back to 1x)
function rotateSpeed() {
    if (run.pause) { pauseToggle(); setSpeed(1); return say('resumed at x1'); }
    const i = SPEEDS.indexOf(loop.getSpeed());
    if (i == SPEEDS.length - 1) { pauseToggle(); return say('paused after this event'); }
    setSpeed(i < 0 ? 1 : SPEEDS[i + 1]);
    say(`speed x${loop.getSpeed()}`);
}

function build() {
    strip = document.createElement('div');
    strip.id = 'ultragodBar';
    strip.style.cssText = 'position:fixed; z-index:50; display:flex; flex-wrap:wrap; gap:2px; align-items:center; padding:2px; ' +
        'background:rgba(30,20,10,.75); font:11px/1 sans-serif; color:#fff; box-sizing:border-box;';
    const btn = (key, label, title) => `<button data-u="${key}" title="${title}" style="font:inherit; min-width:2.2em; padding:3px 4px">${label}</button>`;
    const tick = (key, label, title) => `<label title="${title}" style="display:flex; align-items:center; gap:1px"><input type="checkbox" data-u="${key}" style="margin:0">${label}</label>`;
    strip.innerHTML = btn('speed', '1x', 'speed: 1x > 3x > 10x > pause') +
        EVENTS.map(([k, , name]) => btn('ev' + k, '&gt;' + k, `the next event is ${name}`)).join('') +
        tick('tp', 'T', 'click the map scroll to teleport (as the next event)') +
        tick('fill', 'Fl', 'filling scenes on') +
        btn('qs', 'S', 'quick save (dev checkpoint "quick")') + btn('ql', 'L', 'quick load (reloads the page)') +
        `<label style="margin-left:auto; display:flex; align-items:center; gap:2px; padding:0 3px" title="Ultragod: touch the wizard = next enemy attack 1M, touch the enemy = next spell 1M">` +
        `<input type="checkbox" data-u="godOn" style="margin:0">ULTRAGOD<span data-u="god"></span></label>`;
    document.body.appendChild(strip);
    const u = (k) => strip.querySelector(`[data-u="${k}"]`);
    strip.onclick = (e) => {
        if (e.target.closest('label')) return;       // the ticks: their change handlers do it (a repaint here would undo the tick)
        const k = e.target.dataset && e.target.dataset.u;
        if (k == 'speed') rotateSpeed();
        else if (k && k.startsWith('ev')) { const [, n, name] = EVENTS.find((x) => 'ev' + x[0] == k); run.forceOnce = n; say(`the next event is forced: ${name}`); }
        else if (k == 'qs') saves.saveCheckpoint('quick');
        else if (k == 'ql') saves.loadCheckpoint('quick');
        paint();
    };
    u('tp').onchange = () => switches.setTeleport(u('tp').checked);
    u('fill').onchange = () => switches.setFillings(u('fill').checked);
    u('godOn').onchange = () => { setOn(u('godOn').checked); say(on ? 'ultragod on' : 'ultragod off'); };
    paint();
    setInterval(paint, 300);
}

// Follow the scene (it moves when a scroll opens or the window turns) and the game's switches.
function paint() {
    const scene = document.getElementById('esceneCanvas');
    const r = scene && scene.getBoundingClientRect();
    if (!r || !r.width || getComputedStyle(scene).display == 'none') { strip.style.display = 'none'; return; }
    Object.assign(strip.style, { display: 'flex', left: `${r.left}px`, top: `${r.bottom}px`, width: `${r.width}px` });
    const u = (k) => strip.querySelector(`[data-u="${k}"]`);
    u('speed').textContent = speedLabel();
    for (const [k, n] of EVENTS) u('ev' + k).style.outline = run.forceOnce == n ? '2px solid #fc4' : '';
    if (document.activeElement != u('tp')) u('tp').checked = switches.teleportIsOn();
    if (document.activeElement != u('fill')) u('fill').checked = !run.noFillings;
    u('godOn').checked = on;
    u('god').textContent = `${run.devEnemyHit !== undefined ? ' wiz' : ''}${run.devHit ? ' foe' : ''}`;
}

// The god's touches, caught before the game's own handlers (capture phase).
function touch(e) {
    if (!on || !e.target.closest) return;
    if (e.target.closest('#pjDivineBtn') && !fight.pjDead) {
        run.devEnemyHit = HIT;
        say(fight.enemy ? 'ultragod: the next enemy attack hits for 1M' : 'ultragod: the next enemy attack (next fight) hits for 1M');
    } else if (e.target.closest('#npcDivineBtn') && fight.enemy) {
        run.devHit = HIT;
        say('ultragod: the next spell hits for 1M');
    } else return;
    e.preventDefault();
    e.stopPropagation();
}

function setOn(value) {
    on = !!value;
    try { localStorage.setItem(ON_KEY, on ? '1' : '0'); } catch (e) { /* private mode */ }
    if (strip) paint();
}

export function init(tools) {
    say = tools.print || say;
    setSpeed = tools.setSpeed || setSpeed;
    try { on = localStorage.getItem(ON_KEY) == '1'; } catch (e) { /* private mode */ }
    setOn(on);
    document.addEventListener('click', touch, true);
    build();
}
