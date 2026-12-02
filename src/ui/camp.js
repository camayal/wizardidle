// Wizard Idle - the tableau of a rescue (src/rescuers.js): the caravan's camp over whatever outdoor scene he wakes in, or a rescuer standing
// at the enemy's place. The camp is a front overlay (img/places/overlays/overlay_caravan_camp.png, drawn with the scene's own front layer by
// render.js loadBackground) plus the folk, the mule and the fire on the props canvas, redrawn every frame while it shows.
// Positions are art px of the lower 64 rows of the scene (feet on row 60); the characters' canvases cover those rows.

import { art } from '../media.js';
import { run, ui } from '../runtime.js';

export const CAMP_OVERLAY = 'overlay_caravan_camp';
// The camp (author, 2026-12-01): the fire is baked into the overlay (opaque x 111..122), the wagon stands at x 221+, the wizard at x 32..64.
// Nobody overlaps another (checked on the opaque pixels of each sprite, flipped ones mirrored); the folk stand on the wizard's own walk line (y 28; the pagans'
// sprites face left, the mule's right, so only the mule is flipped walking in) and the mule a little higher; the hunter is the one beside the wizard, the rest across the fire.
const CAMP = [
    { name: 'rescuer_mule', x: 183, y: 18, w: 48, h: 40, flip: true },
    { name: 'rescuer_pagan_hunter', x: 70, y: 28 },
    { name: 'rescuer_campfire', x: 104, y: 32, w: 24, h: 24, frames: 4, ms: 120 },
    { name: 'rescuer_pagan_elder', x: 120, y: 28, flip: true },
    { name: 'rescuer_pagan_singer', x: 143, y: 28, flip: true },
    { name: 'rescuer_pagan_bearer', x: 167, y: 28, flip: true },
];
// The caravan walks in from the right, right to left, in file (the wizard leaves the other way, to the left); the hunter leads and stops beside the wizard (`lead`), the others stop behind him.
const WALK_PX_S = 100;
const stop = (name, x, extra = {}) => ({ name, x, from: 256 + (x - 62), walkIn: true, y: 28, ...extra });
const WALKIN = [
    stop('rescuer_pagan_hunter', 62, { lead: true }),
    stop('rescuer_pagan_elder', 92),
    stop('rescuer_pagan_singer', 122),
    stop('rescuer_pagan_bearer', 152),
    stop('rescuer_mule', 182, { w: 48, h: 40, y: 18, flip: true }),
];
// The ghost (author, 2026-12-01): floats in from the LEFT to beside the body (the wizard stands at x 32..64), heals, lingers, then fades away.
const GHOST = [{ name: 'rescuer_ghost', x: 66, y: 28, frames: 4, ms: 180, from: -40, drift: 2200, stay: 1800, fade: 900 }];

let pieces = [], camp = false, running = false, startedAt = 0, onArrive = null;
const images = {};
const load = (name) => images[name] || (images[name] = Object.assign(new Image(), { src: art(name) }));

export const campShowing = () => camp;

function draw(now) {
    if (!pieces.length) { running = false; return; }
    const canvas = document.getElementById('propsCanvas');
    if (canvas) {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        const ctx = canvas.getContext('2d'), u = ui.charWidth / 32;
        ctx.imageSmoothingEnabled = !ui.crisp;
        for (const p of pieces) {
            const img = load(p.name);
            if (!img.complete || !img.naturalWidth) continue;
            const w = p.w || 32, h = p.h || 32, f = p.frames ? Math.floor(now / p.ms) % p.frames : 0;
            let px = p.x, py = p.y, alpha = 1;
            if (p.walkIn) {         // walking in from the right: a little bob while he moves; the leader's arrival fires the callback
                px = Math.max(p.x, p.from - WALK_PX_S * (now - startedAt) / 1000);
                if (px > p.x) py = p.y + Math.floor(now / 100) % 2;
                else if (p.lead && onArrive) { const cb = onArrive; onArrive = null; cb(); }
            } else if (p.drift) {          // floating in from the right with a little bob; a callback fires on arrival
                const t = Math.min(1, (now - startedAt) / p.drift);
                px = p.from + (p.x - p.from) * t;
                py = p.y + (t < 1 ? Math.sin(now / 160) * 2 : 0);
                if (t >= 1 && onArrive) { const cb = onArrive; onArrive = null; cb(); }
                if (t >= 1 && p.fade) {         // lingers while the spell plays, then vanishes
                    const gone = (now - startedAt - p.drift - p.stay) / p.fade;
                    if (gone >= 1) continue;
                    alpha = 1 - Math.max(0, gone);
                }
            }
            ctx.globalAlpha = alpha;
            if (p.flip) { ctx.save(); ctx.translate((px + w) * u, 0); ctx.scale(-1, 1); ctx.drawImage(img, f * w, 0, w, h, 0, py * u, w * u, h * u); ctx.restore(); }
            else ctx.drawImage(img, f * w, 0, w, h, px * u, py * u, w * u, h * u);
            ctx.globalAlpha = 1;
        }
    }
    requestAnimationFrame(draw);
}

// Show the caravan walking in ('paganWalk'), its camp (camp = true: the overlay is added by render.js on the next background load) or the ghost beside him.
export function showTableau(kind, arrived) {
    if (run.simulation) return;
    startedAt = performance.now();
    onArrive = arrived || null;
    camp = kind === 'pagan';
    pieces = camp ? CAMP : kind === 'paganWalk' ? WALKIN : kind === 'ghost' ? GHOST : [];
    pieces.forEach((p) => load(p.name));
    if (pieces.length && !running) { running = true; requestAnimationFrame(draw); }
}

// Take the tableau away (the props canvas is cleared on the next frame; the caller reloads the scene so the front layer drops the camp).
export function hideTableau() {
    camp = false;
    pieces = [];
    const canvas = document.getElementById('propsCanvas');
    if (canvas) canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
}
