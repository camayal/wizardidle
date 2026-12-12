// Wizard Idle v2 - quests (docs/plans/QUESTS.md): a goal plus a place to go. One quest at a time (state.quest), the
// others wait in a small queue (state.quests.queue). A quest has two phases: travelling (he follows the cheapest
// way to the target stage by stage, see steer/mode) and searching (he roams the target zone and does not leave
// until the target turns up: the longer he searches the likelier, and a long search sends the quest down the queue).
// Only the god cancels a quest. With no quest he wanders as always.
//
// state.quest = { id, kind, giver, text, target: {zone, enemy?, boss?, zones?, visited?}, phase, searched, secret, reward, since }
// kinds: wanted, explore, study, shrine, pilgrimage, hidden, delivery, seek; secrets: prism, medusa, rune, hidden (ingredients and crafting wait for professions, fishing later)

import { art } from './media.js';
import { zones, places, bossesOf } from './data/zones.js';
import { reachableBosses } from './spectra.js';
import { doneStory, GUILD_TELL, huntStory, LINES, pickFrom, REWARD_STORIES, SPOTS } from './data/questTexts.js';
import { enemySprites, enemyTypes } from './data/enemies.js';
import { config } from './config.js';
import { state } from './state.js';
import { logro } from './achievements.js';
import { stats } from './stats.js';
import { run, ui } from './runtime.js';
import { pickRandomItem, YesOrNot } from './utils.js';
import { byName, destinations, moves, route, travelCost, SIZE } from './travelGraph.js';
import { addXP, calculateFe } from './wizard.js';
import { loadNPC, printIn, updateHeading, wizardName } from './ui/render.js';
import { shamanSprite } from './rescuers.js';
import { GRUAIMIN, armOnStep, gruaiminDue, hunterSprite } from './gruaimin.js';
const print = printIn('quests');      // the console category (Settings: Text in the console)
import { beliefLevel } from './belief.js';
import { faithChange } from './faith.js';
import { cleanseTaint, corruptedOf } from './taint.js';
import { relicFromQuest } from './relics.js';
import { etymosBroken, FRAGMENT_LINE, fragmentsHere } from './fragments.js';
import { PORTALS, PORTAL_OPENS_AT } from './data/portals.js';
import { activatePortal, portalOn } from './secretRoutes.js';
import { secondaryScrollHtml } from './ui/scrollCards.js';
import { chapterOpen } from './story.js';
import { storyScene } from './caravanCamp.js';
import { randomName } from './combat.js';
import { showProp, defenceFight, flag, mainStep, pushText, completeStep, wallsClosed, mainTick, mainProgress, hasGoal, mainKill, ingredients, lastWanted } from './mainQuest.js';

const here = () => state.zone.current + state.zone.stage;
// Someone walks behind him on an escort's road: his walks stay plain (events.js exploreEV: no board, stranger, dice, pier, tarot or rescuer).
export const escorting = () => !!(state.quest && state.quest.kind === 'escort' && state.quest.phase === 'travel');
const zoneName = (z) => zones[z].name;
export const qs = () => (state.quests = state.quests || { queue: [], log: [], persona: pickRandomItem('greedy,pious,curious'), orderWait: 0 });

// ---- the places a quest can name ----

const hasStages = (z) => byName[`${z}1`] !== undefined && !wallsClosed(z);      // a zone the story keeps shut (Chapter I walls) is never named by an errand
const stagesOf = (z) => Object.keys(places).filter((n) => places[n].zone === z && byName[n] !== undefined && !places[n].transitory && !storyScene(n));      // never the caravan's camp (it moves)
const ZONES = () => Object.keys(zones).filter(hasStages);
const SHRINE_ZONES = () => ZONES().filter((z) => places[`${z}_altar`]);
const INN_ZONES = () => ['la_Ciudad', 'el_Poblado', 'el_Desierto', ...(config.balance.dunesInn ? ['las_Dunas'] : [])];      // the inns that exist (the Dunes one is the old man's)
export const HIDDEN_SHRINE_ZONE = 'el_Volcan';
// Who gives quests (placeholders: where the boards and posts stand is the author's to say; art for both is still to ask the artist):
// inns, the board of the City, and wanted posts on the roads of these regions (each gives a wanted quest of its own region).
export const BOARD_ZONES = ['la_Ciudad'];
// Random humans met on the road in the safe areas (very rare): a merchant or an old man with a job (sprites from img/story).
export const SAFE_ZONES = ['la_Ciudad', 'el_Poblado', 'la_Pradera', 'el_Bosque', 'el_Desierto', 'las_Dunas'];
// The god knows every name (author, 2026-12-10): each person met on the road gets a name and is called by it, never "the stranger". The first sight
// says what he looks like (a word by his sprite, or a word for a traveller). run.person is the one on the scene now; an escort keeps his in target.name.
const FEMALE = new Set(['stranger_woman', 'stranger_oldwoman', 'stranger_dancer']);
const LOOKS = { stranger_merchant: 'merchant', stranger_farmer: 'farmer', stranger_hunter: 'hunter', stranger_pilgrim: 'pilgrim', stranger_oldwoman: 'old woman', stranger_porter: 'porter', stranger_beggar: 'beggar', stranger_jester: 'jester', stranger_wildman: 'wild man', stranger_dancer: 'dancer', stranger_brawler: 'brawler', stranger_lad: 'lad', stranger_urchin: 'urchin' };
const WAYFARER = 'traveller,wayfarer,wanderer,passer-by';
export function meetPerson(sprite) {
    const f = FEMALE.has(sprite);
    run.person = { sprite, name: randomName(f),      // the game's own name engine (combat.js), as enemies and wizards
        word: LOOKS[sprite] && Math.random() < 0.6 ? LOOKS[sprite] : pickRandomItem(WAYFARER), he: f ? 'she' : 'he', him: f ? 'her' : 'him', his: f ? 'her' : 'his' };
    return run.person;
}
// The person on the scene now (a reload in the middle of a meeting gets a new name for the same face).
export const person = () => (run.person && run.person.sprite === state.npc) ? run.person : meetPerson(state.npc);
const aWord = (w) => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w;
export const firstSight = (p) => `${p.name}, ${aWord(p.word)}`;

export const HUMANS = 'stranger_merchant,stranger_farmer,stranger_hunter,stranger_pilgrim,stranger_woman,stranger_oldwoman,stranger_traveller,stranger_urchin,stranger_porter,stranger_beggar,stranger_jester,stranger_wildman,stranger_dancer,stranger_brawler,stranger_lad';     // road strangers (img/story); the old man (viejo) stays in the Dunes inn
export const POST_ZONES = () => ['la_Pradera', 'el_Bosque', 'la_Gruta', 'la_Mina', 'el_Pantano', 'las_Dunas', 'la_Cueva', 'la_Tundra'].filter(hasStages);

// The rare sprites that live in a zone (families of its enemy list).
function raresOf(z) {
    const fam = zones[z].enemies.toLowerCase().split(',');
    const rares = Object.keys(enemySprites).filter((s) => enemySprites[s].rare && !/^spectrum_|^fragment_/.test(s) && fam.includes(s.replace(/\d+$/, '')));
    return etymosBroken() ? [...rares, ...fragmentsHere(z).map((f) => `fragment_${f}`)] : rares;      // after the break the board can offer fragment hunts (docs/plans/ETYMOS.md)
}

// Has he been there already? (the zones he has stood in are counted by the stats)
const knowsZone = (z) => stats.get(`explore.zone.${z}`) > 0;
const knowsScene = (n) => stats.get(`explore.scene.${n}`) > 0;

// ---- making a quest ----

let nextId = 1;
const base = (kind, giver, text, target, rewardKind) => ({ id: Date.now() * 10 + (nextId++ % 10), kind, giver, text, target, phase: 'travel', searched: 0, secret: false, reward: rewardKind, since: Date.now() });

