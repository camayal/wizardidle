// Wizard Idle - the tower pan: the camera starts on the foot of the Tower and climbs the whole
// picture (img/places/la_torre/la_torre_full.png, 256 x 352), while the console tells what the
// place means to him. Used the first time a wizard comes to the Tower (once per wizard, `state.towerSeen`);
// meant to be reused when he goes back for Midas: call playTowerPan({ lines, onDone }) with other lines. onDone(restore) must call restore() once the pan picture can go (e.g. at the dark of a fade).
import { art } from '../media.js';
import { el } from './dom.js';
import { run } from '../runtime.js';
import { state } from '../state.js';
import { stats } from '../stats.js';
import * as loop from '../loop.js';
import { print, wizardName } from './render.js';

const HIDDEN = ["propsCanvas", "backPropCanvas", "pjCanvas", "npcCanvas", "spellCanvas", "overlayCanvas", "hotspotLayer"];
const PAN_MS = 7000;        // the climb
const HOLD_MS = 2500;       // the camera rests on the top, the last line is read

// The first arrival: his old home, the exile, the cold welcome he can expect.
export const ARRIVAL_LINES = [
    () => `${wizardName()} stops at the foot of the Tower. It was his home once.`,
    () => "Seven floors of stone climb into the sky. He studied behind those windows, he was named an apprentice in that hall.",
    () => "Then he was cast out of it. He will not be welcome here: the doors, the mages and the stairs remember.",
];

// First arrival of this wizard in the Tower, and the pan can be seen (not in a simulation or a hidden tab).
export function towerFirstArrival() {
    return state.zone.current == "la_Torre" && !state.towerSeen && !run.simulation && document.hasFocus();
}

export function playTowerPan({ lines = ARRIVAL_LINES, onDone } = {}) {
    state.towerSeen = true;
    stats.count("explore.towerPans");
    stats.first("first.towerHome");
    const scene = el("esceneCanvas"), saved = { bg: scene.style.background, transform: scene.style.transform };
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    loop.freezeGame();
    for (const id of HIDDEN) if (el(id)) el(id).style.visibility = "hidden";
    const img = new Image();
    const restore = () => {
        scene.style.transition = "";
        scene.style.background = saved.bg;
        scene.style.transform = saved.transform;
        for (const id of HIDDEN) if (el(id)) el(id).style.visibility = "";
    };
    const done = () => {
        loop.thawGame();
        if (onDone) onDone(restore);      // onDone calls restore() when it changes the scene (so a fade can hide the swap); without onDone it restores here
        else restore();
    };
    img.onerror = done;                  // no picture: skip the pan, the story goes on
    img.onload = () => {
        scene.style.transform = "";
        scene.style.transition = "none";
        scene.style.background = `url('${art("la_torre_full")}') no-repeat 0 100% / 100% auto #000`;
        void scene.offsetWidth;          // the starting position is set before the climb
        print(lines[0]());
        later(() => {
            scene.style.transition = `background-position ${PAN_MS}ms ease-in-out`;
            scene.style.backgroundPosition = "0 0";
            if (lines[1]) print(lines[1]());
            later(() => { if (lines[2]) print(lines[2]()); }, PAN_MS * 0.7);
            later(done, PAN_MS + HOLD_MS);
        }, 1500);
    };
    img.src = art("la_torre_full");
}
