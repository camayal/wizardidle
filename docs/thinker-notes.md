# Thinker notes

The author's design notes for the thinker (moved from the dev notes), newest last. Cut a note to the archive once it is in a plan.

```
Date: 2026-11-15 12:53
Author's note: @historian and @dev. god the player must be unable to use the kill button after some point in the history, we need to came up for a plan, and narrative.
```

```
Date: 2026-11-14 23:53
Author's note: send to @artist, perhaps we can create a generalized animation to read bookx, inspect runes (and other items) e.g. drop the staff, kneel a little bit, intem disapear, wizards with hands close and on top the object that is examining. This is just an idea, we need to determine if is interesting. the way it is working is also nice and kinda signature. consult with  @thinker
```

```
Date: 2026-11-17
Author's note: @thinker, new achievements for the things built since 2.1.0. Dev checked which of them record stats.

Already counted, ready for achievements now:
- Belief way back from atheism (belief.reached.<level>), super-critics (belief.moment.superCritic)
- Dreams and nightmares (dream.random, nightmare.random, dream.story)
- Hydras: kills per hydra, most heads (kill.hydra.<h>, hydra.maxHeads.<h>, kill.hydraHeads)
- Bestiary seen counts (seen.sprite / seen.boss / seen.hydra), polymorph per animal (spell.polymorph.<animal>)
- Boss effects survived: blizzard, earthquake, poison, petrified, Midas heal interrupted
- God: touches, heals, hits, touches refused; camping (inn.campings), shrines per zone, statues
- World: wizards, oldest age, highest level; away hours (away.worldHours)

Not counted yet (dev would add them with the achievement):
- Dice house (6-5-4): games, wins, losses, gold won and lost, "another round"
- Time away: soft dead and permadeath share death.away; split them, count "saved by the touch", longest absence
- Leaving a zone after a long stay (restless) vs a normal zone change
- Killed by which enemy (death.by.<sprite>); the sheep and chicken achievements need it
- Kill button taken back at the second ask; cemetery notes read; erased wizards; chapters read

Achievement ideas (names are drafts):
- "Back from the void": climb from atheist back to doubter
- "Wrath of god": 10 super-critics
- "Bad dreams": 50 nightmares · "Sweet dreams": see every dream in the pool
- "Hydra slayer": kill every hydra · "All heads on deck": beat a hydra at its most heads
- "Naturalist": the bestiary complete (every sprite seen)
- "Old MacDonald": polymorph into every animal
- "Weather-proof": survive 25 blizzards and 25 earthquakes · "Not today, Midas": interrupt his heal 10 times
- "Stone cold": petrified 50 times · "Pilgrim": a shrine in every zone
- "Under the stars": camp 100 times
- "Lazarus": save a soft-dead wizard with the god's touch
- "Long night": come back after a month away
- "Restless soul": leave 25 zones after a long stay
- "High roller": win 50 dice games (the v1 placeholder logro_dadoscargados / logro_jugon could become these)
- "Second thoughts": take back the kill 10 times
- "Generations": 10 wizards in the world · "Keeper of tombs": read every cemetery note
- "Chronicler": read every chapter so far

Decided (2026-11-17, docs/plans/DECISIONS.md): achievements belong to the player, saved per world so they survive permadeath. Each one is either lifetime (world stats) or one life (the current wizard), and shows which wizard won it. Mark each idea as lifetime or one life in the plan.

Please turn these into a plan with options; dev waits for the author's OK before building.
```

```
Date: 2026-11-18
Author's note (moved from dev-notes): add a defensive spells school to avoid damage we can incorporeate thos with the lvl. no overpowered, so rare. ideas: rune shield = circle in front of him; ice block = it can be in fron of him as well; more advance": phase off, and later in the game magic shield, like a multicharge, spell that protect from the following 2 or 3 attacks, this should be an outline probably black + white, that fade with every hit

Please turn this into a plan with options (rarity, level scaling, charges, the art it needs); dev waits for the author's OK before building.
```

## Plot for the dark skeleton sprites (author, 2026-11-19)

