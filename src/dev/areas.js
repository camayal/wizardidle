// Wizard Idle - dev mode for drawing named polygon areas on the world maps.

import { areas as savedAreas } from '../data/areas.js';
import { zones } from '../data/zones.js';
import { sidePanel } from './panel.js';
import { el } from '../ui/dom.js';

const SIZE = 500;
const MAPS = {
    above: 'img/ui/mapaboveground.png',
    ground: 'img/ui/mapa.png',
    under: 'img/ui/mapaunderground.png',
};
const MAP_NAMES = { above: 'Aboveground', ground: 'Ground', under: 'Underground' };
const clamp = (n) => Math.max(0, Math.min(1, n));

const areas = Object.create(null);
for (const area of savedAreas) {
    if (!area || typeof area.name !== 'string' || !area.name.trim() || !MAPS[area.map] || !Array.isArray(area.points)) continue;
    areas[area.name] = {
        name: area.name,
        map: area.map,
        points: area.points
            .filter((point) => Array.isArray(point) && point.length === 2 && point.every(Number.isFinite))
            .map(([x, y]) => [clamp(x), clamp(y)]),
    };
}

let tools, side, ui, images = {}, map = 'ground', activeName = '', dragging = -1, selected = -1;

function activeArea() {
    return activeName ? areas[activeName] : null;
}

function pointAt(e) {
    const rect = ui.canvas.getBoundingClientRect();
    return {
        x: clamp((e.clientX - rect.left) / rect.width),
        y: clamp((e.clientY - rect.top) / rect.height),
    };
}

function nearest(point) {
    const area = activeArea(), rect = ui.canvas.getBoundingClientRect();
    if (!area || !rect.width) return -1;
    const radius = 14 / rect.width;
    let found = -1, distance = radius * radius;
    for (let i = 0; i < area.points.length; i++) {
        const dx = area.points[i][0] - point.x, dy = area.points[i][1] - point.y;
        const d = dx * dx + dy * dy;
        if (d < distance) { found = i; distance = d; }
    }
    return found;
}

function draw() {
    if (!side) return;
    const ctx = ui.canvas.getContext('2d');
    const image = images[map];
    ctx.clearRect(0, 0, SIZE, SIZE);
    if (image && image.complete && image.naturalWidth) ctx.drawImage(image, 0, 0, SIZE, SIZE);

    const area = activeArea();
    if (area && area.points.length) {
        ctx.beginPath();
        area.points.forEach(([x, y], i) => i ? ctx.lineTo(x * SIZE, y * SIZE) : ctx.moveTo(x * SIZE, y * SIZE));
        if (area.points.length >= 3) ctx.closePath();
        if (area.points.length >= 3) {
            ctx.fillStyle = 'rgba(255, 190, 32, 0.24)';
            ctx.fill();
        }
        ctx.strokeStyle = '#ffdb55';
        ctx.lineWidth = 2;
        ctx.setLineDash([]);
        ctx.stroke();
        area.points.forEach(([x, y], i) => {
            const px = x * SIZE, py = y * SIZE;
            ctx.beginPath();
            ctx.arc(px, py, i === selected ? 8 : 6, 0, Math.PI * 2);
            ctx.fillStyle = i === selected ? '#ff4b3e' : '#fff';
            ctx.fill();
            ctx.strokeStyle = '#25201a';
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.fillStyle = '#17130f';
            ctx.font = 'bold 12px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(i + 1), px, py);
        });
    }
    ui.areaLabel.textContent = area
        ? `${area.name} · ${MAP_NAMES[map]} map · ${area.points.length} node${area.points.length === 1 ? '' : 's'}`
        : `${MAP_NAMES[map]} map · Select or create an area`;
    ui.clear.disabled = !area || !area.points.length;
    ui.undo.disabled = !area || !area.points.length;
    ui.delete.disabled = !area;
}

function refreshAreaOptions() {
    ui.areaSelect.replaceChildren(new Option('Select an area', ''));
    for (const name of Object.keys(areas).sort((a, b) => a.localeCompare(b))) {
        ui.areaSelect.add(new Option(name, name));
    }
    ui.areaSelect.value = activeName;
}

function selectArea(name) {
    activeName = name;
    selected = -1;
    if (activeArea()) {
        map = activeArea().map;
        ui.mapSelect.value = map;
    }
    draw();
}

function setMap(nextMap) {
    map = nextMap;
    if (activeArea()) {
        activeArea().map = map;
        ui.status.textContent = 'Unsaved changes.';
    }
    if (!images[map]) {
        const image = new Image();
        image.onload = draw;
        image.onerror = () => { if (side) ui.status.textContent = `Could not load map: ${MAPS[map]}`; };
        image.src = MAPS[map];
        images[map] = image;
    }
    draw();
}

