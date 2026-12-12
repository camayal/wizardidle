// Wizard Idle - the gruaimin (Chapter I, Path B; author, 2026-12-11, plan in docs/dev-notes.md): a tiny Forest animal that is really a pack.
// One shows and bites; the hidden ones bite with it, so each of its hits is `left` bites (12 the first time), each config.gruaimin.damage of a normal hit.
// Killing the one he sees scatters the others (they drop from the trees and run off); each later meeting in the Forest (Path B only) is one fewer,
// until one is left: that one does not fight, it follows him home and lives in the old shelter (homes.js draws it in the interior).
// State: state.main.gruaimin = { left, pet }. Art: img/enemies/gruaimin/gruaimin1.png, fx_bite_small, proof_gruaimin, gruaimin_pet.
import { config } from './config.js';
import { state } from './state.js';
import { stats } from './stats.js';
import { logro } from './achievements.js';
import { completeStep, mainPath, mainStep } from './mainQuest.js';
import { printIn, wizardName } from './ui/render.js';
import { playScatter } from './ui/gruaiminFx.js';

const print = printIn('fight');
export const GRUAIMIN = 'gruaimin1';
const main = () => state.main || (state.main = { path: '', flags: {} });
export const pack = () => main().gruaimin || (main().gruaimin = { left: config.gruaimin.pack, pet: false });
export const shelterPet = () => !!(state.main && state.main.gruaimin && state.main.gruaimin.pet);

// The guild hunter of Path B: one of the two, kept per wizard.
export const hunterSprite = () => main().hunter || (main().hunter = Math.random() < 0.5 ? 'cazador_a' : 'cazador_b');

// How many bite with the one he sees (setUpEnemy sets fight.bites from it).
export const biteCount = () => pack().left;

// Chapter I: the step `gruaimin` (data/mainSteps.js). Each time he walks into its scene the next event is the gruaimin's fight (once per arrival, author:
// "he tries again each time he walks back in"; after a loss he rests and roams as usual, and the quest steering brings him back). quests.js onStep arms it.
let lastHere = '', armed = false;
export function armOnStep(here) {
    const s = mainStep();
    if (s && s.fight && here === s.at && here !== lastHere) armed = true;
    lastHere = here;
}
export function gruaiminDue(here) {
    const s = mainStep();
    if (!armed || !s || !s.fight || here !== s.at) return false;
    armed = false;
    return true;
}
// After Chapter I (Path B only), in the Forest: now and then the next fight is one of the scattered ones (getEnemy, combat.js).
export function gruaiminRoams() {
    const g = state.main && state.main.gruaimin;
    if (mainPath() !== 'B' || !g || g.left >= config.gruaimin.pack || g.left <= 1) return false;
    if (!(main().done || []).includes('proof')) return false;      // only once Path B's Chapter I is over
    return state.zone.current === 'el_Bosque' && Math.random() < config.gruaimin.pRoam;
}
// The last one left meets him on a walk in the Forest (events.js exploreEV): no fight, it follows him home.
export function petDue() {
    const g = state.main && state.main.gruaimin;
    return mainPath() === 'B' && !!g && g.left === 1 && !g.pet && (main().done || []).includes('proof') && state.zone.current === 'el_Bosque' && Math.random() < config.gruaimin.pPet;
}
export function adoptPet() {
    pack().pet = true;
    stats.first('gruaimin.pet');
    logro.set(logro.logro_gruaimin_pet);
}

// The gruaimin he saw is dead (combat.js defeatEnemy, after the rewards): the others drop from the trees and run off to the right; `next` goes on.
export function gruaiminDown(next) {
    const g = pack(), runners = Math.max(0, g.left - 1), first = g.left >= config.gruaimin.pack;
    g.left = Math.max(1, g.left - 1);
    stats.count('gruaimin.kills');
    stats.min('gruaimin.left', g.left);
    const name = wizardName();
    if (first) {
        logro.set(logro.logro_gruaimin_many);
        print(`<i>The gruaimin falls, and the trees come alive: ${runners} more drop from the branches and scatter into the Forest. Not one, but many, and all of them were biting.</i>`);
    } else if (runners > 1) print(`<i>${runners} gruaimins drop from the branches and run.</i>`);
    else print(`<i>A single gruaimin drops from the branches and runs. It is the last one.</i>`);
    if (g.left === 1) logro.set(logro.logro_gruaimin_last);
    playScatter(runners, () => {
        const s = mainStep();
        if (s && s.fight) {      // Chapter I: the proof for the hunter, then he looks for somewhere to rest (the shelter is the next scene)
            main().ingredients = [{ name: 'Gruaimin fur for the hunter', sprite: 'proof_gruaimin' }];
            print(`<i>${name} takes a tuft of fur for the hunter. He is tired, so tired, and walks on looking for somewhere to rest.</i>`);
            completeStep();
        }
        next();
    });
}

// He falls to it (combat.js wizardFalls): `struck` says whether he hit it even once.
export function gruaiminWon(struck) {
    stats.count('gruaimin.falls');
    lastHere = '';      // the next time he walks into its scene (even straight back from where he got up) the fight is armed again
    if (!struck) logro.set(logro.logro_gruaimin_ouch);
}

