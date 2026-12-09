// Wizard Idle - the old reader's cabin standing in its Forest scene (config.tarot.scene), once he has found it (state.tarot.found).
// The scene's picture is made from the plain scene and the cabin prop (img/places/el_bosque/tarot_cabin_out: smoke, lit window and lantern = she
// will open; tarot_cabin_out_off: no smoke, dark = the cooldown runs), like the portal room (src/portalRoom.js): one blob url per state, made once.
// The prop is 128x72, its door centre at x64; set at scene x 68, y 0 (her clearing, el_Bosque10) its threshold lands at row 66 and the door at scene x 132 (STREET_DOORS in ui/render.js).
import { config } from './config.js';
import { state } from './state.js';
import { art } from './media.js';

const W = 256, H = 96, PROP_X = 68, PROP_Y = 0;
export const isCabinScene = (scene) => !!(state.tarot && state.tarot.found) && String(scene).toLowerCase() === config.tarot.scene.toLowerCase();
// Smoke (she opens) when the cooldown has passed
export const cabinOpen = () => state.player.lvl >= state.tarot.lastLvl + config.tarot.cooldownLevels;
const keyOf = (scene) => `${String(scene).toLowerCase()}:${cabinOpen() ? 'on' : 'off'}`;

const made = new Map(), loading = new Map();
const loadImage = (src) => new Promise((ok) => { const img = new Image(); img.onload = () => ok(img); img.onerror = () => ok(null); img.src = src; });
const toUrl = (canvas) => new Promise((ok) => canvas.toBlob((b) => ok(URL.createObjectURL(b)), 'image/png'));

export const cabinMade = (scene) => made.has(keyOf(scene));
export const cabinArt = (scene) => isCabinScene(scene) ? made.get(keyOf(scene)) || undefined : undefined;
export function composeCabin(scene) {
    const key = keyOf(scene), open = cabinOpen();
    if (made.has(key)) return Promise.resolve(made.get(key));
    if (loading.has(key)) return loading.get(key);
    const job = (async () => {
        const [base, prop] = await Promise.all([loadImage(art(String(scene).toLowerCase())), loadImage(art(open ? 'tarot_cabin_out' : 'tarot_cabin_out_off'))]);
        if (!base || !prop) { made.set(key, ''); loading.delete(key); return ''; }       // art missing: the plain scene stays
        const c = document.createElement('canvas'); c.width = W; c.height = H;
        const ctx = c.getContext('2d'); ctx.imageSmoothingEnabled = false;
        ctx.drawImage(base, 0, 0, W, H);
        ctx.drawImage(prop, PROP_X, PROP_Y);
        const url = await toUrl(c);
        made.set(key, url); loading.delete(key);
        return url;
    })();
    loading.set(key, job);
    return job;
}
