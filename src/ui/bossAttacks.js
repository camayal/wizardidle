// Wizard Idle v2 - boss attacks: each boss's own animations, scene spells, the earthquake shake,
// and Medusa's gaze turning the wizard to stone.
//
// Art and timing by the artist, approved by the author (2026-11-13); the data is in
// src/data/bossAttacks.js. A boss attack plays its strip where the boss stands (bosses that
// charge or roll travel toward the wizard along their path); a scene spell plays over the whole
// scene, above everyone, from the frame the data says. The game's own spell effect lands on
// the wizard when the blow does. Hydras weave their heads and strike or cast (end of file).


import { ui, run, fight } from '../runtime.js';
import { state } from '../state.js';
import * as loop from '../loop.js';
import { attackSounds, bossAttacks, sceneSpells } from '../data/bossAttacks.js';  /// despite being in other module, this name is confusing, that bossAttacks.js is not the same as this file. if you think it is not confusing stay in this way and remove my comment.
import { playSoundAt } from '../audio.js';
import { drawFrame, imageNow, loadNPC, looksRandom, npcBox, npcCanvas, pixelContext, playWizardAnim } from './render.js';
import { el } from './dom.js';
import { art } from '../media.js';
import { prefs } from '../prefs.js';
import { SCENE_ROWS } from '../data/sceneRows.js';

const FW = 104, FH = 80;            // a boss frame; the 64 x 64 boss rests at (36, 12) in it
const SHAKE = [0, 1, -1, 2, -2, 2, -2, 1, -1, 2, -2, 1, -1, 1, 0, 0];     // the earthquake, px per frame
const SHAKEN = ["esceneCanvas", "backPropCanvas", "pjCanvas", "npcCanvas", "spellCanvas", "overlayCanvas"];

// The canvas for scene spells: over the whole scene, above the characters.
let sceneCanvas;
// The pjCanvas box is the lower 64 rows of the scene; the scene spell box grows upward over the other rows.
function placeSceneLayer() {
    const scene = el("pjCanvas").style, h = parseFloat(scene.height) || 0, up = h * (SCENE_ROWS - 64) / 64;
    Object.assign(sceneCanvas.style, { left: scene.left, top: scene.top, width: scene.width, height: `${h + up}px`, marginTop: `${-up}px` });
}
function sceneLayer() {
    if (!sceneCanvas) {
        sceneCanvas = document.createElement("canvas");
        sceneCanvas.id = "sceneFxCanvas";
        sceneCanvas.style.position = "absolute";
        sceneCanvas.style.pointerEvents = "none";
        el("spellCanvas").after(sceneCanvas);
    }
    placeSceneLayer();
    Object.assign(sceneCanvas.style, { zIndex: (parseInt(getComputedStyle(el("spellCanvas")).zIndex) || 0) + 1 });
    sceneCanvas.width = el("pjCanvas").offsetWidth;
    sceneCanvas.height = Math.round(el("pjCanvas").offsetHeight * SCENE_ROWS / 64);       // the whole scene: scene spells are 256 x 96 per frame
    return sceneCanvas;
}
// A scroll opened mid-spell moves the scene: the scene spell follows it (only the box moves).
document.addEventListener("wizardidle:layout", () => {
    if (sceneCanvas) placeSceneLayer();
});

function shakeScene(px) {
    if (!prefs.shake) px = 0;      // Settings: screen shake off
    // mirrored characters (ui.facing, a fight in a scene walked right to left) keep their mirror while the scene shakes
    for (const id of SHAKEN) {
        const mirrored = ui.facing < 0 && ["pjCanvas", "npcCanvas", "spellCanvas"].includes(id) ? " scaleX(-1)" : "";
        el(id).style.transform = px ? `translateX(${px * ui.charWidth / 32}px)${mirrored}` : mirrored.trim();
    }
    if (sceneCanvas) sceneCanvas.style.transform = px ? `translateX(${px * ui.charWidth / 32}px)` : "";
}

