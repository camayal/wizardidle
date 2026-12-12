// Wizard Idle v2 - Battles: choosing the enemy (normal, boss or hydra), each round of a fight, the wizard's attacks and
// heals, polymorph, and the random names enemies get.
// Code from v1 (hand-written by Carlos Alonso Maya Lastra), split into modules in phase 3.

import { enemySprites, enemyTypes } from './data/enemies.js';
import { bossesOf, zones } from './data/zones.js';
import { npcSpells, spells } from './data/spells.js';
import { onKill, onFall, secret as questSecret, spareChance } from './quests.js';
import { breakEtymos, etymosBroken, FRAGMENT_LINE, fragmentKilled, isFragment, pickFragment } from './fragments.js';
import { isSpectrum, pickSpectrum, reachableBosses, spectrumKilled, spectrumSeen } from './spectra.js';
import { capitalize, getRandomInt, pickRandomItem, roundNumbertoLetter, YesOrNot } from './utils.js';
import { config, RAREMULTIPLIER, selfrevivetime } from './config.js';
import { saveGame, stat, state, world } from './state.js';
import { stats } from './stats.js';
import { fight, run, ui } from './runtime.js';
import * as loop from './loop.js';
import { endEvent, event, nextEvent, startEvent } from './events.js';
import { addGold, addXP, calculateFe } from './wizard.js';
import { logro } from './achievements.js';
import { GRUAIMIN, biteCount, gruaiminDown, gruaiminRoams, gruaiminWon } from './gruaimin.js';
import { getSpell, spell } from './spells.js';
import { playSound } from './audio.js';
import { fx, animateNPC, clearNPC, drawWizard, loadNPC, npcCanvas, pjCanvas, playHydraGrow, playWizardAnim, printIn, updateHeading, updateHeartNPC, wizardName } from './ui/render.js';
const print = printIn('fight');      // the console category (Settings: Text in the console)
import { enemyMove, playEnemyMove } from './ui/enemyMoves.js';
import { mutedLanding } from './data/bossAttacks.js';
import { hasBossAttacks, playBossAttack, playHydraAttack, startHydraIdle } from './ui/bossAttacks.js';
import { playAura, playBreak, playEntrance, playLeave, preloadBreak } from './ui/entrances.js';
import { applyBossEffect, attackPrevented, bossAttackFor, resetBossEffects, startOfTurn } from './bossEffects.js';
import { beliefMoment, isAtheist, isDoubting, selfReliance } from './belief.js';
import { art } from './media.js';
import { faithChange } from './faith.js';
import { grazeHit } from './hand.js';
import { clearMiracles, providenceHit, sanctuaryAbsorb } from './miracles_spells.js';
import { fixesCloseCall, fixesFightEnd, fixesFightReset, fixesWatchHp } from './fixes.js';
import { milestone } from './milestones.js';
import { cleanseTaint, isTainted, taintedEnemy, taintWizard } from './taint.js';
import { relicFromBoss } from './relics.js';
import { carryAway, pickRescuer, rescueScene, CARAVAN_HEALER } from './rescuers.js';
import { mainStep, quickRevive, flag, setFlag, zoneHardness, homeBuff, mainFall, defenceFallPlan, useDefenceHealer, failDefence, homeRevive } from './mainQuest.js';
import { clearPrayer, despairCheck, hardened } from './prayers.js';



// One step of the current fight, run by the event clock. The first step announces the
// fight; every later step the wizard heals or attacks, then the fight may end.
function battle() {
    run.multipleEventsCounter += 1;
    if (run.multipleEventsCounter == 1) {
        announceBattle();
    } else if (Math.round(fight.enemyHP) <= 0) {
        enemyFalls();               // the god's touch killed it between two steps
    } else {
        if (startOfTurn()) {
            enemyAttack();          // he is stone: the boss hits freely
        } else if (YesOrNot(stat("pHeal"), 0) && state.player.hp < state.player.hpBase) {
            healEV();
        } else {
            attackEV();
        }
        if (Math.round(fight.enemyHP) <= 0) enemyFalls();
        if (Math.round(state.player.hp) <= 0) wizardFalls();
    }
    updateHeading();
}

// First message of a fight.
function announceBattle() {
    if (state.quest && state.quest.kind === 'escort') { stats.count('quest.escort.fled'); drawWizard(); }      // the traveller hides until it is over (ui/render.js drawEscort)
    const hp = ` (${ui.heartIcon}${roundNumbertoLetter(fight.enemyHP)})`;
    if (fight.bossCombat) {
        print(`${fight.enemyName} unleashes its power and attacks!${hp}`, true);
    } else if (fight.hydraCombat) {
        print(`${fight.enemyName} unleashes all its fury and attacks brutally!${hp}`, true);
    } else {
        print(fight.enemyName + pickRandomItem(" backs away, looks scared, charges, shouts, raises its guard") + hp, true);
    }
}

// The enemy reached 0 HP: a hydra grows another head (up to the zone's maximum), anything
// else is defeated.
function enemyFalls() {
    if (fight.hydraCombat && (state.hydraHeads[fight.hydra] + 1) <= Number(zones[state.zone.current].headsMax)) {
        state.hydraHeads[fight.hydra] = state.hydraHeads[fight.hydra] + 1;
        stats.max(`hydra.maxHeads.${fight.hydra}`, state.hydraHeads[fight.hydra]);   // for the bestiary picture
        stats.count("kill.hydraHeads");
        getHydra();
    } else if (fight.enemy == "midas" && state.player.lvl < MIDAS_FALLS_AT) {
        midasEscapes();
    } else if (enemyTypes[fight.enemy]?.spareable && !fight.bossCombat && Math.random() < spareChance()) {
        enemySpared();
    } else {
        if (fight.enemy == "midas") { setFlag("midasDead"); stats.first("story.midasDead"); }      // the main quest and the Tower's locks read it (src/mainQuest.js)
        defeatEnemy();
    }
}

// The wizard lets a spareable enemy go (Q12): no kill, no XP, no drop; the fight ends and the road goes on. Never the god's doing.
function enemySpared() {
    endEvent();
    print(`<i>${wizardName()} lowers his staff. ${fight.enemyName} stares at him, then runs.</i>`);
    stats.count("combat.spared");
    stats.count(`combat.spared.${fight.enemy}`);
    clearNPC();
    clearFight();
    nextEvent();
}

