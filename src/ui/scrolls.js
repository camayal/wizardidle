// Wizard Idle v2 - The parchment scroll and its pages: stats, achievements, help, kill, and the map bubble.
// Code from v1 (hand-written by Carlos Alonso Maya Lastra), split into modules in phase 3.

import { places, zones } from '../data/zones.js';
import { roundNumbertoLetter, secsToHours } from '../utils.js';
import { state, world, exportSaveText, importSaveText } from '../state.js';
import { run, ui } from '../runtime.js';
import * as loop from '../loop.js';
import { version } from '../game.js';
import { achievementList, countLogros, hasOthers, othersList } from '../achievements.js';
import { playSound } from '../audio.js';
import { hasWideScrollColumn, isLandscapeMobile, responsiveLayout } from './layout.js';
import { prefs, CONSOLE_LINES, DEFAULTS, TEXT_SIZES, VOLUMES, setTextSize, setSound, setVolume, setWake, setFlag, buzz, resetPrefs, canVibrate, canWake, volumeScale } from '../prefs.js';
import { realKill } from './menu.js';
import { el } from './dom.js';
import { consoleNotice, loadBackground } from './render.js';
import { SCENE_ROWS } from '../data/sceneRows.js';
import { stats } from '../stats.js';
import { characterPageHtml, faithPageHtml, inventoryPageHtml, questLogPageHtml, questsPageHtml, statsPageHtml } from './statsPages.js';
import { chaptersPageHtml, pickChapter } from '../story.js';
import { objective, objectivePoint, questAreaZone, questCardHtml, questNamesPlace, questPath, godDrop, godMove, godOrder, isSecretAt } from '../quests.js';
import { pushStep } from '../mainQuest.js';
import { DEV } from '../config.js';
import { walkWay } from '../mapWalk.js';
import { bestiaryPageHtml, paintInkStains } from './bestiary.js';
import { cemeteryPageHtml, paintCemetery } from './cemetery.js';
import { alertScroll } from './scrollCards.js';
import { art } from '../media.js';
import { connectorSceneInfo } from '../data/connectors.js';
import { pointSpot } from '../travelGraph.js';
import { resolveMark } from '../mapMarks.js';
import { fillingSpot } from '../fillingScenes.js';
import { ROOM_AT, floorOfLayer } from '../data/towerFloors.js';
import { castleFloorOfLayer } from '../data/castleFloors.js';
import { showTowerPile, openTowerPile, towerPileClosed, tappedBuilding } from './towerMap.js';
import { areas } from '../data/areas.js';
import { feedbackHtml, wireFeedback } from './feedback.js';

let scrollIDContent;
let scrollClosing = false;
let afterScrollClose;


// Stats page helpers

// A stats counter formatted for the stats page, or 0 if it never happened.
function counterText(name){
    const value = stats.get(name);
    return value ? roundNumbertoLetter(value) : 0;
}





// When the scroll has finished closing: hide its content and put the scene back on top.
function hideScrollContent(){
    loop.stop("stats");
    el("scrollBackDown").style.opacity = 0;
    el("scrollBackUp").style.opacity = 0;
    el("mapa").style.display = "none"
    el("innerTextScroll").style.display = "none"
    el('innerTextScroll').innerHTML='';
    ui.pageHtml = '';
    ui.itemInfo = null;      // an inventory card left open does not catch another scroll's card close
    delete el("scrollText").dataset.page;
    el("scroll").style.zIndex = 0;
    el("scrollBackCenter").removeEventListener("transitionend", hideScrollContent)
	
	
	//switch positions scene and console
	ui.sceneOnTop = true;
	responsiveLayout()
	scrollClosing = false;
	const reopen = afterScrollClose;
	afterScrollClose = null;
	if (reopen) reopen();
}
  
// Close the scroll with its animation.
function scrollClose(onClosed){
	if (scrollClosing) {
	    if (onClosed) afterScrollClose = onClosed;
	    return;
	}
	scrollClosing = true;
	afterScrollClose = onClosed;
    ui.scrollCurrentContent = "";
    document.body.classList.remove("storyOpen");
    placeScrollTabs(null);
    playSound("scroll");
    el("btnClose").style.display = "none";
	el("scrollBackCenter").removeEventListener("transitionend", showCloseButton);
    el("btnClose").style.top = `${ui.objectSize * 0.065}px`;
    const content = el("scrollText");
    const scrollBack = el("scrollBackCenter");
    const sbd =  el("scrollBackDown");

    scrollBack.style.minHeight = `${0}px`;
    content.style.minHeight = `${0}px`;
    sbd.style.top = `${ui.objectSize * 0.02}px`;

    //crate a event that listen the css transition, and after that remove the listener in hideScrollContent
    scrollBack.addEventListener("transitionend", hideScrollContent);
	
  }

function isScrollClosing(){
    return scrollClosing;
}

// Show the close button once the scroll has finished opening.
function showCloseButton(){
    el("btnClose").style.display = "block";
    el("scrollBackCenter").removeEventListener("transitionend", showCloseButton)
}

// Open the scroll for a page ("stats", "help", ...) with its animation.
function scrollOpen(currentContent,height = (window.innerHeight - (ui.objectSize * 0.25 + ui.objectSize * (SCENE_ROWS - 64) / 256) * 1.5)){
    ui.scrollCurrentContent = currentContent;
    document.body.classList.toggle("storyOpen", currentContent === "history");      // a story scroll: no menu buttons until it is closed (index.html css)
    playSound("scroll");
    const content = el("scrollText");
    content.dataset.page = currentContent;   // lets the CSS style one page (the faith border)
    const scrollBack = el("scrollBackCenter");

    if (hasWideScrollColumn()){
        height = window.innerHeight * 0.96;
    } else if (isLandscapeMobile()){
        height = window.innerHeight * 0.9;
    }

    el("scrollBackUp").style.opacity = 1;
    const sbd =  el("scrollBackDown");
    sbd.style.top = `${ui.objectSize * 0.02}px`;
    sbd.style.opacity = 1;


    el("scroll").style.zIndex = 150;
    scrollBack.style.minHeight = `${height * 0.97}px`;
    content.style.minHeight = `${height * 0.92}px`;
    sbd.style.top = `${(parseFloat(scrollBack.style.top) || 0) + height * 0.97}px`;      // the lower roll hangs from the paper's bottom edge (the paper starts at the scroll's own top offset)

    scrollBack.addEventListener("transitionend", showCloseButton);
    placeScrollTabs(currentContent);
	
		//switch positions scene and console
	ui.sceneOnTop = false;
	responsiveLayout()
  }


// Which map picture shows a zone (docs/plans/MAPS.md): el_Heidan is aboveground, the mine, the cave and
// the volcano are underground, everything else is ground.
function mapLayerFor(zone){
    if (zone == "el_Heidan") return "mapaboveground";
    if (zone == "la_Mina" || zone == "la_Cueva" || zone == "el_Volcan") return "mapaunderground";
    return "mapa";
}

// The three map pages (the map scroll's ribbons, top to bottom of the world) and their pictures.
const MAP_PAGES = { above: "mapaboveground", ground: "mapa", underground: "mapaunderground" };
const AREA_PAGE = { above: "above", ground: "ground", under: "underground" };

// The map page that shows a zone.
function mapPageFor(zone){
    return Object.keys(MAP_PAGES).find((page) => MAP_PAGES[page] == mapLayerFor(zone));
}

