// Wizard Idle v2 - how normal enemies attack: plain sprites moved by code, an effect on top.
//
// No enemy has its own animation: its sprite is moved frame by frame (lunge, pounce, slam, or
// a cast flick), stretched and squashed from the feet, with a reusable overlay in front of it
// (a school spark, a weapon slash, a bite, dust). When the blow lands, the game's own spell
// effect plays on the wizard. Designed by the artist with the author (2026-11-12); bosses and
// hydras keep their hop until they get their own animations.

import { ui, run, fight } from '../runtime.js';
import { state } from '../state.js';
import * as loop from '../loop.js';
import { enemySprites } from '../data/enemies.js';
import { drawFrame as drawStripFrame, imageNow, loadNPC, npcCanvas, pixelContext } from './render.js';
import { art } from '../media.js';
import { masterTime } from '../config.js';
import { playSoundAt } from '../audio.js';

// Melee families by the attack their sprites make (approved by the author): swords slash,
// bows shoot, spears thrust, heavy weapons smash, horns charge, beasts pounce, heavy bodies
// slam. Each family takes its most common attack; families that only cast need no entry.
const MELEE = {
    animalejo: "pounce", el_diabillo: "pounce", la_hidra: "pounce", bicho: "pounce",
    el_ent: "slam", el_umigubi: "slam", el_golem: "slam", momia: "slam", el_roco: "slam",
    el_elfo: "shoot",
    el_guerrero: "thrust", el_dare: "thrust",
    el_ogro: "smash", el_enano: "smash", el_herbo: "smash", el_cornovit: "smash",
    el_capricor: "charge", el_tauren: "charge",
};
const DEFAULT_MELEE = "slash";
export const meleeMoveOf = (family) => MELEE[family] || DEFAULT_MELEE;

// The sound of a move at its own moment, per creature (the author approves each one; a sound is
// never assumed for another creature): family -> [move, sound, ms from the first frame, volume].
// docs/SOUNDS.md has the table. The landing keeps the spell's own sound.
const MOVE_SOUND = {
    el_ent: ["slam", "thud", 500], el_golem: ["slam", "golem_slam", 0], el_elfo: ["shoot", "arrow", 200],
    el_tauren: ["charge", "hooves", 370, 0.55], el_capricor: ["charge", "hooves", 370, 0.55],
    el_orco: ["slash", "swing_slash", 300], el_guerrero: ["thrust", "swing_thrust", 200],
    el_ogro: ["smash", "Physical", 400], el_diabillo: ["pounce", "bite", 100],
    gruaimin: ["bites", "bite", 400],      // the author, 2026-12-11: the animalejo bite, at the first bite of the burst
};

// The school of an enemy's spell, for its spark.
const SPELL_SCHOOL = { spellPush1: "arcane", spellPush2: "arcane", spellPush3: "nature", spellPush7: "nature",
    spellPush4: "fire", spellPush5: "thunder", spellPush8: "frost", spellChispasMulti_12: "divine", spellPoisson_8: "nature",
    spellPushWater: "water", spellRingWater_8: "water" };

// Overlay strips: frame width and height in sprite pixels (school sparks are 16 x 16).
const FX_SIZE = { fx_slash: [24, 32], fx_bite: [14, 14], fx_dust: [24, 8], fx_arrow: [12, 5], fx_sting: [12, 5],
    fx_thrust: [28, 10], fx_smash: [24, 40], fx_impact: [16, 16], fx_bite_small: [8, 8] };
const WIZARD_DISTANCE = 160;        // sprite px from the enemy's box to the wizard's (5 squares)

