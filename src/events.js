// Wizard Idle v2 - What happens on each tick of the master clock: the event picker and every event the wizard can
// stumble into (exploring, inns, shrines, statues, runes and books, loot, offerings, revival).
// Code from v1 (hand-written by Carlos Alonso Maya Lastra), split into modules in phase 3.

import { places, zones } from './data/zones.js';
import { getRandomInt, pickRandomItem, roundNumbertoLetter, YesOrNot } from './utils.js';
import { config, masterTime, MAXSTAGES } from './config.js';
import { stat, state } from './state.js';
import { stats } from './stats.js';
import { fight, run, ui } from './runtime.js';
import * as loop from './loop.js';
import { enemyEV } from './combat.js';
import { addXP, calculateFe, statObj } from './wizard.js';
import { canVisitPier, changeLocality, pickRandomBackgroundForCurrentZone, visitPier } from './travel.js';
import { afterChapter } from './story.js';
import { logro } from './achievements.js';
import { spell } from './spells.js';
import { playSound } from './audio.js';
import { TROPHY_ROOM, hang, wizardStop } from './ui/trophyWall.js';
import { clearBubble, cancelWalkOut, unstick, fx, clearFrontProp, clearNPC, drawWizard, enterPlace, leavePlace, loadBackground, loadNPC, looksRandom, npcWalk, npcIntoDoor, streetDoorX, escortJoin, caravanFarewell, playWizardAnim, printIn, showBlink, showBubble, showStage, sleepInDark, updateHeading, walkBackThroughScene, walkThroughScene, walkToWall, walkWizardTo, wizardName, showShrine, hideShrine } from './ui/render.js';
const print = printIn('journey');      // the console category (Settings: Text in the console)
import { counterText } from './ui/scrolls.js';
import { playExit } from './ui/entrances.js';
import { beginDiceVisit, enterDiceHouse } from './minigames/diceHouse.js';
import { tarotVisit } from './tarot.js';
import { rescuerFind, FIND_SPRITE, rescuerOpen, shamanSprite } from './rescuers.js';
import { artefactFound } from './bossEffects.js';
import { prismFound } from './spectra.js';
import { cabinSpot } from './cabin.js';
import { pickDream } from './dream.js';
import { GRUAIMIN, adoptPet, hunterSprite, petDue, shelterPet } from './gruaimin.js';
import { markup } from './ui/text.js';
import * as quests from './quests.js';
import * as secretRoutes from './secretRoutes.js';
import { isPortalTop, portalAtBase } from './secretRoutes.js';
import { connectorsBetween, destinations, moves } from './travelGraph.js';
import { gateDoors, towerStairFloor } from './data/connectors.js';
import { HOMES } from './homes.js';
import { walkToCamp, storyScene, isCampStage } from './caravanCamp.js';
import { mainStep, elderName, defenceOn, hideProp, showProp, propShown, completeStep, homeKind, atHome, homeName, startHomeBuff, flag, noteMet, mainEvent, forgottenRoll, ownShrineRoll } from './mainQuest.js';
import { beliefMoment, isAtheist, isDoubting, shrineChance } from './belief.js';
import { faithChange } from './faith.js';
import { ownPrayer } from './milestones.js';
import { cleanseTaint } from './taint.js';
import { claimRelic, relicFromChest, relicSeenLine } from './relics.js';
import { endFind, nudgeEvent, studyFocus, tickNudge } from './nudge.js';
import { showFindSpot } from './ui/hotspots.js';

//define statueobj
const statueObj = {
    statue_el_Bosque: {name:"Snail",event:function(){return statObj.increase(statObj.pPolymorph.code,2)},code:"statue_el_Bosque"},
    statue_el_Castillo: {name:"Knight", event:function(){return statObj.increase(statObj.pAttack.code,2)},code:"statue_el_Castillo"},
    statue_la_Ciudad: {name:"Queen", event:function(){return statObj.increase(statObj.fOfrenda.code,2)},code:"statue_la_Ciudad"},
    statue_la_Gruta: {name:"Grotesque creature", event:function(){return statObj.increase(statObj.fAttack.code,2)},code:"statue_la_Gruta"},
    statue_el_Desierto: {name:"Feline", event:function(){return statObj.increase(statObj.pChangeZone.code,2)},code:"statue_el_Desierto"},
    statue_el_Duenon: {name:"Terrifying Imp", event:function(){return statObj.increase(statObj.pCritic.code,2)},code:"statue_el_Duenon"},
    statue_las_Dunas: {name:"Perfect sphere", event:function(){
        run.feGanada = (getRandomInt(((state.player.hpBase * config.balance.rGold) * 0.75),((state.player.hpBase * config.balance.rGold) * 1.5))) * 10;
        run.feGanada = faithChange(run.feGanada * state.player.faithMultiplier, "statue");
        updateHeading();
        return `divine</i> and gains some faith (${ui.spiritIcon}${roundNumbertoLetter(run.feGanada)})<i>`;
    },code:"statue_las_Dunas"},
    statue_el_Heidan: {name:"Majestic angel", event:function(){
        statObj.increase(statObj.pBotin.code,2)
        const goldFound = (state.player.lastBattleGold * 7.3)
        state.player.gold = state.player.gold + goldFound;
        updateHeading();
        playSound("coins");
        return `${statObj.pBotin.name}</i> and finds some coins (${ui.goldIcon}${roundNumbertoLetter(goldFound)})<i>`;
    },code:"statue_el_Heidan"},
    statue_la_Mina: {name:"Dwarf", event:function(){return statObj.increase(statObj.pFindMaterials.code,2)},code:"statue_la_Mina"},
    statue_el_Pantano: {name:"Hydra", event:function(){
        playSound("hidra");
        state.hydraMysteryResolved = true;
        logro.set(logro.logro_hydramystery);
        return "hydraMysteryResolved";
    },code:"statue_el_Pantano"},
    statue_la_Pradera: {name:"Strange bird", event:function(){return statObj.increase(statObj.fHeal.code,2)},code:"statue_la_Pradera"},
    statue_la_Torre: {name:"Wizard", event:function(){return statObj.increase(statObj.pStudy.code,2)},code:"statue_la_Torre"},
    statue_la_Tundra: {name:"Wraith", event:function(){return statObj.increase(statObj.fCritic.code,2)},code:"statue_la_Tundra"},
    statue_el_Volcan: {name:"Dragon", event:function(){return statObj.increase(statObj.pHeal.code,2)},code:"statue_el_Volcan"},
}






/////////////////////////////////////////////////////////
// ███████╗██╗   ██╗███████╗███╗   ██╗████████╗███████╗//
// ██╔════╝██║   ██║██╔════╝████╗  ██║╚══██╔══╝██╔════╝//
// █████╗  ██║   ██║█████╗  ██╔██╗ ██║   ██║   ███████╗//
// ██╔══╝  ╚██╗ ██╔╝██╔══╝  ██║╚██╗██║   ██║   ╚════██║//
// ███████╗ ╚████╔╝ ███████╗██║ ╚████║   ██║   ███████║//
// ╚══════╝  ╚═══╝  ╚══════╝╚═╝  ╚═══╝   ╚═╝   ╚══════╝//
///////////////////////////////////////////////////////// 
//Events

// The game moves on two clocks (see loop.js): the "master" clock picks the next event,
// and the "event" clock runs a multi-step event until it hands control back.

// Run fn on the event clock, one step every masterTime.
function startEvent(fn, ms = masterTime){
    loop.every("event", fn, ms);
}

// The current event is over: stop its clock and reset its step counter.
function endEvent(){
    run.multipleEventsCounter = 0;
    loop.stop("event");
}

// Study-like events take up to 5 steps: 1 start, 2-4 try (success jumps to 4), 5 finish.
// Advances the step counter and returns 1, 2 or 5 (or more if the event runs on).
function studyPhase(){
    run.multipleEventsCounter += 1;
    if (run.multipleEventsCounter >= 2 && run.multipleEventsCounter <= 4) return 2;
    return run.multipleEventsCounter;
}

// The god's nudge was followed (src/nudge.js): what he is doing gives way. Never a fight or a fall. A walk out of the scene
// stops where he stands; a find being studied is dropped (he walks out like after a study); anything else (an inn, a shrine, a
// loot) finishes first and the nudge waits for the next pick. Returns true when it interrupted.
export function interruptForNudge() {
    if (fight.enemy || fight.pjDead || run.softDead || run.pause) return false;
    if (cancelWalkOut()) { nextEvent(); return true; }
    if (loop.isRunning("event") && (run.previousEvent == "findRuneorBook" || run.previousEvent == "findStatue")) {
        clearNPC();
        run.objectToStudy = "";
        ui.findSpot = null;
        endFind();
        endEvent();
        walkThroughScene(newStage, nextEvent, 0, true);
        return true;
    }
    return false;
}

// A relic is waiting (src/relics.js): its picture lies in the scene, he walks to it, takes it, and `then` goes on.
const RELIC_AT_BOSS = 198;      // sprite x of a relic lying where a chest or a boss stood (they are drawn at x 192; the relic is centred 10 px in)
function takeRelic(then) {
    ui.findSpot = run.relicPending.source == "quest" ? Math.round(80 + looksRandom() * 90) : RELIC_AT_BOSS;      // a chest's or a boss's relic lies where it stood
    loadNPC(`prop_relic_${run.relicPending.id}`);
    print(relicSeenLine());
    walkWizardTo(ui.findSpot - 66, () => {
        clearNPC();
        ui.findSpot = null;
        claimRelic();
        playSound("statUp");
        then();
    });
}

// Hand control back to the event picker.
function nextEvent(){
    loop.every("master", event, masterTime);
}

