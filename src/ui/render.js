// Wizard Idle v2 - Drawing the game: the heading (name, level, XP bar, HP, gold, faith), the console, the scene
// background, the wizard and the enemy, and their idle animations.
// Code from v1 (hand-written by Carlos Alonso Maya Lastra), split into modules in phase 3.

import { roundNumbertoLetter } from '../utils.js';
import { state } from '../state.js';
import { zones } from '../data/zones.js';
import { fight, run, ui } from '../runtime.js';
import * as loop from '../loop.js';
import { setLiveTime } from '../game.js';
import { MAXLINESINCONSOLE } from '../config.js';
import { logro } from '../achievements.js';
import { localizarBocadillo } from './scrolls.js';
import { el } from './dom.js';
import { stats } from '../stats.js';
import { spells } from '../data/spells.js';
import { art } from '../media.js';
import { overlays } from '../data/overlays.js';
import { SCENE_ROWS } from '../data/sceneRows.js';
import { composeFilling, fillingArt, isFilling, walkedFilling } from '../fillingScenes.js';
import { cabinArt, cabinMade, composeCabin, isCabinScene } from '../tarotCabin.js';
import { composePortalRoom, isPortalRoom, portalRoomMade, roomArt } from '../portalRoom.js';
import { arrivalScene, connectorSceneInfo, headLevelShare } from '../data/connectors.js';
import { markup } from './text.js';
import { showTrophyWall } from './trophyWall.js';
import { CAMP_OVERLAY, campShowing } from './camp.js';
import { homeKindAt, homeArt, composeHome, homeBase, isPetRoom, petRoomArt, composePetRoom } from '../homes.js';
import { shelterPet } from '../gruaimin.js';
import { showHotspots } from './hotspots.js';
import { hotspots } from '../data/hotspots.js';
import { config } from '../config.js';
import { statusIconsHtml } from '../statuses.js';
import { prefs, CONSOLE_LINES } from '../prefs.js';
import { WIZARD_AT_TABLE, hasDiceTable, showDiceTable } from './diceTable.js';

////////////////////////////////////////////////////////////////////////////////////
// ██████╗ ███████╗███████╗██╗███╗   ██╗██╗████████╗██╗ ██████╗ ███╗   ██╗███████╗//
// ██╔══██╗██╔════╝██╔════╝██║████╗  ██║██║╚══██╔══╝██║██╔═══██╗████╗  ██║██╔════╝//
// ██║  ██║█████╗  █████╗  ██║██╔██╗ ██║██║   ██║   ██║██║   ██║██╔██╗ ██║███████╗//
// ██║  ██║██╔══╝  ██╔══╝  ██║██║╚██╗██║██║   ██║   ██║██║   ██║██║╚██╗██║╚════██║//
// ██████╔╝███████╗██║     ██║██║ ╚████║██║   ██║   ██║╚██████╔╝██║ ╚████║███████║//
// ╚═════╝ ╚══════╝╚═╝     ╚═╝╚═╝  ╚═══╝╚═╝   ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝╚══════╝//
////////////////////////////////////////////////////////////////////////////////////
//Author:  Carlos Alonso Maya Lastra
const esceneCanvas = el("esceneCanvas");
const pjCanvas = el("pjCanvas");
const npcCanvas = el("npcCanvas");


// Refresh the heading: name, level, XP bar, HP, gold and faith.
function updateHeading() {
    if (!run.simulation) showHeading();
    stats.max("faith.highest", Math.round(state.player.faith));
    stats.min("faith.lowest", Math.round(state.player.faith));
    stats.max("gold.highest", Math.round(state.player.gold));
    //calcule % of xp bar
    ui.xpPercent = 1 - (state.player.xpNext - state.player.xp) / (state.player.xpNext - state.player.xpPast)
};

// The heading on screen (skipped in a simulation, where nobody looks).
function showHeading() {
    el('pjNameText').innerText = state.player.name;
    el('lvl').innerText = `(lv. ${state.player.lvl})`;
    const belief = state.player.beliefLost ? 'atheist' : (state.player.beliefLevel || 'believer'), candle = el('faithCandle');       // the faith candle of his belief level
    if (candle.dataset.level !== belief) { candle.dataset.level = belief; candle.src = art(`icon_candle_${belief}`); }
    const span = state.player.xpNext - state.player.xpPast;
    const xpShare = span > 0 ? Math.min(1, Math.max(0, (state.player.xp - state.player.xpPast) / span)) : 0;
    el("xpFill").style.width = `${xpShare * 100}%`;
    el('hp').innerText = roundNumbertoLetter(state.player.hp);
    el('gold').innerText = roundNumbertoLetter(state.player.gold);
    el('fe').innerText = roundNumbertoLetter(state.player.faith);
    const hpPercent = state.player.hp / state.player.hpBase;
    el("hpIcon").src = heartMeter(hpPercent);
    const box = el('statusIcons'), nm = el('pjName'), u = ui.objectSize / 256;      // the wizard's statuses (src/statuses.js), at the end of his name
    const px = Math.round(Math.max(8, Math.min(13 * u, nm.offsetHeight * 0.8)));
    const html = statusIconsHtml(px);
    if (box.dataset.html !== html) { box.dataset.html = html; box.innerHTML = html; }
    if (html) {
        const textW = el('pjNameText').offsetWidth + el('lvl').offsetWidth + 6;
        Object.assign(box.style, { left: `${nm.offsetLeft + Math.min(textW, nm.offsetWidth) + 4}px`, top: `${nm.offsetTop + (nm.offsetHeight - px) / 2}px`, height: `${px}px` });
    }
}

// Heart icon for the enemy's remaining HP (fraction from 0 to 1).
function heartMeter(hpPercent){
    if (hpPercent > 0.75) return art(`heart`);
    if (hpPercent > 0.5) return art(`heart75`);
    if (hpPercent > 0.1) return art(`heart50`);
    if (hpPercent > 0) return art(`heart10`);
    if (hpPercent <= 0) return art(`heart0`);
}

// Refresh the enemy heart icon used in console messages.
function updateHeartNPC(){
ui.heartIcon = `<img style="filter: hue-rotate(45deg)" class="imgInConsole" height="${ui.em}" src="${heartMeter(Math.round(fight.enemyHP) / fight.enemyHPbase)}"/> `;
}




/////////////////////////////////////////////////////////
//  ██████╗ ██████╗  █████╗ ██████╗ ██╗  ██╗██╗ ██████╗//
// ██╔════╝ ██╔══██╗██╔══██╗██╔══██╗██║  ██║██║██╔════╝//
// ██║  ███╗██████╔╝███████║██████╔╝███████║██║██║     //
// ██║   ██║██╔══██╗██╔══██║██╔═══╝ ██╔══██║██║██║     //
// ╚██████╔╝██║  ██║██║  ██║██║     ██║  ██║██║╚██████╗//
//  ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝  ╚═╝╚═╝ ╚═════╝//
/////////////////////////////////////////////////////////
//Graphics

// Draw a background (a zone stage, altar, inn...) and move the map marker.
// The two touch spots sit on the walk line, level with the characters.
function placeDivine() {
    const top = (parseFloat(el("pjCanvas").style.top) || 0) + (ui.headLevel || 0);       // the characters' canvas: the lower 64 rows
    for (const id of ["pjDivineBtn", "npcDivineBtn"]) el(id).style.top = top + "px";
}

// Dev tools: ui.trace (set by the Regions picker) receives a line for each scene and walk.
const trace = (text) => { if (ui.trace) ui.trace(text); };

function loadBackground(back, mirror = false) {
    ui.currentBackGround = back;
    ui.mirrored = mirror;           // a border or bridge crossed the other way is the same art mirrored, so he always walks right
    ui.headLevel = ui.objectSize * headLevelShare(back);     // the walk line: raised only in the connector scenes
    if (run.simulation) return;     // in a simulation only what's on the scene matters
    if (isFilling(back) && !fillingArt(back)) { composeFilling(back).then(() => loadBackground(back, mirror)); return; }      // a filling scene is made from its parts first
    if (isPortalRoom(back) && !portalRoomMade(back)) { composePortalRoom(back).then(() => loadBackground(back, mirror)); return; }      // the portal room is made from its layers first (src/portalRoom.js)
    if (isCabinScene(back) && !cabinMade(back)) { composeCabin(back).then(() => loadBackground(back, mirror)); return; }      // the old reader's cabin is put on its Forest scene first (src/tarotCabin.js)
    const pet = isPetRoom(back) && shelterPet();      // the gruaimin lives in the old shelter (src/gruaimin.js)
    if (pet && petRoomArt() === undefined) { composePetRoom().then(() => loadBackground(back, mirror)); return; }
    const homeKind = homeKindAt(back);
    if (homeKind && homeArt(homeKind, back) === undefined) { composeHome(homeKind, back).then(() => loadBackground(back, mirror)); return; }      // the home he found stands in its scene (src/homes.js)
    clearBubble();                  // a new scene never keeps the last one's bubble
    trace(`scene ${back} mirror=${mirror} zone=${state.zone.current}${state.zone.stage} offset=${ui.wizardOffset} facing=${ui.facing} overlay=${overlays.has(back.toLowerCase())}`);
    placeDivine();
    showHotspots(back);             // its clickable spots (a new scene visit)
    // the old background stays until the new image has loaded (no flash of the page behind)
    const file = back.toLowerCase(), made = fillingArt(file);
    const picture = made ? made.url : (pet && petRoomArt()) || roomArt(file) || cabinArt(file) || (homeKind && homeArt(homeKind, file)) || art(homeBase(file));      // (the caravan's camp has no art of its own: its bare floor if the wagon could not be drawn)
    withImage("background", picture, () => {
        // drawn from the bottom: an interior (96 rows) leaves black above
        esceneCanvas.style.background = `url('${picture}') no-repeat bottom / 100% auto #000`;
        esceneCanvas.style.transform = mirror ? "scaleX(-1)" : "";
        // the front layer of this scene, if it has one (cleared otherwise)
        const front = el("overlayCanvas").style, name = back.toLowerCase();
        const layers = [campShowing() ? `url('${art(CAMP_OVERLAY)}') no-repeat` : "", overlays.has(name) ? `url('${art(`overlay_${name}`)}') no-repeat` : "", made && made.front ? `url('${made.front}') no-repeat` : ""].filter(Boolean);       // the caravan's camp over the scene's own front layer
        front.background = layers.length ? layers.join(", ") : "none";
        front.backgroundSize = "contain";
        front.transform = mirror ? "scaleX(-1)" : "";      // the front layer is mirrored with its scene
        showDiceTable(back);                    // the table of a dice house (cleared in any other scene)
        showTrophyWall(back);                   // the plaques of the trophy room
    });
    //change bocadillo location
    localizarBocadillo();
};

// A canvas's 2D context, set to draw pixel art crisp (sharp squares) or smoothed. Set before
// every draw: resizing a canvas resets its context settings.
function pixelContext(canvas) {
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = !ui.crisp;
    return ctx;
}

// Images are loaded once and reused (v1 created a new Image for every redraw).

// Draw one frame of a strip: copied out at 1:1 first, so scaling it up can't sample the frames
// next to it (a sliver of the neighbour on the edge, worst at odd screen sizes).
const frameCell = document.createElement("canvas");
function drawFrame(ctx, img, sx, sy, sw, sh, dx, dy, dw, dh) {
    if (frameCell.width != sw || frameCell.height != sh) { frameCell.width = sw; frameCell.height = sh; }
    const cell = frameCell.getContext("2d");
    cell.clearRect(0, 0, sw, sh);
    cell.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
    ctx.drawImage(frameCell, dx, dy, dw, dh);
}
const imageCache = new Map();
const latestDraw = {};

// The image at src if it has loaded, otherwise null (and it starts loading).
function imageNow(src) {
    let img = imageCache.get(src);
    if (!img) {
        img = new Image();
        img.src = src;
        imageCache.set(src, img);
    }
    return img.complete && img.naturalWidth > 0 ? img : null;
}

// Dev tools (art mode): forget every loaded image, so edited files are loaded again; or show
// another picture (a local file's URL) wherever the game draws src, until forgotten.
function forgetImages() {
    imageCache.clear();
}
function replaceImage(src, url) {
    const img = new Image();
    img.src = url;
    imageCache.set(src, img);
    return new Promise((resolve) => { img.onload = img.onerror = () => resolve(img); });
}

