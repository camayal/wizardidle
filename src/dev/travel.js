// Wizard Idle v2 - dev tools: the travel mode (only while developing). See docs/TRAVEL.md.
//
// Curate the travel graph by hand. Pick a source and a target (the lists, or click a spot on the map and
// shift-click another; scenes, bridges, the pier, cave mouths and stairs all count), set the weight of the
// link between them (Accessible / Difficult / Impossible / Auto) and move a spot's coordinates ("change
// coord", then click the map). "Save verdict" writes the verdicts (src/data/travel.json) and the new
// positions (zones.js for scenes, travelPositions for waypoints) and regenerates the graph; reload after.
// The map shows the cheapest paths from the source: green = a move inside the zone, yellow = a destination
// in another zone, red = too far. Clicking a scene also shows that scene in the game.
// Blue numbers on the links: the filling scenes that link needs (grey 0: none).
// Shapes: round = a scene, square = a connector, triangle = a border, diamond = a teleporting scene (portal tower, portal room, pentagram).
// The source has a black dot in its centre. Shift-click adds or drops targets: the weight buttons set the link from the source to every target at once. The map layers (above, ground, under) are buttons beside the map, with the weight buttons below them.
// Opened from the dev panel (Modes > Travel), on the right of the game; the game waits until it is closed.

import { travelGraph as g, travelGraphBuilt } from '../data/travelGraph.js';
import { places } from '../data/zones.js';
import { fillingsOnLeg, setSecretsShown, neighbors, overrides, roads, pairKey, verdict, byName, rebuild, travelCost, routeIds, dynamicScenes, legLength, SIZE } from '../travelGraph.js';
import { config } from '../config.js';
import { travelPoints, travelKinds, travelPositions, travelSaved } from '../data/travelOverrides.js';
import { sidePanel } from './panel.js';
import { esc } from './review.js';
import { loadBackground } from '../ui/render.js';
import { art } from '../media.js';
import { el } from '../ui/dom.js';
import { connectorScenesOf } from '../data/connectors.js';
import { PORTALS, PORTAL_ROOM } from '../data/portals.js';
import { SECRET_ROUTES } from '../data/secretRoutes.js';
import { FLOORS, floorOfLayer, layerOfFloor, mapFile } from '../data/towerFloors.js';
import { CASTLE_FLOORS, castleFloorOfLayer, castleLayerOfFloor, castleMapFile } from '../data/castleFloors.js';

const MAPS = { above: 'img/ui/mapaboveground.png', ground: 'img/ui/mapa.png', under: 'img/ui/mapaunderground.png' };
for (const f of FLOORS) MAPS[layerOfFloor(f.id)] = `img/ui/${mapFile(f.id)}.png`;       // the Tower's floors: add a room as a point on its floor (future/connector/border)
for (const f of CASTLE_FLOORS) MAPS[castleLayerOfFloor(f.id)] = `img/ui/${castleMapFile(f.id)}.png`;       // the Castle's floors, the same way
const ZOOM = 2, COLORS = { move: '#2fd02f', dest: '#f2d21c', far: '#e03030' }, FUTURE = '#f0f';
const NAMES = { move: 'Accessible', dest: 'Difficult', far: 'Impossible' };
const DRAFT = 'wizardidle2:travelDraft';
const stages = Object.keys(g.anchors).sort();
const waypoints = g.nodes.map((n) => n[4]).filter(Boolean).sort();
const names = g.nodes.map((n, i) => { const at = stages.filter((s) => g.anchors[s] === i); return at.length ? at : n[4] ? [n[4]] : []; });
const baseOf = (n) => n.replace(/_(under|above)$/, '');       // a cave mouth moves with its underground twin
const CUSTOM = ['future', 'connector', 'border'];         // kinds of the points added by hand
const touched = new Set();                      // links given a verdict since this page was opened
let checking = false, showPath = false;
const stageKinds = { ...travelKinds };      // the type of a scene (a stage) when it is not a plain scene, e.g. a border: {stage: kind}
let base = travelSaved;      // the stamp of the data file this page loaded: the server refuses a save made from an older one
let side, p, tools, imgs = {}, layer = 'ground', src = '', tgts = [], showNums = true, placing = '', moved = { ...travelPositions }, points = {}, newPoint = null;
g.nodes.forEach((n) => { if (CUSTOM.includes(n[3])) points[n[4]] = { kind: n[3], layer: n[0], x: n[1], y: n[2], note: (travelPoints[n[4]] || {}).note || '' }; });
for (const [n, d] of Object.entries(travelPoints)) points[n] = { ...d, note: d.note || '' };       // the saved file wins; a point the graph lacks still shows
// The spots not joined to the biggest group of linked spots (impossible links do not count): [node, ...].
function lost() {
    const group = g.nodes.map(() => -1), sizes = [];
    g.nodes.forEach((n, s) => {
        if (group[s] >= 0 || !names[s].length) return;
        const id = sizes.length; let size = 0; const todo = [s]; group[s] = id;
        while (todo.length) {
            const u = todo.pop(); size++;
            for (const [j] of neighbors(names[u][0])) if (group[j] < 0) { group[j] = id; todo.push(j); }
        }
        sizes.push(size);
    });
    const main = sizes.indexOf(Math.max(...sizes));
    return g.nodes.map((n, i) => i).filter((i) => names[i].length && group[i] !== main).sort((a, b) => group[a] - group[b]);
}
// Teleporting scenes get a diamond of their own so they are found at a glance: the portal towers (base and top), the Tower's portal room and the ends
// of the secret routes that jump (the Dueñon pentagram and its study; the sewer's mouths are connectors, not teleports).
const TELEPORTS = new Set([...Object.values(PORTALS).flatMap((q) => [q.base, q.top]), PORTAL_ROOM, ...SECRET_ROUTES.duenon_pentagram.links.flat()]);
const diamond = (ctx, X, Y, r) => { ctx.moveTo(X, Y - r); ctx.lineTo(X + r, Y); ctx.lineTo(X, Y + r); ctx.lineTo(X - r, Y); ctx.closePath(); };
const tri = (ctx, X, Y, r) => { ctx.moveTo(X, Y - r); ctx.lineTo(X + r, Y + r * 0.8); ctx.lineTo(X - r, Y + r * 0.8); ctx.closePath(); };
const kindOf = (i) => (points[names[i][0]] || {}).kind || stageKinds[names[i].find((n) => stageKinds[n])] || g.nodes[i][3];       // a point's type can be switched before the graph is rebuilt
const isCustom = (n) => n in points;

