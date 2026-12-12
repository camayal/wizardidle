// Wizard Idle v2 - The story: chapters unlocked by level, the history scroll and the events that follow a chapter.
// Code from v1 (hand-written by Carlos Alonso Maya Lastra), split into modules in phase 3.

import { getRandomInt } from './utils.js';
import { state, world, saveGame } from './state.js';
import { zones } from './data/zones.js';
import { CHAPTER_TEXTS } from './data/chapterTexts.js';
import { markup } from './ui/text.js';
import { stats } from './stats.js';
import { run, ui } from './runtime.js';
import { playSound } from './audio.js';
import { clearNPC, drawWizard, loadBackground, loadNPC, printIn, showStage, wizardName, whenSceneReady } from './ui/render.js';
const print = printIn('journey');      // the console category (Settings: Text in the console)
import { counterText, scrollClose, scrollOpen } from './ui/scrolls.js';
import { el } from './ui/dom.js';
import { beliefLevel } from './belief.js';
import { milestone } from './milestones.js';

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
// Chapter I (docs/STORY.md): <place> by where he stands, <faith> by his belief. <echo> (a repeated loop) waits for the loops.
const PLACE = { open: ['la_Pradera'], wild: ['el_Bosque', 'el_Pantano'], cold: ['la_Tundra'], hot: ['el_Desierto', 'las_Dunas'], deep: ['la_Mina', 'la_Cueva', 'la_Gruta'], walls: ['la_Ciudad', 'el_Poblado', 'el_Castillo', 'la_Torre'] };
const FAITH_LABEL = { devout: 'Devout', believer: 'Believer', doubter: 'Doubter', atheist: 'Atheist' };

// The scroll text of a chapter (src/data/chapterTexts.js): the title, then the paragraphs with their slots filled from where he stands (place), his belief
// (faith) and whether the world has been erased before (echo), and {name}, {zone}, {loop}... from the game.
function chapterHtml(key) {
    const c = CHAPTER_TEXTS[key];
    if (!c) return '';
    const kind = Object.keys(PLACE).find((k) => PLACE[k].includes(state.zone.current)) || 'open';
    const echo = world.erasures && world.erasures.length > 0;
    const pick = { place: kind, faith: FAITH_LABEL[beliefLevel()] || 'Believer', echo: echo ? 'echo' : 'normal' };
    const zone = zones[state.zone.current];
    const shrine = zones[state.story && state.story.shrineZone];
    const fill = (t) => t.replace(/⟨(\w+)⟩/g, (whole, k) => {
        const variants = c.slots && c.slots[k];
        const found = variants && variants.find(([label]) => label == pick[k]);
        return found ? found[1] : '';
    });
    const head = `<span class="titles" id="historyTitle">${c.title}</span>${c.sub ? `~~${c.sub.toUpperCase()}~~` : ''}<br><br>`;      // a blank line under the subheading (author, 2026-12-10)
    const name = wizardName();
    return markup(head + c.paras.map(fill).join('<br><br>') + '<br>', {
        name, zone: zone ? zone.name : state.zone.current, shrineZone: shrine ? shrine.name : (zone ? zone.name : ''),
        staffName: world.staffName || 'Orrovan', loop: world.loop || 2, reversedName: name.split('').reverse().join('') });
}

