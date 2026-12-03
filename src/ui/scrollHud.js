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

function show() {
    if (!bar) build();
    const W = window.innerWidth, H = window.innerHeight, s = ui.objectSize;
    const u = s / 256, hudH = Math.max(20, Math.round(15 * u)), fontPx = Math.max(9, Math.round(9.375 * u));
    let left, top, width;
    if (isLandscapeMobile()) {
        width = Math.min(W * 0.9, H * 1.35); left = (W - width) / 2; top = H * 0.02;
    } else {
        const r = el('esceneCanvas').getBoundingClientRect();       // the scene sits below the scroll
        width = r.width; left = r.left + window.scrollX; top = r.top + window.scrollY;
    }
    Object.assign(bar.style, { display: 'flex', left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${hudH}px`, fontSize: `${fontPx}px`, lineHeight: `${hudH}px` });
    const icons = { hp: el('hpIcon').src, gold: art('gold'), fe: art('spirit') };
    for (const id of Object.keys(icons)) {
        const img = bar.querySelector(`[data-for="${id}"]`);
        img.src = icons[id];
        img.style.height = img.style.width = `${fontPx}px`;
        bar.querySelector(`[data-v="${id}"]`).textContent = last[id];
    }
    bar.style.opacity = 1;
    clearTimeout(timer);
    timer = setTimeout(() => { bar.style.opacity = 0; timer = setTimeout(() => { bar.style.display = 'none'; }, 350); }, SHOW_MS);
}

function check() {
    let changed = false;
    for (const id of ['hp', 'gold', 'fe']) {
        const text = el(id).textContent;
        if (last[id] !== undefined && last[id] !== text) changed = true;
        last[id] = text;
    }
    if (changed && ui.scrollCurrentContent) show();
}

export function watchScrollHud() {
    const observer = new MutationObserver(check);
    for (const id of ['hp', 'gold', 'fe']) observer.observe(el(id), { childList: true, characterData: true, subtree: true });
    check();
}