// Midas does not die before the story (chapter VII, level 140; author, 2026-11-29): at the final blow he teleports out and the fight ends
// as a win without the hoard (only the XP of a boss). He is the world's ruler: killing him in a plain battle would not be epic.
const MIDAS_FALLS_AT = 140;
function midasEscapes() {
    endEvent();
    print(fx('Whisper', `${fight.enemyName} flickers, laughs and says "Not this time. We will meet again." Then he teleports away in a rain of gold light`));
    stats.count("kill.midasEscaped");
    addXP(4);
    const npc = state.npc || fight.enemy;
    playAura(npc, "anim_midas_aura_a", 6, 150, () => playLeave(npc, () => {      // a golden aura grows around him, then he goes back through his portal
        clearNPC();
        clearFight();
        nextEvent();
    }));
}

// The fight is won: counters and achievements, faith, loot and XP, then back to the road.
function defeatEnemy() {
    const rounds = run.multipleEventsCounter - 1;      // before endEvent starts the count again
    endEvent();
    // belief: a close call he came through on his own
    fixesFightEnd(true);        // the belief fixes (src/fixes.js), all off by default
    if (!fight.godHelped && state.player.hp < state.player.hpBase * config.belief.closeCallLine) { fixesCloseCall(); milestone("closeCall"); }
    if (fight.enemy == "el_capricor") {
        // another wizard already killed "the last" one: it came back, and died again
        const again = world.cemetery.some((dead) => dead.achievements?.logro_ultimocapricor);
        logro.set(logro.logro_ultimocapricor);
        if (again) logro.set(logro.logro_capricorreturns);
        zones.el_Bosque.enemies = "el_Elfo,Animalejo,el_Ent,el_Herbo,la_Amazona";
    }
    fight.polymorphed = false;
    if (fight.bossCombat) {
        stats.count("kill.bosses", 1, { world: true });
        stats.count(`kill.boss.${fight.enemy}`);
        if (fight.enemy === 'etymos' && breakEtymos()) playBreak(() => print(`<i>${FRAGMENT_LINE}</i>`));       // the prison breaks: the strip plays, then the line (src/ui/entrances.js playBreak)
        stats.first("first.bossKill");
        milestone("boss");
        cleanseTaint("boss");
        logro.set(logro.logro_primerbossderrotado);
        if (fight.enemy === LIBRARY_BOSS) logro.set(logro.logro_mora);
    } else if (fight.hydraCombat) {
        stats.count("kill.hydras", 1, { world: true });
        stats.count(`kill.hydra.${fight.hydra}`);
        stats.first("first.hydraKill");
        delete state.hydraHeads[fight.hydra];
        delete state.hydraHealth[fight.hydra];
    } else if (enemySprites[fight.enemyAndNumber].rare) {
        if (isSpectrum(fight.enemyAndNumber) && spectrumKilled(fight.enemyAndNumber)) {
            print(`<i>The last colour falls. Above the Tundra the Rainbow stirs, calling its colours back</i>`);
            logro.set(logro.logro_spectra);
            run.forceOnce = 1;              // the next event is the Rainbow itself, arriving by the fusion (ui/entrances.js)
            run.forceBoss = "rainbow";
        }
        if (isFragment(fight.enemyAndNumber) && fragmentKilled(fight.enemyAndNumber)) print(`<i>The last fragment falls. Nothing of Etymos is left to hold anything.</i>`);
        stats.count("kill.rare", 1, { world: true });
        stats.count(`kill.sprite.${fight.enemyAndNumber}`);
        stats.first("first.rareKill");
    } else {
        stats.count("kill.enemies", 1, { world: true });
        stats.count(`kill.sprite.${fight.enemyAndNumber}`);
    }
    // humanoids count for the staff's rampage (MAIN_QUEST decisions 18 and 26), except in Heidan and Dueñon
    if (enemyTypes[fight.enemy]?.citizen) stats.count("kill.citizens");
    if (enemyTypes[fight.enemy]?.humanoid && state.zone.current !== "el_Heidan" && state.zone.current !== "el_Duenon") stats.count("kill.humanoids");
    stats.count("combat.combo");
    updateLongestCombo();
    recordWin(rounds);
    clearNPC();

    // faith: cleansing a corrupted enemy gains faith; while in sin every kill costs faith
    let faithText;
    if (!fight.bossCombat && !fight.hydraCombat) {
        if (enemySprites[fight.enemyAndNumber].corrupted && isTainted()) {
            stats.count("taint.corruptedKilled");       // no faith while tainted: the taint cannot be farmed
            faithText = "";
        } else if (enemySprites[fight.enemyAndNumber].corrupted && !state.player.inSin) {
            run.feGanada = calculateFe() * 5;
            run.feGanada = faithChange(run.feGanada * state.player.faithMultiplier, "cleanse");
            faithText = `, also gained ${ui.spiritIcon} ${roundNumbertoLetter(run.feGanada)} by corruption eradication`;
        } else {
            faithText = "";
        }
    }
    if (state.player.inSin) {
        const faithLost = -faithChange(-calculateFe(), "sin");
        faithText = `, and reduce the faith ${ui.spiritIcon} -${roundNumbertoLetter(faithLost)}`;
    }

    victoryRewards(faithText);
    rivalFaith();
    if (fight.bossCombat) relicFromBoss();
    onKill(fight.bossCombat ? fight.enemy : fight.enemyAndNumber, fight.bossCombat);     // a wanted quest (src/quests.js); after the reward line so the prints keep their order
    const pack = fight.enemy === "gruaimin";        // the others scatter before the road goes on (src/gruaimin.js)
    clearFight();
    if (pack && !run.crossFightDone) return gruaiminDown(nextEvent);
    if (run.crossFightDone) {                  // a fight on a crossing (travel.js): the walk goes on
        const resume = run.crossFightDone;
        stats.count("travel.crossingWon");
        run.crossFightDone = null;
        resume();
    } else nextEvent();
}

// A normal fight of the zone he is entering, in the middle of a crossing (travel.js): no boss, hydra or spectrum.
// When it is won, `resume` goes on with the walk; if he falls, the crossing is given up (wizardFalls).
export function startCrossingFight(resume) {
    run.crossFightDone = resume;
    getEnemy(true);
}

