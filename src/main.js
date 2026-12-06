// Wizard Idle v2 - entry point.
// Wires the page to the game. In v1 this was done with inline onclick="..." attributes,
// which can't see functions that live inside ES modules.

import { initialName, setName } from './game.js';
import { closeToolbarDrawer, hasWideScrollColumn, responsiveLayout, toggleToolbarDrawer } from './ui/layout.js';
import { repaintDiceTable } from './ui/diceTable.js';
import { repaintTrophyWall } from './ui/trophyWall.js';
import { archBtn, faithBtn, statsBtn, killBtn, mapBtn, helpBtn, btnCloseEvent, openToolbarScroll } from './ui/menu.js';
import { pjBtn, centerBtn, npcBtn } from './divine.js';
import { el } from './ui/dom.js';
import { watchScrollHud } from './ui/scrollHud.js';
import { setupMapZoom } from './ui/mapZoom.js';
import { DEV } from './config.js';
import { claimWorld, startParadox, watchDimensions } from './dimension.js';
import { allowSaving, state } from './state.js';
import { ui } from './runtime.js';

// Handlers are assigned as .onclick properties (not addEventListener) on purpose:
// the toolbar can replace an open scroll without stacking multiple listeners.
const clickHandlers = {
    startBtn: () => { setName(); openDefaultMap(); },
    btn1: faithBtn,
    btn2: archBtn,
    btn3: statsBtn,
    btn4: mapBtn,
    btn5: killBtn,
    btn6: helpBtn,
    toolbarToggle: toggleToolbarDrawer,
    pjDivineBtn: pjBtn,
    centerDivineBtn: centerBtn,
    npcDivineBtn: npcBtn,
    btnClose: btnCloseEvent,
};

function openDefaultMap() {
    if (!state.firstUse && hasWideScrollColumn() && !ui.scrollCurrentContent) mapBtn();
}

for (const [id, handler] of Object.entries(clickHandlers)) {
    el(id).onclick = () => {
        if (id.startsWith('btn')) closeToolbarDrawer();
        if (["btn1", "btn2", "btn3", "btn4", "btn5", "btn6"].includes(id)) openToolbarScroll(handler);
        else handler();
    };
}

watchScrollHud();
setupMapZoom();
window.addEventListener('resize', () => { responsiveLayout(); repaintDiceTable(); repaintTrophyWall(); });
window.addEventListener('load', () => responsiveLayout());

// Offline mode (service-worker.js). Registered after load so storing ~6 MB of art and
// sound doesn't slow down the first visit.
// While developing (DEV) there is no offline worker, and one left from earlier is removed, so
// the game always runs the files on disk.
const offlineStatus = el('offlineStatus');
const offlineStatusText = el('offlineStatusText');
const offlineProgress = el('offlineProgress');
const offlineProgressFill = el('offlineProgressFill');
const offlineRetry = el('offlineRetry');
let offlineStatusTimer;

function fitOfflineStatus() {
    const consoleWidth = el('backConsole').getBoundingClientRect().width;
    offlineStatus.style.width = consoleWidth
        ? `${Math.min(consoleWidth, window.innerWidth * 0.9)}px`
        : '';
}

window.addEventListener('load', fitOfflineStatus);
window.addEventListener('resize', fitOfflineStatus);

function showOfflineStatus({ cached, total, failed = 0 }) {
    if (!total) {
        offlineStatusText.textContent = 'Offline files unavailable. Connect and retry.';
        offlineProgress.hidden = true;
        offlineRetry.hidden = false;
    } else {
        const progress = Math.min(cached, total) / total;
        offlineProgress.setAttribute('aria-valuemax', total);
        offlineProgress.setAttribute('aria-valuenow', Math.min(cached, total));
        offlineProgress.setAttribute('aria-valuetext', `${Math.min(cached, total)} of ${total} files saved`);
        offlineProgressFill.style.setProperty('--offline-progress', progress);
        offlineProgress.hidden = false;
        offlineStatusText.textContent = failed
            ? 'Offline copy incomplete. Connect and retry.'
            : cached === total
                ? 'Offline copy ready.'
                : 'Preparing offline play...';
        offlineRetry.hidden = !failed;
    }

    offlineStatus.hidden = false;
    clearTimeout(offlineStatusTimer);
    if (!total || failed || cached === total) offlineRetry.disabled = false;
    if (total && cached === total && !failed) {
        offlineStatusTimer = setTimeout(() => { offlineStatus.hidden = true; }, 5000);
    }
}

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('message', ({ data }) => {
        if (data?.type === 'OFFLINE_PROGRESS') showOfflineStatus(data);
        if (data?.type === 'OFFLINE_ERROR') showOfflineStatus({ cached: 0, total: 0 });
    });
    offlineRetry.onclick = async () => {
        offlineRetry.disabled = true;
        try {
            const registration = await navigator.serviceWorker.ready;
            const worker = navigator.serviceWorker.controller || registration.active;
            if (!worker) throw new Error('No active service worker is available');
            worker.postMessage({ type: 'OFFLINE_RETRY' });
        } catch (error) {
            console.warn('[offline] retry not available:', error);
            offlineRetry.disabled = false;
        }
    };
    if (DEV) {
        navigator.serviceWorker.getRegistrations().then((all) => all.forEach((registration) => registration.unregister()));
    } else {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('service-worker.js').then((registration) => {
                const worker = navigator.serviceWorker.controller || registration.active;
                if (worker) worker.postMessage({ type: 'OFFLINE_CHECK' });
            }).catch((error) => console.warn('[offline] not available:', error));
        });
    }
}

// Dev tools: the test bar, only while developing (DEV is false on the live site). Loaded
// before the game starts, so a test scenario can prepare the wizard first.
// Simulation mode (?sim=1, src/dev/sim.js): a playtest run, much faster than real time.
// One world, one tab (src/dimension.js): the first tab is the original, any other is a dimension that falls apart.
const original = await claimWorld();
if (original) allowSaving();
if (new URLSearchParams(location.search).has('sim')) import('./dev/sim.js').then((sim) => sim.startSimulation(new URLSearchParams(location.search)));
else if (DEV) import('./dev/tests.js').catch((error) => console.error('[dev] test bar failed', error)).then(() => { initialName(); openDefaultMap(); });
else { initialName(); openDefaultMap(); }
if (original) watchDimensions(); else startParadox();
