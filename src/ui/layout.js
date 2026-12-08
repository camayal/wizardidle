// Wizard Idle v2 - Screen layout: sizes everything from the window size, in portrait or landscape.
// Code from v1 (hand-written by Carlos Alonso Maya Lastra), split into modules in phase 3.

import { headLevelShare } from '../data/connectors.js';
import { state } from '../state.js';
import { fight, ui } from '../runtime.js';
import { drawWizard, drawWizardPose, loadNPC, placeDivine } from './render.js';
import { el } from './dom.js';
import { art } from '../media.js';
import { SCENE_ROWS } from '../data/sceneRows.js';
import { chosenTextScale, browserTextScale, heightScale, prefs } from '../prefs.js';

//seg





 

 


 
  

/*
 * v1 developer helper (only reachable from the disabled console): listed every
 * decoded localStorage entry. Not functional in v2; safe to delete later.
 *
 * function list(){
 *     scrollOpen()
 *     var txt = "";
 *     for (var i = 0; i < localStorage.length; i++){
 *         txt += hx(localStorage.key(i)) + " = " + hx(localStorage.getItem(localStorage.key(i))) + "<br>"
 *     }
 *     el("innerTextScroll").style.display = "block";
 *     el('innerTextScroll').innerHTML=txt;
 *     el("btnClose").style.top = objectSize * 0.13 + "px";
 * }
 */

//convert secs to string 
 

///////////////////////////////////////////////////////// 
// ██╗      █████╗ ██╗   ██╗ ██████╗ ██╗   ██╗████████╗//
// ██║     ██╔══██╗╚██╗ ██╔╝██╔═══██╗██║   ██║╚══██╔══╝//
// ██║     ███████║ ╚████╔╝ ██║   ██║██║   ██║   ██║   //
// ██║     ██╔══██║  ╚██╔╝  ██║   ██║██║   ██║   ██║   //
// ███████╗██║  ██║   ██║   ╚██████╔╝╚██████╔╝   ██║   //
// ╚══════╝╚═╝  ╚═╝   ╚═╝    ╚═════╝  ╚═════╝    ╚═╝   //
///////////////////////////////////////////////////////// 
//Layout

// Size and place everything for the current window (portrait, or landscape on phones/tablets).
function responsiveLayout() {
    const land = isLandscapeMobile();
    const spec = land ? landscapeSpec() : null;
    ui.objectSize = spec ? spec.s : defineObjectSize();
    ui.em = getEM();
    ui.headLevel = ui.objectSize * headLevelShare(ui.currentBackGround);      // row 28 of 256; row 24 in the connector scenes
    ui.charWidth = ui.charHeight = ui.squareSide = ui.objectSize * 0.125;//64;
    
    //update the icons to avoid bug big icons when start the game in landscape
    ui.goldIcon = `<img class='imgInConsole' height='${ui.em}' src='${art(`gold`)}'/> `;
    ui.spiritIcon = `<img class='imgInConsole' height='${ui.em}' src='${art(`spirit`)}'/> `;
    ui.attackIcon = `<img class='imgInConsole' height='${ui.em}' src='${art(`attack`)}'/> `;
    ui.healIcon = `<img class='imgInConsole' height='${ui.em}' src='${art(`heal`)}'/> `;

    let x, i;
    if (!!document.getElementsByClassName("imgInConsole")[0]){
    x = document.getElementsByClassName("imgInConsole");
    
    for (i = 0; i < x.length; i++) {
        x[i].style.height = `${ui.em}px`;
        x[i].style.width = `${ui.em}px`;
    }
    }

    if (!!document.getElementsByClassName("imgInConsoleSpecial")[0]){
        x = document.getElementsByClassName("imgInConsoleSpecial");
        
        for (i = 0; i < x.length; i++) {
            x[i].style.height = `${ui.em * 1.5}px`;
            x[i].style.width = `${ui.em * 1.5}px`;
        }
        }

    if (!!document.getElementsByClassName("specialTextInConsole")[0]){
    x = document.getElementsByClassName("specialTextInConsole");
    
    for (i = 0; i < x.length; i++) {
        x[i].style.fontSize = `${ui.em * 1.5}px`;
        x[i].style.lineHeight = `${ui.em *1.5}px`;
    }
    }
        
    if (land) {
        if (spec.mode === 'portrait') {
            layoutPortrait();
        } else {
            layoutLandscapeMobile(spec.mode === 'hud-console');
        }
    } else {
        layoutPortrait();
    }

     //load chars if was ok to redraw
    if (state.npc) {
        loadNPC(state.npc);
    }
    if(!state.firstUse){drawWizard();}
    if (fight.pjDead){drawWizardPose("fallen");
};
    

};