// How the fight was won: rounds, damage taken, how close it was, with or without the god.
function recordWin(rounds) {
    stats.count("combat.won");
    stats.count(fight.godHelped ? "combat.wonWithGod" : "combat.wonAlone");
    stats.max("combat.longestFight", rounds);
    if (!fight.damageTaken) stats.count("combat.flawless");
    if (fight.polymorphed) stats.count("kill.polymorphed");
    stats.min("combat.closestCallPct", Math.round(100 * Math.max(0, state.player.hp) / state.player.hpBase));
}

// What beat the wizard: a boss, a hydra or the sprite (empty if it fell in the same round).
function recordFall() {
    const by = fight.bossCombat ? fight.enemy : fight.hydraCombat ? fight.hydra : fight.enemyAndNumber;
    if (by) stats.count(`death.by.${by}`);
    if (fight.bossCombat) stats.count("death.byBoss");
    else if (fight.hydraCombat) stats.count("death.byHydra");
    if (fight.polymorphed) stats.count(`death.byPolymorphed.${fight.polymorphedAnimal}`);
    stats.count(`death.zone.${state.zone.current}`);
    stats.count(`death.level.${Math.floor(state.player.lvl / 10) * 10}`);
}

// Gold (if the enemy carries any) and XP for a won fight, with the victory message.
// A rare or a boss is a follower of another god (author, 2026-12-09): beating one gives a little faith (config.faith.rareFe / bossFe, in prayers' worth).
// Not while in sin, and a corrupted rare that already gave the cleansing faith gives none twice.
function rivalFaith() {
    if (fight.hydraCombat || state.player.inSin) return;
    const sprite = enemySprites[fight.enemyAndNumber];
    if (!fight.bossCombat && !(sprite && sprite.rare)) return;
    if (!fight.bossCombat && sprite.corrupted) return;
    const gained = faithChange(calculateFe() * (fight.bossCombat ? config.faith.bossFe : config.faith.rareFe) * state.player.faithMultiplier, "rival");
    if (gained > 0) print(`<i>${fight.bossCombat ? 'A rival god loses its champion' : 'A rival god loses a follower'}: ${ui.spiritIcon} +${roundNumbertoLetter(gained)}</i>`);
}
function victoryRewards(faithText) {
    if (enemyTypes[fight.enemy].hasgold) {
        playSound("coins");
        addGold();
        if (fight.bossCombat) {
            addXP(4);
            print(fx('Loot', `${fight.enemyName} was defeated, leaving a great hoard ${ui.goldIcon}${roundNumbertoLetter(state.player.lastBattleGold * fight.bossGoldMultiplier)}`));
        } else if (fight.hydraCombat) {
            addXP(Number(zones[state.zone.current].hidrasXPMultiplier));
            print(fx('Loot', `${fight.enemyName} was defeated, leaving a treasure ${ui.goldIcon}${roundNumbertoLetter(state.player.lastBattleGold * 15)}`));
        } else {
            addXP(enemySprites[fight.enemyAndNumber].rare ? RAREMULTIPLIER : 1.5);
            print(fx('Loot', `${fight.enemyName} was defeated and looted ${ui.goldIcon}${roundNumbertoLetter(state.player.lastBattleGold)}${faithText}`));
        }
    } else if (fight.bossCombat) {
        addXP(4);
        print(`${fight.enemyName} was defeated`);
    } else if (fight.hydraCombat) {
        addXP(Number(zones[state.zone.current].hidrasXPMultiplier));
        print(`${fight.enemyName} was defeated`);
    } else {
        addXP(enemySprites[fight.enemyAndNumber].rare ? RAREMULTIPLIER : 1.5);
        print(`${fight.enemyName} was defeated${faithText}`);
    }
}

// The wizard reached 0 HP: achievements, combo reset, maybe lose gold, then wait for a
// divine touch or the self-revive.
function wizardFalls() {
    endEvent();
    if (run.crossFightDone) { stats.count("travel.crossingLost"); run.crossFightDone = null; if (run.crossFightAbort) run.crossFightAbort(); }     // the crossing is given up where he fell
    // If the enemy fell in this same round, its death above already restarted the
    // event picker: stop it until the wizard is revived.
    loop.stop("master");
    if (fight.polymorphed) {
        if (fight.polymorphedAnimal == "gallina") logro.set(logro.logro_killedbychicken);
        if (fight.polymorphedAnimal == "oveja") logro.set(logro.logro_killedbysheep);
    }
    if (fight.bossCombat) logro.set(logro.logro_primeraderrotaporboss);
    recordFall();
    fixesFightEnd(false);
    fight.polymorphed = false;
    updateLongestCombo();
    stats.reset("combat.combo");
    stats.count("death.falls", 1, { world: true });
    mainFall();         // the Prologue counts his falls
    stats.first("first.fall");
    playSound(`hurt${getRandomInt(1, 6)}`);
    fight.pjDead = true;
    run.storyDream = "fall";        // the next rest dreams of it (docs/plans/SLEEP.md)
    playWizardAnim("fall_sit");     // he sinks down; then the fallen pose with the skull above
    let lootedText = "";
    // v1 crashed here ("acá hay un BUG") when the enemy had fallen in the same round:
    // fight.enemy was already empty. A fallen enemy can't take the wizard's gold.
    if (state.player.gold > 0 && fight.enemy && enemyTypes[fight.enemy].hasgold) {
        const goldLooted = getRandomInt(state.player.lastBattleGold, state.player.lastBattleGold * 2);
        state.player.gold = state.player.gold - goldLooted;
        lootedText = ` and loses some gold (${ui.goldIcon}-${roundNumbertoLetter(goldLooted)})`;
        stats.add("gold.lostInBattle", goldLooted);
    }
    print(fx('Bad', `${wizardName()} has fallen in battle${lootedText}`));
    if (fight.hydraCombat && fight.enemyHP > 0) {       // the hydra keeps its wounds for next time
        state.hydraHealth[fight.hydra] = Math.min(1, fight.enemyHP / fight.enemyHPbase);
    }
    if (fight.enemy === "gruaimin") gruaiminWon(!!fight.struck);      // (the Ouch achievement: he never hit it)
    if (fight.enemy || fight.enemyAndNumber) onFall(fight.bossCombat ? fight.enemy : fight.enemyAndNumber, fight.bossCombat);     // a wanted quest is lost (src/quests.js)
    const winner = state.npc;       // empty if it fell in the same round
    clearFight();
    playLeave(winner);              // it leaves its own way in, backwards (ui/entrances.js)
    scheduleSelfRevive();
}

