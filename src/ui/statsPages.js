// Wizard Idle v2 - the stats scroll, its Inventory page and the Faith scroll.
//
// The curated page: a few lines per area, totals instead of long lists.
// Everything else that is recorded stays hidden, for achievements, quests and playtests.
// Chosen by the author on 2026-11-12 from mockups. The Records page was removed on
// 2026-11-17 (the author: achievements do that job; past wizards live in the Cemetery).

import { zones } from '../data/zones.js';
import { roundNumbertoLetter } from '../utils.js';
import { state } from '../state.js';
import { ui } from '../runtime.js';
import { stats } from '../stats.js';
import { SECRETS } from '../data/secrets.js';
import { countLogros, logro } from '../achievements.js';
import { beliefLevel } from '../belief.js';
import { config } from '../config.js';
import { art } from '../media.js';
import { TOWER_ROOMS, TOWER_STAGE } from '../data/towerFloors.js';
import { CASTLE_STAGE_PICTURE } from '../data/castleRooms.js';
import { carried, questLogPageHtml, questsPageHtml, traits } from '../quests.js';
import { secondaryScrollHtml } from './scrollCards.js';
import { relics } from '../data/relics.js';


// How many different Tower rooms he has stood in (explore.scene.<stage> is counted on every move).
const castleRoomsSeen = () => new Set(Object.entries(CASTLE_STAGE_PICTURE).filter(([stage]) => stats.get(`explore.scene.${stage}`)).map(([, room]) => room)).size;      // rooms, not stages: the stair hall counts once
const towerRoomsSeen = () => TOWER_ROOMS.filter((r) => stats.get(`explore.scene.${TOWER_STAGE[r]}`)).length;

const n = roundNumbertoLetter;

// A line shows only once its stat is not None: a value with no digit but zeros (0, 0%, 0h 0m, "0 (0 rare)") or no value at all hides
// it, so the page does not spoil what the wizard has not met yet. Text values (a name, a school) show.
const SECTION_HEAD = "<br><span class='subtitles'>[^<]*</span><br>";
function line(label, value) {
    const text = String(value ?? '');
    if (text === '' || /^(none|nan|undefined|null|-)$/i.test(text) || (/\d/.test(text) && !/[1-9]/.test(text))) return '';
    return `${label}: ${text}<br>`;
}

// A section whose lines are all hidden drops its title too.
function tidy(html) {
    const empty = new RegExp(`(${SECTION_HEAD})(?=${SECTION_HEAD}|</div>|<img|$)`, 'g');
    for (let before = ''; before !== html;) { before = html; html = html.replace(empty, ''); }
    return html;
}

function section(title) {
    return `<br><span class='subtitles'>${title}</span><br>`;
}

