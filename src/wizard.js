// Wizard Idle v2 - The wizard's progression: levelling up, XP, gold, faith from gold, and trainable skills (statObj).
// Code from v1 (hand-written by Carlos Alonso Maya Lastra), split into modules in phase 3.

import { enemySprites, enemyTypes } from './data/enemies.js';
import { getRandomInt } from './utils.js';
import { config, RAREMULTIPLIER } from './config.js';
import { selfReliance } from './belief.js';
import { hardened } from './prayers.js';
import { milestone, ownPrayer } from './milestones.js';
import { state } from './state.js';
import { recordLevel, stats } from './stats.js';
import { fight, ui } from './runtime.js';
import { chapter, openHistory } from './story.js';
import { logro } from './achievements.js';
import { playSound } from './audio.js';
import { fx, drawWizard, printIn, updateHeading } from './ui/render.js';
const print = printIn('achievements');      // the console category (Settings: Text in the console)
import { art } from './media.js';
import { homeBuff } from './mainQuest.js';

    

//stat definition object
const statObj = {
    pAttack: {name:"attack chance", code:"pAttack"},
    fAttack: {name:"magic mastery", code:"fAttack"},
    pPolymorph: {name:"polymorph mastery", code:"pPolymorph"},
    fCritic: {name:"critical multiplier", code:"fCritic"},
    pCritic: {name:"critical chance", code:"pCritic"},
    pHeal: {name:"healing chance", code:"pHeal"},
    fHeal: {name:"restoration knowledge", code:"fHeal"},
    pStudy: {name:"intellect", code:"pStudy"},
    pBotin: {name:"avarice", code:"pBotin"},
    pChangeZone: {name:"wanderlust", code:"pChangeZone"},
    pFindCapel: {name:"devotion", code:"pFindCapel"},
    pFindMaterials: {name:"scavenger skills", code:"pFindMaterials"},
    pOfrenda: {name:"devotion to the tithe", code:"pOfrenda"},
    fOfrenda: {name:"generosity", code:"fOfrenda"},
    increase: function(stat,extra=1,value=0.001){
        if (!!stat.match(/^f/)){//if is a factor and not a probability modify 0.1 instead 0.001
            value = 0.1;
        }
        state.statBonus[stat] = (state.statBonus[stat] || 0) + value * extra
        return statObj[stat].name;
    },
    random: function(){
        // a random skill (v1 relied on increase/random being the last two keys)
        const skills = Object.keys(this).filter((key) => typeof this[key] === "object");
        return this[skills[Math.floor(Math.random() * skills.length)]].code;
    }
}


// XP, HP and attack for the wizard's current level (HP is filled up).
function setLevelValues() {
    state.player.xpNext = Math.pow(state.player.lvl, config.balance.rXP) * config.balance.factorHP;
    state.player.xpPast = Math.pow((state.player.lvl - 1), config.balance.rXP) * config.balance.factorHP;
    state.player.hpBase = state.player.xpNext * config.balance.rHP;
    state.player.hp = Math.floor(state.player.hpBase);
    state.player.enemyHpRange = state.player.hpBase * 1.2;
    state.player.enemyAttackRange = state.player.hpBase * 0.2;
    state.player.xpPerEnemy = ((Math.pow((state.player.lvl + 1), config.balance.rXP) * config.balance.factorHP) - state.player.xpNext) / config.balance.rEnemyXP;
    state.player.attack = state.player.hpBase * 0.2;
}

