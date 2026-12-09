// Wizard Idle - the table of a dice house and its dice, on their own canvas between the scene and the characters
// (img/places/dice/: dice_table_<style>, dice_tumble_<style> a sheet of five rows, one per resting spot, 14 frames of 40 x 40 each,
// dice_faces_<style> six 4 x 4 faces). Dice are told by their spot, 0 to 4; a set of dice is {spot: face}.
// Every size and position below is in scene sprite px (the lower 64 rows of the scene, 256 x 64). The wizard throws from the left
// (the strip as drawn); the gambler throws from the right (the strip mirrored over the table's middle).

import { art } from '../media.js';
import { run, ui } from '../runtime.js';
import { CABIN_BG, onRepaint, paintTarotTable, paintTarotZoom } from './tarotTable.js';

// Dice house backgrounds and the style of their table (red lacquer, wood, bone). The desert tent joins when it exists.
export const DICE_HOUSES = { la_ciudad_casadados: "ciudad", el_poblado_casadados: "poblado" };

// The desert tent is also its inn: the bone table is put there only for a visit to play dice (run.tentDice, set by
// the explore event and cleared when he leaves), never for a night's sleep (docs/plans/DESERT_TENT.md).
const TENT_DICE = { el_desierto_taberna: "desierto" };
// The old reader's cabin shares this table's canvas, its walk to the table and its magnified panel, but holds tarot cards (ui/tarotTable.js): style "cabin".
const styleOf = (bg) => (bg || "").toLowerCase() === CABIN_BG ? "cabin" : DICE_HOUSES[(bg || "").toLowerCase()] ||(run.tentDice ? TENT_DICE[(bg || "").toLowerCase()] : null) || null;
// The dice-roll sound of the table in this scene: wood in the poblado, bone in the desert, the plain one in the City (snd/places/).
export const diceSound = () => (style === "poblado" || style === "desierto" ? `dice_${style}` : "dice");
// Is there a dice table in this background right now?
export const hasDiceTable = (bg) => !!styleOf(bg);

const TABLE = { x: 148, y: 36, w: 34 };
export const WIZARD_AT_TABLE = 80;                  // wizardOffset that puts him just left of the table
const SPOTS = [[8, 2], [15, 2], [22, 2], [11, 6], [19, 6], [27, 6]];     // where the dice rest, from the table's top-left: back row, then front row (the sixth is for Sevens and has no tumble row: it just lands)
const MIRROR = [2, 1, 0, 4, 3];                    // the spot a die lands on when the sheet is flipped over the table's middle
const CELL = 40, CELL_DX = -14, CELL_DY = -30, FRAMES = 14, FRAME_MS = 100, DIE = 4;

let style = null, faces = {}, flying = [], seq = 0;      // faces: the dice at rest; flying: the spots of the dice in the air
const images = {};

function load(name, then) {
    const img = images[name] || (images[name] = Object.assign(new Image(), { src: art(name) }));
    if (img.complete && img.naturalWidth) then(img); else if (img.complete) then(null); else {
        img.addEventListener("load", () => then(img), { once: true });
        img.addEventListener("error", () => then(null), { once: true });       // art not there yet: draw without it
    }
}

// The magnified table on the left of the scene (img/places/dice/dice_zoom_<style>.png, 96 x 80) with the big dice (img/objects/d1..d6, 20 x 20)
// tumbling on it. ZOOM_SPOTS are the dice's rests, from the panel's top-left, in the same order as the small table's five spots.
const BIG = 20;                                          // the big dice are 20x20
const ZOOM = { x: 6, y: -26, w: 96, h: 80 };             // y is from the top of the lower 64 rows (the props canvas); -26 puts the panel at row 6 of the 96-row scene
const ZOOM_SPOTS = [[9, 14], [38, 14], [67, 14], [22, 42], [54, 42]];
const ZOOM_SPOTS_SIX = [[9, 14], [38, 14], [67, 14], [9, 36], [38, 36], [67, 36]];      // Sevens: two rows of three; a seven sits in one column (spot n and n + 3), pushed together
let six = false;                                         // six dice on the table (Sevens) instead of five
const zoomSpot = (i) => (six ? ZOOM_SPOTS_SIX : ZOOM_SPOTS)[i];
let boxOpen = null;                                      // Shut the box: the open tiles (1-6) while that game is on, else null
const BOX = { x: 14, y: 9, tile: 4, step: 10, tileY: 4 };      // the box on the zoom panel, and its tile slots inside the box (x = 4 + (n - 1) * 10)
const TINY = { x: 4, y: 3 };                             // the tiny box on the small table
let zoomOn = false;                                      // the magnified table shows only while a dice game is on (first throw until he leaves the house; it stays between turns and rounds)
let target = {};                                         // the faces the flying dice will land on