```
We need to develop a nice plot with these sprites: a row of six hooded dark skeletons (dark cloak, bony face, a coloured outline or glow on each: cyan, orange, blue, red, green, gold-and-red). The sheet is ../wizardidle-old-ideas/unorganzed_sprites/dark-skelets.png (outside the repo, not wired into the game).

Please turn this into a plan with options (who they are, where they appear, how they tie into the story and the god, boss or enemy or story characters, what the six colours mean); dev and artist wait for the author's OK.
```

## Etymos, the elemental boss: minibosses and a secret bestiary (author, 2026-11-19)

```
Reference sprites: ../wizardidle-old-ideas/unorganzed_sprites/Sprites/Tiles Gervais/_explored/enemies/elementals/ (ElementalAir, ElementalEarth, ElementalVoid, ElementalWater: elemental creatures; one of them, the void one, is our current boss Etymos, img/bosses/etymos).

Idea: develop a plot around it. When the wizard kills Etymos, he is replaced in later encounters by six minibosses, one per colour Etymos has now: air, fire, poison, water, ice, gold. Killing all six at least once gives a very rare achievement; killing each one gives its own achievement too. The minibosses live in a secret section of the bestiary.

Please turn this into a plan with options (why Etymos breaks into six, where and how often the minibosses appear, their attacks and sprites, the achievement tiers (src/data/rarity.js), how the secret bestiary section shows up); dev and artist wait for the author's OK.
```

- Connector scenes as real scenes (dev, 2026-11-20; author asked, design open). Done in code: each connector scene is registered (connectorSceneInfo) with its connector, place in the walk and map spot. Still to design before dev builds it:
  1. Events inside a connector scene (enemy, fight, find): chance per scene, and does it stop the walk or can it end it early?
  2. How long a scene lasts (today a plain walk across, about 3 s a scene) and whether he can rest or stop in one.
  3. Whose enemies: the zone he leaves, the zone he enters, or a list of the connector's own (bridge, stairs, mouth, tunnel, ladder differ?).
  4. Fights in a mirrored (east to west) scene: wizard, spells and enemy entrance mirrored, art never (dev-notes has the ui.facing idea).
  5. Stage entries: should each scene be a stage of a `connector` zone (legend, events, travel links), or stay outside `places`? The pathfinder reads places{} as stages, so a decision is needed on how the Travel graph and tool see them.

## From the author's notes, moved from dev-notes (2026-11-24)

```
Date: 2026-11-20 23:22
Author's note: Send to [[wt, better ways to improve the emotion of the game other than collecting all the things?
```

```
Date: 2026-11-20 23:26
Author's note: idea for the end if the player god is dead. it is an  desintegration animation, when the animation is getting to the end, 1 frame before , the entire ui start fading out and get completly black the whole screen, no announcement no nothing, god has died, no response, no text, no what happened with the world, literarly the god died.
```

```
Date: 2026-11-21 10:14
Author's note: big dramatic change, only reserverd for v.3.0.0 send to [[wt.
double the size of the scene screen, no animations, no sice of things, just souble to finish the tip part  to allow to finish the scenes, for example to of the trees, entire buildings, big mountans, tower, and the most important add sky details, like moons and suns cycles
```

```
Date: 2026-11-24
Author's note: battle AI, for the thinker to design before dev codes it (dev's proposal is only a starting point, the author says it is more complicated than that).
Goal: with the god's help bosses ~90% killable, rares ~95%, regular enemies 100%; the wizard never invincible so the god keeps a purpose.
Today (src/combat.js battle()): dice only. Wizard heals 17% when hurt, polymorph 2.5%, attack 60%, else the enemy hits; spell random. Enemies and bosses pick attacks at random from a list; boss effects fire by chance.
Dev's draft: step 1 wizard AI (heal when one more hit could drop him under ~35% HP, else attack, polymorph only on regular enemies with real HP, never count on the god); step 2 boss AI (strong or status attack when he is healthy, heal or defend when low, a bounded finishing attack when he is low: strongest normal attack, no extra damage, cooldown, not right after a heal); regular enemies simple, rares a little variety; a shared difficulty knob in config.js; tune with tools/playtest.py (check first that it simulates god touches).
Open for the thinker and author: protective ward spell (heal-only first or ward now: needs a new spell, art and an effect); does the AI get smarter with level; do bosses read the wizard's HP at all (finishing attack) or only their own; how the kill rates are measured and what counts as 'with god help'.
```

