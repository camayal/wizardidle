// Wizard Idle - the translucent HP / gold / faith bar while a scroll is open, on any device.
// The scroll hides the heading, so when HP, gold or faith change meanwhile (a fight, a find, a gift, a toll) the same
// translucent bar as the phone landscape HUD shows for a moment: along the top of the scene where the scene is in
// view, or over the scroll in phone landscape, where the scroll covers the whole screen.

import { ui } from '../runtime.js';
import { art } from '../media.js';
import { el } from './dom.js';
import { isLandscapeMobile } from './layout.js';

const SHOW_MS = 3000;
const last = {};
let bar, timer;

function build() {
    bar = document.createElement('div');
    bar.id = 'scrollHud';
    bar.style.cssText = 'position:absolute;display:none;z-index:160;pointer-events:none;box-sizing:border-box;background:rgba(12,8,6,0.55);' +
        'color:#f5ebd6;text-shadow:1px 1px 0 #000;font-family:munroregular;align-items:center;justify-content:space-around;transition:opacity .3s ease;opacity:0';
    bar.innerHTML = ['hp', 'gold', 'fe'].map((id) => `<span><img data-for="${id}" style="vertical-align:middle;margin-right:.3em"> <span data-v="${id}"></span></span>`).join('');
    document.body.appendChild(bar);
}

// Where the bar goes: over the scroll in phone landscape while a scroll covers the screen, else along the top of the scene (wherever the layout has put it now).
function place() {
    const W = window.innerWidth, H = window.innerHeight, u = ui.objectSize / 256;
    const hudH = Math.max(20, Math.round(15 * u)), fontPx = Math.max(9, Math.round(9.375 * u));
    let left, top, width;
    if (ui.scrollCurrentContent && isLandscapeMobile()) {
        width = Math.min(W * 0.9, H * 1.35); left = (W - width) / 2; top = H * 0.02;
    } else {
        const r = el('esceneCanvas').getBoundingClientRect();
        width = r.width; left = r.left + window.scrollX; top = r.top + window.scrollY;
    }
    Object.assign(bar.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${hudH}px`, fontSize: `${fontPx}px`, lineHeight: `${hudH}px` });
    for (const id of ['hp', 'gold', 'fe']) {
        const img = bar.querySelector(`[data-for="${id}"]`);
        img.style.height = img.style.width = `${fontPx}px`;
    }
}

// The values and the heart picture as they are now (the heart follows HP while the bar is up).
function refresh() {
    const icons = { hp: el('hpIcon').src, gold: art('gold'), fe: art('spirit') };
    for (const id of Object.keys(icons)) {
        const img = bar.querySelector(`[data-for="${id}"]`);
        if (img.src !== icons[id]) img.src = icons[id];
        bar.querySelector(`[data-v="${id}"]`).textContent = last[id];
    }
}

function show() {
    if (!bar) build();
    bar.style.display = 'flex';
    place();
    refresh();
    bar.style.opacity = 1;
    clearTimeout(timer);
    timer = setTimeout(() => { bar.style.opacity = 0; timer = setTimeout(() => { bar.style.display = 'none'; }, 350); }, SHOW_MS);
}

const visible = () => bar && bar.style.display !== 'none';

function check() {
    let changed = false;
    for (const id of ['hp', 'gold', 'fe']) {
        const text = el(id).textContent;
        if (last[id] !== undefined && last[id] !== text) changed = true;
        last[id] = text;
    }
    if (changed && ui.scrollCurrentContent) show();
    else if (visible()) refresh();        // still up (the scroll may have closed meanwhile): keep it current until its time is out
}

export function watchScrollHud() {
    const observer = new MutationObserver(check);
    for (const id of ['hp', 'gold', 'fe']) observer.observe(el(id), { childList: true, characterData: true, subtree: true });
    observer.observe(el('hpIcon'), { attributes: true, attributeFilter: ['src'] });      // the heart changes with the HP share
    document.addEventListener('wizardidle:layout', () => { if (visible()) place(); });      // the scroll closed or the window turned: follow the scene
    check();
}