// kind -> a fresh quest of it, or null when nothing fits. `from`: zone where a delivery is picked up.
const MAKERS = {
    wanted(giver, zone, how) {       // how: 'rare' (a rare enemy) or 'boss'; unset = by config.quests.pWantedRare
        const z = zone || pickRandomItem(ZONES().join(','));
        const rares = raresOf(z), boss = pickRandomItem(reachableBosses(bossesOf(zones[z])).filter((b) => !(qs().bossHunts || []).includes(b) && !(b === 'etymos' && etymosBroken())).join(','));     // one hunt per boss, ever
        const wantRare = how ? how === 'rare' : YesOrNot(config.quests.pWantedRare, 0);
        if (rares.length && (wantRare || !boss)) {
            const s = pickRandomItem(rares.join(','));
            const w = base('wanted', giver, `Hunt the ${enemySprites[s].altName} of the ${zoneName(z)}`, { zone: z, enemy: s }, 'xp');
            w.story = huntStory('rare', enemySprites[s].type, enemySprites[s].altName, zoneName(z));
            return w;
        }
        if (!boss) return null;
        const w = base('wanted', giver, `Defeat ${enemyTypes[boss].name} of the ${zoneName(z)}`, { zone: z, boss }, 'xp');
        w.story = huntStory('boss', boss, enemyTypes[boss].name, zoneName(z));
        return w;
    },
    hunt(giver) {       // the god's order "Hunt in my name": a few animalejos of one region
        const z = pickRandomItem(ZONES().filter((x) => zones[x].enemies.toLowerCase().split(',').includes('animalejo')).join(','));
        if (!z) return null;
        const [lo, hi] = config.quests.huntOrderKills, need = lo + Math.floor(Math.random() * (hi - lo + 1));
        return base('hunt', giver, `Hunt ${need} creatures of the ${zoneName(z)} in the god's name`, { zone: z, need, count: 0 }, 'xp');
    },
    cleanse(giver) {      // the god's order "Cleanse a cursed place": corrupted creatures of a region that has them; doing it clears his taint too (author, 2026-12-08)
        const z = pickRandomItem(ZONES().filter((x) => corruptedOf(x).length).join(','));
        if (!z) return null;
        const [lo, hi] = config.quests.cleanseOrderKills, need = lo + Math.floor(Math.random() * (hi - lo + 1));
        return base('cleanse', giver, `Cleanse the ${zoneName(z)} of ${need} corrupted creatures in the god's name`, { zone: z, need, count: 0 }, 'faith');
    },
    explore(giver) {
        const all = ZONES().filter((x) => x !== state.zone.current);
        const fresh = all.filter((x) => !knowsZone(x));     // the giver mostly tells of places he has not seen; now and then of one he knows
        const z = pickRandomItem((fresh.length && !YesOrNot(config.quests.pKnownPlace, 0) ? fresh : all).join(','));
        const fresher = (SPOTS[z] || []).filter((x) => !x[2] || !knowsScene(`${z}${x[2]}`));      // he is told of spots he has not stood in
        const spot = SPOTS[z] ? pickFrom(fresher.length ? fresher : SPOTS[z]) : null;
        const scene = spot && spot[2] ? `${z}${spot[2]}` : null;       // a spot tied to one scene: only standing there completes the quest
        const w = base('explore', giver, scene ? `Go and see ${spot[1].split(',')[0]} in the ${zoneName(z)}` : `Go and see the ${zoneName(z)}`, { zone: z, scene: scene && byName[scene] !== undefined ? scene : null, found: spot ? spot[1] : 'it is as quiet as they said' }, 'xp');
        if (spot) w.story = w.target.scene ? `You should see ${spot[1].split(',')[0]} in the ${zoneName(z)}` : `You should see the ${zoneName(z)}, they say ${spot[0]}`;
        return w;
    },
    study(giver) {
        const z = pickRandomItem(ZONES().join(','));
        return base('study', giver, `Find something to study in the ${zoneName(z)}`, { zone: z }, 'study');
    },
    shrine(giver) {
        const z = pickRandomItem(SHRINE_ZONES().join(','));
        return base('shrine', giver, `Pray at the shrine of the ${zoneName(z)}`, { zone: z }, 'faith');
    },
    pilgrimage(giver) {
        const list = SHRINE_ZONES().sort(() => Math.random() - 0.5).slice(0, config.quests.pilgrimageShrines);
        if (list.length < 2) return null;
        return base('pilgrimage', giver, `Pilgrimage to pray in ${list.map(zoneName).join(', ')}`, { zones: list, visited: [], zone: list[0] }, 'faith');
    },
    hidden(giver) {
        if (!hasStages(HIDDEN_SHRINE_ZONE)) return null;
        return base('hidden', giver, `Find the hidden shrine of the ${zoneName(HIDDEN_SHRINE_ZONE)}`, { zone: HIDDEN_SHRINE_ZONE }, 'faith');
    },
    delivery(giver) {
        // the parcel is handed to him by the giver (he carries it from then on); it goes to an inn host or to a stranger waiting on the road
        const toStranger = YesOrNot(config.quests.pDeliverStranger, 0);
        const z = pickRandomItem((toStranger ? SAFE_ZONES : INN_ZONES()).filter((x) => x !== state.zone.current && hasStages(x)).join(','));
        if (!z) return null;
        return toStranger ? base('delivery', giver, `Carry a parcel to a traveller waiting in the ${zoneName(z)}`, { zone: z, to: 'stranger' }, 'gold')
            : base('delivery', giver, `Deliver a parcel to the inn of the ${zoneName(z)}`, { zone: z, to: 'host' }, 'gold');
    },
    // An escort (author, 2026-12-09): someone walks behind him to a safe place (src/companion.js draws them). Done on arrival in the zone; lost if he falls on the way.
    escort(giver) {
        const z = pickRandomItem(SAFE_ZONES.filter((x) => x !== state.zone.current && hasStages(x)).join(','));
        if (!z) return null;
        const asks = giver === 'human' && HUMANS.split(',').includes(state.npc);
        const who = asks ? state.npc : pickRandomItem(HUMANS);       // the person who asks walks with him himself
        const name = asks ? person().name : meetPerson(who).name;
        return base('escort', giver, `Escort ${name} to the ${zoneName(z)}`, { zone: z, who, name }, 'gold');
    },
    // Looking for work: he only goes to the inns to ask (the board and the posts he finds by chance on his way, never on purpose).
    seek(giver) {
        const spots = INN_ZONES().filter((z) => hasStages(z) && !(giver === 'himself' && z === 'las_Dunas')).map((z) => ({ z, g: 'inn', t: `Look for work at the inn of the ${zoneName(z)}` }));
        const s = spots[Math.floor(Math.random() * spots.length)];
        return s ? base('seek', giver, s.t, { zone: s.z, giver: s.g }, 'xp') : null;
    },
};
export const KINDS = Object.keys(MAKERS);
// The little scroll a job shows in the offer bubble and the console (img/story/scroll_<name>): by the kind of quest.
const SCROLL_OF = { escort: 'work', hunt: 'hunt', cleanse: 'hunt', delivery: 'parcel', explore: 'explore', study: 'study', shrine: 'shrine', pilgrimage: 'shrine', hidden: 'shrine', seek: 'work', portal: 'explore' };
export const scrollOf = (q) => (!q ? 'plain' : q.kind === 'wanted' ? (q.target.boss ? 'boss' : 'hunt') : SCROLL_OF[q.kind] || 'plain');
const MEDUSA_ZONE = 'el_Desierto';       // where Medusa lives (her gaze, and the artefact against it)
// Secrets (they start from a find, never from a wish or an offer): the prism for the lost colours, a rune's trail, the hidden shrine told by a whisper.
const SECRETS = {
    prism: () => base('prism', 'whisper', 'Find the prism that gathers the lost colours', { zone: 'la_Tundra' }, 'faith'),
    medusa: () => base('medusa', 'whisper', `Find what shields him from Medusa's gaze in the ${zoneName(MEDUSA_ZONE)}`, { zone: MEDUSA_ZONE }, 'faith'),
    rune: (giver, zone) => base('rune', 'whisper', `Follow the rune's trail to the ${zoneName(zone)}`, { zone }, 'study'),
    hidden: () => MAKERS.hidden('whisper'),
    // A tower portal asleep: walk to the top of its tower and wake it (the quest ends in the top scene; complete() switches the portal on)
    portal: (giver, id) => { const p = PORTALS[id]; return p && byName[p.top] !== undefined ? base('portal', 'whisper', `Wake ${p.name}`, { zone: p.zone, scene: p.top, portal: id }, 'faith') : null; },
};
// An atheist gets and takes no shrine, pilgrimage or hidden-shrine quest (docs/plans/QUESTS.md).
export const SHRINE_KINDS = ['shrine', 'pilgrimage', 'hidden'];
export const isAtheist = () => beliefLevel() === 'atheist' || !!state.player.beliefLost;
export function makeQuest(kind, giver = 'himself', zone, how) {
    if (SHRINE_KINDS.includes(kind) && (isAtheist() || flag('shrinesClosed'))) return null;
    const make = MAKERS[kind] || SECRETS[kind];
    if (!make) return null;
    if (!MAKERS[kind] || giver === 'god') return make(giver, zone, how);       // secrets and the god's orders ignore the cooldown
    for (let i = 0; i < 6; i++) {                                            // a subject asked about lately is not offered again: roll another
        const q = make(giver, zone, how);
        if (!q || !recentSubject(q)) return q;
        stats.count('quest.cooldownSkipped');
    }
    return null;
}
// The subject of a quest: its kind and what it is about (boss, rare, zones or scene).
const subjectOf = (q) => { const t = q.target || {}; return `${q.kind}:${t.boss || t.enemy || (t.zones ? t.zones.join('+') : t.scene || t.zone)}`; };
const recentSubject = (q) => qs().recent && qs().recent.includes(subjectOf(q));
// Remember the subject of a quest he took, keeping only the last config.quests.subjectCooldown.
function noteSubject(q) {
    const Q = qs();
    Q.recent = [subjectOf(q), ...(Q.recent || [])].slice(0, config.quests.subjectCooldown);
}

// A secret starts a quest and jumps the queue like the prism did.
export function secret(kind, zone, intro) {
    const q = makeQuest(kind, 'whisper', zone);
    if (!q || !offer(q, { secret: true })) return false;
    stats.count(`quest.secret.${kind}`);
    print(intro ? `<i>${intro} He resolves to ${lc(q.text)}.</i>` : `<i>A whisper that is not his own urges him to ${lc(q.text)}.</i>`);
    return true;
}
// A chest may hold more than gold: a scrap with a rune's trail to another zone (the same secret a rune gives).
export function onChest() {
    if (!YesOrNot(config.quests.pChestSecret, 0)) return;
    const list = ZONES().filter((z) => z !== state.zone.current);
    if (list.length && secret('rune', pickRandomItem(list.join(',')), 'Under the coins lies a scrap marked with a rune trail.')) stats.count('loot.chestSecrets');
}
export function onRune() {
    if (!YesOrNot(config.quests.pRune, 0)) return;
    const list = ZONES().filter((z) => z !== state.zone.current);
    if (list.length) secret('rune', pickRandomItem(list.join(',')));
}
export function onArtefact() {         // the mirror shield or the gorgon's-eye amulet was found
    const q = state.quest;
    if (q && q.kind === 'medusa') complete(q);
}
export function onPrism() {
    const q = state.quest;
    if (q && q.kind === 'prism') complete(q);
}
// The first time he sets foot in the Volcano the god whispers of its hidden shrine.
function volcanoWhisper() {
    const Q = qs();
    if (Q.hiddenTold || state.zone.current !== HIDDEN_SHRINE_ZONE || isAtheist()) return;
    Q.hiddenTold = true;
    secret('hidden');
}

// With full access to the Tower the god whispers of the sleeping tower portals, one at a time, until all five are awake.
function portalWhisper() {
    const Q = qs();
    if (state.player.lvl < PORTAL_OPENS_AT || state.quest || (Q.queue || []).some((x) => x.kind === 'portal') || !YesOrNot(config.quests.pPortalWhisper, 0)) return;
    const asleep = Object.keys(PORTALS).filter((id) => !portalOn(id) && byName[PORTALS[id].top] !== undefined);
    if (asleep.length && secret('portal', pickRandomItem(asleep.join(',')), 'A whisper tells him that the towers are not monuments.')) stats.count('portal.questsStarted');
}

// ---- the queue ----

export const current = () => state.quest || null;
export const active = () => !!state.quest;
const urgent = (q) => (q.paused ? -1 : q.secret ? 0 : 1);      // a quest a secret paused waits first in line

// How far (travel cost) from where he stands the quest's nearest target stage is.
function costTo(q, from = here()) {
    if (byName[from] === undefined) return Infinity;
    let best = Infinity;
    for (const t of targetStages(q)) best = Math.min(best, travelCost(from, t));
    return best;
}
const targetStages = (q) => (q.target.report ? [GUILD_SCENE] : q.target.scene ? [q.target.scene] : q.target.zone ? stagesOf(q.target.zone) : []);
// An explore quest with a named scene keeps travelling (never searches) until he stands in that very scene.
const startPhase = (q) => (!q.target.scene && state.zone.current === q.target.zone ? 'search' : 'travel');

