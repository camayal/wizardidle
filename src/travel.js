// Wizard Idle v2 - Moving around: changing zone, moving between the stages of a zone, picking backgrounds.
// Code from v1 (hand-written by Carlos Alonso Maya Lastra), split into modules in phase 3.

import { places, zones } from './data/zones.js';
import { deadEndAt, discover, isPortalTop, portalAtBase, sleepingVisit, toll } from './secretRoutes.js';
import { connectorsBetween, destinations, moves, reachesPoint, spotX } from './travelGraph.js';
import { castleStair, arrivalScene, crossroadsStages, borderScenes, bridgeLeftZone, connectorScenes, DOOR_STOP, gateDoors, mouthDoors, pierSteps, STAIR_DOOR, STAIR_MID, stairDoors, stairScenes, towerStairFloor } from './data/connectors.js';
import { fillingLegs } from './fillingScenes.js';
import { storyScene } from './caravanCamp.js';
import { pickRandomItem, YesOrNot } from './utils.js';
import { state } from './state.js';
import { stats } from './stats.js';
import { milestone } from './milestones.js';
import { run, ui } from './runtime.js';
import { endEvent, event, nextEvent, startEvent } from './events.js';
import { startCrossingFight } from './combat.js';
import * as loop from './loop.js';
import { config } from './config.js';
import { addXP } from './wizard.js';
import { steer, onStep, meetArrive } from './quests.js';
import { hotspots } from './data/hotspots.js';
import { PORTALS, PORTAL_ROOM, PORTAL_TOP_X } from './data/portals.js';
import { playTowerPan, towerFirstArrival } from './ui/towerPan.js';
import { drawWizard, fadeScene, loadBackground, printIn, setFacing, showStage, walkAcross, walkDeadEnd, walkVanish, walkThroughScene, walkWizardTo, wizardName } from './ui/render.js';
const print = printIn('journey');      // the console category (Settings: Text in the console)

const OFF_SCENE_RIGHT = 240, OFF_SCENE_LEFT = -72;     // just past the scene's edges (ui/render.js)

