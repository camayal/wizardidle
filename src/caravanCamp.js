// Wizard Idle - the caravan's camp as a moving home (Chapter I, Path A; author, 2026-12-10). The escort and the five waves stay at la_Pradera4; once the camp is
// won it is pitched at a TRANSITORY stage (data/zones.js CAMP_STAGES, one per caravan region: Prairie, Desert, Tundra, Dunes) set a little way off one ordinary
// stage (its anchor) and linked to it only. Its picture is a bare filling floor of that region (no props) with the house wagon (src/homes.js). It moves every
// config.home.campDays days: the day system (not built yet) calls campDayPassed(); until then it stays where it was pitched.
//   state.main.camp = { stage, anchor, layer, x, y, floor, moves, days }: x, y in map px (the 250 px maps), floor the art of its picture, moves how often it has moved.
import { state } from './state.js';
import { config } from './config.js';
import { places, zones, CAMP_ZONES, campStageOf } from './data/zones.js';
import { floors } from './data/filling.js';
import { byName, campNow, moves, neighbors, pointSpot, SIZE } from './travelGraph.js';
import { wallsClosed, mainStep } from './mainQuest.js';
import { stats } from './stats.js';
import { run } from './runtime.js';
import { printIn, showStage } from './ui/render.js';
const print = (t) => printIn('quests')(t);

export const FIRST_ANCHOR = 'la_Pradera4';      // where the camp was defended: it is first pitched beside it
const OFF_PX = 9;           // how far from its anchor the camp stands, in map px (under config.travel.sceneLength: one filling scene on the way in)
const MARK_OLD = 'home_wagon@la_Pradera4', MARK = 'home_wagon@camp';

// A small seeded random over the wizard's seed and a key (the same wizard always pitches the same camps in the same order).
function seeded(key) {
    let h = (state.seed || 1) ^ 0x2545f491;
    for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 2654435761);
    return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
}
const pick = (rnd, list) => list[Math.floor(rnd() * list.length)];

// The camp's stage while it is his home, or ''.
export const campStage = () => { ensureCamp(); const c = campNow(); return c ? c.stage : ''; };
// The caravan's scenes belong to the story (author, 2026-12-10): la_Pradera4 while the escort and the defence are on, and the camp's own stage once it is his home.
// Nothing random happens there: no errand names them, the random walk does not pick them, and the events are only the story's own (the escort's arrival, the
// defence waves, the farewell) and resting at home (events.js event(), exploreEV; travel.js randomPool; quests.js stagesOf).
export const storyScene = (scene) => {
    const s = mainStep(), id = s ? s.id : '';
    return !!scene && (isCampStage(scene) || ((id === 'reunite' || id === 'defend') && String(scene).toLowerCase() === FIRST_ANCHOR.toLowerCase()));
};
export const isCampStage = (scene) => !!scene && String(scene).toLowerCase() === campStage().toLowerCase();
// The floor its picture is made on (an art name), or '' when the scene is not the camp.
export const campFloor = (scene) => isCampStage(scene) ? campNow().floor : '';

// Pitch the camp beside `anchor` (a stage of a caravan region): a short way along one of the anchor's own roads, so it reads as near it on the map.
function pitch(anchor, n) {
    const zone = places[anchor].zone, rnd = seeded(`camp${n}`);
    const a = pointSpot(anchor);
    const ways = moves(anchor).filter((s) => !places[s].transitory && pointSpot(s) && pointSpot(s).layer === a.layer);
    const to = ways.length ? pointSpot(pick(rnd, ways)) : { x: a.x + 1, y: a.y };
    const dx = (to.x - a.x) * SIZE, dy = (to.y - a.y) * SIZE, len = Math.hypot(dx, dy) || 1;
    const fl = floors[zone] || {};
    const m = state.main;
    m.camp = { stage: campStageOf(zone), anchor, layer: a.layer, x: Math.round(a.x * SIZE + dx / len * OFF_PX), y: Math.round(a.y * SIZE + dy / len * OFF_PX),
        floor: pick(rnd, [...(fl.road || []), ...(fl.off || [])]), moves: n, days: 0 };      // any leg of the region: a road floor or an open one (author)
    Object.assign(places[m.camp.stage], { x: m.camp.x / SIZE, y: m.camp.y / SIZE });      // anything reading the place's own spot finds the camp where it stands
    const marks = state.marks || (state.marks = []);
    state.marks = marks.filter((k) => k !== MARK_OLD && !k.startsWith('rescuer_pagan@'));      // the camp's mark stands for the caravan too: one marker, not two (author, 2026-12-10)
    if (!state.marks.includes(MARK)) state.marks.push(MARK);
}

