// Wizard Idle - the Tower's portal room, composed from layers (the author, 2026-12-04: each tower portal and the palantir wake on their own, in any order).
// Art (img/places/la_torre/): the base with everything off, la_torre_portales_off (open look) and la_torre_portales_sellado_off (sealed look), and one
// transparent "on" layer per element: la_torre_portales_on_<place> (ciudad, pantano, bosque, desierto, heidan) and la_torre_portales_on_palantir, with
// the sealed look's own set (la_torre_portales_sellado_on_...) when it differs (a missing sealed layer falls back to the open look's).
// While the layered art is not in place the plain picture shows. The picture is made once per combination (blob urls), like the filling scenes.
import { PORTALS } from './data/portals.js';
import { TOWER_STAGE } from './data/towerFloors.js';
import { state } from './state.js';
import { art } from './media.js';

const W = 256, H = 96;
const OPEN = TOWER_STAGE.la_torre_portales.toLowerCase(), SEALED = TOWER_STAGE.la_torre_portales_sellado.toLowerCase();
export const isPortalRoom = (scene) => [OPEN, SEALED, 'la_torre_portales', 'la_torre_portales_sellado'].includes(String(scene).toLowerCase());
const looks = (scene) => (String(scene).toLowerCase() === SEALED || String(scene).toLowerCase() === 'la_torre_portales_sellado') ? 'la_torre_portales_sellado' : 'la_torre_portales';

// Which elements are on: the awake portals (state.routes) and the linked palantir.
const lit = () => [...Object.keys(PORTALS).filter((id) => (state.routes || []).includes(`portal_${id}`)), ...(state.midas && state.midas.linked ? ['palantir'] : [])];
const keyOf = (scene) => `${looks(scene)}:${lit().join(',')}`;

const made = new Map(), loading = new Map();
const loadImage = (src) => new Promise((ok) => { const img = new Image(); img.onload = () => ok(img); img.onerror = () => ok(null); img.src = src; });      // a missing layer is simply left out
const toUrl = (canvas) => new Promise((ok) => canvas.toBlob((b) => ok(URL.createObjectURL(b)), 'image/png'));

// The made picture's url for the room as it stands now, or undefined (still being made, or the layered art is not there).
export const portalRoomMade = (scene) => made.has(keyOf(scene));
export const roomArt = (scene) => isPortalRoom(scene) ? made.get(keyOf(scene)) || undefined : undefined;
export function composePortalRoom(scene) {
    const key = keyOf(scene), look = looks(scene), on = lit();
    if (made.has(key)) return Promise.resolve(made.get(key));
    if (loading.has(key)) return loading.get(key);
    const job = (async () => {
        const base = await loadImage(art(`${look}_off`));
        if (!base) { made.set(key, ''); return ''; }      // no layered art yet: the plain picture stays
        const c = document.createElement('canvas'); c.width = W; c.height = H;
        const ctx = c.getContext('2d'); ctx.imageSmoothingEnabled = false;
        ctx.drawImage(base, 0, 0, W, H);
        for (const id of on) {
            const layer = (await loadImage(art(`${look}_on_${id}`))) || (await loadImage(art(`la_torre_portales_on_${id}`)));
            if (layer) ctx.drawImage(layer, 0, 0, W, H);
        }
        const url = await toUrl(c);
        made.set(key, url); loading.delete(key);
        return url;
    })();
    loading.set(key, job);
    return job;
}
