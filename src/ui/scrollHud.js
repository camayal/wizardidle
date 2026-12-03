// Wizard Idle - the translucent HP / gold / faith bar over an open scroll (phone landscape only).
// In that view the scroll covers the whole screen, so the HUD strip of the scene is hidden; when HP, gold or faith
// change meanwhile (a fight goes on, a gift, a toll) the same translucent bar shows over the scroll for a moment.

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
    const width = Math.min(W * 0.9, H * 1.35);
    Object.assign(bar.style, { display: 'flex', left: `${(W - width) / 2}px`, top: `${H * 0.02}px`, width: `${width}px`, height: `${hudH}px`, fontSize: `${fontPx}px`, lineHeight: `${hudH}px` });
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
    if (changed && ui.scrollCurrentContent && isLandscapeMobile()) show();
}

export function watchScrollHud() {
    const observer = new MutationObserver(check);
    for (const id of ['hp', 'gold', 'fe']) observer.observe(el(id), { childList: true, characterData: true, subtree: true });
    check();
}