const tgt = () => tgts[tgts.length - 1] || '';           // the last target: the one "change coord" moves
const layerOf = (n) => g.nodes[byName[n]][0];
const isStage = (n) => n in g.anchors;
const GROUND_TWIN = 'mouth_dunas-pradera_gruta_under';      // its inside is on the ground map, 12 px right of the door (tools/travel_graph.py)
const pos = (i) => { const m = moved[baseOf(names[i][0] || '')]; return m ? [m[0] + (names[i][0] === GROUND_TWIN ? 12 : 0), m[1]] : [g.nodes[i][1], g.nodes[i][2]]; };
const save = () => { try { localStorage.setItem(DRAFT, JSON.stringify({ base, verdicts: overrides, roads, positions: moved, points, stageKinds })); } catch (e) { /* no storage: fine */ } };

// The colour of a direct link source -> node j of cost c: the manual verdict if there is one, else the cost.
function edgeKind(a, j, c) {
    for (const n of names[j]) if (verdict(a, n)) return verdict(a, n);
    return c <= config.travel.moveLimit ? 'move' : c <= config.travel.difficultLimit ? 'dest' : 'far';
}

// The direct link of a pair without its manual verdict: its colour, or '' when the two are not linked.
function autoKind(a, b) {
    const key = pairKey(a, b), had = overrides[key];
    delete overrides[key]; rebuild();
    const link = neighbors(a).find(([j]) => j === byName[b]);
    const k = link ? edgeKind(a, byName[b], link[1]) : '';
    if (had) overrides[key] = had;
    rebuild();
    return k;
}

function line(ctx, a, b, color) {
    ctx.beginPath(); ctx.moveTo(a[0] * ZOOM, a[1] * ZOOM); ctx.lineTo(b[0] * ZOOM, b[1] * ZOOM);
    ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.lineWidth = 4; ctx.stroke();       // dark outline: a green line stays visible on green grass
    ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.stroke();
}