// The quest's way ahead on the open map page: its route, a region polygon when available, or an X for a precise target.
const LAYER_PAGE = { ground: "ground", under: "underground", above: "above" };
function questAreasFor(zone) {
    if (!zone) return [];
    const prefix = `${zone}_`.toLowerCase();
    return areas.filter((area) => typeof area.name === 'string' && area.name.toLowerCase().startsWith(prefix)
        && area.name.toLowerCase().endsWith('_zone') && Array.isArray(area.points) && area.points.length >= 3);
}
function roundedAreaPath(points) {
    const corners = points.map((point, index) => {
        const previous = points[(index + points.length - 1) % points.length];
        const next = points[(index + 1) % points.length];
        const incoming = Math.hypot(point[0] - previous[0], point[1] - previous[1]);
        const outgoing = Math.hypot(next[0] - point[0], next[1] - point[1]);
        const cut = Math.min(0.018, incoming / 2, outgoing / 2);
        const start = incoming
            ? [point[0] + (previous[0] - point[0]) * cut / incoming, point[1] + (previous[1] - point[1]) * cut / incoming]
            : point;
        const end = outgoing
            ? [point[0] + (next[0] - point[0]) * cut / outgoing, point[1] + (next[1] - point[1]) * cut / outgoing]
            : point;
        return { point, start, end };
    });
    const fmt = ([x, y]) => `${x.toFixed(5)},${y.toFixed(5)}`;
    const curve = corners.map(({ point, end }, index) => {
        const next = corners[(index + 1) % corners.length];
        return `Q ${fmt(point)} ${fmt(end)}${index < corners.length - 1 ? ` L ${fmt(next.start)}` : ""}`;
    }).join(" ");
    return `M ${fmt(corners[0].start)} ${curve} Z`;
}
// The wizard is out of the map (a secret altar, a statue, the healer's hideout): the map shows no marker and no quest route either.
const offTheMap = () => { const bg = String(ui.currentBackGround); return bg.startsWith("curanderobg") || /_altar|_estatua/.test(bg); };
// Centripetal Catmull-Rom (alpha 0.5) through the route's nodes, sampled into points: passes through every node,
// no loops or overshoot on uneven spacing, so the dotted way curves smoothly from node to node.
const SMOOTH_ROUTE = false;      // off for testing: the red dotted line is straight between nodes again (true = Catmull-Rom curve)
function smoothRoute(pts, steps = 10){
    if (pts.length < 3) return pts;
    const d = (a, b) => Math.max(Math.hypot(b.x - a.x, b.y - a.y) ** 0.5, 1e-6);
    const out = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
        const p1 = pts[i], p2 = pts[i + 1];
        const p0 = pts[i - 1] || { x: 2 * p1.x - p2.x, y: 2 * p1.y - p2.y };
        const p3 = pts[i + 2] || { x: 2 * p2.x - p1.x, y: 2 * p2.y - p1.y };
        const t1 = d(p0, p1), t2 = t1 + d(p1, p2), t3 = t2 + d(p2, p3);
        const lerp = (a, b, ta, tb, t) => ({ x: (a.x * (tb - t) + b.x * (t - ta)) / (tb - ta), y: (a.y * (tb - t) + b.y * (t - ta)) / (tb - ta) });
        for (let s = 1; s <= steps; s++) {
            const t = t1 + (t2 - t1) * s / steps;
            const a1 = lerp(p0, p1, 0, t1, t), a2 = lerp(p1, p2, t1, t2, t), a3 = lerp(p2, p3, t2, t3, t);
            const b1 = lerp(a1, a2, 0, t2, t), b2 = lerp(a2, a3, t1, t3, t);
            out.push(lerp(b1, b2, t1, t2, t));
        }
    }
    return out;
}
// A run of the route with the way between each two of its points kept on walkable ground (src/mapWalk.js), as points in fractions of the map.
function walkRun(run) {
    const out = [run[0]];
    for (let i = 1; i < run.length; i++) {
        const a = run[i - 1], b = run[i];
        for (const p of walkWay(a.layer, a.x * 250, a.y * 250, b.x * 250, b.y * 250).slice(1)) out.push({ layer: a.layer, x: p.x / 250, y: p.y / 250 });
    }
    return out;
}
let keptRoute = null;
// The wizard's own objective (the god's hint, the story's pull) is a blue X drawn in ink, no art needed.
function blueX(page) {
    const ob = objectivePoint();
    if (!ob || LAYER_PAGE[ob.layer] != page) return "";
    const r = 0.011, x = ob.x, y = ob.y;
    return `<path d="M${x - r},${y - r} L${x + r},${y + r} M${x + r},${y - r} L${x - r},${y + r}" stroke="#2a5db0" stroke-width="0.006" stroke-linecap="round" fill="none"/>`;
}
function drawQuestPath(page){
    let svg = el("questPath");
    if (!svg) {
        svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.id = "questPath";
        svg.style.cssText = "position:absolute; pointer-events:none; z-index:2";
        el("mapZoomInner").appendChild(svg);
    }
    // Walking through filling or connector scenes the state already names the next stage, so a fresh route would lose its first leg
    // while the marker is still on it: keep the line drawn from the last stage he arrived at (same goal) until the next stage is reached.
    let path = offTheMap() ? null : questPath(), fromKept = false;
    const bg = ui.currentBackGround, walking = !!(fillingSpot(bg) || connectorSceneInfo(bg));
    if (path && walking && keptRoute && keptRoute.length > 1) {
        const a = keptRoute[keptRoute.length - 1], b = path[path.length - 1];
        if (a.layer == b.layer && a.x == b.x && a.y == b.y) { path = keptRoute; fromKept = true; }
    }
    // in a filling or connector scene the line starts at the wizard himself, not at the stage behind him or the one ahead
    const info = connectorSceneInfo(bg), spot = walking && ((info && pointSpot(info.point)) || fillingSpot(bg));
    if (path && spot) path = [{ layer: spot.layer, x: spot.x, y: spot.y }, ...(fromKept ? path.slice(1) : path)];
    if (path && !walking) keptRoute = path;
    const img = el("backMapa"), w = img.offsetWidth || parseFloat(img.style.width), h = img.offsetHeight || w;
    if (!w) { svg.innerHTML = ""; return; }
    Object.assign(svg.style, { left: `${img.offsetLeft}px`, top: `${img.offsetTop}px`, width: `${w}px`, height: `${h}px` });
    svg.setAttribute("viewBox", `0 0 1 ${h / w}`);
    if (!path) { svg.innerHTML = blueX(page); return; }
    // the way is cut at every jump (a mouth, stairs, a portal): one run of line before it, one after, so nothing is drawn across the gap
    const runs = [];
    for (const p of path) {
        if (!runs.length || p.jump) runs.push([]);
        runs[runs.length - 1].push(p);
    }
    let html = "";
    const zoneAreas = questAreasFor(questAreaZone());
    for (const area of zoneAreas) {
        if (AREA_PAGE[area.map] !== page) continue;
        html += `<path d="${roundedAreaPath(area.points)}" fill="#d9271c" fill-opacity="0.16" stroke="#cf2116" stroke-opacity="0.5" stroke-width="0.004" stroke-linejoin="round"/>`;
    }
    // a region quest (the area is shaded): the dotted way only leads him there; once he is exploring inside the area it is not drawn (an exact-place quest keeps it all the way)
    const inArea = zoneAreas.length > 0 && state.zone.current === questAreaZone() && !walking;
    if (!inArea) runs.forEach((run, i) => {
        const on = LAYER_PAGE[run[0].layer] == page ? walkRun(run) : [];
        if (on.length > 1) html += `<polyline points="${(SMOOTH_ROUTE ? smoothRoute(on) : on).map((p) => `${p.x.toFixed(4)},${p.y.toFixed(4)}`).join(" ")}" fill="none" stroke="#c0392b" stroke-width="0.008" stroke-dasharray="0.012 0.014" stroke-linecap="round" stroke-linejoin="round"/>`;
        // where the line goes in (the run before a jump) and comes out (the run after one): a dark mouth ringed in red
        const mouth = (p) => `<circle cx="${p.x.toFixed(4)}" cy="${p.y.toFixed(4)}" r="0.011" fill="#2a1a14" stroke="#c0392b" stroke-width="0.004"/>`;
        if (on.length && i > 0) html += mouth(on[0]);
        if (on.length && i < runs.length - 1) html += mouth(on[on.length - 1]);
    });
    const goal = path[path.length - 1];
    if (!zoneAreas.length && LAYER_PAGE[goal.layer] == page && questNamesPlace()) html += `<image href="${art("map_quest_x")}" x="${goal.x - 0.018}" y="${goal.y - 0.018}" width="0.036" height="0.036" style="image-rendering:pixelated"/>`;      // the red-ink X (9 px of the 250 px map), centred on the goal
    html += blueX(page);
    svg.innerHTML = html;
}

// His discoveries on the map (state.marks): every mark is a stack of pictures standing on a spot of the map (src/mapMarks.js says which
// and where: a portal tower, with its flash on top once the portal is awake).
function drawMapMarks(page){
    let svg = el("mapMarks");
    if (!svg) {
        svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.id = "mapMarks";
        svg.style.cssText = "position:absolute; pointer-events:none; z-index:2";
        el("mapZoomInner").appendChild(svg);
    }
    const img = el("backMapa"), w = img.offsetWidth || parseFloat(img.style.width), h = img.offsetHeight || w;
    if (!w) { svg.innerHTML = ""; return; }
    Object.assign(svg.style, { left: `${img.offsetLeft}px`, top: `${img.offsetTop}px`, width: `${w}px`, height: `${h}px` });
    svg.setAttribute("viewBox", `0 0 1 ${h / w}`);
    const px = 1 / 250;      // one pixel of the 250 px map
    let html = "";
    for (const key of state.marks || []) {
        const mark = resolveMark(key), spot = mark && pointSpot(mark.point);
        if (!spot || LAYER_PAGE[spot.layer] != page) continue;
        for (const s of mark.sprites) html += `<image href="${art(s.art)}" x="${spot.x + (s.dx - s.w / 2) * px}" y="${spot.y + (s.dy - s.h) * px}" width="${s.w * px}" height="${s.h * px}" style="image-rendering:pixelated">${s.twinkle ? '<animate attributeName="opacity" values="1;0.4;1" dur="1.6s" repeatCount="indefinite"/>' : ""}</image>`;
    }
    svg.innerHTML = html;
}