const chapter = {
    lvl1:{
        text: () => chapterHtml(world.erasures && world.erasures.length ? 'prologueEcho' : 'prologue'),
        event: function(){
            // story text only, no event
        }
    },
    lvl50:{
        text: () => chapterHtml('ch3'),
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
        text: () => chapterHtml('ch4'),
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
        text: () => chapterHtml('ch5'),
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
        text: () => chapterHtml('ch6'),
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
        text: () => chapterHtml('ch7'),
        event: function(){
            // boss chance back to the initial value
            // unlock the other events
            // flag so no wizards appear among the enemies in the city and the tower
            console.log("evento2")
        }
    },
    lvl149:{
        text: () => chapterHtml('ch8a'),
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
        text: () => chapterHtml('ch8b'),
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
        text: () => chapterHtml('ch9'),
        event: function(){
            // gains faith again while it is above 0
            console.log("evento2")
        }
    },
    lvl190:{
        text: () => chapterHtml('ch10'),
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
        text: () => chapterHtml('ch11'),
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

// A chapter is not his until the player closes its scroll (author, 2026-12-10): reaching it only queues the scroll; its event, its milestone and its
// gifts come in chapterRead. The queue is kept in the save (state.scrollsPending, by key): a game closed with a scroll open shows it again on the
// next start (resumeScrolls), again and again until its X is pressed. Keys: 'lvl<N>' (a level's chapter) or a CHAPTER_TEXTS key ('ch1', 'ch2').
const pending = () => state.scrollsPending || (state.scrollsPending = []);
const entryOf = (key) => key.startsWith('lvl') ? { key, text: chapter[key] && chapter[key].text } : { key, text: () => chapterHtml(key) };
function queueScroll(key) {
    if (run.simulation) return applyChapter(key);       // nobody reads in a simulation: the chapter is his at once
    run.pause = true;       // the game waits from now on (no event starts behind it)
    pending().push(key);
    saveGame();      // kept at once: a tab closed now still owes this scroll
    chapterQueue.push(entryOf(key));
    if (chapterQueue.length == 1) showNextChapter();
}
// What a chapter gives once it is read: the level chapter's event and the god's milestone; Chapter II's crosier.
function applyChapter(key) {
    run.storyDream = "chapter";     // the next rest dreams of it (docs/plans/SLEEP.md)
    if (key.startsWith('lvl')) {
        const reached = chapter[key];
        milestone("chapter");
        run.afterChapterExe = true;//activate post chapter event
        if (reached) reached.event();
    } else if (key == 'ch2') {
        state.player.faithMultiplier = 2;
        const gifts = Number(counterText("god.touches")) + Number(counterText("god.heals")) + Number(counterText("god.hits"));
        const text = gifts > 200 ? "decides to devote himself to you, to repay all your help" : "decides to devote himself to you, hoping for more of your attention";
        print(`${wizardName()} ${text}, and receives a divine crosier`);
    }
}

// A chapter was reached (wizard.js levelUP): a chapter with text waits for its scroll; one without ('NA') is his at once.
function openHistory(){
    const key = `lvl${state.player.lvl}`;
    if (chapter[key].text == "NA") return applyChapter(key);
    queueScroll(key);
}

// A chapter's scroll is open or waiting: story events (the lost caravaner) hold back until it is closed.
const chapterOpen = () => chapterQueue.length > 0;

// Chapter I's scroll opens when Fork 1 is decided (src/mainQuest.js completeStep), not at a level: the text names his path.
function openChapterOne(){
    stats.count("story.chapterOne");
    queueScroll('ch1');
}

// Chapter II's scroll opens when he kneels at his forgotten shrine and ends the step 'devotion' (src/mainQuest.js completeStep, events.js forgottenShrine), not at a level.
function openChapterTwo() {
    stats.count("story.chapterTwo");
    queueScroll('ch2');
}

// The game starts (game.js start): scrolls left unread when the game was closed come back, oldest first.
function resumeScrolls() {
    if (chapterQueue.length || !pending().length) return;
    state.scrollsPending = pending().filter((k) => !k.startsWith('lvl') || (chapter[k] && chapter[k].text != "NA"));
    if (!pending().length) return;
    run.pause = true;
    chapterQueue.push(...pending().map(entryOf));
    showNextChapter();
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
    const done = chapterQueue.shift();
    if (done && done.key) { const i = pending().indexOf(done.key); if (i >= 0) pending().splice(i, 1); applyChapter(done.key); saveGame(); }      // read: now the chapter is his
    if (chapterQueue.length == 0) return false;
    showNextChapter();
    return true;
}

// Every chapter scroll he was shown, in the order they came, with its text exactly as it was shown the first time
// (author, 2026-12-11: a reread has no variations). A scroll shown again after a reload reads the kept copy too.
function keepChapter(entry) {
    const book = state.chapterBook || (state.chapterBook = []);
    const kept = entry.key && book.find((b) => b.key == entry.key);
    if (kept) return kept;
    const html = typeof entry.text == 'function' ? entry.text() : entry.text;
    const page = { key: entry.key, title: (/id="historyTitle">([^<]*)</.exec(html) || [])[1] || 'Chapter', html };
    if (entry.key) { book.push(page); saveGame(); }
    return page;
}

// The Chapters page (the Journal scroll's third ribbon): the title of every chapter he was shown; a tap opens its
// text under it (ui.chapterShown), a second tap folds it.
function chaptersPageHtml() {
    const book = state.chapterBook || [];
    const rows = book.map((b) => `<span class='subtitles chapterPick' data-chapter='${b.key}' style='display:block;text-align:center;cursor:pointer'>${b.title}</span>` +
        (b.key == ui.chapterShown ? `<div class='chapterText'>${b.html.replace(/<span class="titles" id="historyTitle">[^<]*<\/span>/, '')}</div><br>` : '')).join('');
    return `<div id='chapters'><span class='titles' id='titleChapters'>Chapters</span><br>${rows || '<p>No chapter yet</p>'}</div>`;
}

// A chapter's title on the Chapters page was tapped.
function pickChapter(key) {
    if (ui.chapterShown == key) { ui.chapterShown = null; return; }
    ui.chapterShown = key;
    stats.count("story.chaptersReread");
}

// Write the current chapter's text into the scroll once it has opened.
function updateHistory(){
   el("scrollBackCenter").removeEventListener("transitionend", updateHistory)
   el('innerTextScroll').innerHTML = keepChapter(shownChapter).html;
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
        case 50:

    }
    
}

export {
    resumeScrolls,
    chapterOpen,
    afterChapter,
    chapter,
    chapterHtml,
    chapterRead,
    chaptersPageHtml,
    pickChapter,
    openChapterOne,
    openChapterTwo,
    openHistory,
};