// Safety net (a long idle session once ended with no clock running at all, the wizard alive and
// nothing scheduled): if nothing is scheduled for WATCHDOG_BEATS beats and he is not waiting for the
// god (fallen, paused), the event picker starts again, and the console says so.
const WATCHDOG_BEATS = 4, FROZEN_LIMIT_MS = 45000;
let watchdogIdle = 0;
function startWatchdog() {
    loop.every("watchdog", () => {
        if (!document.hidden && document.hasFocus() && loop.frozenFor() > FROZEN_LIMIT_MS) {      // a freeze nobody thawed: the clocks would wait forever (and idle() never says so)
            console.warn('[watchdog] the game stayed frozen for ' + Math.round(loop.frozenFor() / 1000) + ' s: thawed (last event ' + run.previousEvent + ', ' + loop.clockNames() + ')');
            stats.count("world.stuckFreezes");
            unstick();
            nextEvent();
            return;
        }
        const waiting = run.pause || fight.pjDead || run.softDead || state.meta.softDead;
        watchdogIdle = !waiting && loop.idle("watchdog") ? watchdogIdle + 1 : 0;
        if (watchdogIdle < WATCHDOG_BEATS) return;
        watchdogIdle = 0;
        console.warn('[watchdog] no clock was running: the event picker starts again (last event ' + run.previousEvent + ', npc "' + state.npc + '")');
        nextEvent();
    }, 5000);
}

// The event picker, run by the master clock: forced events first (debug), else one of five at random.
function event() {
    loop.stop("master");
    if(run.pause){return}//detect pause command
    if (run.devTeleport && !run.forceOnce && !fight.pjDead) { const t = run.devTeleport; run.devTeleport = null; return t.go(t.stage); }      // dev map click (src/dev/switches.js): the jump is this event
    if (run.relicPending && run.simulation) claimRelic();
    else if (run.relicPending && !fight.enemy) return takeRelic(nextEvent);      // a relic from a quest or a boss: he takes it before the next event

    if (run.campFarewell && !fight.enemy && !fight.pjDead) { run.campFarewell = false; return campFarewellEV(); }      // the defence is won: the caravaners thank him (below)

    if (run.afterChapterExe){
    afterChapter()//call special events after history
    }

    if (run.portalTrip && !isPortalTop(state.zone.current + state.zone.stage)) run.portalTrip = null;      // the trip (goUp) is over once he is off the tower's top
    let masterOption;
    if(run.towerWalk || isPortalTop(state.zone.current + state.zone.stage)){masterOption = 2}      // portal tops too: only walking      // dev Tower walks (src/dev/towerWalk.js): only exploring
    else if(run.forceOnce){//dev tools: one forced event (src/dev/tests.js)
        masterOption = run.forceOnce;
        run.forceOnce = undefined;
    }else if(state.forceEvent){//force some event for debugging and history
        masterOption = Number(pickRandomItem(state.forceEvent));
    }else{
        masterOption = Math.floor((Math.random() * 5) + 1)
        tickNudge();
        const nudged = nudgeEvent();                // the god's nudge toward a shrine, an inn or a study (src/nudge.js)
        const questOption = nudged ? 0 : quests.eventPick();     // a quest: the search may make the next event (src/quests.js)
        if (nudged) masterOption = nudged;
        else if (questOption) masterOption = questOption;
        else if (portalEventPick()) masterOption = portalEventPick.last;
        else if (restless()) masterOption = 2;        // stayed too long: explore takes him away
        if (storyScene(state.zone.current + state.zone.stage)) {      // the caravan's scenes keep to the story: the waves, the farewell, resting at home; nothing random
            const o = storyOption(masterOption);
            if (!o) return nextEvent();
            masterOption = o;
        }
    }
    state.zone.stay = (state.zone.stay || 0) + 1;
    mainEvent();        // Chapter I's quiet tail counts the events (src/mainQuest.js; its line comes before this event plays)
    switch (masterOption) {
    case 1:
        //Get an enemy and start a battle
        enemyEV();
        break;
    case 2:
        //Move to other locality
        exploreEV();
        break;
    case 3:
        //enter to the shrine
        prayEV();
        break;
    case 4:
        //rest in a inn
        innEV();
        break;
    case 5:
        //found book, rune or statue
        studyEV();
        break;
    case 6:
        //report a hunt at the guild (only a quest makes it)
        guildEV();
        break;
    case 7:
        portalEV();      // at a portal tower's base: go up and look (the portal itself is only used on a route, see travel.js)
    }

};

// At the base of a portal tower an event of its own (author, 2026-12-09): goUp (7: he walks up the tower, looks, comes back down); always the first time at each
// tower, then by chance. The top is never picked as a scene by the random walk (travel.js randomPool). Using an awake portal is no event: it is a step of the
// route when he travels to a target (steer).
function portalEventPick() {
    const b = portalAtBase(state.zone.current + state.zone.stage);
    if (!b || run.towerWalk || (state.quest && stats.get(`portal.goUp.${b.id}`))) return false;      // (a quest that sends him up steers by itself)
    portalEventPick.last = !stats.get(`portal.goUp.${b.id}`) || YesOrNot(config.balance.pGoUp, 0) ? 7 : 0;      // the first time always
    return !!portalEventPick.last;
}
function portalEV() {
    const b = portalAtBase(state.zone.current + state.zone.stage);
    run.portalTrip = 'up';
    stats.count('portal.goUpEvents');
    stats.count(`portal.goUp.${b.id}`);
    print(`${wizardName()} climbs the tower to look from the top`);
    pickRandomBackgroundForCurrentZone(() => { addXP(0.5); nextEvent(); });
}

// He has stayed in this zone for zoneStayMax events (never while zone changes are switched off).
function restless() {
    return config.balance.allowChangeZone > 0 && !quests.active() && (state.zone.stay || 0) >= config.balance.zoneStayMax     // a quest steers his walking instead
        && destinations(state.zone.current + state.zone.stage).length > 0;      // a stage whose only ways out are shut (Chapter I walls: Prairie 4 leads to the City) cannot be left: he walks on in the zone first (author's bug, 2026-12-12)
}

// Chance to change zone: his exploration skill, plus a push for every event past zoneStayFree.
function changeZoneChance() {
    const b = config.balance;
    const extra = Math.max(0, (state.zone.stay || 0) - b.zoneStayFree) * b.zoneStayPush;
    return Math.min(1, (stat("pChangeZone") + extra) * b.allowChangeZone);
}

// The gambler's look in each dice house (img/story): the City keeps the original, the Town and the desert tent have their own.
const GAMBLER = { la_Ciudad: "jugon", el_Poblado: "jugon_poblado", el_Desierto: "jugon_desierto" };

// Explore: maybe loot, maybe a dice house in town, maybe change zone, otherwise walk on.
// A restless wizard (see restless) goes straight to another zone.
// In the caravan's story scenes (src/caravanCamp.js storyScene) only the story's events run: the defence's waves (the rest wait for them), resting at home, else he walks on.
function storyOption(option) {
    if (defenceOn()) return option === 1 ? 1 : 0;
    if (isCampStage(state.zone.current + state.zone.stage) && option === 4) return 4;
    return 2;
}