// The walking steps (render.walkAcross) of each kind of connector.
const bridgeSteps = (c, dir) => (dir > 0 ? connectorScenes[c] : connectorScenes[c].slice().reverse()).map(scene => ({ scene, dir }));      // after the last step render.walkAcross always walks him in from the edge he was heading to
const stairSteps = (ground, up) => (up ? stairScenes[ground].scenes : stairScenes[ground].scenes.slice().reverse()).map(scene => ({ scene, dir: up ? 1 : -1 }));
// A cave or mine mouth, or the ladder: he walks to the opening of the first scene (left to right), the scene fades
// into the second, and he walks on from the opening there.
const doorSteps = (a, b) => [
    { scene: a, dir: 1, end: mouthDoors[a] - DOOR_STOP, fade: true },
    { scene: b, dir: 1, start: mouthDoors[b] - DOOR_STOP },
];
// The door a scene marks (Modes > Hotspots: an exit; `to` narrows it), as an x in scene px, or `fallback`.
const doorOf = (scene, fallback, to) => {
    const h = (hotspots[String(scene).toLowerCase()] || []).find((s) => s.kind === "exit" && (!to || s.to === to));
    return h ? h.x + h.w / 2 : fallback;
};
// A walk inside the scene he already stands in: no walking out of it and back in, he goes from where he is to the door (dir: the side of the door).
const walkToDoor = (scene, door, rest) => {
    const here = ui.wizardOffset || 0, dir = door < 128 ? -1 : 1, stop = door - DOOR_STOP;
    const shown = ui.currentBackGround && String(ui.currentBackGround).toLowerCase() === String(scene).toLowerCase();
    return { scene, dir, end: shown ? (dir > 0 ? Math.max(stop, here) : Math.min(stop, here)) : stop, ...(shown ? { start: here, exit: here } : {}), fade: true, ...rest };
};
// A gate (the Tower's): the same walk as a mouth, left to right going in; going out he walks right to left up to the door, the scene fades and
// the real stage (the exterior, shown as the gate, outside) takes over. The inside scene has a name ending in _in.
// The Tower's vestibule (the stage inside the gate) marks its own door to the outside (hotspot exit "exittower"): then the inside gate scene is
// not shown at all, he walks to the vestibule's door, the scene fades and he comes out of the gate door; going in he appears at the vestibule's door.
const gateSteps = (a, b, origin, target) => {
    const into = b.endsWith("_in"), room = into ? target : origin;
    const roomDoor = (hotspots[room.toLowerCase()] || []).find((h) => h.kind === "exit" && h.to === "exittower");
    const outside = into ? a : b, outDoor = doorOf(outside, gateDoors[outside]);
    if (roomDoor) {
        const inDoor = roomDoor.x + roomDoor.w / 2;
        return into ? [walkToDoor(a, outDoor, { land: inDoor - DOOR_STOP })] : [walkToDoor(origin, inDoor, { land: outDoor - DOOR_STOP })];
    }
    return into
        ? [{ scene: a, dir: 1, end: gateDoors[a] - DOOR_STOP, fade: true }, { scene: b, dir: 1, start: gateDoors[b] - DOOR_STOP }]
        : [{ scene: a, dir: -1, end: gateDoors[a] - DOOR_STOP, fade: true }];
};
// A change of floor in the Tower: he walks to the door of the stair room he is in (and the scene fades), crosses that floor's stair scene
// (up left to right, down right to left) and the scene fades into the stair room of the other floor.
// The stair scene fades out in its middle (also the top one). The room he comes out in, when it marks its stair door, is entered through that door
// and he walks on out of it (`stay`: no walk to his usual place), so the next room follows at once (pickRandomBackgroundForCurrentZone).
// A hop ends in the stair scene of the floor he arrives at (he stands in its middle, `stay`): the next move decides what follows. If it climbs on, the room is
// never shown: that stair scene just fades again (fromStair: it is already on screen) and the next floor's stair scene follows; otherwise leaveStair walks him
// right out of it and into the room (pickRandomBackgroundForCurrentZone).
const towerStairSteps = (origin, chain, target, fromStair) => {
    const stair = chain.filter((c) => towerStairFloor(c) >= 0);
    const up = towerStairFloor(stair[stair.length - 1]) > towerStairFloor(stair[0]);
    const dir = up ? 1 : -1, mid = { dir, start: STAIR_MID, end: STAIR_MID, fade: "slow" };      // stair after stair: a long gentle fade, no flash
    const first = { scene: stair[0], dir, end: STAIR_MID, fade: "slow" };
    const steps = [];
    if (fromStair) steps.push({ ...mid, scene: stair[0], exit: STAIR_MID });      // already standing in the middle of this stair scene
    // floor 7 has no stair room: any of its rooms can lead to the stair, so he just walks out of the scene to the right and the stair scene follows
    else if (stair[0] === "la_torre_escalera_cima") steps.push({ ...first, exit: OFF_SCENE_RIGHT });
    else steps.push(walkToDoor(origin, doorOf(origin, stairDoors[origin] ?? STAIR_DOOR, "stairs")), first);      // the door the author marked (exit to "stairs")
    for (const s of stair.slice(1, -1)) steps.push({ ...mid, scene: s });
    if (stair.length > 1) steps.push({ ...mid, scene: stair[stair.length - 1], fade: false, land: STAIR_MID, stay: true });
    return steps;
};
// He leaves the stair scene he stands in (the middle) to the right, the scene fades and he is in `room`, at its stair door when it marks one.
const leaveStair = (room, then) => {
    const door = doorOf(room, null, "stairs");
    walkWizardTo(OFF_SCENE_RIGHT, () => fadeScene(() => { loadBackground(room); ui.wizardOffset = door != null ? door - DOOR_STOP : OFF_SCENE_LEFT; },
        () => door != null ? then() : walkWizardTo(0, then)));
};
const LADDER = "ladder_cueva4_mina2", LADDER_CAVE = "ladder_cueva4_mina2_cave", LADDER_MINE = "ladder_cueva4_mina2_mine";

