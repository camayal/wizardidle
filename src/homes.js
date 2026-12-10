// Wizard Idle - the main quest's homes as pictures (docs/plans/MAIN_QUEST.md): the old shelter (Path B), the shaman's hut (Path C) and the
// caravan's wagon (Path A, also the wagon under attack). Each is a prop made like the reader's cabin (src/tarotCabin.js): the plain scene plus the
// prop, one blob url per scene and kind, made once. Props stand BEHIND the walk band (rows 68-92): base on row 70, set at y 0.
// Chapter I shows them: render.js loadBackground puts the home he has found (mainQuest.js propShown) on its scene (`homeKindAt`).
// The interiors are backgrounds like the healer's: art('curanderobg_shaman'), art('curanderobg_shelter').
import { art } from './media.js';
import { propShown } from './mainQuest.js';

const W = 256, H = 96;
// prop file, its x in the scene, its door's centre in the prop; `scene` is where the main quest first shows it (a placeholder until the quest is built).
export const HOMES = {
    shelter: { prop: 'prop_shelter_out', x: 34, door: 96, scene: 'el_Bosque2', inside: 'curanderobg_shelter' },
    hut: { prop: 'prop_shaman_hut_out', x: 40, door: 108, scene: 'el_Pantano3', inside: 'curanderobg_shaman' },
    wagon: { prop: 'prop_wagon_home', x: 104, door: 52, scene: 'la_Pradera4', inside: null },
    wagonAttack: { prop: 'prop_wagon_attack', x: 104, door: 52, scene: 'la_Pradera4', inside: null },
};
// Only these scenes may carry a prop (the author, 2026-12-09: a big wagon on a plain meadow looked wrong, wrong perspective). Each kind lists the
// scenes picked by eye, lowercase; add a scene here once it has been looked at with the prop. Start: the placeholder scene of each kind.
export const HOME_SCENES = {
    shelter: ['el_bosque2'],
    hut: ['el_pantano3'],
    wagon: ['la_pradera4'],
    wagonAttack: ['la_pradera4'],
};
export const canHome = (kind, scene) => (HOME_SCENES[kind] || []).includes(String(scene).toLowerCase());
// The home prop that stands in this scene for him now (found in Chapter I), or '' (the plain scene).
export const homeKindAt = (scene) => ['shelter', 'hut', 'wagon', 'wagonAttack'].find((k) => propShown(k) && String(scene).toLowerCase() === HOMES[k].scene.toLowerCase() && canHome(k, scene)) || '';
// The door's centre in scene pixels (what a STREET_DOORS entry in ui/render.js needs).
export const homeDoorX = (kind) => HOMES[kind].x + HOMES[kind].door;

const made = new Map(), loading = new Map();
const loadImage = (src) => new Promise((ok) => { const img = new Image(); img.onload = () => ok(img); img.onerror = () => ok(null); img.src = src; });
const toUrl = (canvas) => new Promise((ok) => canvas.toBlob((b) => ok(URL.createObjectURL(b)), 'image/png'));
const keyOf = (kind, scene) => `${kind}:${String(scene).toLowerCase()}`;

export const homeArt = (kind, scene) => made.get(keyOf(kind, scene)) || undefined;
export function composeHome(kind, scene = HOMES[kind].scene) {
    const key = keyOf(kind, scene), h = HOMES[kind];
    if (!canHome(kind, scene)) return Promise.resolve('');       // not a scene picked for this prop: the plain scene stays
    if (made.has(key)) return Promise.resolve(made.get(key));
    if (loading.has(key)) return loading.get(key);
    const job = (async () => {
        const [base, prop] = await Promise.all([loadImage(art(String(scene).toLowerCase())), loadImage(art(h.prop))]);
        if (!base || !prop) { made.set(key, ''); loading.delete(key); return ''; }       // art missing: the plain scene stays
        const c = document.createElement('canvas'); c.width = W; c.height = H;
        const ctx = c.getContext('2d'); ctx.imageSmoothingEnabled = false;
        ctx.drawImage(base, 0, 0, W, H);
        // Whatever stood on that spot of the plain scene (tree roots, their shadows) must not show under the building: the clear ground of the walk
        // band (rows 82-93) is laid over rows 71-82 under the prop first.
        const x0 = Math.max(0, h.x), w = Math.min(prop.width, W - x0);
        ctx.drawImage(base, x0, 82, w, 11, x0, 71, w, 11);
        ctx.drawImage(prop, h.x, 0);
        const url = await toUrl(c);
        made.set(key, url); loading.delete(key);
        return url;
    })();
    loading.set(key, job);
    return job;
}