function exploreEV() {
    if (run.towerWalk || isPortalTop(state.zone.current + state.zone.stage)) return exploreOn();      // dev Tower walks: no board, loot, dice or pier, only the walk
    if (quests.mainCaravanerDue()) {        // Chapter I: the lost caravaner turns up on the road (the escort starts when he agrees)
        const who = pickRandomItem(quests.HUMANS.split(',').filter((s) => !['stranger_woman', 'stranger_oldwoman', 'stranger_dancer'].includes(s)).join(','));      // the caravaner is a man (the step's text says "his caravan")
        print(`${wizardName()} sees ${quests.firstSight(quests.meetPerson(who))} who seems lost`);
        npcWalk(who, "in", () => startEvent(meetCaravaner, config.quests.stepTime));
        return;
    }
    if (quests.hunterDue()) {       // Chapter I, Path B: the guild hunter who watched him hunt walks up to him (author, 2026-12-11)
        print(`${wizardName()} hears steps behind him: a hunter of the guild, bow on his back, has been following him`);
        npcWalk(hunterSprite(), "in", () => startEvent(meetHunter, config.quests.stepTime));
        return;
    }
    if (quests.meetDue() && mainStep().id === 'shelter') return startEvent(shelterNight, config.quests.stepTime);      // Path B: worn out after the gruaimin, he finds the old shelter
    if (quests.shelterWalk()) return exploreOn();      // Path B: on his way there nothing else happens (author, 2026-12-12)
    if (quests.meetDue() && mainStep().id === 'proof') {      // Path B: the hunter waits at the guild for the gruaimin's fur
        if (state.npc !== hunterSprite()) loadNPC(hunterSprite());
        return startEvent(handProof, config.quests.stepTime);
    }
    if (petDue()) {        // Path B, after Chapter I: the last gruaimin comes to him and does not bite (src/gruaimin.js)
        npcWalk(GRUAIMIN, "in", () => startEvent(meetPet, config.quests.stepTime));
        return;
    }
    if (quests.meetDue()) {        // Chapter I, Path C: the first time he finds the hut, the shaman steps out to meet him (author, 2026-12-11)
        if (!propShown('hut')) { showProp('hut'); if (!run.simulation) showStage(); }      // the hut already stands there since the step opened (mainQuest.js meetProp); only a stray case draws it now
        if (state.npc !== shamanSprite()) loadNPC(shamanSprite());      // he is already standing at the hut when the wizard walks in (quests.js onStep)
        if (mainStep().id === 'thanks') { print(`<i>${wizardName()} comes back to the hut with everything the shaman asked for</i>`); return startEvent(shamanThanks, config.quests.stepTime); }
        print(`<i>${wizardName()} finds the hut by its smoke. The shaman stands at its door and looks him over</i>`);
        return startEvent(meetShaman, config.quests.stepTime);
    }
    if (storyScene(state.zone.current + state.zone.stage)) return exploreOn();      // no board, loot, dice or stranger in the caravan's scenes: he only walks on
    const escort = quests.escorting();      // someone walks behind him: loot or walking on, nothing that stops for a meeting, a game or a view (author, 2026-12-10)
    if (escort) {
        if (restless()) { stats.count("explore.restlessLeaves"); print(`${wizardName()} ${pickRandomItem("has seen enough of this place,feels the call of the road,wants to see other lands")}`); return startEvent(changeLocality); }
        if (YesOrNot(stat("pBotin"), 0)) { run.objectToBreak = ""; print(`${wizardName()} is searching...`); return startEvent(getBotin); }
        return exploreOn();
    }
    const giver = quests.giverHere();       // a board or a wanted post stands here and he reads it (src/quests.js)
    if (giver) {
        run.questMeet = giver;
        if (giver === 'recipient') {
            const who = pickRandomItem(quests.HUMANS);
            print(`${wizardName()} sees ${quests.firstSight(quests.meetPerson(who))}, waiting by the road`);
            npcWalk(who, "in", () => startEvent(readBoard, config.quests.stepTime));
            return;
        }
        if (giver === 'human') {
            const who = pickRandomItem(quests.HUMANS);
            print(`${wizardName()} sees ${quests.firstSight(quests.meetPerson(who))} on the road`);
            npcWalk(who, "in", () => startEvent(readBoard, config.quests.stepTime));       // a merchant or a pilgrim walks in from the right
            return;
        }
        // a board or a post is already standing in the next scene when he walks in; he goes up to it and reads it
        const prop = giver === 'board' ? 'prop_notice_board' : `prop_wanted_post_${pickRandomItem('a,b,c')}`;
        print(`${wizardName()} walks on...`);
        const inStory = () => storyScene(state.zone.current + state.zone.stage);      // the walk led into the caravan's story scene (the escort steers there): no board or post in it
        pickRandomBackgroundForCurrentZone(() => {
            if (inStory()) { run.questMeet = ''; addXP(0.5); return nextEvent(); }
            print(`${wizardName()} sees ${giver === 'board' ? 'the notice board' : 'a wanted post'} and walks up to it`);
            walkWizardTo(READ_SPOT, () => startEvent(readBoard, config.quests.stepTime));
        }, () => { if (!inStory()) loadNPC(prop); });       // it stands there already as he walks in
        return;
    }
    if (restless()) {
        stats.count("explore.restlessLeaves");
        print(`${wizardName()} ${pickRandomItem("has seen enough of this place,feels the call of the road,wants to see other lands")}`);
        startEvent(changeLocality);
        return;
    }
    const met = rescuerFind();      // a locked rescuer turns up (main quest, src/rescuers.js): the caravan or the hut stands in the scene a moment
    if (met) { run.rescuerMet = met; loadNPC(FIND_SPRITE[met]); startEvent(meetRescuer, config.quests.stepTime); return; }
    if (tarotVisit()) return;       // the old reader's cabin in the Forest: finds it (rare), or knocks at her door (src/tarot.js)
    //Evalue if booty or not
    let textDice;
    if (YesOrNot(stat("pBotin"), 0)) {
        run.objectToBreak = "";
        print(`${wizardName()} is searching...`);
        startEvent(getBotin);
    //go to dice house, use the same probability
    } else if (YesOrNot(config.balance.pDados, 0) && (state.zone.current == "la_Ciudad" || state.zone.current == "el_Poblado" || state.zone.current == "el_Desierto")){
        //check if gold is more than 0
        if(state.player.gold > 0){
            //call the game function
            if (run.previousEvent == "sixfivefour"){
                textDice = pickRandomItem("decides to come back to the gaming house, returns to the dice house,wants to spend more coins at the gaming house");
            }else{
                textDice = pickRandomItem("finds a gaming house and enters,wants to try his luck at the dice,wants to gamble");
            }
            print(`${wizardName()} ${textDice}`);
            // the Desert has no dice house: the tent plays host, with the bone table put in for the visit (docs/plans/DESERT_TENT.md)
            run.tentDice = state.zone.current == "el_Desierto";
            enterPlace(run.tentDice ? "el_Desierto_taberna" : `${state.zone.current}_casadados`, GAMBLER[state.zone.current]);
            run.previousEvent = "sixfivefour"
            enterDiceHouse();
            startEvent(beginDiceVisit);
        }else{
            print(`${wizardName()} finds a gaming house but does not have gold to bet`);
            nextEvent();
        }
    }else if (canVisitPier() && YesOrNot(config.balance.pPier, 0)) {
        print(`${wizardName()} ${pickRandomItem("walks out on the pier,goes to the end of the pier,wants to see the water from the pier")}`);
        visitPier(() => {
            stats.count("explore.pier");
            print(`${wizardName()} comes back from the pier`);
            addXP(0.5);
            nextEvent();
        });
    }else {
        exploreOn();
    };
};

// Reading a board or a post: the offer waits a couple of beats (the god may suggest), then he answers.
function readBoard() {
    run.multipleEventsCounter += 1;
    const g = run.questMeet, name = wizardName(), recipient = g === 'recipient', human = g === 'human' || recipient;
    const finish = () => {
        run.previousEvent = "board"; addXP(0.25); endEvent();
        if (human) { clearBubble(); npcWalk(state.npc, "out", nextEvent); return; }      // the stranger walks off to the right
        walkThroughScene(() => { clearNPC(); newStage(); }, nextEvent);      // the board or post stays until he walks out, then he walks into the next scene
    };
    switch (run.multipleEventsCounter) {
    case 1:         // the first beat: the stranger calls out (he may be ignored), or he reads what is pinned
        if (recipient) print(`<i>${quests.person().name} looks up: ${quests.person().he} has been waiting for ${name}'s parcel</i>`);
        else if (human) { print(`<i>${quests.person().name} waves and calls out, trying to get ${name}'s attention</i>`); quests.attentionBegin(); showBubble('quest', 'npc', 'work'); }
        else print(`${name} looks over ${g === 'board' ? 'the notices pinned on the board' : 'the wanted poster'}`);
        break;
    case 2:         // he stops to help or walks on to the left
        if (recipient) { print(`${name} walks up to ${quests.person().name} and takes out the parcel`); showBubble('quest', 'npc', 'parcel'); }
        else if (human) {
            if (!quests.stops()) {
                print(`${name} ignores ${quests.person().name} and walks on`);
                endEvent();
                clearBubble();
                npcWalk(state.npc, "out", () => walkBackThroughScene(newStage, nextEvent));      // he leaves first, then the wizard walks on
                break;
            }
            print(`${name} stops and asks ${quests.person().name} what is happening`);
        }
        break;
    case 3:         // the job is told in full (the god may suggest an answer while it waits)
        if (recipient) { quests.handOver(); showBubble('yes'); run.multipleEventsCounter = 4; break; }
        if (!quests.beginOffer(g)) { print(`${name} finds nothing for him there`); endEvent(); clearBubble(); if (human) npcWalk(state.npc, "out", nextEvent); else { clearNPC(); nextEvent(); } break; }
        if (g !== 'human' && g !== 'post') showBubble('quest', 'npc', quests.scrollOf(run.questOffer && run.questOffer.q));
        break;
    case 4:
        showBubble(quests.decideOffer() ? 'yes' : 'no', human ? 'wizard' : 'npc');
        break;
    case 5:
        finish();
    }
}

// The end of the camp's defence (Chapter I, Path A): the wagons stay in the scene while two caravaners and the elder walk up to the wizard, thank him and say he may stay
// with them whenever he wants; then he walks off and the picture of the attacked wagons goes (the camp is pitched a short walk away; src/mainQuest.js).
const FAREWELL_SPRITES = ['rescuer_pagan_elder', 'rescuer_pagan_singer', 'rescuer_pagan_bearer'];       // the caravan's own people from the rescue scene
function campFarewellEV() {
    const name = wizardName();
    caravanFarewell(FAREWELL_SPRITES, () => {
        print(`<i>${elderName()}, the elder, thanks ${name} for saving the caravan.</i>`);      // the first of two lines, once the caravaners stand in place (author, 2026-12-10)
    }, () => { hideProp('wagonAttack'); showStage(); }, () => nextEvent(), (next) => {
        // the night in the camp (author, 2026-12-10, a climax for the path): he sleeps by their fire, a dream of the caravan, and at dawn the elder's offer
        stats.count('mainquest.campNight');
        run.storyDream = 'caravan';
        const dream = pickDream();
        spell("spellSleep_24", true);
        if (dream) print(fx('Dream', `${name} dreams: ${markup(dream.lines.join(" "), { name })}`), false, false, 'dreams');
        sleepInDark(dream, () => {
            const rested = Math.max(0, state.player.hpBase - state.player.hp);      // his first night at his new home: a full rest and the hearth buff, as every night at home (wakeUp)
            state.player.hp = state.player.hpBase;
            stats.add("inn.hpRecovered", Math.round(rested));
            stats.count("home.rests");
            startHomeBuff();
            updateHeading();
            print(`<i>At dawn, ${elderName()} offers ${name} a place in the caravan, and his humble wagon as a home. ${name} wakes rested, the fire's warmth still with him.</i>`);
            logro.set(logro.logro_pathcaravan);      // Path A's achievement once the night is over (author, 2026-12-10)
            next();
        }, () => drawWizard());
    });
}