// Call draw(img) with the image at src, now if it's already loaded, otherwise when it loads.
// Each canvas only keeps its latest request: an older image that finishes loading late is
// not drawn over a newer one.
function withImage(canvasName, src, draw) {
    const ticket = latestDraw[canvasName] = (latestDraw[canvasName] || 0) + 1;
    let img = imageCache.get(src);
    if (!img) {
        img = new Image();
        img.src = src;
        imageCache.set(src, img);
    }
    if (img.complete && img.naturalWidth > 0) {
        draw(img);
    } else {
        img.addEventListener("load", () => { if (latestDraw[canvasName] === ticket) draw(img); }, { once: true });
    }
}

// Call ready() once the scene's background and the wizard's sprite have loaded, so a scroll
// opened as the game starts (the Prologue) shows over a drawn scene, not before it.
function whenSceneReady(ready) {
    if (run.simulation) return ready();
    const srcs = [art(`${(state.zone.current + state.zone.stage).toLowerCase()}`),
                  art(`lvl${Math.floor(state.player.lvl / 10) * 10}`)];
    let left = srcs.length;
    // a frame later, so the canvases that wait for the same images have drawn first
    const one = () => { if (--left == 0) requestAnimationFrame(() => ready()); };
    for (const src of srcs) {
        if (imageNow(src)) { one(); continue; }
        const img = imageCache.get(src);
        img.addEventListener("load", one, { once: true });
        img.addEventListener("error", one, { once: true });    // a missing picture never blocks the story
    }
}

// Draw the wizard; his sprite changes with the level (img/lvl<N>.png, every 10 levels).
// The traveller he escorts (quest kind 'escort', docs/plans/MAIN_QUEST.md): drawn on the wizard's own canvas a few sprite px behind him (the side he came from),
// so everything that happens to the wizard's canvas happens to them too: the fade, the portal's dot, the Blink bursts. Hidden while a fight is on (they hide
// until it is over) or he lies fallen. The walk is the same code step as the strangers' and enemies' arrival (entrances.js pose 'walk': a hop of 2 sprite px), no strip. `off` moves them as the wizard moves (the walk draws them at his offset); a still for now (img/story/stranger_*.png).
const ESCORT_GAP = 32;      // sprite px between them: a body's width, not on his heels
const escortWho = () => (state.quest && state.quest.kind === 'escort' && !fight.pjDead && !run.simulation) ? state.quest.target.who : '';
// While a fight is on he walks away off the scene, and walks back in when it is over: `ui.escortAway` is how far he has gone (sprite px beyond his place), 0 to ESCORT_AWAY.
const ESCORT_AWAY = 56;
// When he stops after walking right to left, the traveller (then on his right, in front of his still) walks round to his back: `ui.escortShift` is how far
// (sprite px) he still has to go to his place on the left, counted down by the beat below (author, 2026-12-10). A new walk ends it at once (walkWizardTo).
function escortSpot(dir, off = ui.wizardOffset || 0) { return ui.squareSide + (off - (dir || 1) * (ESCORT_GAP + (ui.escortAway || 0)) + (ui.escortShift || 0)) * ui.charWidth / 32; }
setInterval(() => {
    if (!escortWho()) { ui.escortAway = 0; ui.escortShift = 0; return; }
    const goal = fight.enemy ? ESCORT_AWAY : 0, a = ui.escortAway || 0, shift = ui.escortShift || 0;
    if (a === goal && !shift) return;
    ui.escortAway = a + Math.sign(goal - a) * Math.min(Math.abs(goal - a), WALK_STEP);
    ui.escortShift = Math.max(0, shift - WALK_STEP);
    if (!wizardAnim && !loop.isRunning("walkPJ") && !ui.petrified) loadCanvasChar(state.player.lvl, wizardX(), ui.headLevel);      // the walking: redrawn on its own while no animation or walk redraws him
}, 100);
function drawEscort(ctx, dir, bob = 0, hidden = false) {
    const who = escortWho();
    if (!who) return;
    const src = art(who);
    let img = imageCache.get(src);
    if (!img) { img = new Image(); img.src = src; imageCache.set(src, img); img.addEventListener("load", () => { if (escortWho() == who) drawWizard(); }, { once: true }); }
    if (hidden || (ui.escortAway || 0) >= ESCORT_AWAY || !(img.complete && img.naturalWidth > 0)) return;
    const crossing = (ui.escortShift || 0) > 0, moving = crossing || (ui.escortAway || 0) > 0 && (ui.escortAway || 0) < ESCORT_AWAY, x = escortSpot(dir), y = ui.headLevel - (bob || (moving ? (Math.round(performance.now() / 100) % 2) * 1 : 0)) * ui.charHeight / 32;
    ctx.save();
    if ((dir || 1) > 0 && !crossing) { ctx.translate(x + ui.charWidth, y); ctx.scale(-1, 1); } else ctx.translate(x, y);       // strangers' art faces left, the wizard's right: he walks right (dir 1) -> the traveller is mirrored to face right too
    drawFrame(ctx, img, 0, 0, 32, 32, 0, 0, ui.charWidth, ui.charHeight);
    ctx.restore();
}

function loadCanvasChar(lvl, squareSide, headLevel) {
    if (run.simulation) return;
    toolbarPortrait();
    withImage("pj", art(`lvl${Math.floor(lvl / 10) * 10}`), (img) => {
        clearWizardCanvas();        // cleared only when the new image is ready (no blank flash)
        const ctx = pixelContext(pjCanvas);
        drawEscort(ctx, ui.walkDir);
        ctx.drawImage(img, squareSide, headLevel, ui.charWidth, ui.charHeight);
    });
}

// Draw the wizard with his normal sprite for his level.
// Load the wizard's animation strips and poses for his tier ahead of time, so an animation
// never waits for its image (and never leaves him blank).
let preloadedTier = -1;
function preloadWizardArt() {
    if (!run.simulation) toolbarPortrait();
    const tier = wizardTier();
    if (tier == preloadedTier || run.simulation) return;
    preloadedTier = tier;
    for (const name of Object.keys(WIZARD_ANIMS)) imageNow(art(`anim_${name}${tier}`));
    for (const pose of ["fallen", "dead", "stone"]) imageNow(art(`${pose}${tier}`));
    imageNow(art(`anim_walk${tier}`));
}

function drawWizard() {
    preloadWizardArt();
    if (ui.petrified) return drawWizardPose("stone");     // still stone (Medusa), see ui/bossAttacks.js
    loop.stop("animPJ");        // a normal redraw ends any animation (ui/render.js, wizard animations)
    wizardAnim = "";
    loadCanvasChar(state.player.lvl, wizardX(), ui.headLevel);
}

// ------------------------------------------------------------------ wizard animations
// The artist's strips: img/anim_<name><tier>.png, 32x32 frames side by side, one strip per
// tier (every 10 levels, like lvl<N>.png). Played on the animPJ clock; any normal redraw of
// the wizard (drawWizard) stops them.
const WIZARD_ANIMS = {
    cast: { frames: 7, ms: 100 },                       // the staff swings forward, a glint, back
    walk: { frames: 4, ms: 140, repeat: 2 },            // two steps
    pray: { frames: 6, ms: 100, loopFrom: 3 },          // frames 3-5 loop until he stands up
    fall_sit: { frames: 6, ms: 100, then: "fallen" },   // a fall he can be revived from
    fall_dead: { frames: 6, ms: 110, then: "dead" },    // true death
    petrify: { frames: 8, ms: 100, then: "stone" },      // Medusa's gaze: stone climbs from the feet
    unpetrify: { frames: 10, ms: 100 },                  // the stone cracks and bursts off
};
let wizardAnim = "";

function wizardTier() {
    return Math.min(200, Math.floor(state.player.lvl / 10) * 10);
}

// The Wizard toolbar button shows his portrait for his tier (img/ui/toolbar_wizard_<tier>.png, cut from his sprites):
// checked whenever his sprite is drawn or his tier's art is loaded, so it follows every level change.
let portraitTier = -1;
function toolbarPortrait() {
    const tier = wizardTier();
    if (tier == portraitTier) return;
    portraitTier = tier;
    el("btn1").src = art(`toolbar_wizard_${tier}`);
}

function clearWizardCanvas() {
    pjCanvas.width = pjCanvas.offsetWidth;
    pjCanvas.height = pjCanvas.offsetHeight;
}

// Where the glint at the staff tip is in a cast strip (frame 3), in sprite pixels; found once
// per tier from the art itself, since the staff is on the left or the right depending on the tier.
const glints = new Map();
function staffTip(img, tier) {
    if (glints.has(tier)) return glints.get(tier);
    const c = document.createElement("canvas");
    c.width = 32; c.height = 32;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 3 * 32, 0, 32, 32, 0, 0, 32, 32);
    const data = ctx.getImageData(0, 0, 32, 32).data;
    let x = 0, y = 0, n = 0;
    for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] > 200 && Math.min(data[i], data[i + 1], data[i + 2]) >= 225) { x += (i / 4) % 32; y += Math.floor(i / 4 / 32); n++; }
    }
    const tip = n ? [x / n, y / n] : [16, 2];
    glints.set(tier, tip);
    return tip;
}

// On the cast animation, show what he casts (the author's "spark by school"): the school's
// spark at the staff tip on frames 3-4 instead of the plain glint; heals and other non-attacks
// keep the glint. He never hits with the staff (only spells), so Physical has no spark.
function castEffect(ctx, frame, img, tier, spellId) {
    const school = spellId && spells[spellId] ? spells[spellId].school : "na";
    const unit = ui.charWidth / 32, x0 = wizardX(), y0 = ui.headLevel;
    if (school != "na" && school != "Physical" && (frame == 3 || frame == 4)) {
        const spark = imageNow(art(`fx_spark_${school.toLowerCase()}`));
        if (!spark) return;
        const [tx, ty] = staffTip(img, tier);
        ctx.drawImage(spark, (frame - 1) * 16, 0, 16, 16, x0 + (tx - 7.5) * unit, y0 + (ty - 7.5) * unit, 16 * unit, 16 * unit);
    }
}

// Play one of the wizard's animations; a looping one (pray) keeps going if asked again.
// For "cast", spellId says what he casts (see castEffect).
function playWizardAnim(name, spellId) {
    if (run.simulation) return;
    if (ui.petrified && (name == "cast" || name == "walk" || name == "pray")) return;    // stone can't move
    if (name.startsWith("fall")) { ui.petrified = false; loop.stop("stone"); }          // a fall breaks the stone
    const anim = WIZARD_ANIMS[name];
    if (name == wizardAnim && anim.loopFrom !== undefined && loop.isRunning("animPJ")) return;
    wizardAnim = name;
    const tier = wizardTier(), total = anim.frames * (anim.repeat || 1);
    if (pjCanvas.width != pjCanvas.offsetWidth) clearWizardCanvas();   // only when the size changed
    if (name == "cast" && spellId && spells[spellId]) {
        const school = spells[spellId].school;
        if (school != "na" && school != "Physical") imageNow(art(`fx_spark_${school.toLowerCase()}`));
    }
    let step = 0;
    const next = () => {
        let frame;
        if (step < total) frame = step % anim.frames;
        else if (anim.loopFrom !== undefined) frame = anim.loopFrom + (step - total) % (anim.frames - anim.loopFrom);
        else {
            loop.stop("animPJ");
            wizardAnim = "";
            if (name == "unpetrify") ui.petrified = false;
            if (anim.then) drawWizardPose(anim.then); else drawWizard();
            return;
        }
        step++;
        withImage("pj", art(`anim_${name}${tier}`), (img) => {
            const ctx = pixelContext(pjCanvas);
            ctx.clearRect(0, 0, pjCanvas.width, pjCanvas.height);
            drawEscort(ctx, ui.walkDir);        // the traveller he escorts stays on the scene while he casts or prays
            drawFrame(ctx, img, frame * 32, 0, 32, 32, wizardX(), ui.headLevel, ui.charWidth, ui.charHeight);
            if (name == "cast") castEffect(ctx, frame, img, tier, spellId);
        });
    };
    next();
    loop.every("animPJ", next, anim.ms);
}