let centerMain;
let centerLauncher;
// Snap a scene width (256 art pixels) down to a whole multiple of physical screen pixels so sprites stay sharp.
function snapScene(raw) {
    const dpr = window.devicePixelRatio || 1;
    const step = 256 / dpr;
    return raw >= step ? Math.floor(raw / step) * step : raw;
}

function isLandscapeMobile() {
    const orientation = screen.msOrientation || (screen.orientation || screen.mozOrientation || {}).type || "";
    const landscape = orientation ? orientation.includes("landscape") : window.innerWidth > window.innerHeight;
    return landscape && detectmob();
}

function hasWideScrollColumn() {
    const W = window.innerWidth, H = window.innerHeight, s = ui.objectSize;
    const columnsWidth = s * (1.0625 + 0.08 + 1.075);
    return !isLandscapeMobile() && W > H && W >= columnsWidth + s * 0.1;
}

// Use spare landscape height for the console first; switch to the full toolbar when it can show ten lines.
function landscapeSpec() {
    const W = window.innerWidth, H = window.innerHeight;
    const rows = SCENE_ROWS;
    const marcoFactor = (rows + 16) / 256;
    const scale = browserTextScale() * chosenTextScale();
    const sFit = Math.min(W / 1.0625, H / marcoFactor);
    const s1 = snapScene(sFit);
    const lineHeight = 1.2 * 0.04 * s1 * scale;
    const consoleInset = 0.8 * 0.04 * s1 * scale;
    const consoleGap = 4 * s1 / 256;
    const consoleTextHeight = Math.max(0, H - s1 * marcoFactor - consoleGap) * 0.94 - consoleInset;
    const consoleLines = Math.max(0, consoleTextHeight) / lineHeight;
    if (consoleLines >= 10) {
        const tallExtra = (SCENE_ROWS - 64) / 256;
        const toolbarButton = 0.09375;
        const headingFactor = 0.02 + toolbarButton * 1.04 + toolbarButton;
        const consoleTextFactor = (10 * lineHeight + consoleInset) / s1 / 0.94;
        const denom = 1.2 * (0.25 + tallExtra + headingFactor) + consoleTextFactor;
        const s3 = snapScene(Math.min(W * 0.9, H / denom));
        if (s3 >= s1 * 0.6) return { mode: 'portrait', s: s3 };
    }
    return { mode: consoleLines >= 1 ? 'hud-console' : 'hud', s: s1 };
}

// Base size of the game square: half the window height on desktop, 90% of the width on portrait phones,
// or fitted to the window in mobile/tablet landscape.
function defineObjectSize() {
    if (isLandscapeMobile()) return landscapeSpec().s;
    if (!detectmob()) {
        ui.objectSize = window.innerHeight / 2;//better adaptation 
    } else {
        ui.objectSize = window.innerWidth * 0.9;
    }
    ;return ui.objectSize;
}


// Use the device user agent as a mobile-layout hint unless desktop mode is enabled.
function detectmob() { 
 if (prefs.desktopMode) return false;
 if( navigator.userAgent.match(/Android/i)
 || navigator.userAgent.match(/webOS/i)
 || navigator.userAgent.match(/iPhone/i)
 || navigator.userAgent.match(/iPad/i)
 || navigator.userAgent.match(/iPod/i)
 || navigator.userAgent.match(/BlackBerry/i)
 || navigator.userAgent.match(/Windows Phone/i)
 ){
    return true;
  }
 else {
    return false;
  }
}