```
Date: 2026-11-29 10:56
Author's note: we need to get rid of inflation or making it a little less intense by level, 10 coins for a bed becaime 756 in lvl 55, make no sense
```

(Passed on by dev 2026-12-01: price inflation by level; dev needs the target curve, then flattens it in config.js.)

## Gold as a sink: buying secrets (author, 2026-12-03, from the gold sims)
The wizard sits on 19k gold at level 50 and 27k at 60 with an idle god (about 86 kills' worth, nothing to buy); a tithing god keeps him near 15 kills' worth. The author's answer: gold is the fuel of tithes (faith) and the future shops, AND he can buy secrets. Please plan: what a secret costs (a multiple of an average kill's gold, which grows with his HP so it never goes stale), who sells them (innkeeper, the dog posters in the taverns, a fence...), what a secret is (secret routes, rare hunts, bestiary entries, a hint of a boss weakness...), and whether the god can nudge him to buy. Gold numbers: tools/gold_balance.py, docs/playtests/2026-12-03-gold-*; income knobs in config.balance (enemyGoldMult, bossGold, hydraGold, lootMax, chestMult, innMin/innMax).

- Midas's artefact (author, 2026-12-04; for a plan, then dev builds): when Midas learns of the danger of the wizard he hides and seals his teleport artefact. After he kills Midas, a note on Midas's study desk points to the quest (independent of portal activation); a secret, chance activity. The artefact sits in a RANDOM zone for each wizard (per wizard seed). He brings it to the Tower; the link to the palantir-like structure in the portal room comes by chance. It only gives access to the portal room (the throne and the other rooms stay locked following the story); when the Tower is fully accessible it gives access to the Tower and the whole Tower. While he is outcast from the Tower (levels 149-199) every arrival in the portal room is a fight against a guard mage. Dev notes: the Due\u00f1on pentagram secret route is the model; fights on arrival in a room are not built yet.