function draw() {
    if (!p) return;
    const c = p.canvas, ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, c.width, c.height);
    if (imgs[layer] && imgs[layer].complete) ctx.drawImage(imgs[layer], 0, 0, c.width, c.height);
    const floor = floorOfLayer(layer) || castleFloorOfLayer(layer);
    if (floor) {            // a Tower floor: the room names are text, so they are drawn here too (grey, to find where a room goes)
        ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.fillStyle = '#555';
        for (const [name, x, y] of floor.labels) { const t = name.replace(/\n/g, ' '); ctx.strokeText(t, x * ZOOM, y * ZOOM); ctx.fillText(t, x * ZOOM, y * ZOOM); }
        ctx.textAlign = 'start';
    }
    const kinds = {};               // node -> colour of its direct link with the source
    if (src) {
        for (const [j, cost] of neighbors(src)) if (j !== byName[src]) kinds[j] = edgeKind(src, j, cost);
        for (const k of ['far', 'dest', 'move']) {      // red first, see-through; the useful ones on top
            for (const j of Object.keys(kinds)) {
                if (kinds[j] !== k || g.nodes[j][0] !== layer || g.nodes[byName[src]][0] !== layer) continue;
                ctx.globalAlpha = k === 'far' ? 0.12 : 1;
                line(ctx, pos(byName[src]), pos(Number(j)), COLORS[k]);
            }
        }
        ctx.globalAlpha = 1;
        ctx.setLineDash([4, 3]);        // manual links of the source, linked or not
        for (const [key, v] of Object.entries(overrides)) {
            const [a, b] = key.split('|'), other = a === src ? b : b === src ? a : '';
            if (other && byName[other] !== undefined && layerOf(other) === layer && layerOf(src) === layer) {
                ctx.globalAlpha = v === 'far' ? 0.25 : 1;
                line(ctx, pos(byName[src]), pos(byName[other]), COLORS[v]);
            }
        }
        ctx.globalAlpha = 1;
        ctx.setLineDash([]);
        ctx.lineWidth = 10;      // the road links of the source, a thick orange band under everything else
        for (const key of Object.keys(roads)) {
            const [a, b] = key.split('|'), other = a === src ? b : b === src ? a : '';
            if (other && byName[other] !== undefined && layerOf(other) === layer && layerOf(src) === layer) { const A = pos(byName[src]), B = pos(byName[other]); ctx.beginPath(); ctx.moveTo(A[0] * ZOOM, A[1] * ZOOM); ctx.lineTo(B[0] * ZOOM, B[1] * ZOOM); ctx.strokeStyle = 'rgba(200,120,42,0.6)'; ctx.stroke(); }
        }
        ctx.lineWidth = 1;
    }
    const goals = tgts.filter((t) => t !== src);
    let pathText = '';
    if (showPath) {
        if (!src || goals.length !== 1) pathText = 'Optimal path: pick a source and exactly one target.';
        else if (!Number.isFinite(travelCost(src, goals[0]))) pathText = `<b>${esc(src)}</b> to <b>${esc(goals[0])}</b>: no path.`;
        else {
            const ids = routeIds(src, goals[0]);
            ctx.lineJoin = 'round'; ctx.lineCap = 'round';
            for (let k = 1; k < ids.length; k++) {
                if (g.nodes[ids[k]][0] !== layer || g.nodes[ids[k - 1]][0] !== layer) continue;
                const a = pos(ids[k - 1]), b = pos(ids[k]);
                ctx.beginPath(); ctx.moveTo(a[0] * ZOOM, a[1] * ZOOM); ctx.lineTo(b[0] * ZOOM, b[1] * ZOOM);
                ctx.strokeStyle = '#000'; ctx.lineWidth = 8; ctx.stroke();
                ctx.strokeStyle = '#0ff'; ctx.lineWidth = 4; ctx.stroke();
            }
            const at = (n) => ({ layer: g.nodes[n][0], x: g.nodes[n][1], y: g.nodes[n][2] });
            const legs = ids.slice(1).map((n, k) => dynamicScenes(legLength(at(ids[k]), at(n))));
            const stops = ids.map((n) => names[n][0] || g.nodes[n][4]).filter(Boolean);
            pathText = `<b>Optimal path</b> ${esc(src)} to ${esc(goals[0])}: cost ${Math.round(travelCost(src, goals[0]))} (walking pixels), about ${legs.reduce((t, l) => t + l, 0)} dynamic scenes (${legs.join(' + ')} per leg), ${ids.length} spots: ${stops.map(esc).join(' &rarr; ')}`;
        }
    }
    p.pathInfo.innerHTML = pathText;
    g.nodes.forEach(([l], i) => {
        if (l !== layer) return;
        const kind = kindOf(i);
        const [x, y] = pos(i), scene = names[i].some(isStage), k = kinds[i];
        const isSrc = i === byName[src], isTgt = tgts.some((t) => byName[t] === i), X = x * ZOOM, Y = y * ZOOM;
        ctx.globalAlpha = k === 'far' && !isSrc && !isTgt ? 0.3 : 1;      // red is see-through
        ctx.fillStyle = isSrc ? '#fff' : k ? COLORS[k] : kind === 'future' ? FUTURE : scene ? '#ddd' : '#9be';
        ctx.beginPath();
        const teleport = names[i].some((n) => TELEPORTS.has(n));
        if (teleport) { ctx.fillStyle = isSrc ? '#fff' : k ? COLORS[k] : '#c58bff'; diamond(ctx, X, Y, 11); }      // diamond: a teleporting scene (portal tower, portal room, pentagram)
        else if (kind === 'border') tri(ctx, X, Y, 10);                         // triangle: a border (one static scene, both ways)
        else if (scene || kind === 'future') ctx.arc(X, Y, 8, 0, 7);       // round: a scene or a future scene
        else ctx.rect(X - 7, Y - 7, 14, 14);                          // square: a connector
        ctx.fill();
        ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke();                  // a white halo, then a black ring: seen on any map
        ctx.lineWidth = 2; ctx.strokeStyle = isTgt ? '#f0f' : '#000'; ctx.stroke();
        if (isTgt) { ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(X, Y, 12, 0, 7); ctx.stroke(); }
        if (isSrc) { ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(X, Y, 3, 0, 7); ctx.fill(); }      // a black dot marks the source
        if (showNums) {
        const n = Object.keys(overrides).filter((key) => key.split('|').some((s) => names[i].includes(s))).length;   // manual links of this spot: 0 = not done yet
        ctx.font = 'bold 12px sans-serif'; ctx.textBaseline = 'middle'; ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.fillStyle = n ? '#000' : '#c00';
        ctx.strokeText(n, X + 11, Y - 9); ctx.fillText(n, X + 11, Y - 9);
        }
        ctx.globalAlpha = 1;
    });
    // Links to a spot on ANOTHER map (a castle room, a Tower floor...): that spot is not on this picture, so the edge is a green dotted line
    // from the spot to a label naming where it goes (the spot's name and its map). Seen from both maps; red ones (far) are faint.
    const outs = {};
    for (const [key, v] of Object.entries(overrides)) {
        const [a, b] = key.split('|');
        if (byName[a] === undefined || byName[b] === undefined || layerOf(a) === layerOf(b)) continue;
        for (const [here, there] of [[a, b], [b, a]]) if (layerOf(here) === layer) (outs[here] = outs[here] || []).push([there, v]);
    }
    for (const [here, list] of Object.entries(outs)) {
        const [x, y] = pos(byName[here]);
        list.forEach(([there, v], k) => {
            const ang = -0.5 - k * 0.55, X = x * ZOOM, Y = y * ZOOM, X2 = X + Math.cos(ang) * 70, Y2 = Y + Math.sin(ang) * 70;
            ctx.globalAlpha = v === 'far' ? 0.35 : 1;
            ctx.setLineDash([2, 4]); ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X2, Y2);
            ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.lineWidth = 5; ctx.stroke();
            ctx.strokeStyle = '#2d2'; ctx.lineWidth = 2.5; ctx.stroke();
            ctx.setLineDash([]); ctx.lineCap = 'butt';
            const t = `${there} (${layerOf(there)})`;
            ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.fillStyle = '#060';
            ctx.strokeText(t, X2 + 4, Y2); ctx.fillText(t, X2 + 4, Y2);
            ctx.globalAlpha = 1;
        });
    }
    for (const [name, d] of Object.entries(points)) {       // added but not in the graph yet: save and reload to connect
        if (d.layer !== layer || name in byName) continue;
        ctx.fillStyle = d.kind === 'future' ? FUTURE : '#9be'; ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.setLineDash([3, 2]);      // dashed: new, not in the graph yet
        ctx.beginPath();
        if (d.kind === 'border') tri(ctx, d.x * ZOOM, d.y * ZOOM, 9); else if (d.kind === 'future') ctx.arc(d.x * ZOOM, d.y * ZOOM, 7, 0, 7); else ctx.rect(d.x * ZOOM - 6, d.y * ZOOM - 6, 12, 12);
        ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
    }
    if (checking) for (const i of lost()) {      // isolated spots: a thick red ring
        const [x, y] = pos(i);
        if (g.nodes[i][0] !== layer) continue;
        ctx.strokeStyle = '#e00'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x * ZOOM, y * ZOOM, 15, 0, 7); ctx.stroke();
    }
    const count = (k) => Object.values(kinds).filter((v) => v === k).length;
    // The filling scenes each link needs (the number the route's cost counts: travelGraph fillingsOnLeg), at the middle of every link of the source
    // and of every leg of the optimal path; 0 where the legs hold none (connectors, the Tower and the Castle).
    const edgeNumber = (i, j) => {
        if (g.nodes[i][0] !== layer || g.nodes[j][0] !== layer) return;
        const A = pos(i), B = pos(j), n = fillingsOnLeg(names[i][0] || g.nodes[i][4], names[j][0] || g.nodes[j][4]);
        ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.fillStyle = n ? '#06c' : '#777';
        const X = (A[0] + B[0]) / 2 * ZOOM, Y = (A[1] + B[1]) / 2 * ZOOM;
        ctx.strokeText(n, X, Y); ctx.fillText(n, X, Y); ctx.textAlign = 'start';
    };
    if (src) for (const j of Object.keys(kinds)) edgeNumber(byName[src], Number(j));
    if (showPath && src && goals.length === 1 && Number.isFinite(travelCost(src, goals[0]))) { const ids = routeIds(src, goals[0]); for (let k = 1; k < ids.length; k++) edgeNumber(ids[k - 1], ids[k]); }
    p.summary.textContent = src ? `${src}: ${count('move')} accessible, ${count('dest')} difficult, ${count('far')} red (see-through) direct links` : '';
    drawLink();
}

