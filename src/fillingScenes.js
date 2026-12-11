// Wizard Idle - filling scenes: the engine (docs/plans/SCENES.md). A trip between two fixed places of the travel graph gets
// `dynamicScenes(cost)` scenes in between, composed from parts and picked by the wizard's seed: a wizard's roads are fixed
// (the same trip always looks the same) but differ from another wizard's.

import { state } from './state.js';
import { run } from './runtime.js';
import { config } from './config.js';
import { stats } from './stats.js';
import { art } from './media.js';
import { byName, dynamicScenes, legLength, pointSpot, roadNodes as roadLeg, routeIds } from './travelGraph.js';
import { places } from './data/zones.js';
import { floors as realFloors, noFilling, props, propsPerScene, WALK_BAND } from './data/filling.js';
import { walkWay, pointAlong } from './mapWalk.js';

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
const legMeta = new Map();       // scene name -> { lo, hi, t }: its leg's two node names (lo sorts first) and how far along from lo to hi it sits (0..1)
function legScenes(zone, a, b, count) {
    const lo = a < b ? a : b, hi = a < b ? b : a, key = `${lo}_${hi}`;
    const names = Array.from({ length: count }, (_, i) => `${PREFIX}${zone}_${key}_${i + 1}`.toLowerCase());
    names.forEach((n, i) => { meta.set(n, zone); legMeta.set(n, { lo, hi, t: (i + 1) / (count + 1) }); });
    return a < b ? names : names.reverse();
}

// The region of a leg: the zone of its stage; a leg between stages of two zones is the same region walked either way: the one with real art
// (data/filling.js floors; the Prairie wins over a neighbour that has art too), else the one that sorts first; a region without filling scenes (the Tower, the Castle) takes the whole leg out.
function zoneOfLeg(a, b) {
    const za = places[a] && places[a].zone, zb = places[b] && places[b].zone;
    if (!za || !zb || za === zb) return za || zb;
    if (noFilling.has(za) || noFilling.has(zb)) return noFilling.has(za) ? za : zb;
    if (za === 'la_Pradera' || zb === 'la_Pradera') return 'la_Pradera';      // its road legs (to the Town, the City, the Castle) keep the Prairie's art
    return realFloors[za] ? za : realFloors[zb] ? zb : za < zb ? za : zb;
}
// The filling scenes of a trip between two stages, from the graph's cheapest route node by node: each leg inside a region gets its own,
// a leg between a stage and a connector or border point gets the region of its stage, and a leg between two points (the connector is itself the scenes) none.
// Returns { before, after }: before = the legs up to the first connector or border point, after = the legs from the last one on. A trip with
// no such point is all `before`. Each scene is { scene, filling: true }, without a direction (the caller gives it).
export function fillingLegs(origin, target) {
    if (run.noFillings) return { before: [], after: [] };      // dev tools (src/dev/switches.js): filling scenes switched off
    const ids = routeIds(origin, target);
    if (ids.length < 2) return { before: [], after: [] };
    const names = ids.map((n) => nodeNames[n]), stage = (n) => !!places[n];
    const before = [], after = [];
    let target2 = before, passed = false;
    for (let k = 1; k < ids.length; k++) {
        const a = names[k - 1], b = names[k];
        if (!stage(a) && !stage(b)) { passed = true; target2 = after; continue; }
        const zone = zoneOfLeg(a, b);
        if (noFilling.has(zone)) { if (!stage(a) || !stage(b)) { passed = true; target2 = after; } continue; }
        const scenes = legScenes(zone, a, b, legCount(a, b)).map((scene) => ({ scene, filling: true, fade: 'soft' }));      // each filling scene dips lightly into the next, like every plain scene change
        if (!stage(a)) { passed = true; target2 = after; }      // leaving a point: this leg is after the connector
        target2.push(...scenes);
        if (!stage(b) && !passed) { passed = true; target2 = after; }      // arriving at a point: the legs after it come after the connector
    }
    return { before, after };
}
export const isFilling = (scene) => String(scene).toLowerCase().startsWith(PREFIX);

// Where a filling scene sits on the map: { layer, x, y } (fractions), along its leg between the leg's two nodes, the scenes
// spread evenly (numbered from the first-sorting node), so the wizard's marker walks the road instead of vanishing. undefined for any other scene.
export function fillingSpot(scene) {
    const m = legMeta.get(String(scene).toLowerCase());
    if (!m) return undefined;
    const a = pointSpot(m.lo), b = pointSpot(m.hi);
    if (!a || !b) return a || b;
    const p = pointAlong(walkWay(a.layer, a.x * 250, a.y * 250, b.x * 250, b.y * 250), m.t);      // along the walkable way between the two nodes (src/mapWalk.js)
    return { layer: a.layer, x: p.x / 250, y: p.y / 250 };
}

// What a scene is made of, decided by the seed alone: { floor, mirror, props: [{art, x, y, front}] }.
// Does the leg a filling scene belongs to run along the road (marked in the travel tool: travelGraph.roadNodes)?
function onRoad(name) {
    const m = legMeta.get(name);
    return !!m && roadLeg(byName[m.lo], byName[m.hi]);
}

function recipeOf(name) {
    const zone = meta.get(name), rnd = seeded(name), road = onRoad(name);
    const kind = road ? 'road' : 'off', floors = (realFloors[zone] && realFloors[zone][kind]) || Object.keys(places).filter((n) => places[n].zone === zone && /\d$/.test(n));      // the region's real floors of that kind, else its own stages as placeholders
    const pool = ((props[zone] || {})[kind] || []).slice(), chosen = [];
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

// For the dev capture (src/dev/tests.js gameDetails): everything that made this filling scene, as lines of text, or null for any other scene.
export function fillingInfo(scene) {
    const name = String(scene).toLowerCase(), m = legMeta.get(name);
    if (!m || !meta.has(name)) return null;
    const r = recipeOf(name), made = composed.get(name), n = (p) => `${p.art} at x${p.x}, y${p.y}${p.front ? ' (in front)' : ''}`;
    return [
        `Filling scene: ${name}`,
        `Region: ${meta.get(name)}, ${onRoad(name) ? 'road leg' : 'off-road leg'} (${m.lo} to ${m.hi}), ${Math.round(m.t * 100)}% along it`,
        `Floor: ${r.floor}${r.mirror ? ', mirrored' : ''}${realFloors[meta.get(name)] ? '' : ' (placeholder floor: the region has no real ones)'}`,
        `Props (${r.props.length}): ${r.props.length ? r.props.map(n).join('; ') : 'none'}`,
        `Made: ${made ? 'yes' + (made.front ? ', with a front layer' : '') : 'not yet'}; wizard seed ${state.seed}`,
    ];
}

// The made scene (url and front layer url), or undefined while it is still being made.
export const fillingArt = (name) => composed.get(String(name).toLowerCase());

// Counted when he walks into one (travel.js passes the scenes of a crossing).
export function walkedFilling(name) {
    stats.count('explore.filling');
    stats.count(`explore.filling.${name}`);
}