// Take the next quest from the queue: secrets first, then the nearest by travel cost.
function promote() {
    const list = qs().queue;
    if (!list.length || mainFirst()) return;       // (the camp under attack: the queued errands wait)
    if (!qs().manual) list.sort((a, b) => urgent(a) - urgent(b) || (b.paused ? 1 : 0) - (a.paused ? 1 : 0) || costTo(a) - costTo(b));   // once the god reorders, his order stands
    const q = list.shift();
    q.paused = false;
    q.walked = 0;
    q.phase = startPhase(q);
    state.quest = q;
    print(`<i>${wizardName()} turns to his next errand and will ${lc(q.text)}.</i>`);
}

// A new quest from any source. True when it was taken (current or queued); false when the queue is full.
// A secret jumps the queue: it pauses the current quest, which waits at the front.
// A boss hunt that was taken (not one he declined) uses the boss up: one hunt per boss, ever.
const markHunt = (q) => { const b = q.kind === 'wanted' && q.target.boss; if (b) (qs().bossHunts = qs().bossHunts || []).push(b); };

export function offer(q, { secret = false } = {}) {
    if (!q) return false;
    q.secret = secret;
    const Q = qs();
    if (!secret && (state.quest || Q.queue.length < config.quests.queueMax)) noteSubject(q);
    if (!state.quest && !(mainFirst() && !q.target.main)) {      // (the camp's defence or the shaman's gathering first: a new errand queues behind it)
        state.quest = q;
        q.phase = startPhase(q);
        stats.count('quest.started');
        markHunt(q);
        return true;
    }
    if (secret && !state.quest.secret) {
        const paused = state.quest;
        paused.phase = 'travel';
        paused.paused = true;
        Q.queue.unshift(paused);
        state.quest = q;
        q.phase = startPhase(q);
        stats.count('quest.started');
        markHunt(q);
        return true;
    }
    if (Q.queue.length >= config.quests.queueMax) { stats.count('quest.turnedDown'); return false; }
    Q.queue.push(q);
    stats.count('quest.started');
    markHunt(q);
    return true;
}

// Only the god cancels (the Faith scroll): the quest leaves for good and the next one starts.
export function cancel() {
    if (!state.quest) return false;
    finish(state.quest, 'cancelled');
    return true;
}

function finish(q, how) {
    const log = qs().log;
    log.unshift({ text: q.text, giver: q.giver, kind: q.kind, how, at: Date.now() });
    if (log.length > config.quests.logMax) log.length = config.quests.logMax;
    state.quest = null;
    stats.count(`quest.${how}`);
    stats.count(`quest.${q.kind}.${how}`);
    promote();
}

// A line by belief ("{name}" filled; "{task}" is the quest told as a verb: "hunt the rare ...").
const lc = (t) => t.charAt(0).toLowerCase() + t.slice(1);
const say = (group, q) => pickFrom(LINES[group][beliefLevel()] || LINES[group].believer).replace('{name}', wizardName()).replace('{task}', q ? lc(q.text) : 'something else');
const rewardLine = (kind, n) => pickFrom(REWARD_STORIES[kind]).replace('{n}', n);

function reward(q) {
    const c = config.quests, p = state.player;
    const m = q.target.boss ? c.bossMult : 1;       // a boss hunt pays more of everything
    const pay = (mult) => {
        const gold = Math.round(p.hpBase * config.balance.rGold * mult * m);
        p.gold += gold;
        stats.add('gold.fromQuests', gold);
        updateHeading();
        return rewardLine('gold', gold);
    };
    if (q.reward === 'gold') return pay(c.goldMult);
    if (q.reward === 'faith') {
        const f = Math.round(calculateFe() * c.faithMult * m * p.faithMultiplier);
        faithChange(f, 'quest');
        updateHeading();
        return rewardLine('faith', f);
    }
    if (q.reward === 'study') return '';        // a study quest gives what the find gives, boosted (onStudy)
    addXP(c.xpMult * m);
    if (q.kind === 'wanted' || q.kind === 'hunt') return `${rewardLine('xp')} ${pay(c.huntGoldMult)}`;       // a hunt pays in coin as well
    return rewardLine('xp');
}

function complete(q, extra = {}) {
    if (q.kind === 'portal') activatePortal(q.target.portal, 'quest');      // he stands at the top: the portal wakes
    const got = q.target.main ? '' : reward(q);      // the lost caravaner pays nothing: the caravan's thanks come after the defence (author, 2026-12-10)
    const key = (q.target.report ? 'guild_' : '') + (q.kind === 'wanted' ? (q.target.boss ? 'boss' : 'rare') : q.kind === 'delivery' && q.target.to === 'stranger' ? 'delivery_stranger' : extra.object ? `study_${extra.object === 'book' && Math.random() < 0.4 ? 'text' : extra.object}` : q.kind);
    const who = q.target.boss ? enemyTypes[q.target.boss].name : q.target.enemy ? enemySprites[q.target.enemy].altName : '';
    const tale = doneStory(key, { name: wizardName(), where: zoneName(q.target.huntZone || q.target.zone), who, found: q.target.found, gain: extra.gain });
    if (!q.target.main) print(`<i>${tale || `${wizardName()} has finished his quest (${q.text})`}${got ? ' ' + got : ''}</i>`);      // the main escort says only the camp's line (author, 2026-12-10)
    if (q.target.boss === 'etymos' && q.target.report) print(`<i>At the guild he tells what the boss held: ${lc(FRAGMENT_LINE)} The hunters write it down in silence.</i>`);       // the Etymos report (no trophy, docs/plans/ETYMOS.md)
    relicFromQuest();
    if (q.kind === 'escort') logro.set(logro.logro_escort);
    if (q.target.main && q.kind === 'escort') mainEscortDone();      // first: the camp's defence opens, so no queued errand is announced over it
    finish(q, 'done');
}

// Does the quest's text name the place (everything but the prism's hunt)? Without an area, only named quests get an X.
// What the console says while he explores with a quest in hand (author, 2026-12-06): a clause for "{name}<this>", or '' when the plain exploring line will do.
let lastExploreLine = '';      // the line said last, so the same one is not said twice in a row
export function exploreLine() {
    const q = state.quest;
    if (!q) return '';
    const t = q.target || {}, here = zones[state.zone.current] ? zones[state.zone.current].name : 'land', goal = t.zone && zones[t.zone] ? zones[t.zone].name : '';
    const prey = t.boss && enemyTypes[t.boss] ? enemyTypes[t.boss].name : t.enemy && enemySprites[t.enemy] ? enemySprites[t.enemy].altName : '';
    const by = {
        wanted: t.report && t.boss === 'etymos' ? [` walks on through the ${here}, bound for the hunters' guild with no trophy, only what the boss held`, ` goes on through the ${here}, turning over what Etymos was, to tell it at the guild`, ` crosses the ${here} with nothing in his bag but the tale of the six fragments, bound for the guild`]      // Etymos leaves no trophy: it was a prison of six fragments (author, 2026-12-11; docs/plans/ETYMOS.md)
            : t.report ? [` walks on through the ${here} with the proof of the hunt in his bag, bound for the hunters' guild`, ` keeps the hunt's proof close and goes on through the ${here}, to report at the guild`, ` carries the proof of the hunt across the ${here}, the guild is not far`, ` crosses the ${here} with his trophy, thinking of the guild`]
            : goal && t.zone !== state.zone.current ? [` goes on through the ${here}, bound for the ${goal}, where ${prey} is said to lurk`, ` crosses the ${here} on the hunt for ${prey}, who dwells in the ${goal}`, ` leaves the ${here} behind, the trail of ${prey} leads to the ${goal}`]
            : [` goes on through the ${here}, watching for ${t.boss ? 'any trace of ' : 'the '}${prey}`, ` keeps his eyes open in the ${here} for ${prey}, as the hunt asks`, ` searches the ${here} for tracks of ${prey}`],
        explore: [` goes on through the ${here}, looking for ${goal ? 'the way to the ' + goal : 'the place he was told of'}`, ` follows his errand through the ${here}${goal ? ', towards the ' + goal : ''}`],
        delivery: [` walks on through the ${here}, careful with the ${t.to === 'shaman' ? 'letter' : 'parcel'}${goal ? ' meant for the ' + goal : ''}`, ` keeps the ${t.to === 'shaman' ? 'letter' : 'parcel'} dry and goes on through the ${here}`, ` crosses the ${here} with the ${t.to === 'shaman' ? 'letter' : 'parcel'} under his arm`],
        study: [` goes on through the ${here}, looking for something worth studying`, ` keeps an eye out in the ${here} for a rune, a book or a statue`, ` wanders the ${here}, hoping to stumble on something to learn from`],
        shrine: [` goes on through the ${here}, listening for the quiet of a shrine`], pilgrimage: [` walks on through the ${here}, on his pilgrimage, listening for the next shrine`],
        hidden: [` goes on through the ${here}, searching for the shrine nobody speaks of`],
        seek: [` goes on through the ${here}, looking for an inn that needs a hand`],
    }[q.kind];
    if (!by || (q.kind === 'wanted' && !t.report && !prey)) return '';
    const fresh = by.filter(l => l !== lastExploreLine);
    return lastExploreLine = pickFrom(fresh.length ? fresh : by);
}
export const questNamesPlace = () => !!state.quest && state.quest.kind !== 'prism';

// Region-wide tasks use an authored map area. Quests that name a scene or a particular place keep their point marker.
export function questAreaZone() {
    const q = state.quest, target = q && q.target;
    if (!target || !target.zone || target.scene || target.report) return '';
    if (q.kind === 'delivery' && target.to === 'host') return '';
    if (['seek', 'shrine', 'hidden', 'pilgrimage'].includes(q.kind)) return '';
    return target.zone;
}

// The way ahead for the map: points {layer, x, y} (fractions of the map) from where he stands to the nearest stage of the target zone, or null.
export function questPath() {
    const q = state.quest, from = here();
    if (!q || byName[from] === undefined) return null;
    let best = null, bestCost = Infinity;
    for (const t of targetStages(q)) { const c = travelCost(from, t); if (c < bestCost) { best = t; bestCost = c; } }
    if (!best) return null;
    return route(from, best).map((p) => ({ layer: p.layer, x: p.x / SIZE, y: p.y / SIZE, jump: p.jump }));
}

// What the wizard is heading for right now when it is not the priority quest (the map shows it as a blue X): the god's detour, or the main
// story's pull while no errand is on. {label, scene} (scene '' when only a zone is meant: no X) or null.
export function objective() {
    const nt = nudgeTarget();
    if (nt && !nudgeArrived(nt)) return { label: 'Following your hint', scene: nt.scene || '' };
    const mt = !state.quest && mainTarget();
    return mt ? { label: 'Following the story', scene: mt.scene || '' } : null;
}
// The map point {layer, x, y} of the objective's scene, or null.
export function objectivePoint() {
    const o = objective(), from = here();
    if (!o || !o.scene || byName[from] === undefined || byName[o.scene] === undefined) return null;
    const r = route(from, o.scene), p = r[r.length - 1];
    return p ? { layer: p.layer, x: p.x / SIZE, y: p.y / SIZE } : null;
}

