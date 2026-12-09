// Wizard Idle v2 - god bots for the simulation mode (src/dev/sim.js).
//
// A bot plays the god between two steps of the game, using the same touches a player has
// (src/divine.js). Its rules come from the URL:
//   god=idle     never touches
//   god=active   revives at once, heals below 30% HP, tithes at every shrine
//   heal=0.5, revive=0|1, tithe=0|1   change one rule of either bot (a custom god)
//   hit=0.5      hits the enemy now and then (every hitEvery=10 steps) while faith is above this share of the maximum
//   sign=1       touches the scene while he is a Doubter or Atheist (signs, pilgrims: winning him back), outside altars
//   belief=-80   he starts with this belief (to play the hand and the way back)
//   dream=1      lays a sleeping bag at every camp rest and touches it while he is a Doubter or Atheist (the dream touch; the sim draws no bag)
//   story=1      walks the main quest chain: starts it and finishes a step every storyEvery=20 steps (src/mainQuest.js), so a playtest reaches the later chapters
//   nudge=1      touches a made-up spot of the scene now and then (a shrine, an inn, a study, a zone to walk to), src/nudge.js

import { state } from '../state.js';
import { fight, run, ui } from '../runtime.js';
import { centerBtn, npcBtn, pjBtn } from '../divine.js';
import { faithMax } from '../faith.js';
import { isDoubting } from '../belief.js';
import { newScene, touchSpot } from '../nudge.js';
import { config } from '../config.js';
import { completeStep, mainStep, startMain } from '../mainQuest.js';
import { zones } from '../data/zones.js';
import { stats } from '../stats.js';

const BOTS = {
    idle: { heal: 0, revive: false, tithe: false },
    active: { heal: 0.3, revive: true, tithe: true },
};

export function makeBot(params) {
    const name = params.get('god') || 'idle';
    const rules = { ...(BOTS[name] || BOTS.idle) };
    if (params.has('heal')) rules.heal = Number(params.get('heal'));
    if (params.has('revive')) rules.revive = params.get('revive') == '1';
    if (params.has('tithe')) rules.tithe = params.get('tithe') == '1';
    rules.nudge = params.get('nudge') == '1';
    rules.hit = params.has('hit') ? Number(params.get('hit')) : 0;
    rules.hitEvery = Number(params.get('hitEvery') || 10);
    rules.story = params.get('story') == '1';
    rules.storyEvery = Number(params.get('storyEvery') || 20);
    rules.sign = params.get('sign') == '1';
    rules.dream = params.get('dream') == '1';
    let camps = 0;
    const belief0 = params.has('belief') ? Number(params.get('belief')) : null;
    let steps = 0;
    const spots = () => [{ kind: 'place', to: 'shrine', label: 'the shrine' }, { kind: 'place', to: 'inn', label: 'the inn' }, { kind: 'place', to: 'study', label: 'the old stones' },
        { kind: 'exit', to: Object.keys(zones)[Math.floor(Math.random() * Object.keys(zones).length)], label: 'the road' }];
    return {
        name, rules,
        step() {
            ++steps;
            if (rules.nudge && steps % 15 == 0 && !fight.pjDead && !fight.enemy) { newScene(); const all = spots(); touchSpot(all[Math.floor(Math.random() * all.length)]); }
            if (rules.story && steps % rules.storyEvery === 0 && !fight.pjDead) { if (!mainStep()) startMain(); else completeStep(); }      // the main quest chain, one step at a time
            if (fight.pjDead) {
                if (rules.revive && !run.disablePjBtn) pjBtn();
                return;
            }
            const p = state.player;
            if (belief0 !== null && steps === 1) { p.belief = belief0; const c = config.belief; p.beliefLevel = belief0 >= c.devout ? 'devout' : belief0 >= c.doubter ? 'believer' : belief0 >= c.atheist ? 'doubter' : 'atheist'; }
            if (rules.hit > 0 && steps % rules.hitEvery === 0 && fight.enemy && p.faith > faithMax() * rules.hit) npcBtn();
            const nowCamps = stats.get('sleep.camping');       // a camp rest began since the last step: touch the bag
            if (rules.dream && nowCamps > camps && isDoubting()) { ui.bagSpot = 52; centerBtn(); ui.bagSpot = null; }
            camps = nowCamps;
            if (rules.sign && steps % 15 === 0 && isDoubting() && !/altar/i.test(ui.currentBackGround || '')) centerBtn();
            if (rules.heal > 0 && p.hp < p.hpBase * rules.heal && p.faith > 0 && !run.disablePjBtn) pjBtn();
            if (rules.tithe && !run.disableCenterBtn && p.gold > 0 && /altar/i.test(ui.currentBackGround || '')) centerBtn();
        },
    };
}