// A still pose: "fallen" (with the skull above him: he needs your attention) or "dead".
function drawWizardPose(pose) {
    if (run.simulation) return;
    loop.stop("animPJ");
    wizardAnim = "";
    withImage("pj", art(`${pose}${wizardTier()}`), (img) => {
        clearWizardCanvas();        // cleared only when the pose is ready (no blank flash)
        const ctx = pixelContext(pjCanvas);
        ctx.drawImage(img, wizardX(), ui.headLevel, ui.charWidth, ui.charHeight);
        if (pose != "fallen") return;
        withImage("pjSkull", art(`muerto`), (skull) => {
            // half his size, 12 sprite px right and 10 up from his top-left (the artist's spot,
            // clear of every staff top and crown)
            pixelContext(pjCanvas).drawImage(skull, wizardX() + ui.charWidth * 0.375, ui.headLevel - ui.charHeight * 0.3125,
                ui.charWidth / 2, ui.charHeight / 2);
        });
    });
}

// ------------------------------------------------------------------ walking in the scene
// The wizard can leave his place to reach something (a find, a statue) and come back.
// ui.wizardOffset is how far right of his place he is, in sprite pixels (the lower 64 rows, 256 x 64, of the scene
// has the wizard's place at x 32). Everything drawn on him follows it.

// Randomness for the looks only (where a blink appears): never the game's Math.random, so a
// seeded simulation plays the same whatever is drawn.
let looks = (Date.now() % 2147483647) || 1;
function looksRandom() {
    looks = (looks * 48271) % 2147483647;
    return looks / 2147483647;
}

const WALK_STEP = 11;               // sprite px per 100 ms frame (the author found 16 too fast)
const OFF_RIGHT = 240, OFF_LEFT = -72;   // offsets just past the right and left edges of the scene

// Walk out of the scene to the right, change the scene, walk in from the left to his place
// (the author's idea for leaving a find or a statue, and for changing zone), or on to stopAt
// (an offset) to reach something in the new scene.
// With cancellable, the god's nudge (src/nudge.js) may stop the walk out while the scene is still the old one (cancelWalkOut).
function walkThroughScene(changeScene, onArrive, stopAt = 0, cancellable = false) {
    if (!run.simulation) clearBubble();
    if (cancellable) ui.walkOut = true;
    walkWizardTo(OFF_RIGHT, () => {
        ui.walkOut = false;
        fadeScene(() => { changeScene(); ui.wizardOffset = OFF_LEFT; }, () => walkWizardTo(stopAt, onArrive), undefined, "soft");      // the default scene change dips lightly
    });
}

// Out to the LEFT and into the next scene from its right edge (heading left, the one arrival rule): the caravan's camp, where nobody stands that way.
function walkLeftThroughScene(changeScene, onArrive) {
    if (!run.simulation) clearBubble();
    walkWizardTo(OFF_LEFT, () => {
        fadeScene(() => { changeScene(); ui.wizardOffset = OFF_RIGHT; }, () => walkWizardTo(0, onArrive), undefined, "soft");
    });
}

// Safety net (events.js watchdog): the game stayed frozen for good, so every walk and fade is dropped and he stands in his place in the scene he is in.
function unstick() {
    walkToken++;
    for (const name of ["walkPJ", "fade", "crossPause"]) loop.stop(name);
    walkHeld = false; fadeHeld = false;
    loop.forceThaw();
    if (fadeCanvas) fadeCanvas.getContext("2d").clearRect(0, 0, fadeCanvas.width, fadeCanvas.height);
    if (run.simulation) return;
    ui.wizardOffset = 0;
    loadBackground(state.zone.current + state.zone.stage);
    drawWizard();
}

// The god's nudge arrived while he walks out of the scene: he stops where he stands, in the same scene. True when it stopped a walk.
function cancelWalkOut() {
    if (!ui.walkOut || !loop.isRunning("walkPJ")) return false;
    ui.walkOut = false;
    walkToken++;
    loop.stop("walkPJ");
    walkHeld = false;
    loop.thawGame();
    if (!run.simulation) drawWizard();
    return true;
}

// Is this x (scene px, as the player sees the scene) behind the walking wizard? A touch there is no nudge.
function behindWizard(x) {
    if (!loop.isRunning("walkPJ")) return false;
    const mirror = (ui.facing || 1) < 0, c = 32 + (ui.wizardOffset || 0) + 16;       // his centre in his canvas, and what the player sees of it
    const cx = mirror ? 256 - c : c, goesRight = (ui.walkDir || 1) * (mirror ? -1 : 1) > 0;      // a walk back (walkDir -1) goes the other way on screen
    return goesRight ? x < cx : x > cx;
}

// The way back: he walks out to the left, the scene changes, and he comes in from the left (the
// author: from a shrine he goes back the way he came).
function walkBackThroughScene(changeScene, onArrive) {
    if (!run.simulation) clearBubble();
    walkWizardTo(OFF_LEFT, () => {
        fadeScene(() => { changeScene(); ui.wizardOffset = OFF_LEFT; }, () => walkWizardTo(0, onArrive), undefined, "soft");
    });
}

// Across a connector (bridge, stairs, cave or mine mouth): its scenes in turn. steps is a list of
// {scene, dir, start, end, fade}: he walks right (dir 1) or left (dir -1, the walk strip mirrored) from
// `start` to `end` (offsets; by default from just outside one edge to just outside the other). With
// fade he stops at `end` (a door) and the scene fades into the next one, where he appears at that
// step's `start` (its opening). With pause (ms) he stands still at `end` that long first. The first step is reached by walking out of the scene he is in; at the
// end changeScene shows the real destination and he ALWAYS walks in to his place from the edge he was heading to
// (left edge after a left-to-right step, right edge after right-to-left): the one arrival rule, so any new scene list gets it.
function walkAcross(steps, changeScene, onArrive) {
    const side = (d) => d > 0 ? OFF_RIGHT : OFF_LEFT, entry = (d) => d > 0 ? OFF_LEFT : OFF_RIGHT;
    const startOf = (s) => s.start != null ? s.start : entry(s.dir);
    const play = (i) => {
        const s = steps[i], more = i + 1 < steps.length;
        ui.wizardOffset = startOf(s);
        if (s.filling) walkedFilling(s.scene);
        trace(`step ${i + 1}/${steps.length} ${s.scene} dir=${s.dir} mirror=${!!s.mirror} from=${ui.wizardOffset} to=${s.end != null ? s.end : side(s.dir)}${s.fade ? " fade" : ""}${s.border ? " border" : ""}`);
        const target = s.end != null ? s.end : side(s.dir);
        const walkOn = (onReached) => s.fightSpot == null ? walkWizardTo(target, onReached)
            // a fight on the way (travel.js): he walks to its spot, the fight runs, then he walks on
            : walkWizardTo(s.fightSpot, () => s.fight(() => walkWizardTo(target, onReached)));
        walkOn(() => {
            const show = () => {
                if (more) loadBackground(steps[i + 1].scene, steps[i + 1].mirror); else changeScene();
                // after the last scene he comes into the real one from the edge he was heading to; out of a border he is
                // already in the region, so he enters from the left as usual
                ui.wizardOffset = more ? startOf(steps[i + 1]) : s.land != null ? s.land : entry(s.dir);      // land: where he appears in the real scene (a door)      // the one arrival rule: into the real scene from the edge he was heading to
                if (!run.simulation) drawWizard();
            };
            const next = () => more ? play(i + 1) : s.stay ? (onArrive && onArrive()) : walkWizardTo(0, onArrive);      // and always walks in to his place (stay: he keeps the spot he landed at, a door he walks on from)
            const go = () => { if (s.fade) fadeScene(show, next, undefined, s.fade === true ? "" : s.fade); else { show(); next(); } };
            if (s.pause && !run.simulation && document.hasFocus()) {     // a stop at `end` (the pier's end), then on
                loop.freezeGame();
                loop.every("crossPause", () => { loop.stop("crossPause"); loop.thawGame(); go(); }, s.pause);
            } else go();
        });
    };
    walkWizardTo(steps[0].exit != null ? steps[0].exit : side(steps[0].dir), () => {      // exit: the edge he leaves the scene by, when it is not the one he walks toward
        loadBackground(steps[0].scene, steps[0].mirror);
        const info = connectorSceneInfo(steps[0].scene);
        if (info && !run.simulation && steps[0].exit == null) print(`${wizardName()} comes to ${info.label}`);      // (exit set: he is already in this scene)
        play(0);
    });
}

// A dead-end room: out to `stop` (left to right), a pause of `stay` ms like the pier's end, then back right to left out of the scene and into the next one from its right edge.
function walkDeadEnd(stop, stay, changeScene, onArrive) {
    if (!run.simulation) clearBubble();
    const back = () => walkWizardTo(OFF_LEFT, () => fadeScene(() => { changeScene(); ui.wizardOffset = OFF_RIGHT; }, () => walkWizardTo(0, onArrive), undefined, "soft"));
    walkWizardTo(stop, () => {
        if (stay && !run.simulation && document.hasFocus()) { loop.freezeGame(); loop.every("crossPause", () => { loop.stop("crossPause"); loop.thawGame(); back(); }, stay); }
        else back();
    });
}

// A portal tower's door (author, 2026-12-05): he walks to the door spot, melts away there (only he fades, the scene stays), the scene changes and
// he appears at the spot `land` (an offset) of the next scene, fading in. `stay`: ms he watches first (a sleeping portal).
const VANISH_MS = 700;
const DOT_MS = 1100;
// A portal (author, 2026-12-08): it hangs higher than him, so it drags him up and he shrinks to a dot that goes into its centre; the one he comes out of
// shows him as a dot at its centre that drops and grows back to himself. rise: how many sprite px his body centre lies below the portal's (a portal top's arch, the room's portals).
const DOT = [
    { transform: "translateY(0) scale(1)", filter: "brightness(1)", opacity: 1 },
    { transform: "translateY(calc(var(--rise) * 0.35)) scale(0.7)", filter: "brightness(1.8) saturate(0.5)", opacity: 1, offset: 0.4 },
    { transform: "translateY(var(--rise)) scale(0.05)", filter: "brightness(5) saturate(0)", opacity: 1, offset: 0.92 },
    { transform: "translateY(var(--rise)) scale(0.02)", filter: "brightness(5) saturate(0)", opacity: 0 },
];
function dotAway(inward, rise, done) {
    if (run.simulation || !pjCanvas.animate) return done();
    const unit = ui.charWidth / 32;
    pjCanvas.style.setProperty("--rise", `${-rise * unit}px`);
    pjCanvas.style.transformOrigin = `${wizardX() + ui.charWidth / 2}px ${ui.headLevel + ui.charHeight / 2}px`;      // the middle of his body
    pjCanvas.style.opacity = "1";
    const a = pjCanvas.animate(DOT, { duration: DOT_MS, easing: "ease-in", direction: inward ? "reverse" : "normal", fill: "forwards" });      // the way out is the same keyframes played backwards
    a.onfinish = () => { a.cancel(); pjCanvas.style.transformOrigin = ""; pjCanvas.style.opacity = inward ? "1" : "0"; done(); };
}
// stayAt: he lands on a portal tower's top and starts from where he appears (no walk to his usual place first).
// rise: { out, in } for a real portal (the dot), null for a plain door (the fade).
function walkVanish(door, stay, changeScene, land, onArrive, stayAt = false, rise = null) {
    if (!run.simulation) clearBubble();
    const fade = (to, done) => { if (run.simulation) return done(); pjCanvas.style.transition = `opacity ${VANISH_MS}ms`; pjCanvas.style.opacity = to; setTimeout(() => { pjCanvas.style.transition = ""; done(); }, VANISH_MS); };
    const out = (done) => rise ? dotAway(false, rise.out, done) : fade(0, done);
    const into = (done) => rise ? dotAway(true, rise.in, done) : fade(1, done);
    const vanish = () => out(() => {
        changeScene(); ui.wizardOffset = land;
        if (!run.simulation) drawWizard();
        into(() => stayAt ? onArrive() : walkWizardTo(0, onArrive));
    });
    walkWizardTo(door, () => {
        if (stay && !run.simulation && document.hasFocus()) { loop.freezeGame(); loop.every("crossPause", () => { loop.stop("crossPause"); loop.thawGame(); vanish(); }, stay); }
        else vanish();
    });
}

function wizardX() {
    return ui.squareSide + (ui.wizardOffset || 0) * ui.charWidth / 32;
}