// Base font size, proportional to the game square.
// The text scale is the product of three things: the screen height (tall phones), the browser's own
// text size and the choice made in the settings scroll.
function textScale(){
    return heightScale(window.innerWidth, window.innerHeight, detectmob()) * browserTextScale() * chosenTextScale();
}

function getEM(){
    ui.em = ui.objectSize * 0.04 * textScale();
    return ui.em;
}



// Set inline styles on one element; numbers are written as pixels.
// The touch spots of the god: the wizard's and the enemy's usual 32 x 32 sprite squares (x 32 and 192 of the 256 wide scene),
// and the middle between them. Their height follows the walk line (render.placeDivine).
function divineSpots(s, sceneLeft) {
    const u = s * 0.125, left = Number(sceneLeft);
    setStyles("pjDivineBtn", { width: u, height: u, left: left + u });
    setStyles("centerDivineBtn", { width: u * 4, height: s * 0.25, left: left + u * 2 });
    setStyles("npcDivineBtn", { width: u, height: u, left: left + u * 6 });
    placeDivine();
}

const UNITLESS_CSS = new Set(["zIndex", "opacity", "fontWeight", "flex", "zoom"]);

function setStyles(id, styles) {
    const style = el(id).style;
    for (const [property, value] of Object.entries(styles)) {
        style[property] = typeof value === "number" && !UNITLESS_CSS.has(property) ? `${value}px` : value;
    }
}

// The same styles on several elements.
function setEach(ids, styles) {
    for (const id of ids) setStyles(id, styles);
}

const CANVASES = ["esceneCanvas", "propsCanvas", "backPropCanvas", "pjCanvas", "npcCanvas", "spellCanvas", "overlayCanvas", "hotspotLayer"];
const TOOLBAR = ["btn1", "btn2", "btn3", "btn4", "btn5", "btn6"];
const HEADING_ICONS = ["hpIcon", "goldIcon", "spiritIcon"];
let toolbarDrawerOpen = false;

function setToolbarDrawerOpen(open) {
    toolbarDrawerOpen = Boolean(open && isLandscapeMobile() && !ui.scrollCurrentContent);
    const toggle = el("toolbarToggle");
    toggle.setAttribute("aria-expanded", String(toolbarDrawerOpen));
    toggle.textContent = "...";
    if (isLandscapeMobile()) {
        setStyles("mainButtons", { display: toolbarDrawerOpen ? "block" : "none" });
        setEach(TOOLBAR, { display: toolbarDrawerOpen ? "block" : "none" });
    }
}

function toggleToolbarDrawer() {
    setToolbarDrawerOpen(!toolbarDrawerOpen);
}

function closeToolbarDrawer() {
    setToolbarDrawerOpen(false);
}

