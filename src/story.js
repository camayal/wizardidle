// Wizard Idle v2 - The story: chapters unlocked by level, the history scroll and the events that follow a chapter.
// Code from v1 (hand-written by Carlos Alonso Maya Lastra), split into modules in phase 3.

import { getRandomInt } from './utils.js';
import { state, world } from './state.js';
import { stats } from './stats.js';
import { run, ui } from './runtime.js';
import { playSound } from './audio.js';
import { clearNPC, drawWizard, loadBackground, loadNPC, printIn, showStage, wizardName, whenSceneReady } from './ui/render.js';
const print = printIn('journey');      // the console category (Settings: Text in the console)
import { counterText, scrollClose, scrollOpen } from './ui/scrolls.js';
import { el } from './ui/dom.js';
import { beliefLevel } from './belief.js';
import { mainPath } from './mainQuest.js';

//////////////////////////////////////////////////////////
//██╗  ██╗██╗███████╗████████╗ ██████╗ ██████╗ ██╗   ██╗//
//██║  ██║██║██╔════╝╚══██╔══╝██╔═══██╗██╔══██╗╚██╗ ██╔╝//
//███████║██║███████╗   ██║   ██║   ██║██████╔╝ ╚████╔╝ //
//██╔══██║██║╚════██║   ██║   ██║   ██║██╔══██╗  ╚██╔╝  //
//██║  ██║██║███████║   ██║   ╚██████╔╝██║  ██║   ██║   //
//╚═╝  ╚═╝╚═╝╚══════╝   ╚═╝    ╚═════╝ ╚═╝  ╚═╝   ╚═╝   //
//////////////////////////////////////////////////////////                                                      
// The story: one entry per level that has a chapter or a story event.

// text "NA" means the level only runs an event, without showing a chapter scroll.
// Chapter I (docs/STORY.md): <place> by where he stands, <path> by Fork 1, <faith> by his belief. <echo> (a repeated loop) waits for the loops.
const PLACE = { open: ['la_Pradera'], wild: ['el_Bosque', 'el_Pantano'], cold: ['la_Tundra'], hot: ['el_Desierto', 'las_Dunas'], deep: ['la_Mina', 'la_Cueva', 'la_Gruta'], walls: ['la_Ciudad', 'el_Poblado', 'el_Castillo', 'la_Torre'] };
const PLACE_TEXT = { open: 'The open road', wild: 'The forest mud', cold: 'The frozen waste', hot: 'The burning sand', deep: 'The dark under the earth', walls: 'Every locked door' };
const PATH_TEXT = { A: "Every time he falls, he wakes by the caravan's fire, under someone else's blanket. The drivers only shrug: he was here at dawn.", B: "Every time he falls, a hooded healer carries him to a cabin he can never find again. He never sees the healer's face.", C: "Every time he falls, he wakes in the shaman's hut, smoke in his hair. The spirits are not done with him, the shaman says." };
const FAITH_TEXT = { devout: 'He thanks you anyway, every night, for things he cannot name.', believer: 'He has started to wonder.', doubter: 'He has started to wonder if anyone is there at all.', atheist: 'He has decided that no one is. He is wrong.' };
function chapterOneText() {
    const kind = Object.keys(PLACE).find((k) => PLACE[k].includes(state.zone.current)) || 'open';
    return '<span class="titles" id="historyTitle">Chapter I</span>~~THE EXILE~~<br>' +
        `${PLACE_TEXT[kind]} has taught him what the Tower never did: hunger, fear, the weight of a staff swung in anger.<br><br>` +
        'He talks to you at night. Small things. The cold. The slimes. Why Midas read the sentence himself, and never once looked at him.<br><br>' +
        `${PATH_TEXT[mainPath()] || PATH_TEXT.B}<br><br>${FAITH_TEXT[beliefLevel()] || FAITH_TEXT.believer}<br>`;
}

// The Prologue (docs/STORY.md): the echo version replaces it after an erasure.
function prologueText() {
    const head = '<span class="titles" id="historyTitle">Prologue</span>~~THE BEGINNING~~<br>';
    if (world.erasures && world.erasures.length) {
        return head + 'You have heard him before.<br><br>You will hear him again.<br><br>' +
            "A whisper in Midas's Tower. A king who will not touch him. A road beyond the gates.<br><br>" +
            'Time is nothing to you. To him, it is everything.<br><br>Will this one win?<br>';
    }
    return head + 'You heard him first.<br><br>' +
        "A whisper in Midas's Tower, where a hundred gods are worshipped and you are not one of them.<br><br>" +
        'For that whisper, his king cast him out.<br><br>' +
        `Now ${wizardName()} walks alone, with a borrowed staff and a god he has never seen.<br><br>` +
        'He believes you are listening.<br><br>Are you?<br>';
}