// The lost caravaner (Chapter I, path A): he says he lost his caravan, the wizard takes him; the escort quest starts and he walks behind the wizard.
function meetCaravaner() {
    run.multipleEventsCounter += 1;
    if (run.multipleEventsCounter == 1) { noteMet(); print(`<i>${quests.person().name} says ${quests.person().he} lost ${quests.person().his} caravan and cannot find the way back to the camp</i>`); return; }
    print(`${wizardName()} offers to walk ${quests.person().him} back to the camp`);
    const who = state.npc;
    endEvent();
    escortJoin(who, () => {      // he walks to his place behind the wizard, then the escort errand starts
        clearNPC();
        quests.startMainEscort(who);
        drawWizard();
        nextEvent();
    });
}

// The shaman at the hut's door (step `hut`): with the letter he hands it over, otherwise the shaman asks him the favour himself; either way the
// shaman asks for the Swamp's ingredients, for food and a corner to sleep in. Then the step is done (the next, `materials`, is that gathering).
function meetShaman() {
    run.multipleEventsCounter += 1;
    const name = wizardName();
    if (run.multipleEventsCounter == 1) {
        if (quests.handLetter()) print(`<i>${name} hands over the letter. The shaman reads it and nods: "So they send me a wizard. Then make yourself useful: bring me herbs, bones and reeds from the Swamp, and you will have food and a corner to sleep in"</i>`);
        else print(`<i>The shaman speaks: "A wizard, alone in the reeds. Do me a favour: bring me herbs, bones and reeds from the Swamp's creatures, and you will have food and a corner to sleep in"</i>`);
        return;
    }
    print(`${name} agrees`);
    stats.count("mainquest.shamanMet");
    endEvent();
    clearNPC();
    completeStep();
    nextEvent();
}

// Path C's end (step `thanks`, author 2026-12-11): back at the hut with the ingredients, the shaman thanks him and offers him rest. He sleeps there (a dream),
// and at dawn the shaman tells him the hut is his to rest in, safe, any time: the first night at his new home, so a full rest and the hearth buff, as every
// night at home (wakeUp). Then the step is done: the hut is his home, the shaman a rescuer, the achievement (mainQuest.js completeStep).
function shamanThanks() {
    run.multipleEventsCounter += 1;
    const name = wizardName();
    if (run.multipleEventsCounter == 1) { print(`<i>${name} hands over the ingredients. The shaman turns them over one by one, the polypoid's heart last, and smiles: "You did well, wizard. Stay the night, you have earned a rest"</i>`); return; }
    print(`${name} accepts`);
    stats.count("mainquest.shamanNight");
    endEvent();
    const dream = pickDream();
    spell("spellSleep_24", true);
    if (dream) print(fx('Dream', `${name} dreams: ${markup(dream.lines.join(" "), { name })}`), false, false, 'dreams');
    sleepInDark(dream, () => {
        const rested = Math.max(0, state.player.hpBase - state.player.hp);
        state.player.hp = state.player.hpBase;
        stats.add("inn.hpRecovered", Math.round(rested));
        stats.count("home.rests");
        startHomeBuff();
        updateHeading();
        drawWizard();
        print(`<i>At dawn the shaman says: "This hut is yours to rest in, safe, any time you need it. Thank you again, ${name}." ${name} wakes rested, the hut's warmth still with him.</i>`);
        clearNPC();
        completeStep();
        nextEvent();
    }, () => drawWizard());
}

// Path B (step `hunter`): the guild hunter has watched him hunt and dares him to face the gruaimin, by the old shelter in the Forest; then he walks off.
function meetHunter() {
    run.multipleEventsCounter += 1;
    const name = wizardName();
    if (run.multipleEventsCounter == 1) { print(`<i>The hunter speaks: "Not bad, wizard. Now bring me a gruaimin's fur."</i>`); return; }      // short in the console (author, 2026-12-12): the full story is in the quest card (data/mainSteps.js gruaimin)
    print(`${name} nods and turns toward the Forest`);
    stats.count("mainquest.hunterMet");
    endEvent();
    npcWalk(hunterSprite(), "out", () => { completeStep(); nextEvent(); });
}

// Path B (step `shelter`): after the gruaimin he finds the old shelter next door, makes it his and sleeps there: the first night at home, a full rest and the
// hearth buff, as Path C's first night at the hut (shamanThanks). At dawn he thinks of the hunter: the walk to the guild (step `proof`) follows.
function shelterNight() {
    run.multipleEventsCounter += 1;
    const name = wizardName();
    if (run.multipleEventsCounter == 1) { completeStep(); return; }       // the shelter is his: its picture, the map mark, the console line (data/mainSteps.js finish)
    stats.count("mainquest.shelterNight");
    endEvent();
    print(`${name} goes inside and lies down`);
    enterPlace(HOMES.shelter.inside, null, () => {      // he walks to its door and sleeps inside (author, 2026-12-12), as on every night at home (arriveToRest)
        const dream = pickDream();
        spell("spellSleep_24", true);
        if (dream) print(fx('Dream', `${name} dreams: ${markup(dream.lines.join(" "), { name })}`), false, false, 'dreams');
        sleepInDark(dream, () => {
            const rested = Math.max(0, state.player.hpBase - state.player.hp);
            state.player.hp = state.player.hpBase;
            stats.add("inn.hpRecovered", Math.round(rested));
            stats.count("home.rests");
            startHomeBuff();
            updateHeading();
            drawWizard();
            print(`<i>${name} wakes under a roof of his own, rested. The tuft of gruaimin fur is still in his pocket: the hunter will want to see it.</i>`);
            leavePlace(showStage, nextEvent);      // out through the shelter's door
        }, () => drawWizard());
    });
}

// Path B (step `proof`): at the guild the hunter takes the fur and laughs; the fur leaves the inventory (handIn) and Chapter I goes on.
function handProof() {
    run.multipleEventsCounter += 1;
    const name = wizardName();
    if (run.multipleEventsCounter == 1) { print(`<i>The hunter is waiting at the guild's door. ${name} hands him the tuft of gruaimin fur. The hunter turns it in his fingers and laughs: "One of many, eh? Now you know what hunting is."</i>`); return; }
    stats.count("mainquest.gruaiminProof");
    endEvent();
    npcIntoDoor(hunterSprite(), streetDoorX('el_poblado_cazadores'), () => { completeStep(); nextEvent(); });      // he goes back into the guild's hut and is gone (author, 2026-12-12)
}

// Path B, after Chapter I: the last gruaimin steps out of the ferns, sniffs his boots and follows him home; it lives in the old shelter from now on.
function meetPet() {
    run.multipleEventsCounter += 1;
    const name = wizardName();
    if (run.multipleEventsCounter == 1) { print(`<i>The last gruaimin steps out of the ferns. It does not bite: it sniffs ${name}'s boots and looks up at him.</i>`); return; }
    print(`<i>It follows ${name} all the way to the old shelter, and stays.</i>`);
    adoptPet();
    endEvent();
    npcWalk(GRUAIMIN, "out", nextEvent);
}

// He comes upon the caravan or the shaman (rescuers.js rescuerFind already said the line and took the gold): they stand there, his answer shows, they are left behind.
function meetRescuer() {
    run.multipleEventsCounter += 1;
    if (run.multipleEventsCounter == 1) { showBubble(rescuerOpen(run.rescuerMet) ? 'yes' : 'no', 'wizard'); return; }
    clearBubble();
    endEvent();
    clearNPC();
    nextEvent();
}

// Explore: now and then change zone, otherwise walk on to another stage of this one (from where he stands).
function exploreOn() {
    const questMode = quests.mode();         // on a quest the route decides: leave toward the target, or stay and roam (src/quests.js)
    const portalLeave = run.towerWalk && run.walkLeaves ? !!run.walkLeaves(state.zone.current + state.zone.stage) : null;      // the dev portal walks decide it themselves (src/dev/portalWalk.js)
    const walkIn = portalLeave ?? (run.towerWalk && state.zone.current !== 'la_Torre');      // a dev Tower walk first enters the Tower, then never leaves it
    const canLeave = portalLeave ?? (!(run.towerWalk && !walkIn) && destinations(state.zone.current + state.zone.stage).length > 0);      // a Tower room has no way out of the zone: he leaves from the exterior only
    if (canLeave && (walkIn || questMode === 'leave' || (!questMode && !(isPortalTop(state.zone.current + state.zone.stage) ) && YesOrNot(changeZoneChance(), 0)))) {
        const leaveLine = quests.exploreLine();
        print(leaveLine ? `${wizardName()}${leaveLine}` : `${wizardName()} is exploring...`);
        startEvent(changeLocality);
    } else {
        const questLine = quests.exploreLine();       // with a quest in hand the line speaks of it (src/quests.js)
        print(questLine ? wizardName() + questLine : wizardName() + pickRandomItem(" continues exploring the , sees something interesting and goes on into the , advances through the ") + zones[state.zone.current].name);
        pickRandomBackgroundForCurrentZone(() => {   // walks on to the next spot
            addXP(0.5);
            nextEvent();
        });
        //trigger event selecter
    };
}