// A scene spell's frame s (0 to frames-1), then a tail where its last frame dissipates: it fades
// out while it spreads and rises a little (the author: the poison cloud stayed full, then
// vanished at once). Spells that already end empty look the same.
const DISSIPATE = 6;
function drawSceneFrame(layer, spell, s, frames) {
    const ctx = pixelContext(layer);
    ctx.clearRect(0, 0, layer.width, layer.height);
    if (!spell || s < 0 || s >= frames + DISSIPATE) return;
    if (s < frames) return ctx.drawImage(spell, s * 256, 0, 256, SCENE_ROWS, 0, 0, layer.width, layer.height);
    const j = s - frames + 1, grow = 1 + 0.05 * j;
    ctx.save();
    ctx.globalAlpha = 1 - j / (DISSIPATE + 1);
    const w = layer.width * grow, h = layer.height * grow;
    ctx.drawImage(spell, (frames - 1) * 256, 0, 256, SCENE_ROWS, (layer.width - w) / 2, layer.height - h - j * layer.height / SCENE_ROWS, w, h);
    ctx.restore();
}

// Play a scene spell on its own clock, from `delay` frames from now; it wipes itself however it
// ends (the author saw rains and the poison cloud stay forever: they used to ride on the enemy's
// animation clock, which other animations replace, and then nothing ever cleared them).
// onFrame(s) runs every frame with the spell's frame number.
function runSceneSpell(name, frames, delay = 0, onFrame = () => {}) {
    const scene = art(`scene_${name}`), quake = name == "earthquake";
    imageNow(scene);
    const layer = sceneLayer();
    let s = -delay;
    const wipe = () => {
        layer.getContext("2d").clearRect(0, 0, layer.width, layer.height);
        if (quake) shakeScene(0);
    };
    const next = () => {
        if (s >= frames + DISSIPATE) return loop.stop("animScene");
        drawSceneFrame(layer, imageNow(scene), s, frames);
        if (quake) shakeScene(s >= 0 && s < SHAKE.length ? SHAKE[s] : 0);
        onFrame(s);
        s++;
    };
    next();
    loop.every("animScene", next, 100, wipe);
}

// Medusa's gaze: the wizard turns to stone, stays a while, then breaks free.
function petrify() {
    ui.petrified = true;
    playWizardAnim("petrify");      // he breaks free when the game says (src/bossEffects.js)
}

// Does this boss have its own attacks?
export function hasBossAttacks(boss) {
    return !!bossAttacks[boss];
}

// How long a boss attack lasts and when its blow lands, in ms from its first frame (for the sounds).
export function bossAttackTiming(boss, id) {
    const attack = (bossAttacks[boss] || []).find((a) => a.id == id);
    if (!attack) return null;
    const sceneFrames = attack.scene ? sceneSpells[attack.scene] : 0;
    const hitAt = attack.hit != null ? attack.hit : attack.scene ? attack.sceneAt + Math.floor(sceneFrames / 2)
        : attack.path ? attack.path.indexOf(Math.min(...attack.path)) : Math.floor(attack.frames * 0.6);
    const total = Math.max(attack.frames, attack.scene ? attack.sceneAt + sceneFrames + DISSIPATE : 0);
    return { attack, hitMs: hitAt * 100, totalMs: total * 100 };
}

// A scene spell alone over the scene (for the sounds: spells no boss casts yet); onHit runs
// halfway through, where a boss's blow would land.
export function playSceneSpell(name, onHit = () => {}) {
    const frames = sceneSpells[name];
    if (run.simulation || !frames) return onHit();
    if (name == "sandstorm") playSoundAt("wind_gust", 100);
    runSceneSpell(name, frames, 0, (s) => { if (s == Math.floor(frames / 2)) onHit(); });
}

export function sceneSpellTiming(name) {
    const frames = sceneSpells[name] || 0;
    return { hitMs: Math.floor(frames / 2) * 100, totalMs: (frames + DISSIPATE) * 100 };
}

