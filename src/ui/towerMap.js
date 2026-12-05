// Wizard Idle - the Tower's and the Castle's floor maps on the map scroll: a pile of loose pages lying on the world map, the open floor straight on
// top, the others slightly crooked underneath. Tap a square of the floor column (right side of the page) to go to that floor: its page
// slides up from the bottom of the pile and lands on top; the old top page settles crooked. The wizard's marker sits on his floor's
// page. Room names are text over the pictures (data/towerFloors.js, data/castleFloors.js), never in the art. One pile at a time, for the building he
// is in (BUILDINGS below); each building remembers on its own whether he closed its pile.
import { FLOORS as TOWER_FLOORS, mapFile as towerMapFile } from '../data/towerFloors.js';
import { CASTLE_FLOORS, castleMapFile } from '../data/castleFloors.js';
import { art } from '../media.js';
import { el } from './dom.js';
import { playSound } from '../audio.js';
import { stats } from '../stats.js';

const WIDTH = 0.7;              // a page is this share of the world map's width
const FLIP_MS = 550;
// The buildings with floor pages: their floors (top floor first), the picture of a floor, the page the pile starts on when he taps the building
// on the world map, whether the top and bottom floors carry the Tower's '7' and 'B2' marks on the floor column, and whether the rooms' names are written over the pages (off: the pages are small on the map; the floor's own name stays; set `names: true` to bring them back).
const BUILDINGS = {
    tower: { id: 'tower', floors: TOWER_FLOORS, mapFile: towerMapFile, start: 'G', marks: true, names: false },
    castle: { id: 'castle', floors: CASTLE_FLOORS, mapFile: castleMapFile, start: 'g', marks: false, names: false },
};
let B = BUILDINGS.tower;        // the building of the open pile
const flags = { tower: { tapped: false, turned: false, closed: false }, castle: { tapped: false, turned: false, closed: false } };
// tapped: he opened the pile by tapping the building on the world map (starts on its ground floor when he is not inside)
// turned: he turned a page himself: the pile stays on that floor while the wizard moves (otherwise it follows the wizard's room)
// closed: he closed the pile: the world map shows bare until he taps the building on it (or opens the map again)
let shown = null;               // { room, floorOnly, building } of the open pile, or null
let stack = [], pages = {}, zTop = 0, pw = 0, flipping = false;

// How crooked a page lies: the same for the same floor, so the pile does not shuffle every time it opens.
const messy = (i) => ({ r: ((i * 37) % 13 - 6) * 0.9, x: ((i * 53) % 11 - 5) * 0.012, y: ((i * 29) % 9 - 4) * 0.012 });
const place = (i, straight) => {
    const m = messy(i);
    return straight ? 'translate(0px, 0px) rotate(0deg)' : `translate(${m.x * pw}px, ${m.y * pw}px) rotate(${m.r}deg)`;
};
const indexOf = (id) => B.floors.findIndex((f) => f.id === id);
const floorOf = (id) => B.floors.find((f) => f.id === id);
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

// A name of two words or more on two lines, cut at the space nearest the middle.
function lines(t) {
    if (t.includes('\n')) return t;        // lines chosen by hand in the data
    const spaces = [...t].map((c, i) => c === ' ' ? i : -1).filter((i) => i >= 0);
    if (!spaces.length) return t;
    const cut = spaces.reduce((a, b) => Math.abs(b - t.length / 2) < Math.abs(a - t.length / 2) ? b : a);
    return `${t.slice(0, cut)}
${t.slice(cut + 1)}`;
}