// The connector scenes between two stages as walking steps, or null when the trip has none.
// A bridge is entered from the side he stands on (origin east of the bridge: he walks west); stairs by
// going up or down; a mouth always left to right, stopping at its opening and fading into its twin.
function crossing(origin, target, fromStair = false) {
    const walk = crossingSteps(origin, target, fromStair);
    if (walk && walk.steps.some((s) => s.exit != null || s.stay || s.land != null)) { planFight(walk.steps); return walk; }      // the Tower's stairs and doors: no filling scenes
    const fill = origin === target ? { before: [], after: [] } : fillingLegs(origin, target);
    if (!fill.before.length && !fill.after.length) { if (walk) planFight(walk.steps); return walk; }
    if (!walk) return { steps: fill.before.concat(fill.after).map((s) => ({ ...s, dir: 1 })), dir: 1, passOn: false, fillingOnly: true };      // a plain move: only filling scenes (no fights: they would wake a travelling event)
    const crossed = walk.steps.map((s, i) => i === walk.steps.length - 1 && fill.after.length && !s.fade ? { ...s, fade: 'soft' } : s);      // the connector fades lightly into the filling scenes after it (and the ones before it already fade into it)
    const steps = [...fill.before.map((s) => ({ ...s, dir: walk.steps[0].dir })), ...crossed, ...fill.after.map((s) => ({ ...s, dir: walk.steps[walk.steps.length - 1].dir }))];
    planFight(steps);
    return { ...walk, steps, dir: steps[0].dir };
}

// Which way a bridge is walked from a stage: 1 left to right (the stage is west of it), -1 right to left.
function bridgeDir(c, origin) {
    const x = spotX(origin), bx = spotX(c);
    const east = bridgeLeftZone[c] ? places[origin].zone === bridgeLeftZone[c]      // art with a known zone on its left
        : !(x !== undefined && bx !== undefined && x > bx);
    return east ? 1 : -1;
}

// The Prairie crossroads as a gate: out to the middle and the scene fades; in from the middle, walking left to his place.
function crossroadsSteps(origin, target) {
    const out = crossroadsStages[origin], into = crossroadsStages[target], zo = places[origin].zone, zt = places[target].zone;
    if (out && out.hub.includes(zt)) return { steps: [walkToDoor(origin, doorOf(origin, out.mid, zt), {})], dir: 1, passOn: false };
    if (into && into.hub.includes(zo)) {
        const door = doorOf(target, into.mid, zo) - DOOR_STOP;
        return { steps: [{ scene: target, dir: -1, start: door, end: 0, land: 0 }], dir: -1, passOn: false };
    }
    return null;
}

function crossingSteps(origin, target, fromStair = false) {
    const gate = crossroadsSteps(origin, target);
    if (gate) return gate;
    // within one zone a connector only passes the trip on (all the Town's stages link to the same bridge): no crossing, except a gate
    const chain = connectorsBetween(origin, target), steps = [];
    if (places[origin].zone === places[target].zone && !chain.some(c => gateDoors[c] !== undefined || towerStairFloor(c) >= 0 || castleStair(c))) return null;
    for (let i = 0; i < chain.length; i++) {
        const c = chain[i];
        if (borderScenes[c]) {
            const b = borderScenes[c];
            steps.push({ scene: b.scene, dir: 1, mirror: places[origin].zone !== b.left, border: true });
        } else if (connectorScenes[c]) {
            steps.push(...bridgeSteps(c, bridgeDir(c, origin)));
        } else if (stairScenes[c] || Object.values(stairScenes).some(s => s.top === c)) {
            const ground = stairScenes[c] ? c : Object.keys(stairScenes).find(k => stairScenes[k].top === c);
            if (c !== ground || !chain.includes(stairScenes[c].top)) continue;   // the top point is handled with its ground point
            steps.push(...stairSteps(c, chain.indexOf(c) < chain.indexOf(stairScenes[c].top)));
        } else if (towerStairFloor(c) >= 0) {
            if (!steps.length) steps.push(...towerStairSteps(origin, chain, target, fromStair));      // the whole run of stair points is one crossing
        } else if (c === LADDER) {
            const fromCave = places[origin].zone === "la_Cueva";
            steps.push(...(fromCave ? doorSteps(LADDER_CAVE, LADDER_MINE) : doorSteps(LADDER_MINE, LADDER_CAVE)));
        } else if (gateDoors[c] !== undefined && chain[i + 1] && gateDoors[chain[i + 1]] !== undefined) {
            steps.push(...gateSteps(c, chain[++i], origin, target));
        } else if (mouthDoors[c] !== undefined && chain[i + 1] && mouthDoors[chain[i + 1]] !== undefined) {
            steps.push(...doorSteps(c, chain[++i]));
        }
    }
    return steps.length ? { steps, dir: steps[0].dir, passOn: steps.some((s) => s.stay) } : null;
}