// If nobody revives him, the wizard gets up by himself after selfrevivetime, losing faith.
function scheduleSelfRevive() {
    // a loop clock that runs once (v1: a setTimeout), so the simulation's clock drives it too
    fight.autorevive = true;
    const plan = defenceFallPlan();      // the camp is under attack (Chapter I, Path A): a caravan healer once per wave, else the camp is lost when he rises
    let rescuer = plan === 'healer' ? { ...CARAVAN_HEALER } : plan === 'lost' ? null : pickRescuer();       // null: he gets up alone
    loop.every("selfRevive", function () {
        loop.stop("selfRevive");
        run.previousEvent = "autorevive";
        fight.autorevive = "";
        if (plan === 'healer') useDefenceHealer();
        if (plan === 'lost') { failDefence(); rescuer = pickRescuer(); }       // nobody lifted him and the wave's healer is spent: the camp falls, he takes Path B
        run.fallBy = rescuer ? "rescuer" : "alone";
        run.disablePjBtn = true;      // somebody else is reviving him: the god's touch on the wizard waits until it is over (finish)
        if (!rescuer || (rescuer.who != "escorted" && rescuer.who != "healer")) beliefMoment(isDoubting() ? "roseAloneDoubting" : "roseAlone");      // he got up without the god (not when the escorted stranger helped him: he thinks it was the stranger, author 2026-12-09)
        const faithLost = isDoubting() ? 0 : state.player.hpBase * 1.2454654 * config.milestone.driftOnShrineSkipShare * (rescuer ? rescuer.share : 1);       // softer drain
        const taken = -faithChange(-faithLost, "gotUpAlone");       // what it really cost: faith can't go below 0
        const cost = taken > 0 ? ` (${ui.spiritIcon}-${roundNumbertoLetter(taken)})` : "";
        print(fx('Bad', rescuer ? `${rescuer.text}${cost}` : `${wizardName()} gets up on his own, but feels abandoned by you${cost}`));
        const rise = () => {
            fight.pjDead = false;
            if (rescuer) state.player.hp = Math.max(state.player.hp, state.player.hpBase * rescuer.hp);       // a rescuer heals him; getting up alone does not
            if (rescuer && rescuer.carry) carryAway();       // the caravan moves him on
            if (rescuer && rescuer.who == "digger") taintWizard();       // the gravedigger raises him tainted (src/taint.js)
            drawWizard();
        };
        const finish = () => {
            run.disablePjBtn = false;
            stats.count("death.selfRevive");
            stats.count(rescuer ? `revive.by.${rescuer.who}` : "revive.alone");
            playSound("heal");
            updateHeading();
            nextEvent();
        };
        const caravanQuest = ['reunite', 'defend'].includes((mainStep() || {}).id);      // Chapter I, the caravan's quests: no fade and no dream, he just stands up and carries on
        if (rescuer && !caravanQuest) rescueScene(rescuer, rise, finish);     // fade, the dream, and he wakes beside the rescuer
        else { rise(); finish(); }
    }, reviveWait());
}

// How long he lies there: quick in Chapter I's caravan and gathering steps, else the Atheist's or the usual wait, halved in the land of his home (caravan or hut).
function reviveWait() {
    if (quickRevive()) return config.rescuer.quickMs;
    const ms = isAtheist() ? config.rescuer.atheistMs : selfrevivetime;
    if (!homeRevive()) return ms;
    stats.count("revive.nearHome");
    return ms * config.rescuer.homeShare;
}

// Keep the longest streak of fights won in a row.
function updateLongestCombo() {
    stats.max("combat.longestCombo", stats.get("combat.combo"));
}

// Forget the enemy once a fight is over (won or lost).
function clearFight() {
    resetBossEffects();
    if (state.meta) state.meta.bossLock = false;
    fight.healedFrom = 0;
    fight.godHelped = false;
    fight.handGraze = false;
    fixesFightReset();
    clearMiracles();
    clearPrayer();
    fight.damageTaken = 0;
    fight.struck = false;
    fight.bites = 0;
    fight.enemy = "";
    fight.enemyAndNumber = "";
    state.npc = "";
    fight.bossMultiplier = 1;
    fight.bossGoldMultiplier = 1;
}


// Start a fight: a hydra (where the hydra mystery is solved), otherwise a normal enemy or a boss.
function enemyEV(){
    if (run.forceBoss) {//a boss is asked for (the Rainbow after the last spectrum, the dev tools)
        getEnemy();
    }else if ((YesOrNot(config.balance.pGetGuardian,0)) && (state.player.lvl > 190)){//get guardian
        // guardians in all the places: never written in v1, where this branch did nothing and
        // the game stopped until a reload. Until the story adds them, a normal fight.
        getEnemy();
    }else if ((YesOrNot(config.balance.pGetHydra,0)) && (state.hydraMysteryResolved)){//get hydra
    //hydra in some localities
        if(state.zone.current == "el_Pantano" || state.zone.current == "las_Dunas" || state.zone.current == "la_Tundra"){
            getHydra(true);
        }else{
            getEnemy();
        }
    }else{// call other enemies, here is included boss
        getEnemy();
    }
}


// Creatures that get no personal name ("A slime", not "Zubruwi the slime").
const NAMELESS = ["baba", "el_esqueleto", "animalejo", "polipoide", "momia", "bicho", "el_caos", "gruaimin"];