// The XP bar on its dark plate with gilt rules, the indicators below it (the artist's option D).
// u is one art pixel on screen. The plate's gold rules (4 rows on top, 2 below, caps 8 wide)
// keep their size and its dark middle stretches, so the plate can be as tall as the text needs.
// The bar is 10 high (caps 8 wide, the track 4 in from each end), 3 below the plate's top; the
// indicators take the 12 rows under it, in text as big as before.
function layoutXPPlate(top, width, u) {
    // The faith candle: on top of the plate, right aligned, 20 art pixels tall at most (14 wide); the name stops before it.
    const candleH = Math.max(0, Math.min(20 * u, top)), candleW = candleH * 14 / 20;
    setStyles("faithCandle", { display: candleH > 4 ? "block" : "none", left: width - candleW, top: top - candleH, width: candleW, height: candleH });
    setStyles("pjName", { width: Math.max(0, Math.min(parseFloat(el("pjName").style.width) || width, width - candleW - 2 * u)) });
    setStyles("xpPlate", { left: 0, top, width, height: 28 * u, borderImageWidth: `${4 * u}px ${8 * u}px ${2 * u}px` });
    setStyles("XPprogressBar", { display: "block", left: 4 * u, top: top + 3 * u, width: width - 8 * u, height: 10 * u, borderImageWidth: `0 ${8 * u}px` });
    setStyles("xpTrack", { left: 4 * u, right: 4 * u });
    setStyles("xpFill", { backgroundSize: `${8 * u}px ${10 * u}px` });
    setStyles("indicadores", { left: 8 * u, top: top + 14 * u, width: width - 16 * u, height: 12 * u, fontSize: 11 * u, lineHeight: `${12 * u}px`,
        display: "flex", alignItems: "center", justifyContent: "space-between" });
    setEach(HEADING_ICONS, { height: 11 * u, width: 11 * u });
    setStyles("statusIcons", { left: 2 * u, top: top + 29 * u, width: width - 4 * u, height: 20 * u });      // 20x20 status icons just under the plate
}

// The map is wider than the game square in landscape scrolls, and its labels follow the scroll's text scale.
function layoutMap() {
    const scroll = el("scrollText");
    const width = parseFloat(scroll.style.width);
    const em = parseFloat(scroll.style.fontSize);
    setStyles("zoneMap", { fontSize: em * 2.5 });
    setStyles("zoneName", { fontSize: em * 1.4, width, left: 0 });      // the author, 2026-12-06: the map name larger
    setStyles("backMapa", { width, left: 0, top: width * 0.1 });
    setStyles("pjMapa", { width: width * 0.044 });      // 11 pixels of the 250 px map
    if (ui.scrollCurrentContent == "map") document.dispatchEvent(new Event("wizardidle:maprefresh"));
}