// Steps of the mysterious healer who revives the wizard when he has fallen.
function reviveEV(){
    run.multipleEventsCounter += 1;
    switch(run.multipleEventsCounter){
        case 1:
        print(`${wizardName()} awakens ${pickRandomItem("confused,perplexed,perturbed")}`);
        run.previousEvent = "reviveInCabin"
            break;
        case 2:
            print(`${wizardName()} is treated by a mysterious healer`);
            playSound("heal");
            spell("spellHeal_8",true);
            break;
        case 3:
            spell("spellPinRed_16",false);  // the old red pin plays over him (the author: keep it on top of the fade)
            playExit();                     // the healer fades away like a mage arrives, backwards
            print(`${wizardName()} is fully recovered (${ui.healIcon}${roundNumbertoLetter(state.player.hpBase)}) and the mysterious guy vanishes`);
            updateHeading();
            break;
        case 4:
        const cabin = run.cabin || cabinSpot();       // the player's touch: always the healer's cabin, chosen when he was taken in; near his path on a quest (src/cabin.js). Never a home.
        run.cabin = null;
        stats.count("revive.cabin");
        const randomLocality = cabin.zone;
        state.zone.current = randomLocality;
        state.zone.stage = cabin.stage;
        state.zone.stay = 0;
        stats.count("explore.zoneChanges");
        stats.count(`explore.zone.${randomLocality}`);
        print(`${wizardName()} leaves the healer's hideaway`)
        stats.count("death.healer");
        run.fallBy = "healer";
        endEvent();
        run.disablePjBtn = false;
        leavePlace(showStage, nextEvent);
    }
};


// Find a shrine: enter and offer gold, or pass by and lose a little faith.
function prayEV(){
    let textCapel;
    const questShrine = run.questShrine;      // the quest's shrine turns up: he goes in
    run.questShrine = false;
    const dreamed = run.dreamShrine;          // the god's dream of a shrine (src/winback.js): he goes in despite himself
    run.dreamShrine = false;
    if (flag('shrinesClosed')) { nextEvent(); return; }      // before Chapter II no shrine is found: not by chance, a quest, a dream or the god's nudge (and nothing is lost)
    if (forgottenRoll()) return forgottenShrineEV();      // Chapter II: his own forgotten shrine instead of this one (every shrine met counts, entered or passed; src/mainQuest.js)
    if (dreamed) stats.count("winback.dreamShrine");
    if (questShrine || dreamed || YesOrNot(shrineChance(stat("pFindCapel")),0)){      // by his belief level (an Atheist never enters)
        beliefMoment("prayer");
        cleanseTaint("shrine");
        quests.onShrine();
        stats.count("faith.shrines");
        stats.count(`faith.shrineZone.${state.zone.current}`);
        if (ownShrineRoll()) return ownShrineEV();      // after Chapter II, in its zone: the shrine he goes into may be his own forgotten one (src/mainQuest.js)
        if (run.previousEvent == "enterAltar"){
            textCapel = pickRandomItem("decides to come back to the shrine, returns to the shrine,wants to spend more time at the temple");
        }else{
            textCapel = pickRandomItem("finds a shrine,sees a shrine,finds a temple");
        }
        print(`${wizardName()} ${textCapel}`);
        const mistico = `mistico${getRandomInt(1,3)}`;
        // the author: the shrine sound plays once he is in the shrine, not before; he stops a
        // little before the cross (he was almost on top of it)
        enterPlace(`${state.zone.current}_altar`, mistico, () => {
            playSound("altar");
            walkWizardTo(SHRINE_STOP);
        });
        if (YesOrNot(stat("pOfrenda"),0) && state.player.gold > 0){
            run.offer = true;
        }else{
            run.offer = false;
        }
        run.previousEvent = "enterAltar"
        startEvent(doOffering);
    }else{
        stats.count("faith.shrineSkipped");
        if (run.previousEvent == "negar"){
            textCapel = pickRandomItem("finds the same shrine again,sees the same shrine");
        }else{
            textCapel = pickRandomItem("finds a shrine,sees a shrine,finds a temple");
        }
        if (isAtheist()) {          // he doesn't care: no loss of faith; the shrine still speaks to him a little
            print(`${wizardName()} ${textCapel} and walks past it without a thought`);
            beliefMoment("passedShrine");
            run.previousEvent = "negar";
            nextEvent();
            return;
        }
        beliefMoment(isDoubting() ? "passedShrine" : "skippedShrine");      // the way back for a Doubter
        const faithLost = isDoubting() ? 0 : calculateFe() * config.milestone.driftOnShrineSkipShare;       // softer drain
        print(`${wizardName()} ${textCapel} but does not go in, and walks on (${ui.spiritIcon}-${roundNumbertoLetter(faithLost)})`);
        faithChange(-faithLost, "skippedShrine");
        updateHeading();
        run.previousEvent = "negar"
        nextEvent();
    }
}



// Chapter II (docs/plans/MAIN_QUEST.md, Chapter I to II): his forgotten shrine, the small weathered ankh, stands in the scene he is in, its candle cold. The hooded
// healer is beside it (Decision 32): he bandages his arm, smiles as if he knew his name and is gone before a word. He kneels whatever his belief (a story beat, not a
// belief roll) and, after his prayer, the candle burns (author, 2026-12-12); the step is done: the divine orders reopen and Chapter II's scroll opens (faith x2, the crosier).
const FORGOTTEN_OFF = 'god_shrine_forgotten_off', FORGOTTEN_ON = 'god_shrine_forgotten';      // option C (author, 2026-12-12): the cold candle (one frame), then lit (four frames)
const FORGOTTEN_KNEEL = 84;                 // his offset there: right in front of the ankh (render.js SHRINE_X)
function forgottenShrineEV() {
    clearNPC();
    stats.count('mainquest.healerSeen');
    print(`${wizardName()} finds a tiny shrine in the weeds: an ankh on two worn steps, its candle cold`);
    showShrine(FORGOTTEN_OFF);
    loadNPC('healer_hooded');
    run.previousEvent = "forgottenShrine";
    startEvent(forgottenShrine, config.quests.stepTime);
}
function forgottenShrine() {
    run.multipleEventsCounter += 1;
    const name = wizardName();
    switch (run.multipleEventsCounter) {
        case 1: print(`<i>A hooded stranger stands beside it</i>`); walkWizardTo(FORGOTTEN_KNEEL); break;
        case 2: playSound("heal"); print(`<i>The stranger bandages ${name}'s arm and smiles, as if he already knew his name</i>`); break;
        case 3: playExit(); print(`<i>Before ${name} can say a word, the stranger is gone</i>`); break;
        case 4: playSound("pray"); playWizardAnim("pray"); spell("spellAnk_8", true); print(`${name} kneels at your forgotten shrine`); break;
        case 5: showShrine(FORGOTTEN_ON); print(`${name} lights its candle`); completeStep(); break;
        case 6: drawWizard(); endEvent(); walkBackThroughScene(() => { hideShrine(); clearNPC(); newStage(); }, nextEvent);
    }
}

// After Chapter II his forgotten shrine is one of the shrines of its zone (author, 2026-12-12): it stands in the scene, candle burning, nobody there (no monk, not
// even the healer) and no gold is offered: he kneels and prays, and the prayer gives config.forgottenShrine.faithMult times a normal one.
function ownShrineEV() {
    clearNPC();
    stats.count('faith.ownShrine');
    print(`${wizardName()} comes upon your forgotten shrine`);
    showShrine(FORGOTTEN_ON);
    run.previousEvent = "ownShrine";
    startEvent(ownShrine, config.quests.stepTime);
}
function ownShrine() {
    run.multipleEventsCounter += 1;
    const name = wizardName();
    switch (run.multipleEventsCounter) {
        case 1: walkWizardTo(FORGOTTEN_KNEEL); break;
        case 2:
            playSound("pray");
            playWizardAnim("pray");
            spell("spellAnk_8", true);
            run.feGanada = faithChange(calculateFe() * state.player.faithMultiplier * config.forgottenShrine.faithMult, "prayer");
            stats.add('faith.ownShrineFaith', Math.round(run.feGanada || 0));
            print(`${name} prays at your forgotten shrine (${ui.spiritIcon}${roundNumbertoLetter(run.feGanada)})`);
            updateHeading();
            break;
        case 3: drawWizard(); endEvent(); walkBackThroughScene(() => { hideShrine(); clearNPC(); newStage(); }, nextEvent);
    }
}

// The hunters' guild in the Town: he goes in, tells the hunter, gets paid and walks out (src/quests.js, hunts report here).
function guildEV() {
    if (!quests.guildReady()) { nextEvent(); return; }
    print(`${wizardName()} walks to the hunters' guild to report`);
    run.previousEvent = "guild";
    startEvent(guildReport, config.quests.stepTime);
}
const BESIDE_HUNTER = 128;       // the wizard's offset when he stands next to the hunter at his spot
function guildReport() {
    run.multipleEventsCounter += 1;
    const leave = () => { clearFrontProp(); endEvent(); leavePlace(showStage, nextEvent); };
    const pay = () => { quests.guildPay(); showBubble('yes'); };
    switch (run.multipleEventsCounter) {
        case 1: run.guildHunter = pickRandomItem("cazador_a,cazador_b");       // the way this report goes, kept while the quest is still there
                run.guildRoute = quests.trophyBoss() ? 'wall' : quests.capricorTrophy() ? 'bench' : 'plain';
                enterPlace("el_poblado_cazadores", run.guildHunter); print(`${wizardName()} enters the hunters' guild`); break;
        case 2: quests.guildTell(); showBubble('talk', 'wizard'); break;       // he tells it: a bubble of scribbles over his head
        case 3: showBubble('talk', 'npc'); break;                              // the hunter answers
        case 4:
            if (run.guildRoute == 'plain') { quests.handIn(); pay(); run.multipleEventsCounter = 6; break; }
            if (run.guildRoute == 'bench') { clearBubble(); walkWizardTo(BESIDE_HUNTER); break; }       // to the hunter's side, to lay Capricor's head down
            print(`The hunter leads the way to the trophy wall, ${wizardName()} follows`);
            walkToWall(TROPHY_ROOM, run.guildHunter, wizardStop()); break;       // hunter first, he turns at his spot, then the wizard to the plaque's place
        case 5: quests.noteTrophy(run.guildRoute == 'bench' ? quests.capricorTrophy() : quests.trophyBoss()); quests.handIn(); hang(run.guildRoute == 'bench' ? quests.capricorTrophy() : quests.trophyBoss());       // shows now, and leaves the inventory
                print(`${wizardName()} hangs the trophy on the wall`); break;
        case 6: pay(); break;
        case 7: if (run.guildRoute == 'bench') walkWizardTo(0, leave); else leave();
    }
}