// ---- moving: travelling and searching (travel.js asks) ----

// Where the quest steers: among the candidate stages, the one with the cheapest way to the target (null: none helps).
function bestOf(q, list) {
    let best = null, bestCost = Infinity;
    for (const n of list) {
        if (byName[n] === undefined) continue;
        const c = costTo(q, n) + travelCost(here(), n) / 1000;      // the way on from n decides; the step itself only breaks a tie (a full step cost kept him in his zone)
        if (c < bestCost) { best = n; bestCost = c; }
    }
    return bestCost === Infinity ? null : best;
}
const stepsFrom = (origin) => [...moves(origin), ...destinations(origin)];

// The lost detector (author): on the road a quest may walk no more scenes than there are stages in the whole graph (the longest
// path touches each once); past that he is lost: stat quest.lost, the quest is dropped.
export function onStep(zoneChange = false) {
    mainTick();
    mainLetterTick();
    armOnStep(here());      // Path B: walking into the gruaimin's scene arms its fight (src/gruaimin.js)
    if (!zoneChange) meetArrive();      // the shaman already stands at his hut when the wizard walks in (author, 2026-12-11: he popped up after the arrival); the hunter at the guild
    gatherFirst();
    const q = state.quest;
    if (!q || q.phase !== 'travel') return;
    q.walked = (q.walked || 0) + 1;
    if (q.walked <= Object.keys(byName).length) return;
    print(`<i>${wizardName()} has lost his way and drops his quest (${q.text}).</i>`);
    finish(q, 'lost');
    if (!state.quest) wish(true);
}

// Chapter I, Path A (docs/plans/MAIN_QUEST.md): the step `reunite` is an escort errand with `target.main`: the lost caravaner walks behind him to the caravan's camp
// (la_Pradera4, a bare meadow). It starts only when (a) the chapter's scroll is closed and (b) he has met the caravaner on the road (events.js meetCaravaner, which calls
// startMainEscort). Due again when none is on or waiting (a lost or cancelled one comes back); never cancellable by the god in effect. Done: the caravan is unlocked
// as a rescuer and the chain goes on.
export function mainCaravanerDue() {
    const s = mainStep();
    return !!s && s.id === 'reunite' && !chapterOpen() && ![state.quest, ...qs().queue].some((x) => x && x.target.main);
}
export function startMainEscort(who) {
    who = HUMANS.split(',').includes(who) ? who : pickRandomItem(HUMANS);
    const name = run.person && run.person.sprite === who ? run.person.name : meetPerson(who).name;
    const q = base('escort', 'main', `Walk ${name} back to the caravan`, { zone: 'la_Pradera', scene: 'la_Pradera4', who, name, main: true }, 'gold');
    offer(q, { secret: true });
    showProp('wagonAttack');      // the wagons already stand in the camp's scene when he walks in (the picture is only the scenery)
    stats.count('mainquest.escortStarted');
}
// Chapter I, Path C (author, 2026-12-10): the step `hut` asks him to find the shaman's hut, but his errands kept him from ever walking there. After
// config.shamanLetter.after scenes on the step, each scene change may bring a letter for the shaman: a main delivery with the hut's scene as its target that
// jumps the queue and steers him there. The step finishes on arrival (mainTick), then the letter is handed over (complete). A lost or cancelled one comes back.
const LETTER_FROM = ['A herb gatherer on the road', 'A limping trapper', 'A boy with muddy boots', 'An old woman by the path', 'A ferryman from the reeds'];
// He stands in a `meet` step's scene (the shaman's hut): the meeting is due (events.js exploreEV starts it, and it finishes the step).
export function meetDue() { const s = mainStep(); return !!s && !!s.meet && here() === s.at && !chapterOpen(); }
// Whoever waits in a `meet` step's scene stands there as the scene shows. On a zone change onStep runs before the walk (filling scenes, a bridge),
// so travel.js changeLocality calls this when the new zone's scene shows (author, 2026-12-12: the hunter stood in the filling scenes).
export function meetArrive() { if (meetDue() && !run.simulation && meetSprite() && state.npc !== meetSprite()) loadNPC(meetSprite()); }
// Who waits there: the shaman at his hut (Path C), the guild hunter for the gruaimin's fur (Path B, step `proof`); nobody at the empty shelter.
export function meetSprite() { const id = (mainStep() || {}).id; return id === 'hut' || id === 'thanks' ? shamanSprite() : id === 'proof' ? hunterSprite() : ''; }
// Path B: the guild hunter comes to him on the road, wherever he is when the hunt is done (events.js exploreEV meetHunter).
// Path B, step `shelter` (author, 2026-12-12): from the gruaimin's kill he walks straight to the old shelter, no random event on the way (events.js exploreEV).
// Step `proof` the same, from the shelter to the guild (author, 2026-12-12: with no errand nothing made him explore, so he roamed and never got there); at the guild the hunter's meeting takes over.
export function shelterWalk() { const s = mainStep(); return !!s && !chapterOpen() && (s.id === 'shelter' || (s.id === 'proof' && here() !== s.at)); }
export function hunterDue() { const s = mainStep(); return !!s && !!s.hunter && !chapterOpen(); }
// The shaman's letter he carries (on or waiting), or null; handLetter gives it over: the errand is done. True when he had one.
const shamanLetter = () => [state.quest, ...qs().queue].find((x) => x && x.target.main && x.target.to === 'shaman') || null;
export function handLetter() {
    const q = shamanLetter();
    if (!q) return false;
    if (q === state.quest) complete(q);
    else { qs().queue.splice(qs().queue.indexOf(q), 1); stats.count('quest.done'); stats.count('quest.delivery.done'); }
    stats.count('mainquest.shamanLettersHanded');
    return true;
}
function mainLetterTick() {
    const s = mainStep();
    if (!s || s.id !== 'hut' || chapterOpen() || [state.quest, ...qs().queue].some((x) => x && x.target.main)) return;
    state.main.hutWalk = (state.main.hutWalk || 0) + 1;
    if (state.main.hutWalk < config.shamanLetter.after || !YesOrNot(config.shamanLetter.p, 0)) return;
    const q = base('delivery', 'main', 'Carry a letter to the shaman of the Swamp', { zone: s.at.replace(/\d+$/, ''), scene: s.at, to: 'shaman', main: true }, 'gold');
    print(`<i>${pickRandomItem(LETTER_FROM.join(','))} stops ${wizardName()}: "You walk the wilds? Take this letter to the shaman in the Swamp, the hut with the smoke." He takes it.</i>`);
    offer(q, { secret: true });
    stats.count('mainquest.shamanLetters');
}
function mainEscortDone() {
    completeStep('A');      // the step unlocks the caravan (data/mainSteps.js)
    stats.count('mainquest.reunited');      // (no line of its own: the defence step says the one arrival line)
}

// Every stage that can be walked to from `start` (moves and destinations): for the dev reachability check.
export function reachable(start) {
    const seen = new Set([start]), todo = [start];
    while (todo.length) for (const n of stepsFrom(todo.pop())) if (byName[n] !== undefined && !seen.has(n)) { seen.add(n); todo.push(n); }
    return seen;
}

// 'leave' (the next stage on the way is in another zone), 'move' (stay in this zone: on the way, or searching), or null (no quest).
// The god's nudge (src/nudge.js) toward an exit or a mouth: a followed one steers the walk like a quest target does, ahead of
// the quest (a detour: the quest takes over again on arrival or when the nudge runs out).
const nudgeTarget = () => {
    const n = run.nudge;
    if (!n || (n.kind !== 'exit' && n.kind !== 'mouth') || !n.to) return null;
    return zones[n.to] ? { zone: n.to } : { scene: n.to };
};
const nudgeArrived = (t) => (t.scene ? here() === t.scene : state.zone.current === t.zone);

// The main quest's own pull toward a step's goal (an `enter` zone, or the rampage's zones for a kill count). Only while no errand is on, so the side
// quests still run; null when nothing pulls or he is already there (then he roams the zone as usual).
const defending = () => { const s = mainStep(); return !!s && !!s.defend; };
// Chapter I, Path C's gathering (step `materials`, flagged `first` in data/mainSteps.js; author, 2026-12-11: he kept choosing other errands): from the moment
// the shaman gives it, it comes before any errand of his own, as the camp's defence does. The errand he carries waits at the front of the queue, new ones queue
// behind it, and he walks to the Swamp and roams it until the gathering is done.
const mainFirst = () => { const s = mainStep(); return !!s && (!!s.defend || !!s.first); };
function gatherFirst() {
    const s = mainStep(), q = state.quest;
    if (!s || !s.first || !q || q.target.main) return;
    q.phase = 'travel';
    q.paused = true;
    qs().queue.unshift(q);
    state.quest = null;
    stats.count('mainquest.errandsPaused');
    print(`<i>${wizardName()} puts his errand aside (${lc(q.text)}): ${s.firstLine || "the shaman's work comes first"}.</i>`);
}
function mainTarget() {
    if (byName[here()] === undefined) return null;
    const s = mainStep();
    if (s && s.defend) return here() === s.defend.scene ? null : { scene: s.defend.scene };       // the camp under attack: it comes before any errand of his own
    if (state.quest) return null;
    if (s && s.at) return here() === s.at ? null : { scene: s.at };       // a place to find: walk to its scene
    const zs = s && (s.enter ? [s.enter] : s.hunt ? s.hunt.zones : s.kills ? config.rampage.zones : null);
    if (!zs || zs.includes(state.zone.current)) return null;
    let best = null, bestCost = Infinity;
    for (const z of zs) { const c = costTo({ target: { zone: z } }); if (c < bestCost) { best = z; bestCost = c; } }
    return best ? { zone: best } : null;
}

export function mode() {
    const nt = nudgeTarget();
    if (nt && !nudgeArrived(nt)) {
        const best = bestOf({ target: nt }, stepsFrom(here()));
        if (best) return places[best].zone === state.zone.current ? 'move' : 'leave';
    }
    const q = state.quest;
    if (q && defending()) {      // the camp under attack outranks his errand: he walks back to it
        const mt = mainTarget(), best = mt && bestOf({ target: mt }, stepsFrom(here()));
        if (best) return places[best].zone === state.zone.current ? 'move' : 'leave';
    }
    if (!q) {
        const mt = mainTarget(), best = mt && bestOf({ target: mt }, stepsFrom(here()));
        if (best) return places[best].zone === state.zone.current ? 'move' : 'leave';
        const s = mainStep();
        if (s && s.fight && s.at && state.zone.current === s.at.replace(/\d+$/, '')) return 'move';      // Path B, the gruaimin (author, 2026-12-12: after a loss he left the Forest for good): he stays in the Forest and walks back into its scene for another try
        return s && s.first && s.hunt && s.hunt.zones.includes(state.zone.current) ? 'move' : null;      // the shaman's gathering: he stays and roams the Swamp until it is done
    }
    if (q.phase === 'search') return 'move';
    const best = bestOf(q, stepsFrom(here()));
    if (!best) return null;
    return places[best].zone === state.zone.current ? 'move' : 'leave';
}