// Mirror the characters (the wizard, the enemy and the spells, not the scene) for a fight in a scene he
// walks right to left: he stands on the right facing left, the enemy comes from the left. The god's touch
// areas swap sides with them. facing is 1 (as drawn) or -1.
function setFacing(facing) {
    ui.facing = facing;
    if (run.simulation) return;
    for (const id of ["pjCanvas", "npcCanvas", "spellCanvas", "shieldCanvas"]) if (el(id)) el(id).style.transform = facing < 0 ? "scaleX(-1)" : "";
    const pj = el("pjDivineBtn"), npc = el("npcDivineBtn"), d = npc.offsetLeft - pj.offsetLeft;
    pj.style.transform = facing < 0 ? `translateX(${d}px)` : "";
    npc.style.transform = facing < 0 ? `translateX(${-d}px)` : "";
}

// The Blink (author, 2026-12-03): no jump, he is a wizard. A walk_obstacle spot (Modes > Hotspots) marks something on the walk line;
// when his next step would take him into it he Blinks to just past it, the arcane burst playing at both ends (fx_blink_out / fx_blink_in,
// 6 frames of 64x64, BLINK_MS each; he is hidden from out frame 1 until in frame 5), and walks on. Returns the offset he lands at, or null.
const BLINK_MS = 70, BLINK_FRAMES = 6, BLINK_GAP = 8;      // BLINK_GAP: sprite px of clear ground at each side of the obstacle
function blinkAhead(from, to, dir, target) {
    if (!dir || (state.player.lvl || 1) < config.balance.blinkLevel || run.simulation) return null;
    const obstacles = (hotspots[String(ui.currentBackGround).toLowerCase()] || []).filter((s) => s.kind == "walk_obstacle");
    if (!obstacles.length) return null;
    const flip = !!ui.mirrored != ((ui.facing || 1) < 0);      // the scene is mirrored (CSS) and so may be the wizard's canvas: only one of them flips the marks
    const c0 = 48 + from, c1 = 48 + to;                       // his centre (offset 0 = x 32, 32 wide)
    for (const s of obstacles.map((o) => flip ? [256 - o.x - o.w, 256 - o.x] : [o.x, o.x + o.w]).sort((a, b) => dir * (a[0] - b[0]))) {
        const trigger = dir > 0 ? s[0] - BLINK_GAP : s[1] + BLINK_GAP, landing = dir > 0 ? s[1] + BLINK_GAP : s[0] - BLINK_GAP;
        if (!((trigger - c0) * dir > 0 && (trigger - c1) * dir <= 0)) continue;      // not crossing its edge on this step
        const off = landing - 48;
        return (target - off) * dir >= 0 ? off : null;      // he is not walking beyond it: no Blink
    }
    return null;
}

// Walk to an offset (sprite px), playing the walk strip (mirrored when going back), then call
// onArrive. Without drawing (simulation, page in the background) he is simply there.
let walkToken = 0;
// The freeze a walk in progress holds. A walk that starts (or arrives) over another one ends the other's clock, so the other one's own thaw
// never runs: whoever takes its place gives the freeze back (otherwise the game stayed frozen for good in the middle of a crossing).
let walkHeld = false;
const releaseWalk = () => { if (walkHeld) { walkHeld = false; loop.thawGame(); } };
function walkWizardTo(target, onArrive, stepPx = WALK_STEP) {
    if (escortWho() && (target >= OFF_RIGHT || target <= OFF_LEFT)) target += Math.sign(target) * ESCORT_GAP;      // leaving the scene: the traveller behind him walks out too (author, 2026-12-10: his pixels stayed at the edge)
    let froze = false;
    const arrive = () => {
        loop.stop("walkPJ");
        if (froze) { walkHeld = false; loop.thawGame(); } else releaseWalk();
        ui.wizardOffset = target;
        if (ui.walkDir < 0 && escortWho()) { ui.walkDir = 1; ui.escortShift = run.simulation ? 0 : 2 * ESCORT_GAP; }      // he stands facing right: the traveller walks round to his back (escortSpot)
        if (!run.simulation) drawWizard();
        if (onArrive) onArrive();
    };
    const from = ui.wizardOffset || 0, dir = Math.sign(target - from);
    if (dir) { ui.walkDir = dir; ui.escortShift = 0; }      // the traveller he escorts walks behind him (when he stops after a walk back, he walks round to the left: arrive)
    if (run.simulation || !document.hasFocus() || !dir) return arrive();
    loop.stop("animPJ");
    wizardAnim = "";
    releaseWalk();
    loop.freezeGame();
    froze = true;
    walkHeld = true;
    const tier = wizardTier();
    let step = 0;
    // (no wipe here: the canvas was blank until the first frame, the author's flicker when he
    // starts walking; the first frame is drawn at once, where he stands)
    if (pjCanvas.width != pjCanvas.offsetWidth) clearWizardCanvas();
    let blink = null;       // a Blink in progress: { t0, fromOff, toOff } (see blinkAhead)
    const blinkK = () => blink ? Math.floor((performance.now() - blink.t0) / BLINK_MS) : -1;
    const drawStep = () => {
        const frame = step % 4, k = blinkK();
        withImage("pj", art(`anim_walk${tier}`), (img) => {
            const ctx = pixelContext(pjCanvas), x = wizardX();
            ctx.clearRect(0, 0, pjCanvas.width, pjCanvas.height);
            drawEscort(ctx, dir, Math.abs(Math.sin(performance.now() / 90)) * 2, k >= 1 && k < BLINK_FRAMES - 1);      // the traveller blinks with him
            if (!(k >= 1 && k < BLINK_FRAMES - 1)) {      // hidden by the burst from its frame 1 until he re-forms
                ctx.save();
                if (dir < 0) { ctx.translate(x + ui.charWidth, ui.headLevel); ctx.scale(-1, 1); } else ctx.translate(x, ui.headLevel);
                drawFrame(ctx, img, frame * 32, 0, 32, 32, 0, 0, ui.charWidth, ui.charHeight);
                ctx.restore();
            }
            if (k >= 0 && k < BLINK_FRAMES) {
                const unit = ui.charWidth / 32, at = (off) => ui.squareSide + off * unit + ui.charWidth / 2 - 32 * unit, dy = ui.headLevel + ui.charHeight - 64 * unit;
                for (const [name, off] of [["fx_blink_out", blink.fromOff], ["fx_blink_in", blink.toOff]]) {
                    const fx = imageCache.get(art(name));
                    if (fx && fx.complete && fx.naturalWidth > 0) {
                        drawFrame(ctx, fx, k * 64, 0, 64, 64, at(off), dy, 64 * unit, 64 * unit);
                        if (escortWho()) drawFrame(ctx, fx, k * 64, 0, 64, 64, at(off - dir * ESCORT_GAP), dy, 64 * unit, 64 * unit);      // and the burst on the traveller
                    }
                }
            }
        });
    };
    for (const name of ["fx_blink_out", "fx_blink_in"]) withImage("blinkLoad", art(name), () => {});      // loaded before the first Blink
    drawStep();
    // He moves every screen refresh (stepPx per 100 ms, the same speed as before, but smooth: it used to jump a
    // whole step every 100 ms); the walk strip still changes frame every 100 ms. If the page is not painting
    // (a background tab) the clock below moves him instead, so the walk still ends.
    let last = performance.now();
    const me = ++walkToken;
    const move = (t, again) => {
        if (me !== walkToken || !loop.isRunning("walkPJ")) return;     // the walk was cancelled or another one began
        const dt = Math.min(Math.max(t - last, 0), 100);
        last = t;
        if (blink) {      // the Blink holds him: out burst where he was, in burst where he lands; he re-forms there and walks on
            const k = blinkK();
            if (k >= BLINK_FRAMES - 1 && ui.wizardOffset != blink.toOff) ui.wizardOffset = blink.toOff;
            if (k >= BLINK_FRAMES) blink = null;
            drawStep();
            if (again) requestAnimationFrame((n) => move(n, true));
            return;
        }
        const before = ui.wizardOffset || 0;
        ui.wizardOffset = before + dir * stepPx * dt / 100 * loop.getSpeed();
        const land = blinkAhead(before, ui.wizardOffset, dir, target);
        if (land != null) {
            ui.wizardOffset = before;
            blink = { t0: performance.now(), fromOff: before, toOff: land };
            stats.count("explore.blinks");
            drawStep();
            if (again) requestAnimationFrame((n) => move(n, true));
            return;
        }
        if ((target - ui.wizardOffset) * dir <= 0) return arrive();
        drawStep();
        if (again) requestAnimationFrame((n) => move(n, true));
    };
    loop.every("walkPJ", () => {
        step++;
        if (performance.now() - last > 250) move(performance.now(), false);
    }, 100);
    requestAnimationFrame((t) => move(t, true));
}

// A small twinkle on the ground where something can be found (scene x in sprite px), until
// the find is drawn there (loadNPC stops it).
function showBlink(spotX) {
    if (run.simulation) return;
    npcCanvas.width = npcCanvas.offsetWidth;
    npcCanvas.height = npcCanvas.offsetHeight;
    const unit = ui.charWidth / 32, cx = (spotX + 5) * unit, cy = 50 * unit;
    let k = 0;
    loop.every("blink", () => {
        const ctx = npcCanvas.getContext("2d"), r = [1, 2, 3, 2][k++ % 4];
        ctx.clearRect(0, 0, npcCanvas.width, npcCanvas.height);
        ctx.fillStyle = "#fffbe0";
        ctx.fillRect(cx - unit / 2, cy - (r + 0.5) * unit, unit, (2 * r + 1) * unit);    // a little 4-point star
        ctx.fillRect(cx - (r + 0.5) * unit, cy - unit / 2, (2 * r + 1) * unit, unit);
    }, 120);
}

// ------------------------------------------------------------------ scene transitions
// Every change of scene goes through here (option B, chosen by the author): he walks out and
// in when he goes somewhere, and a quick fade brings a place (shrine, inn, dice house, the
// healer's cabin) around him; where a place has a door he comes in and goes out through it.
// While a transition plays the game's clocks wait (loop.freezeGame), so nothing overlaps; in
// a simulation nothing is drawn and everything happens at once, in the same order.

// Doors in the place backgrounds: scene x of the door's middle, in sprite px.
const SAME_DOOR = { el_poblado_cazadores_trofeos: "el_poblado_cazadores" };      // the trophy room is the other side of the round guild hut: same door
const DOORS = { el_poblado_cazadores: 25, el_poblado_casadados: 16, la_ciudad_casadados: 16, el_bosque_tarot: 16, el_poblado_taberna: 40, la_ciudad_taberna: 52, las_dunas_taberna: 22 };

let fadeCanvas;
function fadeLayer() {
    if (!fadeCanvas) {
        fadeCanvas = document.createElement("canvas");
        fadeCanvas.id = "fadeCanvas";
        fadeCanvas.style.position = "absolute";
        fadeCanvas.style.pointerEvents = "none";
        el("spellCanvas").after(fadeCanvas);
    }
    const scene = el("esceneCanvas").style;
    Object.assign(fadeCanvas.style, { left: scene.left, top: scene.top, width: scene.width, height: scene.height, zIndex: 50 });
    fadeCanvas.width = el("esceneCanvas").offsetWidth;
    fadeCanvas.height = el("esceneCanvas").offsetHeight;
    return fadeCanvas;
}
// The scene moves when a scroll opens or closes (or the window turns): the dark and the dream
// over it follow (the author's note; only the box moves, so what is drawn stays).
document.addEventListener("wizardidle:layout", () => {
    if (!fadeCanvas) return;
    const scene = el("esceneCanvas").style;
    Object.assign(fadeCanvas.style, { left: scene.left, top: scene.top, width: scene.width, height: scene.height });
    if (dreamBox) Object.assign(dreamBox.style, { left: scene.left, top: scene.top, width: scene.width, height: scene.height });
});

const FADE_STEP_MS = 80;            // the fade has 9 steps: about 0.7 s