export function open(devTools) {
    tools = devTools;
    tools.setSpeed(1);
    tools.resetScene();
    side = sidePanel('right', 'Areas', () => close());
    side.maxWidth = 650;
    el('console').style.visibility = 'hidden';
    el('backConsole').style.visibility = 'hidden';
    side.body.innerHTML = `
        <div class="row"><label>Map <select data-id="mapSelect"><option value="above">Aboveground</option><option value="ground">Ground</option><option value="under">Underground</option></select></label>
            <label>Area <select data-id="areaSelect"></select></label></div>
        <div class="row"><input data-id="name" type="text" list="areaNameSuggestions" placeholder="Region name or custom area"><datalist id="areaNameSuggestions"></datalist>
            <button data-id="create">Create area</button></div>
        <div data-id="areaLabel" class="muted"></div>
        <canvas data-id="canvas" width="${SIZE}" height="${SIZE}" tabindex="0"
            style="width:100%;height:auto;display:block;image-rendering:pixelated;cursor:crosshair;touch-action:none"></canvas>
        <div class="row"><button data-id="undo">Remove last node</button><button data-id="clear">Clear nodes</button>
            <button data-id="delete">Delete area</button></div>
        <div class="muted">Select or create an area, then click the map to add nodes. Drag a node to move it; right-click a node to remove it. Three or more nodes make a filled polygon.</div>
        <div class="row"><button data-id="save">Save to src/data/areas.js</button></div>
        <div data-id="status" class="note" role="status" aria-live="polite"></div>`;
    ui = {};
    side.body.querySelectorAll('[data-id]').forEach((node) => { ui[node.dataset.id] = node; });
    const suggestions = side.body.querySelector('#areaNameSuggestions');
    for (const name of [...new Set(Object.values(zones).map((region) => region.name))].sort((a, b) => a.localeCompare(b))) {
        suggestions.appendChild(new Option(name, name));
    }
    ui.areaSelect.add(new Option('Select an area', ''));
    ui.areaSelect.onchange = () => selectArea(ui.areaSelect.value);
    ui.mapSelect.value = map;
    ui.mapSelect.onchange = () => setMap(ui.mapSelect.value);
    ui.create.onclick = () => {
        const name = ui.name.value.trim();
        if (!name) { ui.status.textContent = 'Enter a name for the area first.'; return; }
        if (Object.hasOwn(areas, name)) { ui.status.textContent = `An area named "${name}" already exists.`; return; }
        areas[name] = { name, map, points: [] };
        activeName = name;
        ui.name.value = '';
        refreshAreaOptions();
        ui.status.textContent = 'Unsaved changes.';
        draw();
    };
    ui.name.onkeydown = (e) => {
        if (e.key === 'Enter') ui.create.click();
    };
    ui.undo.onclick = () => {
        const area = activeArea();
        if (!area) return;
        area.points.pop();
        selected = -1;
        ui.status.textContent = 'Unsaved changes.';
        draw();
    };
    ui.clear.onclick = () => {
        const area = activeArea();
        if (!area) return;
        area.points = [];
        selected = -1;
        ui.status.textContent = 'Unsaved changes.';
        draw();
    };
    ui.delete.onclick = () => {
        if (!activeArea()) return;
        delete areas[activeName];
        activeName = '';
        selected = -1;
        refreshAreaOptions();
        ui.status.textContent = 'Unsaved changes.';
        draw();
    };
    ui.save.onclick = async () => {
        const button = ui.save, status = ui.status;
        button.disabled = true;
        status.textContent = 'Saving areas...';
        try {
            const payload = Object.keys(areas).sort((a, b) => a.localeCompare(b)).map((name) => areas[name]);
            const response = await fetch('/areas/save', { method: 'POST', body: JSON.stringify({ areas: payload }) });
            const message = await response.text();
            if (!response.ok) throw new Error(message || `Save failed (${response.status}).`);
            status.textContent = message;
        } catch (error) {
            status.textContent = `Not saved: ${error.message}`;
        } finally {
            button.disabled = false;
        }
    };
    ui.canvas.oncontextmenu = (e) => {
        e.preventDefault();
        const index = nearest(pointAt(e)), area = activeArea();
        if (index < 0 || !area) return;
        area.points.splice(index, 1);
        selected = -1;
        ui.status.textContent = 'Unsaved changes.';
        draw();
    };
    ui.canvas.onpointerdown = (e) => {
        if (e.button !== 0) return;
        const area = activeArea();
        if (!area) { ui.status.textContent = 'Select or create an area before editing nodes.'; return; }
        const point = pointAt(e), index = nearest(point);
        if (index >= 0) {
            dragging = selected = index;
            ui.canvas.setPointerCapture(e.pointerId);
        } else {
            area.points.push([point.x, point.y]);
            selected = area.points.length - 1;
            ui.status.textContent = 'Unsaved changes.';
            draw();
        }
        e.preventDefault();
    };
    ui.canvas.onpointermove = (e) => {
        if (dragging < 0) return;
        const area = activeArea();
        if (!area) return;
        const point = pointAt(e);
        area.points[dragging] = [point.x, point.y];
        ui.status.textContent = 'Unsaved changes.';
        draw();
    };
    const finishDrag = () => {
        if (dragging < 0) return;
        dragging = -1;
    };
    ui.canvas.onpointerup = finishDrag;
    ui.canvas.onpointercancel = finishDrag;
    activeName = Object.keys(areas).sort((a, b) => a.localeCompare(b))[0] || '';
    if (activeArea()) map = activeArea().map;
    refreshAreaOptions();
    setMap(map);
}

export function close(resume = true) {
    if (!side) return;
    side.close();
    side = null;
    ui = null;
    el('console').style.visibility = '';
    el('backConsole').style.visibility = '';
    if (resume) tools.closed();
}
