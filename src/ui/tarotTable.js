// Wizard Idle - the old reader's table: the magnified cloth with three cards, drawn on the props canvas by diceTable.js (it owns
// the canvas, its growth to the scene's top and the redraw on resize; this file only paints the cabin's table and panel).
// Art (all optional while the real files are drawn: a missing picture is replaced by a plain card or nothing):
//   img/places/tarot/tarot_backdrop (116x96 floor behind the panel), tarot_zoom_cabin (96x80 panel), tarot_table (34x21 on the scene), tarot_dummy and tarot_dummy_up (6x4 lying flat, the generic card laid on the small table)
//   img/story/tarot/cards/tarot_card_<id> (24x41 faces, the 78 ids of data/tarot.js), tarot_back_a, _b, _c (24x41: three backs, one is picked at random for each reading)
// Sizes are the artist's (the cloth is 86x66 at its widest, y 5 to 70): three cards at x 9, 36 and 63 from the panel's left, centred on the cloth (y 17).

import { art } from '../media.js';

export const CABIN_BG = 'el_bosque_tarot';       // the cabin's interior scene (img/places/el_bosque/el_bosque_tarot.png)
export const PANEL = { x: 6, y: -26, w: 96, h: 80 };      // from the top of the lower 64 rows, like the dice panel (diceTable.js ZOOM)
const CARD = { w: 24, h: 41, y: 17, xs: [9, 36, 63] };       // the cloth is x 6-89, y 6-69: the three cards are centred on it (x 9-86, y 17-57)
const TABLE = { x: 148, y: 36 };

let spread = [], back = 'a';                 // [{ card, up }] the cards on the cloth, face down until turned
let repaint = () => {};
const images = {};

const pickBack = () => 'abc'[Math.floor(Math.random() * 3)];
export const onRepaint = (fn) => { repaint = fn; };

// Lay the cards out (face down), turn one, or clear the cloth.
export function layOut(cards) { back = pickBack(); spread = cards.map((card) => ({ card, up: false })); repaint(); }
export function turn(i) { if (spread[i]) { spread[i].up = true; repaint(); } }
export function clearSpread() { spread = []; repaint(); }

function load(name, then) {
    const img = images[name] || (images[name] = Object.assign(new Image(), { src: art(name) }));
    if (img.complete && img.naturalWidth) then(img); else if (img.complete) then(null); else {
        img.addEventListener('load', () => then(img), { once: true });
        img.addEventListener('error', () => then(null), { once: true });       // art not there yet: draw without it
    }
}

// A plain stand-in for a card whose picture does not exist yet: a cream face with its name, or a dark back.
function plainCard(ctx, u, x, y, up, card) {
    ctx.fillStyle = up ? '#e8dcb8' : '#3a2a5a';
    ctx.fillRect(x * u, y * u, CARD.w * u, CARD.h * u);
    ctx.strokeStyle = up ? '#5a3a1a' : '#c8a850';
    ctx.lineWidth = u;
    ctx.strokeRect((x + 0.5) * u, (y + 0.5) * u, (CARD.w - 1) * u, (CARD.h - 1) * u);
    if (!up) return;
    ctx.fillStyle = '#3a2210';
    ctx.font = `${4 * u}px sans-serif`;
    ctx.textAlign = 'center';
    card.name.split(' ').slice(0, 5).forEach((word, i) => ctx.fillText(word.slice(0, 8), (x + CARD.w / 2) * u, (y + 8 + i * 5) * u));
}

// The panel with its backdrop and the three cards (ctx already moved by the canvas growth, u = screen px per sprite px).
export function paintTarotZoom(ctx, u) {
    load('tarot_backdrop', (floor) => load('tarot_zoom_cabin', (panel) => {
        if (floor) ctx.drawImage(floor, 0, -32 * u, floor.naturalWidth * u, floor.naturalHeight * u);
        if (panel) ctx.drawImage(panel, PANEL.x * u, PANEL.y * u, PANEL.w * u, PANEL.h * u);
        spread.forEach(({ card, up }, i) => {
            const x = PANEL.x + CARD.xs[i], y = PANEL.y + CARD.y;
            load(up ? `tarot_card_${card.id}` : `tarot_back_${back}`, (img) => {
                if (img) ctx.drawImage(img, x * u, y * u, CARD.w * u, CARD.h * u);
                else plainCard(ctx, u, x, y, up, card);
            });
        });
    }));
}

// The small table on the scene: its own picture (tarot_table, no cards on it), and the dummy cards as separate objects laid on it as she
// deals, like the dice: one generic card lying flat, 6x4 (the wizard sits on the left of the table and the reader on the right, so they lie sideways) (tarot_dummy, face down; tarot_dummy_up once turned), the same for all 78. SPOTS are from the
// table's top-left, in the order of the three cards on the cloth.
const DUMMY = { w: 6, h: 4 }, SPOTS = [[5, 8], [14, 9], [23, 8]];
export function paintTarotTable(ctx, u) {
    load('tarot_table', (table) => {
        if (table) ctx.drawImage(table, TABLE.x * u, TABLE.y * u, table.naturalWidth * u, table.naturalHeight * u);
        spread.forEach(({ up }, i) => load(up ? 'tarot_dummy_up' : 'tarot_dummy', (img) => {
            const x = (TABLE.x + SPOTS[i][0]) * u, y = (TABLE.y + SPOTS[i][1]) * u;
            if (img) return ctx.drawImage(img, x, y, DUMMY.w * u, DUMMY.h * u);
            ctx.fillStyle = up ? '#e8dcb8' : '#3a2a5a';        // plain stand-ins until the dummy is drawn
            ctx.fillRect(x, y, DUMMY.w * u, DUMMY.h * u);
        }));
    });
}
