// Wizard Idle - filling scenes: the engine (docs/plans/SCENES.md). A trip between two fixed places of the travel graph gets
// `dynamicScenes(cost)` scenes in between, composed from parts and picked by the wizard's seed: a wizard's roads are fixed
// (the same trip always looks the same) but differ from another wizard's.

import { state } from './state.js';
import { config } from './config.js';
import { stats } from './stats.js';
import { art } from './media.js';
import { byName, dynamicScenes, travelCost } from './travelGraph.js';
import { terrains, WALK_BAND } from './data/filling.js';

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

// How many filling scenes a leg between two places needs: one per config.travel.pxPerScene of cost, at least one, at most config.travel.fillingMax.
export function fillingCount(from, to) {
    const cost = byName[from] !== undefined && byName[to] !== undefined ? travelCost(from, to) : NaN;      // a name the graph does not know: one scene
    return Math.min(config.travel.fillingMax, Number.isFinite(cost) ? dynamicScenes(cost) : 1);
}

// The scene names of a leg, in the order he walks them: the terrain's zone, the fixed place (the segment) and the number.
export const fillingNames = (zone, segment, count) => Array.from({ length: count }, (_, i) => `${PREFIX}${zone}_${segment}_${i + 1}`.toLowerCase());
export const isFilling = (scene) => String(scene).toLowerCase().startsWith(PREFIX);

// What a scene is made of, decided by the seed alone: { floor, mirror, props: [{art, x, y, front}] }.
function recipeOf(name) {
    const zone = Object.keys(terrains).find((z) => name.startsWith(`${PREFIX}${z.toLowerCase()}_`));
    const terrain = terrains[zone], rnd = seeded(name);
    const props = [];
    const pool = terrain.props.slice();
    for (let i = 0; i < terrain.propsPerScene && pool.length; i++) {
        const p = pool.splice(Math.floor(rnd() * pool.length), 1)[0];
        const free = p.front || p.y + (p.h || 0) <= WALK_BAND.top || p.y >= WALK_BAND.bottom;      // the path is never blocked
        if (free) props.push(p);
    }
    return { floor: terrain.floors[Math.floor(rnd() * terrain.floors.length)], mirror: rnd() < 0.5, props };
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