// One entry per 100 ms frame: sprite offset dx/dy and squash/stretch sx/sy (anchored at the
// feet), the overlay [strip, frame, x, y] relative to the enemy's 32 x 32 box, and a shake.
// The blow lands on the frame marked hit (by default the one before last). The frame lists of
// shoot, thrust, smash and charge are the artist's.
function frames(kind, school, shot = "fx_arrow") {
    const f = (dx = 0, dy = 0, sx = 1, sy = 1, fx = null, shake = 0) => ({ dx, dy, sx, sy, fx, shake });
    if (kind == "shoot") {          // draw, release, recoil; the arrow flies 60 px every 50 ms to the wizard
        const seq = [f(), f(2, 0, 1, 1), f(3, 0, 1.02, 0.98)];      // (the author: too slow at 16 px / 100 ms, then at 36 px / 50 ms)
        for (let x = -12; x > 12 - WIZARD_DISTANCE; x -= 60) seq.push({ ...f(seq.length == 3 ? -1 : seq.length == 4 ? 1 : 0, 0, 1, 1, [shot, 0, x, 13]), ms: 50 });
        seq[seq.length - 1].hit = true;
        seq.push(f());
        return seq;
    }
    if (kind == "thrust") return [f(), f(2, 0), f(-6, 0, 1.04, 0.97, ["fx_thrust", 0, -26, 11]), f(-7, 0, 1, 1, ["fx_thrust", 1, -26, 11]),
        f(-6, 0, 1, 1, ["fx_thrust", 2, -26, 11]), f(-3, 0, 1, 1, ["fx_thrust", 3, -26, 11]), f()];
    if (kind == "smash") return [f(), f(1, -1, 0.97, 1.08), f(2, -2, 0.95, 1.12, ["fx_smash", 0, -14, -8]), f(0, -1, 1, 1.05, ["fx_smash", 1, -14, -8]),
        f(-3, 0, 1.08, 0.9, ["fx_smash", 2, -14, -8]), f(-3, 0, 1.1, 0.86, ["fx_smash", 3, -14, -8], 1),
        f(-2, 0, 1.04, 0.95, ["fx_smash", 4, -14, -8], -1), f(-1, 0, 1, 1, ["fx_dust", 0, -14, 25]), f(0, 0, 1, 1, ["fx_dust", 1, -14, 25]),
        f(0, 0, 1, 1, ["fx_dust", 2, -14, 25]), f()];
    if (kind == "charge") {         // across the scene: paw the ground, dash to the wizard, hit, trot back
        const reach = 26 - WIZARD_DISTANCE;                     // stops just in front of the wizard
        const dust = (i) => ["fx_dust", i, 20, 25];
        const seq = [f(), f(1, 0, 1.04, 0.94, dust(0)), f(), f(1, 0, 1.04, 0.94, dust(1)), f(2, 0, 1.05, 0.92)];
        for (const t of [0.2, 0.42, 0.64, 0.84, 0.97]) seq.push({ ...f(Math.round(reach * t), 0, 1, 1, dust(seq.length % 3)), pose: "run", ms: 90 });
        seq.push({ ...f(reach, 0, 1, 1, ["fx_impact", 0, -10, 8], 2), pose: "ram", hit: true },
            { ...f(reach + 2, 0, 1, 1, ["fx_impact", 1, -10, 8], -2), pose: "ram" }, { ...f(reach + 8, 0, 1, 1, ["fx_impact", 2, -10, 8], 1), pose: "ram" },
            f(reach + 14, 0, 1, 1, ["fx_impact", 3, -10, 8]));
        for (const t of [0.75, 0.55, 0.35, 0.17, 0.05]) seq.push({ ...f(Math.round(reach * t), 0), pose: "back", ms: 120 });
        seq.push(f());
        return seq;
    }
    if (kind == "slash") return [f(), f(1, 0, 1, 1), f(2, 0, 1.02, 0.97), f(-3, 0, 1, 1, ["fx_slash", 0, -14, 0]),
        f(-3, 0, 1, 1, ["fx_slash", 1, -14, 0]), f(-3, 0, 1, 1, ["fx_slash", 2, -14, 0]), f(-2, 0, 1, 1, ["fx_slash", 3, -14, 0]),
        f(-1, 0, 1, 1, ["fx_slash", 4, -14, 0]), f()];
    if (kind == "pounce") return [f(), f(1, 0, 1.06, 0.88), f(1, 0, 1.08, 0.84), f(-5, -5, 0.96, 1.06), f(-9, -7, 1, 1),
        f(-11, 0, 1.08, 0.9, ["fx_bite", 0, -10, 9]), f(-11, 0, 1.04, 0.95, ["fx_bite", 2, -10, 9]), f(-11, 0, 1, 1, ["fx_bite", 3, -10, 9]),
        f(-6, 0), f(-2, 0), f()];
    if (kind == "slam") return [f(), f(0, 0, 0.97, 1.06), f(1, -2, 0.95, 1.1), f(-2, 0, 1.12, 0.84, ["fx_dust", 0, 4, 25], 1),
        f(-2, 0, 1.08, 0.9, ["fx_dust", 1, 4, 25], -1), f(-1, 0, 1.03, 0.96, ["fx_dust", 2, 4, 25], 1), f()];
    const spark = `fx_spark_${school}`;      // cast: gather, then flick the magic forward
    return [f(), f(1, 0, 1, 1, [spark, 0, -9, 2]), f(1, -1, 1, 1.02, [spark, 1, -9, 2]), f(1, -1, 1, 1.03, [spark, 2, -9, 1]),
        f(-1, 0, 1, 1, [spark, 3, -11, 2]), f(-2, 0, 1, 1, [spark, 4, -13, 3]), f(-1, 0, 1, 1, [spark, 5, -16, 4]), f()];
}