// Draw the map page that is open (the wizard's own layer when the scroll opens, or the ribbon the
// player tapped) and put the marker (speech bubble) on the wizard's current stage, only on his layer.
// The region's name sits just under the map picture (whose height is known once it has loaded).
function placeZoneName() {
    const map = el("backMapa");
    const em = parseFloat(el("scrollText").style.fontSize) || ui.em;
    el("zoneName").style.top = `${parseFloat(map.style.top) + (map.clientHeight || map.width * 0.6) + em * 0.5}px`;
}
function placeMapLegend() {
    const map = el("backMapa");
    const em = parseFloat(el("scrollText").style.fontSize) || ui.em;
    el("mapLegend").style.top = `${parseFloat(map.style.top) + (map.clientHeight || map.width * 0.6) + em * 2.4}px`;
    el("mapLegend").style.fontSize = `${em}px`;      // the same size as the rest of the scroll text
}
function updateMapLegend() {
    const legend = el("mapLegend");
    legend.replaceChildren();
    const showArea = questAreasFor(questAreaZone()).length > 0, showExact = !showArea && questNamesPlace();      // only what the map shows now
    if (state.quest) {
        const activeQuest = document.createElement("button");        // one line: the quest's marker (a region square or the X) and its name; a tap opens its card
        activeQuest.className = "mapActiveQuest";
        activeQuest.type = "button";
        activeQuest.innerHTML = (showArea ? "<i class='mapLegendArea'></i> " : showExact ? `<img src='${art("map_quest_x")}' alt=''> ` : "") + state.quest.text;
        activeQuest.setAttribute("aria-label", `View active quest: ${state.quest.text}`);
        activeQuest.addEventListener("click", () => {
            const html = questCardHtml();
            if (!html) return;
            legend.insertAdjacentHTML("beforeend", html);
            const card = legend.querySelector(".questCard");
            if (card) card.addEventListener("click", () => card.remove(), { once: true });
        });
        legend.append(activeQuest);
    }
    const ob = objective();      // second info: what he is heading for now when it is not the priority quest
    if (ob) {
        const line = document.createElement("div");
        line.className = "mapObjective";
        line.innerHTML = (ob.scene ? "<b class='mapBlueX'>✕</b> " : "") + `Objective: ${ob.label}`;
        legend.append(line);
    }
}
document.addEventListener("DOMContentLoaded", () => el("backMapa").addEventListener("load", () => {
    placeZoneName();
    placeMapLegend();
}));

// The Tower and the Castle on the world map are tap targets: they open the floor pages again (ui/towerMap.js) once he closed them.
// The Tower sits on its gate point of the graph; the Castle on its gate point too (gate_castillo) until the author places it, else on the castle's own spot.
const BUILDING_SPOTS = { tower: { id: "towerSpot", title: "The Tower", point: "gate_la_torre" }, castle: { id: "castleSpot", title: "The Castle", point: "gate_castillo" } };
const buildingSpot = (key) => pointSpot(BUILDING_SPOTS[key].point) || (key == "castle" ? places.el_Castillo1 : null);
function placeTowerSpot(on, only){
    for (const key of Object.keys(BUILDING_SPOTS)) {
        const b = BUILDING_SPOTS[key];
        let spot = el(b.id);
        if (!spot) {
            spot = document.createElement("div");
            spot.id = b.id;
            spot.title = b.title;
            spot.style.cssText = "position:absolute; z-index:2; cursor:pointer; transform:translate(-50%,-50%)";
            spot.onclick = () => openTowerPile(key);
            el("mapZoomInner").appendChild(spot);
        }
        const gate = buildingSpot(key), map = el("backMapa"), w = map.offsetWidth || parseFloat(map.style.width);
        if (!on || !gate || !w || (only && only != key)) { spot.style.display = "none"; continue; }
        Object.assign(spot.style, { display: "block", left: `${map.offsetLeft + gate.x * w}px`, top: `${map.offsetTop + gate.y * w}px`, width: `${w * 0.1}px`, height: `${w * 0.1}px` });
    }
}
document.addEventListener("wizardidle:maprefresh", () => { if (ui.scrollCurrentContent == "map") localizarBocadillo(); });

function localizarBocadillo(){
    // a connector scene sits on the map at its connector's point, on that point's layer
    const info = connectorSceneInfo(ui.currentBackGround), spot = (info && pointSpot(info.point)) || fillingSpot(ui.currentBackGround);      // a filling scene: along its leg
    const mine = spot ? ({ ground: "ground", under: "underground", above: "above" })[spot.layer] || "ground" : mapPageFor(state.zone.current);
    // the map follows the wizard (his layer, his floor) until the player touches it (a ribbon, a Tower page): then it stays where he looks
    const page = ui.mapTouched && MAP_PAGES[ui.scrollViews.map] ? ui.scrollViews.map : mine;
    if (!ui.mapTouched && ui.scrollViews.map != page) { ui.scrollViews.map = page; if (ui.scrollCurrentContent == "map") placeScrollTabs("map"); }
    el("backMapa").src = art(MAP_PAGES[page]);
    drawQuestPath(page);
    drawMapMarks(page);
    const hide = () => { el("pjMapa").style.display ="none"; };
    el("zoneMap").innerHTML = "Map";      // the scroll's title; the region's name hangs under the map
    el("zoneName").innerHTML = page == mine && !ui.currentBackGround.startsWith("curanderobg") ? (info ? info.label[0].toUpperCase() + info.label.slice(1) : `The ${zones[state.zone.current].name}`) : "";
    placeZoneName();
    updateMapLegend();
    placeMapLegend();
    // a Tower room: the floor pages lie on the world map, the wizard's marker on his floor's page (ui/towerMap.js)
    const at = spot || pointSpot(ui.currentBackGround), tf = at && floorOfLayer(at.layer), cf = at && castleFloorOfLayer(at.layer);      // a room of the Tower graph (floor layers f7 ... fb2) or of the Castle's (cg, cb1, ct1)
    const floor = tf || cf, here = cf ? "castle" : "tower";      // the building he stands in
    const tapped = tappedBuilding(), building = tapped || here;       // the pile of the building he tapped on the world map, else his own
    const room = building != here ? null : (cf ? null : ROOM_AT[ui.currentBackGround.toLowerCase()]) || (floor ? { floor: floor.id, x: at.x * 250, y: at.y * 250 } : null);      // his marker only on his own building's pages
    const devFloor = DEV ? new URLSearchParams(location.search).get("tower") : null;      // ?tower=3 shows the pile on floor 3 anywhere
    const name = building == "castle" ? "The Castle" : "The Tower";
    if (page == "ground" && showTowerPile(room, building == "tower" ? devFloor : null, null, building)) {
        el("zoneName").innerHTML = name;
        placeTowerSpot(false);
        return hide();
    }
    placeTowerSpot(page == "ground");
    // the pile is closed while he is inside the Tower or the Castle: his marker sits on the building's spot of the world map
    const gate = page == "ground" && (room || floor) && buildingSpot(here);
    if (gate) el("zoneName").innerHTML = here == "castle" ? "The Castle" : "The Tower";
    if (ui.currentBackGround.startsWith("curanderobg")) return hide();
    if (page != mine || ui.currentBackGround.match(/_altar/) || ui.currentBackGround.match(/_estatua/)) return hide();
    const localidad = gate || spot || places[ui.currentBackGround];
    if (!localidad) return hide();
    const mapWidth = el("backMapa").style.width;
    el("pjMapa").style.display ="block";
    el("pjMapa").style.left = `${parseInt(mapWidth) * localidad.x}px`;
    el("pjMapa").style.top = `${parseInt(mapWidth) * (localidad.y + 0.074 + 0.01)}px`;      // the old bubble's tip: its bottom-left corner, 0.074 of the map below the stored point; + 0.01 (2.5 px of the 250 px map: the author, 2026-12-12, he stood 2-3 px too high)
    el("pjMapa").style.transform = "translate(-50%, -89%)";      // his feet (pixel 5,12 of the 11x14 sprite) on the spot
}



// Size a page's text and its title (the title is the page name in the scroll's gothic font).
function sizePage(id, title) {
    el(id).style.fontSize = `${ui.em}px`;
    el(id).style.lineHeight = `${ui.em}px`;
    el(title).style.fontSize = `${ui.em * 2.5}px`;
    el(title).style.lineHeight = `${ui.em * 2.5}px`;
}

// Seconds of play of this wizard so far.
const secondsInGame = () => ((state.meta.playTimeMs + (loop.now() - run.timeStart)) / 1000).toFixed(0);

