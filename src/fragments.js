// Wizard Idle - the six fragments of Etymos (docs/plans/ETYMOS.md, the author's answers of 2026-12-08).
// Etymos was never one being: a prison holding six elemental fragments. Killing the boss breaks it (once per wizard, state.fragments.broken);
// from then on he is gone from the boss pool and the six turn up as rare enemies, each in its own region, and can be met again after a kill.
// Air roams every region that is not another fragment's home. They live in the bestiary's Secrets list (ui/bestiary.js).
import { state } from './state.js';
import { config } from './config.js';
import { stats } from './stats.js';
import { YesOrNot } from './utils.js';
import { logro } from './achievements.js';

export const FRAGMENTS = ['air', 'fire', 'poison', 'water', 'ice', 'gold'];
// Where each one lives (water and ice and the rest by element; gold is divine power and stays in the clouds).
export const FRAGMENT_HOME = { fire: 'el_Desierto', poison: 'el_Pantano', water: 'la_Playa', ice: 'la_Tundra', gold: 'el_Heidan' };
export const FRAGMENT_LINE = 'The boss was never one being. It was a prison containing six elemental fragments. Defeating it releases them back into the world.';
export const isFragment = (sprite) => /^fragment_/.test(sprite || '');
const fr = () => (state.fragments = state.fragments || { broken: false, killed: [] });

export const etymosBroken = () => !!fr().broken;
// Which fragments can turn up in this region.
export function fragmentsHere(zone = state.zone.current) {
    const homes = Object.values(FRAGMENT_HOME);
    return FRAGMENTS.filter((f) => f === 'air' ? !homes.includes(zone) : FRAGMENT_HOME[f] === zone);
}
// The fragment for this fight, or '' (a normal fight): only after the break, by chance.
export function pickFragment() {
    if (!fr().broken || !YesOrNot(config.balance.pFragment, 0)) return '';
    const here = fragmentsHere();
    return here.length ? `fragment_${here[Math.floor(Math.random() * here.length)]}` : '';
}
// Etymos fell: the prison breaks. Returns true the first time (the caller prints the line and plays the break).
export function breakEtymos() {
    if (fr().broken) return false;
    fr().broken = true;
    stats.count('etymos.broken');
    stats.first('etymos.firstBreak');
    logro.set(logro.logro_etymosbreak);
    return true;
}
// A fragment fell. Returns true when it was the sixth different one this life.
export function fragmentKilled(sprite) {
    const f = sprite.replace('fragment_', '');
    stats.count(`fragment.killed.${f}`);
    stats.count('fragment.killed');
    logro.set(logro[`logro_fragment_${f}`]);
    if (!fr().killed.includes(f)) fr().killed.push(f);
    const all = FRAGMENTS.every((x) => fr().killed.includes(x));
    if (all) { logro.set(logro.logro_fragments); stats.first('fragment.all'); }
    return all;
}