// Pick the opponent for the current zone (sometimes the zone boss), draw it, name it and start the battle.
function getEnemy(plain = false) {      // plain: a normal enemy only (a fight on a crossing): no boss, spectrum or hydra
    fight.bossCombat = false;
    fight.hydraCombat = false;
    const spectrum = plain || run.forceEnemy || run.forceBoss ? "" : pickSpectrum() || pickFragment();     // a secret spectrum of the Tundra (src/spectra.js) or a fragment of Etymos (src/fragments.js)
    if (spectrum) run.forceEnemy = spectrum;
    if (!plain && !spectrum && !run.forceEnemy && !run.forceBoss && libraryBoss()) run.forceBoss = LIBRARY_BOSS;
    if (!plain && !spectrum && !run.forceEnemy && !run.forceBoss && gruaiminRoams()) run.forceEnemy = GRUAIMIN;      // Path B: one of the scattered gruaimins (src/gruaimin.js)
    if (!plain && !spectrum && !(run.forceEnemy && !run.forceBoss) && (run.forceBoss || (YesOrNot(config.balance.pGetBoss, 0) && bossPool().length))) {
        setUpBoss();
    } else {
        setUpEnemy();
    }
    let startBattleText = `enters ${run.previousEvent == "enemy" ? "another" : "a"} battle!,finds ${run.previousEvent == "enemy" ? "another" : "an"} enemy!,starts ${run.previousEvent == "enemy" ? "another" : "a"} fight!`;
    if (fight.bossCombat) {
        // v1 overwrote previousEvent before reading it here, so this always said "a Boss"
        const article = (run.previousEvent == "boss" ? "another" : "a");
        startBattleText = `enters ${article} battle with a Boss!,finds ${article} Boss!,starts ${article} fight with a Boss!`;
        run.previousEvent = "boss";
    } else {
        if (fight.enemyAndNumber == "el_mediano14") startBattleText = "shouts: HEY, YOU! LOOK AT ME!";
        run.previousEvent = "enemy";
    }
    print(`${wizardName()} ${pickRandomItem(startBattleText)}`);
    if (fight.spectrumQuest) {
        fight.spectrumQuest = false;
        print(`<i>A whisper from beyond, not his own: "Two colours, now. They wander lost, child. A prism would gather them... seek it."</i>`);
    }
    playEntrance();         // it arrives its own way (the game waits, ui/entrances.js)
    startEvent(battle);
}

// The zone boss: 2.5x HP, 5x gold.
// The bosses this zone can throw at him now: the Rainbow only after the seven spectra (src/spectra.js).
// The secret boss of the libraries (author, 2026-12-11): a fight in a library scene (config.libraryBoss.scenes) may be Mora (img/bosses/mora/mora.png),
// who comes through the folds of another dimension (ui/entrances.js `phase`).
export const LIBRARY_BOSS = 'mora';
const libraryBoss = () => config.libraryBoss.scenes.includes(state.zone.current + state.zone.stage) && Math.random() < config.libraryBoss.p;

function bossPool() {
    return reachableBosses(bossesOf(zones[state.zone.current])).filter((b) => !(b === 'etymos' && etymosBroken()));      // a broken Etymos never comes back
}

function setUpBoss() {
    resetBossEffects();
    state.meta.bossLock = true;      // closing the game to dodge the boss is futile: he falls on the next load (src/game.js)
    saveGame();
    playSound("boss");
    stats.count("combat.bosses");
    fight.bossCombat = true;
    fight.bossMultiplier = 2.5;
    fight.bossGoldMultiplier = config.balance.bossGold;
    const all = bossesOf(zones[state.zone.current]);       // a zone may have a couple of bosses
    const here = bossPool();
    const boss = all.includes(run.forceBoss) || run.forceBoss === LIBRARY_BOSS ? run.forceBoss : pickRandomItem((here.length ? here : all).join(","));
    run.forceBoss = undefined;
    fight.enemy = boss;
    stats.count(`combat.boss.${boss}`);
    stats.count(`seen.boss.${boss}`);          // the bestiary shows it from now on
    loadNPC(boss);
    if (boss === 'etymos' && !etymosBroken()) preloadBreak();
    fight.enemyHP = (getRandomInt(state.player.enemyHpRange * 0.75, state.player.enemyHpRange * 1.25)) * fight.bossMultiplier * zoneHardness();
    fight.enemyHPbase = Math.round(fight.enemyHP);
    updateHeartNPC();
    fight.enemyName = `<span style='color:DarkRed'><img class='imgInConsole' height='${ui.em}' src='${art(`boss`)}'/> ${enemyTypes[boss].name.toUpperCase()}</span>`;
}

// The staff's rampage (Chapter IV, story flag `rampage`): in the City, Town and Desert a citizen may stand in his way instead of the zone's own enemy.
const rampageCitizen = () => flag('rampage') && config.rampage.zones.includes(state.zone.current) && Math.random() < config.rampage.pCitizen ? `ciudadano${getRandomInt(1, enemyTypes.ciudadano.max)}` : '';

// The wild dogs (animalejo27 to 32) belong to the tavern poster's secret (docs/thinker-notes.md, 2026-11-29): they are only met as
// ordinary animalejos once the poster dog has bitten the wizard. The secret is not built yet, so for now `state.dogBitten` never turns on.
const dogLocked = (sprite) => /^animalejo(2[7-9]|3[0-2])$/.test(sprite) && !state.dogBitten;

// Chapter I, Path B (step `bag`, a hunt of animals only): the zone's animal families come up more often, and the console says he is on their tracks (author, 2026-12-12).
const TRACKS = ["follows fresh tracks through the grass", "picks up the trail of an animal", "sniffs the wind and follows the scent of a beast", "crouches low: something with fur is near"];
function trackedAnimal() {
    const s = mainStep();
    if (!s || !s.hunt || !s.hunt.animal || !s.hunt.zones.includes(state.zone.current)) return '';
    const animals = zones[state.zone.current].enemies.split(',').filter((f) => (enemyTypes[f.toLowerCase()] || {}).animal);
    if (!animals.length || Math.random() >= config.tracks.p) return '';
    print(`<i>${wizardName()} ${pickRandomItem(TRACKS.join(','))}.</i>`);
    stats.count('mainquest.tracked');
    return pickRandomItem(animals.join(',')).toLowerCase();
}