// Dev tools: a pair of stages {from, to} whose real trip walks exactly these steps (same scenes, same directions),
// or null. The pier is a dead end: the same stage both ways.
const sigOf = (steps) => steps.map((s) => `${s.scene}/${s.dir}`).join();
const pairCache = {};
export function stagesFor(steps) {
    const key = sigOf(steps);
    if (key in pairCache) return pairCache[key];
    let found = null;
    const names = Object.keys(places);
    if (steps[0].scene === "pier_land") {
        const p = names.find((n) => reachesPoint(n, "pier"));
        found = p ? { from: p, to: p } : null;
    }
    for (let i = 0; !found && i < names.length; i++) {
        for (const b of names) {
            if (places[names[i]].zone === places[b].zone) continue;
            const w = crossingSteps(names[i], b);
            if (w && sigOf(w.steps) === key) { found = { from: names[i], to: b }; break; }
        }
    }
    return (pairCache[key] = found);
}

// A fight on a crossing: now and then one of its scenes stops him for a normal fight of the zone he is entering.
// Going left to right he stands in his usual place (offset 0); right to left the whole fight is mirrored
// (render.setFacing) and he stands in the mirror image of it, offset 160, so nothing jumps. Not on stairs, ladders or the pier.
const FIGHT_SPOT_LEFT = 0, FIGHT_SPOT_RIGHT = 160;
// force: the dev tools ask for the fight (and the walk is not a changeLocality event).
function planFight(steps, force = false) {
    if (!force && (run.towerWalk || !YesOrNot(config.balance.pFightInCrossing, 0))) return;      // (the dev Tower walks have no fights)
    const ok = steps.filter((s) => {
        if (/^(stairs|ladder|pier|la_torre_escalera)/.test(s.scene) || s.exit != null) return false;     // no fights on stairs, ladders, the pier or a Tower floor change
        const spot = s.dir > 0 ? FIGHT_SPOT_LEFT : FIGHT_SPOT_RIGHT;
        const from = s.start != null ? s.start : s.dir > 0 ? OFF_SCENE_LEFT : OFF_SCENE_RIGHT;
        const to = s.end != null ? s.end : s.dir > 0 ? OFF_SCENE_RIGHT : OFF_SCENE_LEFT;
        return (spot - from) * s.dir > 0 && (to - spot) * s.dir > 0;      // the walk of this scene passes the spot
    });
    if (!ok.length) return;
    const step = ok[Math.floor(Math.random() * ok.length)];
    step.fightSpot = step.dir > 0 ? FIGHT_SPOT_LEFT : FIGHT_SPOT_RIGHT;
    step.fight = (resume) => crossFight(step.dir, step.fightSpot, resume, !force);
    return step;
}

// Dev tools: the same walk with a fight on it (the first scene that can have one); false when no scene can.
export function withFight(steps) {
    const copy = steps.map((s) => ({ ...s }));
    return planFight(copy, true) ? copy : null;
}

