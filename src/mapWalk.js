// Wizard Idle - the way between two points of a world map, kept on walkable ground (the author, 2026-12-10).
// The travel graph only knows straight links, so a line or a marker drawn along one crosses rock underground, the sea on the ground
// and the clouds aboveground. The named areas of Modes > Areas (src/data/areas.js, the `_zone` polygons) say where land is on each layer:
// the way is searched over a 250 x 250 grid (one cell per pixel of the map) where cells inside a polygon cost 1 and cells outside cost
// OUTSIDE_COST, so it hugs the land and still joins any two points (the soft costs of docs/TRAVEL.md: nothing is ever disconnected).
// The map's red line (ui/scrolls.js) and the wizard's marker in a filling scene (fillingScenes.js fillingSpot) both follow it.

import { areas } from './data/areas.js';

const N = 250;                 // the map is 250 x 250 px
const OUTSIDE_COST = 5;        // a step outside every area costs this many times a step inside one
const TOLERANCE = 1.2;         // px: how far the simplified way may stray from the searched one

const masks = {};              // layer -> Uint8Array(N * N), 1 where an area covers the cell (built on first use)
const ways = new Map();        // 'layer|ax,ay|bx,by' -> the way as [{x, y}] in map pixels

function inside(poly, x, y) {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, yi] = poly[i], [xj, yj] = poly[j];
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
    }
    return c;
}

function maskOf(layer) {
    if (masks[layer]) return masks[layer];
    const mask = masks[layer] = new Uint8Array(N * N);
    for (const area of areas) {
        if (area.map !== layer || !Array.isArray(area.points) || area.points.length < 3) continue;
        const poly = area.points.map(([x, y]) => [x * N, y * N]);
        const xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]);
        const x0 = Math.max(0, Math.floor(Math.min(...xs))), x1 = Math.min(N - 1, Math.ceil(Math.max(...xs)));
        const y0 = Math.max(0, Math.floor(Math.min(...ys))), y1 = Math.min(N - 1, Math.ceil(Math.max(...ys)));
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (inside(poly, x + 0.5, y + 0.5)) mask[y * N + x] = 1;
    }
    return mask;
}

// A binary min-heap of [priority, cell].
function heapPush(h, item) {
    h.push(item);
    for (let i = h.length - 1; i > 0;) {
        const p = (i - 1) >> 1;
        if (h[p][0] <= h[i][0]) break;
        [h[p], h[i]] = [h[i], h[p]]; i = p;
    }
}
function heapPop(h) {
    const top = h[0], last = h.pop();
    if (h.length) {
        h[0] = last;
        for (let i = 0; ;) {
            const l = 2 * i + 1, r = l + 1;
            let m = i;
            if (l < h.length && h[l][0] < h[m][0]) m = l;
            if (r < h.length && h[r][0] < h[m][0]) m = r;
            if (m === i) break;
            [h[m], h[i]] = [h[i], h[m]]; i = m;
        }
    }
    return top;
}

function search(mask, ax, ay, bx, by) {
    const clamp = (v) => Math.max(0, Math.min(N - 1, Math.round(v)));
    const start = clamp(ay) * N + clamp(ax), goal = clamp(by) * N + clamp(bx);
    const best = new Float32Array(N * N).fill(Infinity), prev = new Int32Array(N * N).fill(-1);
    const heap = [];
    best[start] = 0;
    heapPush(heap, [0, start]);
    const gx = goal % N, gy = (goal / N) | 0;
    while (heap.length) {
        const [, cell] = heapPop(heap);
        if (cell === goal) break;
        const cx = cell % N, cy = (cell / N) | 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
            if (!dx && !dy) continue;
            const x = cx + dx, y = cy + dy;
            if (x < 0 || y < 0 || x >= N || y >= N) continue;
            const next = y * N + x, step = (dx && dy ? 1.4142 : 1) * (mask[next] ? 1 : OUTSIDE_COST), cost = best[cell] + step;
            if (cost < best[next]) {
                best[next] = cost; prev[next] = cell;
                heapPush(heap, [cost + Math.hypot(gx - x, gy - y), next]);
            }
        }
    }
    const out = [];
    for (let c = goal; c !== -1; c = prev[c]) out.unshift({ x: c % N, y: (c / N) | 0 });
    return out;
}

// Douglas-Peucker: the fewest points that keep the way within TOLERANCE of the searched one.
function simplify(pts) {
    if (pts.length < 3) return pts;
    const a = pts[0], b = pts[pts.length - 1], len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    let far = 0, at = -1;
    for (let i = 1; i < pts.length - 1; i++) {
        const d = Math.abs((b.x - a.x) * (a.y - pts[i].y) - (a.x - pts[i].x) * (b.y - a.y)) / len;
        if (d > far) { far = d; at = i; }
    }
    if (far <= TOLERANCE) return [a, b];
    const left = simplify(pts.slice(0, at + 1)), right = simplify(pts.slice(at));
    return [...left.slice(0, -1), ...right];
}

// The way from (ax, ay) to (bx, by), map pixels, on a layer ('ground', 'under', 'above'); the ends are exactly the two points.
// A layer with no area drawn (the castle floors, the tower) keeps the straight line.
export function walkWay(layer, ax, ay, bx, by) {
    const straight = [{ x: ax, y: ay }, { x: bx, y: by }];
    if (!areas.some((a) => a.map === layer)) return straight;
    const key = `${layer}|${ax},${ay}|${bx},${by}`;
    if (ways.has(key)) return ways.get(key);
    const way = simplify(search(maskOf(layer), ax, ay, bx, by));
    way[0] = straight[0]; way[way.length - 1] = straight[1];
    ways.set(key, way);
    return way;
}

// The point a share t (0 to 1) of the way along a polyline.
export function pointAlong(way, t) {
    const lens = way.slice(1).map((p, i) => Math.hypot(p.x - way[i].x, p.y - way[i].y)), total = lens.reduce((s, l) => s + l, 0);
    let left = total * t;
    for (let i = 0; i < lens.length; i++) {
        if (left <= lens[i] || i === lens.length - 1) {
            const k = lens[i] ? Math.min(1, left / lens[i]) : 0;
            return { x: way[i].x + (way[i + 1].x - way[i].x) * k, y: way[i].y + (way[i + 1].y - way[i].y) * k };
        }
        left -= lens[i];
    }
    return way[0];
}