// A normal enemy of the zone: one of its family's sprites, with the spell of its type.
function setUpEnemy() {
    const forced = run.forceEnemy || rampageCitizen() || taintedEnemy(state.zone.current);    // dev tools can ask for one sprite (src/dev/tests.js); a tainted wizard meets corruption more often (src/taint.js)
    run.forceEnemy = undefined;
    if (isSpectrum(forced) || isFragment(forced)) return setUpSpectrum(forced);
    fight.enemy = forced ? forced.replace(/\d+$/, "") : trackedAnimal() || pickRandomItem(zones[state.zone.current].enemies).toLowerCase();
    stats.count(`combat.enemy.${fight.enemy}`);
    let number = forced ? Number(forced.match(/\d+$/)[0]) : Math.floor((Math.random() * enemyTypes[fight.enemy].max) + 1);
    if (!forced) while (dogLocked(fight.enemy + number)) number = Math.floor((Math.random() * enemyTypes[fight.enemy].max) + 1);
    fight.spellEnemy = pickRandomItem(npcSpells[enemySprites[fight.enemy + number].type]);
    fight.enemyAndNumber = fight.enemy + number;
    stats.count(enemySprites[fight.enemyAndNumber].rare ? "combat.rareEncounters" : "combat.encounters");
    stats.count(`seen.sprite.${fight.enemyAndNumber}`);     // the bestiary shows it from now on
    if (state.zone.current == "la_Cueva" && (fight.enemyAndNumber == "animalejo12" || fight.enemyAndNumber == "animalejo13")) logro.set(logro.logro_vistoaguilaencueva);
    loadNPC(fight.enemy + number);
    fight.enemyHP = (getRandomInt(state.player.enemyHpRange * 0.75, state.player.enemyHpRange * 1.25)) * zoneHardness();
    if (enemyTypes[fight.enemy].citizen) fight.enemyHP = 1;       // a citizen falls to a single hit
    fight.enemyHPbase = Math.round(fight.enemyHP);
    updateHeartNPC();
    fight.enemyName = enemyDisplayName(enemySprites[fight.enemyAndNumber]);
    if (fight.enemy === "gruaimin") { fight.bites = biteCount(); stats.count("gruaimin.fights"); }      // the hidden pack bites with the one he sees (src/gruaimin.js)
}

// One of the seven secret spectra: a rare of the colour's school, named by its colour only.
function setUpSpectrum(sprite) {
    fight.enemy = isFragment(sprite) ? "fragment" : "spectrum";       // the fragments of Etymos are set up the same way
    stats.count(`combat.enemy.${fight.enemy}`);
    fight.enemyAndNumber = sprite;
    fight.spellEnemy = pickRandomItem(npcSpells[enemySprites[sprite].type]);
    stats.count("combat.rareEncounters");
    stats.count(`seen.sprite.${sprite}`);
    loadNPC(sprite);
    fight.enemyHP = (getRandomInt(state.player.enemyHpRange * 0.75, state.player.enemyHpRange * 1.25)) * zoneHardness();
    fight.enemyHPbase = Math.round(fight.enemyHP);
    updateHeartNPC();
    fight.enemyName = enemyDisplayName(enemySprites[sprite]);
    if (!isFragment(sprite) && spectrumSeen()) { fight.spectrumQuest = true; questSecret('prism'); }      // told after the arrival line, in getEnemy
}

// "A slime", "The Capricor", or a random name plus the sprite's own name; rare ones are marked.
function enemyDisplayName(sprite) {
    const raretext = (sprite.rare ? " <b><small>(RARE)</small></b> " : "");
    if (fight.enemy == "spectrum") return `${capitalize(sprite.altName)}${raretext}`;       // just the colour it stands for
    if (fight.enemy == "fragment") return `${capitalize(sprite.altName)}${raretext}`;
    if (NAMELESS.includes(fight.enemy)) return `A ${sprite.altName}${raretext}`;
    if (fight.enemy == "el_capricor") return `The ${capitalize(enemyTypes[fight.enemy].name)}${raretext}`;
    if (sprite.altName) return `<i>${randomName()}</i> the ${capitalize(sprite.altName)}${raretext}`;
    return `<i>${randomName()}</i> the ${capitalize(enemyTypes[fight.enemy].name)}${raretext}`;
}




// Start a hydra fight, or regrow a head (newEncounter false) after one was cut off.
function getHydra(newEncounter = false){
    fight.bossCombat = false;
    fight.hydraCombat = true;
    if (!newEncounter) playSound(zones[state.zone.current].hidrasName == "mother" ? "squelch" : "hidra");     // a head regrows; a new hydra plays its entrance sound instead
    fight.hydra =  zones[state.zone.current].hidrasName;
    if(!state.hydraHeads[fight.hydra]){state.hydraHeads[fight.hydra] = 1};
    fight.enemy = fight.hydra;
    loadNPC(fight.hydra + state.hydraHeads[fight.hydra]);
    if (!newEncounter) playHydraGrow(fight.hydra, state.hydraHeads[fight.hydra] - 1);   // the new head grows in
    startHydraIdle();                                                                   // then the heads weave
    fight.enemyHP = (getRandomInt(state.player.enemyHpRange * 0.75, state.player.enemyHpRange * 1.25)) * (state.hydraHeads[fight.hydra]);
    fight.enemyHPbase = Math.round(fight.enemyHP)
    // the author: a hydra doesn't heal between battles, only when a new head grows
    const wounded = newEncounter ? state.hydraHealth[fight.hydra] : undefined;
    if (wounded !== undefined) fight.enemyHP = Math.max(1, Math.round(fight.enemyHPbase * wounded));
    else delete state.hydraHealth[fight.hydra];
    updateHeartNPC();
    fight.enemyName = `<span style='color:DarkGreen'><img class='imgInConsole' height='${ui.em}' src='${art(`boss`)}'/> ${fight.hydra.toUpperCase()}</span>`;
    let startBattleText;
    if (newEncounter){
        stats.count("combat.hydras");
        stats.count(`combat.hydra.${fight.hydra}`)
        stats.count(`seen.hydra.${fight.hydra}`);
        startBattleText = "enters a battle with a hydra!,finds a hydra!,starts a fight with a hydra!"
        print(`${wizardName()} ${pickRandomItem(startBattleText)}`);
        playEntrance();     // it comes out of the ground (ui/entrances.js)
        if (wounded !== undefined) print(`The hydra still bears the wounds of their last battle`);
        startEvent(battle);
    } else {
        startBattleText = "watches another head grow!, watches the hydra regain its health"
        print(`${wizardName()} ${pickRandomItem(startBattleText)}`);
        // the author: a short word on the heads (how many, and when it can be killed)
        const heads = state.hydraHeads[fight.hydra], max = Number(zones[state.zone.current].headsMax);
        print(heads < max ? `<i>Each head cut off grows back with more life: ${heads} of ${max} heads</i>`
            : `<i>The hydra has all its ${max} heads: the next one cut off is for good</i>`);
    }
    
}



// Enemies that can't be turned into a sheep or a chicken.
const POLYMORPH_IMMUNE = ["gruaimin", "baba", "el_elemental", "el_ent", "el_espectro", "el_esqueleto", "el_golem", "el_ojo", "la_esencia"];

