// Wizard Idle - filling scenes: the engine (docs/plans/SCENES.md). A trip between two fixed places of the travel graph gets
// `dynamicScenes(cost)` scenes in between, composed from parts and picked by the wizard's seed: a wizard's roads are fixed
// (the same trip always looks the same) but differ from another wizard's.

import { state } from './state.js';
import { config } from './config.js';
import { stats } from './stats.js';
import { art } from './media.js';
import { byName, dynamicScenes, legLength, pointSpot, routeIds } from './travelGraph.js';
import { places } from './data/zones.js';
import { floors as realFloors, noFilling, props, propsPerScene, roadNodes, WALK_BAND } from './data/filling.js';

const PREFIX = 'filling_';
const W = 256, H = 96;

// The wizard's seed (made the first time it is asked, saved with the wizard).
function wizardSeed() {
    if (!state.seed) state.seed = 1 + Math.floor(Math.random() * 0x7fffffff);
    return state.seed;
}

// A small seeded random (mulberry32) over the wizard's seed and a key: the same key always gives the same numbers.
function seeded(key) {
    let h = wizardSeed() ^ 0x9e3779b9;
    for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 2654435761);
    let a = h >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const nodeNames = [];            // node number -> its name (a stage, or a connector or border point)
for (const [name, i] of Object.entries(byName)) if (nodeNames[i] === undefined) nodeNames[i] = name;
const meta = new Map();          // scene name -> its region (zone id)

// How many filling scenes a leg between two nodes needs: from the real length of the leg on the map (dynamicScenes, config.travel.sceneLength).
const legCount = (a, b) => dynamicScenes(legLength(a, b));

// The scenes of one leg of the route, in the order he walks them. Named by the leg's two nodes (the same either way round) so a road is
// recognisable, and numbered from its lower end so coming back he sees the same scenes in reverse.
function legScenes(zone, a, b, count) {
    const key = a < b ? `${a}_${b}` : `${b}_${a}`;
    const names = Array.from({ length: count }, (_, i) => `${PREFIX}${zone}_${key}_${i + 1}`.toLowerCase());
    names.forEach((n) => meta.set(n, zone));
    return a < b ? names : names.reverse();
}

// The filling scenes of a trip between two stages, from the graph's cheapest route node by node: each leg inside a region gets its own,
// a leg between a stage and a connector or border point gets the region of its stage, and a leg between two points (the connector is itself the scenes) none.
// Returns { before, after }: before = the legs up to the first connector or border point, after = the legs from the last one on. A trip with
// no such point is all `before`. Each scene is { scene, filling: true }, without a direction (the caller gives it).
export function fillingLegs(origin, target) {
    const ids = routeIds(origin, target);
    if (ids.length < 2) return { before: [], after: [] };
    const names = ids.map((n) => nodeNames[n]), stage = (n) => !!places[n];
    const before = [], after = [];
    let target2 = before, passed = false;
    for (let k = 1; k < ids.length; k++) {
        const a = names[k - 1], b = names[k];
        if (!stage(a) && !stage(b)) { passed = true; target2 = after; continue; }
        const zone = places[stage(a) ? a : b].zone;
        if (noFilling.has(zone)) { if (!stage(a) || !stage(b)) { passed = true; target2 = after; } continue; }
        const scenes = legScenes(zone, a, b, legCount(a, b)).map((scene) => ({ scene, filling: true }));
        if (!stage(a)) { passed = true; target2 = after; }      // leaving a point: this leg is after the connector
        target2.push(...scenes);
        if (!stage(b) && !passed) { passed = true; target2 = after; }      // arriving at a point: the legs after it come after the connector
    }
    return { before, after };
}
export const isFilling = (scene) => String(scene).toLowerCase().startsWith(PREFIX);