// He stops where he is (the travelling event waits), the fight runs as an ordinary event, and when he wins the
// travelling event goes on. If he falls the crossing is given up and he lies in the stage he was heading to.
function crossFight(dir, spot, resume, resumeEvent = true) {
    const saved = run.multipleEventsCounter;
    loop.stop("event");
    run.multipleEventsCounter = 0;
    ui.wizardOffset = 0;
    if (!run.simulation) drawWizard();
    setFacing(dir > 0 ? 1 : -1);
    stats.count("travel.crossingFights");
    print(`${wizardName()} is stopped on the way`);
    run.crossFightAbort = () => { setFacing(1); ui.wizardOffset = 0; showStage(); };
    startCrossingFight(() => {
        const goOn = () => {
            setFacing(1);
            ui.wizardOffset = spot;
            run.crossFightAbort = undefined;
            run.multipleEventsCounter = saved;
            if (resumeEvent) startEvent(changeLocality);      // (a dev walk has no travelling event to wake)
            resume();
        };
        // the last spell frames still play on the mirrored canvas: wait for them before un-mirroring
        const wait = (run.spellUntil || 0) - performance.now();
        if (wait > 0) setTimeout(goOn, wait); else goOn();
    });
}

// Dev tools: every connector walk as {label, steps}, to force a crossing in the game (src/dev/tests.js).
function connectorTests() {
    const list = [];
    for (const c of Object.keys(connectorScenes)) {
        list.push({ label: `${c}: west to east`, steps: bridgeSteps(c, 1) }, { label: `${c}: east to west`, steps: bridgeSteps(c, -1) });
    }
    for (const [b, d] of Object.entries(borderScenes)) {
        list.push({ label: `${b}: left to right`, steps: [{ scene: d.scene, dir: 1 }] }, { label: `${b}: right to left`, steps: [{ scene: d.scene, dir: -1 }] });
    }
    for (const g of Object.keys(stairScenes)) {
        list.push({ label: `${g}: up`, steps: stairSteps(g, true) }, { label: `${g}: down`, steps: stairSteps(g, false) });
    }
    list.push({ label: "ladder: cave to mine (down)", steps: doorSteps(LADDER_CAVE, LADDER_MINE) },
        { label: "ladder: mine to cave (up)", steps: doorSteps(LADDER_MINE, LADDER_CAVE) });
    const mouths = Object.keys(mouthDoors).filter(k => !k.endsWith("_under") && k.startsWith("mouth_"));
    for (const m of mouths) {
        list.push({ label: `${m}: in`, steps: doorSteps(m, `${m}_under`) }, { label: `${m}: out`, steps: doorSteps(`${m}_under`, m) });
    }
    list.push({ label: "pier: out and back", steps: pierSteps });
    const pierFrom = Object.keys(places).find(n => connectorsBetween(n, "pier").some(c => connectorScenes[c]));
    if (pierFrom) list.push({ label: `pier from ${pierFrom}, over its bridge`, steps: pierWalk(pierFrom) });
    return list;
}

// Dev tools: put him in a stage of region `from` and make him walk to a stage of region `to` (zone ids, as in `zones`),
// through the real connectors between them when there are some (a pair of stages with a crossing is preferred).
// Returns a text for the console, or null when a region has no stages.
function regionTrip(from, to, onArrive) {
    const names = Object.keys(places), ins = (z) => names.filter((n) => places[n].zone === z);
    const at = (n) => ({ current: places[n].zone, stage: Number(n.match(/\d+$/)[0]) });
    for (const a of ins(from)) {          // a pair with connector scenes between them first
        for (const b of ins(to)) {
            const w = crossingSteps(a, b);
            if (!w) continue;
            Object.assign(state.zone, at(a)); showStage();
            Object.assign(state.zone, at(b));
            walkAcross(w.steps, showStage, onArrive);
            return `${a} to ${b}: ${w.steps.map((x) => x.scene + (x.mirror ? " (mirrored)" : "")).join(", ")}`;
        }
    }
    // none: the way the game's links go, stage by stage (a stage at the edge of a zone is the border), shortest first
    const start = ins(from)[0], goal = new Set(ins(to));
    if (!start || !goal.size) return null;
    const prev = { [start]: null }, todo = [start];
    let end = null;
    while (todo.length && !end) {
        const n = todo.shift();
        for (const m of [...moves(n), ...destinations(n)]) {
            if (!places[m] || m in prev) continue;
            prev[m] = n; todo.push(m);
            if (goal.has(m)) { end = m; break; }
        }
    }
    if (!end) return null;
    const path = [];
    for (let n = end; n; n = prev[n]) path.unshift(n);
    Object.assign(state.zone, at(start)); showStage();
    const hop = (k) => {
        if (k >= path.length) { if (onArrive) onArrive(); return; }
        const a = path[k - 1], b = path[k], w = crossingSteps(a, b);
        Object.assign(state.zone, at(b));
        if (w) walkAcross(w.steps, showStage, () => hop(k + 1));
        else walkWizardTo(OFF_SCENE_RIGHT, () => { showStage(); ui.wizardOffset = OFF_SCENE_LEFT; walkWizardTo(0, () => hop(k + 1)); });
    };
    hop(1);
    return `${path.join(" > ")}: stage by stage along the game's links, a plain walk between stages`;
}

