// Wizard Idle - zoom and pan of the open map: pinch with two fingers, mouse wheel, drag to move (an accessibility aid).
// The map page is clipped to the scroll (no sideways scrolling any more); the map picture and everything on it
// (marker, quest cross, Tower pages) is one block, #mapa, scaled from its top left corner.

import { ui } from '../runtime.js';
import { el } from './dom.js';

const MIN_ZOOM = 1, MAX_ZOOM = 5, DRAG_PX = 6;
let zoom = 1, tx = 0, ty = 0;
let suppressClick = false;
const pointers = new Map();
let gesture = null;

const isMap = () => ui.scrollCurrentContent === 'map';

// The size of what there is to see at zoom 1: the map picture and the region's name under it (not the empty rest of the block).
function contentSize() {
    const map = el('backMapa'), name = el('zoneName');
    const w = map.offsetLeft + map.offsetWidth;
    const h = Math.max(map.offsetTop + map.offsetHeight, name.offsetTop + name.offsetHeight);
    return { w, h };
}

function apply() {
    const view = el('scrollText'), { w, h } = contentSize();
    const loX = Math.min(0, view.clientWidth - w * zoom), loY = Math.min(0, view.clientHeight - h * zoom);
    tx = Math.min(0, Math.max(loX, tx));
    ty = Math.min(0, Math.max(loY, ty));
    const mapa = el('mapa');
    mapa.style.transformOrigin = '0 0';
    mapa.style.transform = zoom === 1 && !tx && !ty ? '' : `translate(${tx}px, ${ty}px) scale(${zoom})`;
}

export function resetMapZoom() {
    zoom = 1; tx = ty = 0;
    apply();
}

// Zoom to `next` keeping the point under (px, py), given in the scroll's own pixels, where it is.
function zoomAt(next, px, py) {
    next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, next));
    const ratio = next / zoom;
    tx = px - (px - tx) * ratio;
    ty = py - (py - ty) * ratio;
    zoom = next;
    apply();
}

function local(e) {
    const r = el('scrollText').getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
}

function startGesture() {
    const pts = [...pointers.values()];
    gesture = pts.length === 2
        ? { kind: 'pinch', dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y), zoom }
        : { kind: 'drag', x: pts[0].x, y: pts[0].y, moved: false };
}

export function setupMapZoom() {
    const view = el('scrollText');
    view.addEventListener('wheel', (e) => {
        if (!isMap()) return;
        e.preventDefault();
        const p = local(e);
        zoomAt(zoom * Math.exp(-e.deltaY * 0.0015), p.x, p.y);
    }, { passive: false });

    view.addEventListener('pointerdown', (e) => {
        if (!isMap() || (e.pointerType === 'mouse' && e.button !== 0)) return;
        pointers.set(e.pointerId, local(e));
        startGesture();
    });
    view.addEventListener('pointermove', (e) => {
        if (!pointers.has(e.pointerId) || !gesture) return;
        const p = local(e), before = pointers.get(e.pointerId);
        pointers.set(e.pointerId, p);
        if (gesture.kind === 'pinch' && pointers.size === 2) {
            const [a, b] = [...pointers.values()];
            const dist = Math.hypot(a.x - b.x, a.y - b.y), mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
            const prevMid = { x: (a.x + b.x - (p.x - before.x)) / 2, y: (a.y + b.y - (p.y - before.y)) / 2 };
            tx += mid.x - prevMid.x; ty += mid.y - prevMid.y;      // the fingers also carry the map
            gesture.moved = true;
            zoomAt(gesture.zoom * dist / gesture.dist, mid.x, mid.y);
        } else if (gesture.kind === 'drag') {
            if (!gesture.moved && Math.hypot(p.x - gesture.x, p.y - gesture.y) < DRAG_PX) return;
            if (!gesture.moved) { gesture.moved = true; try { view.setPointerCapture(e.pointerId); } catch (err) { /* not capturable */ } }
            tx += p.x - before.x; ty += p.y - before.y;
            apply();
        }
    });
    const end = (e) => {
        if (!pointers.delete(e.pointerId)) return;
        if (gesture && gesture.moved) { suppressClick = true; setTimeout(() => { suppressClick = false; }, 0); }
        gesture = pointers.size ? (startGesture(), gesture) : null;
    };
    view.addEventListener('pointerup', end);
    view.addEventListener('pointercancel', end);
    view.addEventListener('click', (e) => { if (suppressClick) { e.stopPropagation(); e.preventDefault(); } }, true);      // a drag is not a tap on the Tower
    document.addEventListener('wizardidle:layout', () => { if (isMap()) apply(); });
}
