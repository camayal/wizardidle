// Wizard Idle v2 - entry point.
// Wires the page to the game. In v1 this was done with inline onclick="..." attributes,
// which can't see functions that live inside ES modules.

import { initialName, setName } from './game.js';
import { closeToolbarDrawer, hasWideScrollColumn, responsiveLayout, toggleToolbarDrawer } from './ui/layout.js';
import { repaintDiceTable } from './ui/diceTable.js';
import { repaintTrophyWall } from './ui/trophyWall.js';
import { wizardBtn, journalBtn, recordsBtn, killBtn, mapBtn, helpBtn, btnCloseEvent, openToolbarScroll } from './ui/menu.js';
import { pjBtn, centerBtn, npcBtn } from './divine.js';
import { el } from './ui/dom.js';
import { watchScrollHud } from './ui/scrollHud.js';
import { setupMapZoom } from './ui/mapZoom.js';
import { DEV } from './config.js';
import { claimWorld, startParadox, watchDimensions } from './dimension.js';
import { allowSaving, state } from './state.js';
import { ui } from './runtime.js';
import { printIn } from './ui/render.js';

// Handlers are assigned as .onclick properties (not addEventListener) on purpose:
// the toolbar can replace an open scroll without stacking multiple listeners.
const clickHandlers = {
    startBtn: () => { setName(); openDefaultMap(); },
    btn1: wizardBtn,
    btn2: journalBtn,
    btn3: recordsBtn,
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
const offlineButton = el('offlineProgressButton');
const offlinePrint = printIn('journey');
let offlineLine = 'Offline copy: not reported yet';
let offlineFailed = false;

// The hourglass button (img/ui/hourglass_c2, ring_*): the ring fills in 24 steps as the files are saved; it shows a check when
// ready and cracks red when something failed. A click says the state in the game console (a failed copy is retried).
function updateOfflineStatus({ cached, total, failed = 0 }) {
    const saved = Math.min(cached, total || 0);
    offlineFailed = !total || Boolean(failed);
    offlineButton.dataset.state = offlineFailed ? 'failed' : saved === total ? 'done' : 'busy';
    offlineButton.style.setProperty('--ring-step', total ? Math.round(24 * saved / total) : 0);
    offlineLine = !total ? 'Offline files unavailable. Connect and click the hourglass to retry'
        : failed ? 'Offline copy incomplete. Connect and click the hourglass to retry'
        : saved === total ? 'Offline copy ready'
        : `Offline copy: ${Math.floor(100 * saved / total)}% saved`;
    offlineButton.title = offlineButton.ariaLabel = offlineLine;
}

async function retryOffline() {
    try {
        const registration = await navigator.serviceWorker.ready;
        const worker = navigator.serviceWorker.controller || registration.active;
        if (!worker) throw new Error('No active service worker is available');
        offlineButton.dataset.state = 'busy';
        worker.postMessage({ type: 'OFFLINE_RETRY' });
    } catch (error) {
        console.warn('[offline] retry not available:', error);
    }
}

if ('serviceWorker' in navigator) {
    if (!DEV) offlineButton.hidden = false;
    if (DEV && new URLSearchParams(location.search).has('ring')) {      // localhost preview: ?ring=1 shows the button and plays a made-up download, then a failed one (?ring=fail stops there)
        offlineButton.hidden = false;
        let step = 0;
        const demo = setInterval(() => {
            step++;
            if (step <= 20) updateOfflineStatus({ cached: step, total: 20 });
            else if (new URLSearchParams(location.search).get('ring') === 'fail') { updateOfflineStatus({ cached: 12, total: 20, failed: 1 }); clearInterval(demo); }
            else clearInterval(demo);
        }, 700);
    }
    offlineButton.onclick = () => { offlinePrint(`<i>${offlineLine}</i>`, true); if (offlineFailed) retryOffline(); };
    navigator.serviceWorker.addEventListener('message', ({ data }) => {
        if (data?.type === 'OFFLINE_PROGRESS') updateOfflineStatus(data);
        if (data?.type === 'OFFLINE_ERROR') updateOfflineStatus({ cached: 0, total: 0 });
    });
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