// Fill the Records scroll (the trophy button): Stats, this wizard's Achievements, and Other wizards' (only once
// earlier wizards earned some). The Stats page is redrawn every tick while open (src/ui/menu.js recordsBtn).
function updateRecords(){
    if (ui.scrollViews.records == "all" && !hasOthers()) ui.scrollViews.records = "run";
    const page = ui.scrollViews.records;
    const keep = el("scrollText").scrollTop;       // redrawn every tick: stay on the line he is reading
    if (page == "stats") {
        el('innerTextScroll').innerHTML = statsPageHtml();
        sizePage("stats", "titleStats");
    } else {
        el('innerTextScroll').innerHTML = `<div id='achievements'><span class='titles' id='titleAchievements'>${PAGE_NAMES[page]}</span><br>` +
            (page == "all" ? othersList() : achievementList()) + "</div>";
        el("titleAchievements").style.fontSize = `${ui.em * 2.5}px`;
        el("titleAchievements").style.lineHeight = `${ui.em * 2.5}px`;
    }
    if (ui.scrollCurrentContent == "records") placeScrollTabs("records");
    el("scrollText").scrollTop = keep;
}

// ------------------------------------------------------------------ tabbed scrolls
// Some scrolls have several pages (Kill / Cemetery / Bestiary). Each page has a small ribbon
// bookmark with an icon hanging from the scroll's top edge; tapping one brings that page to the
// front and plays the scroll sound. The open page's ribbon hangs lower and is lighter (the
// author chose look A and the one-colour ribbons on 2026-11-18, replacing the paper strips).
const TAB_SETS = { wizard: ["character", "inventory", "faith"], journal: ["quests", "log", "chapters"], records: ["stats", "run", "all"],
    kill: ["bestiary", "cemetery", "kill"], map: ["above", "ground", "underground"], help: ["settings", "faq", "feedback"] };
const PAGE_NAMES = { character: "Character", log: "Quest log", chapters: "Chapters", run: "Achievements", all: "Other wizards", kill: "Kill", cemetery: "Cemetery", bestiary: "Bestiary", stats: "Stats", inventory: "Inventory", faith: "Faith", quests: "Quests", above: "Aboveground", ground: "Ground", underground: "Underground", settings: "Settings", faq: "Information", feedback: "Feedback" };
const RIBBON_ICONS = { kill: "icon_kill_kill", cemetery: "icon_kill_cemetery", bestiary: "icon_kill_bestiary",
    run: "icon_achievements_run", all: "icon_achievements_all", stats: "icon_stats_stats", inventory: "icon_stats_inventory", faith: "icon_faith_faith", quests: "icon_faith_quests",
    above: "icon_map_above", ground: "icon_map_ground", underground: "icon_map_underground", settings: "icon_help_settings", faq: "icon_help_faq",
    feedback: "icon_faith_quests", character: "icon_wizard_character", log: "icon_journal_log", chapters: "icon_journal_chapters" };      // feedback: a stand-in until it has its own icon;
const RIBBON_SIDE = "left";         // "left" or "right" of the top edge; the close button sits at the top right
const RIBBON_SCALE = 1.5;           // one ribbon pixel = this many pixels of the 320-wide scroll art (2 was too big, 1.5 a bit small)
const RIBBON_TOP = -5;              // ribbon pixels below the roll's top edge (negative = above it). Test (author): -5, the ribbons start above the roll and hang over it; 3 with the roll over them (ribbon z-index 1) tucks them into it
const RIBBON_W = 18, RIBBON_ICON = 9, RIBBON_GAP = 3, RIBBON_MARGIN = 6;   // in ribbon pixels (the picture is 18 wide with its flap, 29 tall)
const RIBBON_H_REST = 25, RIBBON_H_OPEN = 29;                              // the open ribbon hangs 4 lower
const ribbons = [];
// Load every ribbon image up front, so a ribbon changing state never shows half-loaded.
const ribbonImages = ["ribbon_rest", "ribbon_selected", ...Object.values(RIBBON_ICONS)].map((name) => {
    const image = new Image();
    image.src = art(name);
    return image;
});

// The pages of a tabbed scroll; Records shows Other wizards only when earlier wizards earned some.
function tabPages(set) {
    if (set == "records" && !hasOthers()) return ["stats", "run"];
    return TAB_SETS[set] || null;
}

function ribbonAt(index) {
    while (ribbons.length <= index) {
        const ribbon = document.createElement("div");
        ribbon.className = "scrollRibbon";
        ribbon.style.cssText = "position:absolute; display:none; cursor:pointer; z-index:3; image-rendering:pixelated;";
        // both bodies are loaded once and only shown or hidden, so a heavy page (the bestiary) never
        // catches the ribbon with a picture half swapped
        const bodyStyle = 'position:absolute; left:0; top:0; width:100%; image-rendering:pixelated';
        ribbon.innerHTML = `<img class="ribbonBody rest" style="${bodyStyle}" src="${art("ribbon_rest")}">` +
            `<img class="ribbonBody selected" style="${bodyStyle}" src="${art("ribbon_selected")}">` +
            '<img class="ribbonIcon" style="position:absolute; image-rendering:pixelated">';
        ribbon.onclick = () => {
            const set = ui.scrollCurrentContent;
            if (!tabPages(set) || ui.scrollViews[set] == ribbon.dataset.page) return;
            ui.scrollViews[set] = ribbon.dataset.page;
            if (set == "map") ui.mapTouched = true;
            playSound("scroll");
            placeScrollTabs(set);                         // the ribbons move at once...
            setTimeout(() => PAGE_RENDER[set](), 0);      // ...and the page, which can be slow to build, after they were painted
        };
        el("scroll").appendChild(ribbon);
        ribbons.push(ribbon);
    }
    return ribbons[index];
}

// Show the ribbons of the scroll's pages (the open one lower), or hide them all.
function placeScrollTabs(set) {
    const pages = tabPages(set) || [];
    ribbons.forEach((ribbon, i) => { if (i >= pages.length) ribbon.style.display = "none"; });
    const text = el("innerTextScroll");
    if (!pages.length) { text.style.removeProperty("--ribbonGap"); return; }
    const box = el("scrollText"), keep = box.scrollTop;      // the gap is reset to 0 to measure, which shortens the page for a moment: do not let that clamp where he is reading
    const up = el("scrollBackUp");
    const width = parseFloat(up.style.width);
    // One ribbon pixel is a whole number of device pixels, and every position is snapped to one:
    // with a fractional scale the nearest-neighbour drawing drops thin rows of the icon (the
    // bestiary's dotted row vanished when its ribbon was opened and the icon moved).
    const dpr = window.devicePixelRatio || 1;
    const snap = (v) => Math.round(v * dpr) / dpr;
    const u = Math.max(1, Math.round(width / 320 * RIBBON_SCALE * dpr)) / dpr;   // one ribbon pixel on screen
    text.style.setProperty("--ribbonGap", "0px");           // measured below (index.html applies it after the page title)
    const slot = (RIBBON_W + RIBBON_GAP) * u;
    pages.forEach((page, i) => {
        const open = ui.scrollViews[set] == page;
        const ribbon = ribbonAt(i);
        const x = RIBBON_SIDE == "left" ? RIBBON_MARGIN * u + i * slot
            : width - RIBBON_MARGIN * u - (pages.length - i) * slot + RIBBON_GAP * u;
        ribbon.dataset.page = page;
        ribbon.title = PAGE_NAMES[page];
        Object.assign(ribbon.style, { display: "block", left: `${snap(parseFloat(up.style.left) + x)}px`,
            top: `${snap(parseFloat(up.style.top) + RIBBON_TOP * u)}px`, width: `${RIBBON_W * u}px`, height: `${(open ? RIBBON_H_OPEN : RIBBON_H_REST) * u}px` });
        ribbon.querySelector(".ribbonBody.rest").style.display = open ? "none" : "block";
        ribbon.querySelector(".ribbonBody.selected").style.display = open ? "block" : "none";
        const icon = ribbon.querySelector(".ribbonIcon");
        if (!icon.src.endsWith(art(RIBBON_ICONS[page]))) icon.src = art(RIBBON_ICONS[page]);
        Object.assign(icon.style, { left: `${3 * u}px`, top: `${(open ? 11 : 7) * u}px`, width: `${RIBBON_ICON * u}px` });
    });
    // Space after the page title, so the page never lies under the open ribbon (the bestiary's
    // wide rows of creatures hid the lower part of its icon): the title ends at least a ribbon's
    // length (RIBBON_H_OPEN ribbon pixels) below the scroll's top edge, plus a little air.
    const title = text.querySelector(".titles");
    if (title) {
        const ribbonBottom = parseFloat(up.style.top) + (RIBBON_TOP + RIBBON_H_OPEN) * u + up.parentElement.getBoundingClientRect().top;
        const titleBottom = title.getBoundingClientRect().bottom + box.scrollTop;       // where it sits with the page at the top: scrolled down it is higher on screen, which would grow the gap at every refresh and push the text down
        text.style.setProperty("--ribbonGap", `${Math.max(5 * u, ribbonBottom - titleBottom + 2 * u)}px`);
    }
    box.scrollTop = keep;
}

