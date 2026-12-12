// Wizard Idle v2 - Start of the game: the name screen, loading a wizard, play time, and the starting values of the
// shared runtime objects (set here in the same order v1 set them).
// Original game hand-written by Carlos Alonso Maya Lastra (2018-2020), see tag v1.0.0.

import { zones } from './data/zones.js';
import { headLevelShare } from './data/connectors.js';
import { roundNumbertoLetter } from './utils.js';
import { state } from './state.js';
import { stats } from './stats.js';
import { fight, run, ui } from './runtime.js';
import { randomName } from './combat.js';
import { event, nextEvent, startWatchdog } from './events.js';
import { levelUP } from './wizard.js';
import { resumeScrolls } from './story.js';
import { playSound } from './audio.js';
import { fx, drawWizard, printIn, showStage, updateHeading, wizardName } from './ui/render.js';
const print = printIn('journey');      // the console category (Settings: Text in the console)
import { defineObjectSize, getEM, responsiveLayout } from './ui/layout.js';
import { el } from './ui/dom.js';
import * as loop from './loop.js';
import { art } from './media.js';
import { settleAway, watchHidden } from './away.js';
import { faithChange } from './faith.js';
import { logro } from './achievements.js';
import { silenceTick } from './milestones.js';

const version = "2.20.1555"; // 2.<big changes>.<commits>, kept by tools/version.py (docs/VERSIONS.md); v1: "02nov2020_10pm"
let uniqueID;
ui.objectSize = defineObjectSize();
ui.headLevel = ui.objectSize * headLevelShare(ui.currentBackGround);      // row 28 of 256; row 24 in the connector scenes
ui.squareSide = ui.objectSize * 0.125;//64;
ui.charWidth = ui.squareSide; ui.charHeight = ui.squareSide;
ui.em = getEM();

run.multipleEventsCounter = 0;
ui.frameCounter = 0;
ui.jumpSpace = ui.squareSide / 4;
fight.bossCombat = false;
fight.hydraCombat = false;

fight.enemyHP = 0;
fight.enemyHPbase = 0;
fight.enemyName = "";
fight.bossMultiplier = 1;//reset the bossmultiplier
fight.bossGoldMultiplier = 1;
fight.enemy = "";
fight.enemyAndNumber = "";
fight.spellEnemy = "";
fight.polymorphed = false;
fight.pjDead = false;
run.disablePjBtn = false;
run.disableCenterBtn = false;
ui.sceneOnTop = true;






run.restAtInn = false;
run.pause = false;

run.afterChapterExe = false;
//vars icons
ui.goldIcon = `<img class='imgInConsole' height='${ui.em}' src='${art(`gold`)}'/> `;

ui.spiritIcon = `<img class='imgInConsole' height='${ui.em}' src='${art(`spirit`)}'/> `;
ui.attackIcon = `<img class='imgInConsole' height='${ui.em}' src='${art(`attack`)}'/> `;
ui.healIcon = `<img class='imgInConsole' height='${ui.em}' src='${art(`heal`)}'/> `;



// Load the wizard on screen and start the master clock (first run: level up from 0 to 1).
function start() {
    run.timeStart = loop.now()
    
    playSound("start");
    state.npc = "";
    if (state.firstUse) {
        stats.count("world.wizards", 1, { world: true });
        levelUP();
        //artificial levelUP from 0 to 1 to add some vars
        state.firstUse = false;
    };
    const away = settleAway();      // the time the god was not watching (src/away.js)
    watchHidden();
    let fledBoss = false;
    if (state.meta.bossLock) {      // the game was closed in the middle of a boss fight: the fight is lost and he lies fallen until the god's touch
        state.meta.bossLock = false;
        if (away != "dead" && away != "soft" && state.player.hp > 0) {
            fledBoss = true;
            const hope = state.player.hpBase * 0.25;
            state.player.hp = 0;
            state.meta.softDead = true;
            state.meta.awayHours = 0;
            fight.pjDead = true;
            run.softDead = true;        // a touch now saves him (src/divine.js)
            faithChange(-hope, "lostHope");
            stats.count("combat.bossFled");
            stats.count("death.falls", 1, { world: true });
            logro.set(logro.logro_gallina);
            print(fx('Bad', `${wizardName()} left a boss fight unfinished and was struck down while you looked away (${ui.spiritIcon}-${roundNumbertoLetter(hope)}). He loses hope and lies there until a touch lifts him`));
        }
    }
    if (away != "soft" && !fledBoss && state.player.hp <= 0){//perfom a weak revive if the player does not revive after reload, loss faith
        state.player.hp = state.player.hpBase * 0.1;
            const feperdida = state.player.hpBase * 0.25;
            faithChange(-feperdida, "lostHope");
        print(fx('Bad', `${wizardName()} loses hope and revives himself (${ui.spiritIcon}-${roundNumbertoLetter(feperdida)})`));
    }
    updateHeading();
    drawWizard();
    showStage();
    resumeScrolls();        // a story scroll left unread when the game was closed comes back until its X is pressed (src/story.js)
    //load previous locality random scenery
    if ((away == "none" || away == "drift") && !fledBoss) nextEvent();    // fallen (soft): waits for the god's touch; dead: the poem
    startWatchdog();
    loop.every("silence", silenceTick, 60000);      // belief drifts down while the god is silent (src/milestones.js)
    //trigger event selecter

};

