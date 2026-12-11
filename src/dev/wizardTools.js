// Wizard Idle - dev tools: the wizard's own numbers (level, HP, faith, belief, gold, personality), each changed through the game's own functions
// (addXP for levels, faithChange for faith, belief.js for belief). Section of the dev panel (src/dev/tests.js).
import { state } from '../state.js';
import { addXP, setLevelValues } from '../wizard.js';
import { faithChange, faithMax } from '../faith.js';
import { beliefLevel, setBeliefDev } from '../belief.js';
import { qs } from '../quests.js';
import { mainPath } from '../mainQuest.js';
import { drawWizard, updateHeading } from '../ui/render.js';

let say = () => {};
export const init = (print) => { say = print; };
const P = () => state.player;
const refresh = () => { updateHeading(); drawWizard(); };

// Going up goes through addXP, one level at a time, so the level message, the chapters and everything gated by level fire. Going down has no game path:
// the level and its values are set and XP restarts at the level's start.
export function setLevel(target) {
    target = Math.max(1, Math.min(250, Math.floor(target)));
    if (target < P().lvl) {
        P().lvl = target; setLevelValues(); P().xp = P().xpPast; refresh();
        return say(`level set down to ${target} (no game path down: XP restarts at the level's start)`);
    }
    let guard = 0;
    while (P().lvl < target && guard++ < 300) {
        P().xp = P().xpNext - P().xpPerEnemy * 0.01;       // just short, so the next XP gained levels up
        addXP(1);
    }
    refresh();
    say(`level ${P().lvl} (through addXP)`);
}

export function setHp(share) {
    P().hp = share === 'one' ? 1 : Math.max(1, Math.floor(P().hpBase * share));
    updateHeading();
    say(share === 'one' ? 'HP 1: he falls at the next blow' : `HP ${Math.floor(P().hp)} / ${Math.floor(P().hpBase)}`);
}

export const setFaith = (value) => { const now = P().faith; faithChange(value - now, 'dev'); updateHeading(); say(`faith ${Math.floor(P().faith)} / ${Math.floor(faithMax())}`); };
export const addFaith = (d) => { faithChange(d, 'dev'); updateHeading(); say(`faith ${Math.floor(P().faith)} / ${Math.floor(faithMax())}`); };
export function setBelief(v) {
    if (!setBeliefDev(v)) return say('belief is locked by the story (beliefLost)');
    say(`belief ${Math.round(P().belief)}, ${beliefLevel()}`);
}
export const setGold = (v) => { P().gold = Math.max(0, v); updateHeading(); say(`gold ${Math.floor(P().gold)}`); };
export const addGold = (d) => setGold(P().gold + d);
export function setPersona(name) {
    qs().persona = name;
    say(`personality ${name}${mainPath() ? ` (Fork 1 is already passed: path ${mainPath()} stays)` : ''}`);
}

export function html() {
    return `<div class="row"><label>Level <input type="number" data-w="lvl" min="1" max="250" value="1"></label>
            <button data-act="lvlSet">Set</button><button data-act="lvlUp">+1</button><button data-act="lvlDown">-1</button></div>
        <div class="row">HP <button data-act="hpFull">Full</button><button data-act="hpHalf">Half</button><button data-act="hpOne" title="falls at the next blow">1 HP</button></div>
        <div class="row"><label>Faith <input type="number" data-w="faith" value="0"></label><button data-act="faithSet">Set</button>
            <button data-act="faithM">-</button><button data-act="faithP">+</button> <span class="muted" data-w="faithInfo" style="display:inline-block;min-width:9em"></span></div>
        <div class="row slide"><label>Belief</label><input type="range" data-w="belief" min="-100" max="100" step="1" value="0"><span data-w="beliefInfo" class="muted" style="display:inline-block;min-width:9em"></span></div>
        <div class="row"><label>Gold <input type="number" data-w="gold" value="0"></label><button data-act="goldSet">Set</button><button data-act="goldAdd">Add</button></div>
        <div class="row">Personality <select data-w="persona"><option>greedy</option><option>curious</option><option>pious</option></select>
            <span class="muted" data-w="personaInfo" style="display:inline-block;min-width:9em"></span></div>`;
}

export function wire(root) {
    const q = (n) => root.querySelector(`[data-w="${n}"]`);
    const num = (n) => Number(q(n).value) || 0;
    const belief = q('belief'), persona = q('persona');
    belief.oninput = () => setBelief(Number(belief.value));
    persona.onchange = () => setPersona(persona.value);
    const acts = {
        lvlSet: () => setLevel(num('lvl')), lvlUp: () => setLevel(P().lvl + 1), lvlDown: () => setLevel(P().lvl - 1),
        hpFull: () => setHp(1), hpHalf: () => setHp(0.5), hpOne: () => setHp('one'),
        faithSet: () => setFaith(num('faith')), faithM: () => addFaith(-Math.max(1, Math.abs(num('faith')) || 10)), faithP: () => addFaith(Math.max(1, Math.abs(num('faith')) || 10)),
        goldSet: () => setGold(num('gold')), goldAdd: () => addGold(num('gold')),
    };
    // the fields follow the game unless being typed in
    const sync = () => {
        const active = document.activeElement;
        q('faithInfo').textContent = `${Math.floor(P().faith)} / ${Math.floor(faithMax())}`;
        q('beliefInfo').textContent = `${Math.round(P().belief)} ${beliefLevel()}${P().beliefLost ? ' (locked)' : ''}`;
        q('personaInfo').textContent = mainPath() ? `Fork 1 passed: path ${mainPath()}` : 'decides Fork 1';
        if (active !== belief) belief.value = Math.round(P().belief);
        if (active !== persona) persona.value = qs().persona;
        if (active !== q('lvl')) q('lvl').value = P().lvl;
    };
    sync();
    setInterval(sync, 1000);
    return acts;
}