// The stage to walk to among `list` (the moves or the destinations of `origin`), or null: pick at random as usual.
export function steer(origin, list) {
    const nt = nudgeTarget();
    if (nt && !nudgeArrived(nt)) { const best = bestOf({ target: nt }, list); if (best) return best; }
    const q = state.quest;
    if (q && defending()) { const mt = mainTarget(); const best = mt && bestOf({ target: mt }, list); if (best) return best; }
    if (!q) { const mt = mainTarget(); return mt ? bestOf({ target: mt }, list) : null; }
    if (q.phase === 'search') return null;
    return bestOf(q, list);
}

// ---- finding the target ----

export const GUILD_ZONE = 'el_Poblado';       // the hunters' guild is the Town's, but its hut is a district of its own outside the walls
export const GUILD_SCENE = 'el_Poblado6';       // (data/zones.js district): the Town's walls do not shut it
const FORCED = { prism: 5, medusa: 5, rune: 5, wanted: 1, shrine: 3, pilgrimage: 3, hidden: 3, delivery: 4, study: 5, seek: 2 };

// Each event tick (events.js event()): arrival, the search, wishes. Returns an event number to force, or 0.
export function eventPick() {
    const Qs = qs();
    if (Qs.orderWait > 0) Qs.orderWait--;
    volcanoWhisper();
    portalWhisper();
    const nt = nudgeTarget();
    if (nt) {
        if (nudgeArrived(nt)) {
            run.nudge = null;
            stats.count('nudge.used.exit');
            print(`<i>${wizardName()} has come where your hint pointed.</i>`);
        } else {            // on the god's detour: the quest waits
            if (run.nudge.fresh) { run.nudge.fresh = false; return 2; }
            return YesOrNot(config.quests.pTravelExplore, 0) ? 2 : 0;
        }
    }
    if (meetDue()) return 2;        // Chapter I, Path C: he stands at the shaman's hut, the shaman steps out (events.js exploreEV meetShaman)
    if (hunterDue()) return 2;      // Chapter I, Path B: the guild hunter walks up to him (events.js exploreEV meetHunter)
    if (shelterWalk()) return 2;    // Path B: after the gruaimin he only walks, to the shelter, then to the guild (events.js exploreEV)
    if (!chapterOpen() && gruaiminDue(here())) { run.forceEnemy = GRUAIMIN; return 1; }      // Path B: in the gruaimin's scene every event is its fight, until he wins (src/gruaimin.js)
    if (lastWanted() && YesOrNot(config.shamanLetter.pLast, 0)) { run.forceEnemy = lastWanted(); return 1; }      // Path C's last ingredient: the Divine polypoid turns up more often
    if (defenceFight()) return 1;       // the camp is under attack (Chapter I, Path A): the next fight is the next wave, whatever errand he has (it waits)
    if (state.quest && state.quest.phase === 'search' && startPhase(state.quest) === 'travel') state.quest.phase = 'travel';      // a detour took him out of the quest's zone
    if (!state.quest) { if (qs().queue.length) { if (!mainFirst()) promote(); } else wish(); return 0; }       // (a queued errand waits while the camp is under attack)
    const q = state.quest;
    if (q.target.report) {          // a hunt to report: in the Town he goes to the guild (event 6), otherwise he travels there
        if (here() === GUILD_SCENE) { stats.count('quest.arrived'); return 6; }
        return YesOrNot(config.quests.pTravelExplore, 0) ? 2 : 0;
    }
    if (q.target.scene && here() === q.target.scene) { stats.count('quest.arrived'); complete(q); return 0; }     // the named scene
    if (q.phase === 'travel' && !q.target.scene && state.zone.current === q.target.zone) {
        q.phase = 'search';
        q.searched = 0;
        stats.count('quest.arrived');
        if (q.kind === 'explore' || q.kind === 'escort') { complete(q); return 0; }
        print(`<i>${wizardName()} has reached the ${zoneName(q.target.zone)} and looks around.</i>`);
    }
    if (q.phase === 'travel' && q.kind === 'escort') {      // someone walks behind him (author, 2026-12-10): mostly walking on (2), else a fight (1), a find (5) very rarely; never a shrine, an inn or the dice
        if (YesOrNot(config.quests.pTravelExplore, 0)) return 2;
        return YesOrNot(config.quests.pEscortFind, 0) ? 5 : 1;
    }
    if (q.phase === 'travel') return YesOrNot(config.quests.pTravelExplore, 0) ? 2 : 0;     // on the road he mostly keeps walking (2 = explore)
    if (q.phase !== 'search') return 0;
    q.searched++;
    const c = config.quests;
    if (q.searched % 8 === 4 && q.target.zone && zones[q.target.zone]) print(`<i>${wizardName()} keeps combing the ${zoneName(q.target.zone)} for what his quest asks.</i>`);      // so the loops are not mistaken for a bug (the author, 2026-12-05)
    if (q.searched >= c.searchPatience && !q.secret) {          // it drags on: down the queue; the third time, or when it is the only one, it is dropped (a secret is never dropped)
        q.searched = 0;
        q.demoted = (q.demoted || 0) + 1;
        if (q.demoted >= c.maxDemotions || !qs().queue.length) {
            print(`<i>${wizardName()} gives up on his quest: he cannot find what it asks for.</i>`);
            finish(q, 'abandoned');
            if (!state.quest) wish(true);       // nothing else waits: he makes up an errand of his own
            return 0;
        }
        q.phase = 'travel';
        state.quest = null;
        promote();                  // the next one first, so the postponed quest cannot be picked again at once
        qs().queue.push(q);
        stats.count('quest.postponed');
        print(`<i>${wizardName()} thinks this one can wait and puts his quest aside for now.</i>`);
        return 0;
    }
    if (q.searched >= c.searchPatience && qs().queue.length) q.searched = 0;       // a secret keeps searching
    if (q.cool > 0) { q.cool--; return 0; }          // just met the target: a breather, so it does not turn up again and again
    if (!YesOrNot(Math.min(c.findMax, c.findBase + c.findStep * q.searched), 0)) return 0;
    return turnUp(q);
}

// The target turns up: the next event is made for it.
function turnUp(q) {
    q.cool = config.quests.turnUpCooldown; q.searched = 0;       // the odds start over after each meeting (he may have lost the fight)
    if (q.kind === 'hunt') {
        if (YesOrNot(config.quests.pWantedBoost, 0)) run.forceEnemy = pickRandomItem(Object.keys(enemySprites).filter((s) => /^animalejo\d+$/.test(s)).join(','));
    } else if (q.kind === 'cleanse') {
        if (YesOrNot(config.quests.pWantedBoost, 0)) run.forceEnemy = pickRandomItem(corruptedOf(q.target.zone).join(','));
    } else if (q.kind === 'wanted') {
        if (!YesOrNot(config.quests.pWantedBoost, 0)) return 0;
        if (q.target.boss) run.forceBoss = q.target.boss; else run.forceEnemy = q.target.enemy;
    }
    if (q.kind === 'shrine' || q.kind === 'pilgrimage' || q.kind === 'hidden') run.questShrine = true;
    if (q.kind === 'delivery' && q.target.to === 'stranger') { run.questGiver = 'recipient'; return 2; }       // a stranger waits in the next scene
    if (q.kind === 'delivery') run.questInn = true;
    if (q.kind === 'seek') {
        if (q.target.giver === 'inn') { run.questInn = true; return 4; }
        run.questGiver = q.target.giver;
    }
    return FORCED[q.kind] || 0;
}

// What happened in the game: the quest may be done.
export function onKill(name, boss) {
    mainKill(!!boss || !!(enemySprites[name] && enemySprites[name].rare), boss ? '' : name);       // a hunt goal of the main quest (Chapter I's Paths B and C); a rare or a boss counts for the Prologue
    const q = state.quest;
    if (q && q.kind === 'hunt' && !boss && state.zone.current === q.target.zone && /^animalejo/.test(name || '')) {       // a creature of the god's hunt
        q.target.count++;
        stats.count('quest.huntKills');
        if (q.target.count >= q.target.need) complete(q);
        return;
    }
    if (q && q.kind === 'cleanse' && !boss && state.zone.current === q.target.zone && enemySprites[name]?.corrupted) {       // a corrupted creature of the cursed place
        q.target.count++;
        stats.count('quest.cleanseKills');
        if (q.target.count >= q.target.need) { complete(q); cleanseTaint('order'); stats.count('quest.cleansed'); }
        return;
    }
    if (!q || q.kind !== 'wanted' || state.zone.current !== q.target.zone) return;
    if (q.target.report) return;
    if (boss ? q.target.boss === name : q.target.enemy === name) {       // the hunt is done: he goes to the guild in the Town to report it
        q.target.huntZone = q.target.zone;
        q.target.zone = GUILD_ZONE;
        q.target.scene = GUILD_SCENE;      // the hut itself, outside the walls
        q.target.report = true;
        q.phase = 'travel';
        q.searched = 0;
        stats.count('quest.hunted');
        print(q.target.boss === 'etymos' ? `<i>${wizardName()} has nothing to carry back but what he saw, and sets out to tell it at the hunters' guild in the ${zoneName(GUILD_ZONE)}.</i>`      // no trophy for Etymos (author, 2026-12-11)
            : `<i>${wizardName()} has done the hunt, and sets out to report it at the hunters' guild in the ${zoneName(GUILD_ZONE)}.</i>`);
    }
}

// He fell in the fight with the hunted enemy itself: the hunt fails (a fall after the kill changes nothing).
export function onFall(name, boss) {
    const q = state.quest;
    if (q && q.kind === 'escort' && !q.target.main) {       // he fell with someone in his care: the escort is lost (a main quest escort is not lost: to discuss with the author)
        print(`<i>${wizardName()} fell and ${q.target.name || 'the traveller he was escorting'} is gone. The escort is lost.</i>`);
        finish(q, 'failed');
        return;
    }
    if (!q || q.kind !== 'wanted' || q.target.report || state.zone.current !== q.target.zone || !name) return;
    if (boss ? q.target.boss === name : q.target.enemy === name) {
        print(`<i>${wizardName()} fell to the one he was hunting. The hunt is lost.</i>`);
        stats.count('quest.huntFell');
        finish(q, 'failed');
    }
}