// The pier (a dead end): can he walk out on it from this stage, and the walk out and back to the same stage.
const canVisitPier = () => reachesPoint(state.zone.current + state.zone.stage, "pier");
// A pier linked through a bridge (the south bridge) is reached over its scenes, and he comes back over them.
function pierWalk(origin) {
    const bridges = connectorsBetween(origin, "pier").filter(c => connectorScenes[c]);
    return [...bridges.flatMap(c => bridgeSteps(c, bridgeDir(c, origin))), ...pierSteps,
        ...bridges.slice().reverse().flatMap(c => bridgeSteps(c, -bridgeDir(c, origin)))];
}
function visitPier(onArrive) {
    walkAcross(pierWalk(state.zone.current + state.zone.stage), showStage, onArrive);
}

// A portal tower's top is never a random pick (author, 2026-12-09): he goes up only by the goUp and usePortal events (run.portalTrip, set in events.js),
// or because a quest steers him there. On the top, the portal room is a choice only for usePortal; goUp takes him back down.
function randomPool(origin, list) {
    const free = list.filter((o) => !storyScene(o));      // the caravan's story scenes are never picked by chance (src/caravanCamp.js storyScene)
    if (free.length) list = free;
    if (portalAtBase(origin)) return list.filter((o) => o !== portalAtBase(origin).top);
    if (isPortalTop(origin)) return list.filter((o) => o !== PORTAL_ROOM);      // the portal is used only on a route (steer), never by a random pick
    return list;
}
// The step the goUp event forces: up to the top from its base; null otherwise.
function portalForced(origin, list) {
    const b = portalAtBase(origin), t = run.portalTrip;
    if (b && t && list.includes(b.top)) return b.top;
    return null;
}

// A hop between a tower's top and the Tower's portal room: where he melts away and where he appears (offsets are the spot's centre), or null.
// On the top the portal is the arch (PORTAL_TOP_X, not the stairs); in the room it is that tower's own portal (its exit spot).
function portalHop(from, to) {
    const p = Object.values(PORTALS).find((q) => (from === q.top && to === PORTAL_ROOM) || (from === PORTAL_ROOM && to === q.top));
    if (!p) return null;
    const inRoom = doorOf(PORTAL_ROOM, null, p.top);
    if (inRoom == null) return null;
    // rise: how high the portal hangs above his body centre (sprite px): the top's arch 26, the room's portals 34
    return from === p.top ? { out: PORTAL_TOP_X, land: inRoom, onTop: false, rise: { out: 26, in: 34 } } : { out: inRoom, land: PORTAL_TOP_X, onTop: true, rise: { out: 34, in: 26 } };
}

