// Wizard Idle v2 - where every image and sound lives.
//
// The author's layout (2026-11-14): instead of one folder with 1,400 files, art and sounds sit
// in folders by kind, and creatures in folders of their own. The game keeps asking by plain name
// (art('el_golem1'), snd('Fire')); only this file knows the folders, from the name:
//
//   img/wizard/<cast|walk|pray|fall|petrify|unpetrify>/   anim_<name><tier>
//   img/wizard/poses/            lvl<tier>, stone<tier>, fallen<tier>, dead<tier>
//   img/enemies/<family>/        el_golem1 ..., run_<sprite>, ram_<sprite>; polymorph/ (sheep, chicken)
//   img/bosses/<boss>/           the boss and anim_<boss>_<attack>; hydras/<hydra>/ the hydras,
//                                hydras/ anim_hydra_<effect>_enter (every hydra)
//   img/effects/<spells|scene|fx>/
//   img/places/<zone>/           stages 1-5, altar, statue, tavern, dice house
//   img/story/  img/objects/  img/ui/  img/ui/achievements/  img/app/ (icons the browser uses)
//   img/ui/cemetery/             tomb_<a-e>, tomb_<a-e>_cracked, tomb_font, tomb_note
//   snd/<schools|wizard|creatures|places|ui>/
//
// Files from outside (downloads, packs) are renamed before they come in: short, lowercase, words
// joined by _, the prefix of their kind, no author, site or ids (those go in SOUNDS.md or the art
// notes). New kinds get a folder when they arrive: add the rule here, then move the files. While
// developing, a name no rule knows is reported in the browser console (and looked for in
// the main folder), so a misplaced file shows at once.

import { DEV } from './config.js';
import { enemySprites } from './data/enemies.js';
import { bossesOf, zones } from './data/zones.js';
import { TOWER_STAGE, TOWER_LOCKS } from './data/towerFloors.js';
import { CASTLE_STAGE_PICTURE } from './data/castleRooms.js';
import { PORTALS } from './data/portals.js';
import { state } from './state.js';
import { bossAttacks } from './data/bossAttacks.js';

const BOSSES = new Set([...Object.keys(bossAttacks), ...Object.values(zones).flatMap(bossesOf), 'mora']);      // mora: the secret library boss, in no zone list
const ZONES = new Set(Object.keys(zones).map((z) => z.toLowerCase()));
const HYDRA = /^(?:anim_)?(mother|icedra|hydskon)(?:\d+|_.+)$/;
const WIZARD_ANIM = { cast: 'cast', walk: 'walk', pray: 'pray', fall_sit: 'fall', fall_dead: 'fall', petrify: 'petrify', unpetrify: 'unpetrify' };
const STORY = /^(tarot_reader|rescuer_|god_|anim_god_|anim_shrine_|healer|curandero|mistico|comerciante|jugon|viejo|stranger_|cazador_|bubble_|scroll_|gruaimin_pet$)/;
const OBJECTS = /^(chest\d|pot\d|bag$|barrel$|box$|libro\d|runa\d|item_|proof_|ingredient_|prop_|d[1-6]$|ship$|captain$|crew$|sleepingbag$|stuff$|staff_\d+$)/;
const APP = /^(favicon|apple-touch-icon|mstile|icon\d*$|safari-pinned-tab)/;
const FILLING_FOLDER = { bosque: 'el_bosque', desierto: 'el_desierto', dunas: 'las_dunas', pantano: 'el_pantano', tundra: 'la_tundra', poblado: 'el_poblado', ciudad: 'la_ciudad', playa: 'la_playa', duenon: 'el_duenon', volcan: 'el_volcan', cueva: 'la_cueva', gruta: 'la_gruta', mina: 'la_mina', heidan: 'el_heidan' };
const UI = /^(tower_map_[a-z0-9]+|castle_map_[a-z0-9]+|xp|achivement|attack|bocadillo|boss|CloseBtn|console|console_border|continue|crash|emptyLongBtn|frame|gold|heal|home_buff|heart\d*|helpbtn|initBack|learn|mapa|mapaunderground|mapaboveground|mapbtn|matar|muerto|nubes|plegariabtn|scroll\w*|spirit|star|start|statsbtn|archbtn|diebtn|settingsbtn|toolbar_wizard_\d+|slider_\w+|toggle_\w+|settings_btn_\w+|map_(?:wizard|quest_x|mark|flash)\w*|xp)$/;

