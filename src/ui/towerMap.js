// Wizard Idle - the Tower's floor maps on the map scroll: a pile of loose pages lying on the world map, the open floor straight on
// top, the others slightly crooked underneath. Tap a square of the floor column (right side of the page) to go to that floor: its page
// slides up from the bottom of the pile and lands on top; the old top page settles crooked. The wizard's marker sits on his floor's
// page. Room names are text over the pictures (data/towerFloors.js), never in the art.
import { FLOORS, floorOf, mapFile } from '../data/towerFloors.js';
import { art } from '../media.js';
import { el } from './dom.js';
import { playSound } from '../audio.js';
import { stats } from '../stats.js';

const WIDTH = 0.7;              // a page is this share of the world map's width
const FLIP_MS = 550;
let shown = null;               // { room, floor } of the open pile, or null
let stack = [], pages = {}, zTop = 0, pw = 0;

// How crooked a page lies: the same for the same floor, so the pile does not shuffle every time it opens.
const messy = (i) => ({ r: ((i * 37) % 13 - 6) * 0.9, x: ((i * 53) % 11 - 5) * 0.012, y: ((i * 29) % 9 - 4) * 0.012 });
const place = (i, straight) => {
    const m = messy(i);
    return straight ? 'translate(0px, 0px) rotate(0deg)' : `translate(${m.x * pw}px, ${m.y * pw}px) rotate(${m.r}deg)`;
};
const indexOf = (id) => FLOORS.findIndex((f) => f.id === id);
const top = () => stack[stack.length - 1];

function style() {
    if (document.getElementById('towerPileStyle')) return;
    const s = document.createElement('style');
    s.id = 'towerPileStyle';
    s.textContent = '.towerHit{position:absolute;cursor:pointer}.towerHit:hover{outline:2px solid #c0392b}' +
        '.towerLabel{position:absolute;transform:translate(-50%,-50%);white-space:nowrap;pointer-events:none;color:#3a2412;' +
        'text-shadow:0 0 3px #e7d3a6,0 0 3px #e7d3a6,0 0 2px #e7d3a6}';
    document.head.appendChild(s);
}

function pageFor(floor, i) {
    const page = document.createElement('div');
    page.style.cssText = `position:absolute;width:${pw}px;height:${pw}px;transition:transform ${FLIP_MS}ms cubic-bezier(.2,.8,.2,1);` +
        'box-shadow:0 2px 8px rgba(0,0,0,.55);image-rendering:pixelated;background:#cdb88b';
    const img = document.createElement('img');
    img.src = art(mapFile(floor.id));
    img.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:pixelated;pointer-events:none';
    page.appendChild(img);
    const text = (t, x, y, size, extra = '') => {
        const s = document.createElement('span');
        s.className = 'towerLabel goticFont';
        s.textContent = t;
        s.style.cssText = `left:${x / 2.5}%;top:${y / 2.5}%;font-size:${pw * size}px;${extra}`;
        page.appendChild(s);
    };
    for (const [t, x, y] of floor.labels) text(t, x, y, 0.04);
    text(floor.name, 125, 22, 0.07, 'font-weight:bold');
    text('7', 232, 69, 0.04);
    text('B2', 232, 198, 0.04);
    const hits = document.createElement('div');
    hits.className = 'towerHits';
    for (const f of FLOORS) {
        const hit = document.createElement('div');
        hit.className = 'towerHit';
        hit.title = f.name;
        hit.style.cssText = `left:${(232 - 8) / 2.5}%;top:${(f.y - 5.5) / 2.5}%;width:${16 / 2.5}%;height:${11 / 2.5}%`;
        hit.onclick = (e) => { e.stopPropagation(); goTo(f.id); };
        hits.appendChild(hit);
    }
    page.appendChild(hits);
    page.onclick = () => goTo(floor.id);        // a crooked page tapped comes up too
    pages[floor.id] = page;
    return page;
}

function mark(page, room) {
    const bubble = document.createElement('img'), pj = document.createElement('img');
    bubble.src = el('bocadilloMapa').src;
    pj.src = el('pjMapa').src;
    bubble.style.cssText = `position:absolute;left:${room.x / 2.5}%;top:${room.y / 2.5}%;width:${pw * 0.075}px;image-rendering:pixelated;pointer-events:none`;
    pj.style.cssText = `position:absolute;left:${room.x * 1.01 / 2.5}%;top:${room.y * 0.98 / 2.5}%;width:${pw * 0.065}px;image-rendering:pixelated;pointer-events:none`;
    page.appendChild(bubble);
    page.appendChild(pj);
}

function sync() {                 // only the top page answers to the column squares
    for (const id of Object.keys(pages)) pages[id].querySelector('.towerHits').style.pointerEvents = id === top() ? 'auto' : 'none';
}

function goTo(id) {
    if (!pages[id] || id === top()) return;
    const prev = top(), page = pages[id];
    page.style.transition = 'none';
    page.style.transform = `translate(0px, ${pw * 1.15}px) rotate(${messy(indexOf(id)).r}deg)`;      // below the pile, out of sight
    page.style.zIndex = String(++zTop);
    void page.offsetWidth;
    page.style.transition = `transform ${FLIP_MS}ms cubic-bezier(.2,.8,.2,1)`;
    page.style.transform = place(indexOf(id), true);
    stack = stack.filter((x) => x !== id).concat(id);
    if (prev) pages[prev].style.transform = place(indexOf(prev), false);
    sync();
    playSound('scroll');
    stats.count('explore.towerMapFlips');
}

function remove() {
    const old = document.getElementById('towerPile');
    if (old) old.remove();
    shown = null; pages = {}; stack = [];
}

// The map scroll opens: the pile starts again on the wizard's own floor.
export function forgetTowerPile() { remove(); }

// Open the pile on the map scroll for a room ({floor, x, y}) or a floor only (dev: ?tower=3), or close it when there is none.
// Returns true when the pile is shown.
export function showTowerPile(room, floorOnly, viewed) {
    const keep = shown && el('mapa').style.display === 'block' ? top() : null;     // the map is open and he turned pages: stay on that floor when the scene changes
    remove();
    const id = viewed || keep || (room ? room.floor : floorOnly);        // viewed: the floor on top (kept when the window is resized)
    if (!id || !floorOf(id)) return false;
    style();
    const world = el('backMapa'), width = world.offsetWidth || parseFloat(world.style.width);
    if (!width) return false;
    pw = width * WIDTH;
    const box = document.createElement('div');
    box.id = 'towerPile';
    box.style.cssText = `position:absolute;z-index:3;left:${world.offsetLeft + (width - pw) / 2}px;top:${world.offsetTop + (width - pw) / 2}px;width:${pw}px;height:${pw}px`;
    stack = FLOORS.map((f) => f.id).filter((x) => x !== id).concat(id);       // the open floor on top
    zTop = FLOORS.length;
    FLOORS.forEach((f, i) => {
        const page = pageFor(f, i);
        page.style.transform = place(i, f.id === id);
        page.style.zIndex = String(stack.indexOf(f.id));
        box.appendChild(page);
    });
    if (room) mark(pages[room.floor], room);
    el('mapa').appendChild(box);
    sync();
    shown = { room, floorOnly };
    return true;
}

// The window was resized or turned while the map is open: build the pile again at the new size, on the floor being looked at.
document.addEventListener('wizardidle:layout', () => {
    if (!shown) return;
    const { room, floorOnly } = shown;
    showTowerPile(room, floorOnly, top());
});