// At the guild: the wizard tells it, then the hunter pays (the quest is done).
const hunted = (q) => (q.target.boss ? enemyTypes[q.target.boss].name : enemySprites[q.target.enemy].altName);
export const guildReady = () => !!state.quest && !!state.quest.target.report;
export function guildTell() {
    const q = state.quest;
    if (!q || !q.target.report) return false;
    print(`<i>${pickFrom(q.target.boss === 'etymos' ? GUILD_TELL.filter((l) => !l.includes('proof')) : GUILD_TELL).replace(/\{(\w+)\}/g, (m, k) => ({ name: wizardName(), who: hunted(q), where: zoneName(q.target.huntZone) }[k]))}</i>`);
    return true;
}
export const trophyBoss = () => { const q = state.quest; return q && q.target.report && TROPHIES.includes(q.target.boss) ? q.target.boss : ''; };     // the boss whose trophy he hangs in the trophy room
export const capricorTrophy = () => { const q = state.quest; return q && q.target.report && (q.target.enemy || '').replace(/\d+$/, '') === 'el_capricor' ? 'capricor' : ''; };     // hung on the hut's main wall, over the counter, not in the trophy room
export function handIn() { if (state.quest && state.quest.target.report) state.quest.target.handedIn = true; }       // the trophy is on the wall: it leaves the inventory before he is paid
export function guildPay() {
    const q = state.quest;
    if (!q || !q.target.report) return false;
    complete(q);
    return true;
}
export function onShrine() {
    const q = state.quest, z = state.zone.current;
    if (mainStep() && mainStep().shrine) completeStep();      // a step with a shrine goal (none today: Chapter II ends at the forgotten shrine, events.js forgottenShrineEV)

    if (!q) return;
    if (q.kind === 'pilgrimage') {
        if (!q.target.zones.includes(z) || q.target.visited.includes(z)) return;
        q.target.visited.push(z);
        const left = q.target.zones.filter((x) => !q.target.visited.includes(x));
        if (!left.length) return complete(q);
        q.target.zone = left.sort((a, b) => costTo({ target: { zone: a } }) - costTo({ target: { zone: b } }))[0];
        q.phase = 'travel';
        print(`<i>${wizardName()} has prayed here for his pilgrimage; next, the ${zoneName(q.target.zone)}</i>`);
        return;
    }
    if ((q.kind === 'shrine' || q.kind === 'hidden') && z === q.target.zone) complete(q);
}
// A find was studied with success (object: 'book', 'rune' or 'statue'; again() gives the same gain once more; gain is what the find gave).
// A study quest boosts it and tells it ("the sacred text, ..., {gain}").
export function onStudy(object, again, gain) {
    const q = state.quest;
    if (!q || (q.kind !== 'study' && q.kind !== 'rune') || state.zone.current !== q.target.zone) return;
    for (let i = 0; i < config.quests.studyBoost; i++) if (again) again();
    stats.count('quest.studyBoosted');
    complete(q, { object: object === 'artefact' ? 'book' : object, gain: gain || 'learns much more than usual' });
}
export function onInn() {
    const q = state.quest;
    if (q && q.kind === 'delivery' && q.target.to === 'host' && state.zone.current === q.target.zone) complete(q);
}
// The stranger waiting for the parcel: he hands it over (events.js readBoard, giver 'recipient').
export function handOver() {
    const q = state.quest;
    if (q && q.kind === 'delivery' && q.target.to === 'stranger' && state.zone.current === q.target.zone) complete(q);
}

// ---- his own wishes: a needs score plus a small personality ----

// What he lacks, 0 to 1 each (the references are placeholders for the playtests).
function needs() {
    const p = state.player, ref = p.hpBase * config.balance.rGold;
    return {
        gold: 1 - p.gold / (p.gold + ref * 10),
        faith: 1 - p.faith / (p.faith + ref * 20),
        strength: 0.3,
    };
}

const TILT = { greedy: { wanted: 1, delivery: 1, seek: 1 }, pious: { shrine: 1, pilgrimage: 1, hidden: 1 }, curious: { explore: 1, study: 1 } };
const NEEDS = { wanted: (n) => n.gold * 0.6 + n.strength, shrine: (n) => n.faith, pilgrimage: (n) => n.faith * 0.6, hidden: (n) => n.faith * 0.3,
    escort: () => 0, explore: () => 0.4, study: () => 0.35, delivery: (n) => n.gold * 0.7, seek: (n) => 0.3 + n.gold * 0.3, hunt: (n) => n.strength };

// Two small starting traits besides the personality, rolled once per wizard (placeholders: the author may change the pool). Each tilts the wishes a little
// (config.quests.traitWeight of a personality's pull). Saved in `state.quests.traits`; an old save gets its pair the first time it is asked.
const TRAITS = { bold: { wanted: 1, hunt: 1 }, cautious: { shrine: 1, study: 1 }, thrifty: { delivery: 1, seek: 1 }, generous: { pilgrimage: 1, hidden: 1 }, restless: { explore: 1, seek: 1 }, stubborn: { hunt: 1, study: 1 } };
// Sparing (Q12, author 2026-12-09): the WIZARD decides, never the god. At the last blow on an enemy flagged `spareable` in data/enemies.js (none yet: the mage hunters
// of Chapter VII and the strangers of IV will carry it) he may let it go. Pious, generous and cautious spare more; greedy, bold and stubborn less.
const SPARE = { persona: { pious: 1, greedy: -1 }, trait: { generous: 1, cautious: 1, bold: -1, stubborn: -1 } };
export function spareChance() {
    const c = config.spare, t = traits().reduce((s, k) => s + (SPARE.trait[k] || 0), 0);
    return Math.max(0, Math.min(1, c.base + (SPARE.persona[qs().persona] || 0) * c.persona + t * c.trait));
}
export function traits() {
    const q = qs();
    if (!q.traits) { const pool = Object.keys(TRAITS); q.traits = []; while (q.traits.length < 2) { const t = pickRandomItem(pool.join(',')); if (!q.traits.includes(t)) q.traits.push(t); } }
    return q.traits;
}
// How strongly his nature pulls toward a kind of quest: personality 1, each trait traitWeight.
function pull(kind) {
    return (TILT[qs().persona]?.[kind] || 0) + traits().reduce((s, t) => s + (TRAITS[t][kind] || 0) * config.quests.traitWeight, 0);
}

export function wishKind() {
    const n = needs(), c = config.quests;
    let best = '', bestScore = -1;
    for (const k of KINDS) {
        if (k === 'delivery' && smallJobs() <= 0) continue;
        if (k === 'escort') continue;       // never a wish of his own: someone has to ask
        const s = NEEDS[k](n) + pull(k) * c.personality * 0.2 + Math.random() * c.needNoise;
        if (s > bestScore) { best = k; bestScore = s; }
    }
    return best;
}

// Alone he only ever goes to an inn to ask for work (the board and the posts he finds by chance, never on purpose).
function wish(force = false) {
    if (mainFirst()) return;       // the camp is under attack or the shaman waits: no new errand of his own
    if (qs().queue.length || (!force && !YesOrNot(config.quests.pWish, 0))) return;
    const q = makeQuest('seek', 'himself');
    if (!q) return;
    offer(q);
    stats.count('quest.wishes');
    print(`<i>${wizardName()} has made up his mind to ${lc(q.text)}.</i>`);
}

// ---- offers: inns, the board, wanted posts (the god may suggest; belief decides) ----

// config.quests.obey: how often he does what the god suggests or orders, by belief level (placeholders).
const obeys = () => YesOrNot(config.quests.obey[beliefLevel()] ?? 0.5, 0);
const canTake = () => !state.quest || qs().queue.length < config.quests.queueMax;

// Which giver stands here (for the explore event): 'board' or 'post', by chance or because the quest he is on asked for it. '' when none.
export function giverHere() {
    const z = state.zone.current, forced = run.questGiver;
    run.questGiver = '';
    if (forced === 'recipient') return state.quest && state.quest.kind === 'delivery' && state.zone.current === state.quest.target.zone ? 'recipient' : '';
    const here = z + state.zone.stage;
    if (Object.values(PORTALS).some((p) => p.base === here || p.top === here)) return '';      // the next scene of a portal base is its top: no board or post up in the tower
    const g = BOARD_ZONES.includes(z) ? 'board' : POST_ZONES().includes(z) ? 'post' : '';
    if (g && forced === g) return g;
    if (!canTake()) return '';
    if (g && YesOrNot(g === 'board' ? config.quests.pBoard : config.quests.pPost, 0)) return g;
    return SAFE_ZONES.includes(z) && YesOrNot(config.quests.pHuman, 0) ? 'human' : '';
}

// The kind of job a giver offers, by the weights of config.quests.offerKinds (a post only ever has hunts).
// An artefact job (what shields him from Medusa) is on offer while he was petrified and has not found it, and none is on the list already.
const artefactAvailable = () => !!state.petrifiedOnce && !state.petrifyImmune && ![state.quest, ...qs().queue].some((q) => q && q.kind === 'medusa');
// Small jobs (deliveries) fade as he nears the last levels: full weight up to fadeFrom, none from fadeTo (placeholders), so the end is not spent carrying parcels.
const smallJobs = () => { const c = config.quests, l = state.player.lvl; return l <= c.fadeFrom ? 1 : l >= c.fadeTo ? 0 : (c.fadeTo - l) / (c.fadeTo - c.fadeFrom); };
function offerKind(giver) {
    const w = config.quests.offerKinds[giver] || config.quests.offerKinds.board;
    const list = Object.entries(w).filter(([k]) => (k !== 'artefact' || artefactAvailable()) && (k !== 'delivery' || smallJobs() > 0)).map(([k, n]) => [k, k === 'delivery' ? n * smallJobs() : n]), total = list.reduce((t, [, n]) => t + n, 0);
    let r = Math.random() * total;
    for (const [k, n] of list) { r -= n; if (r < 0) return k; }
    return list[0][0];
}

// A giver offers a job: the offer waits for the wizard's answer (decideOffer) while the god may suggest one (suggest).
// True when something was offered.
// The console's short line of an offer (author, 2026-12-01): the kind of job and, for a hunt, the creature; the scroll in the bubble holds the details.
const KIND_LABEL = { escort: 'Escort', delivery: 'Delivery', explore: 'Exploration', study: 'Study', shrine: 'Shrine', pilgrimage: 'Pilgrimage', hidden: 'Hidden shrine', seek: 'Looking for work', medusa: 'Artefact', hunt: 'Hunt', portal: 'Portal' };
export const briefOf = (q) => q.kind === 'wanted' ? (q.target.boss ? `Boss hunt: ${enemyTypes[q.target.boss].name}` : `Hunt: ${enemySprites[q.target.enemy].altName}`) : KIND_LABEL[q.kind] || q.text;