// Fade the scene to dark, change it, fade back in (about 0.7 s), then done(). With
// ready, it stays dark until ready() says the new scene can show (its image has loaded).
// kind: "" the full fade (doors, mouths); "soft" a light dip every plain scene change gets (about 0.4 s, never fully dark); "slow" a slow, long one
// for the Tower stairs (about 1.5 s, all the way to black, the slowness is what gives the feeling of moving).
const FADES = {
    "": { steps: [0.3, 0.6, 0.85, 1, 1, 0.75, 0.45, 0.2, 0], ms: FADE_STEP_MS },
    soft: { steps: [0.12, 0.25, 0.4, 0.5, 0.35, 0.2, 0.08, 0], ms: 55 },
    slow: { steps: [0.08, 0.2, 0.35, 0.5, 0.68, 0.85, 1, 1, 0.85, 0.68, 0.5, 0.35, 0.2, 0.08, 0], ms: 100 },
};
let fadeHeld = false;      // the freeze a fade in progress holds
function fadeScene(change, done, ready, kind = "") {
    if (run.simulation || !document.hasFocus()) {
        change();
        if (done) done();
        return;
    }
    if (fadeHeld) loop.thawGame();      // a fade started over another one replaced its clock: the other one's thaw will never run
    loop.freezeGame();
    fadeHeld = true;
    const layer = fadeLayer(), ctx = layer.getContext("2d");
    const { steps, ms } = FADES[kind] || FADES[""], peak = steps.indexOf(Math.max(...steps)) + (steps[steps.indexOf(Math.max(...steps)) + 1] === Math.max(...steps) ? 1 : 0);
    let k = 0, waited = 0;
    loop.every("fade", () => {
        if (k == peak) change();                       // at the darkest
        if (k == peak + 1 && ready && !ready() && waited++ < 62) return;     // hold the dark while it loads (5 s at most)
        ctx.clearRect(0, 0, layer.width, layer.height);
        ctx.fillStyle = `rgba(12, 8, 6, ${steps[k]})`;
        ctx.fillRect(0, 0, layer.width, layer.height);
        if (++k >= steps.length) {
            loop.stop("fade");
            ctx.clearRect(0, 0, layer.width, layer.height);
            fadeHeld = false;
            loop.thawGame();
            if (done) done();
        }
    }, ms);
}

// Sleep (docs/plans/SLEEP.md): the scene fades to dark and stays dark a moment; a dream's lines
// (1-3) appear softly over the dark one after the other, then it fades back. atDark runs once
// it is fully dark (to change the scene unseen), done after.
// The lines are HTML over the dark (2026-11-17, the author: bold, italics, colours, sizes and
// [sprite] icons are written in the dream itself; src/ui/text.js), not drawn on the canvas.
const SLEEP_DARK_MS = 2000, DREAM_LINE_MS = 1800;
let dreamBox;

// The dream's lines over the scene, all hidden (opacity 0); returns the line elements.
function dreamLines(dream, slots) {
    const layer = fadeLayer();
    if (!dreamBox) {
        dreamBox = document.createElement("div");
        dreamBox.id = "dreamText";
        Object.assign(dreamBox.style, { position: "absolute", pointerEvents: "none", boxSizing: "border-box",
            flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center",
            padding: "0 4%", fontFamily: "munroregular, monospace", lineHeight: "1.2", overflow: "hidden" });
        layer.after(dreamBox);
    }
    const s = layer.style;
    Object.assign(dreamBox.style, { left: s.left, top: s.top, width: s.width, height: s.height, zIndex: 51, display: "flex",
        fontSize: `${Math.max(10, Math.round(layer.height / 7))}px`,
        color: dream && dream.nightmare ? "rgb(255, 150, 130)" : "rgb(230, 222, 255)" });
    const name = wizardName();
    dreamBox.innerHTML = (dream ? dream.lines : []).map((line) => `<div style="opacity: 0">${markup(line, slots || { name, zone: zones[state.zone.current].name })}</div>`).join("");
    return [...dreamBox.children];
}

function hideDreamLines() {
    if (!dreamBox) return;
    dreamBox.innerHTML = "";
    dreamBox.style.display = "none";
}

function sleepInDark(dream, done, atDark) {
    if (run.simulation || !document.hasFocus()) {
        if (atDark) atDark();
        return done && done();
    }
    loop.freezeGame();
    const layer = fadeLayer(), ctx = layer.getContext("2d");
    const lines = dreamLines(dream);
    const hold = Math.round((SLEEP_DARK_MS + lines.length * DREAM_LINE_MS) / FADE_STEP_MS);
    const steps = [0.3, 0.6, 0.85, ...Array(hold).fill(1), 0.75, 0.45, 0.2, 0];
    let k = 0;
    loop.every("sleep", () => {
        ctx.clearRect(0, 0, layer.width, layer.height);
        ctx.fillStyle = `rgba(6, 4, 12, ${steps[k]})`;
        ctx.fillRect(0, 0, layer.width, layer.height);
        if (k == 3 && atDark) atDark();
        const t = (k - 3) * FADE_STEP_MS - 500;     // ms into the dark, after a short beat
        const shown = k >= 3 && k < 3 + hold;
        lines.forEach((line, i) => {
            line.style.opacity = shown ? Math.max(0, Math.min(1, (t - i * DREAM_LINE_MS) / 500)) : 0;
        });
        if (++k >= steps.length) {
            loop.stop("sleep");
            ctx.clearRect(0, 0, layer.width, layer.height);
            hideDreamLines();
            loop.thawGame();
            if (done) done();
        }
    }, FADE_STEP_MS);
}

// The poem for a wizard who died for good while the god was away (docs/plans/AWAY.md): the scene
// fades to dark, the title and the lines appear one after the other, slowly, and it stays dark;
// done() runs after the last line has had its time (the name screen follows).
const POEM_LINE_MS = 2600, POEM_END_MS = 4500;
function poemInDark(poem, slots, done) {
    const layer = fadeLayer(), ctx = layer.getContext("2d");
    const lines = dreamLines({ lines: [`<b>${poem.title}</b>`, ...poem.lines] }, slots);
    const total = 1500 + lines.length * POEM_LINE_MS + POEM_END_MS;
    let t = 0;
    loop.every("poem", () => {
        const dark = Math.min(1, t / 1000);
        ctx.fillStyle = `rgba(6, 4, 12, ${dark})`;
        ctx.fillRect(0, 0, layer.width, layer.height);
        lines.forEach((line, i) => {
            line.style.opacity = Math.max(0, Math.min(1, (t - 1500 - i * POEM_LINE_MS) / 700));
        });
        t += FADE_STEP_MS;
        if (t >= total) {
            loop.stop("poem");
            if (done) done();
        }
    }, FADE_STEP_MS);
}

// The dark with a dream's lines fully shown, held until dreamStillOff() (the Texts dev mode:
// the author edits a dream and sees it as it looks at night). Call again to show an edit.
function dreamStill(dream) {
    loop.stop("sleep");
    dreamLines(dream).forEach((line) => { line.style.opacity = 1; });     // first: it sizes (and so clears) the layer
    const ctx = fadeCanvas.getContext("2d");
    ctx.fillStyle = "rgba(6, 4, 12, 1)";
    ctx.fillRect(0, 0, fadeCanvas.width, fadeCanvas.height);
}

function dreamStillOff() {
    loop.stop("sleep");
    if (fadeCanvas) fadeCanvas.getContext("2d").clearRect(0, 0, fadeCanvas.width, fadeCanvas.height);
    hideDreamLines();
}

// He goes into a place. With a door: the fade, then he comes in through it and walks to his
// spot. Without one (a shrine, a statue): he walks out of the scene and into the place, like any
// change of scene (the author's request); fade = true keeps the plain fade (waking up in the
// healer's cabin). Already there (back to the same shrine): only who is there changes.
// npc is who is there (e.g. the shrine's mystic), shown with the place.
// The doors of those places from the street (the author: he stops at the door before going
// in): the street background that shows it and the door's centre in scene px. Doors already
// in the art: the desert's tent, the Town's open doorways, the City's saloon doors (beer poster) and the door by
// the dice sign.
const STREET_DOORS = {
    el_poblado_cazadores: ["el_Poblado6", 128],     // the guild's hut seen from outside: the Town's sixth stage (an explore spot of the quests too)
    el_poblado_taberna: ["el_Poblado4", 120], el_poblado_casadados: ["el_Poblado5", 119],
    la_ciudad_taberna: ["la_Ciudad4", 52], la_ciudad_casadados: ["la_Ciudad1", 149],
    las_dunas_taberna: ["las_Dunas2", 243],         // the stone arch at the right edge of las_dunas2 (x about 243): the underground inn
    el_bosque_tarot: ["el_Bosque10", 132],          // the old reader's cabin (src/tarot.js): her door in the Forest scene config.tarot.scene (her clearing)
    curanderobg_shelter: ["el_Bosque2", 130],       // the old shelter (Path B's home, src/homes.js: prop x 34 + door 96): he rests inside
    curanderobg_shaman: ["el_Pantano3", 148],       // the shaman's hut (Path C's home: prop x 40 + door 108)
    el_desierto_taberna: ["el_Desierto1", 180],     // the tent of el_desierto1: he stops at its door (the dark opening, x about 180) and goes in
};
const DOOR_PAUSE_MS = 400;
const streetDoorX = (bg) => (STREET_DOORS[bg.toLowerCase()] || [])[1] ?? null;      // the door of a place in its street scene (scene px), or null

function enterPlace(bg, npc, done, fade = false) {
    const street = STREET_DOORS[bg.toLowerCase()];
    if (street && !fade && !run.simulation && document.hasFocus()) {      // fade = he wakes inside (the healer's hut): no walk to the door
        const [streetBg, x] = street;
        const toDoor = () => walkWizardTo(x - 48, () => {
            loop.freezeGame();                      // a short stop at the door, then in
            loop.every("doorPause", () => {
                loop.stop("doorPause");
                loop.thawGame();
                goInside(bg, npc, done, fade);
            }, DOOR_PAUSE_MS);
        });
        imageNow(art(`${streetBg.toLowerCase()}`));
        if ((ui.currentBackGround || "").toLowerCase() == streetBg.toLowerCase()) return toDoor();
        return walkThroughScene(() => loadBackground(streetBg), toDoor);
    }
    goInside(bg, npc, done, fade);
}

function goInside(bg, npc, done, fade) {
    const door = DOORS[bg.toLowerCase()], src = art(`${bg.toLowerCase()}`);
    imageNow(src);                                  // start loading it on the way
    const change = () => {
        loadBackground(bg);
        if (npc) { loadNPC(npc); startNpcIdle(); }
    };
    if ((ui.currentBackGround || "").toLowerCase() == bg.toLowerCase()) {
        change();
        if (done) done();
        return;
    }
    if (door == null && !fade && !STREET_DOORS[bg.toLowerCase()]) return walkThroughScene(change, done);
    fadeScene(() => {       // (the desert tent has a street door but no door inside: he fades in at his place)
        change();
        ui.wizardOffset = door != null ? door - 48 : 0;
        if (!run.simulation) drawWizard();
    }, () => (door != null || hasDiceTable(bg) ? walkWizardTo(hasDiceTable(bg) ? WIZARD_AT_TABLE : 0, done) : done && done()), () => imageNow(src) != null);
}

// He leaves the place: out through its door and a fade to the street at that door (where the street is
// known, STREET_DOORS), where he walks right out of the scene and in again to the next scene (like any trip,
// the author's idea from the connectors); with no street he stands in changeScene's scene at his place. Where
// there is no door at all, he walks out of the scene to the right and in again.
function leavePlace(changeScene, done) {
    const inner = (ui.currentBackGround || "").toLowerCase(), key = SAME_DOOR[inner] || inner, door = SAME_DOOR[inner] ? null : DOORS[key], street = STREET_DOORS[key];     // a room of the same hut (the trophy room) leaves by the hut's door without walking to it: he fades out where he stands
    if (door == null && !street) return walkThroughScene(() => { clearNPC(); changeScene(); }, done);
    (door == null ? (go) => go() : (go) => walkWizardTo(door - 48, go))(() => fadeScene(() => {       // (no door inside, as in the desert tent: he fades out where he stands)
        clearNPC();                                      // whoever stayed inside (the gambler) goes only when the scene fades
        if (street && !run.simulation) {
            loadBackground(street[0]);
            ui.wizardOffset = street[1] - 48;           // at the door in the street
        } else {
            ui.wizardOffset = 0;
            changeScene();
        }
        if (!run.simulation) drawWizard();
    }, () => {
        if (!street) return done && done();
        walkWizardTo(OFF_RIGHT, () => {                  // out of the scene to the right, into the next from the left
            changeScene();
            ui.wizardOffset = OFF_LEFT;
            walkWizardTo(0, done);
        });
    }));
}