// Steps of travelling: leave the zone, enter a new one and show its legend.
function changeLocality() {
    run.multipleEventsCounter += 1;
    switch (run.multipleEventsCounter) {
    case 1:
        //get new zone
        state.zone.last = state.zone.current;
        {
            const origin = state.zone.current + state.zone.stage;
            getZone();
            run.crossing = crossing(origin, state.zone.current + state.zone.stage);
            const hop = portalHop(origin, state.zone.current + state.zone.stage);
            if (hop) {       // a portal (author, 2026-12-08): he walks to the portal itself, melts away and appears at the portal on the other side, then the event is over
                run.crossing = null; run.leavingFar = null;
                loop.stop("event");
                print(`${wizardName()} steps into the portal`);
                toll(origin, state.zone.current + state.zone.stage);
                walkVanish(hop.out - 48, 0, () => {
                    showStage();
                    meetArrive();
                    print(`${wizardName()} is entering the ${zones[state.zone.current].name}, ${pickRandomItem(zones[state.zone.current].legend)}`);
                }, hop.land - 48, () => { addXP(1); run.previousEvent = "changeLocality"; endEvent(); nextEvent(); }, hop.onTop, hop.rise);
                break;
            }
            // several scenes lie between the two regions (filling scenes, a bridge): he only sets out now and has left when the last one is behind him (author, 2026-12-07)
            run.leavingFar = run.crossing && run.crossing.steps.length > 1 ? state.zone.last : null;
            print(run.leavingFar ? `${wizardName()} sets out to leave the ${zones[state.zone.last].name}, bound for the ${zones[state.zone.current].name}` : `${wizardName()} left the ${zones[state.zone.last].name}`);
            toll(origin, state.zone.current + state.zone.stage);      // a secret route may cost health
        }
        // walks out of the scene to the right (to the left when a bridge is crossed west)
        if (!(run.crossing && run.crossing.steps[0].exit != null)) walkWizardTo(run.crossing && run.crossing.dir < 0 ? OFF_SCENE_LEFT : OFF_SCENE_RIGHT);      // (a walk to a door of this scene, the crossroads gate: he does not leave it first)
        break;
    case 2:
        if (run.crossing) {                  // over a bridge: its scenes first, then the new stage
            const { steps } = run.crossing;
            run.crossing = null;
            // the scenes of the crossing come first ("comes to the spring bridge"); he enters the zone when its own scene shows
            walkAcross(steps, () => {
                showStage();
                meetArrive();
                if (run.leavingFar) { print(`${wizardName()} has left the ${zones[run.leavingFar].name} behind`); run.leavingFar = null; }
                print(`${wizardName()} is entering the ${zones[state.zone.current].name}, ${pickRandomItem(zones[state.zone.current].legend)}`);
            });
            break;
        }
        //change background
        {
            const first = towerFirstArrival();      // the pan marks the Tower as seen, so ask before it plays
            const show = () => {
                const gate = state.towerSeen && arrivalScene[state.zone.current + state.zone.stage];      // he arrives at the Tower's gate (also after the first pan)
                if (gate) loadBackground(gate); else showStage();
                meetArrive();
                print(`${wizardName()} is entering the ${zones[state.zone.current].name}, ${pickRandomItem(zones[state.zone.current].legend)}`);
                ui.wizardOffset = OFF_SCENE_LEFT;    // and into the new zone from the left
            };
            const enter = () => fadeScene(() => { show(); }, () => walkWizardTo(0), undefined, "soft");
            // the camera climbs the Tower the first time (src/ui/towerPan.js); then the picture fades out into the gate scene where he stands
            if (first) playTowerPan({ onDone: (restore) => fadeScene(() => { restore(); show(); }, () => walkWizardTo(0)) });
            else enter();
        }
        break;
    case 3:
        //cancel the Interval, put 0 to the counter and trigger a new event
        addXP(1);
        run.previousEvent = "changeLocality";
        endEvent();
        nextEvent();
        //trigger event selecter
    }

};