function paintZoom(ctx, u, frame, mirror) {
    const mine = style;
    // the floor behind the panel (116 x 96, from the scene's top-left corner)
    load(`dice_backdrop_${mine}`, (floor) => load(`dice_zoom_${mine}`, (zoom) => {
        if (style !== mine) return;
        if (floor) ctx.drawImage(floor, 0, -32 * u, floor.naturalWidth * u, floor.naturalHeight * u);
        if (zoom) ctx.drawImage(zoom, ZOOM.x * u, ZOOM.y * u, ZOOM.w * u, ZOOM.h * u);
        // the big dice of the table's style (dice_big_<style>_<1-6>, img/places/dice/); the City's are the plain d1..d6 of img/objects/
        if (boxOpen) {
            load(`dice_box_${mine}`, (box) => { if (box && style === mine) ctx.drawImage(box, (ZOOM.x + BOX.x) * u, (ZOOM.y + BOX.y) * u, box.naturalWidth * u, box.naturalHeight * u); });
            for (let n = 1; n <= 6; n++) load(`dice_tile_${mine}_${n}_${boxOpen.includes(n) ? 'open' : 'shut'}`, (tile) => { if (tile && style === mine) ctx.drawImage(tile, (ZOOM.x + BOX.x + BOX.tile + (n - 1) * BOX.step) * u, (ZOOM.y + BOX.y + BOX.tileY) * u, tile.naturalWidth * u, tile.naturalHeight * u); });
        }
        const put = (i, v, dx = 0, dy = 0) => load(mine === "ciudad" ? `d${v}` : `dice_big_${mine}_${v}`, (own) => load(`d${v}`, (plain) => {
            const img = own || plain;
            if (img && style === mine) ctx.drawImage(img, (ZOOM.x + zoomSpot(i)[0] + dx) * u, (ZOOM.y + zoomSpot(i)[1] + dy) * u, BIG * u, BIG * u);
        }));
        for (const [i, v] of Object.entries(faces)) put(Number(i), v);
        if (frame < 0) return;
        const t = frame / FRAMES, left = 1 - (1 - t) * (1 - t);        // slides in, slowing down
        for (const i of flying) {
            const from = mirror ? ZOOM.w : -BIG - 6, dx = (from - zoomSpot(i)[0]) * (1 - left);
            const hop = Math.abs(Math.sin(t * Math.PI * 3)) * 14 * (1 - t);
            put(i, t > 0.8 ? target[i] : ((frame + i * 2) % 6) + 1, dx, -hop);
        }
    }));
}