function pageFor(floor, i) {
    const page = document.createElement('div');
    page.style.cssText = `position:absolute;width:${pw}px;height:${pw}px;transition:transform ${FLIP_MS}ms cubic-bezier(.2,.8,.2,1);` +
        'image-rendering:pixelated';
    const img = document.createElement('img');
    img.src = art(B.mapFile(floor.id));
    img.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:pixelated;pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.6))';       // the shadow follows the torn edges of the picture, not a square
    page.appendChild(img);
    const text = (t, x, y, size, extra = '') => {
        const s = document.createElement('span');
        s.className = 'towerLabel goticFont';
        s.textContent = t;
        s.style.cssText = `left:${x / 2.5}%;top:${y / 2.5}%;font-size:${pw * size}px;${extra}`;
        page.appendChild(s);
    };
    if (B.names) for (const [t, x, y] of floor.labels) text(lines(t), x, y, 0.046, 'white-space:pre;text-align:center;line-height:1.05');       // two words or more: split over two lines
    text(floor.name, 125, 22, 0.07, 'background:none;text-shadow:none');
    if (B.marks) { text('7', 232, 69, 0.04); text('B2', 232, 198, 0.04); }
    const hits = document.createElement('div');
    hits.className = 'towerHits';
    for (const f of B.floors) {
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
    const pj = document.createElement('img');
    pj.src = el('pjMapa').src;
    pj.style.cssText = `position:absolute;left:${room.x / 2.5}%;top:calc(${room.y / 2.5}% + ${pw * 0.074}px);width:${pw * 0.044}px;transform:translate(-50%,-89%);image-rendering:pixelated;pointer-events:none`;       // feet on the spot
    page.appendChild(pj);
}

function sync() {                 // only the top page answers to the column squares
    for (const id of Object.keys(pages)) pages[id].querySelector('.towerHits').style.pointerEvents = id === top() ? 'auto' : 'none';
}

function goTo(id) {
    if (!pages[id] || id === top()) return;
    if (flipping) return;
    flags[B.id].turned = true;
    const prev = top(), page = pages[id], at = indexOf(id), m = messy(at);
    flipping = true;
    // 1: the page slides out of the pile, sideways and down, still underneath the others (it comes from the back)
    page.style.transition = `transform ${FLIP_MS * 0.45}ms ease-out`;
    page.style.transform = `translate(${(m.x >= 0 ? 1 : -1) * pw * 0.42}px, ${pw * 0.3}px) rotate(${m.r * 2}deg)`;
    stack = stack.filter((x) => x !== id).concat(id);
    setTimeout(() => {
        // 2: now it is free, it goes over the pile and lands straight on top; the old top page settles crooked
        page.style.zIndex = String(++zTop);
        page.style.transition = `transform ${FLIP_MS * 0.55}ms cubic-bezier(.2,.8,.2,1)`;
        page.style.transform = place(at, true);
        if (prev) pages[prev].style.transform = place(indexOf(prev), false);
        sync();
        setTimeout(() => { flipping = false; }, FLIP_MS * 0.55);
    }, FLIP_MS * 0.45);
    playSound('scroll');
    stats.count('explore.towerMapFlips');
}

// Swipe up or down on the pile: one floor up or down (for small screens, where the column squares are tiny).
function swipes(box) {
    let from = null, swiped = false;
    box.style.touchAction = 'none';
    box.addEventListener('pointerdown', (e) => { from = { x: e.clientX, y: e.clientY }; swiped = false; });
    box.addEventListener('pointerup', (e) => {
        if (!from) return;
        const dx = e.clientX - from.x, dy = e.clientY - from.y;
        from = null;
        if (Math.abs(dy) < 30 || Math.abs(dy) < Math.abs(dx) * 1.2) return;
        swiped = true;
        const next = B.floors[indexOf(top()) + (dy < 0 ? -1 : 1)];       // the floors run from the top floor down
        if (next) goTo(next.id);
    });
    box.addEventListener('click', (e) => { if (swiped) { e.stopPropagation(); e.preventDefault(); swiped = false; } }, true);
}

function remove() {
    const old = document.getElementById('towerPile');
    if (old) old.remove();
    shown = null; pages = {}; stack = []; flipping = false;
}

