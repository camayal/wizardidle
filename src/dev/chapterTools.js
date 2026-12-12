// Wizard Idle - dev tools: the main quest (chapter) tools of the dev panel.
//
// The author said the automated chapter run was not worth it (it skipped missions and mixed up rescuers), so this file only READS the story: the status box,
// the chapter map and the story log. Nothing here changes the game.
import { state } from '../state.js';
import { config } from '../config.js';
import { MAIN_STEPS, FIRST_STEP } from '../data/mainSteps.js';
import { mainStep, mainProgress, mainPath, homeKind, wallsClosed } from '../mainQuest.js';

let ctx = { print: () => {} };
export const init = (c) => { ctx = { ...ctx, ...c }; };
const M = () => state.main || {};

// ------------------------------------------------------------------ the chain

// The ids of the chain from the start to the end along a path (the fork takes `path`).
export function chainOf(path) {
    const out = [];
    let id = FIRST_STEP;
    while (id && !out.includes(id)) {
        out.push(id);
        const n = MAIN_STEPS[id].next;
        id = typeof n === 'object' ? n[path] : n;
    }
    return out;
}
const followedPath = () => mainPath() || ({ greedy: 'A', curious: 'B', pious: 'C' }[(state.quests || {}).persona] || 'B');

// What a step's goal waits for, in words.
export function goalText(s) {
    const p = config.prologue;
    if (s.explore) return `set foot in ${p.zones} zones, fall ${p.falls} times, beat ${p.rares} rares or bosses`;
    if (s.escort) return 'meet the lost stranger on the road (explore), take him, walk him to the camp (Prairie 4)';
    if (s.defend) return `win ${s.defend.waves.length} waves (${s.defend.waves.join(', ')}) in ${s.defend.scene}; a second fall in a wave loses the camp`;
    if (s.hunt) return `kill ${s.hunt.n}${s.hunt.animal ? ' animals' : ''} in ${s.hunt.zones.join(', ')}`;
    if (s.hunter) return 'the guild hunter walks up to him (explore)';
    if (s.fight) return `win the gruaimin fight in ${s.at}`;
    if (s.at) return `stand in ${s.at}`;
    if (s.enter) return `enter ${s.enter}`;
    if (s.shrine) return 'pray at a shrine';
    if (s.wait) return `${config.reopen.events} events pass (then the walls and the shrines reopen)`;
    if (s.forgotten) { const f = config.forgottenShrine, m = M().shrinesMet || 0; return `meet shrines until the forgotten one turns up (${m} met; it may come after ${f.minShrines}, ${Math.round(f.chance * 100)}% then +${Math.round(f.step * 100)}% each)`; }
    if (s.kills) return `${config.rampage.count} more ${s.kills.stat} (in ${config.rampage.zones.join(', ')})`;
    if (s.auto) return 'passes by itself';
    return 'pushed on with the button (no goal)';
}

// ------------------------------------------------------------------ status box and chapter map

const dim = (t, c = '#666') => `<span style="color:${c}">${t}</span>`;
export function statusLines() {
    const s = mainStep(), m = M(), p = mainProgress();
    const flags = Object.keys(m.flags || {}).filter((k) => m.flags[k]);
    const got = Object.keys(m.rescuers || {}).filter((k) => m.rescuers[k]);
    return [
        `Chapter: ${s ? s.chapter : '(chain ended)'}`,
        `Step: ${s ? `${s.id}: ${s.title}` : '-'}`,
        `Path: ${m.path || '(not chosen: Fork 1 not passed)'}   Persona: ${(state.quests || {}).persona || '?'}`,
        `Goal: ${s ? goalText(s) : '-'}`,
        `Progress: ${p ? `${Math.floor(p.have)} / ${p.need}${p.percent ? ' (bar)' : ''}` : 'none'}`,
        `Home: ${homeKind() || 'none'}   Rescuers: ${got.join(', ') || 'none'}`,
        `Flags on: ${flags.join(', ') || 'none'}`,
        `Walls closed (City, Town, Castle, Tower): ${wallsClosed('la_Ciudad') ? 'yes' : 'no'}`,
    ];
}