const BOARD_LIFT = 6;      // art px the notice board is drawn higher than the walk line (the wanted posts are 4 back, in npcBox)
// Props that stand in the scene (the notice board, the wanted posts) are drawn on their own layer
// (backPropCanvas, behind the wizard), so he walks in front of them.
function clearFrontProp() {
    const c = el("backPropCanvas");
    c.getContext("2d").clearRect(0, 0, c.width, c.height);
}
function drawFrontProp(npc, squareSideIn, headLevelIn, charWidthIn, charHeightIn) {
    const c = el("backPropCanvas");
    withImage("front", art(`${npc}`), (img) => {
        if (state.npc != npc) return;
        c.width = c.offsetWidth;
        c.height = c.offsetHeight;
        const [x, y, w, h] = npcBox(npc, squareSideIn, headLevelIn, charWidthIn, charHeightIn);
        pixelContext(c).drawImage(img, x, y, w, h);
    });
}

// Chapter II's forgotten shrine (events.js forgottenShrineEV): the ankh stands on the props' layer, left of the NPC spot where the hooded healer stands, its
// candle flickering through the strip's 32x32 frames until hideShrine (a one-frame picture, the cold candle, just stands). Redrawn every tick, so a clearNPC
// (the healer leaving) does not wipe it. Called again with another picture, it replaces the first (the candle lit after his prayer).
const SHRINE_X = 150;       // scene px of its left edge (the NPC spot is 192)
function showShrine(sprite) {
    if (run.simulation) return;
    const c = el("backPropCanvas");
    let frame = 0;
    loop.stop("shrineCandle");
    withImage("shrine", art(sprite), (img) => {
        const unit = ui.charWidth / 32, n = Math.max(1, Math.floor(img.width / 32));
        const draw = () => {
            c.width = c.offsetWidth;
            c.height = c.offsetHeight;
            drawFrame(pixelContext(c), img, (frame++ % n) * 32, 0, 32, 32, SHRINE_X * unit, ui.headLevel, ui.charWidth, ui.charWidth);
        };
        draw();
        loop.every("shrineCandle", draw, 200);
    });
}
function hideShrine() { loop.stop("shrineCandle"); clearFrontProp(); }

// Quest bubbles point to the giver, or to the wizard for his answer (img/story/bubble_quest, _yes, _no: 26x20).
// With no one standing there (an innkeeper the scene does not draw) the bubble floats where an NPC would stand.
function showBubble(kind, target = "npc", scroll = "") {
    if (run.simulation) return;
    if (kind === "yes" || kind === "no") target = "wizard";      // the tick and the cross are his answer: next to his head, whoever the giver is
    // "talk": an empty bubble with scribbled lines for words (he tells the hunter the boss is dead, the hunter answers); the wizard's by default
    clearBubble();          // one bubble at a time, whichever canvas the last one was on
    const c = target === "wizard" ? el("overlayCanvas") : state.npc.startsWith("prop_") ? npcCanvas : el("overlayCanvas");
    const unit = ui.charWidth / 32;
    // The bubble is flipped for an NPC on the left, so the picture is drawn flipped as an EMPTY bubble (bubble_quest) and the yes / no
    // mark goes on top the right way round (the old overdraw left the flipped mark peeking out: the mark is not centred in the bubble).
    // A quest bubble (26x22) is the empty bubble with a small scroll of the job's kind on top (img/story/scroll_<kind>, 13x12), drawn upright at x 6, y 2
    // whichever way the bubble faces; yes / no are 26x20 as before.
    const questScroll = kind === "quest" && scroll, bh = questScroll ? 22 : 20;
    withImage("scrollPic", art(`scroll_${questScroll || "plain"}`), (pic) => withImage("bubbleBody", art(questScroll ? "bubble_quest_empty" : "bubble_quest"), (body) => withImage("bubble", art(questScroll ? "bubble_quest_empty" : kind === "talk" ? "bubble_quest" : `bubble_${kind}`), (img) => {
        c.width = c.offsetWidth;
        c.height = c.offsetHeight;
        let [x, y] = target === "wizard" ? [wizardX(), ui.headLevel]
            : state.npc ? npcBox(state.npc) : [ui.squareSide * 6, ui.headLevel];
        if (c === el("overlayCanvas")) y += c.height * (SCENE_ROWS - 64) / SCENE_ROWS;       // that canvas covers the whole scene: the characters' rows are its lower 64
        if (target === "wizard" && ui.facing < 0) x = c.width - x - ui.charWidth;
        const ctx = pixelContext(c), bw = 26 * unit;
        let bx = target === "wizard" ? x + 14 * unit : x - 14 * unit;
        if (target !== "wizard" && ui.facing < 0 && c !== npcCanvas) bx = c.width - bx - bw;
        const mirroredDraw = target !== "wizard" && !(ui.facing < 0 && c !== npcCanvas);
        const flipOnly = mirroredDraw && ui.facing >= 0;       // flipped here, nothing flips it back: the mark must be redrawn upright
        const by = Math.max(0, y - (bh - 6) * unit);
        if (mirroredDraw) { ctx.save(); ctx.translate(bx + bw / 2, 0); ctx.scale(-1, 1); ctx.translate(-(bx + bw / 2), 0); }
        ctx.drawImage(flipOnly ? body : img, bx, by, bw, bh * unit);
        if (mirroredDraw) ctx.restore();
        if (flipOnly && kind != "quest") ctx.drawImage(img, 5, 2, 16, 9, bx + 5 * unit, by + 2 * unit, 16 * unit, 9 * unit);
        if (questScroll) ctx.drawImage(pic, bx + 6 * unit, by + 2 * unit, 13 * unit, 12 * unit);
        if (kind === "talk") {                  // three scribbled lines, upright whichever way the bubble faces
            ctx.fillStyle = "#4a3a2a";
            [[6, 3, 13], [6, 6, 10], [6, 9, 12]].forEach(([lx, ly, lw]) => ctx.fillRect(bx + lx * unit, by + ly * unit, lw * unit, unit));
        }
    })));
}

// Take the quest bubble away. The overlay canvas holds nothing else (the front layer is its CSS background); the props' own canvas
// (npcCanvas) holds only a bubble while a notice board or post stands (those are on backPropCanvas).
function clearBubble() {
    const o = el("overlayCanvas");
    o.getContext("2d").clearRect(0, 0, o.width, o.height);
    if (state.npc && state.npc.startsWith("prop_")) npcCanvas.getContext("2d").clearRect(0, 0, npcCanvas.width, npcCanvas.height);
}

// Remove the enemy (or object) from the right side of the scene.
function clearNPC() {
    clearBubble();
    npcCanvas.getContext("2d").clearRect(0, 0, npcCanvas.width, npcCanvas.height);
    clearFrontProp();
    state.npc = "";
}

// Show the background of the stage the wizard is on.
function showStage() {
    const stage = state.zone.current + state.zone.stage;
    loadBackground(state.towerSeen && arrivalScene[stage] || stage);      // once he has seen the Tower the exterior stage always shows as the gate (the picture itself is only the first-visit look)
}

// The wizard's name in bold, as most console messages start.
function wizardName() {
    return `<b>${state.player.name}</b>`;
}



// Where and how big the enemy or object on the right is drawn, by type (bosses, objects, the
// rest): [x, y, width, height].
function npcBox(npc, squareSideIn = ui.squareSide, headLevelIn = ui.headLevel, charWidthIn = ui.charWidth, charHeightIn = ui.charHeight) {
    //medium size bosses (64x64px)
    if (npc === "arcangel" || npc === "doria" || npc === "midas" || npc === "kkck" || npc === "herbus" || npc === "skeleton" || npc === "medusa" || npc === "lamia" || npc === "greater_naga" || npc === "rainbow" || npc === "rojo") {
        return [squareSideIn * 6, headLevelIn - (ui.objectSize * 0.03515625), charWidthIn * 1.25, charHeightIn * 1.25];
    }
    //big bosses (64x64px)
    if (npc === "bicaptop" || npc === "cuboq" || npc === "etymos" || npc === "fenix" || npc === "goro" || npc === "infraespectro" || npc === "protromus" || npc.match("hydskon") || npc.match("icedra")) {
        return [squareSideIn * 6, headLevelIn - (ui.objectSize * 0.0625), charWidthIn * 1.5, charHeightIn * 1.5];
    }
    //huge bosses (64x96px)
    if (npc.match("mother") || npc.match("guardian")) {
        return [squareSideIn * 6, headLevelIn - (ui.objectSize * 0.113), charWidthIn * 1.33, charHeightIn * 1.9];
    }
    //objects to get (20x20px), where the blink was (ui.findSpot, scene x in sprite px)
    if (npc.match("libro") || npc.match("runa")) {
        const x = ui.findSpot != null ? ui.findSpot * charWidthIn / 32 : squareSideIn * 2;
        return [x, headLevelIn * 1.6, charWidthIn / 3, charHeightIn / 3];
    }
    // a relic lying on the ground (24x16), centred on where he will take it (ui.findSpot, scene x in sprite px)
    if (npc.startsWith("prop_relic_")) {
        const w = charWidthIn * 24 / 32, h = charWidthIn * 16 / 32;
        return [(ui.findSpot + 10) * charWidthIn / 32 - w / 2, headLevelIn * 1.6 + charWidthIn / 3 - h * 0.85, w, h];
    }
    // rare items (32x32 with the object in about 20 px): the same size and ground as a book
    if (npc.startsWith("item_")) {
        const book = charWidthIn / 3, size = book * 32 / 20;
        const x = (ui.findSpot != null ? ui.findSpot * charWidthIn / 32 : squareSideIn * 2) - (size - book) / 2;
        return [x, headLevelIn * 1.6 + book - size * 0.85, size, size];
    }
    // the sleeping bag, laid in front of him where he stopped (ui.bagSpot, scene px)
    if (npc === "sleepingbag" && ui.bagSpot != null) return [ui.bagSpot * charWidthIn / 32, headLevelIn, charWidthIn, charWidthIn];
    // props that stand in the scene: the notice board (32x32) and the wanted posts (24x32 in a 32 square, centred)
    if (npc.startsWith("prop_wanted_post")) return [squareSideIn * 6 + charWidthIn * 4 / 32, headLevelIn - charWidthIn * 4 / 32, charWidthIn * 24 / 32, charWidthIn];     // set 4 px back, out of the wizard's path
    // the notice board stands 6 px back too (BOARD_LIFT), clear of the walk line
    if (npc === "prop_notice_board") return [squareSideIn * 6, headLevelIn - charWidthIn * BOARD_LIFT / 32, charWidthIn, charWidthIn];
    // the desert tent keeper stands 8 px left of the usual spot, clear of the counter art on the right
    if (npc === "jugon_desierto") return [squareSideIn * 6 - charWidthIn * 8 / 32, headLevelIn, charWidthIn, charWidthIn];
    //the remaining (32x32px)
    return [squareSideIn * 6, headLevelIn, charWidthIn, charWidthIn];
}

// Draw the enemy or object on the right, sized by type (npcBox).
function loadNPC(npc, squareSideIn=ui.squareSide, headLevelIn=ui.headLevel, charWidthIn=ui.charWidth, charHeightIn=ui.charHeight) {
    state.npc = npc;
    if (run.simulation) return;
    loop.stop("blink");
    if (npc.startsWith("prop_")) return drawFrontProp(npc, squareSideIn, headLevelIn, charWidthIn, charHeightIn);
    withImage("npc", art(`${npc}`), (img) => {
        if (state.npc != npc) return;               // cleared or replaced while it loaded
        npcCanvas.width = npcCanvas.offsetWidth;    // cleared only when the new image is ready
        npcCanvas.height = npcCanvas.offsetHeight;
        const [x, y, w, h] = npcBox(state.npc, squareSideIn, headLevelIn, charWidthIn, charHeightIn);
        pixelContext(npcCanvas).drawImage(img, x, y, w, h);
    });
}