// The layout was redone (window resized or rotated): fit the ribbons again.
document.addEventListener("wizardidle:layout", () => {
    if (tabPages(ui.scrollCurrentContent)) placeScrollTabs(ui.scrollCurrentContent);
    if (ui.scrollCurrentContent == "map" && towerPileClosed()) localizarBocadillo();      // the Tower's tap target and marker follow the map
});

// Draw a page of the Wizard or Journal scroll, unless it is the same as on screen (the faith candle's animation
// keeps running). Both are redrawn every tick while open (src/ui/menu.js).
function drawCachedPage(set, html, id, title) {
    if (html === ui.pageHtml) return;
    ui.pageHtml = html;
    ui.questConfirm = null;      // the page is redrawn: a pending forget-note is gone
    const keep = el("scrollText").scrollTop;       // redrawn often: stay on the line he is reading
    el('innerTextScroll').innerHTML = html;
    sizePage(id, title);
    if (ui.scrollCurrentContent == set) placeScrollTabs(set);
    el("scrollText").scrollTop = keep;
}

// Fill the Wizard scroll (the portrait button): Character, Inventory, Faith (ui/statsPages.js).
function updateWizard(){
    const page = ui.scrollViews.wizard;
    if (page != "inventory") ui.itemInfo = null;
    const html = page == "faith" ? faithPageHtml() : page == "inventory" ? inventoryPageHtml() : characterPageHtml(secondsInGame());
    drawCachedPage("wizard", html, page, `title${page.charAt(0).toUpperCase()}${page.slice(1)}`);
}

// Fill the Journal scroll (the book button): Quests, Quest log (src/quests.js), Chapters (src/story.js).
function updateJournal(){
    const page = ui.scrollViews.journal;
    const html = page == "log" ? questLogPageHtml() : page == "chapters" ? chaptersPageHtml() : questsPageHtml();
    drawCachedPage("journal", html, page, { quests: "titleQuests", log: "titleLog", chapters: "titleChapters" }[page]);
}

// The dev bar switch in Help (src/dev/tests.js listens for the event; the game never
// imports the dev tools).
el('innerTextScroll').addEventListener('click', (e) => {
    if (e.target.closest('.devToggle')) document.dispatchEvent(new Event('wizardidle:toggleDevBar'));
    const chapter = e.target.closest('[data-chapter]');       // a chapter's title on the Chapters page opens or folds its text
    if (chapter) { pickChapter(chapter.dataset.chapter); updateJournal(); return; }
    if (e.target.closest('[data-card="close"]') && ui.itemInfo) { ui.itemInfo = null; updateWizard(); return; }       // an inventory item's little scroll closes
    const item = e.target.closest('[data-item]');       // an inventory slot opens its little scroll
    if (item) { ui.itemInfo = item.dataset.item; updateWizard(); return; }
    if (e.target.closest('[data-card="close"]')) { ui.questInfo = null; updateJournal(); return; }
    const info = e.target.closest('[data-info]');       // a quest's name opens its little scroll
    if (info) { ui.questInfo = info.dataset.info; updateJournal(); return; }
    const questBtn = e.target.closest('[data-quest]');       // the Faith scroll's quest buttons: the god's orders and "forget it" (src/quests.js)
    if (questBtn) {
        const what = questBtn.dataset.quest;
        const [act, arg] = what.split(':');
        if (act === 'drop' && isSecretAt(+arg) && ui.questConfirm !== what) return askForgetSecret(questBtn, what);    // a one-time quest: ask first (like the Kill button)
        ui.questConfirm = null;
        if (act === 'order') godOrder(arg);
        else if (act === 'main') pushStep();
        else if (act === 'up') godMove(+arg, -1);
        else if (act === 'down') godMove(+arg, 1);
        else if (act === 'drop') godDrop(+arg);
        updateJournal();
    }
});

// The text size slider, drawn from the artist's pieces (img/ui/slider_*.png): the track is a 3-slice (caps 8 px, a
// 4 px middle that repeats), the four ticks sit under the steps, and the thumb is the input's own thumb (CSS).
// su is one art pixel on screen, a whole number of pixels so the pixel art stays sharp.
function snapToDevice(px) {     // a whole number of device pixels, so the pixel art stays sharp
    const dpr = window.devicePixelRatio || 1;
    return Math.max(1, Math.round(px * dpr)) / dpr;
}

function drawSlider(slider, defaultStep) {
    const su = snapToDevice(ui.em * 0.085);      // one art pixel: grows with the text size, so the sliders, switches and buttons do too
    const W = 72 * su, steps = Number(slider.max);
    const row = slider.closest(".setSliderRow"), box = slider.parentNode, canvas = box.querySelector("canvas");
    row.style.setProperty("--su", `${su}px`);
    slider.style.setProperty("--thumb", `url(${art("slider_thumb")})`);
    slider.style.setProperty("--thumbDown", `url(${art("slider_thumb_down")})`);
    box.style.width = `${W}px`; box.style.height = `${14 * su}px`;
    slider.style.width = `${W}px`; slider.style.height = `${14 * su}px`;
    canvas.width = W; canvas.height = 14 * su; canvas.style.width = `${W}px`; canvas.style.height = `${14 * su}px`;
    // the minus and plus at the ends step the slider; both sliders have them, so they line up
    for (const [cls, delta] of [["aSmall", -1], ["aBig", 1]]) {
        const glyph = row.querySelector("." + cls);
        Object.assign(glyph.style, { display: "inline-block", width: `${11 * su}px`, textAlign: "center", fontSize: `${10 * su}px`, lineHeight: `${14 * su}px`,
            color: "#3c2412", cursor: "pointer", userSelect: "none", touchAction: "manipulation" });
        const image = glyph.querySelector("img");
        if (image) { image.style.imageRendering = "pixelated"; image.style.verticalAlign = "middle"; image.style.width = `${Number(image.dataset.w || (cls == "aSmall" ? 5 : 9)) * su}px`; }
        glyph.onclick = () => {
            const next = Math.max(0, Math.min(steps, Number(slider.value) + delta));
            if (next == Number(slider.value)) return;
            slider.value = next;
            slider.dispatchEvent(new Event("input"));
            slider.dispatchEvent(new Event("change"));
        };
    }
    const track = new Image(), ticks = new Image();
    let loaded = 0;
    const paint = () => {
        if (++loaded < 2) return;
        const ctx = canvas.getContext("2d");
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(track, 0, 0, 8, 10, 0, 2 * su, 8 * su, 10 * su);
        for (let x = 8 * su; x < W - 8 * su; x += 4 * su) ctx.drawImage(track, 8, 0, 4, 10, x, 2 * su, 4 * su, 10 * su);
        ctx.drawImage(track, 12, 0, 8, 10, W - 8 * su, 2 * su, 8 * su, 10 * su);
        // the tick of the default step is red, so the default can be found again
        const amber = document.createElement("canvas");
        amber.width = 3; amber.height = 5;
        const actx = amber.getContext("2d");
        actx.drawImage(ticks, 0, 0);
        actx.globalCompositeOperation = "source-atop";
        actx.fillStyle = "#c81e1e";      // the red of the seal knob
        actx.fillRect(0, 0, 3, 5);
        for (let i = 0; i <= steps; i++) ctx.drawImage(i == defaultStep ? amber : ticks, 0, 0, 3, 5, Math.round(7 * su + i * (W - 14 * su) / steps - 1.5 * su), Math.round(4.5 * su), 3 * su, 5 * su);
    };
    track.onload = ticks.onload = paint;
    track.src = art("slider_track"); ticks.src = art("slider_ticks");
    return su;
}

// A switch (img/ui/toggle_*.png, look A): a 28 x 12 track that is dull when off and lit when on, the red
// seal knob at its left (off) or right (on) end sticking out 1 px above and below, and the word ON or OFF beside it.
// su is one art pixel on screen; isOn reads the state and flip changes it.
function drawToggle(toggle, su, isOn, flip) {
    const knob = toggle.querySelector(".knob"), label = toggle.parentNode.querySelector(".toggleLabel");
    const paint = () => {
        const on = isOn();
        toggle.style.backgroundImage = `url(${art(on ? "toggle_track_on" : "toggle_track_off")})`;
        knob.style.left = `${on ? 14 * su : 0}px`;
        label.src = art(on ? "toggle_label_on" : "toggle_label_off");
        label.style.width = `${(on ? 8 : 11) * su}px`;
    };
    Object.assign(toggle.style, { position: "relative", width: `${28 * su}px`, height: `${12 * su}px`, cursor: "pointer", flex: "none",
        backgroundSize: "100% 100%", imageRendering: "pixelated", touchAction: "manipulation" });
    knob.src = art("toggle_thumb");
    Object.assign(knob.style, { position: "absolute", top: `${-su}px`, width: `${14 * su}px`, height: `${14 * su}px`, imageRendering: "pixelated", pointerEvents: "none" });
    Object.assign(label.style, { imageRendering: "pixelated", marginLeft: `${3 * su}px` });
    toggle.parentNode.style.cssText = `display:flex;align-items:center;flex:none`;
    toggle.onpointerdown = () => { knob.src = art("toggle_thumb_down"); };
    toggle.onclick = () => { flip(); knob.src = art("toggle_thumb"); paint(); };
    toggle.onpointerup = toggle.onpointerleave = () => { knob.src = art("toggle_thumb"); };
    paint();
}

