// Wizard Idle - the main quest's homes as pictures (docs/plans/MAIN_QUEST.md): the old shelter (Path B), the shaman's hut (Path C) and the
// caravan's wagon (Path A, also the wagon under attack). Each is a prop made like the reader's cabin (src/tarotCabin.js): the plain scene plus the
// prop, one blob url per scene and kind, made once. Props stand BEHIND the walk band (rows 68-92): base on row 70, set at y 0.
// Chapter I shows them: render.js loadBackground puts the home he has found (mainQuest.js propShown) on its scene (`homeKindAt`).
// The interiors are backgrounds like the healer's: art('curanderobg_shaman'), art('curanderobg_shelter').
import { art } from './media.js';
import { propShown } from './mainQuest.js';
import { campFloor, isCampStage } from './caravanCamp.js';

const W = 256, H = 96;
// prop file, its x in the scene, its door's centre in the prop; `scene` is where the main quest first shows it (a placeholder until the quest is built).
export const HOMES = {
    shelter: { prop: 'prop_shelter_out', x: 34, door: 96, scene: 'el_Bosque2', inside: 'curanderobg_shelter' },
    hut: { prop: 'prop_shaman_hut_out', x: 40, door: 108, scene: 'el_Pantano3', inside: 'curanderobg_shaman' },
    // the caravan's camp as his home: the covered wagon (author, 2026-12-10: the lived-in wagon, not the goods cart; option A of the wagon art script),
    // on the camp's transitory stage, wherever it is pitched (src/caravanCamp.js); `scene` is only where it was won
    wagon: { prop: 'prop_wagon_house', x: 104, door: 52, scene: 'la_Pradera4', inside: null },
    // the attack shows two wagons (author, 2026-12-10): the burning house wagon on the left (`also`) and the goods cart moved right, one behind the
    // other like a caravan on the road
    wagonAttack: { prop: 'prop_wagon_attack', x: 128, door: 52, scene: 'la_Pradera4', inside: null, also: [{ prop: 'prop_wagon_house_attack', x: 0 }] },
};
// Only these scenes may carry a prop (the author, 2026-12-09: a big wagon on a plain meadow looked wrong, wrong perspective). Each kind lists the
// scenes picked by eye, lowercase; add a scene here once it has been looked at with the prop. Start: the placeholder scene of each kind.
// The house wagon has no list: it stands only in the caravan's camp, a bare filling floor of its region (author, 2026-12-10).
export const HOME_SCENES = {
    shelter: ['el_bosque2'],
    hut: ['el_pantano3'],
    wagonAttack: ['la_pradera4'],
};
export const canHome = (kind, scene) => kind === 'wagon' ? isCampStage(scene) : (HOME_SCENES[kind] || []).includes(String(scene).toLowerCase());
// The home prop that stands in this scene for him now (found in Chapter I), or '' (the plain scene).
export const homeKindAt = (scene) => isCampStage(scene) ? 'wagon'
    : ['shelter', 'hut', 'wagonAttack'].find((k) => propShown(k) && String(scene).toLowerCase() === HOMES[k].scene.toLowerCase() && canHome(k, scene)) || '';
// The picture under the prop: the scene's own art, or for the camp its bare floor (it has no art of its own).
export const homeBase = (scene) => campFloor(scene) || String(scene).toLowerCase();
// The door's centre in scene pixels (what a STREET_DOORS entry in ui/render.js needs).
export const homeDoorX = (kind) => HOMES[kind].x + HOMES[kind].door;

const made = new Map(), loading = new Map();
const loadImage = (src) => new Promise((ok) => { const img = new Image(); img.onload = () => ok(img); img.onerror = () => ok(null); img.src = src; });
const toUrl = (canvas) => new Promise((ok) => canvas.toBlob((b) => ok(URL.createObjectURL(b)), 'image/png'));
const keyOf = (kind, scene) => `${kind}:${String(scene).toLowerCase()}:${homeBase(scene)}`;      // the camp's floor changes when it moves: a new picture

export const homeArt = (kind, scene) => made.get(keyOf(kind, scene)) || undefined;
export function composeHome(kind, scene = HOMES[kind].scene) {
    const key = keyOf(kind, scene), h = HOMES[kind];
    if (!canHome(kind, scene)) return Promise.resolve('');       // not a scene picked for this prop: the plain scene stays
    if (made.has(key)) return Promise.resolve(made.get(key));
    if (loading.has(key)) return loading.get(key);
    const job = (async () => {
        const parts = [{ prop: h.prop, x: h.x }, ...(h.also || [])];
        const [base, ...props] = await Promise.all([loadImage(art(homeBase(scene))), ...parts.map((p) => loadImage(art(p.prop)))]);
        if (!base || props.some((p) => !p)) { made.set(key, ''); loading.delete(key); return ''; }       // art missing: the plain scene stays
        const c = document.createElement('canvas'); c.width = W; c.height = H;
        const ctx = c.getContext('2d'); ctx.imageSmoothingEnabled = false;
        ctx.drawImage(base, 0, 0, W, H);
        // Whatever stood on that spot of the plain scene (tree roots, their shadows) must not show under the building: the clear ground of the walk
        // band (rows 82-93) is laid over rows 71-82 under each prop first.
        parts.forEach((p, i) => { const x0 = Math.max(0, p.x), w = Math.min(props[i].width, W - x0); ctx.drawImage(base, x0, 82, w, 11, x0, 71, w, 11); });
        parts.forEach((p, i) => ctx.drawImage(props[i], p.x, 0));
        const url = await toUrl(c);
        made.set(key, url); loading.delete(key);
        return url;
    })();
    loading.set(key, job);
    return job;
}

// The pet gruaimin of Path B (src/gruaimin.js) lies by the bed inside the old shelter (author's pick, 2026-12-11): the interior with it drawn in, made once.
const PET = { scene: 'curanderobg_shelter', sprite: 'gruaimin_pet', x: 89, y: 75 };
let petUrl;      // undefined: not made yet; '' when the art is missing
export const isPetRoom = (scene) => String(scene).toLowerCase() === PET.scene;
export const petRoomArt = () => petUrl;
export async function composePetRoom() {
    if (petUrl !== undefined) return petUrl;
    const [base, pet] = await Promise.all([loadImage(art(PET.scene)), loadImage(art(PET.sprite))]);
    if (!base || !pet) return (petUrl = '');
    const c = document.createElement('canvas'); c.width = base.width; c.height = base.height;
    const ctx = c.getContext('2d'); ctx.imageSmoothingEnabled = false;
    ctx.drawImage(base, 0, 0);
    ctx.drawImage(pet, PET.x, PET.y);
    return (petUrl = await toUrl(c));
}