export function beginOffer(giver) {
    const z = state.zone.current, cur = state.quest;
    const came = !!(cur && cur.kind === 'seek' && cur.target.zone === z && cur.target.giver === giver);
    if (came) complete(cur);     // he came to ask for work: that errand is done
    if (!canTake()) { run.questOffer = null; return false; }
    const oldMan = giver === 'inn' && z === 'las_Dunas';        // the old man of the Dunes inn: mostly artefact jobs, when there is one
    const pick = offerKind(oldMan ? 'oldman' : giver), hunt = pick === 'rare' || pick === 'boss';       // the two hunts are told apart in config.quests.offerKinds
    const q = makeQuest(hunt ? 'wanted' : pick === 'artefact' ? 'medusa' : pick, giver, giver === 'post' ? z : undefined, hunt ? pick : undefined);
    if (!q) { run.questOffer = null; return false; }
    run.questOffer = { q, giver, hint: '', came };
    const name = wizardName();
    const tell = briefOf(q), pic = ` <img src='${art('scroll_' + scrollOf(q))}' style='height:1.3em;vertical-align:middle;image-rendering:pixelated'/>`;       // short line, the scroll (icon at the end) holds the details
    print(giver === 'inn' ? `<i>${oldMan ? 'The old man' : 'The innkeeper'} has a job for ${name}: ${tell}${pic}</i>`
        : giver === 'human' ? `<i>${person().name} explains ${person().his} trouble to ${name}: ${tell}${pic}</i>`
        : `<i>${name} reads ${giver === 'board' ? 'a notice on the board' : 'a wanted poster'}: ${tell}${pic}</i>`);
    stats.count(`quest.offers.${giver}`);
    return true;
}

// A book or a statue he studied successfully may hold a job (config.quests.pStudyQuest): the text points him somewhere. giver 'book' or 'statue'.
export function studyQuest(object) {
    const giver = object === 'statue' ? 'statue' : object === 'book' || object === 'artefact' ? 'book' : '';
    if (!giver || !canTake() || !YesOrNot(config.quests.pStudyQuest, 0)) return false;
    const pick = offerKind(giver), hunt = pick === 'rare' || pick === 'boss';
    const q = makeQuest(hunt ? 'wanted' : pick, giver, undefined, hunt ? pick : undefined);
    if (!q || !offer(q)) return false;
    stats.count(`quest.offers.${giver}`);
    print(`<i>${wizardName()} ${giver === 'book' ? 'finds a margin note in the book' : 'reads a line carved at the foot of the statue'}: ${briefOf(q)}</i>`);
    return true;
}

// A stranger tries to catch his attention: the wizard may stop or ignore him, by belief and nature; the god's touch nudges
// him (a believer listens). True when he stops.
export function attentionBegin() { run.questAttn = { hint: '' }; }
export function stops() {
    const a = run.questAttn || { hint: '' };
    run.questAttn = null;
    if (a.hint) {
        if (obeys()) { stats.count('quest.obeyed'); return a.hint === 'accept'; }
        stats.count('quest.ignored');
    }
    const c = config.quests, chance = (c.pStop[beliefLevel()] ?? 0.5) + (qs().persona === 'curious' ? c.stopCurious : 0);
    return YesOrNot(Math.min(0.98, chance), 0);
}

// The god's touch while an offer waits: the NPC (right) suggests taking it, the door (centre) suggests leaving it.
// True when the touch was used for that.
export function suggest(hint) {
    if (run.questAttn) {       // a stranger is trying to catch his attention: the touch nudges him to stop (the NPC) or to walk on (the door)
        run.questAttn.hint = hint;
        stats.count('quest.suggestions');
        return true;
    }
    const o = run.questOffer;
    if (!o) return false;
    o.hint = hint;
    stats.count('quest.suggestions');
    return true;
}

// Does the quest suit what he lacks and his nature? (his own judgement, with a little noise)
function suits(q) {
    return NEEDS[q.kind](needs()) + pull(q.kind) * config.quests.personality * 0.2 + Math.random() * config.quests.needNoise >= config.quests.acceptLine;
}

// The wizard answers the waiting offer: by the god's suggestion if his belief makes him listen, otherwise by his own mind.
export function decideOffer() {
    const o = run.questOffer;
    run.questOffer = null;
    if (!o) return false;
    const name = wizardName();
    if (o.q.kind === 'explore' && (o.q.target.scene ? knowsScene(o.q.target.scene) : knowsZone(o.q.target.zone))) {       // he has been there: no errand, but he agrees it is good
        print(`<i>${name} smiles: "I was already there. It is indeed a good place."</i>`);
        stats.count('quest.refused');
        return false;
    }
    let accept = o.came || suits(o.q), line;       // he came asking for work: he takes what is offered (unless the god he obeys says no)
    if (o.hint) {
        if (obeys()) {
            accept = o.hint === 'accept';
            line = say(accept ? 'obey_take' : 'obey_leave');
            stats.count('quest.obeyed');
        } else {
            line = `${say('resist_offer').replace(/\.$/, '')}, and ${accept ? 'takes the job anyway' : 'turns it down anyway'}`;
            stats.count('quest.ignored');
        }
    } else {
        line = o.came ? `${name} takes the job he came for` : `${name} thinks it over and ${accept ? 'takes the job' : 'turns it down'}`;
    }
    if (accept && !offer(o.q)) { accept = false; line = `${name} has too much to do already and turns it down`; }
    print(`<i>${line}</i>`);
    stats.count(accept ? 'quest.accepted' : 'quest.refused');
    return accept;
}

// The inn he is entering: maybe the host has a job (always when he came looking for work).
export function innVisit() {
    const q = state.quest, z = state.zone.current;
    const seeking = q && q.kind === 'seek' && q.target.giver === 'inn' && q.target.zone === z;
    return (seeking || (canTake() && YesOrNot(config.quests.pInnOffer, 0))) && beginOffer('inn');
}

// Dev tools: an offer from a giver at once, answered after a few seconds (time to try a touch).
export function meetNow(giver, after = 4000) {
    if (!beginOffer(giver)) return false;
    setTimeout(decideOffer, after);
    return true;
}

// ---- the god's orders and cancel (the Faith scroll): obeyed by belief ----

// The orders the god can give, each with the level where it unlocks (the story's chapters: II = 30, III = 50, V = 110; docs/plans/for_implementation_faith.md section 14).
// Only built orders are listed; the buttons carry just a picture (names in the hover text).
export const ORDER_UNLOCK = { shrine: 0, pilgrimage: 0, hunt: 0, cleanse: 0, hidden: 30 };
export const GOD_ORDERS = Object.keys(ORDER_UNLOCK);
export const ORDER_NAMES = { shrine: 'Pray at a shrine', pilgrimage: 'A pilgrimage', hunt: 'Hunt in my name', cleanse: 'Cleanse a cursed place', hidden: 'Find the hidden shrine' };
export const orderOpen = (k) => state.player.lvl >= ORDER_UNLOCK[k];       // shown on the Faith scroll
const orderBarred = (k) => (isAtheist() || flag('shrinesClosed')) && SHRINE_KINDS.includes(k) || flag('ordersClosed');      // the story can shut the shrine orders, or every order        // an atheist keeps the orders that are not worship

export function godOrder(kind) {
    const Q = qs(), name = wizardName();
    if (Q.orderWait > 0 || !GOD_ORDERS.includes(kind) || !orderOpen(kind) || orderBarred(kind)) return false;
    if (!canTake()) { print(`<i>${name} has too much to do already</i>`); return false; }
    const q = makeQuest(kind, 'god');
    if (!q) return false;
    Q.orderWait = config.quests.orderWait;
    stats.count('quest.orders');
    if (!obeys()) { stats.count('quest.ignored'); print(`<i>${say('resist_order')}</i>`); return true; }
    stats.count('quest.obeyed');
    offer(q);
    print(`<i>${say('obey_order', q)}</i>`);
    stats.count(`quest.orders.${kind}`);
    return true;
}

export function godCancel() {
    const q = state.quest, name = wizardName();
    if (!q) return false;
    if (!obeys()) { stats.count('quest.ignored'); print(`<i>${say('resist_cancel')}</i>`); return true; }
    stats.count('quest.obeyed');
    print(`<i>${say('obey_cancel')}</i>`);
    cancel();
    return true;
}

// Reordering from the Faith scroll (i = 0 is the current quest, i >= 1 the queue). Moving the current quest down
// or the first waiting one up swaps them. A move or a cancel is an order too: belief decides.
function hear() {
    if (obeys()) { stats.count('quest.obeyed'); return true; }
    stats.count('quest.ignored');
    print(`<i>${say('resist_priority')}</i>`);
    return false;
}
function activate(q) {
    q.phase = startPhase(q);
    state.quest = q;
}
export function godMove(i, dir) {
    const Q = qs(), cur = state.quest;
    const all = cur ? [cur, ...Q.queue] : [...Q.queue];
    const j = i + dir;
    if (i < 0 || i >= all.length || j < 0 || j >= all.length) return false;
    if (!hear()) return true;
    [all[i], all[j]] = [all[j], all[i]];
    Q.manual = true;
    Q.queue = all.slice(1);
    if (all[0] !== cur) {
        if (cur) cur.phase = 'travel';
        activate(all[0]);
        print(`<i>${say('obey_priority', all[0])}</i>`);
    }
    return true;
}
// Is the quest in row i (0 = the current one) a secret (a one-time quest: forgetting it asks first)?
export function isSecretAt(i) {
    const q = i === 0 ? state.quest : qs().queue[i - 1];
    return !!(q && q.secret);
}
export function godDrop(i) {
    const Q = qs();
    if (i === 0) return godCancel();
    if (!Q.queue[i - 1]) return false;
    if (!hear()) return true;
    const [q] = Q.queue.splice(i - 1, 1);
    qs().log.unshift({ text: q.text, giver: q.giver, kind: q.kind, how: 'cancelled', at: Date.now() });
    if (Q.log.length > config.quests.logMax) Q.log.length = config.quests.logMax;
    stats.count('quest.cancelled');
    return true;
}

// ---- the Faith scroll's quest page (its own ribbon): fixed orders on top, then the list with big touch buttons ----