let consoleOpen = false;     // the Settings section Text in the console, open or folded

// Fill the help scroll (collapsible sections).
function updateHelp(){
    const faqItem = (question, answer) =>
        '<div class="faq faqQuestion">' + question + '</div><div class="a faqAnswer">' + answer + '</div>';
    const faqCategories = [
        {
            title: 'Playing the game',
            items: [
                ['Do I have to do anything?', 'No. The wizard fights, explores, rests, studies and prays on his own. Everything you do is a nudge, and every nudge costs faith.'],
                ['Why does everyone have a name?', 'All individuals of sentient species have one (Pybryas are very smart!).'],
                ['Why does the wizard know all the names?', 'The console is not what the wizard sees; it is what you see, and you are an all-seeing deity who knows every name.'],
                ['Why is everyone so hostile?', 'It is a very conflict-ridden world and interspecies hate is widely accepted.'],
                ['Why does the wizard sometimes ignore what I suggest?', 'He has free will. Orders, nudges and suggestions are followed according to his belief: a devout wizard nearly always listens, a doubter often does not.'],
                ['Can I lose the wizard for good?', 'Yes, in two ways: you kill him yourself on the Kill page of the Beyond scroll, or you leave him alone for far too long. He then rests in the cemetery of the Beyond scroll and the next wizard begins. A fall in battle alone is not the end: the revive touch is free, and if you do not come, he gets up by himself.'],
                ['Why was my wizard lying on the ground when I came back?', 'The world does not wait for a deity who looks away, but it does not hurry either. A deity who comes back in time can still lift him.'],
                ['Does the wizard dream?', 'Sometimes, when he sleeps at an inn or in his sleeping bag. Some dreams strengthen his belief; some nightmares sow doubt.'],
            ],
        },
        {
            title: 'Faith and divine help',
            items: [
                ['My touch did nothing. Why?', 'Either you have no faith left, or the wizard does not believe in you any more: an atheist refuses every touch except a revive. Look at the Faith scroll to see how he feels.'],
                ['What is the difference between faith and belief?', 'Faith is your currency, what your touches cost. Belief is how much the wizard trusts you, from doubt to devotion, in four levels (devout, believer, doubter, atheist). A devout wizard pays less for your touches and prays more; an atheist refuses them. You see it in the Faith scroll.'],
                ['Why are ANKHs the shrines?', 'The Authority of Numinous Knowledge and Holiness (ANKH) is the officially sanctioned and only recognized institution where deities may be worshipped. It oversees religious ceremonies, maintains sacred traditions, and regulates access to divine worship. Worship outside an authorized ANKH is forbidden.'],
                ['How does the wizard recover from a fall?', 'Touching a fallen wizard revives him for free at full health and strengthens his belief. If you do not intervene, he gets up by himself after some time; this costs faith and weakens his belief. A fall in battle also costs him some gold.'],
            ],
        },
        {
            title: 'Quests, travel and the world',
            items: [
                ['What is the ring on the map?', 'When a quest names a place, the map rings it so you can see where he is heading.'],
                ['Why does the wizard stop and talk to strangers?', 'People offer him jobs: an innkeeper, a notice board, a wanted post or a traveller on the road. You can suggest an answer by touching the giver (accept) or the door (leave), but he decides.'],
                ['What are the Errands?', 'The quests he follows, one at a time, with the rest waiting in a queue. On the Quests page of the Faith scroll you can move them up or down, cancel them, or give divine orders using the picture buttons at the top (touch and hold to read a name). Whether he obeys each order depends on his belief; new orders unlock as the story goes on.'],
                ['What do the hunters do?', 'When he hunts a rare enemy or a boss, he must report to the hunters\' guild in the Town after the kill. He tells the story, gets paid, and a boss hunt leaves a trophy hung on the wall of the hut.'],
                ['Why is a quest sometimes dropped?', 'If he searches too long or gets lost, he gives up and makes up an errand of his own. Secret quests are never dropped.'],
                ['What happens when he travels over bridges, borders and mouths?', 'Some trips cross a place between two zones: a bridge, a border, a cave or mine mouth, a stair or a ladder. The wizard walks across each scene of the crossing instead of appearing on the other side; a mouth fades out, the wizard walks through its tunnel and comes out on the other side. Near the pier, an exploring wizard sometimes walks out to its end, stands there a while and walks back.'],
                ['Can a fight interrupt a journey?', 'A crossing can be stopped halfway by a normal fight against the zone he is entering. It happens about one crossing in ten, and never on stairs or ladders; only normal enemies take part. If he wins he walks on; if he falls he wakes up in the zone he was heading to.'],
                ['How does the wizard learn skills?', 'During the wizard\'s trip, he finds books, runes and statues to study. Each successful study raises a skill, so he can become a mighty archmage or a devoted donor to your cause.'],
                ['What is that dice game?', 'Six, five, four. In the dice houses of the City, the Town and the Desert the wizard may bet gold against a gambler. A ship (6), a captain (5) and a crew (4) must be banked in that order, and the other two dice are the cargo.'],
            ],
        },
        {
            title: 'Saving and offline play',
            items: [
                ['I opened the game in another tab and it fell apart. Is that a bug?', 'Not exactly. There is one world and one tab: the first tab keeps and saves the world, any other is a dimension that is unstable and collapses by itself. Close the extra tab.'],
                ['Where is my game saved?', 'In your browser, on this device only. Clearing the site data erases it. The game also works offline once it has loaded.'],
                ['What does the offline progress bar show?', 'It tracks how many game files have been saved on this device while the offline copy is prepared. When it finishes, the offline copy is ready. If the copy is incomplete, connect to the internet and use Retry offline download.'],
            ],
        },
    ];

    const sizeIndex = TEXT_SIZES.findIndex(s => s.id == prefs.textSize);
    const TAB = '&emsp;&emsp;';      // HTML ignores 	: two em spaces indent the sub switches
    const switchRow = (id, label) => '<div class="setRow"><div>' + label + '</div><div class="setToggleRow"><div id="' + id + '" class="toggle"><img class="knob"></div><img class="toggleLabel"></div></div>';
    const sliderRow = (id, label, nameId, name, steps, value, small, big) => '<div class="setRow"><div>' + label + ' (<span id="' + nameId + '">' + name + '</span>)</div>' +
        '<div class="setSliderRow"><span class="aSmall">' + small + '</span><div class="setSliderBox"><canvas></canvas>' +
        '<input id="' + id + '" class="setSlider" type="range" min="0" max="' + steps + '" step="1" value="' + value + '"></div><span class="aBig">' + big + '</span></div></div>';
    const settings = '<div id="settings">' +
        sliderRow('textSizeSlider', 'Text size', 'textSizeName', TEXT_SIZES[sizeIndex].short, TEXT_SIZES.length - 1, sizeIndex, '<img src="' + art('slider_a_small') + '">', '<img src="' + art('slider_a_big') + '">') +
        switchRow('desktopModeToggle', 'Desktop mode') +
        switchRow('soundToggle', 'Sound') +
        sliderRow('volumeSlider', 'Volume', 'volumeName', Math.round(volumeScale() * 100) + '%', VOLUMES.length - 1, prefs.volume, '<img src="' + art('slider_vol_low') + '" data-w="7">', '<img src="' + art('slider_vol_high') + '" data-w="11">') +
        
        '<div class="setRow setHead" id="consoleHead" style="cursor:pointer; user-select:none">' + 'Text in the console ' + (consoleOpen ? '&#9662;' : '&#9656;') + '</div>' +
        (consoleOpen ? CONSOLE_LINES.map(l => switchRow('line_' + l.id, TAB + l.label)).join('') +
        switchRow('fightToggle', TAB + 'Each round of a fight') +
        switchRow('fxToggle', TAB + 'Text effects') : '') +
        switchRow('readToggle', 'Time to read long lines') +
        switchRow('shakeToggle', 'Screen shake') +
        (canVibrate() ? switchRow('buzzToggle', 'Vibration') : '') +
        (canWake() ? switchRow('wakeToggle', 'Keep the screen awake') : '') +
        '<div class="setRow buttons"><button class="setBtn" id="exportBtn">Export save</button><button class="setBtn" id="importBtn">Import save</button><button class="setBtn" id="resetBtn">Reset settings</button></div>' +
        (DEV ? switchRow('devToggle', 'Developer panel') : '') +
        '<div class="setRow version">Version ' + version + '</div></div>';

    const icons = '' +
        '<div class="divTableRow"><div class="divTableCell"><img src="' + art('boss') + '" height="' + ui.em + 'px" /></div><div class="divTableCell">Boss: harder than other encounters, with a bigger reward.</div></div>' +
        '<div class="divTableRow"><div class="divTableCell"><img src="' + art('attack') + '" height="' + ui.em + 'px" /></div><div class="divTableCell">Attack, followed by the damage dealt to the wizard or the enemy.</div></div>' +
        '<div class="divTableRow"><div class="divTableCell"><img src="' + art('heart') + '" height="' + ui.em + 'px" /></div><div class="divTableCell">Wizard health, shown in five states by percentage (100%, 75%, 50%, 10%, and 0%).</div></div>' +
        '<div class="divTableRow"><div class="divTableCell"><img style="filter: hue-rotate(45deg)" src="' + art('heart') + '" height="' + ui.em + 'px" /></div><div class="divTableCell">Enemy health, shown in five states.</div></div>' +
        '<div class="divTableRow"><div class="divTableCell"><img src="' + art('achivement') + '" height="' + ui.em + 'px" /></div><div class="divTableCell">An achievement was just won.</div></div>' +
        '<div class="divTableRow"><div class="divTableCell"><img src="' + art('gold') + '" height="' + ui.em + 'px" /></div><div class="divTableCell">Gold, the game\'s currency.</div></div>' +
        '<div class="divTableRow"><div class="divTableCell"><img src="' + art('heal') + '" height="' + ui.em + 'px" /></div><div class="divTableCell">Healing, followed by the amount of health recovered.</div></div>' +
        '<div class="divTableRow"><div class="divTableCell"><img src="' + art('spirit') + '" height="' + ui.em + 'px" /></div><div class="divTableCell">Faith, the divine currency: divine touches and other miracles cost faith instead of gold.</div></div>';
    const generalInfo = '<div class="helpHeading">General information</div>' +
        '<div class="helpInfo">' +
        '<p><b>Wizard Idle</b> is an idle RPG where you play the wizard\'s deity, not the hero. He acts on his own; you can watch and occasionally influence his journey through divine touches.</p>' +
        '<div class="helpSubheading">Screen and controls</div>' +
        '<p>The screen has three main parts: the <b>control panel</b> shows the wizard\'s name, level, health, gold and faith, and opens the other information scrolls; the <b>console</b> records his actions; the <b>scene</b> shows those events and lets you touch the wizard, other characters or the environment to interact.</p>' +
        '<div class="helpSubheading">On-screen icons</div><div class="divTable">' + icons + '</div>' +
        '<div class="helpSubheading">Other scrolls</div>' +
        '<p>The <b>Wizard</b> button (his portrait) holds his <b>Character</b>, his <b>Inventory</b> and <b>Faith</b>: your faith and his belief. The <b>Journal</b> lists <b>Quests</b> (errands and divine orders), the <b>Quest log</b> of past quests and trophies, and the <b>Chapters</b> of his story to read again. <b>Records</b> holds journey <b>Stats</b> and <b>Achievements</b>, his and other wizards\'. The <b>map</b> shows the continent. <b>Beyond</b> holds the bestiary, the cemetery and <b>Kill</b>, which ends the current wizard permanently.' +
        (state.travelFavor ? ' Touching the map can teleport him to the selected area.' : '') + '</p>' +
        '</div>';
    const credits = '<div class="faq">Credits and licences</div><div class="a">' +
   'All media included in this game was provided by the authors under Creative Commons licenses or in the public domain (CC0, CC-BY 3.0, CC-BY-SA 3.0).<br><br>The vast majority of the graphics were created by: David E. Gervais, found in this repository <a href="http://pousse.rapiere.free.fr/tome/" target="_blank">http://pousse.rapiere.free.fr/tome/</a>.  <br>Some other graphics were created by multiple artists and distributed by Crawl Stone Soup team (<a href="http://crawl.develz.org/wordpress/" target="_blank">http://crawl.develz.org/wordpress/</a>) based on the rltiles work (<a href="http://rltiles.sourceforge.net/" target="_blank">http://rltiles.sourceforge.net/</a>). The repository can be found at <a href="https://github.com/crawl/tiles" target="_blank">https://github.com/crawl/tiles</a> <br><br>Some of the sounds were created by:<br>David McKee (VIRiX Dreamcore) (<a href="https://soundcloud.com/virix" target="_blank">https://soundcloud.com/virix</a>) <br>Little Robot Sound Factory (<a href="http://www.littlerobotsoundfactory.com/" target="_blank">http://www.littlerobotsoundfactory.com/</a>) <br>p0ss (<a href="https://opengameart.org/users/p" target="_blank">https://opengameart.org/users/p</a>) 0ss) <br>wobbleboxx (<a href="http://wobbleboxx.com" target="_blank">http://wobbleboxx.com</a>) <br>kenney (<a href="http://kenney.nl" target="_blank">http://kenney.nl</a>) <br>Iwan Gabovitch (<a href="http://qubodup.net" target="_blank">http://qubodup.net</a>) <br>Bart Kelsey (<a href="https://opengameart.org/users/bart" target="_blank">https://opengameart.org/users/bart</a>) <br>spookymodem (<a href="https://opengameart.org/users/spookymodem" target="_blank">https://opengameart.org/users/spookymodem</a>) <br>artisticdude (<a href="https://opengameart.org/users/artisticdude" target="_blank">https://opengameart.org/users/artisticdude</a>) <br>DoKashiteru (<a href="https://opengameart.org/users/dokashiteru" target="_blank">https://opengameart.org/users/dokashiteru</a>) <br>Vehicle (<a href="http://www.vehiclemusic.eu" target="_blank">http://www.vehiclemusic.eu</a>) <br>Ogrebane (<a href="https://opengameart.org/users/ogrebane" target="_blank">https://opengameart.org/users/ogrebane</a>) <br>Dragon Studio (<a href="https://ko-fi.com/dragonstudio" target="_blank">https://ko-fi.com/dragonstudio</a>), for a bunch of sounds <br>freesound_community (<a href="https://pixabay.com/users/freesound_community-46691455/" target="_blank">https://pixabay.com/users/freesound_community-46691455/</a>), for many more sounds <br><br>Thanks to all the kind artists who share their art for other people\'s projects' +
   '</div>';
   const faqBody = generalInfo + credits +
       faqCategories.map(({ title, items }) => '<div class="faq faqCategory">' + title + '</div><div class="a faqCategoryContent">' + items.map(([question, answer]) => faqItem(question, answer)).join('') + '</div>').join('');

    const page = ui.scrollViews.help;
    const txt = '<div id="help"><span class="titles" id="titleHelp">' + PAGE_NAMES[page] + '</span><br>' + (page == "faq" ? faqBody : page == "feedback" ? '<div id="feedback">' + feedbackHtml() + '</div>' : settings) + '</div>';


    el('innerTextScroll').innerHTML=txt;
    el("help").style.fontSize = `${ui.em}px`;
    el("help").style.lineHeight = `${ui.em}px`;
    el("titleHelp").style.fontSize = `${ui.em * 2.5}px`;
    el("titleHelp").style.lineHeight = `${ui.em * 2.5}px`;  
    // feedback page (src/ui/feedback.js)
    if (el("feedback")) {
        el("feedback").style.fontSize = `${ui.em}px`;
        for (const b of el("feedback").querySelectorAll(".setBtn")) b.style.setProperty("--bu", `${ui.em * 0.11}px`);
        wireFeedback(updateHelp);
    }
    // settings page: the text size slider (the page is not redrawn while dragging, only at the end) and the sound choice
    if (el("settings")) {
        el("settings").style.fontSize = `${ui.em}px`;
        const textSlider = el("textSizeSlider"), volumeSlider = el("volumeSlider");
        const su = drawSlider(textSlider, TEXT_SIZES.findIndex(s => s.id == DEFAULTS.textSize));
        drawSlider(volumeSlider, DEFAULTS.volume);
        textSlider.oninput = () => { el("textSizeName").textContent = TEXT_SIZES[textSlider.value].short; };
        textSlider.onchange = () => {
            setTextSize(TEXT_SIZES[textSlider.value].id);
            responsiveLayout();      // sizes everything again, with the new text size
            updateHelp();
        };
        volumeSlider.oninput = () => { el("volumeName").textContent = Math.round(VOLUMES[volumeSlider.value] * 100) + "%"; };
        volumeSlider.onchange = () => { setVolume(Number(volumeSlider.value)); playSound("scroll"); };
        const flag = (id, key, after) => { if (el(id)) drawToggle(el(id), su, () => prefs[key], () => { setFlag(key, !prefs[key]); if (after) after(); }); };
        drawToggle(el("soundToggle"), su, () => prefs.sound, () => setSound(!prefs.sound));
        flag("desktopModeToggle", "desktopMode", () => { responsiveLayout(); updateHelp(); });
        el("consoleHead").onclick = () => { consoleOpen = !consoleOpen; updateHelp(); };
        flag("fightToggle", "fightLines");
        flag("fxToggle", "textFx");
        for (const l of CONSOLE_LINES) flag('line_' + l.id, 'line_' + l.id, consoleNotice);
        flag("readToggle", "readTime");
        flag("shakeToggle", "shake");
        flag("buzzToggle", "vibrate", () => buzz(60));
        if (el("wakeToggle")) drawToggle(el("wakeToggle"), su, () => prefs.wake, () => setWake(!prefs.wake));
        if (el("devToggle")) drawToggle(el("devToggle"), su, () => document.body.dataset.devPanel != "off",
            () => document.dispatchEvent(new Event("wizardidle:toggleDevBar")));
        for (const b of el("settings").querySelectorAll(".setBtn")) b.style.setProperty("--bu", `${ui.em * 0.11}px`);      // not snapped: the label grows smoothly with the text size
        // like the Kill button: the first press opens a small parchment note over the buttons, the same button again does it
        let asked = null;
        const note = (btn, lines, ms) => {
            const row = btn.parentElement;
            row.querySelectorAll(".alertNote").forEach((n) => n.remove());
            row.style.position = "relative";
            const width = Math.min(row.clientWidth * 0.9, ui.em * 18);
            const n = alertScroll(lines, width, `left:${(row.clientWidth - width) / 2}px; bottom:100%`);
            n.className = "alertNote";
            n.onclick = () => { n.remove(); asked = null; };
            row.appendChild(n);
            if (ms) setTimeout(() => n.remove(), ms);
        };
        const again = (btn, key, lines, go) => {
            if (asked == key) { asked = null; btn.parentElement.querySelectorAll(".alertNote").forEach((n) => n.remove()); return go(); }
            asked = key;
            note(btn, lines);
        };
        el("exportBtn").onclick = () => {
            asked = null;
            const text = exportSaveText();
            const copied = navigator.clipboard ? navigator.clipboard.writeText(text).then(() => true, () => false) : Promise.resolve(false);
            copied.then((ok) => {
                if (ok) note(el("exportBtn"), ["Copied. Paste it with", "<b>Import save</b> on the other device."], 4000);
                else window.prompt("Copy this text, then paste it with Import on the other device:", text);
            });
        };
        el("importBtn").onclick = () => again(el("importBtn"), "import", ["Press <b>Import save</b> again, then paste.", "It replaces the game on this device."], () => {
            const text = window.prompt("Paste the text you got from Export save.");
            if (!text) return;
            const error = importSaveText(text);
            if (error) note(el("importBtn"), [error], 4000);
        });
        el("resetBtn").onclick = () => again(el("resetBtn"), "reset", ["Press <b>Reset settings</b> again to put", "every setting back to its default."], () => {
            resetPrefs();
            responsiveLayout();
            updateHelp();
        });
    }

    // Collapsible sections and nested questions in the help scroll.
    const coll = document.getElementsByClassName("faq");
    let i;
    for (i = 0; i < coll.length; i++) {
        coll[i].style.lineHeight = `${ui.em * 2}px`;
        coll[i].addEventListener("click", function() {
            const content = this.nextElementSibling;
            const opening = !content.style.maxHeight;
            this.classList.toggle("active", opening);
            content.style.maxHeight = opening ? `${content.scrollHeight}px` : null;
            const resizeExpandedParents = () => {
                let parent = content.parentElement;
                while (parent && parent != el("help")) {
                    if (parent.classList.contains("a") && parent.style.maxHeight) {
                        parent.style.maxHeight = `${parent.scrollHeight}px`;
                    }
                    parent = parent.parentElement;
                }
            };
            const onContentTransitionEnd = (event) => {
                if (event.target != content || event.propertyName != "max-height") return;
                content.removeEventListener("transitionend", onContentTransitionEnd);
                resizeExpandedParents();
            };
            content.addEventListener("transitionend", onContentTransitionEnd);
            resizeExpandedParents();
        });
    }
}