function drawLink() {
    const has = src && tgts.some((t) => t !== src), vs = has ? tgts.filter((t) => t !== src).map((t) => verdict(src, t)) : [];
    const own = isCustom(src);
    for (const r of p.kinds.querySelectorAll('input')) r.checked = own ? points[src].kind === r.value : isStage(src) && (stageKinds[src] || 'scene') === r.value;      // the source's type
    p.srcPlace.style.fontWeight = placing === 'src' ? 'bold' : '';
    p.tgtPlace.style.fontWeight = placing === 'tgt' ? 'bold' : '';
    p.newAdd.textContent = placing === 'new' ? 'click the map...' : 'Add point';
    p.srcPlace.textContent = placing === 'src' ? 'click the map...' : 'change coord';
    p.tgtPlace.textContent = placing === 'tgt' ? 'click the map...' : 'change coord (last target)';
    for (const b of p.weights.querySelectorAll('button')) b.style.outline = has && vs.every((v) => v === b.dataset.v) ? '3px solid #000' : '';
    const picked = [src, ...tgts].filter((n, i, a) => n && a.indexOf(n) === i && isCustom(n)).map((n) => `<b>${esc(n)}</b>: ${points[n].kind === 'future' ? 'future scene (circle)' : points[n].kind === 'border' ? 'border (triangle)' : 'connector (square)'}`).join(' &middot; ');
    p.linkInfo.innerHTML = (picked ? `<div>${picked}</div>` : '') + (!has ? '<span class="muted">Pick a source and one or more targets (shift-click adds or removes a target) to set the weight of their links.</span>' :
        tgts.filter((t) => t !== src).map((t) => {
            const v = verdict(src, t), ak = autoKind(src, t), auto = ak ? NAMES[ak] : 'no direct link';
            return `<b>${esc(src)}</b> &harr; <b>${esc(t)}</b>: ${v ? `manual <b>${NAMES[v]}</b> (auto: ${auto})` : `auto <b>${auto}</b>`}${roads[pairKey(src, t)] ? ' &middot; <b style="color:#c8782a">along the road</b>' : ''}`;
        }).join('<br>'));
    if (checking) {
        const bad = lost();
        p.checkInfo.innerHTML = bad.length ? `<b style="color:#e00">${bad.length} spots are cut off from the main map</b> (red rings): ` + bad.map((i) => `${esc(names[i].join('/'))} (${g.nodes[i][0]})`).join(', ')
            : '<b style="color:#2a2">Every spot is connected to the main map.</b>';
    } else p.checkInfo.textContent = '';
    p.count.textContent = `${touched.size} verdicts this session, ${Object.keys(moved).length} moved spots (unsaved changes stay in this browser)`;
}