// Play the boss's attack (chosen by the game, src/bossEffects.js); stone says whether this gaze
// turns him to stone. onHit runs once, when the blow lands (at once if nothing is drawn).
export function playBossAttack(boss, chosen, stone, onHit) {
    let hit = false;
    const land = () => { if (!hit) { hit = true; onHit(); } };
    const attacks = bossAttacks[boss];
    if (run.simulation || !document.hasFocus() || !attacks || state.npc != boss) {
        if (stone && !run.simulation) ui.petrified = true;
        return land();
    }
    const attack = chosen || attacks[Math.floor(looksRandom() * attacks.length)];
    // a sound that starts before the move (negative ms) holds the move back by that much
    const sounds = attackSounds[`${boss}.${attack.id}`] || [];
    const lead = Math.max(0, ...sounds.map(([, ms]) => -ms));
    for (const [sound, ms, volume] of sounds) playSoundAt(sound, ms + lead, volume);
    if (stone) playSoundAt("stone_grind", 700);       // the stone starts to climb
    const strip = art(`anim_${boss}_${attack.id}`), scene = attack.scene ? art(`scene_${attack.scene}`) : null;
    imageNow(strip);
    if (scene) imageNow(scene);
    const sceneFrames = attack.scene ? sceneSpells[attack.scene] : 0;
    const total = Math.max(attack.frames, attack.scene ? attack.sceneAt + sceneFrames + DISSIPATE : 0);
    // the blow lands when the scene spell reaches the wizard, at the end of a charge, or late in the swing
    const hitAt = attack.hit != null ? attack.hit : attack.scene ? attack.sceneAt + Math.floor(sceneFrames / 2)
        : attack.path ? attack.path.indexOf(Math.min(...attack.path)) : Math.floor(attack.frames * 0.6);
    const [bx, by, bw] = npcBox(boss);
    const k = bw / 64;                                  // screen px per art px
    let i = 0, sized = false;
    const next = () => {
        if (i >= total || state.npc != boss) {           // done, or the boss is gone
            loop.stop("animNPC");
            land();
            if (state.npc == boss) loadNPC(boss);
            return;
        }
        const img = imageNow(strip);
        if (img) {
            if (!sized) { npcCanvas.width = npcCanvas.offsetWidth; npcCanvas.height = npcCanvas.offsetHeight; sized = true; }     // cleared only when the first frame is ready: the boss stays visible while a sound leads the move or the strip loads
            const f = i < attack.frames ? i : 0;
            const dx = attack.path && i < attack.frames ? attack.path[f] * ui.charWidth / 32 : 0;
            const ctx = pixelContext(npcCanvas);
            ctx.clearRect(0, 0, npcCanvas.width, npcCanvas.height);
            drawFrame(ctx, img, f * FW, 0, FW, FH, bx - 36 * k + dx, by - 12 * k, FW * k, FH * k);
        }
        if (stone && attack.wizard && attack.wizard[0] == "petrify" && i == attack.wizard[1] && !fight.pjDead) petrify();
        if (i == hitAt) land();
        i++;
    };
    const start = () => {
        if (state.npc != boss) return land();
        if (scene) runSceneSpell(attack.scene, sceneFrames, attack.sceneAt);
        next();
        loop.every("animNPC", next, 100);
    };
    if (lead) setTimeout(start, lead); else start();
}

// ------------------------------------------------------------------ hydras
// Art by the artist, approved by the author: while a hydra is on screen its heads weave
// (img/anim_<hydra>_idle<N>.png, 8 frames, N = heads); it attacks with a strike (the front heads
// bite) or a cast (the heads rear up glowing, then a scene spell from frame 5).
// Frames are the sprite plus a margin, the sprite resting at (12, 6).

// Which scene spell each hydra spell becomes (from the zones' hidrasSpells).
const HYDRA_SCENES = {
    mother: [["RainGreen", "poison_rain"], ["EarthSpike", "earth_spikes"],
        ["RingGreen", "poison_cloud"], ["SparkGreen", "poison_cloud"], ["ChispasGreen", "poison_cloud"], ["Poisson", "poison_cloud"], ["SpiralGreen", "poison_cloud"]],
    hydskon: [["Maldicion", "curse"], ["RainRed", "fire_rain"], ["RingPale", "fire_tornado"], ["SpiralRed", "fire_tornado"]],
    icedra: [["ChispasBlue", "frost_breath"], ["SparkWhite", "frost_breath"], ["WhiteSpin", "frost_breath"],
        ["RainBlue", "blizzard"], ["RingBlue", "blizzard"], ["SpiralBlue", "blizzard"], ["IceSpike", "ice_spikes"]],
};
const HYDRA_SPRITE_H = { mother: 96, hydskon: 64, icedra: 64 };
const CAST_SCENE_AT = 5;

function hydraParts(npc) {
    const m = /^(mother|hydskon|icedra)(\d+)$/.exec(npc || "");
    return m ? { hydra: m[1], heads: Number(m[2]) } : null;
}