// The folder of an image (without img/), or '' when no rule knows the name.
export function artFolder(name) {
    let m;
    if (APP.test(name)) return 'app';
    if ((m = /^anim_([a-z_]+?)\d+$/.exec(name)) && WIZARD_ANIM[m[1]]) return `wizard/${WIZARD_ANIM[m[1]]}`;
    if (/^(lvl|stone|fallen|dead)\d+$/.test(name)) return 'wizard/poses';
    if ((m = HYDRA.exec(name))) return `bosses/hydras/${m[1]}`;
    if (/^anim_hydra_/.test(name)) return 'bosses/hydras';     // effects shared by every hydra
    if (BOSSES.has(name)) return `bosses/${name}`;
    if (/^mora[1-3]$/.test(name)) return 'bosses/mora';       // Mora's three sizes (combat.js bossSprite)
    if (name === 'etymos_cracked') return 'bosses/etymos';       // the broken Etymos of the bestiary
    for (const b of BOSSES) if (name.startsWith(`anim_${b}_`)) return `bosses/${b}`;     // b may hold an underscore (greater_naga)
    if (/^fragment_/.test(name)) return 'enemies/fragment';       // the six fragments of Etymos: img/enemies/fragment/fragment_<element>.png
    if (/^spectrum_/.test(name)) return 'enemies/spectrum';       // the seven spectra: img/enemies/spectrum/spectrum_<colour>.png
    if (enemySprites[name]) return `enemies/${name.replace(/\d+$/, '')}`;
    if ((m = /^(?:run|ram)_(.+)$/.exec(name)) && enemySprites[m[1]]) return `enemies/${m[1].replace(/\d+$/, '')}`;
    if (name == 'oveja' || name == 'gallina') return 'enemies/polymorph';
    if (/^spell/.test(name)) return 'effects/spells';
    if (/^scene_/.test(name)) return 'effects/scene';
    if ((m = /^(pradera)_(floor|prop)_/.exec(name))) return `places/filling/la_${m[1]}`;
    if ((m = /^(bosque|desierto|dunas|pantano|tundra|poblado|ciudad|playa|duenon|volcan|cueva|gruta|mina|heidan)_(floor|prop)_/.exec(name))) return `places/filling/${FILLING_FOLDER[m[1]]}`;      // the other regions' filling art     // filling scene floors and props, one folder per region (data/filling.js)
    if (/^curanderobg/.test(name)) return 'places/curandero';     // the healer's cabin backgrounds
    if (/^overlay_/.test(name)) return 'places/overlays';      // front layer of a scene (data/overlays.js)
    if (/^dice_(table|tumble|faces|zoom|big|backdrop|box|tiny|tile)_/.test(name)) return 'places/dice';     // the dice house's table and its dice (ui/diceTable.js)
    if (/^tarot_(backdrop|zoom|table|dummy)/.test(name)) return 'places/tarot';     // the old reader's table and panel (ui/tarotTable.js)
    if (/^tarot_cabin_out/.test(name)) return 'places/el_bosque';     // the old reader's cabin prop on its Forest scene (src/tarotCabin.js)
    if (/^tarot_(card|back)/.test(name)) return 'story/tarot/cards';     // the 78 faces (tarot_card_<id>) and the one back
    if (/^border_/.test(name)) return 'places/borders';     // border scenes: a static scene joining two regions (data/connectors.js)
    if (/^(bridge|gate|mouth|ladder|pier|stairs)_/.test(name)) return 'places/connectors';     // the connector scenes (bridges, castle gate, cave and mine mouths, ladders, pier, stairs)
    if (/^fx_/.test(name)) return 'effects/fx';
    if ((m = /^([a-z]+_[a-z]+?)(\d+|_[a-z]+\d*(?:_[a-z]+\d*)*)$/.exec(name)) && ZONES.has(m[1])) return `places/${m[1]}`;
    if (STORY.test(name)) return 'story';
    if (OBJECTS.test(name)) return 'objects';
    if (/^(logro_|no_logro$)/.test(name)) return 'ui/achievements';
    if (/^tomb_/.test(name)) return 'ui/cemetery';
    if (/^(anim_)?faith_|^anim_faith_|^icon_candle_|^order_icon_|^order_plate_|^btn_(up|down|x)_/.test(name)) return 'ui/faith';   // the faith scroll's meter, candle, border
    if (/^quest_scroll_/.test(name)) return 'ui/quests';     // the little info scroll of a quest
    if (/^(ribbon_(rest|selected)|icon_(stats|kill|achievements|map|faith|help|wizard|journal)_[a-z]+)$/.test(name)) return 'ui/ribbon';   // the scroll bookmarks
    if (UI.test(name)) return 'ui';
    return '';
}