// The table, and either the tumbling dice (frame >= 0) or the faces that came up.
function paint(frame = -1, mirror = false) {
    if (run.simulation) return;
    const canvas = document.getElementById("propsCanvas");
    if (!canvas) return;
    // the props canvas covers only the lower 64 rows of the scene: with a dice table it grows up to the scene's top (like the spell canvas) so the
    // zoom panel fits; every drawing below is then moved down by the 32 extra rows, so the coordinates stay those of the lower 64 rows
    const over = document.getElementById("overlayCanvas"), extra = 32 * ui.charWidth / 32;
    canvas.style.height = `${over.offsetHeight - (zoomOn ? 0 : extra)}px`;
    canvas.style.marginTop = zoomOn ? `${-extra}px` : "";
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    if (!style) return;
    if (style === "cabin") {
        const ctx = canvas.getContext("2d"), u = ui.charWidth / 32;
        ctx.imageSmoothingEnabled = !ui.crisp;
        if (zoomOn) { ctx.translate(0, extra); paintTarotZoom(ctx, u); }
        paintTarotTable(ctx, u);
        return;
    }
    if (zoomOn) {
        canvas.getContext("2d").translate(0, extra);
        paintZoom(canvas.getContext("2d"), ui.charWidth / 32, frame, mirror);
    }
    const mine = style;
    load(`dice_table_${mine}`, (table) => load(`dice_tumble_${mine}`, (tumble) => load(`dice_faces_${mine}`, (strip) => {
        if (style !== mine) return;
        const ctx = canvas.getContext("2d"), u = ui.charWidth / 32;
        ctx.imageSmoothingEnabled = !ui.crisp;
        ctx.drawImage(table, TABLE.x * u, TABLE.y * u, table.naturalWidth * u, table.naturalHeight * u);
        if (frame >= 0) {
            ctx.save();
            if (mirror) { const mid = (TABLE.x + TABLE.w / 2) * u; ctx.translate(mid, 0); ctx.scale(-1, 1); ctx.translate(-mid, 0); }
            for (const i of flying) if (i < 5) ctx.drawImage(tumble, frame * CELL, (mirror ? MIRROR[i] : i) * CELL, CELL, CELL, (TABLE.x + CELL_DX) * u, (TABLE.y + CELL_DY) * u, CELL * u, CELL * u);
            ctx.restore();
        }
        if (boxOpen) load(`dice_tiny_${mine}`, (tiny) => {      // the tiny box lying on the table: its six pixels (row 2, x 1-6) are the tiles, light open, dark shut
            if (!tiny || style !== mine) return;
            ctx.drawImage(tiny, TINY.x * u, TINY.y * u, tiny.naturalWidth * u, tiny.naturalHeight * u);
            for (let n = 1; n <= 6; n++) ctx.drawImage(tiny, boxOpen.includes(n) ? 1 : 3, 2, 1, 1, (TINY.x + n) * u, (TINY.y + 2) * u, u, u);      // the sprite is drawn with 3 and 5 shut: 1 is an open pixel, 3 a shut one
        });
        for (const [i, v] of Object.entries(faces)) {       // the dice at rest (the banked ones while the others fly)
            ctx.drawImage(strip, (v - 1) * DIE, 0, DIE, DIE, (TABLE.x + SPOTS[i][0]) * u, (TABLE.y + SPOTS[i][1]) * u, DIE * u, DIE * u);
        }
    })));
}

// A background was loaded: show the table when it is a dice house, nothing otherwise.
export function showDiceTable(bg) {
    style = styleOf(bg);
    zoomOn = false;
    six = false;
    faces = {};
    flying = [];
    seq++;
    paint();
}

// Take every die off the table (a new turn).
export function clearDice() {
    faces = {};
    flying = [];
    seq++;
    paint();
}

// Five dice (six, five, four) or six (Sevens) on this table; every game says it as it starts.
export function setDiceCount(n) { six = n === 6; boxOpen = null; }

// Shut the box: show the box with these tiles open (null takes it away). Its dice use the zoom's spots 3 and 4 and the table's spots 3 and 4.
export function setBox(open) { boxOpen = open ? [...open] : null; if (open) zoomOn = true; paint(); }

// The game is over: the magnified table goes (it comes back with the next throw).
export function hideDiceZoom() { zoomOn = false; boxOpen = null; faces = {}; flying = []; seq++; paint(); }

// Put dice at rest without a throw ({spot: face}): a seven pushed together, the loose ones beside it.
export function layDice(rest) {
    if (!style) return;
    zoomOn = true;
    faces = { ...rest };
    flying = [];
    seq++;
    paint();
}

// The window changed size: draw again at the new scale.
export function repaintDiceTable() { paint(); }

// The reader's table: the magnified panel opens (when she deals) and the cards on it change (ui/tarotTable.js calls this).
export function showTarotZoom(on = true) { zoomOn = on; paint(); }
onRepaint(() => paint());

// Throw the dice: `rolled` ({spot: face}) tumble onto the table (thrown from the left by the wizard, from the right by
// the gambler) while `kept` (the banked dice) stay where they lie; then all of them show their faces.
export function throwDice(byWizard, rolled, kept = {}) {
    if (!style) return;
    zoomOn = true;
    const mine = ++seq, done = { ...kept, ...rolled };
    faces = { ...kept };
    target = rolled;
    flying = Object.keys(rolled).map(Number).sort();
    if (run.simulation || !document.hasFocus()) { faces = done; flying = []; return paint(); }
    const start = performance.now();
    const step = (now) => {
        if (mine !== seq) return;                       // another scene or another throw took over
        const frame = Math.floor((now - start) / FRAME_MS);
        if (frame >= FRAMES) { faces = done; flying = []; return paint(); }
        paint(frame, !byWizard);
        requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}