// The map scroll opens: the pile starts again on the wizard's own floor.
export function forgetTowerPile() { remove(); for (const f of Object.values(flags)) { f.closed = false; f.tapped = false; f.turned = false; } }

// Close the pile (the x on its corner): the world map shows bare; the map scroll draws itself again.
export function closeTowerPile() { flags[B.id].closed = true; flags[B.id].tapped = false; remove(); document.dispatchEvent(new Event('wizardidle:maprefresh')); stats.count('explore.towerMapClosed'); }

// Tap the Tower (or the Castle) on the world map: its pile opens again.
export function openTowerPile(building = 'tower') { B = BUILDINGS[building] || BUILDINGS.tower; for (const f of Object.values(flags)) f.tapped = false; flags[B.id].closed = false; flags[B.id].tapped = true; document.dispatchEvent(new Event('wizardidle:maprefresh')); stats.count('explore.towerMapOpened'); }
// The building he tapped on the world map (its pile shows even when he stands elsewhere), or ''.
export const tappedBuilding = () => Object.keys(flags).find((k) => flags[k].tapped) || '';
export const towerPileClosed = () => flags.tower.closed || flags.castle.closed;      // either pile closed: the world map keeps its tap targets

// Open the pile on the map scroll for a room ({floor, x, y}) or a floor only (dev: ?tower=3), or close it when there is none.
// Returns true when the pile is shown.
export function showTowerPile(room, floorOnly, viewed, building = 'tower') {
    if (shown && shown.building !== building) remove();      // the other building's pile goes
    B = BUILDINGS[building] || BUILDINGS.tower;
    const fl = flags[B.id];
    if (fl.closed) { remove(); return false; }
    const keep = shown && fl.turned && el('mapa').style.display === 'block' ? top() : null;     // the map is open and he turned pages: stay on that floor when the scene changes
    remove();
    const id = viewed || keep || (room ? room.floor : floorOnly || (fl.tapped ? B.start : null));        // viewed: the floor on top (kept when the window is resized)
    if (!id || !floorOf(id)) return false;
    style();
    const world = el('backMapa'), width = world.offsetWidth || parseFloat(world.style.width);
    if (!width) return false;
    pw = width * WIDTH;
    const box = document.createElement('div');
    box.id = 'towerPile';
    box.style.cssText = `position:absolute;z-index:3;left:${world.offsetLeft + (width - pw) / 2}px;top:${world.offsetTop + (width - pw) / 2}px;width:${pw}px;height:${pw}px`;
    stack = B.floors.map((f) => f.id).filter((x) => x !== id).concat(id);       // the open floor on top
    zTop = B.floors.length;
    B.floors.forEach((f, i) => {
        const page = pageFor(f, i);
        page.style.transform = place(i, f.id === id);
        page.style.zIndex = String(stack.indexOf(f.id));
        box.appendChild(page);
    });
    if (room && pages[room.floor]) mark(pages[room.floor], room);
    swipes(box);
    const x = document.createElement('img');       // the close button (artist's wax seal), on the corner of the pile
    x.src = art('tower_map_close');
    x.title = 'Close';
    x.style.cssText = `position:absolute;z-index:${B.floors.length + 50};right:${-pw * 0.02}px;top:${-pw * 0.02}px;width:${pw * 0.09}px;image-rendering:pixelated;cursor:pointer`;
    x.onclick = (e) => { e.stopPropagation(); closeTowerPile(); };
    x.addEventListener('pointerup', (e) => e.stopPropagation());
    box.appendChild(x);
    el('mapZoomInner').appendChild(box);
    sync();
    shown = { room, floorOnly, building };
    return true;
}

// The window was resized or turned while the map is open: build the pile again at the new size, on the floor being looked at.
document.addEventListener('wizardidle:layout', () => {
    if (!shown) return;
    const { room, floorOnly, building } = shown;
    showTowerPile(room, floorOnly, top(), building);
});