const SOUND_FOLDERS = {
    schools: ['Arcane', 'Divine', 'Fire', 'Frost', 'Nature', 'Physical', 'Shadow', 'Thunder', 'Water'],
    wizard: ['hurt1', 'hurt2', 'hurt3', 'hurt4', 'hurt5', 'hurt6', 'revive', 'heal', 'pray', 'drink', 'studybook', 'studyrune'],
    creatures: ['boss', 'hidra', 'gallina', 'oveja', 'hydra_mud_enter', 'hydra_ice_enter', 'hydra_bones_enter',
        'thud', 'rumble', 'rock_roll', 'arrow', 'hooves', 'roar', 'rock_smash', 'stone_break', 'stone_grind', 'bounce',
        'bite', 'wind_gust', 'swing_slash', 'swing_thrust', 'curse', 'sonic_boom', 'rune_circle', 'squelch',
        'midas_orbs', 'midas_rays', 'midas_touch', 'rojo_slam', 'rojo_punch', 'rojo_fire_rain', 'cuboq_spit', 'skeleton_slash',
        'skeleton_curse', 'ice_spikes', 'blizzard', 'fire_breath', 'wing_flap', 'flame_pillar', 'earth_spikes', 'goro_flurry',
        'goro_charge', 'arcane_flare', 'phase', 'vines', 'spores', 'lightning', 'colour_burst', 'prism_pulse', 'golem_slam',
        'doria_arcane_rain', 'skeleton_arcane_rain', 'arcangel_golden_storm', 'kkck_poison_cloud', 'lamia_tidal_wave', 'greater_naga_tide_charge',
        'scene_healing_rain', 'scene_divine_light'],
    places: ['altar', 'dice', 'dice_poblado', 'dice_desierto', 'coins', 'breakPot', 'breakWood'],
    ui: ['achivement', 'lvlup', 'statUp', 'unlock', 'scroll', 'start'],
};
const SOUND_FOLDER = {};
for (const [folder, names] of Object.entries(SOUND_FOLDERS)) for (const n of names) SOUND_FOLDER[n] = folder;

// The folder of a sound (without snd/), or '' when no rule knows the name.
export function sndFolder(name) {
    if (/^arrival_[a-z]+_(arrive|leave)$/.test(name)) return 'creatures';     // how a boss comes and goes (entrances.js)
    return SOUND_FOLDER[name] || '';
}

const warned = new Set();
function unknown(kind, name) {
    if (DEV && !warned.has(name)) {
        warned.add(name);
        console.warn(`[media] no folder rule for the ${kind} "${name}" (src/media.js): looked for in the main folder`);
    }
}

// Scenes whose stage id is a number (la_Torre1 in zones.js, travel links and hotspots) but whose picture is named by room
// (la_Torre1 is the Tower's exterior): the sub-map will give them room ids, then this table goes.
// The tower portals' tops: stage -> the route that wakes it and the picture while it sleeps (img/places/<zone>/<zone>_portal_off.png).
const PORTAL_TOPS = Object.fromEntries(Object.entries(PORTALS).map(([id, p]) => [p.top.toLowerCase(), { key: `portal_${id}`, off: `${p.zone.toLowerCase()}_portal_off` }]));
const FILE_OF = { la_torre1: 'la_torre_exterior' };
for (const [room, stage] of Object.entries(TOWER_STAGE)) FILE_OF[stage.toLowerCase()] = room;      // the Tower's rooms are numbered stages (la_Torre2...), the picture has the room's name
for (const [stage, room] of Object.entries(CASTLE_STAGE_PICTURE)) FILE_OF[stage.toLowerCase()] = room;      // the Castle's new rooms are numbered stages (el_Castillo6...), the picture has the room's name (data/castleRooms.js)
FILE_OF.mouth_tundra_hielo_under = 'la_tundra6';      // the ice cave's inside half is la_tundra6's art (its mouth is the way in); only la_Tundra7 to 9 are stages
FILE_OF.el_castillo_escalera_cima = 'el_castillo_escalera_este';      // the watchtower's climb crosses the east stair's picture twice (data/connectors.js, stairScenes)
for (const f of ['g', '1', '2', '3', '4', '5', '6', 'b1']) FILE_OF[`la_torre_escalera_${f}`] = 'la_torre_escalera';      // one stair picture for every floor (B2 has its own: the stair ends there)

// The path of an image by its plain name: art('el_golem1') -> 'img/enemies/el_golem/el_golem1.png'.
export function art(name) {
    if (String(name).toLowerCase() === 'mouth_pantano_cisterna') name = `mouth_pantano_cisterna_${state.player.lvl >= TOWER_LOCKS.midasDead ? 'open' : 'closed'}`;      // the secret sewer's grate opens when the story opens B2
    const portal = PORTAL_TOPS[String(name).toLowerCase()];
    if (portal && !(state.routes || []).includes(portal.key)) name = portal.off;      // a sleeping portal's top shows the empty arch (data/portals.js)
    name = FILE_OF[name] || name;
    if ((name === 'la_torre_portales' || name === 'la_torre_portales_sellado') && state.midas && state.midas.linked) name += '_linked';      // the palantir answers to the orb (src/midas.js)
    const folder = artFolder(name);
    if (!folder) unknown('image', name);
    return `img/${folder ? `${folder}/` : ''}${name}.png`;
}

// The path of a sound by its plain name: snd('Fire') -> 'snd/schools/Fire.ogg'.
export function snd(name) {
    const folder = sndFolder(name);
    if (!folder) unknown('sound', name);
    return `snd/${folder ? `${folder}/` : ''}${name}.ogg`;
}