// A visitor on foot (the shaman rescuer): walks in from the right edge to the usual NPC spot, stops and casts a healing spell
// (green motes rising over the wizard), calls `healed` (he stands up), then walks out right again; `done` after he is gone.
// Stills have no walk strip, so a little bob stands for the steps. Not drawn (simulation, page in the background): the calls are made at once.
// `door` (scene px, the door's centre): he lives there (the shaman's hut, author 2026-12-11): he steps out of that door (fades in), heals from it and goes back in.
const DOOR_FADE = 5;        // frames of 100 ms to step out of the door or back in
function npcVisit(npc, healed, done, door = null) {
    state.npc = npc;
    if (run.simulation || !document.hasFocus()) { healed(); return done(); }
    loop.freezeGame();
    withImage("npc", art(npc), (img) => {
        const unit = ui.charWidth / 32, [spot, y, w, h] = npcBox(npc), W = npcCanvas.width = npcCanvas.offsetWidth;
        npcCanvas.height = npcCanvas.offsetHeight;
        const ctx = pixelContext(npcCanvas), motes = Array.from({ length: 9 }, (_, i) => ({ dx: (i * 7 % 11) * unit * 1.4, t: i * 2 }));
        const flip = !!ui.mirrored != ((ui.facing || 1) < 0);      // the scene is mirrored (CSS) and so may the canvas be: only one of them moves the door
        const atDoor = door != null ? (flip ? 256 - door : door) * unit - w / 2 : null;
        let x = atDoor != null ? atDoor : W, phase = atDoor != null ? "door" : "in", tick = 0;
        const draw = (bob, alpha = 1) => { ctx.clearRect(0, 0, npcCanvas.width, npcCanvas.height); ctx.globalAlpha = alpha; ctx.drawImage(img, x, y - bob, w, h); ctx.globalAlpha = 1; };
        const end = () => { loop.stop("npcVisit"); loop.thawGame(); clearNPC(); done(); };
        loop.every("npcVisit", () => {
            if (state.npc != npc) return end();
            tick++;
            if (phase == "door") { draw(0, Math.min(1, tick / DOOR_FADE)); if (tick >= DOOR_FADE) { phase = "cast"; tick = 0; } }
            else if (phase == "in") { x -= WALK_STEP * unit; if (x <= spot) { x = spot; phase = "cast"; tick = 0; } draw((tick % 2) * unit); }
            else if (phase == "cast") {
                draw(0);
                const wx = wizardX();
                motes.forEach((m) => {
                    const age = (tick + m.t) % 14, a = 1 - age / 14;
                    ctx.fillStyle = `rgba(120, 230, 120, ${a})`;
                    ctx.fillRect(wx + m.dx, ui.headLevel + ui.charWidth - age * unit * 2.2, unit * 2, unit * 2);
                });
                if (tick == 10) healed();
                if (tick >= 20) { phase = atDoor != null ? "back" : "out"; tick = 0; }
            } else if (phase == "back") { draw(0, Math.max(0, 1 - tick / DOOR_FADE)); if (tick >= DOOR_FADE) end(); }
            else { x += WALK_STEP * unit; draw((tick % 2) * unit); if (x >= W) end(); }
        }, 100);
    });
}

// A still character walks onto the scene ("in": from the right edge to his usual NPC spot) or off it ("out": from the spot to the
// right edge, then he is cleared), a little bob for the steps; `done` when he has arrived or gone. Used by the road strangers so
// nobody appears or vanishes. Not drawn (simulation, page in the background): he is simply there or gone.
function npcWalk(npc, way, done) {
    const inward = way == "in";
    if (inward) state.npc = npc;
    if (run.simulation || !document.hasFocus()) { if (!inward) clearNPC(); else loadNPC(npc); return done && done(); }
    loop.freezeGame();
    withImage("npc", art(npc), (img) => {
        const unit = ui.charWidth / 32, [spot, y, w, h] = npcBox(npc), W = npcCanvas.width = npcCanvas.offsetWidth;
        npcCanvas.height = npcCanvas.offsetHeight;
        const ctx = pixelContext(npcCanvas);
        let x = inward ? W : spot, tick = 0;
        const draw = (bob) => { ctx.clearRect(0, 0, npcCanvas.width, npcCanvas.height); ctx.drawImage(img, x, y - bob, w, h); };
        const end = () => { loop.stop("npcWalk"); loop.thawGame(); if (!inward) clearNPC(); if (done) done(); };
        loop.every("npcWalk", () => {
            if (state.npc != npc) return end();
            tick++;
            x += (inward ? -1 : 1) * WALK_STEP * unit;
            if (inward ? x <= spot : x >= W) { x = inward ? spot : W; draw(0); return end(); }
            draw((tick % 2) * unit);
        }, 100);
    });
}

// A still character walks from his spot to a door of the scene (scene px, as STREET_DOORS) and fades away into it (author, 2026-12-12: the guild
// hunter goes back into his hut). Not drawn (simulation, page in the background): he is simply gone.
function npcIntoDoor(npc, door, done) {
    if (run.simulation || !document.hasFocus()) { clearNPC(); return done && done(); }
    loop.freezeGame();
    withImage("npc", art(npc), (img) => {
        const unit = ui.charWidth / 32, [spot, y, w, h] = npcBox(npc), W = npcCanvas.width = npcCanvas.offsetWidth;
        npcCanvas.height = npcCanvas.offsetHeight;
        const ctx = pixelContext(npcCanvas);
        const flip = !!ui.mirrored != ((ui.facing || 1) < 0);      // as npcVisit: only one of the scene and the canvas moves the door
        const atDoor = (flip ? 256 - door : door) * unit - w / 2, dir = atDoor >= spot ? 1 : -1;
        let x = spot, tick = 0, fading = false;
        const draw = (bob, alpha = 1) => { ctx.clearRect(0, 0, npcCanvas.width, npcCanvas.height); ctx.globalAlpha = alpha; ctx.drawImage(img, x, y - bob, w, h); ctx.globalAlpha = 1; };
        const end = () => { loop.stop("npcDoor"); loop.thawGame(); clearNPC(); if (done) done(); };
        loop.every("npcDoor", () => {
            if (state.npc != npc) return end();
            tick++;
            if (!fading) {
                x += dir * WALK_STEP * unit;
                if (dir * (x - atDoor) >= 0) { x = atDoor; fading = true; tick = 0; }
                return draw(fading ? 0 : (tick % 2) * unit);
            }
            draw(0, Math.max(0, 1 - tick / DOOR_FADE));
            if (tick >= DOOR_FADE) end();
        }, 100);
    });
}

// The lost caravaner joins him (events.js meetCaravaner): the stranger walks from his spot across the scene to his place behind the wizard (the left, where the escort is drawn),
// then he is cleared and the escort takes over on the wizard's canvas. Not drawn (simulation, page in the background): he is simply there.
function escortJoin(npc, done) {
    ui.walkDir = 1;
    if (run.simulation || !document.hasFocus()) { clearNPC(); return done && done(); }
    loop.freezeGame();
    withImage("npc", art(npc), (img) => {
        const unit = ui.charWidth / 32, [spot, y, w, h] = npcBox(npc);
        npcCanvas.width = npcCanvas.offsetWidth; npcCanvas.height = npcCanvas.offsetHeight;
        const ctx = pixelContext(npcCanvas), goal = escortSpot(1);
        let x = spot, tick = 0;
        const end = () => { loop.stop("npcWalk"); clearNPC(); loop.thawGame(); if (done) done(); };
        loop.every("npcWalk", () => {
            if (state.npc != npc) return end();
            tick++;
            x -= WALK_STEP * unit;
            ctx.clearRect(0, 0, npcCanvas.width, npcCanvas.height);
            if (x <= goal) return end();
            ctx.drawImage(img, x, y - (tick % 2) * unit, w, h);
        }, 100);
    });
}

// The camp's farewell (events.js campFarewellEV, the end of the defence): the caravaners walk in from the right to the wizard, `onThanks` says what they say (console),
// they stand a moment, then he walks out to the left (the way the camp's scenes are left) and `changeScene` runs as the screen fades; `done` when he is back in.
// The wagons stay in the scene the whole time (it is only changed in the fade). Not drawn (simulation, page in the background): the lines, the change, done.
// night (optional): what happens between the thanks and the walk off (the camp's night: events.js campFarewellEV), called with the step that goes on.
const FAREWELL_STEP = 6;      // sprite px per 100 ms: the caravaners walk up slower than the wizard's walk (author, 2026-12-10: too hurried)
function caravanFarewell(sprites, onThanks, changeScene, done, night = (next) => next()) {
    if (run.simulation || !document.hasFocus()) { onThanks(); return night(() => { changeScene(); if (done) done(); }); }
    clearBubble();
    loop.freezeGame();
    const imgs = sprites.map((n) => { const i = new Image(); i.src = art(n); return i; });
    const go = () => {
        const unit = ui.charWidth / 32, [, y, w, h] = npcBox('stranger_farmer'), W = npcCanvas.width = npcCanvas.offsetWidth;
        npcCanvas.height = npcCanvas.offsetHeight;
        const ctx = pixelContext(npcCanvas), spots = imgs.map((_, i) => ui.charWidth * (2.8 + 1.1 * i));
        const xs = imgs.map((_, i) => W + i * 14 * unit);
        let tick = 0;
        const draw = () => { ctx.clearRect(0, 0, npcCanvas.width, npcCanvas.height); imgs.forEach((img, i) => { if (img.naturalWidth) ctx.drawImage(img, xs[i], y - (xs[i] > spots[i] ? (tick % 2) * unit : 0), w, h); }); };
        loop.every("npcWalk", () => {
            tick++;
            let moving = false;
            xs.forEach((x, i) => { if (x > spots[i]) { xs[i] = Math.max(spots[i], x - FAREWELL_STEP * unit); moving = true; } });
            draw();
            if (moving) return;
            loop.stop("npcWalk");
            loop.thawGame();
            onThanks();
            setTimeout(() => night(() => setTimeout(() => walkLeftThroughScene(() => { clearNPC(); changeScene(); }, done), 3500)), 3500);
        }, 100);
    };
    let left = imgs.length;
    imgs.forEach((i) => { const one = () => { if (--left == 0) go(); }; if (i.complete) one(); else { i.onload = one; i.onerror = one; } });
}

// The guild hunter turns and walks: "out" from his spot to the right edge facing right (then he is cleared), "in" from the left edge to
// his spot facing right, where he turns to face the wizard (drawn as loaded). A still sprite, a little bob for the steps. Not drawn
// (simulation, page in the background): he is simply gone or there.
function npcStroll(npc, way, done, onAhead) {
    const inward = way == "in";
    if (inward) state.npc = npc;
    if (run.simulation || !document.hasFocus()) { if (!inward) clearNPC(); else loadNPC(npc); return done && done(); }
    clearBubble();
    loop.freezeGame();
    withImage("npc", art(npc), (img) => {
        const unit = ui.charWidth / 32, [spot, y, w, h] = npcBox(npc), W = npcCanvas.width = npcCanvas.offsetWidth;
        npcCanvas.height = npcCanvas.offsetHeight;
        const ctx = pixelContext(npcCanvas);
        let x = inward ? -w : spot, tick = 0;
        const draw = (bob, flipped = true) => {
            ctx.clearRect(0, 0, npcCanvas.width, npcCanvas.height);
            ctx.save();
            if (flipped) { ctx.translate(x + w, 0); ctx.scale(-1, 1); ctx.drawImage(img, 0, y - bob, w, h); } else ctx.drawImage(img, x, y - bob, w, h);
            ctx.restore();
        };
        const end = () => { loop.stop("npcStroll"); loop.thawGame(); if (!inward) clearNPC(); if (done) done(); };
        let turned = false;                              // arriving: he has reached his spot and turns to the wizard (a short beat), then done
        draw(0, true);                                   // leaving: he turns to the right on the spot (a short beat), then walks
        // smooth like the wizard's own walk (every screen refresh, same speed), the steps' bob every 100 ms; the clock below moves him if the page is not painting
        let last = performance.now();
        const move = (t, again) => {
            if (!loop.isRunning("npcStroll") || turned) return;
            if (state.npc != npc) return end();
            if (!inward && tick < 4) { last = t; if (again) requestAnimationFrame((n) => move(n, true)); return; }       // leaving: the turn beat
            const dt = Math.min(Math.max(t - last, 0), 100);
            last = t;
            x += WALK_STEP * unit * dt / 100 * loop.getSpeed();
            if (!inward && onAhead && x - spot > 40 * unit) { const go = onAhead; onAhead = null; go(); }       // far enough ahead: the wizard sets off behind him
            if (inward && x >= spot) { x = spot; draw(0, false); turned = true; loop.every("npcStroll", end, 500); return; }       // turned to the wizard, a beat, then he walks in
            if (!inward && x >= W) { x = W; return end(); }
            draw((tick % 2) * unit);
            if (again) requestAnimationFrame((n) => move(n, true));
        };
        loop.every("npcStroll", () => { tick++; if (performance.now() - last > 250) move(performance.now(), false); }, 100);
        requestAnimationFrame((t) => move(t, true));
    });
}