// Pause the game after the current event, or resume it (a story chapter pauses it until its scroll is closed).
function pauseToggle(){
    if (run.pause){
        run.pause = false;
        // an event still running (a guild report that levelled him up and opened a chapter) ends by itself and picks the next one:
        // a second event started over it shared its step counter and froze the game for good
        if (!fight.pjDead && !run.softDead && !state.meta.softDead && !["event", "master", "walkPJ", "fade", "crossPause"].some((c) => loop.isRunning(c))) nextEvent();      // (fallen: he waits for the god's touch, a closed scroll does not stand him up)      // a walk or a fade in progress hands on to the picker by itself
    }else{
        run.pause = true;
    }
    
}

// Add the time since the last call to the wizard's total play time.
function setLiveTime(){
    state.meta.playTimeMs += loop.now() - run.timeStart;
    run.timeStart = loop.now()
}


///////////////////////////////////////////////
//  ██████╗ ████████╗██╗  ██╗███████╗██████╗ //
// ██╔═══██╗╚══██╔══╝██║  ██║██╔════╝██╔══██╗//
// ██║   ██║   ██║   ███████║█████╗  ██████╔╝//
// ██║   ██║   ██║   ██╔══██║██╔══╝  ██╔══██╗//
// ╚██████╔╝   ██║   ██║  ██║███████╗██║  ██║//
//  ╚═════╝    ╚═╝   ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝//
///////////////////////////////////////////////                                          
//Other funcs

// At page load: first visit shows the name screen with a suggested name, otherwise the game starts.
function initialName(){

 

    // The Capricor is extinct once its last one was killed (v1 checked this inside the zone data)
    if (state.achievements.logro_ultimocapricor) {
        zones.el_Bosque.enemies = "el_Elfo,Animalejo,el_Ent,el_Herbo,la_Amazona";
    }

    if(state.firstUse){
        el("inputName").value = randomName();
        // The layout shows the name screen (or the clouds on a phone held sideways). With the dev
        // tools this runs after the page's load event, so hiding the launcher here left a blank page.
        responsiveLayout();

    }else{
        start();
    }

}

// Start button on the name screen: keep the typed name (or a random one) and start.
function setName(){
    if(el("inputName").value !== ""){
            if(!state.player.name){state.player.name = el("inputName").value.trim().slice(0, 12)};
        }else{
            if(!state.player.name){state.player.name = randomName()};
        }
        el("launcher").style.display = "none" ;
        el("main").style.display = "block" ;
        state.meta.playTimeMs = 0;
        start();
}

/*
 * v1 developer console - DISABLED in v2, kept for the record.
 * Clicking name -> level -> faith icon opened a box that ran any typed text with eval().
 * Not functional (it still uses the v1 storage API); safe to delete later.
 * Its HTML is commented out at the end of index.html.
 *
 * function exe(){
 *     try{
 *     var exeString = document.getElementById("inputExe").value;
 *     var exeResult = eval(exeString);
 *     print("<span style='color:DarkRed'>DEV: " + exeResult + "</span>")
 *     }catch(err){
 *     print("<span style='color:Red'>DEV error: " + err.message+ "</span>")
 *     }
 *     }
 *
 * //dev acces clic in pjname>lvl>feIcon
 * var devAccess;
 * document.addEventListener("click",function(e){
 * if(e.target.id == "pjName"){
 *     devAccess = 1;
 * }else if(e.target.id == "lvl" && devAccess == 1){
 *     devAccess = 2;
 * }else if(e.target.id == "spiritIcon" && devAccess == 2){
 *     devAccess = undefined;
 *     document.getElementById("exe").style.display = "block";
 * } else {
 *     devAccess = undefined;
 * }
 * });
 *
 * var commands = '<br>FUNCTIONS<br>\
 * pauseToggle() \
 * list(), \
 * setLocal("property", value), \
 * getLocal("property"), \
 * addXP(#factor), \
 * setLocal("forceEvent","#event,#event2"), \
 * <br>VARS<br>\
 * masterTime = #ms, \
 * selfrevivetime = #ms';
 */

//This app is made by Carlos Alonso Maya Lastra by fun//

export {
    initialName,
    pauseToggle,
    setLiveTime,
    setName,
    version,
};