// Set the weight of a link for every scene sharing the two spots (the five scenes of the Castle are one spot).
function setVerdict(v) {
    if (!src || !tgts.length) return;
    const spot = (n) => isStage(n) ? stages.filter((m) => g.anchors[m] === g.anchors[n]) : [n];
    for (const t of tgts) {
        for (const a of spot(src)) {
            for (const b of spot(t)) {
                if (a === b) continue;
                touched.add(pairKey(a, b));
                if (v) overrides[pairKey(a, b)] = v; else delete overrides[pairKey(a, b)];
            }
        }
    }
    rebuild(); save(); draw();
}

// Mark (or unmark) the links of the source to the targets as running along the road (every scene sharing the two spots).
function setRoad(on) {
    if (!src || !tgts.some((t) => t !== src)) return;
    const spot = (n) => isStage(n) ? stages.filter((m) => g.anchors[m] === g.anchors[n]) : [n];
    for (const t of tgts) for (const a of spot(src)) for (const b of spot(t)) {
        if (a === b) continue;
        if (on) roads[pairKey(a, b)] = 'road'; else delete roads[pairKey(a, b)];
    }
    save(); draw();
}

async function post(url, body, what) {
    try {
        const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        const text = await r.text();
        p.tip.textContent = r.ok ? `${what}: ${text}` : `${what} failed (${r.status}): ${text || 'run tools/serve.py from this computer'}`;
        return r.ok ? r : null;
    } catch (e) { p.tip.textContent = `${what} failed: ${e.message}`; return null; }
}

function nearest(ev) {
    const r = p.canvas.getBoundingClientRect();
    const x = (ev.clientX - r.left) * p.canvas.width / r.width / ZOOM, y = (ev.clientY - r.top) * p.canvas.height / r.height / ZOOM;
    let best = -1, bd = 8;
    g.nodes.forEach(([l], i) => {
        const d = Math.hypot(pos(i)[0] - x, pos(i)[1] - y);
        if (l === layer && d < bd && names[i].length) { best = i; bd = d; }
    });
    return { i: best, x, y, name: best < 0 ? '' : names[best].find((n) => n === src || tgts.includes(n)) || names[best][0] };
}

// The game's own scene of a stage, as a reference for the curation (the stage name is its background name).
function show(n) {
    const s = scenesOf(n)[0];
    if (!s) return;
    try { loadBackground(s); } catch (e) { /* no background for this stage */ }
}

// The scenes of a spot: a connector's own scenes (a bridge, stairs or mouth has several), else its stage.
// The game's scene shows the first scene of the source; the alt viewers, in the console's place under it
// (as in the art mode), show the rest: the source's other scenes, then the target's.
const scenesOf = (n) => (isStage(n) ? [n] : connectorScenesOf(n));
let alts = null;
function placeAlts() {
    if (!alts) return;
    const scene = el('esceneCanvas').getBoundingClientRect(), back = el('backConsole').getBoundingClientRect();
    if (!scene.width) return;
    const room = back.height ? back : { left: scene.left, top: scene.bottom + 8, width: scene.width, height: innerHeight - scene.bottom - 16 };
    alts.dataset.w = Math.round(scene.width);
    for (const b of alts.children) b.style.width = `${alts.dataset.w}px`;
    Object.assign(alts.style, { left: `${Math.round(room.left)}px`, top: `${Math.round(room.top)}px`, width: `${Math.round(room.width)}px`, maxHeight: `${Math.round(room.height)}px` });
}
function viewers() {
    if (!alts) {
        alts = document.createElement('div');
        Object.assign(alts.style, { position: 'fixed', zIndex: 9990, display: 'flex', flexWrap: 'wrap', gap: '4px', overflow: 'auto', boxSizing: 'border-box' });
        document.body.appendChild(alts);
        alts.timer = setInterval(placeAlts, 1000);
    }
    const first = scenesOf(src), list = [...first.slice(1), ...scenesOf(tgt())];
    const n = Math.max(2, list.length), w = `${alts.dataset.w || 256}px`;
    alts.innerHTML = Array.from({ length: n }, (_, k) => {
        const s = list[k], label = `${k ? `Alt${k + 1}` : 'Alt'} scene`;
        return `<div style="width:${w};background:#1b1612;border:1px solid #2a5fa8;border-radius:3px;font:12px sans-serif;color:#cfe0ff;box-sizing:border-box;padding:2px">
            <div style="padding:0 4px 2px">${label}: ${s ? esc(s) : 'empty'}</div>
            ${s ? `<img src="${art(s.toLowerCase())}" alt="${esc(s)}" style="width:100%;display:block;image-rendering:pixelated" onerror="this.style.display='none'">` : ''}</div>`;
    }).join('');
    placeAlts();
}