function hoursText(ms) {
    const minutes = Math.floor(ms / 60000);
    return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

// The biggest entry among stats starting with prefix, e.g. the most cast spell school.
function favourite(prefix) {
    let best = null;
    for (const [key, value] of Object.entries(state.stats)) {
        if (key.startsWith(prefix) && typeof value == 'number' && (!best || value > best[1])) best = [key.slice(prefix.length), value];
    }
    return best;
}

function count(prefix) {
    return Object.keys(state.stats).filter((key) => key.startsWith(prefix)).length;
}

// ------------------------------------------------------------------ Stats

function wizardSection(secondsInGame) {
    return "<br><span class='subtitles'>Wizard</span><br>" +
        line('Name', state.player.name) +
        line('Level', n(state.player.lvl)) +
        line('Nature', [state.quests && state.quests.persona, ...traits()].filter(Boolean).join(', ')) +
        line('Time of existence', hoursText(secondsInGame * 1000)) +
        line('Health points', n(state.player.hpBase)) +
        line('Attack points', n(state.player.attack)) +
        line('Secrets found', `${SECRETS.filter((s) => s.found()).length} of ${SECRETS.length}`);
}

function battlesSection() {
    const combo = state.stats['combat.longestCombo'];
    const attacks = stats.get('combat.attacks');
    return section('Battles') +
        line('Enemies defeated', `${n(stats.get('kill.enemies') + stats.get('kill.rare'))} (${n(stats.get('kill.rare'))} rare)`) +
        line('Bosses defeated', `${n(stats.get('kill.bosses'))} of ${n(stats.get('combat.bosses'))} met`) +
        (stats.get('combat.spared') ? line('Enemies he spared', n(stats.get('combat.spared'))) : '') +
        (stats.get('kill.citizens') ? line('Citizens struck down', n(stats.get('kill.citizens'))) : '') +
        (stats.get('kill.humanoids') ? line('Humans and the like defeated', n(stats.get('kill.humanoids'))) : '') +
        // the gruaimin is a secret until the pack scatters the first time (the first kill): nothing shows before (author, 2026-12-11)
        (stats.get('gruaimin.kills') ? line('Gruaimins defeated', `${n(stats.get('gruaimin.kills'))} (${n(state.main && state.main.gruaimin ? state.main.gruaimin.left : 0)} left in the Forest)`) : '') +
        (stats.get('gruaimin.kills') && stats.get('gruaimin.bites') ? line('Gruaimin bites taken', n(stats.get('gruaimin.bites'))) : '') +
        (stats.get('gruaimin.kills') && stats.get('gruaimin.falls') ? line('Falls to the gruaimin', n(stats.get('gruaimin.falls'))) : '') +
        (stats.get('seen.boss.mora') ? line('The thing in the library', `${n(stats.get('kill.boss.mora'))} defeated of ${n(stats.get('seen.boss.mora'))} met`) : '') +
        (stats.get('kill.midasEscaped') ? line('Midas slipped away', n(stats.get('kill.midasEscaped'))) : '') +
        (state.hydraMysteryResolved ? line('Hydras defeated', `${n(stats.get('kill.hydras'))} (${n(stats.get('kill.hydraHeads'))} heads chopped off)`) : '') +
        line('Falls', n(stats.get('death.falls'))) +
        (stats.get('combat.bossFled') ? line('Boss fights run away from', n(stats.get('combat.bossFled'))) : '') +
        [['poison', 'Times poisoned'], ['stone', 'Times turned to stone'], ['charm', 'Times charmed'], ['frozen', 'Times frozen'], ['shaken', 'Times shaken by quakes']]
            .map(([id, label]) => (stats.get(`status.${id}`) ? line(label, n(stats.get(`status.${id}`))) : '')).join('') +
        line('Longest flawless streak', combo ? `${n(combo.value)} fights (level ${combo.lvl})` : 0) +
        line('Critical hits', `${attacks ? Math.round(100 * stats.get('combat.critics') / attacks) : 0}% of attacks`);
}

// Stats whose key is `prefix<name>.<last>` for one of the endings in `lasts`, grouped by name: { name: { last: n } }.
function grouped(prefix, lasts) {
    const rows = {};
    for (const [key, value] of Object.entries(state.stats)) {
        if (!key.startsWith(prefix) || typeof value != 'number') continue;
        const [name, last, extra] = key.slice(prefix.length).split('.');
        if (extra !== undefined || !lasts.includes(last)) continue;
        (rows[name] = rows[name] || {})[last] = value;
    }
    return rows;
}
const cap = (s) => s[0].toUpperCase() + s.slice(1);

// How he got up after a fall: your touch, or one of the rescuers (the caravan, the shaman, the gravedigger, a ghost, the story's helpers), or alone.
const REVIVE_NAMES = { pagan: 'Pagan caravan', shaman: 'Shaman', digger: 'Gravedigger', ghost: 'A ghost', staff: 'The corrupt staff', escape: 'The Last Escape', reforged: 'The reforged staff' };
function revivalsSection() {
    if (!stats.get('death.falls')) return '';
    const by = Object.entries(state.stats).filter(([key, value]) => key.startsWith('revive.by.') && typeof value == 'number');
    const rows = by.map(([key, value]) => line(`&nbsp;&nbsp;${REVIVE_NAMES[key.slice(10)] || key.slice(10)}`, n(value))).join('');
    return section('Getting back up') +
        line('By your touch', n(stats.get('god.touches'))) +
        line('Alone', n(stats.get('revive.alone'))) +
        (stats.get('rescuer.unlocked.pagan') ? line('Caravan helped', n(stats.get('rescuer.unlocked.pagan'))) : '') +
        (stats.get('rescuer.unlocked.shaman') ? line('Shaman helped', n(stats.get('rescuer.unlocked.shaman'))) : '') +
        (stats.get('gold.givenToRescuers') ? line('Gold given to rescuers', n(stats.get('gold.givenToRescuers'))) : '') +
        (by.length ? line('By a rescuer', n(by.reduce((sum, [, value]) => sum + value, 0))) + rows : '');
}

function questsSection() {
    const done = stats.get('quest.done'), failed = stats.get('quest.failed') + stats.get('quest.lost') + stats.get('quest.abandoned'), cancelled = stats.get('quest.cancelled');
    if (!done && !failed && !cancelled) return '';
    const kinds = grouped('quest.', ['done', 'failed', 'lost', 'abandoned', 'cancelled']);
    let rows = '';
    for (const kind of Object.keys(kinds).sort()) {
        const k = kinds[kind], f = (k.failed || 0) + (k.lost || 0) + (k.abandoned || 0);
        rows += line(`&nbsp;&nbsp;${cap(kind)}`, `(${n(k.done || 0)}/${n(f)}/${n(k.cancelled || 0)})`);
    }
    return section('Quests (done/failed/cancelled)') + line('All', `(${n(done)}/${n(failed)}/${n(cancelled)})`) + rows +
        (stats.get('quest.escort.fled') ? line('Times a traveller hid from a fight', n(stats.get('quest.escort.fled'))) : '') +
        line('Creatures hunted in your name', n(stats.get('quest.huntKills'))) +
        line('Corrupted creatures put to rest by your order', n(stats.get('quest.cleanseKills'))) +
        line('Places cleansed by your order', n(stats.get('quest.cleansed'))) +
        line('Jobs found in books', n(stats.get('quest.offers.book'))) + line('Jobs found on statues', n(stats.get('quest.offers.statue')));
}

function diceSection() {
    if (!stats.get('dice.games')) return '';
    const played = grouped('dice.zone.', ['wins', 'losses', 'ties']);
    let rows = '';
    for (const z of Object.keys(played)) {
        const r = played[z];
        rows += line(`&nbsp;&nbsp;${zones[z] ? zones[z].name : z}`, `won ${n(r.wins || 0)}, lost ${n(r.losses || 0)}, tied ${n(r.ties || 0)}`);
    }
    return section('Dice houses') + line('Games played', n(stats.get('dice.games'))) +
        line('Won', n(stats.get('dice.wins'))) + line('Lost', n(stats.get('dice.losses'))) + line('Tied', n(stats.get('dice.ties'))) + rows +
        line('Longest winning run', n(stats.get('dice.streak'))) +
        line('Visits: City house', n(stats.get('dice.house.city'))) + line('Visits: Town house', n(stats.get('dice.house.poblado'))) + line('Visits: Desert tent', n(stats.get('dice.house.desierto'))) +
        line('Sevens played', n(stats.get('dice.sevens.played'))) +
        line('&nbsp;&nbsp;won / lost / tied', `${n(stats.get('dice.sevens.won'))} / ${n(stats.get('dice.sevens.lost'))} / ${n(stats.get('dice.sevens.tied'))}`) +
        line('&nbsp;&nbsp;three sevens', n(stats.get('dice.sevens.all'))) + line('&nbsp;&nbsp;three sevens on the first roll', n(stats.get('dice.sevens.allFirst'))) +
        line('&nbsp;&nbsp;mythical sevens (3 + 3 on the first roll)', n(stats.get('dice.sevens.mythical'))) +
        line('&nbsp;&nbsp;games with no seven', n(stats.get('dice.sevens.none'))) +
        line('&nbsp;&nbsp;kept the high dice on the last roll', `${n(stats.get('dice.sevens.kept'))} (won ${n(stats.get('dice.sevens.keptWon'))})`) +
        line('Shut the box played', n(stats.get('dice.box.played'))) +
        line('&nbsp;&nbsp;won / lost / tied', `${n(stats.get('dice.box.won'))} / ${n(stats.get('dice.box.lost'))} / ${n(stats.get('dice.box.tied'))}`) +
        line('&nbsp;&nbsp;boxes shut', n(stats.get('dice.box.shut'))) + line('&nbsp;&nbsp;fewest tiles left open', n(stats.get('dice.box.best')));
}

// The old reader of the Forest (src/tarot.js): hidden until her cabin is found.
function tarotSection() {
    if (!stats.get('tarot.found')) return '';
    return section('The old reader') + line('Readings', n(stats.get('tarot.readings'))) + line('Gold paid', n(stats.get('tarot.gold.spent'))) +
        line('Major arcana turned', n(stats.get('tarot.majors'))) + line('Different cards seen', `${n(stats.get('tarot.distinct'))} of 78`);
}

function magicSection() {
    const school = favourite('spell.school.');
    return section('Magic') +
        line('Spells cast', n(stats.get('combat.attacks'))) +
        (school ? line('Favourite school', `${school[0]} (${n(school[1])})`) : '') +
        line('Healing spells', n(stats.get('spell.heals'))) +
        polymorphLines();
}

// Enemies turned into animals: the total, then one line per animal seen so far (a new animal
// shows up by itself once its spell.polymorph.<animal> stat exists).
const ANIMAL_NAMES = { oveja: 'Sheep', gallina: 'Chickens' };
function polymorphLines() {
    const prefix = 'spell.polymorph.';
    const animals = Object.keys(state.stats).filter((key) => key.startsWith(prefix) && typeof state.stats[key] == 'number');
    let total = 0, rows = '';
    for (const key of animals) {
        const animal = key.slice(prefix.length);
        total += state.stats[key];
        rows += line(`&nbsp;&nbsp;${ANIMAL_NAMES[animal] || animal}`, n(state.stats[key]));
    }
    return line('Enemies turned into animals', n(total)) + rows;
}

function travelsSection() {
    const studies = stats.get('study.success') + stats.get('study.fail');
    return section('Travels') +
        line('Zones visited', `${count('explore.zone.')} of ${Object.keys(zones).length}`) +
        line('Treasures opened', n(stats.get('loot.containers'))) +
        line('Chests that held a secret', n(stats.get('loot.chestSecrets'))) +
        line('Books and runes understood', `${n(stats.get('study.success'))} of ${n(studies)}`) +
        line('Statues studied', n(stats.get('explore.statues'))) +
        line('Portal towers found', n(stats.get('portal.found'))) +
        line("Midas's orb found", n(stats.get('midas.orbFound'))) +
        line('Palantir linked', n(stats.get('midas.palantirLinked'))) +
        line('Tower portals awake', `${count('portal.activated.')} of 5`) +
        line('Trips through a portal', n(stats.get('portal.trips'))) +
        line('Walked up a sleeping portal', n(stats.get('portal.asleepVisits'))) +
        line('Climbed a portal tower to look', n(stats.get('portal.goUpEvents'))) +
        line('Portal quests begun', n(stats.get('portal.questsStarted'))) +
        (stats.get('explore.pier') ? line('Walks out on the pier', n(stats.get('explore.pier'))) : '') +
        (stats.get('travel.crossingFights') ? line('Stopped on the road (won/lost)', `(${n(stats.get('travel.crossingWon'))}/${n(stats.get('travel.crossingLost'))})`) : '') +
        (stats.get('explore.blinks') ? line('Blinks past obstacles', n(stats.get('explore.blinks'))) : '') +
        (stats.get('explore.filling') ?line('Filling scenes walked', n(stats.get('explore.filling'))) : '') +
        (stats.get('explore.towerMapFlips') ? line('Tower map pages turned', n(stats.get('explore.towerMapFlips'))) : '') +
        (stats.get('explore.towerMapClosed') ? line('Tower maps closed', n(stats.get('explore.towerMapClosed'))) : '') +
        (stats.get('explore.towerMapOpened') ? line('Tower maps opened by tapping the Tower', n(stats.get('explore.towerMapOpened'))) : '') +
        (towerRoomsSeen() ? line('Tower rooms seen', n(towerRoomsSeen())) : '') +
        (castleRoomsSeen() ? line('Castle rooms seen', n(castleRoomsSeen())) : '') +
        (stats.get('secret.route.walked.duenon_pentagram') ? line('Pentagram crossings (health paid)', `${n(stats.get('secret.route.walked.duenon_pentagram'))} (${n(stats.get('secret.route.hpPaid'))})`) : '') +
        (stats.get('secret.route.found') ? line('Secret routes learned', n(stats.get('secret.route.found'))) : '') +
        (stats.get('explore.towerPans') ? line('Came home to the Tower', n(stats.get('explore.towerPans'))) : '') +
        (stats.get('etymos.broken') ? line('Etymos shattered', 'yes') : '') +
        (stats.get('fragment.killed') ? line('Fragments of Etymos fallen', `${n(stats.get('fragment.killed'))} (${['air', 'fire', 'poison', 'water', 'ice', 'gold'].filter((f) => stats.get(`fragment.killed.${f}`)).length} of 6 kinds)`) : '') +
        (stats.get('spectra.killed') ? line('Spectra fallen', `${n(stats.get('spectra.killed'))} of 7`) : '') +
        (stats.get('spectra.prism') ? line('Prism found', 'yes') : '');
}

function restSection() {
    const zonesRested = Object.entries(state.stats).filter(([key, value]) => key.startsWith('inn.zone.') && typeof value == 'number');
    if (!stats.get('inn.rests') && !stats.get('inn.campings')) return '';
    return section('Rest') +
        line('Nights at an inn', n(stats.get('inn.rests'))) +
        zonesRested.map(([key, value]) => line(`&nbsp;&nbsp;${(zones[key.slice(9)] || {}).name || key.slice(9)}`, n(value))).join('') +
        line('Nights camped', n(stats.get('inn.campings'))) +
        (stats.get('revive.cabin') ? line("Woke in the healer's hideaway", n(stats.get('revive.cabin'))) : '') +
        (stats.get('revive.escorted') ? line('Helped up by the one he escorted', n(stats.get('revive.escorted'))) : '') +
        (stats.get('home.rests') ? line('Nights at his home', n(stats.get('home.rests'))) : '') +
        (stats.get('home.buffs') ? line('Hearth buffs gained', n(stats.get('home.buffs'))) : '');
}

function goldSection() {
    return section('Gold') +
        line('Earned', n(stats.get('gold.fromEnemies') + stats.get('gold.fromBosses') + stats.get('gold.fromLoot') + stats.get('gold.fromQuests'))) +
        line('From quests', n(stats.get('gold.fromQuests'))) +
        line('Spent at inns', n(stats.get('gold.spentAtInns'))) +
        line('Given to the caravan', n(stats.get('gold.givenToCaravan'))) +
        line('Paid to shamans', n(stats.get('gold.givenToShaman'))) +
        line('Lost in battle', n(stats.get('gold.lostInBattle')));
}

function faithTotalsSection() {
    return section('Faith') +
        line('Faith now', n(state.player.faith)) +
        line('Given to you', n(stats.get('gold.offered'))) +
        line('Highest faith', n(stats.get('faith.highest'))) +
        line('Lowest faith', n(stats.get('faith.lowest')));
}

// The belief meter: a bar from the lowest to the highest belief, filled up to his value, with a
// tick at each level line (Atheist, Doubter, Devout); empty and marked lost when the story has
// locked it.
// The belief meter: the artist's stained-glass window with the lit glass up to his belief, a
// marker on the stone ring and the candle of his level. Drawn at 2x.
// Locked by the story (lost): the dark window and the cold candle.
const METER_CENTRE = { x: 48, y: 54, r: 44 };
let lastBelief = null, flare = { dir: '', until: 0 };
function beliefMeter() {
    const { min, max } = config.belief;
    const lost = !!state.player.beliefLost;
    const belief = state.player.belief;
    if (lastBelief !== null && Math.abs(belief - lastBelief) > 0.01) flare = { dir: belief > lastBelief ? 'up' : 'down', until: Date.now() + 1500 };
    lastBelief = belief;
    const t = Math.max(0, Math.min(1, (belief - min) / (max - min)));
    const f = (name) => `url("${art(name)}")`;
    const layer = (extra) => `<div style='position:absolute;left:0;top:0;width:96px;height:64px;${extra}'></div>`;
    let inner = layer(`background:${f(lost ? 'faith_meter_window_lost' : 'faith_meter_window')}`);
    if (!lost) {
        const sweep = (180 * t).toFixed(1);
        const mask = `conic-gradient(from 270deg at ${METER_CENTRE.x}px ${METER_CENTRE.y}px, #000 ${sweep}deg, transparent ${sweep}deg)`;
        const cls = Date.now() < flare.until ? ` flare-${flare.dir}` : '';
        inner += `<div class='faithLit${cls}' style='position:absolute;left:0;top:0;width:96px;height:64px;background:${f('faith_meter_glass_lit')};-webkit-mask-image:${mask};mask-image:${mask}'></div>`;
        const a = Math.PI * (1 - t);
        const mx = METER_CENTRE.x + METER_CENTRE.r * Math.cos(a), my = METER_CENTRE.y - METER_CENTRE.r * Math.sin(a);
        // a little needle on the stone ring, pointing out from the candle and sliding along its line, so it reads as something that moves
        const turn = (90 - 180 * t).toFixed(1);       // 0 deg = straight up (the ring's middle), -90 left end, +90 right end
        inner += layer(`left:${(mx - 2.5).toFixed(1)}px;top:${(my - 5.5).toFixed(1)}px;width:5px;height:11px;transform:rotate(${(-turn).toFixed(1)}deg)`)
            .replace("></div>", `><div class='faithStick' style='background-image:${f('faith_meter_marker')}'></div></div>`);
    }
    inner += `<div class='${lost ? '' : 'faithCandle'}' style='position:absolute;left:16px;top:10px;width:64px;height:48px;background:${f(lost ? 'anim_faith_candle_lost' : 'anim_faith_candle_' + beliefLevel())}'></div>`;
    // big: about 75% of the page width, in whole pixel steps so the art stays crisp (at least 2x)
    const pageWidth = document.getElementById('innerTextScroll')?.clientWidth || window.innerWidth * 0.8;
    const scale = Math.max(2, Math.floor(pageWidth * 0.75 / 96));
    return `<div style='width:${96 * scale}px;height:${64 * scale}px;margin:0.2em auto 0.5em !important'>` +
        `<div style='position:relative;width:96px;height:64px;transform:scale(${scale});transform-origin:0 0;image-rendering:pixelated'>${inner}</div></div>`;
}

function faithSection() {
    const level = beliefLevel();
    return beliefMeter() +
        `<div class='faithLevel ${state.player.beliefLost ? 'lost' : level}'>✦ ${state.player.beliefLost ? 'Lost' : level} ✦</div>` +
        section('Belief') +
        line('Highest belief', n(stats.get('belief.highest'))) +
        line('Lowest belief', n(stats.get('belief.lowest'))) +
        line('Time as a devout', hoursText(stats.get('belief.time.devout') || 0)) +
        line('Time as a believer', hoursText(stats.get('belief.time.believer') || 0)) +
        line('Time as a doubter', hoursText(stats.get('belief.time.doubter') || 0)) +
        line('Time as an atheist', hoursText(stats.get('belief.time.atheist') || 0)) +
        line('Boss hits that raised belief', n(stats.get('belief.moment.bossHit'))) +
        line('Times he lost his faith in you', n(stats.get('belief.reached.atheist'))) +
        line('Times he doubted', n(stats.get('belief.reached.doubter'))) +
        line('Times he became a believer', n(stats.get('belief.reached.believer'))) +
        line('Times he became devout', n(stats.get('belief.reached.devout'))) +
        line('Touches he refused', n(stats.get('belief.touchesRefused'))) +
        line('Signs that tried to win him back', n(stats.get('winback.acts'))) +
        line('Quiet ticks of silence', n(stats.get('belief.silenceTicks'))) +
        section('Where faith came from') +
        line('From prayers', n(stats.get('faith.gain.prayer'))) +
        line('From offerings', n(stats.get('faith.gain.offering'))) +
        line('From cleansing corruption', n(stats.get('faith.gain.cleanse'))) +
        (stats.get('faith.gain.rival') ? line('From rivals beaten', n(stats.get('faith.gain.rival'))) : '') +
        section("The gravedigger's taint") +
        line('Times tainted', n(stats.get('taint.raised'))) +
        line('Cleansed at a shrine', n(stats.get('taint.cleansed.shrine'))) +
        line('Cleansed by a boss', n(stats.get('taint.cleansed.boss'))) +
        line('Cleansed by your order', n(stats.get('taint.cleansed.order'))) +
        line('Worn off with time', n(stats.get('taint.cleansed.time'))) +
        line('Weakened heals', n(stats.get('taint.healsWeakened'))) +
        line('Corrupted foes met', n(stats.get('taint.corruptedMet'))) +
        line('Corrupted foes killed (no faith)', n(stats.get('taint.corruptedKilled'))) +
        line('Time tainted', hoursText(stats.get('taint.ms') || 0)) +
        section('Shrines') +
        line('Visited', n(stats.get('faith.shrines'))) +
        line('Passed by', n(stats.get('faith.shrineSkipped'))) +
        line('Offers he could not refuse', n(stats.get('faith.mandatoryOffers'))) +
        section('Dreams') +
        line('Sent by you', n(stats.get('dream.godSent'))) +
        line('Nightmares sent by you', n(stats.get('nightmare.godSent'))) +
        line('Dreams of his own', n(stats.get('dream.random'))) +
        line('Nightmares of his own', n(stats.get('nightmare.random'))) +
        section('Rescues') +
        line('Carried away', n(stats.get('death.carried'))) +
        line('Caravans thanked', n(stats.get('revive.caravanThanked'))) +
        line('Shamans paid', n(stats.get('revive.shamanPaid'))) +
        line('Healed at the shaman\'s door', n(stats.get('revive.shamanAtHut'))) +
        line('Shorter waits near home', n(stats.get('revive.nearHome'))) +
        section('Your touches') +
        line('Heals', n(stats.get('god.heals'))) +
        line('Revivals', n(stats.get('god.touches'))) +
        line('Punishments', n(stats.get('god.hits')));
}

// Relics found (src/relics.js): the total, by source, and which ones.
function relicsSection() {
    if (!stats.get('relic.found')) return '';
    return section('Relics') +
        line('Relics found', `${n(stats.get('relic.found'))} of ${n(relics.filter((r) => r.pool !== false).length)}`) +
        line('Given for quests', n(stats.get('relic.from.quest'))) +
        line('Found in chests', n(stats.get('relic.from.chest'))) +
        line("Found among a boss's belongings", n(stats.get('relic.from.boss')));
}

// His path and home in the story (Character page).
function pathLines() {
    return ((s => s ? line('Path taken', s) : '')({ A: 'The road', B: 'The wilderness', C: 'The shaman' }[state.main && state.main.path])) +
        ((h => h ? line('His home', h) : '')({ wagon: "The caravan's camp", shelter: 'The old shelter', hut: "The shaman's hut" }[state.main && state.main.home]));
}

function robesSection() {
    if (!stats.get('story.robes') && !stats.get('story.midasDead') && !stats.get('mainquest.started') && !stats.get('mainquest.steps') && !stats.get('story.chaptersReread')) return '';
    return section('The story') + (stats.get('story.robes') ? line('Robes kept', n(stats.get('story.robes'))) : '') +
        line('Chapters reread', n(stats.get('story.chaptersReread'))) +
        (stats.get('story.robeLines') ? line('Robe memories added', n(stats.get('story.robeLines'))) : '') +
        (stats.get('mainquest.steps') ? line('Main quest steps done', n(stats.get('mainquest.steps'))) : '') +
        (stats.get('mainquest.prologueZones') ? line('Zones seen in the Prologue', n(stats.get('mainquest.prologueZones'))) : '') +
        (stats.get('mainquest.prologueFalls') ? line('Falls in the Prologue', n(stats.get('mainquest.prologueFalls'))) : '') +
        (stats.get('mainquest.prologueSpecials') ? line('Rares and bosses in the Prologue', n(stats.get('mainquest.prologueSpecials'))) : '') +
        (stats.get('mainquest.hunted') ? line('Hunted for his keep', n(stats.get('mainquest.hunted'))) : '') +
        (stats.get('mainquest.tracked') ? line('Animals tracked down', n(stats.get('mainquest.tracked'))) : '') +
        (stats.get('mainquest.reunited') ? line('Caravaners walked home', n(stats.get('mainquest.reunited'))) : '') +
        (stats.get('mainquest.shamanLetters') ? line('Letters for the shaman', n(stats.get('mainquest.shamanLetters'))) : '') +
        (stats.get('mainquest.ingredients') ? line('Ingredients gathered for the shaman', n(stats.get('mainquest.ingredients'))) : '') +
        (stats.get('mainquest.shamanLettersHanded') ? line('Letters handed to the shaman', n(stats.get('mainquest.shamanLettersHanded'))) : '') +
        (stats.get('mainquest.errandsPaused') ? line("Errands put aside for the shaman", n(stats.get('mainquest.errandsPaused'))) : '') +
        (stats.get('mainquest.defenceWaves') ? line("Waves beaten at the caravan's camp", n(stats.get('mainquest.defenceWaves'))) : '') +
        (stats.get('mainquest.defenceKills') ? line('Creatures killed defending the camp', n(stats.get('mainquest.defenceKills'))) : '') +
        (stats.get('mainquest.defenceHealed') ? line("Lifted by the caravan's healers", n(stats.get('mainquest.defenceHealed'))) : '') +
        (stats.get('revive.defenceHealer') ? line("Revived by you, taken for the caravan's healers", n(stats.get('revive.defenceHealer'))) : '') +
        (stats.get('mainquest.defended') ? line("Caravan's camp defended", n(stats.get('mainquest.defended'))) : '') +
        (stats.get('mainquest.defenceFailed') ? line("Caravan's camp lost", n(stats.get('mainquest.defenceFailed'))) : '') +
        (stats.get('mainquest.searchShrines') ? line('Shrines met looking for your shrine', n(stats.get('mainquest.searchShrines'))) : '') +
        (stats.get('mainquest.forgottenFound') ? line('Your forgotten shrine found', n(stats.get('mainquest.forgottenFound'))) : '') +
        (stats.get('mainquest.forgottenFound') ? line('Fewest shrines before finding it', n(stats.get('mainquest.forgottenAfter'))) : '') +
        (stats.get('faith.ownShrine') ? line('Prayers at your forgotten shrine', n(stats.get('faith.ownShrine'))) : '') +
        (stats.get('faith.ownShrineFaith') ? line('Faith from your forgotten shrine', n(stats.get('faith.ownShrineFaith'))) : '') +
        (stats.get('mainquest.pushed') ? line('Pushed on by you', n(stats.get('mainquest.pushed'))) : '') +
        (stats.get('story.midasDead') ? line('King Midas dethroned', 'yes') : '');
}

function achievementsSection() {
    const won = countLogros();
    const total = Object.keys(logro).filter((key) => logro[key].name && !logro[key].planned).length;
    return section('Achievements') + line('Currently won', won) + line('Completion', `${Math.round((won / total) * 100)}%`);
}

// ------------------------------------------------------------------ Inventory

// What he carries: only the staff and his gold for now, plus the artefacts he has found. More
// will come (the staff changes with the story, docs/STORY.md).
// One staff drawing covers several tiers (the walk art has five designs).
const STAFF_DESIGNS = [0, 30, 60, 90, 130];
const STAFF_OF_TIER = { 0: 0, 10: 0, 20: 0, 30: 30, 40: 30, 50: 0, 60: 60, 70: 60, 80: 0, 90: 90, 100: 90, 110: 30, 120: 30,
    130: 130, 140: 130, 150: 0, 160: 30, 170: 30, 180: 30, 190: 0, 200: 130 };
function staffIcon() {
    const tier = Math.min(200, Math.floor(state.player.lvl / 10) * 10);
    return `staff_${STAFF_DESIGNS.includes(STAFF_OF_TIER[tier]) ? STAFF_OF_TIER[tier] : 0}`;
}

// Each item sits in its own square slot (the staff icons are square 32x32 for this); gold shows
// its amount as a small count in the corner.
function slotHtml(name, sprite, count, temporary, key) {
    const em = ui.em || 16;
    const box = Math.round(em * 3.5);
    return `<span title='${name}' data-item='${key}' style='cursor:pointer;display:inline-block;position:relative;width:${box}px;height:${box}px;` +
        `margin:2px;border:2px ${temporary ? 'dashed' : 'solid'} #6b4a1e;background:${temporary ? 'rgba(60,110,160,0.28)' : 'rgba(80,50,20,0.18)'};vertical-align:top;text-align:center'>` +
        `<img class='imgInConsole' width='${em * 2}' height='${em * 2}' src='${art(sprite)}' style='margin-top:${Math.round((box - em * 2) / 2 - 2)}px'/>` +
        (count ? `<span style='position:absolute;right:2px;bottom:0;font-size:${Math.round(em * 0.7)}px'>${count}</span>` : '') +
        '</span>';
}

// What each item is, for the little scroll a tap opens (ui.itemInfo is the slot's key).
const ARTEFACT_TEXT = { prism: 'The prism that gathers the lost colours. He found it for the Tundra\'s secret.' };
function itemCard(key) {
    let name, sprite, text;
    if (key === 'staff') [name, sprite, text] = ['Staff', staffIcon(), 'His staff. It changes its look as he grows in levels.'];
    else if (key === 'gold') [name, sprite, text] = ['Gold', 'gold', `${n(state.player.gold)} coins, earned in fights and found in chests, pots and bags. He spends them at inns and shops.`];
    else {
        const [kind, i] = key.split(':'), a = (kind === 'art' ? state.artefacts || [] : carried())[+i];
        if (!a) return '';
        [name, sprite] = [a.name, a.sprite];
        text = kind === 'art' ? a.text || ARTEFACT_TEXT[a.name] || 'Something he found on his travels.'
            : a.name.endsWith('for the shaman') ? 'An ingredient for the shaman of the Swamp. He carries it until the gathering is done and hands everything over at the hut.'
            : a.name.includes(': trophy') ? 'The trophy of a boss he hunted. He carries it only until he reports at the hunters\' guild, where it is hung on the trophy wall.'
            : 'The proof of a rare he hunted, kept in a small container. He carries it only until he reports at the hunters\' guild, which pays him for it.';
    }
    const carriedName = /^(.*): (trophy|proof) for the guild$/.exec(name);       // the list says 'Enemy: proof for the guild'; the card only 'Enemy proof'
    if (carriedName) name = `${carriedName[1].charAt(0).toUpperCase()}${carriedName[1].slice(1)} ${carriedName[2]}`;
    return secondaryScrollHtml({ sprite, title: name, text });
}

export function inventoryPageHtml() {
    const slots = [slotHtml('Staff', staffIcon(), 0, false, 'staff'), slotHtml('Gold', 'gold', n(state.player.gold), false, 'gold')]
        .concat((state.artefacts || []).map((a, i) => slotHtml(a.name, a.sprite, 0, false, `art:${i}`)))
        .concat(carried().map((a, i) => slotHtml(a.name, a.sprite, 0, true, `carried:${i}`)));      // temporary: handed in at the guild
    return "<div id='inventory'><span class='titles' id='titleInventory'>Inventory</span><br>" +
        section('Carried') + slots.join('') + (ui.itemInfo ? itemCard(ui.itemInfo) : '') + '</div>';
}

// ------------------------------------------------------------------ Faith

// The Faith page (the Wizard scroll's third ribbon): faith, the belief meter and where faith came from.
export { questsPageHtml, questLogPageHtml };
export function faithPageHtml() {
    return "<div id='faith'><span class='titles' id='titleFaith'>Faith</span>" + tidy(faithSection()) +
        `<img src='${art('faith_header_a')}' width='256' height='80' style='display:block;margin:1em auto 0;image-rendering:pixelated'/></div>`;
}

// ------------------------------------------------------------------ the page

// The Character page (the Wizard scroll's first ribbon): who he is.
export function characterPageHtml(secondsInGame) {
    return "<div id='character'><span class='titles' id='titleCharacter'>Character</span>" + tidy(wizardSection(secondsInGame) + pathLines()) + '</div>';
}

// The Stats page (the Records scroll's first ribbon).
export function statsPageHtml() {
    return "<div id='stats'><span class='titles' id='titleStats'>Stats</span>" + tidy(
        battlesSection() + revivalsSection() + magicSection() + questsSection() + travelsSection() + restSection() +
        diceSection() + tarotSection() + goldSection() + faithTotalsSection() + relicsSection() + robesSection() + achievementsSection()) +
        '</div>';
}
