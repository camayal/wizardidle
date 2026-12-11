// Wizard Idle v2 - The toolbar: Wizard, Journal, Records, Map, Beyond and Settings buttons, and closing the scroll.
// Code from v1 (hand-written by Carlos Alonso Maya Lastra), split into modules in phase 3.

import { archiveAchievements, deleteSave, state, world } from '../state.js';
import { run, ui } from '../runtime.js';
import * as loop from '../loop.js';
import { pauseToggle } from '../game.js';
import { chapterRead } from '../story.js';
import { masterTime } from '../config.js';
import { isScrollClosing, localizarBocadillo, mapPageFor, scrollClose, scrollOpen, updateHelp, updateJournal, updateKill, updateRecords, updateWizard } from './scrolls.js';
import { forgetTowerPile } from './towerMap.js';
import { resetMapZoom } from './mapZoom.js';
import { el } from './dom.js';
import { stats } from '../stats.js';
import { clearNPC, playWizardAnim } from './render.js';
import { art } from '../media.js';

//////////////////////////////END OTHER REGION//////////////////////////////////
//------------------------------------------------------------------------------//

///////////////////////////////////////////////////////////////////
// ██████╗ ██╗   ██╗████████╗████████╗ ██████╗ ███╗   ██╗███████╗//
// ██╔══██╗██║   ██║╚══██╔══╝╚══██╔══╝██╔═══██╗████╗  ██║██╔════╝//
// ██████╔╝██║   ██║   ██║      ██║   ██║   ██║██╔██╗ ██║███████╗//
// ██╔══██╗██║   ██║   ██║      ██║   ██║   ██║██║╚██╗██║╚════██║//
// ██████╔╝╚██████╔╝   ██║      ██║   ╚██████╔╝██║ ╚████║███████║//
// ╚═════╝  ╚═════╝    ╚═╝      ╚═╝    ╚═════╝ ╚═╝  ╚═══╝╚══════╝//
///////////////////////////////////////////////////////////////////
//Buttons

// Toolbar: open the Beyond scroll (Bestiary, Cemetery, Kill).
function killBtn(){
    if (ui.scrollViews.kill == "kill") ui.scrollViews.kill = "bestiary";      // never opens straight on the Kill page
    updateKill();
    el("innerTextScroll").style.display = "block";
    scrollOpen("kill");    
}

function openToolbarScroll(open){
    // a chapter scroll holds the game paused until its own Close button resumes it: closing it from the toolbar skipped that and froze the game
    if (ui.scrollCurrentContent == "history") return;
    if (ui.scrollCurrentContent || isScrollClosing()) {
        scrollClose(open);
    } else {
        open();
    }
}

// Kill the wizard for good: record him in the cemetery, stop every clock, delete the save; he
// falls for the last time (the true-death animation) and the page reloads.
function realKill(){
    archiveAchievements(state.player.name, state.achievements);
    world.cemetery.push({
        name: state.player.name,
        lvl: state.player.lvl,
        age: state.player.age,
        born: state.meta.createdAt,
        died: new Date().toISOString(),
        kills: stats.get("kill.enemies") + stats.get("kill.rare"),
        falls: stats.get("death.falls"),
        achievements: { ...state.achievements },
        // erased: true is set only for the loser of the final battle (docs/plans/ERASURE.md): he lies
        // under a cracked tomb with his name turned and crossed out (src/ui/cemetery.js)
    });
    loop.stopAll(); // every clock, including any v1 would have leaked
    run.multipleEventsCounter = 0;
    deleteSave();
    scrollClose();
    clearNPC();
    playWizardAnim("fall_dead");
    setTimeout(() => location.reload(), 2200);
}


// Close button of the scroll.
function btnCloseEvent(){
    if (ui.scrollCurrentContent == "history"){//unpause game after history
       if (chapterRead()) return;     // another chapter waits: its scroll replaces this one
       pauseToggle();
    }
    scrollClose()
}


// Toolbar: open the map with the wizard's position.
function mapBtn(){
    ui.mapTouched = false;                                  // the map follows the wizard until the player touches it
    ui.scrollViews.map = mapPageFor(state.zone.current);   // opens on the wizard's own layer; the ribbons switch it
    forgetTowerPile();                                      // the Tower's floor pages start on his own floor
    el("pjMapa").src = art("map_wizard_b");      // the red-ink wizard, feet on the spot (the bubble marker is retired)
    el("mapa").style.display = "block";
    resetMapZoom();
    scrollOpen("map");
    localizarBocadillo();
}


// Toolbar: open the help scroll.
function helpBtn(){
    updateHelp();
    el("innerTextScroll").style.display = "block";
    scrollOpen("help");
}


// Toolbar: open the Wizard scroll (Character, Inventory, Faith), refreshed while open.
function wizardBtn(){
    loop.every("stats", updateWizard, masterTime);
    el("innerTextScroll").style.display = "block";   // before the first fill: the faith meter measures the page width
    updateWizard();
    scrollOpen("wizard");
}

// Toolbar: open the Journal scroll (Quests, Quest log, Chapters), refreshed while open.
function journalBtn(){
    loop.every("stats", updateJournal, masterTime);
    el("innerTextScroll").style.display = "block";
    updateJournal();
    scrollOpen("journal");
}

// Toolbar: open the Records scroll (Stats, Achievements, Other wizards); the Stats page is refreshed while open.
function recordsBtn(){
    loop.every("stats", () => { if (ui.scrollViews.records == "stats") updateRecords(); }, masterTime);
    el("innerTextScroll").style.display = "block";
    updateRecords();
    scrollOpen("records");
}

export {
    btnCloseEvent,
    helpBtn,
    journalBtn,
    killBtn,
    mapBtn,
    openToolbarScroll,
    realKill,
    recordsBtn,
    wizardBtn,
};