// Where a filling scene sits on the map: { layer, x, y } (fractions), along its leg between the leg's two nodes, the n-th of `count` scenes
// spread evenly (numbered from the lower node), so the wizard's marker walks the road instead of vanishing. undefined for any other scene.
export function fillingSpot(scene) {
    const m = /^filling_.+_(\d+)_(\d+)_(\d+)$/.exec(String(scene).toLowerCase());
    if (!m) return undefined;
    const na = nodeNames[Number(m[1])], nb = nodeNames[Number(m[2])], a = pointSpot(na), b = pointSpot(nb);
    if (!a || !b) return a || b;
    const t = Number(m[3]) / (legCount(na, nb) + 1);
    return { layer: a.layer, x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

// What a scene is made of, decided by the seed alone: { floor, mirror, props: [{art, x, y, front}] }.
// Does the leg a filling scene belongs to run along the road (data/filling.js roadNodes: both its ends are road points)?
function onRoad(name, zone) {
    const m = /_(\d+)_(\d+)_\d+$/.exec(name), road = (roadNodes[zone] || []).map((n) => byName[n]);
    return !!m && road.includes(Number(m[1])) && road.includes(Number(m[2]));
}

function recipeOf(name) {
    const zone = meta.get(name), rnd = seeded(name), road = onRoad(name, zone);
    const floors = (road && realFloors[zone]) || Object.keys(places).filter((n) => places[n].zone === zone && /\d$/.test(n));      // a road leg gets the region's real floors, any other its own stages as placeholders
    const pool = (road ? props[zone] || [] : []).slice(), chosen = [];
    for (let i = 0; i < propsPerScene && pool.length; i++) {
        const p = pool.splice(Math.floor(rnd() * pool.length), 1)[0];
        const free = p.front || p.y + (p.h || 0) <= WALK_BAND.top || p.y >= WALK_BAND.bottom;      // the path is never blocked
        const x = p.x != null ? p.x : 16 + Math.floor(rnd() * Math.max(1, 240 - (p.w || 0) - 16 + 1));      // the seed picks where along the scene it stands
        if (free) chosen.push({ ...p, x });
    }
    return { floor: floors[Math.floor(rnd() * floors.length)], mirror: rnd() < 0.5, props: chosen };
}

const composed = new Map();       // scene name -> { url, front } once made (blob urls)
const loading = new Map();        // scene name -> the promise making it

const loadImage = (src) => new Promise((ok, fail) => { const img = new Image(); img.onload = () => ok(img); img.onerror = fail; img.src = src; });
const toUrl = (canvas) => new Promise((ok) => canvas.toBlob((b) => ok(URL.createObjectURL(b)), 'image/png'));
function canvasOf() { const c = document.createElement('canvas'); c.width = W; c.height = H; const ctx = c.getContext('2d'); ctx.imageSmoothingEnabled = false; return [c, ctx]; }

// Makes the scene's picture (floor, mirror, props) and its front layer; resolves when both are ready.
export function composeFilling(name) {
    name = name.toLowerCase();
    if (composed.has(name)) return Promise.resolve(composed.get(name));
    if (loading.has(name)) return loading.get(name);
    const recipe = recipeOf(name);
    const job = Promise.all([loadImage(art(recipe.floor.toLowerCase())), ...recipe.props.map((p) => loadImage(art(p.art)))]).then(async ([floor, ...pics]) => {
        const [base, bctx] = canvasOf(), [top, tctx] = canvasOf();
        if (recipe.mirror) { bctx.translate(W, 0); bctx.scale(-1, 1); }
        bctx.drawImage(floor, 0, 0, W, H);
        bctx.setTransform(1, 0, 0, 1, 0, 0);
        recipe.props.forEach((p, i) => { bctx.drawImage(pics[i], p.x, p.y); if (p.front) tctx.drawImage(pics[i], p.x, p.y); });
        const made = { url: await toUrl(base), front: recipe.props.some((p) => p.front) ? await toUrl(top) : null };
        composed.set(name, made);
        loading.delete(name);
        return made;
    });
    loading.set(name, job);
    return job;
}

// The made scene (url and front layer url), or undefined while it is still being made.
export const fillingArt = (name) => composed.get(String(name).toLowerCase());

// Counted when he walks into one (travel.js passes the scenes of a crossing).
export function walkedFilling(name) {
    stats.count('explore.filling');
    stats.count(`explore.filling.${name}`);
}