// Feel tired: look for an inn (or camp), or feel fine and keep going.
const INN_ZONES = ["la_Ciudad", "el_Poblado", "el_Desierto"];
function innEV(){
    let textInn;
    const questInn = run.questInn && INN_ZONES.includes(state.zone.current);     // the delivery's inn turns up: he goes in, tired or not
    run.questInn = false;
    if(questInn || Math.round(state.player.hp) < Math.round(state.player.hpBase)){
           
           if (run.previousEvent == "innEV"){
            textInn = "wants to rest a little more,is still tired"
           }else{
            textInn = "feels tired,wants to rest,is falling asleep"
           }
           print(`${wizardName()} ${pickRandomItem(textInn)}`) 
           run.previousEvent = "innEV"
           run.innForQuest = questInn;      // a delivery to this inn: he goes in, even where the caravan camps (searchInn)
           startEvent(searchInn);
    }else{
        const textNoInn = "feels good and continues his journey, goes on with his trip, wants to explore a little more,has the energy to go on"
        print(`${wizardName()} ${pickRandomItem(textNoInn)}`) 
        run.previousEvent = "innEVFeelsGood"
        nextEvent();
    }
}



// See something: a statue to study (not in every zone), otherwise a rune or a book.
// Finds and statues: the wizard walks to them (the author's idea). Scene x in sprite px of the
// lower 64 rows of the scene (256 x 64); his place is x 32, so walking to x means an offset of x - 32.
const STATUE_X = { el_Bosque: 207, el_Castillo: 128, el_Desierto: 172, el_Duenon: 161, el_Heidan: 195, el_Pantano: 188,
    el_Volcan: 183, la_Ciudad: 148, la_Gruta: 220, la_Mina: 200, la_Pradera: 161, la_Torre: 208, la_Tundra: 212, las_Dunas: 180 };
// Zones where his usual stop beside the statue lands in the lava: pixels to stop earlier
const STATUE_BACK = { el_Volcan: 18 };
const CROSS_X = 124;               // shrine crosses stand around the middle of the scene
const SHRINE_STOP = 22;             // his offset at a shrine: sprite x 54-86, clear of the cross (left edge about x 100)
const READ_SPOT = 122;               // his offset at a board or post: sprite x 154-186, just left of the prop (it stands at x 192)
const LOOT_STOP = 120;              // his offset at a container: sprite x 152-184, just before it (drawn at x 192)

// A blink appears somewhere on the ground and he walks to it; the find will lie there.
function walkToFind() {
    ui.findSpot = Math.round(80 + looksRandom() * 90);
    showBlink(ui.findSpot);
    walkWizardTo(ui.findSpot - 66);
}

// Where study effects play: right above the find, or over the statue (full size).
function aboveFind() {
    return { x: ui.findSpot + 5 - 16, y: 12 };
}
function overStatue() {
    return { x: (STATUE_X[state.zone.current] || 190) - 16, y: 10 };
}
// Another spot of the same zone, for the looks only: in a simulation nothing changes, so a
// seeded run plays the same (the stage only decides the background and the map marker).
// Never the stage he is on (the author: he walked out and back into the same scene).
function newStage() {
    if (!run.simulation) {
        // a stage he can walk to from here along the author's links (a quest steers it), so the route is not lost;
        // none linked: any other of the zone's stages 1..5 that exist (the Beach has no 5), skipping his
        const own = state.zone.current, origin = own + state.zone.stage;
        const next = places[origin] ? moves(origin).filter((n) => places[n] && places[n].zone === own && n !== origin && !isPortalTop(n)
            && !connectorsBetween(origin, n).some((c) => towerStairFloor(c) >= 0 || gateDoors[c] !== undefined)) : [];      // not through the Tower's stairs or gate: this change of scene has no walk, so it would jump floors; never onto a portal tower's top either (he goes up only by the climb, travel.js; author 2026-12-10: he walked onto the Desert top from the left)
        const pick = quests.steer(origin, next) || next[Math.floor(looksRandom() * next.length)];
        if (pick) state.zone.stage = Number(pick.match(/\d+$/));
        else if (own === "la_Torre" && places[origin] && moves(origin).length) { /* only gate or stair links lead on (the Tower's exterior): he stays in the scene */ }
        else {
            const all = [1, 2, 3, 4, 5].filter((n) => places[own + n] && n != state.zone.stage);
            state.zone.stage = all[Math.floor(looksRandom() * all.length)] ?? state.zone.stage;
        }
    }
    showStage();
}

// Prayer effects appear here and there around the shrine's cross.
function aroundCross() {
    return { x: CROSS_X - 16 + Math.round((looksRandom() - 0.5) * 70), y: Math.round(looksRandom() * 26) };
}

// What he says when the god's hint made the study work: inspiration, never obedience (author, 2026-11-25).
const GUIDED_FIND = "is guided to understand the,is struck by a sudden inspiration reading the,finds the meaning of the,is led to see the true sense of the";
const GUIDED_STATUE = "is guided to understand the statue,is struck by a sudden inspiration before the statue,sees the statue from a new perspective and understands it";

function studyEV() {
    const book = run.studyBook;       // the shelves were pointed at (src/nudge.js): a book, never a statue
    run.studyBook = false;
     if(!book && YesOrNot(config.balance.pGetStatue, 0) &&  state.zone.current != "el_Poblado" &&  state.zone.current != "la_Cueva" && state.zone.current != "la_playa"){//found statue; poblado, cueva and the beach have none
        if(state.zone.current == "el_Pantano" && state.hydraMysteryResolved){//avoid show hidra statue twice, instead find a rune
            print(`${wizardName()} sees something...`)
            walkToFind();
            startEvent(findRuneOrBook);
        }else{
            print(`${wizardName()} sees something...`)
            startEvent(findStatue);
        }
        //examine the estatue

    }else{//found book or rune
    print(`${wizardName()} sees something...`)
    walkToFind();
    startEvent(findRuneOrBook);
    }
}

    


////////////////////////////////////////////////////////////////////////////////
// ███╗   ███╗███████╗ ██████╗██╗  ██╗ █████╗ ███╗   ██╗██╗███████╗███╗   ███╗//
// ████╗ ████║██╔════╝██╔════╝██║  ██║██╔══██╗████╗  ██║██║██╔════╝████╗ ████║//
// ██╔████╔██║█████╗  ██║     ███████║███████║██╔██╗ ██║██║███████╗██╔████╔██║//
// ██║╚██╔╝██║██╔══╝  ██║     ██╔══██║██╔══██║██║╚██╗██║██║╚════██║██║╚██╔╝██║//
// ██║ ╚═╝ ██║███████╗╚██████╗██║  ██║██║  ██║██║ ╚████║██║███████║██║ ╚═╝ ██║//
// ╚═╝     ╚═╝╚══════╝ ╚═════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝╚══════╝╚═╝     ╚═╝//
////////////////////////////////////////////////////////////////////////////////
//Mechanisms

// Steps of studying a statue; success raises a skill (each zone's statue has its own effect).
function findStatue(){
    const optionTemp = studyPhase();
    let learnTxt;
    switch(optionTemp){
        case 1:
        //found and change locality
        enterPlace(`${state.zone.current}_estatua`, null, () => walkWizardTo((STATUE_X[state.zone.current] || 190) - 88 - (STATUE_BACK[state.zone.current] || 0)));
        stats.count(`explore.statue.statue_${state.zone.current}`)
        stats.count("explore.statues");
        if (run.previousEvent == "findStatue"){
            print(`${wizardName()} wants to try to study the ${statueObj["statue_" + state.zone.current].name} statue again`);
        }else{
            print(`${wizardName()} finds a ${statueObj["statue_" + state.zone.current].name} statue`);
        }
        showFindSpot((STATUE_X[state.zone.current] || 190) - 16, 'the statue', 8, 32, 52)       // the god may point at it (src/nudge.js)
        run.previousEvent = "findStatue"
        break;
        case 2:
        //examine and get or not
        const guided = studyFocus();      // the god pointed at it: better odds (config.faith.nudgeStudyBoost), and the line says he was guided if it works
        if (YesOrNot(stat("pStudy"), 0.15 + (guided ? config.faith.nudgeStudyBoost : 0))){//increase the prob a little to avoid never activate 
            stats.count("study.statueSuccess");
            spell("spellStudyGood_15",true,0,0,overStatue());
            learnTxt = pickRandomItem(guided ? GUIDED_STATUE : "finds powerful information in the statue,learns new mystical arts from the statue's inscriptions,feels the power of the statue");
            const result = statueObj[`statue_${state.zone.current}`].event()
        if(result == "hydraMysteryResolved"){
            //play hydra sound
            print(`${wizardName()} hears something but nothing happens`);
        }else{
            playSound("statUp");
            print(`${wizardName()} ${learnTxt}. Increases the <i>${result}</i>`);
            quests.onStudy('statue', () => statueObj[`statue_${state.zone.current}`].event(), `increases the <i>${result}</i>`);
            quests.studyQuest('statue');
        }
            run.multipleEventsCounter = 4;
            endFind();      // studied: the touch on it would only waste faith
        }else{
            playSound("studyrune");
            spell("spellStudyTry_16",true,0,0,overStatue());
            learnTxt = pickRandomItem("tries to understand what is written in the statue,reads the glyphs at the base of the statue,observes the statue,interprets the shape of the figure and the material");
            //fail study try again
            if(run.multipleEventsCounter == 4){
                stats.count("study.statueFail");
                //last chance of study failed, mod text
                spell("spellStudySleep_15",true,0,0,overStatue()); endFind();
                learnTxt = pickRandomItem("does not find any pattern,cannot understand the glyphs on the statue,does not know the purpose of the statue");
            }
            print(`${wizardName()} ${learnTxt}`) 
        }
        break;
        case 5:
        print(`${wizardName()} leaves the statue and continues`)
        endFind();
        endEvent();
        addXP(1);
        walkThroughScene(newStage, nextEvent, 0, true);  // walks on out of the scene, into the next one (the god may stop it)
    }
}