// Draw one frame of a hydra strip where the hydra stands.
function drawHydraFrame(npc, strip, index) {
    const parts = hydraParts(npc), img = imageNow(strip);
    if (!parts || !img) return;
    const frameH = HYDRA_SPRITE_H[parts.hydra] + 8, frameW = 84;
    const [bx, by, bw, bh] = npcBox(npc);
    const kx = bw / 64, ky = bh / HYDRA_SPRITE_H[parts.hydra];
    const ctx = pixelContext(npcCanvas);
    ctx.clearRect(0, 0, npcCanvas.width, npcCanvas.height);
    drawFrame(ctx, img, index * frameW, 0, frameW, frameH, bx - 12 * kx, by - 6 * ky, frameW * kx, frameH * ky);
}

// The heads weave while the hydra is on screen; other animations (attacks, a growing head)
// draw instead while they play. It stops by itself when the hydra is gone.
export function startHydraIdle() {
    if (run.simulation || !hydraParts(state.npc)) return;
    let k = 0;
    loop.every("idleNPC", () => {
        const parts = hydraParts(state.npc);
        if (!parts) return loop.stop("idleNPC");
        if (loop.isRunning("animNPC") || !document.hasFocus()) return;
        drawHydraFrame(state.npc, art(`anim_${parts.hydra}_idle${parts.heads}`), k++ % 8);
    }, 100);
}

// A hydra's cast or strike (see playHydraAttack): how long it lasts and when its blow lands, in
// ms (for the sounds; null until its strip has loaded, the number of frames comes from it).
export function hydraAttackTiming(npc, spellId, cast) {
    const parts = hydraParts(npc);
    if (!parts) return null;
    const match = (HYDRA_SCENES[parts.hydra] || []).find(([part]) => spellId.includes(part));
    cast = !!(match && cast);
    const img = imageNow(art(`anim_${parts.hydra}_${cast ? "cast" : "strike"}${parts.heads}`));
    if (!img) return null;
    const frames = Math.round(img.naturalWidth / 84), sceneFrames = cast ? sceneSpells[match[1]] : 0;
    const total = cast ? Math.max(frames, CAST_SCENE_AT + sceneFrames + DISSIPATE) : frames;
    const hitAt = cast ? CAST_SCENE_AT + Math.floor(sceneFrames / 2) : Math.floor(total * 0.6);
    return { hitMs: hitAt * 100, totalMs: total * 100 };
}

// A hydra attacks: a cast with its scene spell (when the spell has one, half of the time, for
// the looks) or a strike; onHit runs once, when the blow lands. castNow (the sounds dev mode)
// makes it cast when the spell can, instead of half of the time.
export function playHydraAttack(spellId, onHit, castNow) {
    let hit = false;
    const land = () => { if (!hit) { hit = true; onHit(); } };
    const parts = hydraParts(state.npc);
    if (run.simulation || !document.hasFocus() || !parts) return land();
    const npc = state.npc, { hydra, heads } = parts;
    const match = (HYDRA_SCENES[hydra] || []).find(([part]) => spellId.includes(part));
    const cast = match && (castNow !== undefined ? castNow : looksRandom() < 0.5);
    const strip = art(`anim_${hydra}_${cast ? "cast" : "strike"}${heads}`);
    const scene = cast ? art(`scene_${match[1]}`) : null, sceneFrames = cast ? sceneSpells[match[1]] : 0;
    imageNow(strip);
    if (scene) imageNow(scene);
    npcCanvas.width = npcCanvas.offsetWidth;
    npcCanvas.height = npcCanvas.offsetHeight;
    if (scene) runSceneSpell(match[1], sceneFrames, CAST_SCENE_AT);
    let i = 0, frames = 0;
    const next = () => {
        const img = imageNow(strip);
        if (img && !frames) frames = Math.round(img.naturalWidth / 84);
        const total = cast ? Math.max(frames || 9, CAST_SCENE_AT + sceneFrames + DISSIPATE) : frames || 8;
        const hitAt = cast ? CAST_SCENE_AT + Math.floor(sceneFrames / 2) : Math.floor(total * 0.6);
        if (i >= total || state.npc != npc) {
            loop.stop("animNPC");
            land();
            return;                                 // the idle weaving takes over again
        }
        if (img) drawHydraFrame(npc, strip, Math.min(i, (frames || 1) - 1));
        if (i == hitAt) land();
        i++;
    };
    next();
    loop.every("animNPC", next, 100);
}