// The guild's trophy walk: the hunter and then the wizard walk out of the hut's main hall to the right, the wall scene loads, the hunter walks in
// to his spot and turns, and the wizard walks in to `stopAt` (an offset: where the plaque will hang).
function walkToWall(bg, npc, stopAt, done) {
    const src = art(bg.toLowerCase());
    imageNow(src);                                      // start loading the wall on the way
    let joined = 0;
    const arrived = () => {
        if (++joined < 2) return;                       // the hunter is gone and the wizard is off the right edge
        clearNPC();
        loadBackground(bg);
        ui.wizardOffset = OFF_LEFT;
        if (!run.simulation) drawWizard();
        let waited = 0;
        const ready = () => {                           // hold on the empty edge until the wall is drawn, so nobody walks in over the old hall
            if (!run.simulation && !imageNow(src) && waited++ < 100) return;
            loop.stop("wallReady");
            npcStroll(npc, "in", () => walkWizardTo(stopAt, done));
        };
        if (run.simulation || imageNow(src)) ready(); else loop.every("wallReady", ready, 50);
    };
    let started = false;
    const wizardGoes = () => { if (started) return; started = true; walkWizardTo(OFF_RIGHT, arrived); };
    npcStroll(npc, "out", arrived, wizardGoes);
    if (run.simulation || !document.hasFocus()) wizardGoes();
}

// Drop loadNPC's draw that is still waiting for its image (an arrival draws the enemy itself;
// otherwise the image could land mid-arrival and show the enemy in its place for a moment).
function cancelNPCDraw() {
    latestDraw.npc = (latestDraw.npc || 0) + 1;
}

// A hydra grows its next head (the artist's strips img/anim_<hydra>_grow<N>.png, from N heads
// to N+1, frames the size of the hydra sprite), drawn where the hydra is.
function playHydraGrow(hydra, fromHeads) {
    if (run.simulation || !document.hasFocus()) return;
    const npc = `${hydra}${fromHeads + 1}`, src = art(`anim_${hydra}_grow${fromHeads}`);
    const frameW = 64, frameH = hydra == "mother" ? 96 : 64;
    let k = 0, waited = 0;
    const next = () => {
        const strip = imageNow(src);
        if (!strip) {                                   // still loading: wait a little, then give up
            if (++waited > 20) { loop.stop("animNPC"); if (state.npc == npc) loadNPC(npc); }
            return;
        }
        if (k >= strip.naturalWidth / frameW || state.npc != npc) {
            loop.stop("animNPC");
            if (state.npc == npc) loadNPC(npc);
            return;
        }
        const [x, y, w, h] = npcBox(npc);
        const ctx = pixelContext(npcCanvas);
        ctx.clearRect(0, 0, npcCanvas.width, npcCanvas.height);
        drawFrame(ctx, strip, k * frameW, 0, frameW, frameH, x, y, w, h);
        k++;
    };
    next();
    loop.every("animNPC", next, 90);
}


// Idle of a friendly NPC, done in code (no art): he breathes, the sprite stretching 3% up from
// his feet and back, every half second, for as long as he is on the scene.
const IDLE_NPCS = new Set();      // the author, 2026-12-05: the Dunes inn's old man no longer breathes; add a sprite name here to give one back
const BREATH = 0.03, BREATH_MS = 500;
function startNpcIdle() {
    if (run.simulation || !IDLE_NPCS.has(state.npc)) return;
    let out = false;
    loop.every("idleNPC", () => {
        if (!IDLE_NPCS.has(state.npc)) return loop.stop("idleNPC");
        out = !out;
        const stretch = out ? BREATH : 0;
        loadNPC(state.npc, ui.squareSide, ui.headLevel - ui.charHeight * stretch, ui.charWidth, ui.charHeight * (1 + stretch));
    }, BREATH_MS);
}

// Make the enemy hop for a few frames (run by the animNPC clock).
function animateNPC() {  


    if (state.npc != ""){
        ui.frameCounter += 1;
        switch (ui.frameCounter) {
        case 1:
            loadNPC(state.npc, ui.squareSide + (ui.jumpSpace / 6));
            break;
        case 2:
            loadNPC(state.npc);
            ui.frameCounter = 0;
            loop.stop("animNPC");
        }
    } else {
        loop.stop("animNPC");   // nobody left to hop (v1 kept this clock running forever)
    }
};



// Add a line at the top of the console, keeping at most MAXLINESINCONSOLE lines.
// Add a line at the top of the console, keeping at most MAXLINESINCONSOLE lines.
const DIVINE_HOLD_MS = 2600;
let holdUntil = 0, held = [], holdTimer = 0;

// Implicit subject: when the line right above was the wizard's too, a routine line drops his name
// ("Hazum sees a shrine." then "Walks on..."). The name stays on the first line, after any other line
// (an enemy, a stranger, a divine touch), after two nameless lines in a row, and on every heavy beat:
// only the routine journey lines in ROUTINE can lose it. No narrative state beyond these two counters.
const ROUTINE = /^ (?:sees (?!a stranger|the notice|a wanted)|finds (?:a|an|another|the same) (?!stranger)|walks on|is (?:searching|exploring)|takes the |opens the |breaks the |leaves the |comes back from the pier|walks out on the pier|has seen enough|feels the call of the road|wants to see other lands|enters a battle|starts a fight|goes on through|crosses the|searches the|follows his errand|keeps (?:his eyes|the hunt|the parcel|an eye|combing)|wanders the|carries the proof|walks to the|enters the|sets out to leave|has left the|left the|is entering the)/;      // the last two lines of words: the quest's exploring lines (quests.js exploreLine) and the leaving, walking and entering of a zone
let lastWasWizard = false, nameless = 0;
function implicitSubject(data) {
    const name = state.player && state.player.name;
    const m = name && String(data).match(/^((?:<(?!b>)[^>]*>)*)<b>([^<]*)<\/b>(.*)$/s);
    if (!m || m[2] !== name) { lastWasWizard = false; nameless = 0; return data; }
    const plain = m[3].replace(/<[^>]*>/g, "");
    if (lastWasWizard && nameless < 2 && ROUTINE.test(plain) && !/<b>/.test(m[3])) {
        nameless++;
        return m[1] + m[3].replace(/^\s*([a-z])/, (w, c) => c.toUpperCase());
    }
    lastWasWizard = true; nameless = 0;
    return data;
}

function print(data, minor = false, release = false, cat = 'journey') {
    setLiveTime();
    if (run.simulation) return;
    if (prefs['line_' + cat] === false) return;
    if (minor && !prefs.fightLines) return;
    if (prefs.readTime && !minor && (cat == 'journey' || cat == 'quests' || cat == 'dreams')) {     // time to read: 55 ms per character (about 220 words a minute) counted from the print, so the next step waits for the whole line; at most 12 s a line
        const chars = String(data).replace(/<[^>]*>/g, '').length;
        if (chars > 40) loop.holdForReading(Math.min(12000, chars * 55));
    }
    if (!release && performance.now() < holdUntil) {
        held.push([data, minor, cat]);
        return;
    }

    const con = el("consoleContent");
    if (cat == 'journey' && !minor) data = implicitSubject(data);

    // The same line again, only the numbers changed (or nothing): the line on top is updated instead of added.
    const key = String(data).replace(/<[^>]*>/g, "").replace(/[0-9]+/g, "#");
    const top = con.querySelector(".cl");
    if (top && key.length > 3 && top.dataset.key === key) {
        top.innerHTML = data;
        top.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 300 });
        return;
    }

    con.insertAdjacentHTML("afterbegin", `<div class="cl" data-key="${key.replace(/"/g, "&quot;")}">${data}</div>`);


    const lines = con.querySelectorAll(".cl");
    if (lines.length > MAXLINESINCONSOLE) lines[lines.length - 1].remove();

    const newLine = lines[0];
    // const h = newLine.offsetHeight;
    const style = getComputedStyle(newLine);
    const h = parseFloat(style.lineHeight) || newLine.offsetHeight;

    // Animate the entire console contents downward.
    con.animate([
        { transform: `translateY(-${h}px)` },
        { transform: "translateY(0)" }
    ], {
        duration: 450,
        easing: "ease-out"
    });

    fitConsole();
}

// The console shows whole lines only: a line that does not fit in the height of the console (it depends on the
// screen and the text size, and a level-up line is taller than a plain one) is hidden instead of cut in half.
function fitConsole() {
    const con = el("console"), content = el("consoleContent"), h = con.clientHeight;
    for (const l of content.querySelectorAll(".cl"))
        l.style.visibility = l.offsetTop + l.offsetHeight <= h + 0.5 ? "" : "hidden";
}
try { new ResizeObserver(fitConsole).observe(el("console")); } catch (e) { /* no observer: fitted at each new line */ }

// A console line with a text effect (css .fx* in index.html: Whisper, Level up, Achievement, Bad, Dream, Loot, Divine):
// the effect plays once as the line appears and the text ends plain. Text stays one size. Settings > Text in the console > Text effects off: plain lines.
function fx(kind, data) { return !prefs.textFx ? data : `<span class="fx fx${kind}">${data}</span>`; }

// A line about the god's own doing (a touch, a nudge): a gold light (the Bless effect); the console waits 2.6 s so it is seen.
function printDivine(data, minor = false) {
    if (run.simulation || prefs.line_divine === false) return;
    print(fx('Bless', data), minor, true, 'divine');
    holdUntil = performance.now() + DIVINE_HOLD_MS;
    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => { holdUntil = 0; const q = held; held = []; q.forEach(([d, m, c]) => print(d, m, false, c)); }, DIVINE_HOLD_MS);
}

// When every kind of console text is off in Settings, a grey note says so (like "No achievements yet").
function consoleNotice() {
    const con = el("console"), old = el("consoleOff"), allOff = CONSOLE_LINES.every(l => prefs['line_' + l.id] === false);
    if (!allOff) { if (old) old.remove(); return; }
    if (old) return;
    con.insertAdjacentHTML("afterbegin", '<div id="consoleOff" style="text-align:center;font-style:italic;color:#7a6a58;margin-top:.5em">No text will show: all the text in the console is off in Settings.</div>');
}
consoleNotice();

// A print function that files its lines under a console category (Settings: Text in the console).
function printIn(cat) { return (data, minor, release, c) => print(data, minor, release, c || cat); }

export {
    cancelWalkOut,
    unstick,
    behindWizard,
    printIn,
    consoleNotice,
    printDivine,
    fx,
    setFacing,
    forgetImages,
    replaceImage,
    wizardTier,
    walkBackThroughScene,
    drawFrame,
    sleepInDark,
    poemInDark,
    dreamStill,
    dreamStillOff,
    enterPlace,
    fadeScene,
    leavePlace,
    walkThroughScene,
    walkLeftThroughScene,
    walkDeadEnd,
    walkVanish,
    clearBubble,
    npcBox,
    npcWalk,
    npcIntoDoor,
    streetDoorX,
    escortJoin,
    caravanFarewell,
    walkToWall,
    cancelNPCDraw,
    looksRandom,
    showBlink,
    walkWizardTo,
    walkAcross,
    playHydraGrow,
    imageNow,
    drawWizardPose,
    playWizardAnim,
    pixelContext,
    withImage,
    whenSceneReady,
    clearNPC,
    showBubble,
    placeDivine,
    clearFrontProp,
    showShrine,
    hideShrine,
    drawWizard,
    showStage,
    wizardName,
    animateNPC,
    loadBackground,
    loadCanvasChar,
    loadNPC,
    npcVisit,
    npcCanvas,
    pjCanvas,
    print,
    updateHeading,
    updateHeartNPC,
};