// The gruaimin's bite burst (src/gruaimin.js, author 2026-12-11): the one he sees pounces, then `n` quick bites flash over the wizard, 60 ms apart
// (fx_bite_small: jaws open, then shut, one frame per bite in turn: the loop ticks every 50 ms), each with its damage. The blow lands on the first bite.
// Offsets: the wizard's box is WIZARD_DISTANCE to the left. playEnemyMove always holds the game for it, so the wizard never casts in the middle.
const BITE_MS = 50;
function biteFrames(move) {
    const f = (dx = 0, dy = 0, sx = 1, sy = 1, fx = null) => ({ dx, dy, sx, sy, fx, shake: 0 });
    const seq = [f(), f(1, 0, 1.06, 0.88), f(-5, -5, 0.96, 1.06), f(-9, -2, 1, 1)];
    for (let i = 0; i < move.n; i++) {
        const ox = 8 - WIZARD_DISTANCE + (i * 7) % 18, oy = 6 + (i * 5) % 15, label = [move.label, ox + 1, oy - 1];
        seq.push({ ...f(-9, 0, 1, 1, ["fx_bite_small", i % 2, ox, oy]), label, ms: BITE_MS, hit: i == 0 });
    }
    seq.push(f(-4, 0), f());
    return seq;
}
const seqOf = (move) => move.kind == "bites" ? biteFrames(move) : frames(move.kind, move.school, move.shot);

// Which move the current enemy makes: casters cast (with their spell's spark), the rest by family.
export function enemyMove() {
    if (fight.polymorphed) return { kind: "pounce" };          // a sheep or a chicken just charges
    if (fight.enemy == "gruaimin" && fight.bites) return { kind: "bites", family: "gruaimin", n: fight.bites, label: fight.biteLabel || "" };      // the hidden pack bites with it
    const sprite = enemySprites[fight.enemyAndNumber];
    if (sprite && sprite.type == "range") return { kind: "shoot", family: fight.enemy, shot: fight.enemy == "la_naga" ? "fx_sting" : "fx_arrow" };      // a sharpshooter: its shot lands as its spell
    if (sprite && sprite.type != "melee" && SPELL_SCHOOL[fight.spellEnemy]) return { kind: "cast", school: SPELL_SCHOOL[fight.spellEnemy] };
    return { kind: MELEE[fight.enemy] || DEFAULT_MELEE, family: fight.enemy };
}

// The artist's frames for chargers: running (img/run_<sprite>.png, 32 x 32 frames facing left,
// mirrored for the trot back) and the head-down ram (img/ram_<sprite>.png) at the impact;
// without them the standing sprite moves.
let runStep = 0;
function poseImage(npc, frame) {
    if (!frame.pose) return null;
    if (frame.pose == "ram") {
        const ram = imageNow(art(`ram_${npc}`));
        return ram ? { img: ram, index: 0, mirror: false } : null;
    }
    const strip = imageNow(art(`run_${npc}`));
    return strip ? { img: strip, index: runStep++ % Math.max(1, strip.naturalWidth / 32), mirror: frame.pose == "back" } : null;
}