const chapter = {
    lvl1:{
        text: () => prologueText(),
        event: function(){
            // story text only, no event
        }
    },
    lvl30:{
        text:'<span class="titles" id="historyTitle">Chapter II</span>~~DEVOTION~~<br>',
        event: function(){
            // teleport to the zone's altar
            playSound("altar");
            stats.count("faith.shrines");
            stats.count(`faith.shrineZone.${state.zone.current}`);
            // faith multiplier
            state.player.faithMultiplier = 2
            let text;
            if (Number(counterText("god.touches")) + Number(counterText("god.heals")) + Number(counterText("god.hits")) > 200){
                text = "decides to devote himself to you, to repay all your help";
            }else{
                text = "decides to devote himself to you, hoping for more of your attention";
            }
            print(`${wizardName()} ${text}, and receives a divine crosier`)
            loadBackground(`${state.zone.current}_altar`);
            const mistico = `mistico${getRandomInt(1,3)}`;
            loadNPC(mistico);
            drawWizard();
        }
    },
    lvl50:{
        text:'<span class="titles" id="historyTitle">Chapter III</span>',
        event: function(){
            // halve the faith multiplier, but keep the current faith
            console.log("evento2")
        }
    },
    lvl60:{
        text:'NA',
        event: function(){
            // message: a new staff is found
        }
    },
    lvl80:{
        text:'NA',
        event: function(){
            // message: the staff breaks
        }
    },
    lvl90:{
        text:'<span class="titles" id="historyTitle">Chapter IV</span>',
        event: function(){
            // story text only
            console.log("evento2")
        }
    },
    lvl100:{
        text:'NA',
        event: function(){
            // sacredDamageMultiplier: a saved value that multiplies damage x1.5
            // loses faith with every kill: a flag ("inPecado", now state.player.inSin) checked in battle() when an enemy dies
            // message: he controls the sacred staff
        }
    },
    lvl110:{
        text:'<span class="titles" id="historyTitle">Chapter V</span>',
        event: function(){
            // sacred damage multiplier back to 1
            // remove the lose-faith flag ("inPecado" / inSin)
            console.log("evento2")
        }
    },
    lvl128:{
        text:'NA',
        event: function(){
            // a rune appears (new event with 4 steps)
            // 1 finds a RED rune
            // 2 tries to study it
            // 3 finds some writing
            // 4 believes it is a map
            // red rune achievement
        }
    },
    lvl129:{
        text:'NA',
        event: function(){
            // message: teleport to the volcano
            // teleport to the volcano
            // can't leave the volcano
            // self-revive in 5 seconds, shown in the console (e.g. a clock every 1.5 s that revives on the 5th tick)
            // refuses help: every divine touch prints a refusal
            // heals more
        }
    },
    lvl130:{
        text:'<span class="titles" id="historyTitle">Chapter VI</span>',
        event: function(){
            // self-revive time back to normal (even if unused for now)
            // unlock the other events
            // no longer dies: at 0 HP he teleports away and heals completely
            // total refusal, no help at all
            // inPecado = true (now state.player.inSin)
            // sacred damage x3
            console.log("evento2")
        }
    },
    lvl139:{
        text:'NA',
        event: function(){
            // message: teleport to the tower
            // teleport to the tower
            // can't leave the tower
            // slightly raise the boss chance; in addXP, when less than 25% is left to level up, make the boss certain
            // after level 139 the tower boss is no longer picked
        }
    }, 
    lvl140:{
        text:'<span class="titles" id="historyTitle">Chapter VII</span>',
        event: function(){
            // boss chance back to the initial value
            // unlock the other events
            // flag so no wizards appear among the enemies in the city and the tower
            console.log("evento2")
        }
    },
    lvl149:{
        text:'<span class="titles" id="historyTitle">Chapter VIII Part I</span>',
        event: function(){
            // travels to the tower
            // remove the flag that changes the city and tower enemies
            // flag that cancels addXP from every enemy
            // special npc: la_hechicera7 with several wizards behind her
            // curse spell on the wizard: he can't heal
            // allowHeal * 0 to remove the chance of healing
            // the lynching starts (flag): only battles and scene changes, no loot
            // count the lynching in the stats
            // on death, call the special chapter specialDeathLvl149
                // no skull: death pauses the game and loads the special chapter
            console.log("evento2")
        }
    },
    specialDeathLvl149:{
        text:'<span class="titles" id="historyTitle">Chapter VIII Part II</span>',
        event: function(){
            // npc: the two sacred ones
            // denegateDivineHelp = 0
            // unlock the other events
                // including entering altars
                    // while faith > 0, gains add nothing; each time he would gain faith, a message says he feels ignored (-FE)
                    // while faith < 0, gains add up
            // self-revive in 5 seconds, shown in the console (a clock every 1.5 s, revive on the 5th tick); messages say he knows he's abandoned and expects no help, but a divine touch can still revive him
            // level up to 150
            // achievement: lynched
            console.log("evento2")
        }
    },
    lvl160:{
        text:'<span class="titles" id="historyTitle">Chapter IX</span>',
        event: function(){
            // gains faith again while it is above 0
            console.log("evento2")
        }
    },
    lvl190:{
        text:'<span class="titles" id="historyTitle">Chapter X</span>',
        event: function(){
            // no longer dies: at 0 HP he teleports away and heals completely (src/rescuers.js, the Last Escape)
            // total refusal, no help (denegateDivineHelp): the lock below
            state.player.beliefLost = true;       // belief stops moving and he is an Atheist ("Lost"); the invisible hand still works, weaker
            console.log("evento2")
        }
    },
    lvl199:{
        text:'NA',
        event: function(){
            // teleport to Heidan
            // message: he goes to Heidan
            // can't leave Heidan
            console.log("evento2")
        }
    },
    lvl200:{
        text:'<span class="titles" id="historyTitle">Chapter XI</span>',
        event: function(){
            // sacred damage x3
            // no longer enters altars
            // remove the faith icon and values
            // the XP bar turns full and dark red
            // addXP stops working, nothing gives XP
            // new event: the healer appears
                // the healer has as much HP as the wizard
                // the healer's attacks between 0.5x and 1x the wizard's
            // the healer battle happens with some probability
            // if he kills the healer, the god descends and fights him
            console.log("evento2")
        }
    },
    specialEnd:{
        text:'<span class="titles" id="historyTitle">Epilogue</span>',
        event: function(){
            // pause: end of the game and final story
            // flag so after a reload nothing happens: only random scene changes
            // in the kill scroll, change the text and show a "Game Over" button
            console.log("evento2")
        }
    },
}