// Move to another stage of the current zone. The stage is kept too: it was not, so the next
// move could pick the scene he was already in (the author: he walked to the same scene).
function pickRandomBackgroundForCurrentZone(onArrive, onScene, fromStair = false) {   // onScene: the new scene is shown (before he walks in)
    const origin = state.zone.current + state.zone.stage;
    const options = moves(origin);
    if (!options.length) { walkThroughScene(() => { if (onScene) onScene(); }, onArrive); return; }      // a stage with no way on (the Tower's exterior until the rooms are linked): he stays and walks through the same scene
    const noBack = options.filter((o) => !crossingSteps(origin, o));      // just out of the stair door he does not turn round into the stair again
    const pool = randomPool(origin, fromStair && noBack.length ? noBack : options);
    const randomLocality = (run.walkPick && run.walkPick(origin, options)) || portalForced(origin, options) || steer(origin, options) || (pool.length ? pickRandomItem(pool.join(",")) : null);
    if (!randomLocality) { walkThroughScene(() => { if (onScene) onScene(); }, onArrive); return; }      // the only way on was a portal tower's top: he stays     // a quest steers (src/quests.js)
    const change = () => {
        state.zone.stage = Number(randomLocality.match(/\d+$/));
        if (!(cross && cross.passOn)) loadBackground(state.towerSeen && arrivalScene[randomLocality] || randomLocality);      // (a stair hop stays in the stair scene) coming back to the exterior through the gate he stands at the gate
        stats.count(`explore.scene.${randomLocality}`);
        discover(randomLocality);      // a portal tower seen: a mark on his map
        onStep();
        if (onScene) onScene();
    };
    const cross = crossing(origin, randomLocality, fromStair);
    // A portal tower (data/portals.js): base to top and top to anywhere he melts away at the door spot the author marked (an exit hotspot) and appears at the next scene's own
    const portal = Object.values(PORTALS).find((p) => (p.base === origin && p.top === randomLocality) || p.top === origin || (origin === PORTAL_ROOM && p.top === randomLocality));
    const spot = (scene, other) => doorOf(scene, null, other) ?? doorOf(scene, null);      // the exit spot that points at `other`, else any exit spot (the portal room marks one in front of each portal)
    const go = () => {
        if (portal && spot(origin, randomLocality) != null) { const d = spot(origin, randomLocality), at = spot(randomLocality, origin); if (deadEndAt(origin)) sleepingVisit(origin); walkVanish(d - 48, deadEndAt(origin) ? deadEndAt(origin).stay : 0, change, at != null ? at - 48 : 0, onArrive, portal.top === randomLocality, portalHop(origin, randomLocality)?.rise ?? null); }
        else if (cross && !(cross.fillingOnly && deadEndAt(origin))) walkAcross(cross.steps, change, cross.passOn ? () => pickRandomBackgroundForCurrentZone(onArrive, onScene, true) : onArrive);
        else if (deadEndAt(origin)) { sleepingVisit(origin); walkDeadEnd(deadEndAt(origin).stop, deadEndAt(origin).stay, change, onArrive); }      // a dead end: out to its end, a stop, and back the way he came
        else walkThroughScene(change, onArrive);
    };
    if (fromStair && !(cross && cross.passOn)) leaveStair(origin, go); else go();      // he stands in a stair scene: climbing on stays there, anything else first walks out into the room
};


// Pick the next zone and stage from the current stage's destinations.
function getZone() {
    if (state.zone.current !== undefined) {
        stats.count("explore.zoneChanges");
        const origin = state.zone.current + state.zone.stage;
        const dest = destinations(origin), pool = randomPool(origin, dest);
        const randomLocality = (run.walkPick && run.walkPick(origin, dest)) || portalForced(origin, dest) || steer(origin, dest) || (pool.length ? pickRandomItem(pool.join(",")) : pickRandomItem(dest.join(",")))
        if (!dest.length || !/\D/.test(randomLocality || "")) { state.zone.stay = 0; return; }      // no way out of this stage (all shut): he stays where he is instead of crashing (stay reset: no restless loop)
        state.zone.current = randomLocality.match(/\D+/).toString();//extract no digits
        state.zone.stage = Number(randomLocality.match(/\d+/));//extract digits
        stats.count(`explore.zone.${state.zone.current}`);
        if (stats.get(`explore.zone.${state.zone.current}`) == 1) milestone("zone");      // a zone seen for the first time
        stats.count(`explore.scene.${randomLocality}`);
        onStep(true);      // (whoever waits there is drawn when the new scene shows: changeLocality meetArrive)
        state.zone.stay = 0;
        } else {
        state.zone.current = "la_Ciudad";//default start
    }
};


;


//Put first char in uppercase
;

export {
    connectorTests,
    regionTrip,
    canVisitPier,
    visitPier,
    changeLocality,
    pickRandomBackgroundForCurrentZone,
};