function drawFrame(npc, frame) {
    const sprite = imageNow(art(`${npc}`));
    if (!sprite) return;
    const pose = poseImage(npc, frame);
    const unit = ui.charWidth / 32;                             // one sprite pixel on screen
    const ex = ui.squareSide * 6 + frame.shake * unit, ey = ui.headLevel;
    const ctx = pixelContext(npcCanvas);
    ctx.clearRect(0, 0, npcCanvas.width, npcCanvas.height);
    const w = ui.charWidth * frame.sx, h = ui.charWidth * frame.sy;
    const x = ex + frame.dx * unit + (ui.charWidth - w) / 2, y = ey + frame.dy * unit + ui.charWidth - h;
    if (pose) {
        ctx.save();
        if (pose.mirror) { ctx.translate(x + w, y); ctx.scale(-1, 1); } else ctx.translate(x, y);
        drawStripFrame(ctx, pose.img, pose.index * 32, 0, 32, 32, 0, 0, w, h);
        ctx.restore();
    } else {
        ctx.drawImage(sprite, x, y, w, h);
    }
    if (!frame.fx) return;
    const [strip, index, ox, oy] = frame.fx;
    const fx = imageNow(art(`${strip}`));
    if (!fx) return;
    const [fw, fh] = FX_SIZE[strip] || [16, 16];
    drawStripFrame(ctx, fx, index * fw, 0, fw, fh, ex + (frame.dx + ox) * unit, ey + (frame.dy + oy) * unit, fw * unit, fh * unit);
    if (!frame.label || !frame.label[0]) return;      // a bite's damage (the gruaimin), read the right way round on a mirrored canvas
    const [text, lx, ly] = frame.label, tx = ex + (frame.dx + lx) * unit, ty = ey + (frame.dy + ly) * unit;
    ctx.save();
    ctx.font = `bold ${Math.max(8, Math.round(6 * unit))}px monospace`;
    ctx.fillStyle = "#e02020";
    if ((ui.facing || 1) < 0) { ctx.translate(tx, ty); ctx.scale(-1, 1); ctx.fillText(text, -ctx.measureText(text).width, 0); }
    else ctx.fillText(text, tx, ty);
    ctx.restore();
}

// How long a move lasts and when its blow lands, in ms from its first frame (for the sounds).
export function enemyMoveTiming(move) {
    const seq = seqOf(move);
    const marked = seq.findIndex((frame) => frame.hit), hitAt = marked >= 0 ? marked : seq.length - 2;
    const ms = (list) => list.reduce((sum, frame) => sum + (frame.ms || 100), 0);
    return { hitMs: ms(seq.slice(0, hitAt)), totalMs: ms(seq) };
}

const HOLD_MARGIN_MS = 150;     // the enemy is home this long before the wizard's next cast

// Play the enemy's attack; onHit runs once, when the blow lands (at once if nothing is drawn).
export function playEnemyMove(move, onHit) {
    let hit = false;
    const land = () => { if (!hit) { hit = true; onHit(); } };
    if (run.simulation || !document.hasFocus() || !state.npc) return land();
    const npc = state.npc, seq = seqOf(move);
    const sound = MOVE_SOUND[move.family];
    if (sound && sound[0] == move.kind) playSoundAt(sound[1], sound[2], sound[3]);
    const marked = seq.findIndex((frame) => frame.hit), hitAt = marked >= 0 ? marked : seq.length - 2;
    imageNow(art(`${npc}`));
    for (const frame of seq) if (frame.fx) imageNow(art(`${frame.fx[0]}`));   // start loading
    if (move.kind == "charge") { imageNow(art(`run_${npc}`)); imageNow(art(`ram_${npc}`)); }
    npcCanvas.width = npcCanvas.offsetWidth;
    npcCanvas.height = npcCanvas.offsetHeight;
    // A move longer than a battle step (a charge across the scene) would still be on its way
    // back when the wizard casts again (the author's note): the game waits for the rest of it.
    // The hold runs on its own clock, in real time: adding up the frames' lengths fell behind
    // (each frame runs up to a loop tick late), so the wizard had already cast at the empty spot.
    let k = 0, froze = false;
    const holdAt = masterTime - HOLD_MARGIN_MS;
    if (move.kind == "bites" || enemyMoveTiming(move).totalMs > holdAt) {
        loop.every("enemyMoveHold", () => {
            loop.stop("enemyMoveHold");
            if (k < seq.length && state.npc == npc && loop.isRunning("animNPC")) { froze = true; loop.freezeGame(); }
        }, holdAt);
    }
    const next = () => {
        if (k >= seq.length || state.npc != npc) {             // done, or the enemy is gone
            loop.stop("animNPC");
            loop.stop("enemyMoveHold");
            if (froze) loop.thawGame();
            land();
            if (state.npc == npc) loadNPC(npc);
            return;
        }
        drawFrame(npc, seq[k]);
        if (k == hitAt) land();
        // the next frame comes after this frame's time (100 ms unless the move says otherwise)
        const ms = seq[k].ms || 100;
        loop.every("animNPC", next, ms);
        k++;
    };
    next();
}