// The camp is won (mainQuest.js completeStep, the `defend` step's finish): it is pitched beside the place it was defended.
export function setCamp(anchor = FIRST_ANCHOR) {
    pitch(anchor, 0);
    stats.count('home.campPitched');
}

// A wizard saved before the camp moved (home 'wagon', no camp yet): the camp is pitched beside la_Pradera4 and the old map mark moves with it.
export function ensureCamp() {
    const m = state.main;
    if (m && m.home === 'wagon' && !m.camp && byName[FIRST_ANCHOR] !== undefined) { pitch(FIRST_ANCHOR, 0); m.props = (m.props || []).filter((k) => k !== 'wagon'); }
    if (m && m.home === 'wagon' && (state.marks || []).some((k) => k.startsWith('rescuer_pagan@'))) state.marks = state.marks.filter((k) => !k.startsWith('rescuer_pagan@'));      // a save with both markers keeps only the camp's
}

// Where it may go next: any stage of a caravan region with a road of its own in that region, not shut by the story, not where it stands now.
function anchors(now) {
    return Object.keys(places).filter((s) => {
        const p = places[s];
        return CAMP_ZONES.includes(p.zone) && !p.transitory && !p.district && byName[s] !== undefined && s !== now && !wallsClosed(p.zone)
            && neighbors(s).length > 0 && moves(s).some((t) => !places[t].transitory);      // real links in the graph, not only the old typed lists
    });
}

// The caravan packs up and pitches its camp somewhere else (the day system calls this through campDayPassed; the dev tests call it directly).
// If he stands in the camp he is left at its old anchor, on the road. Returns the new camp's stage, or '' when there is no camp.
export function moveCamp() {
    ensureCamp();
    const c = campNow();
    if (!c) return '';
    const list = anchors(c.anchor);
    if (!list.length) return c.stage;
    const here = state.zone.current + state.zone.stage;
    if (here === c.stage) { state.zone.current = places[c.anchor].zone; state.zone.stage = Number(c.anchor.match(/\d+$/)[0]); }
    const n = (c.moves || 0) + 1;
    pitch(pick(seeded(`campAnchor${n}`), list), n);
    stats.count('home.campMoved');
    const zone = places[state.main.camp.anchor].zone;
    print(`<i>The caravan has packed up and rolled on. Word on the road says it has made camp in the ${zones[zone].name} now.</i>`);
    if (here === c.stage && !run.simulation) showStage();
    return state.main.camp.stage;
}

// The day system (to come) calls this once per day that passes: after config.home.campDays days the camp moves (author, 2026-12-10: every 3 days).
export function campDayPassed() {
    ensureCamp();
    const c = campNow();
    if (!c) return;
    c.days = (c.days || 0) + 1;
    if (c.days >= config.home.campDays) moveCamp();
}

// He walks into the camp to rest (events.js arriveToRest): out of the scene he is in and into the camp's, in the same region. false when he is there already or there is no camp.
export function walkToCamp(walkThroughScene) {
    const s = campStage();
    if (!s || state.zone.current + state.zone.stage === s || places[s].zone !== state.zone.current) return false;
    stats.count('home.walkedToCamp');
    walkThroughScene(() => { state.zone.stage = Number(s.match(/\d+$/)[0]); showStage(); }, null);
    return true;
}