// Layout for desktop and phones held upright: heading, scene, then the console.
// Everything is proportional to ui.objectSize (s); the console fills the remaining height.
function layoutPortrait(){
    const s = ui.objectSize, em = ui.em, W = window.innerWidth, H = window.innerHeight;
    const sideScroll = hasWideScrollColumn();
    if (sideScroll) ui.sceneOnTop = true;
    else if (ui.scrollCurrentContent) ui.sceneOnTop = false;
    setToolbarDrawerOpen(false);
    setStyles("toolbarToggle", { display: "none", left: "", top: "", width: "", height: "", fontSize: "", lineHeight: "", padding: "", alignItems: "", justifyContent: "", background: "", border: "", color: "", textShadow: "", cursor: "", touchAction: "" });
    setStyles("mainButtons", { display: "block", position: "", right: "", top: "", width: "", height: "", boxSizing: "", padding: "", background: "", border: "", zIndex: "", pointerEvents: "" });
    const button = s * 0.09375;                      // the launcher's font unit
    // toolbar: on tall phones the buttons grow and sit closer, the name plate gives up the width
    const kb = heightScale(W, H, detectmob());
    const tb = button * kb, step = tb * 1.04;        // button size and the distance between buttons
    const tbLeft = s * 1.04 - step * 3 + (step - tb), tbTop = s * 0.01;

    if (state.firstUse) {
        setStyles("nubes", { display: "none" });
        setStyles("launcher", { display: "block" });
    } else {
        setStyles("launcher", { display: "none" });
        setStyles("main", { display: "block" });
    }

    // sizes everything else depends on
    // tall phones: the XP plate (bar, HP, gold, spirit) drops under the buttons and takes the full width,
    // so its text can grow with them; otherwise it sits beside the buttons as always
    const tall = kb > 1.02;
    const plateW = tall ? tbLeft - s * 0.04 : Math.min(s * 0.7, tbLeft - s * 0.04);
    const plateU = tall ? Math.min(s * 0.0042 * kb, plateW / 150) : s * 0.0042;
    const plateTop = tall ? tbTop + step + (tb - 28 * plateU) / 2 : s * 0.092;
    const headingH = Math.max(tall ? 0 : s * 0.21, tbTop * 2 + step + tb);
    const marcoBase = s * 0.3125;                    // the frame of a regular scene; offsets inside it stay proportional to this
    const extra = s * (SCENE_ROWS - 64) / 256;       // a double-height scene: 64 more art rows on top
    const marcoH = marcoBase + extra;
    const sceneH = s * 0.25;                         // the characters' canvases always cover the lower 64 rows
    const backConsoleH = H - parseInt(sceneH + extra) * 1.2 - parseInt(headingH) * 1.2;
    const fullScroll = isLandscapeMobile() || sideScroll;
    const scrollH = sideScroll ? H * 0.96 : fullScroll ? H * 0.9 : H - (s * 0.25 + extra) * 1.5;
    const sceneLeft = parseInt(marcoBase) * 0.1;
    const pjBtnW = s * 0.325, centerBtnW = s * 0.35;
    const startBtnW = (button * 1.90625) * 1.5;
    const gameWidth = s * 1.0625, scrollColumnGap = s * 0.08;
    const columnsWidth = gameWidth + scrollColumnGap + s * 1.075;
    const mainLeft = sideScroll && ui.scrollCurrentContent
        ? (W - columnsWidth) / 2
        : (W - gameWidth) / 2;

    // heading (restore any HUD overlay styles from phone landscape)
    setStyles("heading", { height: headingH, left: "", top: "", width: "", background: "", zIndex: "", pointerEvents: "" });
    setStyles("pjName", { fontSize: button * (tall ? kb : 1), width: Math.min(s * 0.7, tbLeft - s * 0.04), left: "", top: "", height: "", lineHeight: "", color: "", textShadow: "" });
    setStyles("xpPlate", { display: "block" });
    setStyles("indicadores", { color: "", textShadow: "" });
    layoutXPPlate(plateTop, plateW, plateU);
    setEach(TOOLBAR, { display: "block", width: tb });
    setEach(["btn1", "btn4"], { left: tbLeft });
    setEach(["btn2", "btn5"], { left: tbLeft + step });
    setEach(["btn3", "btn6"], { left: tbLeft + step * 2 });
    setEach(["btn1", "btn2", "btn3"], { top: tbTop });
    setEach(["btn4", "btn5", "btn6"], { top: tbTop + step });

    // game area, scene and console
    setStyles("main", { width: s, height: H, left: mainLeft, top: H * 0.005 });
    setStyles("marco", { left: 0, width: s * 1.0625, height: marcoH, backgroundImage: `url('${art("frame")}')` });
    setEach(CANVASES, { width: s, height: sceneH, left: sceneLeft });
    setStyles("esceneCanvas", { height: sceneH + extra });
    setStyles("spellCanvas", { height: sceneH + extra, marginTop: -extra });
    setStyles("overlayCanvas", { height: sceneH + extra, marginTop: -extra });       // front layers are scene sized (256 x 96)       // the spells may reach the top of a tall scene (the Wrath strike)
    divineSpots(s, sceneLeft);
    const backW = s + (s * 0.075), borderPx = 16 * backW / 320;
    setStyles("console", { display: "block", fontSize: em, width: s, height: parseInt(backConsoleH) * 0.94, left: s * 0.03 });
    setStyles("backConsole", { display: "block", width: backW, height: backConsoleH, left: (s * -0.01), borderImageWidth: `${borderPx}px` });
    setStyles("statusText", { display: "block", fontSize: em * 2, left: s });

    // vertical order: scene above the console, or below it while a scroll is open
    if (ui.sceneOnTop) {
        setStyles("marco", { top: parseInt(headingH) + parseInt(headingH) * 0.1 });
        const sceneTop = parseInt(headingH) + (parseInt(marcoBase) * 0.165);
        setEach([...CANVASES, 'centerDivineBtn'], { top: sceneTop + extra });
        setStyles("esceneCanvas", { top: sceneTop });
        setStyles("console", { top: parseInt(headingH) + parseInt(marcoH) + (parseInt(marcoBase) * 0.2) });
        setStyles("backConsole", { top: parseInt(headingH) + parseInt(marcoH) + (parseInt(marcoBase) * 0.1) });
        setStyles("statusText", { top: parseInt(headingH) + parseInt(marcoH) + (parseInt(marcoBase) * 0.2) + (parseInt(backConsoleH) * 0.925) });
    } else {
        setStyles("console", { top: parseInt(headingH) + parseInt(headingH) * 0.2 });
        setStyles("backConsole", { top: headingH });
        setStyles("marco", { top: parseInt(headingH) + parseInt(backConsoleH) });
        const sceneTop = parseInt(headingH) + parseInt(backConsoleH) + (parseInt(marcoBase) * 0.1);
        setEach([...CANVASES, 'centerDivineBtn'], { top: sceneTop + extra });
        setStyles("esceneCanvas", { top: sceneTop });
        setStyles("statusText", { top: parseInt(headingH) + (parseInt(backConsoleH) * 0.925) });
    }
    placeDivine();

    // name screen
    setStyles("launcher", { width: s / 0.9, height: H, left: (W / 2) - ((s / 0.9) / 2) });
    setStyles("fondoLauncher", { width: s / 0.9, height: H, left: 0, top: 0 });
    setStyles("title1", { fontSize: button * 2.5, left: s * 0.16, top: H * 0.1 });
    setStyles("title2", { fontSize: button * 1.5, left: s * 0.7, top: H * 0.20 });
    setStyles("labelInputName", { fontSize: button * 0.5, width: s * 1.085, left: s * 0.03, top: H * 0.45 });
    setStyles("inputName", { fontSize: button * 1.5, width: s * 1.085, top: H * 0.5 });
    setStyles("startBtn", { width: startBtnW, height: button * 1.5, left: ((s * 1.085 - parseInt(startBtnW)) / 2), top: H * 0.7 });
    setStyles("footer", { fontSize: button * 0.6, left: s * 0.1, top: H * 0.9 });

    // scroll and map
    const scrollTop = fullScroll ? H * 0.02 : s * 0.02;
    const scrollTextTop = fullScroll ? H * 0.06 : s * 0.065;
    const scrollLeft = sideScroll && ui.scrollCurrentContent
        ? mainLeft + gameWidth + scrollColumnGap
        : (W / 2) - (s * 1.0625 / 2);
    setStyles("scroll", { width: s, left: scrollLeft, top: scrollTop });
    setEach(["scrollBackCenter", "scrollBackUp", "scrollBackDown"], { width: s + (s * 0.075), left: (s * -0.01) });
    setEach(["scrollBackCenter", "scrollBackUp"], { top: scrollTop });
    setStyles("scrollText", { fontSize: em, margin: em / 2, width: s, height: scrollH, left: s * 0.03, top: scrollTextTop });
    const closeTop = sideScroll
        ? scrollTop + el("scrollBackUp").getBoundingClientRect().height + 2
        : scrollTextTop;
    setStyles("btnClose", { width: tb, left: tbLeft + step * 2, top: closeTop });
    if (parseInt(el("scrollBackCenter").style.minHeight) > 0) {     // the scroll is open: resize it too
        setStyles("scrollBackCenter", { minHeight: scrollH * 0.97 });
        setStyles("scrollText", { minHeight: scrollH * 0.92 });
        setStyles("scrollBackDown", { top: scrollTop + scrollH * 0.97 });
    }
    layoutMap();
    document.dispatchEvent(new Event("wizardidle:layout"));    // e.g. the stats scroll tab fits itself again
}