// Steps of studying a rune or a book; success raises a random skill.
function findRuneOrBook(){
    const placesWithBooks = state.zone.current == "la_Ciudad" || state.zone.current == "el_Poblado" || state.zone.current == "el_Castillo" || state.zone.current == "la_Torre";
    const optionTemp = studyPhase();
    let learnTxt;
    switch(optionTemp){
        case 1:
        if (artefactFound()) {      // the rare artefact against Medusa's gaze (src/bossEffects.js)
            // which of the two (the looks only): a mirror shield or a gorgon's-eye amulet
            const [sprite, name] = looksRandom() < 0.5 ? ["item_mirrorshield", "mirror shield"] : ["item_gorgoneye", "gorgon's-eye amulet"];
            run.objectToStudy = "artefact";
            run.artefactName = name;
            state.artefacts.push({ sprite, name });
            quests.onArtefact();
            loadNPC(sprite);
            print(`${wizardName()} finds a ${name}! Medusa's gaze will never turn him to stone again`);
            run.multipleEventsCounter = 4;
            break;
        }
        if (prismFound()) {         // the spectra quest's artefact (src/spectra.js): it multiplies the Tundra's spectra
            run.objectToStudy = "artefact";
            run.artefactName = "prism";
            state.artefacts.push({ sprite: "item_prism", name: "prism" });
            loadNPC("item_prism");
            print(`${wizardName()} finds a prism! The colours of the Tundra will answer to it`);
            quests.onPrism();
            run.multipleEventsCounter = 4;
            break;
        }
        const number = getRandomInt(1,10);
        if(placesWithBooks){
            run.objectToStudy = "book";
            loadNPC(`libro${number}`)
        }else{
            run.objectToStudy = "rune";
            loadNPC(`runa${number}`)
            quests.onRune();
        }
        print(`${wizardName()} finds ${run.previousEvent == "findRuneorBook" ? "another " : "a "}${run.objectToStudy}`)
        showFindSpot(ui.findSpot - 6, `the ${run.objectToStudy}`)       // the god may point at it (src/nudge.js)
        stats.count(`study.found.${run.objectToStudy}`)
        if (stats.get("study.found.book") >= 1000) logro.set(logro.logro_libros);
        if (stats.get("study.found.rune") >= 1000) logro.set(logro.logro_runas);
        run.previousEvent = "findRuneorBook"
        break;
        case 2:
        const guided = studyFocus();      // the god pointed at it: better odds (config.faith.nudgeStudyBoost), and the line says he was guided if it works
        if (YesOrNot(stat("pStudy"), guided ? config.faith.nudgeStudyBoost : 0)){
            playSound("statUp");
            stats.count("study.success");
            spell("spellStudyGood_15",true,0,0,aboveFind());
            learnTxt = pickRandomItem(guided ? GUIDED_FIND : "finds useful information in the,learns new things from the,feels the power of knowledge in the");
            //exit loop, sucess study
            const statToIncrease = statObj[statObj.random()];
            const learned = statObj.increase(statToIncrease.code);
            print(`${wizardName()} ${learnTxt} ${run.objectToStudy} and increases the <i>${learned}</i>`) 
            stats.count(`study.skill.${statToIncrease.code}`);
            quests.onStudy(run.objectToStudy, () => statObj.increase(statToIncrease.code), `increases the <i>${learned}</i>`);
            quests.studyQuest(run.objectToStudy);
            
            run.multipleEventsCounter = 4;
            endFind();
        }else{
            playSound(`study${run.objectToStudy}`);
            spell("spellStudyTry_16",true,0,0,aboveFind());
            learnTxt = pickRandomItem("tries to understand what is written in the,reads the glyphs in the,analyzes the information in the,continues reading the");
            //fail study try again
            if(run.multipleEventsCounter == 4){
                stats.count("study.fail");
                //last chance of study failed, mod text
                spell("spellStudySleep_15",true,0,0,aboveFind()); endFind();
                learnTxt = pickRandomItem("does not find any pattern in the,cannot understand anything in the,does not understand the language in the");
            }
            print(`${wizardName()} ${learnTxt} ${run.objectToStudy}`) 
        }
        break;
        case 5:
        print(run.objectToStudy == "artefact" ? `${wizardName()} takes the ${run.artefactName} and continues` : `${wizardName()} leaves the ${run.objectToStudy} and continues`)  
        clearNPC();
        run.objectToStudy = "";
        ui.findSpot = null;
        endFind();
        endEvent();
        addXP(0.25);
        walkThroughScene(newStage, nextEvent, 0, true);  // walks on out of the scene, into the next one (the god may stop it)
    }
}



// Steps of resting: arrive (inn in some towns, otherwise camp), sleep, wake up.
function searchInn(){
    if (!run.multipleEventsCounter) run.campRest = !run.innForQuest && homeKind() === "wagon" && atHome();       // in the land where the caravan camps he sleeps at the camp, even where there is an inn (the Desert's tent), unless an errand sends him to that inn
    const campRest = run.campRest;
    const placesWithInn = !campRest && (state.zone.current == "la_Ciudad" || state.zone.current == "el_Poblado" || state.zone.current == "el_Desierto" || (state.zone.current == "las_Dunas" && config.balance.dunesInn == 1));
    run.multipleEventsCounter += 1;
    switch (run.multipleEventsCounter) {
        case 1:
            arriveToRest(placesWithInn);
            if (!placesWithInn) run.multipleEventsCounter = 3;      // camping: no host to talk to
            break;
        case 2:         // the host may have a job: he tells it (bubble), the god may nudge before the answer
            if (quests.innVisit()) { showBubble('quest', 'npc', quests.scrollOf(run.questOffer && run.questOffer.q)); startEvent(searchInn, config.quests.stepTime); }       // a job to read: slower beats
            else run.multipleEventsCounter = 3;
            break;
        case 3: showBubble(quests.decideOffer() ? 'yes' : 'no'); break;
        case 4: clearBubble(); clearFrontProp(); startEvent(searchInn); sleep(placesWithInn); break;
        case 5: wakeUp(placesWithInn);
    }
}

// Enter an inn, or find a place to camp.
function arriveToRest(placesWithInn) {
    run.tentDice = false;       // a night in the tent has no dice table
    if (placesWithInn) {
        enterPlace(`${state.zone.current}_taberna`, state.zone.current == "las_Dunas" ? "viejo" : state.zone.current == "el_Desierto" ? pickRandomItem(quests.HUMANS) : undefined);     // the Dunes inn keeps the old merchant; the desert tent has no keeper drawn, so a random stranger stands there (the author, 2026-12-02: the quest bubble needs someone to point at)
        quests.onInn();
        stats.count("inn.rests");
        if (stats.get("inn.rests") >= 250) logro.set(logro.logro_tabernero);
        stats.count(`inn.zone.${state.zone.current}`);
        print(`${wizardName()} enters an inn`);
    } else {
        const textCamping = "looks for a safe place to rest,hides to rest,falls asleep";
        run.restAtHome = atHome();       // camping in the land of his home: he goes back to it (a full rest and the hearth buff, wakeUp)
        run.homeInside = false;
        if (run.restAtHome) {
            print(`${wizardName()} goes back to ${homeName()} to rest`); stats.count("home.rests");
            const inside = HOMES[homeKind()] && HOMES[homeKind()].inside;      // the hut and the shelter have an inside: he walks to the door and goes in (the camp has none)
            if (inside) { run.homeInside = true; enterPlace(inside); }
            if (homeKind() === "shelter" && shelterPet()) print(`<i>The gruaimin curls up at his feet</i>`);      // the pet of the old shelter (src/gruaimin.js), drawn in the interior (src/homes.js)
            else if (homeKind() === "wagon") walkToCamp(walkThroughScene);      // the caravan's camp: he walks into its scene and sleeps by the wagon (src/caravanCamp.js), then walks on from there
        }
        else print(`${wizardName()} ${pickRandomItem(textCamping)}`);
        stats.count("inn.campings");
    }
}

// How rest looks (the author, 2026-11-13; no beds or sleeping pose): at an inn he walks slowly
// to the middle of the inn and the scene goes dark; camping, he walks a little, lays the
// sleeping bag in front of him and the scene goes dark. When it comes back he is standing in
// his place. Offsets in scene px from his place.
const INN_MIDDLE = 80, CAMP_WALK = 36, SLOW_STEP = 5;