// Fill the Beyond scroll (the die button): one of its three pages (Bestiary, Cemetery, Kill).
function updateKill(){
    const page = ui.scrollViews.kill;
    const title = `<span class="titles" id="titleKill">${PAGE_NAMES[page]}</span>`;
    let body;
    if (page == "cemetery") {
        body = cemeteryPageHtml();
    } else if (page == "bestiary") {
        body = bestiaryPageHtml();
    } else {
        const secondsIngameInstats = secondsInGame();
        body = '<br><div>' +
        'Do you want to kill <b>' + state.player.name + '</b>?<br><br>' +
        'All progress, achievements and stats of this wizard will be lost forever (<b>this action cannot be undone</b>).<br><br>' +
        '<b>' + state.player.name + '</b> has existed for ' + secsToHours(secondsIngameInstats) + ", is on level " + roundNumbertoLetter(state.player.lvl) + (countLogros() > 0 ? ` and has ${countLogros()} achievements` : "") + "<br><br>" +
        'To kill the wizard, press the Kill button below; otherwise just close this scroll.' +
        '</div>' +
        '<br><br><div id="killBtnWrap" style="position:relative">' +
        '<img class="btn" id="realKillBtn" src="' + art('matar') + '"/>' +
        '</div><br><br>';
    }
    el('innerTextScroll').innerHTML = `<div id="kill">${title}${body}</div>`;
    el("kill").style.fontSize = `${ui.em}px`;
    el("kill").style.lineHeight = `${ui.em}px`;
    el("titleKill").style.fontSize = `${ui.em * 2.5}px`;
    el("titleKill").style.lineHeight = `${ui.em * 2.5}px`;
    if (page == "kill") {
        el("realKillBtn").onclick = killClick;
        const realKillBtnW = el("realKillBtn").style.width  = `${((ui.objectSize * 0.09375) * 1.90625) * 1.5}px`;
        el("realKillBtn").style.left = `${(ui.objectSize - parseInt(realKillBtnW)) / 2}px`;
        el("realKillBtn").style.height  = `${(ui.objectSize * 0.09375) * 1.5}px`;
    }
    if (page == "bestiary") paintInkStains(el('innerTextScroll'));
    if (page == "cemetery") paintCemetery(el('innerTextScroll'));
    if (ui.scrollCurrentContent == "kill") placeScrollTabs("kill");
}