// Layout for phones held sideways: the scene fills the height, with a compact HUD overlay along its top edge
// (no console, no toolbar, no XP bar). Any scroll that opens (a story chapter) covers the screen.
function layoutLandscapeMobile(showConsole = false){
    const s = ui.objectSize, em = ui.em, W = window.innerWidth, H = window.innerHeight;

    if (state.firstUse) {
        setStyles("launcher", { display: "none" });
        setStyles("main", { display: "none" });
        setStyles("nubes", { display: "block", width: W, height: H, left: 0, top: 0 });
        return;
    }
    setStyles("launcher", { display: "none" });
    setStyles("nubes", { display: "none" });
    setStyles("main", { display: "block" });

    const rows = SCENE_ROWS;
    const u = s / 256, border = 8 * u;
    const marcoW = s * 1.0625, marcoH = (rows + 16) * u;
    const marcoTop = 0;
    const mainTop = showConsole ? 0 : Math.max(0, Math.round((H - marcoH) / 2));      // no console below the scene: centre it vertically (the console modes fill the height)
    const sceneLeft = border, esceneTop = marcoTop + border;
    const extra = (SCENE_ROWS - 64) * u;
    const sceneH = s * 0.25;
    const consoleGap = Math.round(4 * u);
    const consoleTop = marcoH + consoleGap;
    const consoleH = Math.max(0, H - consoleTop);
    const consoleInset = em * 0.8;
    const backW = s + s * 0.075, borderPx = 16 * backW / 320;
    const consoleVisible = showConsole && !ui.scrollCurrentContent;

    // The full-size toolbar and XP plate stay hidden in HUD mode; the console uses spare height below the scene.
    setEach(["console", "backConsole"], { display: consoleVisible ? "block" : "none" });
    setEach(["xpPlate", "XPprogressBar", "statusText", ...TOOLBAR], { display: "none" });

    // scene framed and centred
    setStyles("main", { width: marcoW, height: H - mainTop, left: (W - marcoW) / 2, top: mainTop });
    setStyles("marco", { left: 0, top: marcoTop, width: marcoW, height: marcoH, backgroundImage: `url('${art("frame")}')` });
    setEach(CANVASES, { width: s, height: sceneH, left: sceneLeft, top: esceneTop + extra });
    setStyles("esceneCanvas", { height: sceneH + extra, top: esceneTop });
    setStyles("spellCanvas", { height: sceneH + extra, marginTop: -extra });
    setStyles("overlayCanvas", { height: sceneH + extra, marginTop: -extra });       // front layers are scene sized (256 x 96)
    if (consoleVisible) {
        setStyles("console", { fontSize: em, width: s, height: Math.max(0, consoleH * 0.94 - consoleInset), left: s * 0.03, top: consoleTop + consoleInset });
        setStyles("backConsole", { width: backW, height: consoleH, left: s * -0.01, top: consoleTop, borderImageWidth: `${borderPx}px` });
    }
    divineSpots(s, sceneLeft);
    setStyles("centerDivineBtn", { top: esceneTop + extra });
    placeDivine();

    // compact semi-transparent HUD strip along the top edge of the scene: candle, small name, level, HP, gold, faith
    const hudH = Math.max(20, Math.round(15 * u));
    const pad = Math.round(4 * u);
    const fontPx = Math.max(9, Math.round(9.375 * u * ui.em / (s * 0.04)));
    const candleH = Math.max(12, Math.round(hudH * 0.85)), candleW = candleH * 14 / 20;
    setStyles("heading", { left: sceneLeft, top: esceneTop, width: s, height: hudH, background: "rgba(12, 8, 6, 0.55)", zIndex: 40, pointerEvents: "none" });
    setStyles("faithCandle", { display: "block", left: pad, top: (hudH - candleH) / 2, width: candleW, height: candleH });
    setStyles("pjName", { left: pad + candleW + pad, top: 0, width: s * 0.28, height: hudH, fontSize: fontPx, lineHeight: hudH, color: "#f5ebd6", textShadow: "1px 1px 0 #000" });
    const toggleW = Math.max(42, Math.round(hudH * 1.35));
    setStyles("indicadores", { left: s * 0.34, top: 0, width: s * 0.66 - pad - toggleW, height: hudH, fontSize: fontPx, lineHeight: hudH,
        display: "flex", alignItems: "center", justifyContent: "space-between", color: "#f5ebd6", textShadow: "1px 1px 0 #000" });
    setEach(HEADING_ICONS, { height: fontPx, width: fontPx });
    setStyles("statusIcons", { left: pad, top: hudH + 2, width: s - 2 * pad, height: Math.max(14, Math.round(hudH * 1.2)) });

    const drawerButton = s * 0.09375 * heightScale(W, H, detectmob());
    const drawerGap = Math.max(2, Math.round(drawerButton * 0.14));
    const drawerPad = Math.max(4, Math.round(drawerButton * 0.18));
    const drawerW = drawerButton * 3 + drawerGap * 2 + drawerPad * 2;
    const drawerH = drawerButton * 2 + drawerGap + drawerPad * 2;
    setStyles("toolbarToggle", { display: ui.scrollCurrentContent ? "none" : "flex", left: s - toggleW, top: 0, width: toggleW, height: hudH, fontSize: fontPx, lineHeight: hudH,
        padding: 0, alignItems: "center", justifyContent: "center", background: "transparent", border: 0, color: "#f5ebd6", textShadow: "1px 1px 0 #000", cursor: "pointer", touchAction: "manipulation", pointerEvents: "auto", zIndex: 42 });
    setStyles("mainButtons", { position: "absolute", right: 0, top: hudH + 2, width: drawerW, height: drawerH, boxSizing: "border-box", padding: drawerPad,
        background: "rgba(12, 8, 6, 0.78)", border: "1px solid rgba(255, 240, 170, 0.5)", zIndex: 42, pointerEvents: "auto" });
    setEach(TOOLBAR, { width: drawerButton });
    setEach(["btn1", "btn4"], { left: drawerPad });
    setEach(["btn2", "btn5"], { left: drawerPad + drawerButton + drawerGap });
    setEach(["btn3", "btn6"], { left: drawerPad + (drawerButton + drawerGap) * 2 });
    setEach(["btn1", "btn2", "btn3"], { top: drawerPad });
    setEach(["btn4", "btn5", "btn6"], { top: drawerPad + drawerButton + drawerGap });
    setToolbarDrawerOpen(toolbarDrawerOpen);

    // scroll (e.g. a story chapter): covers the screen
    const scrollS = Math.min(W * 0.9, H * 1.35);
    const scrollH = H * 0.9;
    const scrollEm = Math.max(12, Math.min(em, H * 0.048));
    setStyles("scroll", { width: scrollS, left: (W - scrollS * 1.0625) / 2, top: H * 0.02 });
    setEach(["scrollBackCenter", "scrollBackUp", "scrollBackDown"], { width: scrollS * 1.075, left: scrollS * -0.01 });
    setEach(["scrollBackCenter", "scrollBackUp"], { top: H * 0.02 });
    setStyles("scrollText", { fontSize: scrollEm, margin: scrollEm / 2, width: scrollS, height: scrollH, left: scrollS * 0.03, top: H * 0.05 });
    setStyles("btnClose", { width: Math.min(s * 0.08, H * 0.12), left: scrollS * 0.92, top: H * 0.05 });
    if (parseInt(el("scrollBackCenter").style.minHeight) > 0) {     // the scroll is open: resize it too
        setStyles("scrollBackCenter", { minHeight: scrollH * 0.97 });
        setStyles("scrollText", { minHeight: scrollH * 0.92 });
        setStyles("scrollBackDown", { top: H * 0.02 + scrollH * 0.97 });
    }
    layoutMap();
    document.dispatchEvent(new Event("wizardidle:layout"));    // e.g. the stats scroll tab fits itself again
}

export {
    closeToolbarDrawer,
    defineObjectSize,
    detectmob,
    getEM,
    hasWideScrollColumn,
    isLandscapeMobile,
    landscapeSpec,
    layoutPortrait,
    responsiveLayout,
    toggleToolbarDrawer,
};
