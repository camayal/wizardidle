// Wizard Idle v2 - the Feedback page of the help scroll, a third ribbon after Settings and Information
// (the author's idea, 2026-12-11; first at the end of Settings, moved to its own page the same day).
//
// Like the dev notes box (src/dev/notes.js): the player writes a comment, "Capture moment" freezes the
// state of the game as it is now, and "Send" opens GitHub's new-issue page with both already filled in;
// the player checks it and submits it there (a GitHub account is needed). The game holds no token:
// anything in its code can be read by every player.
// The comment and the moment live here, so they survive the page being drawn again.

import { state } from '../state.js';
import { ui, run } from '../runtime.js';
import { zones } from '../data/zones.js';
import { version } from '../game.js';
import { prefs } from '../prefs.js';
import { faithMax } from '../faith.js';
import { beliefLevel } from '../belief.js';
import { el } from './dom.js';

const ISSUE_URL = 'https://github.com/camayal/wizardidle/issues/new';
const MAX_URL = 7500;          // GitHub refuses longer new-issue links (about 8 KB)

let comment = '', moment = null, status = '';

function stamp() {
    const d = new Date(), z = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}`;
}

// What is going on now: the wizard, the place, the screen and the last lines of the console.
function momentText() {
    const p = state.player, zone = zones[state.zone.current];
    const lines = [...document.querySelectorAll('#consoleContent .cl')].slice(0, 8).map((l) => '  ' + l.textContent.replace(/\s+/g, ' ').trim());
    return [
        `Version ${version}, captured ${stamp()}`,
        `Wizard: ${p.name || '?'}, level ${p.lvl}, HP ${Math.floor(p.hp)} / ${Math.floor(p.hpBase)}, gold ${Math.floor(p.gold)}, faith ${Math.floor(p.faith)} / ${Math.floor(faithMax())}`,
        `Belief: ${Math.round(p.belief)} (${beliefLevel()})`,
        `Zone: ${zone ? zone.name : state.zone.current}, stage ${state.zone.stage}, scene ${ui.currentBackGround || '(none)'}${ui.mirrored ? ' (mirrored)' : ''}`,
        `On the scene: ${state.npc || 'nothing'}${run.pause ? ', paused' : ''}`,
        `Screen: ${window.innerWidth} x ${window.innerHeight}, text ${prefs.textSize}${prefs.desktopMode ? ', desktop mode' : ''}`,
        `Browser: ${navigator.userAgent}`,
        'Console (newest first):',
        ...lines,
    ];
}

// The new-issue link; while it is too long the moment loses its last lines, then the comment is cut.
function issueUrl() {
    let text = comment.trim();
    const title = 'Feedback: ' + (text.split('\n')[0].slice(0, 60) || 'from the game');
    const lines = moment ? [...moment] : [];
    for (;;) {
        const body = text + (lines.length ? '\n\n<details><summary>Moment</summary>\n\n```\n' + lines.join('\n') + '\n```\n</details>' : '');
        const url = `${ISSUE_URL}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
        if (url.length <= MAX_URL) return url;
        if (lines.length) lines.pop();
        else text = text.slice(0, Math.floor(text.length * 0.9)) + '…';
    }
}

export function feedbackHtml() {
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    return '<div class="setFeedback"><textarea id="fbText" placeholder="A bug, an idea, a thought...">' + esc(comment) + '</textarea>' +
        (moment ? '<pre id="fbMoment">' + esc(moment.join('\n')) + '</pre>' : '') + '</div>' +
        '<div class="setRow buttons"><button class="setBtn" id="fbCapture">' + (moment ? 'Captured' : 'Capture moment') + '</button>' +
        '<button class="setBtn" id="fbSend">Send</button><button class="setBtn" id="fbClear">Clear</button></div>' +
        '<div class="setFeedbackNote" id="fbStatus">' + (status || 'Send opens GitHub with your note filled in (a GitHub account is needed).') + '</div>';
}

// After the settings page is drawn; redraw() draws it again.
export function wireFeedback(redraw) {
    const box = el('fbText');
    if (!box) return;
    box.oninput = () => { comment = box.value; };
    el('fbCapture').onclick = () => { moment = momentText(); status = 'Moment captured: it stays until Send or Clear.'; redraw(); };
    el('fbClear').onclick = () => { comment = ''; moment = null; status = ''; redraw(); };
    el('fbSend').onclick = () => {
        if (!comment.trim() && !moment) { status = 'Write something first.'; redraw(); return; }
        window.open(issueUrl(), '_blank', 'noopener');
        comment = ''; moment = null;
        status = 'Thank you! Check the GitHub page and press "Create" there.';
        redraw();
    };
}