// The divine spells hit four times harder.
function isDivineSpell(spellId) {
    return spellId == "spellChispasMulti_12" || spellId == "spellRainMultiColor_24" || spellId == "spellColorSpin_16";
}

// The wizard swings his staff (the artist's cast animation, with the spark of the spell's
// school), only while the page has focus.
function hopWizard(spellId) {
    if (document.hasFocus()) playWizardAnim("cast", spellId);
}

// Make the enemy hop, only while the page has focus (never in a simulation).
function hopEnemy() {
    if (document.hasFocus() && !run.simulation) loop.every("animNPC", animateNPC, 100);
}

// Take damage off the enemy, never below 0.
function damageEnemy(damage) {
    if (run.devHit) { damage = run.devHit; run.devHit = 0; }      // dev tools (src/dev/switches.js): the next spell hits this hard
    damage *= 1 + homeBuff('dmg');       // the hearth buff (src/mainQuest.js)
    fight.struck = true;
    stats.max("combat.biggestHit", Math.round(damage));
    stats.add("combat.damageDealt", Math.round(Math.min(damage, Math.max(0, fight.enemyHP))));
    if (fight.enemyHP - damage < 0) {
        fight.enemyHP = 0;
    } else {
        fight.enemyHP = Math.round(fight.enemyHP) - Math.round(damage);
    }
    updateHeartNPC();
}

// One exchange: the wizard may polymorph the enemy, or attacks (maybe a critic); if his
// attack roll fails, the enemy hits him instead.
function attackEV() {
    const canPolymorph = !fight.hydraCombat && !fight.bossCombat && !fight.polymorphed && !POLYMORPH_IMMUNE.includes(fight.enemy);
    if (YesOrNot(stat("pPolymorph"), 0) && canPolymorph) {
        castPolymorph();
    } else if (YesOrNot(stat("pAttack"), 0)) {
        if (attackPrevented()) return;
        const damage = YesOrNot(stat("pCritic") + selfReliance() * config.belief.selfCrit + hardened() * config.prayer.hardenedCrit, 0) ? criticAttack() : normalAttack();
        if (damage > 500) logro.set(logro.logro_attack500);
        if (damage > 1000) logro.set(logro.logro_attack1000);
    } else {
        enemyAttack();
    }
}

// Turn the enemy into a sheep or a chicken with 1 HP.
function castPolymorph() {
    hopWizard("spellPinBlue_16");
    fight.enemyHP = 1;
    updateHeartNPC();
    spell("spellPinBlue_16", false);
    stats.count(`spell.school.${spells.spellPinBlue_16.school}`);
    fight.polymorphedAnimal = pickRandomItem("gallina,oveja");
    playSound(fight.polymorphedAnimal);
    loadNPC(fight.polymorphedAnimal);
    print(`${wizardName()} casts polymorph!`);
    stats.count(`spell.polymorph.${fight.polymorphedAnimal}`);
    fight.polymorphed = true;
}

// A critic: full attack x critic multiplier x mastery. Returns the damage.
function criticAttack() {
    let damage = state.player.attack * stat("fCritic") * stat("fAttack");
    damage *= config.balance.sacredDamageMultiplier;
    const spellId = getSpell();
    hopWizard(spellId);
    if (isDivineSpell(spellId)) damage = damage * 4;
    damageEnemy(damage);
    stats.count(`spell.school.${spells[spellId].school}`);
    stats.count(`spell.cast.${spellId}`);
    spell(spellId, false, true);
    print(`${wizardName()} performs a <b>critical strike!</b> (${ui.attackIcon}${roundNumbertoLetter(state.player.attack * stat("fAttack"))}) &times; ${Math.round(stat("fCritic"))} - ${ui.heartIcon}${roundNumbertoLetter(fight.enemyHP)}`, true);
    stats.count("combat.critics");
    return damage;
}

// A normal attack: 50-100% of the attack x mastery, with a spell. Returns the damage.
function normalAttack() {
    let damage = getRandomInt(state.player.attack * 0.5, state.player.attack) * stat("fAttack");
    damage *= config.balance.sacredDamageMultiplier;
    const spellId = getSpell();
    hopWizard(spellId);
    if (isDivineSpell(spellId)) damage *= 4;
    damageEnemy(damage);
    stats.count(`spell.school.${spells[spellId].school}`);
    stats.count(`spell.cast.${spellId}`);
    const spellText = spells[spellId].name.toLowerCase();
    const verb = pickRandomItem(" cast , attacks with ");
    print(wizardName() + verb + spellText + " (" + ui.attackIcon + roundNumbertoLetter(damage) + ") - " + ui.heartIcon + roundNumbertoLetter(fight.enemyHP), true);
    spell(spellId, false);
    stats.count("combat.attacks");
    return damage;
}