// The chapter whose text is being shown. Kept because the scroll may need to close first,
// and by then the wizard can already be a level higher (v1 read the new level and crashed).
let shownChapter;

// Chapters with text waiting for the scroll, oldest first; the first one is on screen (or opening).
// Two chapters close together (a level gained while a scroll is still closing, several levels at
// once) each get their own scroll instead of the second replacing the first.
const chapterQueue = [];

// A chapter was reached: run its event and, if it has text, show it in the scroll.
function openHistory(){
    const reached = chapter[`lvl${state.player.lvl}`];
    // run the chapter's event
    run.afterChapterExe = true;//activate post chapter event
    run.storyDream = "chapter";     // the next rest dreams of it (docs/plans/SLEEP.md)
    reached.event()

    // queue the scroll if the chapter has text; the game waits from now on (no event starts behind it)
    if (reached.text != "NA"){
        run.pause = true;
        chapterQueue.push(reached);
        if (chapterQueue.length == 1) showNextChapter();
    }
}

// Chapter I's scroll opens when Fork 1 is decided (src/mainQuest.js completeStep), not at a level: the text names his path. The game waits until it is closed.
function openChapterOne(){
    if (run.simulation) return;
    stats.count("story.chapterOne");
    run.storyDream = "chapter";
    run.pause = true;
    chapterQueue.push({ text: () => chapterOneText() });
    if (chapterQueue.length == 1) showNextChapter();
}

// Open the scroll for the first queued chapter, once the scene has loaded (the Prologue comes as
// the game starts), closing whatever scroll is open first.
function showNextChapter(){
    shownChapter = chapterQueue[0];
    whenSceneReady(() => {
        if (parseInt(el("scrollBackCenter").style.minHeight) > 0) {
            scrollClose()
            el("scrollBackCenter").addEventListener("transitionend", updateHistory);
        } else{
            updateHistory();
        }
    });
}

// The player closed a chapter scroll. Returns true when another chapter follows (its scroll opens
// next and the game keeps waiting), false when the queue is empty and the game can go on.
function chapterRead(){
    stats.count("story.chaptersRead");
    chapterQueue.shift();
    if (chapterQueue.length == 0) return false;
    showNextChapter();
    return true;
}

// Write the current chapter's text into the scroll once it has opened.
function updateHistory(){
   el("scrollBackCenter").removeEventListener("transitionend", updateHistory)
   el('innerTextScroll').innerHTML= typeof shownChapter.text == 'function' ? shownChapter.text() : shownChapter.text;
   el("innerTextScroll").style.display = "block";
   el("historyTitle").style.fontSize = `${ui.em * 2.5}px`;
   el("historyTitle").style.lineHeight = `${ui.em * 2.5}px`;
   scrollOpen("history");
}


// Clean up after a chapter's event when the next event starts (e.g. leave the altar after chapter II).
function afterChapter(){
    run.afterChapterExe = false;
    const lvl = state.player.lvl;
    switch(lvl){
        case 30:
        clearNPC();
        showStage();
        print(`${wizardName()} leaves the shrine and continues the journey`);
        break;       
        case 50:

    }
    
}

export {
    afterChapter,
    chapter,
    chapterRead,
    openChapterOne,
    openHistory,
};