export function statusHtml() {
    const l = statusLines().map((t) => { const i = t.indexOf(': '); return `<b>${t.slice(0, i)}:</b> ${t.slice(i + 2)}`; });
    return l.join('<br>');
}

// Every step, in chain order, grouped by chapter; the fork's other paths greyed.
export function mapHtml() {
    const cur = M().step, done = M().done || [], followed = followedPath();
    const fork = Object.keys(MAIN_STEPS).find((id) => typeof MAIN_STEPS[id].next === 'object');
    const rows = [];
    const row = (id, grey) => {
        const s = MAIN_STEPS[id];
        const st = id === cur ? 'current' : done.includes(id) ? 'done' : 'ahead';
        const mark = { current: '&#9654;', done: '&#10003;', ahead: '&#9675;' }[st];
        const color = grey ? '#aaa' : st === 'current' ? '#b00' : st === 'done' ? '#3a8a2a' : '#222';
        rows.push({ chapter: s.chapter.replace(/ \(.*\)$/, ''), html: `<div style="color:${color};margin-left:${grey ? 10 : 0}px">${mark} <b>${id}</b> ${s.title}${grey ? ' (other path)' : ''}<br><small style="margin-left:14px">${s.text ? s.text.slice(0, 90) : ''}<br><i style="margin-left:14px">waits for: ${goalText(s)}</i></small></div>` });
    };
    const A = chainOf('A'), B = chainOf('B'), C = chainOf('C');
    const forkAt = A.indexOf(fork);
    const merge = A.find((id, i) => i > forkAt && B.includes(id) && C.includes(id));
    A.slice(0, forkAt + 1).forEach((id) => row(id, false));
    for (const [k, chain] of [['A', A], ['B', B], ['C', C]].sort((a, b) => (b[0] === followed) - (a[0] === followed))) {
        chain.slice(forkAt + 1, chain.indexOf(merge)).forEach((id) => row(id, k !== followed));
    }
    A.slice(A.indexOf(merge)).forEach((id) => row(id, false));
    let html = '', last = '';
    for (const r of rows) { if (r.chapter !== last) { html += `<div class="devSub">${r.chapter}</div>`; last = r.chapter; } html += r.html; }
    return html;
}

// ------------------------------------------------------------------ the story log

const storyLog = [];
const sig = () => { const m = M(); return { step: m.step || '', done: [...(m.done || [])], path: m.path || '', flags: { ...(m.flags || {}) }, home: m.home || '', rescuers: { ...(m.rescuers || {}) },
    props: [...(m.props || [])], marks: (state.marks || []).filter((k) => /^(home_|rescuer_)/.test(k)) }; };
let prev = null;
const slog = (t) => { storyLog.unshift(`${new Date().toTimeString().slice(0, 8)} ${t}`); storyLog.length = Math.min(storyLog.length, 40); ctx.print(`story: ${t}`); };
export const storyLines = (n = 8) => storyLog.slice(0, n);
function watchStory() {
    const now = sig();
    if (!prev) { prev = now; return; }
    now.done.slice(prev.done.length).forEach((id) => slog(`step closed: ${id}`));
    if (now.step !== prev.step && now.step) slog(`step opened: ${now.step} (${MAIN_STEPS[now.step] ? MAIN_STEPS[now.step].title : '?'})`);
    if (now.path !== prev.path) slog(`path chosen: ${now.path || '(cleared)'}`);
    for (const k of new Set([...Object.keys(now.flags), ...Object.keys(prev.flags)])) if (!!now.flags[k] !== !!prev.flags[k]) slog(`flag ${k}: ${now.flags[k] ? 'on' : 'off'}`);
    if (now.home !== prev.home) slog(`home made: ${now.home || '(none)'}`);
    for (const k of Object.keys(now.rescuers)) if (now.rescuers[k] && !prev.rescuers[k]) slog(`rescuer unlocked: ${k}`);
    now.props.filter((k) => !prev.props.includes(k)).forEach((k) => slog(`picture shown: ${k}`));
    prev.props.filter((k) => !now.props.includes(k)).forEach((k) => slog(`picture hidden: ${k}`));
    now.marks.filter((k) => !prev.marks.includes(k)).forEach((k) => slog(`map mark: ${k}`));
    prev = now;
}

export function wire() {
    setInterval(watchStory, 300);
}