// The enemy hits the wizard (bosses harder, King Midas x2, divine spells x4).
function enemyAttack() {
    fixesWatchHp();
    let enemyHit = getRandomInt(state.player.enemyAttackRange * 0.5, state.player.enemyAttackRange * stat("fAttack")) * fight.bossMultiplier * zoneHardness();
    if (fight.enemy == "midas") enemyHit *= 2;
    if (fight.bites) enemyHit *= config.gruaimin.damage * fight.bites;      // the gruaimin: many small bites (src/gruaimin.js)
    if (isDivineSpell(fight.spellEnemy)) enemyHit *= 4;
    enemyHit = sanctuaryAbsorb(enemyHit);       // a Mercy god's Sanctuary takes the hit whole
    enemyHit = providenceHit(enemyHit);         // a Distant god's Providence at Devout
    enemyHit = grazeHit(enemyHit);      // an Atheist's invisible hand may turn a killing hit into a graze
    if (run.devEnemyHit !== undefined) { enemyHit = run.devEnemyHit; run.devEnemyHit = undefined; }      // dev tools (src/dev/switches.js): the next enemy attack hits this hard
    // belief: the god's last heal saved him if this hit would have killed him without it
    if (fight.healedFrom && enemyHit >= fight.healedFrom && state.player.hp - enemyHit > 0) beliefMoment("savedFromKillingBlow");
    fight.healedFrom = 0;
    const takeHit = () => { state.player.hp = Math.max(0, state.player.hp - enemyHit); };
    // A killing blow (the author: he fell before the boss's scene spell reached him) takes his HP
    // only when it lands: the game waits for it, then he falls. Other hits count at once, as before.
    const lethal = Math.round(state.player.hp - enemyHit) <= 0;
    if (!lethal) { takeHit(); despairCheck(); }      // low in a boss fight: he prays (src/prayers.js)
    if (fight.bites) {
        fight.biteLabel = roundNumbertoLetter(enemyHit / fight.bites);      // each bite's damage, drawn over the wizard (ui/enemyMoves.js biteFrames)
        stats.add("gruaimin.bites", fight.bites);
        print(`${fight.enemyName} bites ${fight.bites} times (${ui.attackIcon}${roundNumbertoLetter(enemyHit)})`, true);
    } else print(`${fight.enemyName} attacks (${ui.attackIcon}${roundNumbertoLetter(enemyHit)})`, true);
    let hit = false, waiting = false;   // waiting: the blow lands after this round (else battle() sees the fall)
    const landed = (spellId, silent = false) => () => {
        spell(spellId, true, 0, 0, null, silent);
        if (!lethal || hit) return;
        hit = true;
        takeHit();
        if (!waiting) return;
        loop.thawGame();
        updateHeading();
        if (Math.round(state.player.hp) <= 0 && !fight.pjDead) wizardFalls();
    };
    if (fight.bossCombat || fight.hydraCombat) {
        const zone = zones[state.zone.current];
        fight.spellEnemy = pickRandomItem(fight.bossCombat && zone.bossSpells?.[fight.enemy] || zone[fight.bossCombat ? "bossSpell" : "hidrasSpells"]);     // a boss may have spells of its own
        const spellId = fight.spellEnemy;
        if (fight.bossCombat && hasBossAttacks(fight.enemy)) {
            const attack = bossAttackFor(fight.enemy, spellId);
            const stone = applyBossEffect(attack);                       // what it does besides the damage
            playBossAttack(fight.enemy, attack, stone, landed(spellId, mutedLanding.has(`${fight.enemy}.${attack.id}`)));    // the boss's own attack, then its effect
        } else {
            playHydraAttack(spellId, landed(spellId));     // a strike, or a cast with its scene spell
        }
    } else {
        const spellId = fight.spellEnemy;
        playEnemyMove(enemyMove(), landed(spellId));     // the blow lands, then its effect
    }
    if (lethal && !hit) { waiting = true; loop.freezeGame(); }      // the next step waits for the blow
    stats.count("combat.attacksReceived");
    const taken = Math.round(Math.min(enemyHit, state.player.hp + (lethal ? 0 : enemyHit)));     // never more than he had
    stats.add("combat.damageTaken", taken);
    stats.max("combat.biggestHitTaken", Math.round(enemyHit));
    fight.damageTaken = (fight.damageTaken || 0) + taken;
}


// The wizard heals himself instead of attacking.
function healEV() {
        stats.count("spell.heals");
            const healOperation = state.player.hpBase * stat("fHeal");
            let healHit = getRandomInt(healOperation * 0.5,healOperation);
            if (state.player.hp + healHit > state.player.hpBase){
                healHit =  state.player.hpBase - state.player.hp;
                state.player.hp = state.player.hpBase;
            }else{
                state.player.hp = state.player.hp + healHit;
            }
        stats.add("spell.healed", Math.round(healHit));
        playSound("heal");
        spell("spellHeal_8",true);
        print(wizardName() + pickRandomItem(" casts a healing spell and restores , casts minor healing , uses restoration ") + "(" + ui.healIcon + roundNumbertoLetter(healHit) + ")", true);    
         
        
    
};





// Placeholder for the tavern card game (never built in v1; see the ideas backlog).
function cardCombat(){

}



// A random fantasy name for an enemy; the two sacred wizards always keep their first one.
// People met on the road use it too (quests.js meetPerson): `female` true or false says the form, and the enemy of the last fight is left out.
function randomName(female) {
    const person = typeof female == "boolean";
    let name = pickRandomItem("B,C,D,F,G,H,J,K,L,M,N,P,Q,R,S,T,V,W,X,Y,Z,Sh,Kh,Th,Br,Tr,Mr,Zr,Xh,Sj,Cr,Kr,Yh,A,E,I,O,U");
    name += pickRandomItem("A,E,I,O,U").toLowerCase();
    name += pickRandomItem("B,C,D,F,G,H,J,K,L,M,N,P,Q,R,S,T,V,W,X,Y,Z,Ss,Kh,Th,Br,Tr,Mr,Zr,Xh,Sj,Cr,Kr,Yh").toLowerCase();
    if(person ? female : fight.enemyAndNumber.match("amazona") || fight.enemyAndNumber.match("guerrera") || fight.enemyAndNumber.match("hechicera") || fight.enemyAndNumber.match("pilla")){//feminice name
        name += pickRandomItem("A,E,I").toLowerCase();
        name += pickRandomItem("A,E,I,B,C,D,F,G,H,J,K,L,M,N,P,S,V,W,X,Y,Z,Ss,Kh,Th,Xh,Sj,Yh,'").toLowerCase();
        name += pickRandomItem("E,I,A,,,,,,,,,,").toLowerCase();
    }else{
        name += pickRandomItem("A,E,I,O,U").toLowerCase();
        name += pickRandomItem("A,E,I,O,U,B,C,D,F,G,H,J,K,L,M,N,P,Q,R,S,T,V,W,X,Y,Z,Ss,Kh,Th,Br,Tr,Mr,Zr,Xh,Sj,Cr,Kr,Yh,'").toLowerCase();
        name += pickRandomItem("E,I,O,U,,,,,,,,,,").toLowerCase();
    }
    stats.count("names.random");
    if(!!state.player.name){
    if(name.toLowerCase() == state.player.name.toLowerCase()){logro.set(logro.logro_namesake);}
    };

    //avoid rename the two sacred
    if(!person && (fight.enemyAndNumber == "el_hechicero10" || fight.enemyAndNumber == "la_hechicera7")){
        if(!state.sacredNames[fight.enemyAndNumber]){
            state.sacredNames[fight.enemyAndNumber] = name;
        }else{
            name = state.sacredNames[fight.enemyAndNumber];
        }
    }



    return name;
};



//Return a random element from a list
;

export {
    hopEnemy,
    hopWizard,
    enemyEV,
    randomName,
};