// Level up: achievements, age, new XP/HP/attack values, and the chapter for this level if any.
function levelUP() {
    state.player.lvl = state.player.lvl + 1
    if (state.player.lvl > 1){
        //achievement
        switch (state.player.lvl){
            case 2:
                logro.set(logro.logro_lvl2);
            break;
            case 140:
                logro.set(logro.logro_level140);
            break;
            case 200:
                logro.set(logro.logro_level200);
            break;
            default:
            playSound("lvlup");
            print(fx('Level',
                    `<img class='imgInConsoleSpecial' height='${ui.em}' src='${art('xp')}'> 
                    <b>${state.player.name} levels up</b>
                    <img class='imgInConsoleSpecial' height='${ui.em}' src='${art('xp')}'>`
                ));
        }
    //calculate age
        state.player.age = state.player.age + (state.player.xpNext * 0.0005)
    }



    setLevelValues();
    recordLevel();
    ownPrayer(!!chapter[`lvl${state.player.lvl}`]);      // a chapter this level: only its line is said (author, 2026-12-10: one console line per event)
    updateHeading();

    //call history if exists
    if(chapter[`lvl${state.player.lvl}`]){
        openHistory()      // (its milestone comes when its scroll is closed: src/story.js applyChapter)
    }else{//avoid change lvl skin automatically, for levels that needs some previous change (before get corruption staff, en 149, etc)
        drawWizard();
    }

    //multilevel control (not expected)
    if(state.player.xp >= state.player.xpNext){
        levelUP();
    };
   
}



// Gold from the fight just won (bosses and hydras pay more, rare enemies double).
function addGold(){
    let possibleGold;
    if (fight.bossCombat){
         possibleGold = state.player.hpBase * config.balance.rGold;
         state.player.lastBattleGold = getRandomInt(possibleGold,possibleGold * 2) + 1;
         state.player.gold = state.player.gold + (state.player.lastBattleGold * fight.bossGoldMultiplier);
         stats.add("gold.fromBosses", (state.player.lastBattleGold * (fight.bossGoldMultiplier)));
    }else if(fight.hydraCombat){
        possibleGold = state.player.hpBase * config.balance.rGold;
         state.player.lastBattleGold = getRandomInt(possibleGold,possibleGold * 2) + 1;
         state.player.gold = state.player.gold + (state.player.lastBattleGold * config.balance.hydraGold);
         stats.add("gold.fromBosses", (state.player.lastBattleGold * config.balance.hydraGold));
    }else{
        if (enemyTypes[fight.enemy].hasgold) {
         possibleGold = state.player.hpBase * config.balance.rGold * config.balance.enemyGoldMult;
         const goldcurrentBattle = (getRandomInt(possibleGold,possibleGold * 2) + 1) * (enemySprites[fight.enemyAndNumber].rare ? RAREMULTIPLIER : 1)
         state.player.lastBattleGold = goldcurrentBattle;
         state.player.gold = state.player.gold + goldcurrentBattle;
         stats.add("gold.fromEnemies", goldcurrentBattle);
         }else{
             //ToDo: add some material or resource
         }
    }
};


// Add XP (a multiple of the XP per enemy) and level up when it reaches the next level.
function addXP(specialMultiplier = 1){
    const xpGained = state.player.xpPerEnemy * specialMultiplier * (1 + selfReliance() * config.belief.selfXp + hardened() * config.prayer.hardenedXp + homeBuff('xp'));
    state.player.xp = (xpGained + state.player.xp);
    updateHeading();
    if(state.player.xp >= state.player.xpNext){
        levelUP();
    };
};

//////////////////////////////END MECHANISM REGION////////////////////////////////
//------------------------------------------------------------------------------//







///////////////////////////////////// 
//  ██████╗ █████╗ ██╗      ██████╗//
// ██╔════╝██╔══██╗██║     ██╔════╝//
// ██║     ███████║██║     ██║     //
// ██║     ██╔══██║██║     ██║     //
// ╚██████╗██║  ██║███████╗╚██████╗//
//  ╚═════╝╚═╝  ╚═╝╚══════╝ ╚═════╝//
/////////////////////////////////////
//Calcs 


// A random amount of faith for one action, scaled to the wizard's level.
function calculateFe(){
    const f = config.faith, base = f.refHp * Math.pow(Math.max(1, state.player.hpBase) / f.refHp, f.feExp) * config.balance.rGold;       // feExp 1: grows with his HP (as it always did); 0: the same prayer at every level
    return (getRandomInt(base, base * 5));
}

export {
    addGold,
    addXP,
    calculateFe,
    levelUP,
    setLevelValues,
    statObj,
};