- Portal activation quest (author, 2026-12-04; STILL TO THINK, for a plan): one quest per portal wakes it (five: City, Swamp bridge, Forest by the spring bridge, Desert, Heidan). Fixed so far: the portal tower is always open to him (he can walk up and see the empty arch); only waking waits for full Tower access (level to decide: placeholder Midas dead, 140; the Tower shuts floors 6 and 7 from 149 to 199, and the portal room is on floor 6); an awake portal always leads to the Tower's portal room; the portals join the travel graph and the optimal path; the map shows a tiny tower for each portal tower found and a spark in the portal's colour once it is awake. Open: what each quest asks (a visit, a hunt, an offering, an item), whether the five differ by zone, how they start (the wizard's wish, a note, an NPC), the reward and the story beat of the first one. Related: the Midas artefact note above.

Moved from the dev inbox 2026-12-08:

```
Date: 2026-11-29 09:47
Author's note: i loved my approach of putthing wizards name all the time in the console, but i am seeing this as tired repetition. send to Thinker for new ideas and check the console narrative style.
```


```
Date: 2026-11-29 10:46
Author's note: we have two posters with a dog in both taverns we need to develop a secret with that.

there would be a very rare chance to find that dog in the town and city dog sprite is in the toadd folder is shared.

when the encounter happen it can happen multiple things:
1. wizard walks an pet the dog
2. dog leaves while the wizard walks towards the dog
3. dog is aggressive an bite the wizard when the reach the dog

if 3 happens next time wizard finds the dog will be in battle like a regular animalejo
if wizard kills the dog it will disapear from that wizard game, 

also after 3 happens, other dogs can appear in city and town as animalejo (only the one in the poster is special)
If the dog is killed we need to change the poster for other thing like a beerimage or similar, more tavern promotional.

multiple achiements need to be related with this event:
1. finding the dog, something like Wow the dog from the poster
2. when dog kills wizard in bite event (wizard need to be very low level to die here) -- legendari ach for sure
3. kill the dog in a battle
4. being killed by the dog in battle
5. being killed by the dog in battle and being bite by the dog

thoughts?
```


```
Date: 2026-11-29 10:52
Author's note: i want a big change with tundra and wizard towwer regions. that should be a chain of mountains, so in some scenes in the prairie that that is visible of the distance we need to adapt them to make the chain of mountains, map also need to be modified
```


```
Date: 2026-11-29 11:04
Author's note: BIG feature, let [[wt to coordinate, weather, day and night.

1. remove all sky and make it transparent
2. artist create a underlay that is the sky, the sky is the same but some scenes enviroments can change the hue (swamp, tundra, etc.) 
3. create a sun with minisun and 2 moons rotation cycle. despite it is 2 suns, they are link smaller sun rotate around bigger sun. two moons need something astronomically accurate., for example some nights are longer thatn others????

day and night need to be implemented, perhaps a over over layer can achieve this, think about from code perspective
light sources need to be reimagine, perhaps at night staff produce constant light for the wizard

then weather, simple like:
rain
cloudy sky
clear sky
snow in the tundra
blizzard n the tundra
sand storms
high and low tide

for this first phase those are only decoration, in future develoment sessions we need to make this influential
```


```
Date: 2026-11-27 10:36
Author's note: for [[wt  when wizard got a top level when he is king again game play can change, small enemies can fly away, also he will be a little more in his tower, we need a dice house in the tower, the enemy is a magic entity that play games. his quest are only get rares and get bosses. but instead of he traverl to get the quest, hunters go to the tower to ask him it.

in that momen we need to implement an event called Throne (also useful after midas is killed). in thone he just sit in the throne for tome periods of time and people is comming asking for money, decisions or big quests or favors. 

other events are also okay but we need to design a mechanism that indicate the wizard to stay in tower a little more.

Traveling using the tower can be easy when is possible (check story) portals will be liknked to different areas in the world.

in quests we hacn have a final thing that detonates the final quest. Look ing for you. My main idea is after activate that depending of the belif  wizard find the way to find the healer cabin, and go there, use a knowdlesge got in previous chapter to open the trapdoor and decend

that is fine a spot, another knowdleat allow him to open a portal, that portal move the wizard to the divine realm 

there you are and the final battle starts.
```


Moved from the dev inbox 2026-12-08:

```
Date: 2026-11-29 17:15
Author's note: We need to make the system feel hungry, cook, buy food, be sure have rations, and eat when needed
```


```
Date: 2026-11-29 09:23
Author's note: we need ai battle for sure
```


```
Date: 2026-12-05 06:59
Author's note: i think we need to create a battery of god spells, and instead of casting random spells we should cast only those divine spells, including healing, wizard healing will be the same, divine healing different
```




```
Date: 2026-12-07 07:05
Author's note: we need to balance the xp gained for multiple factors, for example hunting quest usually make wizard to go 2 levels, also  in 3 hours he cnan reach 41 levels. considering that probably we will separate  levels from quest progress we can try to balance this better
```



```
Date: 2026-12-06 16:02
Author's note: i would like to change the rainbow spells for only multielemental (the special school)
```


```
Date: 2026-12-05 09:07
Author's note: ii am considering changing name to my name there is now a famus "Idle wizard" game so i want something unique.

some ideas another chat game me, not totally convinced

The Wrong God is my favorite. It's short and odd, and it tells new players their role right away. It also carries the twist that you're an outsider among a hundred gods.

Heard by One is the first line of the prophecy ("An exile, heard by a single god…"). It sounds mysterious, and it gets richer once players learn the verse.

Are You Listening? is the last line of your Prologue. It talks straight to the player, the same way your scrolls do.

Other directions

If you want to keep the hook, Idle Exile and The Exile's Prayer focus on the wizard. Omni and God of Gods point at the ending and the stakes. Time Is Nothing and The Unmaking lean on the loops and erasure, which suit a game you replay. Divine Idle and Faith Idle keep the genre word, which helps people find it in search. The Borrowed Staff draws on the staff that changes through the story.

I think i am more inclined for: The Wrong One

it is interesting, and the abrevieation can be just TWO

Send this to [[wt

```


```
Date: 2026-12-06 15:27
Author's note: Potential idea:

Rather than change tier by level, make wizard change tier based on the main quest. Player as god could have some influence on push the wizardto follow main quest, even when ateist.

For example when previous quest is done a new button on main quest appears in the actual quest scroll,  it is variable depending on the actual belief, but it will edd in the same thing, I am thiking in a nice multiquest line with perhaps a couple of forks to give some variety.

Enemies can keep scaling with level, but at some point, the wizard can be just overpowered being only, bosses, rares and corrupt challenging because they can keep scaling forever with wizard  level.

this way we can allow peaople that want to see everything to wait to do complete some parts of the main quest, also there is the "indirect farming experience" typical in rpgs.

we can acomodate some areas like castle, duenon and grotto to be elevated level, they start with a multiplayer that reduce with time, so when wizard gets some levels he became okay with those ares. similar heidan, that could be one of the last zones wizard is confortoble entering.

no restrictive enterin, the wizard can enter, but battles can be though even with a simple common enemy.

Send this to thinker for analyses
```


Moved from the dev inbox 2026-12-08:

```
Date: 2026-11-29 20:47
Author's note: For thinker:

I would like to systems:
Eat
Sleep already implemented but make more elaborated, for example, amke healing after battle just a healing power and done, but wizard start geting fatigue, with ay and night cycle this is imperative. camping still will be something, but he can have ambush attacts, or robberies
Rest or hobby (fishing, gather ingredients, gambling, studying, etc)
```



```
Date: 2026-11-29 20:55
Author's note: In order to fit better with some modifications we have in the game, I think it is imperative to have an Alchemist hut in the swamp; this would be a merchant, quest giver, and also an inn.
```


```
Date: 2026-11-29 21:04
Author's note: For thinker to consult artist. some of the old scenes have obstacles in the middle of the walkline. better approach to fix that:

1. redo all those scenes to move or remove them?"
2. detect and mark them, whenever the wizard encounter them he can jump (shot obstacles), of he can do a Blink (short distance wizard teleportation)

Teleportation will be important in the future, with more powerful wizard, he can jump dynamic scenes making travel from one point to another easy but not inmediate. That will be overpowered when he reach top parts of the midas tower where some strategicaly located tower points will be used as one of the main mechanisms for travel.
```


```
Date: 2026-11-29 21:49
Author's note: when Midas is defeated we need to add the event when enters in the towers room where the midas picture is that the wizard cast a fire spell the picture is in flmames and them burned. from that point that scene will only show the burned picture. (marked as secret)
```






```
Date: 2026-12-03 (dev, from the author's chat)
Full right-to-left (for [[wt first, then dev): make walks, battles, events, everything work both ways, so the Tower can be walked clockwise and anticlockwise and trips east to west or north to south get their own scenes. Today only crossings (walkAcross dir -1, mirror) and crossing fights (setFacing) go right to left; plain moves (walkThroughScene), events, shrines, inns, entrances and normal fights are left to right. Needs a trip heading (ui.heading, from map position or Tower room order) that picks the exit side, the entry side and the mirrored fight spot.
```



```
Date: 2026-11-27 10:01
Author's note: idea, we can create another tab called stat for nerd, it is hidden, just in information scroll we can hide an option to activate it, that will be plots for different things along the time, same plot differnt options.

options can be simple lines of text, bold when the stat is shown
```


```
Date: 2026-12-06 15:32
Author's note: develop quest regarding the dog, checknotes
```


```
Date: 2026-12-08
Author's note (from dev): the gravedigger rescuer must be fully implemented by now. Dev needs your design for his sin push: what it is, how long it lasts, how he leaves the sin, the reward, and who it affects. Please decide with the author (options) so dev can build it.
```
