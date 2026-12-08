// Wizard Idle - the translucent HP / gold / faith bar while a scroll is open.
// When the full heading (name and stats boxes) is shown, opening a scroll covers it and moves the scene below the scroll,
// so this translucent bar overlays the top edge of the scene viewer while the scroll is down.
// In compact HUD / full-screen scroll layouts (landscape mobile) or before the game starts, it stays hidden so it never overlays the scroll or other UI.

import { ui } from '../runtime.js';
import { art } from '../media.js';
import { el } from './dom.js';
import { statusIconsHtml } from '../statuses.js';
import { hasWideScrollColumn, isLandscapeMobile } from './layout.js';

const last = {};
let bar;

function build() {
    bar = document.createElement('div');
    bar.id = 'scrollHud';
    bar.style.cssText = 'position:absolute;display:none;z-index:160;pointer-events:none;box-sizing:border-box;background:rgba(12,8,6,0.55);' +
        'color:#f5ebd6;text-shadow:1px 1px 0 #000;font-family:munroregular;align-items:center;justify-content:space-around';
    bar.innerHTML = ['hp', 'gold', 'fe'].map((id) => `<span><img data-for="${id}" style="vertical-align:middle;margin-right:.3em"> <span data-v="${id}"></span></span>`).join('');
    bar.insertAdjacentHTML('afterbegin', '<span data-statuses style="display:flex;align-items:center"></span>');
    document.body.appendChild(bar);
}

// Show only while a scroll is open and the full name + stats boxes layout is active (never over a full-screen scroll or hidden main view).
function fullHeadingDisplayed() {
    if (isLandscapeMobile() || hasWideScrollColumn()) return false;
    const main = el('main'), xpPlate = el('xpPlate'), xpBar = el('XPprogressBar'), name = el('pjName'), stats = el('indicadores');
    return Boolean(main && xpPlate && xpBar && name && stats
        && xpPlate.offsetWidth > 0 && xpBar.offsetWidth > 0 && name.offsetWidth > 0 && stats.offsetWidth > 0);
}

// Place along the top of the scene viewer.
function place(r) {
    const u = ui.objectSize / 256;
    const hudH = Math.max(20, Math.round(15 * u)), fontPx = Math.max(9, Math.round(9.375 * u));
    const width = r.width, left = r.left + window.scrollX, top = r.top + window.scrollY;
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
    const box = bar.querySelector('[data-statuses]'), html = statusIconsHtml(parseFloat(bar.style.fontSize) || 10);
    if (box.dataset.html !== html) { box.dataset.html = html; box.innerHTML = html; }
}

// The bar is up while a scroll is open over a full-heading layout (with the scene viewer below), and gone otherwise.
function sync() {
    if (!bar) build();
    const scene = el('esceneCanvas');
    const r = scene ? scene.getBoundingClientRect() : null;
    const show = Boolean(ui.scrollCurrentContent) && fullHeadingDisplayed() && r && r.width > 0 && r.height > 0;
    if (!show) { if (bar.style.display !== 'none') bar.style.display = 'none'; return; }
    if (bar.style.display === 'none') bar.style.display = 'flex';
    place(r);
    refresh();
}

function check() {
    for (const id of ['hp', 'gold', 'fe']) last[id] = el(id).textContent;
    sync();
}

export function watchScrollHud() {
    const observer = new MutationObserver(check);
    for (const id of ['hp', 'gold', 'fe']) observer.observe(el(id), { childList: true, characterData: true, subtree: true });
    observer.observe(el('hpIcon'), { attributes: true, attributeFilter: ['src'] });      // the heart changes with the HP share
    document.addEventListener('wizardidle:layout', sync);      // a scroll opened or closed, or the window turned
    setInterval(sync, 300);      // a safety net: never depend on catching the exact moment
    check();
}