function setLayer(l) {
    layer = l;
    p.layers.querySelectorAll('button').forEach((b) => { b.style.fontWeight = b.dataset.l == l ? 'bold' : ''; });
    if (p.towerSel) { p.towerSel.value = floorOfLayer(l) ? l : ''; p.towerSel.style.fontWeight = floorOfLayer(l) ? 'bold' : ''; }
    if (p.castleSel) { p.castleSel.value = castleFloorOfLayer(l) ? l : ''; p.castleSel.style.fontWeight = castleFloorOfLayer(l) ? 'bold' : ''; }
    if (!imgs[l]) { imgs[l] = new Image(); imgs[l].onload = draw; imgs[l].src = MAPS[l]; }
    draw();
}

function choose(role, n) {
    if (role === 'src') { if (n !== src) tgts = []; src = n; }       // a new source starts with no targets
    else if (role === 'tgt') tgts = n ? [n] : [];                   // the list: one target
    else if (n) tgts = tgts.includes(n) ? tgts.filter((t) => t !== n) : [...tgts, n];       // shift-click: add or drop a target
    p.srcSel.value = src; p.tgtSel.value = tgt(); viewers();
    placing = '';
    if (src) show(src);
    if (n) setLayer(layerOf(n)); else draw();
}

const options = () => `<option value="">(drop to select)</option><optgroup label="Scenes">${stages.map((n) => `<option>${n}</option>`).join('')}</optgroup>
    <optgroup label="Connectors and future scenes">${waypoints.map((n) => `<option>${n}</option>`).join('')}</optgroup>`;