// He walks (slowly into the inn, or a few steps to camp, laying the bag), the sleep spell, the
// dark (with tonight's dream, kept in the console too); at full dark he is put back in his place
// and the bag is packed. Without drawing (simulation, page in the background) none of it plays.
function goToBed(placesWithInn) {
    stats.count(placesWithInn ? "sleep.inn" : "sleep.camping");
    const dream = pickDream();      // the choice and its belief effect run drawn or not (src/dream.js)
    if (run.simulation || !document.hasFocus()) return spell("spellSleep_24", true);
    const lieDown = () => {
        if (!placesWithInn) {
            ui.bagSpot = 32 + ui.wizardOffset + 20;     // just in front of him
            loadNPC("sleepingbag");
        }
        spell("spellSleep_24", true);
        if (dream) print(fx('Dream', `${wizardName()} dreams: ${markup(dream.lines.join(" "), { name: wizardName() })}`), false, false, 'dreams');
        sleepInDark(dream, null, () => {
            if (placesWithInn) ui.wizardOffset = 0;     // camping: he wakes where he slept and walks on from there (wakeUp)
            drawWizard();
            if (!placesWithInn) { clearNPC(); ui.bagSpot = null; }
        });
    };
    if (placesWithInn) walkWizardTo(INN_MIDDLE, lieDown, SLOW_STEP);
    else walkWizardTo(CAMP_WALK, lieDown);
}

// Pay for a bed if he can (a full rest), otherwise sleep for free (a partial rest).
function sleep(placesWithInn) {
    const textSleeps = "sleeps,recovers his strength,rests";
    if (placesWithInn) {
        const innCost = 1 + getRandomInt(state.player.lastBattleGold * config.balance.innMin, state.player.lastBattleGold * config.balance.innMax);
        if ((state.player.gold - innCost) <= 0) {
            playSound("drink");
            print(`${wizardName()} cannot afford a bed, but gets a free drink`);
            run.restAtInn = false;
        } else {
            goToBed(true);
            state.player.gold = state.player.gold - innCost;
            stats.add("gold.spentAtInns", Number(innCost));
            playSound("coins");
            print(`${wizardName()} ${pickRandomItem(textSleeps)} (${ui.goldIcon}-${roundNumbertoLetter(innCost)})`);
            run.restAtInn = true;
        }
    } else {
        goToBed(false);
        print(`${wizardName()} ${pickRandomItem(textSleeps)}`);
        run.restAtInn = false;
    }
    updateHeading();
}

// Recover HP (all of it after a paid bed) and go back to the road.
function wakeUp(placesWithInn) {
    let rested, textRecover;
    const atHomeNow = !placesWithInn && run.restAtHome;
    run.restAtHome = false;
    const wentInside = !placesWithInn && run.homeInside;       // slept in the hut or the shelter: he leaves by its door
    run.homeInside = false;
    if ((placesWithInn && run.restAtInn) || atHomeNow) {
        rested = state.player.hpBase - state.player.hp;
    } else {
        rested = (state.player.hpBase - state.player.hp) / getRandomInt(1, 5);
    }
    state.player.hp = state.player.hp + rested;
    stats.add("inn.hpRecovered", Math.round(Math.max(0, rested)));
    if (state.player.hp >= state.player.hpBase) {
        textRecover = "feels totally renewed,feels well rested,feels full of energy,regains his health";
    } else {
        textRecover = "feels slightly renewed,feels poorly rested,has a little more energy,regains some health";
    }
    if (Math.round(rested) <= 0) {
        textRecover = "couldn't rest well";
    }
    updateHeading();
    if (!placesWithInn) clearNPC();       // at an inn whoever is inside (the old merchant) stays until the scene fades (leavePlace)
    print(`${wizardName()} ${pickRandomItem(textRecover)} (${ui.healIcon}${roundNumbertoLetter(rested)})`);
    if (atHomeNow) { startHomeBuff(); print(`<i>The warmth of ${homeName()} stays with him: he feels stronger for a while</i>`); }
    run.restAtInn = false;
    ownPrayer();
    endEvent();
    if (placesWithInn || wentInside) leavePlace(showStage, nextEvent);    // out through the door
    else exploreOn();                                     // camping: he does not go back to his place, he walks on from where he woke
}


// Steps at a shrine: an offering (asked for with the scene touch, or required by the god)
// turns gold into faith; otherwise the wizard prays for a few steps.
function doOffering(){
    if (run.offer) {
        run.multipleEventsCounter += 1;
        switch (run.multipleEventsCounter) {
            case 1: giveOffering(); break;
            case 2:
                spell("spellAnk_8", true, 0, 0, aroundCross());
                print(`${wizardName()} leaves the shrine and continues the journey (${ui.spiritIcon}${roundNumbertoLetter(run.feGanada)})`);
                leaveShrine();
        }
    } else {
        switch (studyPhase()) {
            case 1:
                print(wizardName() + pickRandomItem(" adores you, prays to you, asks for your advice, praises you, exalts you, asks for your favour"));
                break;
            case 2: pray(); break;
            case 5:
                print(`${wizardName()} leaves the shrine and continues`);
                leaveShrine();
        }
    }
    updateHeading();
}

// Give 10-50% of his gold; faith grows with generosity and the faith multiplier.
function giveOffering() {
    const ofrendaGold = getRandomInt(state.player.gold * 0.1, state.player.gold * 0.5);
    run.feGanada = (ofrendaGold * stat("fOfrenda"));
    run.feGanada = faithChange(run.feGanada * state.player.faithMultiplier, "offering");
    state.player.gold = state.player.gold - ofrendaGold;
    stats.count("faith.offerings");
    stats.add("gold.offered", Math.round(ofrendaGold));
    playSound("coins");
    spell("spellCoins", false);
    const textOffering = pickRandomItem("to revere you,to please you,to exalt you,to adore you,to venerate you,to idolize you,to cherish you,to honor you");
    print(`${wizardName()} offers ${ui.goldIcon}${roundNumbertoLetter(ofrendaGold)} ${textOffering}`);
}

// One prayer: gain some faith.
function pray() {
    playSound("pray");
    playWizardAnim("pray");     // kneels and keeps praying until he leaves the shrine
    spell("spellAnk_8", true, 0, 0, aroundCross());
    run.feGanada = calculateFe();
    run.feGanada = faithChange(run.feGanada * state.player.faithMultiplier, "prayer");
    const textPray = pickRandomItem(" concentrates on his prayer,  prays for greatness, tries to please you, begs for your help");
    print(wizardName() + textPray + " (" + ui.spiritIcon + roundNumbertoLetter(run.feGanada) + ")");
}

// Leave the shrine and go back to the road.
function leaveShrine() {
    drawWizard();               // stands up again
    endEvent();
    run.disableCenterBtn = false;
    run.offer = false;
    // back out to the left, the way he came; the mystic stays at the shrine (the author) and
    // goes only with the scene
    walkBackThroughScene(() => { clearNPC(); newStage(); }, nextEvent);
}


// Steps of looting: see a container (bag, barrel, box, chest or pot) and walk up to it, open
// it for gold, walk on into the next scene.
function getBotin() {
    run.multipleEventsCounter += 1;
    switch (run.multipleEventsCounter) {
        case 1: showLoot(); break;
        case 2: openLoot(); break;
        case 3:
            endEvent();
            if (run.relicPending) return takeRelic(() => walkThroughScene(newStage, nextEvent, 0, true));      // a relic from the chest
            walkThroughScene(newStage, nextEvent, 0, true);  // walks on out of the scene, into the next one (the god may stop it)
    }
}

// Pick and draw a container (chests and pots have several sprites).
function showLoot() {
    run.objectToBreak = pickRandomItem("bag,barrel,box,chest,pot");
    let sprite = run.objectToBreak;
    if (run.objectToBreak == "chest") {
        sprite = `chest${getRandomInt(1, 6)}`;
    } else if (run.objectToBreak == "pot") {
        sprite = `pot${getRandomInt(1, 4)}`;
    }
    // the author: it was popping up with him already in the scene; now the next scene is made
    // with it already there, and he walks into it, up to the container (he opens it from there)
    walkThroughScene(() => { newStage(); loadNPC(sprite); }, null, LOOT_STOP);
    print(`${wizardName()} sees ${run.previousEvent == "getBotin" ? "another " : "a "}${run.objectToBreak}`);
}

// Open (or break) the container, take the gold and go back to the road.
function openLoot() {
    let botinTexts;
    if (run.objectToBreak == "bag") {
        playSound("coins");
        botinTexts = " takes the bag and finds ";
    } else if (run.objectToBreak == "chest") {
        playSound("unlock");
        botinTexts = " opens the chest and finds ";
        spell("spellKey_8", false);
    } else {
        playSound(run.objectToBreak == "pot" ? "breakPot" : "breakWood");
        botinTexts = ` breaks the ${run.objectToBreak} and finds `;
        spell("spellPush9", false);
    }
    clearNPC();
    const goldBotin = Math.round((1 + getRandomInt(state.player.lastBattleGold, state.player.lastBattleGold * config.balance.lootMax)) * (run.objectToBreak == "chest" ? config.balance.chestMult : 1));
    print(fx('Loot', wizardName() + botinTexts + ui.goldIcon + roundNumbertoLetter(goldBotin)));
    stats.count("loot.containers");
    stats.add("gold.fromLoot", goldBotin);
    stats.add(`gold.loot.${run.objectToBreak}`, goldBotin);
    stats.count(`loot.container.${run.objectToBreak}`);
    state.player.gold = state.player.gold + goldBotin;
    if (run.objectToBreak == "chest") { quests.onChest(); secretRoutes.onChest(); relicFromChest(); }
    if (Number(counterText("loot.container.chest")) > 100) logro.set(logro.logro_botines);
    if (Number(counterText("loot.container.pot")) > 100) logro.set(logro.logro_pots);
    run.previousEvent = "getBotin";
    updateHeading();
    addXP(0.5);
}

export {
    endEvent,
    event,
    nextEvent,
    startEvent,
    startWatchdog,
    reviveEV,
    statueObj,
};