// The Kill button asks twice (the author): the first press opens a small parchment like the
// cemetery's notes above it; the second press, while it shows, kills. Tapping the note closes it.
function killClick() {
    const wrap = el("killBtnWrap"), btn = el("realKillBtn");
    if (!wrap || !btn) return;
    if (wrap.querySelector('.alertNote')) { stats.count("world.wizardsKilledByGod"); return realKill(); }
    stats.count("god.killAsked");
    const width = Math.min(wrap.clientWidth * 0.92, btn.offsetWidth * 2.4);
    const note = alertScroll([
        `Click <b>Kill</b> again to kill <b>${state.player.name}</b>.`,
        'It is permanent.',
    ], width, `left:${(wrap.clientWidth - width) / 2}px; bottom:${btn.offsetHeight * 1.15}px`);
    note.className = 'alertNote';
    note.onclick = () => { note.remove(); stats.count("god.killTakenBack"); };
    wrap.appendChild(note);
}

// Forgetting a secret quest (it happens only once) asks twice, like the Kill button: the first press opens a small
// parchment note over the row; pressing the same X again, while it shows, forgets it. Tapping the note closes it.
function askForgetSecret(btn, what) {
    const row = btn.closest('.questRow');
    if (!row) return;
    row.parentElement.querySelectorAll('.alertNote').forEach((n) => n.remove());
    ui.questConfirm = what;
    row.style.position = 'relative';
    const width = Math.min(row.clientWidth * 0.8, ui.em * 16);
    const note = alertScroll([
        'Press <b>X</b> again to forget this quest.',
        'It comes only once.',
    ], width, `right:${btn.offsetWidth}px; top:100%`);
    note.className = 'alertNote';
    note.onclick = (e) => { e.stopPropagation(); note.remove(); ui.questConfirm = null; };
    row.appendChild(note);
}

// How each tabbed scroll redraws its front page.
const PAGE_RENDER = { wizard: updateWizard, journal: updateJournal, records: updateRecords, kill: updateKill, map: localizarBocadillo, help: updateHelp };

export {
    counterText,
    isScrollClosing,
    localizarBocadillo,
    mapPageFor,
    scrollClose,
    scrollOpen,
    updateHelp,
    updateJournal,
    updateKill,
    updateRecords,
    updateWizard,
};