// each delivery carries one of three parcels (kept by its id, so it never changes on redraw)
const parcelOf = (q) => (q.target.to === 'shaman' ? 'item_relic_letter' : `item_parcel_${'abc'[q.id % 3]}`);      // the shaman's letter (Path C) is a letter
// a finished hunt carries the boss's trophy to the guild (img/objects/item_trophy_<boss>.png); etymos, hydras, midas and the rainbow have none
export const TROPHIES = 'arcangel,bicaptop,cuboq,doria,fenix,goro,greater_naga,herbus,infraespectro,kkck,lamia,medusa,protromus,rojo,skeleton'.split(',');
// a hunted rare keeps only a proof in a small container, shared by families that look alike (img/objects/proof_<shape>_<colour>.png); el_capricor, a rare rare with a story, gets a real trophy
const PROOFS = { el_esqueleto: 'box_grey', el_golem: 'box_grey', el_roco: 'box_grey', animalejo: 'bag_brown', el_ogro: 'bag_brown', el_demonio: 'bottle_red', el_diabillo: 'bottle_violet', el_espectro: 'bottle_white',
    polipoide: 'jar_pink', la_naga: 'jar_teal', el_pillo: 'pouch_brown', la_amazona: 'pouch_brown', el_hechicero: 'vial_blue', la_hechicera: 'vial_blue', el_dragonian: 'crate_red', el_dragus: 'crate_red', el_ent: 'bundle_green',
    bicho: 'bag_brown', la_salamandra: 'crate_red', el_yaktaur: 'bag_brown', el_caos: 'bottle_violet' };
const trophyOf = (q) => {
    if (!q.target.report) return '';
    if (TROPHIES.includes(q.target.boss)) return `item_trophy_${q.target.boss}`;
    const fam = (q.target.enemy || '').replace(/\d+$/, '');
    if (/^fragment_/.test(fam)) return `proof_shard_${fam.replace('fragment_', '')}`;      // a fragment of Etymos: a bottle with a shard of its shell
    return fam === 'el_capricor' ? 'item_trophy_capricor' : PROOFS[fam] ? `proof_${PROOFS[fam]}` : '';
};
// What he carries only for a while: the trophy or proof of a finished hunt, until he reports at the guild (the inventory shows it on a different background).
export const carried = () => [state.quest, ...qs().queue].filter((q) => q && !q.target.handedIn && trophyOf(q)).map((q) => ({ name: `${q.target.boss ? enemyTypes[q.target.boss].name : enemySprites[q.target.enemy].altName}: ${q.target.boss && TROPHIES.includes(q.target.boss) ? 'trophy' : 'proof'} for the guild`, sprite: trophyOf(q) })).concat(ingredients());      // and the shaman's ingredients (Path C)
const PHASE = { travel: 'on the road', search: 'searching' };
const ORDER_ICONS = { shrine: 'order_icon_shrine', pilgrimage: 'order_icon_pilgrim', hidden: 'order_icon_hidden', statue: 'order_icon_statue', donation: 'order_icon_donation', donationBig: 'order_icon_donation_big', hunt: 'order_icon_hunt', cleanse: 'order_icon_cleanse', climb: 'order_icon_climb' };   // 30x30 pictures drawn inside the rock of order_plate_*; only the orders in GOD_ORDERS show
const STATES = (stem) => `style="--n:url(${art(stem + '_normal')});--p:url(${art(stem + '_pressed')});--d:url(${art(stem + '_disabled')})"`;
const orderIcon = (k) => `<img class='orderIcon' src='${art(ORDER_ICONS[k])}'/>`;      // fills the square button
const mvBtn = (act, i, stem, off, cls = '') => `<button class='stoneBtn ${cls}' ${STATES(stem)} data-quest='${act}:${i}' ${off ? 'disabled' : ''}></button>`;
// The little scroll of a quest (tap its name): a picture by kind, a title and a few plain lines. The long story is in the console.
const CARD = {
    rare: ['A rare hunt', 'A rare creature troubles the people. Find it and put an end to it.'],
    boss: ['A great hunt', 'A fearsome beast rules a land. Bring it down.'],
    escort: ['An escort', 'A traveller walks behind him to a safe place. If a fight starts they hide until it is over; if he falls, they are lost.'],
    delivery: ['A parcel', 'Carry the parcel to the inn and hand it to the host, or to the stranger who waits for it.'],
    explore: ['A place to see', 'Go to the place and look around.'],
    study: ['Something to study', 'Find a thing worth studying there.'],
    shrine: ['A prayer', 'Pray at the shrine. Someone is listening.'],
    pilgrimage: ['A pilgrimage', 'Pray at each of the shrines on the road.'],
    hidden: ['A hidden shrine', 'A shrine nobody speaks of. Find it.'],
    seek: ['Looking for work', 'Ask at the inn if anyone needs a wizard.'],
    prism: ['The lost colours', 'Find the prism that gathers them.'],
    medusa: ['A shield', 'Find what shields him from her gaze.'],
    cleanse: ['A place to cleanse', 'Put the corrupted creatures of the place to rest. It is your word that cleanses him of the grave dust too.'],
    hunt: ["A hunt in the god's name",'Hunt the creatures of the region. It was your idea, or so it seemed.'],
    rune: ['A rune trail', 'Follow the trail to its end.'],
};
const cardKey = (q) => (q.kind === 'wanted' ? (q.target.boss ? 'boss' : 'rare') : q.kind);
const PIC = { escort: 'visit', rare: 'rare', boss: 'boss', delivery: 'parcel', explore: 'visit', study: 'study', shrine: 'shrine', pilgrimage: 'pilgrimage', hidden: 'hidden', seek: 'work', hunt: 'rare', cleanse: 'rare', prism: 'prism', medusa: 'medusa', rune: 'rune' };
function infoCard(q) {
    const k = cardKey(q), [title, line] = CARD[k] || ['A quest', q.text];
    return secondaryScrollHtml({ sprite: 'quest_scroll_' + PIC[k], title, text: `${q.text}.<br>${line}` });
}
export function questCardHtml(q = state.quest) {
    return q ? infoCard(q) : '';
}
// What he knew when he hung a trophy (state.trophyInfo[boss]), noted by events.js when the plaque goes up.
export function noteTrophy(boss) {
    const q = state.quest;
    if (!boss || !q) return;
    (state.trophyInfo = state.trophyInfo || {})[boss] = { lvl: state.player.lvl, age: state.player.age, text: q.text, giver: q.giver };
}
function trophyCard(b) {
    const i = (state.trophyInfo || {})[b], name = enemyTypes[b] ? enemyTypes[b].name : b;
    return secondaryScrollHtml({ sprite: `item_trophy_${b}`, title: `Trophy: ${name}`,
        text: i ? `Hung at level ${i.lvl}, age ${i.age}.<br>${i.text}.<br>Given by ${i.giver}.` : 'Hung on the wall of the hunters.' });
}
// The chapter's completion: the pixel scroll-rod bar (img/ui/chapbar_b_*) with its percentage plate, after the whisper.
function chapterBarHtml(f) {
    const pct = Math.floor(100 * f);
    return `<div class='chapProgress'><div class='chapBar' style='--p:${f}'><i></i></div><span class='chapPlate'>${pct}%</span></div>`;
}
// The main quest's own card above the errands: chapter, title, text and the push button. No drop button: it cannot be forgotten.
function mainCardHtml() {
    const s = mainStep();
    if (!s) return '';
    const p = mainProgress();
    return `<br><span class='subtitles'>${s.chapter}</span><br><div class='questRow'><div class='questText'><b>${s.title}</b><br>${s.text}<br><small>${s.whisper}</small></div>` +
        (hasGoal(s) ? '' : `<button class='orderBtn' data-quest='main:push' title='${pushText()}'>${pushText()}</button>`) + `</div>${p ? chapterBarHtml(Math.min(1, p.have / p.need)) : ''}`;
}
export function scrollHtml() {
    const Q = qs(), q = state.quest;
    const all = q ? [q, ...Q.queue] : [...Q.queue];
    let h = `<br><span class='subtitles'>Divine orders</span><br><div class='questOrders'>`;
    h += GOD_ORDERS.filter(orderOpen).map((k) => {
        const off = Q.orderWait > 0 || orderBarred(k), name = ORDER_NAMES[k];       // waiting for the heavens or barred: the button is greyed, no words
        return `<button class='orderBtn' ${STATES('order_plate')} data-quest='order:${k}' title='${isAtheist() && orderBarred(k) ? 'He no longer believes' : name}' aria-label='${name}' ${off ? 'disabled' : ''}>${orderIcon(k)}</button>`;
    }).join('');
    h += `</div>${mainCardHtml()}<br><span class='subtitles'>Errands</span><br>`;
    if (!all.length) h += `<p>No quest now</p>`;
    h += all.map((x, i) => `<div class='questRow'><div class='questText' data-info='${x.id}'>${x.kind === 'delivery' ? `<img class='parcel' src='${art(parcelOf(x))}'/>` : trophyOf(x) ? `<img class='parcel' src='${art(trophyOf(x))}'/>` : ''}${x.text}<br><small>${i === 0 ? `now, ${x.target.report ? 'to report at the guild' : PHASE[x.phase] || x.phase}` : `waiting #${i}`}; from ${x.giver}</small></div>` +
        mvBtn('up', i, 'btn_up', i === 0) +
        mvBtn('down', i, 'btn_down', i === all.length - 1) +
        mvBtn('drop', i, 'btn_x', false) + `</div>`).join('');
    const shown = all.find((x) => String(x.id) === String(ui.questInfo));
    if (shown) h += infoCard(shown);
    return h;
}
// The Quest log page (the Journal scroll's second ribbon): past quests, newest last, and the trophies he hung at the guild.
function logHtml() {
    const Q = qs();
    let h = `<br><span class='subtitles'>Past quests (${Q.log.length})</span><br>`;
    h += Q.log.length ? `<div class='questLog'>${Q.log.map((x) => `${x.text} <small>(${x.how})</small>`).join('<br>')}</div>` : `<p>No quest finished yet</p>`;
    const wall = state.trophies || [];       // a copy of the hunters' trophy wall (src/ui/trophyWall.js), in the order he hung them; a click opens its card
    if (wall.length) h += `<br><span class='subtitles'>Trophies (${wall.length})</span><br><div class='trophyShelf'>` + wall.map((b) =>
        `<span class='trophyItem' data-info='trophy:${b}'><img class='parcel' src='${art(`item_trophy_${b}`)}'/></span>`).join(' ') + `</div>`;
    const tro = String(ui.questInfo || '').startsWith('trophy:') ? ui.questInfo.slice(7) : '';
    if (tro && wall.includes(tro)) h += trophyCard(tro);
    return h;
}
export function questsPageHtml() {
    return `<div id='quests'><span class='titles' id='titleQuests'>Quests</span><br>${scrollHtml()}</div>`;
}
export function questLogPageHtml() {
    return `<div id='log'><span class='titles' id='titleLog'>Quest log</span><br>${logHtml()}</div>`;
}
