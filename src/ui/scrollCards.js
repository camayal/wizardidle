// Wizard Idle - the two small scrolls that open over the main scrolls, so every page looks the same:
//
//  - the SECONDARY scroll (secondaryScrollHtml): the big card with a picture, a title and a text. It explains
//    something the wizard has (a quest, an inventory item, a tomb in the cemetery). Tapping it closes it.
//  - the ALERT scroll (alertScroll): the small parchment note with a line or two, to ask "are you sure?"
//    (the Kill button, forgetting a secret quest).
//
// New pages that explain something use the secondary scroll; confirmations use the alert scroll.

import { ui } from '../runtime.js';
import { art } from '../media.js';

// The secondary scroll: sprite is an art name, text may hold <br>. close 'close' is the default (the main scroll's
// click handler in scrolls.js closes it and redraws); a page that handles its own clicks passes 'local'.
export function secondaryScrollHtml({ sprite, title, text }, close = 'close') {
    return `<div class='questCard' data-card='${close}'><div class='questFrame' style="background-image:url(${art('quest_scroll_frame')})">` +
        `<img src='${art(sprite)}'/><b>${title}</b><span>${text}</span></div></div>`;
}

// The alert scroll: a small parchment note (the tomb note art), width px wide, absolutely placed by place (css),
// one line per entry of lines. Callers give it the class 'alertNote' so a second press can find and remove it.
export function alertScroll(lines, width, place) {
    const note = document.createElement('div');
    const height = width * 72 / 112;
    note.className = 'alertNote';
    note.style.cssText = `position:absolute; ${place}; width:${width}px; height:${height}px; ` +
        `box-sizing:border-box; padding:${height * 13 / 72}px ${width * 10 / 112}px; z-index:2; cursor:pointer; overflow:hidden; ` +
        `display:flex; flex-direction:column; justify-content:center; text-align:center; ` +
        `font-size:${ui.em * 0.8}px; line-height:${ui.em * 0.95}px; color:#462808; ` +
        `background:url('${art('tomb_note')}') center / 100% 100% no-repeat; image-rendering:pixelated`;
    note.innerHTML = lines.map((l) => `<div>${l}</div>`).join('');
    const img = new Image();
    img.onerror = () => { note.style.backgroundColor = '#e9d3a1'; };      // plain parchment until it's drawn
    img.src = art('tomb_note');
    return note;
}
