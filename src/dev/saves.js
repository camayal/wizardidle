// Wizard Idle - dev tools: checkpoints (the whole save kept under a name) and the quick new wizard.
// A checkpoint is a copy of the game's two localStorage entries (state.js: wizardidle2:save and wizardidle2:world) under a dev key. Loading one writes them back and
// reloads the page without saving the running wizard over them (state.js reloadAway). A new wizard skips the name screen with an auto name and starts the real
// Prologue the way a new player gets it: no save, the name screen, Start.
import { state, saveGame, deleteSave, reloadAway } from '../state.js';
import { qs } from '../quests.js';
import { randomName } from '../combat.js';
import { el } from '../ui/dom.js';
import { realKill } from '../ui/menu.js';

const SAVE_KEY = 'wizardidle2:save', WORLD_KEY = 'wizardidle2:world';
const CHECK_KEY = 'wizardidle2:devCheckpoints';      // { name: { at, save, world, label } }
const NEW_KEY = 'wizardidle2:devNewWizard';            // { persona, name, play } read once after the reload
const KEEP_AUTO = 5;

let say = () => {};
export const init = (print) => { say = print; };
const read = () => { try { return JSON.parse(localStorage.getItem(CHECK_KEY)) || {}; } catch (e) { return {}; } };
const write = (all) => { try { localStorage.setItem(CHECK_KEY, JSON.stringify(all)); return true; } catch (e) { say('the browser refused to store the checkpoint (full?)', true); return false; } };

export function saveCheckpoint(name, auto = false) {
    saveGame();
    const all = read();
    const label = `${state.player.name} lvl ${state.player.lvl}, step ${(state.main || {}).step || '-'}, path ${(state.main || {}).path || '-'}`;
    all[name] = { at: Date.now(), auto, label, save: localStorage.getItem(SAVE_KEY), world: localStorage.getItem(WORLD_KEY) };
    const autos = Object.entries(all).filter(([, v]) => v.auto).sort((a, b) => b[1].at - a[1].at);
    autos.slice(KEEP_AUTO).forEach(([k]) => delete all[k]);
    if (write(all)) say(`checkpoint "${name}" saved (${label})`);
}
export function loadCheckpoint(name) {
    const c = read()[name];
    if (!c) return say(`no checkpoint "${name}"`, true);
    try {
        if (c.save) { const data = JSON.parse(c.save); if (data.meta) data.meta.lastSeen = Date.now(); localStorage.setItem(SAVE_KEY, JSON.stringify(data)); } else localStorage.removeItem(SAVE_KEY);
        if (c.world) localStorage.setItem(WORLD_KEY, c.world);
    } catch (e) { return say(`could not load: ${e.message}`, true); }
    say(`loading "${name}": reloading`);
    reloadAway();       // saving stops, so the running wizard is not written over it
}
export function deleteCheckpoint(name) { const all = read(); delete all[name]; write(all); say(`checkpoint "${name}" deleted`); }
export const listCheckpoints = () => Object.entries(read()).sort((a, b) => b[1].at - a[1].at).map(([name, v]) => ({ name, at: v.at, label: v.label }));

// The current wizard is kept as an automatic checkpoint, then forgotten (the world stays), and the page reloads into the name screen.
export function newWizard({ persona, play } = {}) {
    saveCheckpoint(`auto: before new wizard ${new Date().toTimeString().slice(0, 8)}`, true);
    try { localStorage.setItem(NEW_KEY, JSON.stringify({ persona: persona || qs().persona, name: randomName(), play: play || null })); } catch (e) { return say('no localStorage', true); }
    deleteSave();
    location.reload();
}
// Kill the wizard the real way (cemetery, the last fall, reload) and start a new one of this persona.
export function killAndNew(persona) {
    saveCheckpoint(`auto: before kill ${new Date().toTimeString().slice(0, 8)}`, true);
    try { localStorage.setItem(NEW_KEY, JSON.stringify({ persona, name: randomName(), play: null })); } catch (e) { return say('no localStorage', true); }
    realKill();
}
// At load, before the game starts (state is a fresh wizard with no save): give him the name and persona, and press Start on the name screen.
// Returns { play } when a new wizard was asked for.
export function prepareNewWizard() {
    let n;
    try { n = JSON.parse(localStorage.getItem(NEW_KEY)); localStorage.removeItem(NEW_KEY); } catch (e) { return null; }
    if (!n || !state.firstUse) return null;
    state.player.name = String(n.name).slice(0, 12);
    qs().persona = n.persona;
    const press = setInterval(() => {
        const launcher = el('launcher'), start = el('startBtn');
        if (!launcher || !start || !launcher.offsetWidth || !el('inputName').value) return;
        clearInterval(press);
        start.click();
    }, 200);
    return n;
}

export function html() {
    return `<div class="row"><input type="text" data-s="name" placeholder="checkpoint name" spellcheck="false"><button data-act="cpSave">Save</button></div>
        <div data-s="list"></div>
        <div class="row">New wizard: <button data-act="newGreedy">greedy (A)</button><button data-act="newCurious">curious (B)</button><button data-act="newPious">pious (C)</button>
            <button data-act="newKeep" title="the personality chosen in Wizard">as chosen</button></div>
        <div class="row">Kill him and start anew: <button data-act="killGreedy">greedy</button><button data-act="killCurious">curious</button><button data-act="killPious">pious</button>
            <span class="muted">(he goes to the cemetery)</span></div>`;
}
export function wire(root) {
    const list = root.querySelector('[data-s="list"]'), name = root.querySelector('[data-s="name"]');
    const paint = () => {
        list.innerHTML = listCheckpoints().map((c) => `<div class="row"><span><b>${c.name}</b> <span class="muted">${new Date(c.at).toLocaleString()} ${c.label}</span></span>
            <button data-act="cpLoad" data-name="${c.name.replace(/"/g, '&quot;')}">Load</button><button data-act="cpDel" data-name="${c.name.replace(/"/g, '&quot;')}">Delete</button></div>`).join('') || '<span class="muted">no checkpoints</span>';
    };
    paint();
    setInterval(() => { if (!root.contains(document.activeElement) || document.activeElement.tagName === 'BUTTON') paint(); }, 2000);
    const after = (fn) => (t) => { fn(t); paint(); };
    return {
        cpSave: after(() => saveCheckpoint(name.value.trim() || `checkpoint ${new Date().toTimeString().slice(0, 8)}`)),
        cpLoad: (t) => loadCheckpoint(t.dataset.name), cpDel: after((t) => deleteCheckpoint(t.dataset.name)),
        newGreedy: () => newWizard({ persona: 'greedy' }), newCurious: () => newWizard({ persona: 'curious' }), newPious: () => newWizard({ persona: 'pious' }),
        newKeep: () => newWizard({}),
        killGreedy: () => killAndNew('greedy'), killCurious: () => killAndNew('curious'), killPious: () => killAndNew('pious'),
    };
}
