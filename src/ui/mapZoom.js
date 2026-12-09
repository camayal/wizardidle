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

// The map picture's frame in the block's own pixels (what zooms; the title and the region's name stay put).
function frame() {
    const map = el('backMapa');
    return { L: map.offsetLeft, T: map.offsetTop, R: map.offsetLeft + map.offsetWidth, B: map.offsetTop + map.offsetHeight };
}

function apply() {
    const view = el('scrollText'), { L, T, R, B } = frame();
    // the picture always covers its frame; a picture taller or wider than the scroll can still be brought into view
    tx = Math.min(L - L * zoom, Math.max(Math.min(R - R * zoom, view.clientWidth - R * zoom), tx));
    ty = Math.min(T - T * zoom, Math.max(Math.min(B - B * zoom, view.clientHeight - B * zoom), ty));
    // the box is the picture's frame; the inner block keeps the block's own coordinates (its origin sits at -L, -T) and the box's edges are soft while zoomed
    const box = el('mapZoomBox'), inner = el('mapZoomInner'), f = Math.min(22, (zoom - 1) * 60);
    Object.assign(box.style, { left: `${L}px`, top: `${T}px`, width: `${R - L}px`, height: `${B - T}px` });
    Object.assign(inner.style, { left: `${-L}px`, top: `${-T}px`, width: `${R}px`, height: `${B}px` });
    const mask = f > 0.5 ? `linear-gradient(to right, transparent, #000 ${f}px, #000 calc(100% - ${f}px), transparent), linear-gradient(to bottom, transparent, #000 ${f}px, #000 calc(100% - ${f}px), transparent)` : 'none';
    box.style.webkitMaskImage = box.style.maskImage = mask;
    box.style.webkitMaskComposite = 'source-in';
    box.style.maskComposite = 'intersect';
    inner.style.transform = zoom === 1 && !tx && !ty ? '' : `translate(${tx}px, ${ty}px) scale(${zoom})`;
}

// Is the point (scroll pixels) on the map picture?
function onPicture(p) {
    const { L, T, R, B } = frame();
    return p.x >= L && p.x <= R && p.y >= T && p.y <= B;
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
    const view = el('scrollText'), r = view.getBoundingClientRect();
    return { x: e.clientX - r.left + view.scrollLeft, y: e.clientY - r.top + view.scrollTop };      // content pixels: the page can be scrolled on a short screen
}

function startGesture() {
    const pts = [...pointers.values()];
    gesture = pts.length === 2
        ? { kind: 'pinch', dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y), zoom }
        : { kind: 'drag', x: pts[0].x, y: pts[0].y, moved: false };
}

export function setupMapZoom() {
    const view = el('scrollText');
    el('backMapa').addEventListener('load', () => { if (isMap()) apply(); });
    view.addEventListener('wheel', (e) => {
        if (!isMap()) return;
        const p = local(e);
        if (!onPicture(p)) return;
        e.preventDefault();
        zoomAt(zoom * Math.exp(-e.deltaY * 0.0015), p.x, p.y);
    }, { passive: false });

    view.addEventListener('pointerdown', (e) => {
        if (!isMap() || (e.pointerType === 'mouse' && e.button !== 0)) return;
        const p = local(e);
        if (!onPicture(p)) return;
        pointers.set(e.pointerId, p);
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