export async function open(devTools) {
    tools = devTools;
    setSecretsShown(true);          // the console shows the links of every secret route
    tools.setSpeed(1);
    tools.resetScene();             // the game waits while the mode is open: the scene stays as picked
    side = sidePanel('right', 'Travel: curate the links', () => close());
    side.maxWidth = 900;
    el('console').style.visibility = 'hidden'; el('backConsole').style.visibility = 'hidden';
    side.body.innerHTML = `
        <div class="row"><b>Source:</b><select data-id="srcSel">${options()}</select><button data-id="srcPlace">change coord</button></div>
        <div class="row"><b>Target:</b><select data-id="tgtSel">${options()}</select><button data-id="tgtPlace">change coord</button></div>
        <div class="row"><b>New point:</b><select data-id="newKind"><option value="future">future scene</option><option value="connector">connector (bridge, stairs...)</option><option value="border">border (one scene, both ways)</option></select>
            <input data-id="newName" placeholder="name (letters, digits, _)" size="18"><button data-id="newAdd">Add point</button></div>
        <div data-id="summary" class="muted"></div>
        <canvas data-id="canvas" width="${SIZE * ZOOM}" height="${SIZE * ZOOM}" style="width:100%;min-width:0;image-rendering:pixelated;cursor:crosshair;display:block"></canvas>
        <div style="display:flex;flex-wrap:wrap;gap:6px 18px;align-items:flex-start;margin:6px 0">
            <div data-id="layers" style="display:flex;gap:4px;align-items:center"><b>Map</b>${['above', 'ground', 'under'].map((l) => `<button data-l="${l}">${l}</button>`).join('')}<select data-id="towerSel" title="the Tower's floors"><option value="">Tower...</option>${FLOORS.map((f) => `<option value="${layerOfFloor(f.id)}">${f.name}</option>`).join('')}</select><select data-id="castleSel" title="the Castle's floors"><option value="">Castle...</option>${CASTLE_FLOORS.map((f) => `<option value="${castleLayerOfFloor(f.id)}">${f.name}</option>`).join('')}</select></div>
            <div data-id="weights" style="display:flex;gap:4px;align-items:center"><b>Weight</b>
                <button data-v="move" style="background:${COLORS.move}">Accessible</button>
                <button data-v="dest" style="background:${COLORS.dest}">Difficult</button>
                <button data-v="far" style="background:${COLORS.far};color:#fff">Impossible</button>
                <button data-v="">Auto</button></div>
            <div data-id="roadRow" style="display:flex;gap:4px;align-items:center"><b>Road</b>
                <button data-road="1" style="background:#c8782a;color:#fff" title="the link runs along the road: its filling scenes get the road floors and props">Along the road</button>
                <button data-road="">Not road</button><span class="muted">orange = road link</span></div>
            <div style="display:flex;gap:4px;align-items:center"><b>Points</b>
                <button data-id="align" title="move the target(s) onto the source, e.g. the two ends of a connector">Align to source</button>
<span data-id="kinds" title="the type of the selected points (source and targets): pick one">
                    <label><input type="radio" name="ptKind" value="scene"> scene</label>
                    <label><input type="radio" name="ptKind" value="future"> future scene</label>
                    <label><input type="radio" name="ptKind" value="connector"> connector</label>
                    <label><input type="radio" name="ptKind" value="border"> border</label></span></div>
            <div style="display:flex;gap:4px;align-items:center"><b>View</b>
                <button data-id="deselect">Deselect all</button><button data-id="nums">Hide numbers</button><button data-id="check" title="ring every spot that no chain of links joins to the main map">Check connections</button>
                <button data-id="path" title="pick a source and exactly one target: draws the cheapest path the wizard would walk">Optimal path</button></div>
        </div>
        <div data-id="linkInfo"></div>
        <div data-id="checkInfo"></div>
        <div data-id="pathInfo"></div>
        <div class="muted">Graph built: ${travelGraphBuilt} (every save regenerates it; reload the page to load a new one)</div>
        <div class="row"><button data-id="save">Save verdict</button><button data-id="capture">Capture the map</button><span data-id="count" class="muted"></span></div>
        <div class="row" style="gap:2px 12px">
            <span>Only the direct links of the source are drawn, as straight lines; a spot reached only through another is not a neighbour.</span>
            <span><b style="color:${COLORS.move}">&#9632;</b> Accessible: an easy link (cost up to ${config.travel.moveLimit})</span>
            <span><b style="color:${COLORS.dest}">&#9632;</b> Difficult: a hard link, e.g. across a river (up to ${config.travel.difficultLimit})</span>
            <span><b style="color:${COLORS.far}">&#9632;</b> Impossible: a link too dear or removed; drawn see-through</span>
            <span>white dot with a black centre: the source; dashed outline: a new point not saved yet; magenta ring: a target; red ring: cut off from the main map (Check connections) (shift-click adds or drops targets, the list picks just one); round: a scene (grey) or a future scene (magenta); blue square: bridge, pier, entrance, stairs or connector (several scenes); triangle: a border (one scene, walked both ways); red is drawn see-through; dashed: a manual link; the small number beside a spot is how many manual links it has (red 0 = not done yet)</span>
            <span class="muted">Cost = walking in map pixels: rivers add a lot, bridges are free, the sea is nearly blocked. To link two spots that are not neighbours, pick both and press Accessible or Difficult. Accessible sets a link's cost to ${config.travel.accessibleCost}, Difficult multiplies it by ${config.travel.difficultFactor} (at least ${config.travel.difficultMin}), Impossible removes it.</span>
        </div>
        <div data-id="tip" class="muted">Click a spot for the source, shift-click one for the target. Hover for its name and cost.</div>`;
    p = {};
    side.body.querySelectorAll('[data-id]').forEach((e) => { p[e.dataset.id] = e; });
    p.align.onclick = () => {          // the targets go onto the source (every scene sharing them)
        if (!src || !tgts.some((t) => t !== src)) { p.tip.textContent = 'Pick a source and a target first: the target moves onto the source.'; return; }
        const [x, y] = pos(byName[src]);
        for (const t of tgts) if (t !== src) for (const m of names[byName[t]]) moved[baseOf(m)] = [x, y];
        save(); draw();
    };
    p.kinds.onchange = (e) => {         // the three types of a point: future scene, connector, border (points added by hand)
        const kind = e.target.value;
        for (const n of [src, ...tgts]) {   // a built-in bridge, the pier or the stairs can be switched too: it becomes an entry of ours
            if (n && !isCustom(n) && byName[n] !== undefined && ['bridge', 'pier', 'stairs'].includes(g.nodes[byName[n]][3])) {
                const [x, y] = pos(byName[n]);
                points[n] = { kind, layer: layerOf(n), x, y, note: '' };
            }
        }
        const scenes = [src, ...tgts].filter((n, i, a) => n && isStage(n) && a.indexOf(n) === i);      // a scene keeps its place and art: only its type changes
        for (const n of scenes) { if (kind === 'scene') delete stageKinds[n]; else stageKinds[n] = kind; }
        const list = [src, ...tgts].filter((n, i, a) => n && isCustom(n) && a.indexOf(n) === i && kind !== 'scene');
        if (scenes.length && !list.length) { save(); draw(); p.tip.textContent = `${scenes.join(', ')}: now a ${kind}. Save verdict to keep it.`; return; }
        if (!list.length) { p.tip.textContent = 'Select a future scene, a connector, a border, a bridge, the pier or the stairs first.'; drawLink(); return; }
        for (const n of list) points[n].kind = kind;
        save(); draw();
        p.tip.textContent = `${list.join(', ')}: now a ${kind}. Save verdict and reload to apply it to the graph.`;
    };
    p.path.onclick = () => { showPath = !showPath; p.path.textContent = showPath ? 'Hide path' : 'Optimal path'; draw(); };
    p.deselect.onclick = () => { tgts = []; choose('src', ''); };
    p.check.onclick = () => { checking = !checking; p.check.textContent = checking ? 'Hide check' : 'Check connections'; draw(); };
    p.nums.onclick = () => { showNums = !showNums; p.nums.textContent = showNums ? 'Hide numbers' : 'Show numbers'; draw(); };
    p.srcSel.onchange = () => choose('src', p.srcSel.value);
    p.tgtSel.onchange = () => choose('tgt', p.tgtSel.value);
    p.srcPlace.onclick = () => { placing = placing === 'src' ? '' : src ? 'src' : ''; draw(); };
    p.tgtPlace.onclick = () => { placing = placing === 'tgt' ? '' : tgt() ? 'tgt' : ''; draw(); };
    p.newAdd.onclick = () => {
        const name = p.newName.value.trim().replace(/\W+/g, '_');
        if (!name || name in byName || name in points) { p.tip.textContent = 'Give the new point a name nobody uses yet.'; return; }
        newPoint = { name, kind: p.newKind.value };
        placing = 'new'; p.tip.textContent = `Click the map (${layer}) to put ${name}.`; draw();
    };
    p.roadRow.onclick = (e) => { if (e.target.dataset.road !== undefined) setRoad(e.target.dataset.road); };
    p.weights.onclick = (e) => { if (e.target.dataset.v !== undefined) setVerdict(e.target.dataset.v); };
    p.layers.onclick = (e) => e.target.dataset.l && setLayer(e.target.dataset.l);
    p.towerSel.onchange = () => p.towerSel.value && setLayer(p.towerSel.value);
    p.castleSel.onchange = () => p.castleSel.value && setLayer(p.castleSel.value);
    p.canvas.onclick = (e) => {
        const h = nearest(e);
        if (placing === 'new') {
            points[newPoint.name] = { kind: newPoint.kind, layer, x: Math.round(h.x), y: Math.round(h.y) };
            p.tip.textContent = `${newPoint.name} added: Save verdict and reload to connect it.`;
            placing = ''; newPoint = null; p.newName.value = ''; save(); draw();
        } else if (placing) {          // move the chosen spot (every scene sharing it, and a cave mouth's twin)
            const n = placing === 'src' ? src : tgt();
            for (const m of names[byName[n]]) moved[baseOf(m)] = [Math.round(h.x), Math.round(h.y)];
            placing = ''; save(); draw();
        } else if (h.name) choose(e.shiftKey || (src && layerOf(src) !== layer) ? 'more' : 'src', h.name);   // a plain click on another map than the source's picks a target
    };
    p.canvas.onmousemove = (e) => {
        const s = nearest(e).name;
        p.tip.textContent = s ? `${s}${places[s] ? ` (${places[s].zone})` : ''}${src && s !== src ? (neighbors(src).find(([j]) => j === byName[s]) ? `: direct link, cost ${Math.round(neighbors(src).find(([j]) => j === byName[s])[1])}, ${dynamicScenes(legLength(src, s))} dynamic scene(s)` : ': not a direct link') : ''}` : 'Click a spot for the source, shift-click one for the target.';
    };
    p.save.onclick = async () => {
        const positions = { ...moved };
        for (const [name, d] of Object.entries(points)) {       // a moved point of ours is saved in its own entry
            if (positions[name]) { [d.x, d.y] = positions[name]; delete positions[name]; }
        }
        const r = await post('travel/overrides', { base, verdicts: overrides, roads, positions, points, kinds: stageKinds }, 'Save');
        if (r) { base = r.headers.get('X-Travel-Saved') || base; try { localStorage.removeItem(DRAFT); } catch (e) { /* none */ } }
    };
    p.capture.onclick = () => post('travel/capture', { png: p.canvas.toDataURL('image/png'), stage: src, layer, overrides, moved }, 'Capture');
    try {
        const d = JSON.parse(localStorage.getItem(DRAFT) || '{}');
        if (d.base !== base) throw new Error('the draft is older than the data file: dropped');       // a draft of another version would bring back what was changed since
        Object.assign(overrides, d.verdicts || {});
        for (const k of Object.keys(roads)) delete roads[k];
        Object.assign(roads, d.roads || {});
        moved = d.positions || {};
        if (d.points) points = d.points;
        if (d.stageKinds) { for (const k of Object.keys(stageKinds)) delete stageKinds[k]; Object.assign(stageKinds, d.stageKinds); }
        rebuild();
    } catch (e) { /* no draft */ }
    choose('src', src || 'la_Pradera1');
}

export function close(resume = true) {
    if (!side) return;
    side.close();
    setSecretsShown(false);
    side = null; p = null;
    if (alts) { clearInterval(alts.timer); alts.remove(); alts = null; }
    el('console').style.visibility = ''; el('backConsole').style.visibility = '';
    if (resume) tools.closed();
}
