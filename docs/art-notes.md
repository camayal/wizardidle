# Art notes

Notes saved from the dev tools' notes box (art mode), newest last: the technical details
filled in by the game, then the author's comment. A later note on the same test replaces an
earlier one.

## !! RULE FOR EVERYONE: there is only one kind of scene, 256 x 96 (author, 2026-12-01)

The old short 256x64 scenes are gone (archived in wizardidle-old-ideas/short-scenes/); there is no 'tall' and 'short' any more, just scenes. Every new or redrawn scene is 256 x 96 (the size of every file in img/places/ today; the viewer shows 96 rows), named <scene>.png as always, e.g. la_tundra1.png, and dropped in the review drop under places/<zone>/. Never draw 256x64 or any other height. The walk line is row 92 of the scene.

## !! BIG ANNOUNCEMENT for artist: spells must follow the taller viewer (dev, 2026-11-26, author's order)

The scene viewer is now taller (256x96 scenes), so every spell drawn for the old 64-row scene looks small in it. The author's verdict: **Wrath (the god's Smite) looks quite small and not very good in action.** Please redraw the spells for the new height, starting with the god's miracles:
- **Wrath strike (spellWrathStrike_sword and _pillar):** today 32 x 64 per frame, 6 frames. Redo it tall: the sword or pillar of light should come down from the very top of the 96-row scene onto the enemy (frame about 48 to 64 wide x 96 tall, or tell dev your size and frame count; dev's `h` option in src/data/spells.js already takes any height). More impact: a flash at the top, the strike, a ground burst, a short glow that fades. The pillar (Devout) bigger and brighter than the sword.
- **Mercy shield / Sanctuary (spellMercyShield, 40 px):** check it against the taller wizard area; scale up if it reads small.
- **Providence, Weaken, Graze, herbs:** same check, and note which ones can stay.
- **The regular spells** (fire, ice, lightning and the rest): pass over them afterwards and list which need a bigger or taller version; do not redraw all at once, start with Wrath.
Ask dev for the wizard and enemy x, y and scale in the tall viewer before drawing (the old guesses were for 64 rows). Drop options in the review drop as usual; dev wires the one the author picks.

## Scenes and backgrounds

```
Date: 2026-11-15 11:20
Author's note: for @artist, in the dinamic scenes we need to be sure that the path of the wizard is never blocked. we can also include a ontop layer to put decorations that are close to the screen, so the wizard can pass behind them
```

```
Date: 2026-11-15 11:44
Author's note: Praire need some scene backround where the road is freatured, @artist
```

```
Date: 2026-11-20
Author's note: for @artist, el_Duenon7 (future scene, travel map): the sea part should be a waterfall, and the water must be rancid (sickly green-brown, foul). The idea of Duenon is that it is sinking into the underworld: a mega-corruption. In the future the author wants this shown on the whole map (Duenon slowly sinking, corrupted water falling away), so keep el_Duenon7 as the first piece of that look. Redo el_Duenon7 with this and drop it in the review as before.
```

## Connector overlays (bridges, stairs, mines)

- For artist (dev, 2026-11-20): the walk line is the same in every scene of the game, connector scenes included (the wizard is not lifted there; the idea of raising him 3-6 px was dropped). Anything he should walk behind in a connector scene (bridge handrails and posts, stair rails, mouth or mine timbers, pier posts, the ladder) is drawn as a front overlay instead: a 256x64 transparent PNG named overlay_<scene>.png (for example overlay_bridge_south_west.png), only the parts that cover him, everything else clear; it is drawn over the wizard and every sprite (like la_mina6 and la_mina7). Put them in the review drop; dev lists them in src/data/overlays.js. Check each connector scene first for what overlaps his row (feet rows are the walk line; dev-notes has the range question) and draw an overlay only where it is needed. Bridge halves (_west and _east) line up as neighbours, so their overlays must too.
- For artist, stone bridge (author, 2026-11-20): the stone bridge (the spring bridge on the ground map, overlay_bridge_spring_west / _east) gets an overlay shaped as the bridge's low front wall (parapet): it covers about the lower 25% of the wizard (roughly the bottom 8 of his 32 sprite px, from his feet up), so he seems to walk behind the wall. The wall runs the full width of both halves and must line up at the seam. Same idea can apply to the other bridges if they have a front rail; author to decide after seeing it.
- For artist (author, 2026-11-20): the Heidan stairs scenes (stairs_s_base/mid/top, stairs_n_base/mid/top) are fine as they are: no overlay needed there.
- For artist (dev, 2026-11-20): the first six connector overlays (bridges) are in the game. His real feet row is 60 (head at row 28), not 57: dev moved the stone wall of the spring bridge down 3 rows (now rows 52-60); the rope rails were left as drawn. Use feet = row 60 from now on.

## Beach bosses: lamia and greater naga

- Status (dev, 2026-11-24): the Water spells, all six boss moves, both scene spells and both 64 px sprites are done and in the game. Only the entrance remains and it is optional: dev made it with code (the lamia's sea jump, the naga's sand burst); the author may still ask for `anim_<boss>_enter` strips.

- For artist (author + dev, 2026-11-20): **the beach bosses, lamia and greater naga** (both 64 x 64, `img/bosses/<boss>/`; the greater naga is today the 32 px sprite doubled, so redraw it at 64 and hand over both final sprites). Attacks follow the usual boss format (`anim_<boss>_<attack>.png`, frames 104 x 80 with the boss resting at (36, 12); a scene spell is a 256 x 64 strip `scene_<spell>.png` starting on frame `sceneAt`). Water look: teal, foam, droplets (the new Water school; the water spells in the game are placeholders until you draw them).
  - **Lamia (magical, 3 attacks):**
    1. `maelstrom`: a huge whirlpool spins up over the whole scene and pulls at the wizard (scene spell `maelstrom`, the boss raises her arms; mightier than a plain whirlpool).
    2. `tidal_wave`: she sweeps a wall of water across the scene from right to left (scene spell `tidal_wave`, like Doria's rune circle in weight).
    3. `serpent_gaze` (suggestion): a charming, hypnotic stare, rings of light from her eyes; it makes the wizard skip his turn like Medusa's gaze (boss effect, dev wires it). Own strip, no scene spell needed.
  - **Greater naga (melee, 3 attacks):**
    1. `tide_charge`: like Goro's charge, but he dives into a splash and vanishes at the middle of the run, then bursts up beside the wizard and hits (give the `path` row: the offsets per frame, with the jump from far to near at the vanish frame).
    2. `fury_slaps`: a quick flurry of tail and hand slaps, 6-8 hits with water splashes (like Goro's flurry).
    3. `coil_crush` (suggestion): he lunges and coils round the wizard, squeezes, and lets go; a heavy hit.
  - **Entrance (special, both bosses):** they **jump in from the sea at the top right of the scene**. They start small (far away, about 8 to 12 px tall, as if on the horizon), arc across the sky growing, and land on their place with a splash; the last frame is the boss resting at its normal place so the swap to the sprite is seamless. One strip per boss, `anim_lamia_enter.png` and `anim_greater_naga_enter.png`, **scene-wide frames of 256 x 64** (the whole scene, drawn over it; transparent except the boss, the splash at the sea and the splash on landing), 100 ms a frame, about 20 frames. The sea is the top-right corner of the beach scenes (la_playa2 to 6 have sea at the right; check the scene you draw against). The art must not depend on one scene's sea: keep the start high and to the right, off the walk line. Dev wires it (a new entrance kind) once the strips are in the review drop.
  - Leaving the scene after the fight needs nothing new (bosses do not leave).


## Taverns redesign

```
Date: 2026-11-21 19:45
Author's note: Taverns need to be redesigned by [[wa, the new walk line makes the wizard walk about the tables.
```

## Dice house: table and thrown dice (author, 2026-11-21; brief by dev 2026-11-24)

The dice are only shown in the text console today. The author wants the dice in the scene: a small table beside the gambler (the NPC player in the dice house scene, 256x64 like el_poblado_casadados / la_ciudad_casadados), and when the wizard sits in, tiny dice are thrown onto it.
- Table sprite for the two dice houses, placed between the gambler and the wizard's spot (the gambler's x is in the art; leave room for the wizard to stand opposite).
- Dice sets, by place: red dice for the City, wooden dice for the Town, bone dice (white-yellowish) for the desert. Faces 1-6 each (the console uses 20x20 d1-d6 in img/objects; the scene ones should be tiny, about 6-8 px, readable on the table).
- Thrown dice: a short roll frame or two (tumbling) per set, plus the resting faces.
- The desert has no dice place yet: the tent is the inn, tavern and gambling house. A small table or mat inside the tent scene, with the bone dice, would do.
Open for the author: other games later (shut the box, sevens) would reuse the table.

## Swamp stage 4: the firepit is on the walk line (author, 2026-11-24 11:25)

```
Game test
Zone: Swamp, stage 4 (el_Pantano4), runa5 boss fight scene
Date: 2026-11-24 11:25
```
The scene needs to be modified: the firepit sits on the walkable line, so the wizard walks through it. Move or redraw it off the common walk line (as an overlay if it must stand in front, per the connector rule that obstacles go off the walk line or become overlays).


- el_Desierto4 (author, 2026-11-24): the scene art shows a mine mouth the game does not use as a mouth (the Desert's real mine mouth is elsewhere). Redraw it as collapsed or rubble (a caved-in entrance), same scene otherwise. No code change.


- New scenes for explore quests (author via dev, 2026-11-24): these key places are named in the quest texts (src/data/questTexts.js, SPOTS) but no scene shows them yet. Draw each as a new stage of its zone, or redraw an existing one if the author prefers; dev ties the quest to the scene once it exists. Each scene is a place he can stand in and "see": Castle: the old watchtower with a view over the valley. City: the market square (loud and bright) and the fountain in the middle. Town: the round huts glowing at dusk. Grotto: a hall of crystals hanging from the roof, and the still underground pool. Tower: the top of the tower with the whole coast below. Forest: a clearing full of fireflies, and the oldest tree as wide as a hut. Swamp: the hidden walkway over the bog that keeps boots dry. Dunes: a dry well with a story. Tundra: an ice cave, blue as the sea. Options first in the art console, as usual.



- Hunters hut trophy room (author via dev, 2026-11-24): a second scene inside the hunters hut (img/guild/): the other side of the round hut, a plain empty wall with no door, where trophies will be hung space by space in a zigzag (not in a line) to use the space. Draw the wall with room for about 15 plaques of 32x32 (the 15 boss trophies are item_trophy_<boss>.png) and leave the plaques out, dev draws them. After reporting he walks here, hangs the trophy and leaves. Options first in the art console.
- Rare hunt proofs (author via dev, 2026-11-24): a hunted rare keeps nothing special and no cut: draw a small container by enemy type (little box, bottle, bag, pouch, jar...) as its proof, not a trophy, 32x32 like the item sprites, same wooden/plain look but clearly a proof and not a trophy. List the rare enemy types (rare:true in src/data/enemies.js, one container per type, not per sprite) and offer options first.

- Rare proofs, lump similar ones (author via dev, 2026-11-24): the 18 proofs in style C are approved. To keep it simple, families that look alike share one container: e.g. esqueleto and golem the same box, animalejo and the other bagged ones the same bag. Only containers that differ in colour or shape stay separate. Report the groups (which families share which file, named by the shape and colour, e.g. proof_box_grey.png), so dev maps families to files.
- Capricor trophy (author via dev, 2026-11-24): el_capricor is the one rare that gets a real trophy, a rare rare with a story. Its head, look C (outlined piece on the wooden plaque, 32x32, item_trophy_capricor.png). It is hung on the MAIN wall of the hunters hut, perhaps above the table: tell dev the spot (x, y in the 256x64 scene of el_poblado_cazadores.png) where a 32x32 plaque fits.


## Rescuers, the miracles again, and learning to draw folk (author via dev, 2026-11-26)

- **Redo the miracle Wrath/Smite for the tall viewer (author 2026-11-26: Sanctuary is NOT needed, it sits on top of the wizard, drop it)**: see the BIG ANNOUNCEMENT at the top. New options in the review drop; the author picks.
- **Learn to make new folk first (artist task)**: study the pictures in wizardidle-review/ToLearn/ (1050512585.png, 1050665451.png, 1050665571.png, VFTILES3.png) and the existing townsfolk sprites, and write down the method (proportions, outline, palette, shading, idle frames) so you can create new people in the game's style. Test it on the rescuers below.
- **Rescuer sprites (new folk, no skeletons or spectres)**: the pagans of the caravan (3 or 4 different people, a fire pit scene), a shaman, a gravedigger. All in the same style as the townsfolk; ask dev for the sprite size and walk/idle frame layout.
- **Scene: the caravan fire pit**: a night camp with a fire pit and the pagans around it (256x96). He wakes next to the fire.
- Staging (author, dev will build it): no lifting animation of the wizard. He fades out, a dream or nightmare plays (the existing dream system), and he fades in next to the rescuer: beside the fire pit with the pagans for the caravan; in place beside the shaman, gravedigger or ghost.
- **Shaman = the druid (author, 2026-11-26)**: use ToAddToInspire/HumanDruid06.PNG (a robed druid with a staff; the other HumanDruid01 to 08 and 31 are variants) as the shaman with small changes (herbs, bone or feather trinkets, so he is not just the druid unit). No new shaman from scratch.
- **Caravan mule (author)**: ToAddToInspire/Mule.PNG goes into the caravan; grow it to match the game's scale (the wizard is 32 px tall; the mule should read as a pack animal beside the pagans, loaded with bundles and the fire pit gear). Add a small idle (ear flick, tail).

- **Divine orders as icon-only buttons (author via dev, 2026-12-01; final list 2026-12-01, for_implementation_faith.md section 14)**: the order plates carry text that overflows when large, so the orders become self-explanatory pictures with no words. **Your symbol is always the ankh of the altar scenes**, the same drawing everywhere; never a cross (the cross belongs to other deities). If the Chapter II shrine art (yours, half-forgotten, and its shattered state for X) was drawn with a cross, it becomes the ankh too. The author's rough, off-style ideas are in wizardidle-review/ui/icons/ "ideas for divine orders Icon Sheet.png" (subjects only, not game art). **Nine orders, one icon each:**
  1. **Pray at a shrine:** the wizard kneeling before a small stone altar topped with the ankh, a few plants at its foot.
  2. **Pilgrimage:** a map scroll with a dotted red route ending at a tiny ankh mark (the walking wizard with pack and staff only if it still reads).
  3. **Find the hidden shrine:** a vine-covered rock niche with a small glowing ankh inside and light rays.
  4. **Find a knowledge statue:** a small stone statue holding an open book.
  5. **Make a donation:** a hand dropping a gold coin.
  6. **Hunt in my name** (kill animalejos in one region): a sword point down with a small ray of light, an animal paw print at its foot.
  7. **Cleanse a cursed place** (kill corrupt enemies): a white-gold drop of light falling on a sickly green-black blot (the rancid look of Duenon's water).
  8. **Climb to hear me:** a mountain peak with a bright star shining above it.
  9. **Make a gigantic donation** (only offered when he has gold to spare; file order_icon_donation_big): a heap or open chest of gold coins, clearly bigger than the single coin of order 5.
  Each must read as one shape at button size; no candle (it means belief on this scroll) and no speech bubble (it is the quest-offer bubble). Redraw these in the game's own pixel style and palette (same outline, shading and the rock look of the existing order_plate_* and icon_order_*_mid in img/ui/faith/), reading clearly at small size. Replace the wide plate with a smaller SQUARE rock-style button, like the buttons of the main UI but a little larger, with the picture inside and no label: normal, pressed and disabled states (same naming as order_plate_*), the picture drawn into the button (or as a separate icon if it must stay swappable). Options first in the art console (start with one or two icons, then the set); tell dev the final sizes. The sheet's goblet is not used.
- **Faith ribbon icon to match the ankh (author via dev, 2026-12-01, later, low priority)**: icon_faith_faith (the Faith ribbon icon) may be redrawn so its ankh is the altar-scene ankh. Options in the art console when there is time.

- **Straight isometric furniture everywhere (author via dev, 2026-12-02, FUTURE, after the tower rooms)**: most furniture in the old scenes is drawn diagonal (corner towards the viewer). The author likes the STRAIGHT view used in the new Tower rooms (front face parallel to the viewer, top visible, thick outlines, floor shadow to the right; look at tall_la_torre_mapa, estudio, dormitorio) more, and finds it nicer and easier to fill with statues and props. Later task: redraw the furniture of the other scenes (taverns, inns, huts, castle and city interiors, tables, beds, chests, benches...) to this straight style, scene by scene, options first on one scene, keeping the walk line (row 92) clear. Not before the Tower rooms are approved.


```
Date: 2026-12-03
Author's note (via dev): remove the drawn stair door from la_torre_pentagrama (la_Torre13, floor 3) and la_torre_antesala (la_Torre4, floor 1). They do not lead to the actual stairs, so they must not show a door. Tall and short files.
```

```
Date: 2026-12-03
Author's note: for @artist, filling scenes (docs/plans/SCENES.md "Kickoff decisions"): dev builds the engine first with placeholders. Then you cut floors, props and a front layer for city to the bridge (the wizard's path never blocked, props he can pass behind). Wait for dev's go before drawing.
```


## Furniture: straight, not diagonal isometric (author, 2026-12-03, via dev)

The wizard walks along the walk line, so furniture drawn in diagonal isometric perspective fits badly with a side-on scene. Please:
1. Go through the interior scenes (inns, taverns, houses, shops, cabins, the Tower and Castle rooms, tents...) and LIST every scene whose furniture is diagonal isometric. Show the author the list in your report (scene, which pieces).
2. Redraw those pieces straight (front or side view, like the rest of the scene), keeping the scene's style and size (256 x 96). Drop the new versions in the review drop for the author to approve; never touch img/.
3. KEEP as they are: the innkeeper's bar table and the tavern (taberna) bar table, wherever they appear. They fit well.
4. Also check the props (img/objects and the scene props) and tell the author which ones are in diagonal isometric perspective. List only for props; redraw only if the author asks.

- Border Bosque-Tundra (author, 2026-12-04): draw the border scene between the Forest and the Tundra, same size and style as the other borders in img/places/borders (e.g. border_pradera_dunas); drop it in the review drop as border_bosque_tundra.png for the author to approve. Dev wires it afterwards.

Moved from the dev inbox 2026-12-08 (author approved sending to the artist):

```
Date: 2026-11-27 08:05
Author's note: the caravan resque scene need to be revamp
```


```
Date: 2026-11-27 10:20
Author's note: [[wa improve past wizard gost, the lower part is weird, a little longer can be good
```

```
Date: 2026-11-29 10:14
Author's note: [[wa the tall version of el_bosque4 has some floating pixels on top of the spiderwebs
```


```
Date: 2026-11-29 10:16
Author's note: bosque_altar is having a weird arc on top of the ank, we can modify that, it is better to have a continous like of trees
```


```
Date: 2026-11-29 10:52
Author's note: trapdoor in healers cabin is very drawer-looking now. can we improve that [[wa
```


```
Date: 2026-11-26 09:48
Author's note: cueva6 needs that the little water has a small wall opening and look like a little cave with the pond inside
```


Moved from the dev inbox 2026-12-08 (author approved):

```
Game test
Wizard: level 205, HP 4603 / 4603, gold 166700, faith 15384
Zone: Dunes, stage 2
On the scene: nothing
Speed x1
Date: 2026-12-05 06:37
Author's note: i  would like to switch the purple portal for the blue portal in positions, being the blue (city) in the middle of all of them
```








```
Date: 2026-12-04 21:33
Author's note: statue in the castle (el_castillo_estatua) needs to be moved a little away from the walking line (dev check: the wizard stops at sprite x 72-104 and the statue stands at about x 108-150, so it is the scene art)
```

Moved from the dev inbox 2026-12-08 (author approved):

```
Date: 2026-11-29 16:59
Author's note: we need a little pier outside the city
```


```
Date: 2026-12-05 07:10
Author's note: blink spell is good but isi skinda exaggerated, i need artist soft it a little bit
```


```
Date: 2026-12-05 07:12
Author's note: water prop in swamp is not good,
```






```
Game test
Wizard: level 3, HP 27 / 44, gold 40, faith 96
Zone: Forest, stage 6
On the scene: nothing
Speed x1
Date: 2026-12-05 13:41
Author's note: this tower need polish the area were it is , it looks like crushing some trees
```


```
Date: 2026-12-06 15:31
Author's note: Fix caravana props, some logs are on top of strangers, remove props
also talking about props, i need artist to check C:\Users\camayal\OneDrive\Documentos\GitHub\wizardidle-review\ToAddToInspire

and 

C:\Users\camayal\OneDrive\Documentos\GitHub\wizardidle-old-ideas\unorganzed_sprites\Sprites\Tiles Gervais

to extract all possible props we can use, in that way we can avoid some props that are not working wwell (the ones that are too flat).
```


```
Date: 2026-11-29 11:07
Author's note: we need to indicate clearly what is the dice houses in the scene art with a poster or similar.
```


Moved from the dev inbox 2026-12-08 (author approved):

```
Date: 2026-11-26 09:48
Author's note: lamina7 y lamina6 (now the borders border_cueva_mina_w and border_cueva_mina_e, 2026-12-01; for artist) need rework on the tall scene the junktion is not nice, perhaps the overlay need to be considered in the artistic desing
```


```
Date: 2026-11-28 20:03
Author's note: Full tower needs some improvements. I love bannes and win 5 floor windows in version a, but  i love windoes for floor 4 and 7 in version c.

So in summary, a version full_a with floor 4 and 7 from version full_c.

so version d would be a mix of both towers.

not sure about the snowy aspect in version c. 

Additionally, y put some images about "mage towers" i think a full column-like building like now is not very interesting, changes in width give aa very intersting aspect to the tower, for example:
C:\Users\camayal\OneDrive\Documentos\GitHub\wizardidle-review\wizard-tower-screenshots-1.png
C:\Users\camayal\OneDrive\Documentos\GitHub\wizardidle-review\f0f7756c90f0128c7a440e01b645ddc2.jpg
C:\Users\camayal\OneDrive\Documentos\GitHub\wizardidle-review\d77d1a10823fba1705ae41e1f58b16bc.png

Say [[wa that get inspiration from these to see what we can have, from version d create 3 to 4 drafts
```


```
Date: 2026-11-29 11:10
Author's note: BIG artist task. expand all the scene spells to the new scene viewer dimensions
```


```
Date: 2026-12-05 07:08
Author's note: ask artist to create some props for filling scenes per habitat were the wizard can use blink, so little obstacles, for example a bounder in the grotto, a lava patch in the magma chamber,  some logs on the road. we need to specify those props are walk obstacles, so when the filling scenes have them  we need to adapt them properly
```


```
Date: 2026-12-06 15:32
Author's note: we need minimap for village and city
```


```
Date: 2026-12-08
```

## Relics: ten permanent-bonus relics (author, 2026-12-08; picked by dev)
Author's note: relics are like finding a status but permanent, and their boost is bigger than one statue visit (a statue is +2 steps of one stat; a relic is about +5). Each needs TWO pictures: an inventory icon (small, same size as the other inventory/bag icons; check them first) and a scene version (the object lying in the scene or in a chest, same scale rules as the other scene props). We want a nice variety of shapes and materials, and each must hint at the bonus it gives. Show options first as usual: a few hand-made options on ONE relic, the author picks the style, then batch the rest. Names, bonuses (stat names as in the game), and a drawing hint:
1. Knight's gauntlet: attack chance (an iron glove, dented).
2. Archmage's rod: magic mastery (a short rod with a glowing crystal tip).
3. Serpent-scale charm: polymorph mastery (a coiled scale on a cord).
4. Imp's eye: critical chance (a small red eye gem in a claw setting).
5. Executioner's whetstone: critical multiplier (a worn grey stone with a notch of red).
6. Healer's phial: healing chance (a stoppered glass vial, soft green-white glow).
7. Saint's reliquary: restoration knowledge (a tiny gilded box with a cross or sun).
8. Miser's purse: avarice, more loot (a fat pouch tied with a coin on the string).
9. Wanderer's boots: wanderlust, moves on faster (one worn travel boot with a feather).
10. Pilgrim's medallion: devotion (a round medallion on a cord, also a belief relic).
Also two story relics, same two pictures each, quieter and older looking: Shard of the Divine crosier (a broken gold staff tip) and Letter from a fallen wizard (a folded, sealed letter). Dev will wire them when approved; the ids are relic_<name> (e.g. relic_gauntlet), icon_ prefix for the inventory version if the media rules need one: tell dev the final names.

- el_bosque8 (firefly clearing) is a night scene: redo it as a plain day scene, with the glowing insects on their own layer that the game shows only at night (author, 2026-12-08; changed 2026-12-11 in docs/plans/DAYNIGHT.md, it is the only scene with the night flag).

## Dice achievements: icons (dev, 2026-12-09)

New achievements without an icon yet (53x53 picture layer, `logro_<name>.png` in img/ui/achievements; frame and seal come by themselves): `logro_shutbox` (Perfect shut box!, rare: a box with every tile flipped down), `logro_mythicalseven` (Mythical seven, legendary: six dice, three of one number and three of the other, glowing), and `logro_sevensall` (renamed Seven seven seven, rare: three pairs of dice making seven).

- Escort traveller (dev, 2026-12-09): the escorted traveller is a still 32x32 road stranger (img/story/stranger_*.png) drawn behind the wizard. A 4-frame walk strip per stranger (like anim_walk) would make them walk with him; a "hides" pose is optional.
- Achievement icon needed: logro_escort "Safe passage" (finish an escort); a traveller beside a road sign or a lantern is a thought.

- **Riot torches, complete them now (author, 2026-12-09):** the author's four torches for the Crown tab of the Faith scroll (plans/MAIN_QUEST.md, art table row VII): unlit and lit states, finish the set so dev can wire the riot meter. The riot fills as mage hunters die and slows when the wizard spares them; four torches = four steps. Drop in the review drop, options first.

- **Exit nudge (author, 2026-12-09):** the glow that shows when a nudge sends him through an exit (spellDoorGlow, 6 frames of 32x32, img/effects/spells/) should be a golden, angelical arrow, not an arch.


## Map marks for the Chapter I homes (artist, 2026-12-10, for dev once the author approves)

In the review drop: map_mark_camp_a.png (caravan wagon, Path A), map_mark_hut_a.png (shaman's hut, Path C), map_mark_shelter_a.png (old shelter, Path B: hobbit house, low round mound with dark round door and chimney, NOT a lean-to). Each 7x10, same palette and bottom shadow row as map_mark_cabin, so w 7, h 10, dx 0.5, dy 1 as CABIN. Copy to img/ui/ without the _a (map_mark_camp, map_mark_hut, map_mark_shelter). Wire in src/mapMarks.js: `home_*` keys -> shelter; `rescuer_<kind>@<scene>` -> camp for the caravan kind, hut for the shaman kind (replace the CAMP = CABIN stand-in).

**Shelter look (author, 2026-12-10):** the old shelter (Path B) is a HOBBIT-STYLE house: a round grassy mound with a round wooden door, stone surround and a small chimney. The wired prop is img/objects/prop_shelter_out.png (option B in wizardidle-old-ideas/art-options/mainquest/). The camp and hut map marks (map_mark_camp_a, map_mark_hut_a) are approved; the shelter mark is redrawn as the mound (2026-12-10; the lean-to is in wizardidle-old-ideas/during version 2 dev/map_mark_shelter_a_leanto.png). Map ink has no green, so the dome reads by shape (same 4 colours as map_mark_cabin).

**Wired 2026-12-10:** map_mark_camp, map_mark_hut and map_mark_shelter are in img/ui and used by src/mapMarks.js. Nothing left for the artist here.

## Mora, the secret library boss (dev, 2026-12-11, author's order; replaces the Cigotuvis notes)

The Cigotuvis monster is renamed **Mora**: a keeper of forbidden knowledge met in the Tower library and scriptorium. Design it INSPIRED BY Hermaeus Mora (Elder Scrolls: a writhing mass of tentacles and many eyes, the colour of old ink and sickly green light), but our own creature, no copy of any official art, symbol or likeness. The current stand-in is img/bosses/mora/mora1.png (the old cigotuvis.png); mora2.png and mora3.png are only that sprite blown up 2x and 3x by dev, to be replaced. Drop everything in the review drop under mora/, options for the author to pick in the art console.

1. **Three sizes of the same creature**, each drawn at its own size (NOT scaled from one another), transparent, feet/base on the bottom row: mora1.png 32x32, mora2.png 64x64, mora3.png 96x96 (the huge one fills the scene's height). Each time he appears, one of the three is picked at random. Give 2 or 3 options of the look first (a/b/c on the 64 px one is enough), then the other sizes of the chosen look.
2. **Three spells of his own**, a fluorescent, glowing green (school unknown: not arcane, nature or any of the wizard's schools), based on the same Hermaeus Mora mood: e.g. a rain of glowing green glyphs, tentacles of green light reaching from the ground, an eye that opens over the wizard and stares. Same strip format and size rules as the existing enemy spells in img/effects/spells/ (look at spellChispasGreen_8.png, spellRainGreen_24.png for frames and size); name them spellMora<Name>_<frames>.png. Until they are in, Mora casts the Forest's green spells as stand-ins (data/zones.js la_Torre bossSpells.mora).
3. **Achievement icon logro_mora.png** ("The eyes between the pages", first kill of Mora): an eye opening among book pages, tentacles between the leaves; 53x53 like the others in img/ui/achievements/.

Dev already does the entrance in code (he seeps in from another dimension: rows rippling, blending with the scene, ui/entrances.js `phase`); if the artist has a better idea for it, a short strip is welcome too (optional).

**Artist drop (2026-12-11), review/mora/, waiting for the author's pick:**
- Look options, each drawn on its own at all three sizes: A ink eye (floating ink mass, one great eye), B hooded keeper (living cowl, three eyes in the void, holds a glowing book), C eye stalks (mound with a glowing spine-maw, eyes on tentacle stalks). Files mora1_a/b/c.png 32x32, mora2_a/b/c.png 64x64, mora3_a/b/c.png 96x96; base on the bottom row. mora_options_sheet.png is a contact sheet (not indexed).
- Spells, frames 30 px + 1 px gap (31 per frame): spellMoraGlyphs_24.png (glyph rain, 24 frames), spellMoraTendrils_16.png (tendrils from the ground, 16 frames), spellMoraEye_16.png (eye opens over the wizard, 16 frames). Dev writes the frame counts (24, 16, 16) into data/spells.js `frames:`; the loader ignores the number in the name.
- Icon logro_mora.png 53x53.
- Dev, once the author picks: copy the chosen look as img/bosses/mora/mora1.png, mora2.png, mora3.png; the spells to img/effects/spells/ and point la_Torre bossSpells.mora at them; logro_mora.png to img/ui/achievements/ for the Mora kill achievement. Rejected options go to wizardidle-old-ideas/art-options/mora/.

**Author's pick (2026-12-11):** NO sizes (dropped: they do not fit the game); Mora is one 32x32 sprite. Look **A** at 32 px (mora1_a.png) is wired as img/bosses/mora/mora.png. The old Mora sprite (the cigotuvis) is now the chaos spawns' rare, img/enemies/el_caos/el_caos7.png. Still for the artist: **the pupil of mora1_a** may be changed a little so the eye recalls Hermaeus Mora's (author's words: "resemble the elder of scrolls guy"), our own drawing, no copy of official art: 2-3 options in the review drop as mora/mora_eye_<a-c>.png (32x32, same body, only the eye changed), they replace img/bosses/mora/mora.png. The other looks and sizes (mora1_b/_c, mora2_*, mora3_*) go to wizardidle-old-ideas/art-options/mora/. The three spells and logro_mora wait for the author's verdict.

**Artist drop, eye options (2026-12-11):** review/mora/mora_eye_a.png (round black staring pupil, bright green ring), mora_eye_b.png (horizontal black slit), mora_eye_c.png (dark iris ring around a glowing green core): 32x32, body of mora1_a untouched, only the big eye changed; each replaces img/bosses/mora/mora.png. Dev, once the author picks: copy the chosen one over img/bosses/mora/mora.png. The unpicked looks and sizes are in wizardidle-old-ideas/art-options/mora/.

**Eye B picked, goat pupil (2026-12-11):** review/mora/mora_eye_b2.png (wide bar pupil, green iris above and below, highlight) and mora_eye_b3.png (bar pupil with flared ends): 32x32, body of mora1_a untouched, the big eye redrawn a bit larger (11x7) so the bar reads as a pupil, not a mouth; each replaces img/bosses/mora/mora.png. Eyes A and C moved to wizardidle-old-ideas/art-options/mora/. Dev, once the author picks: copy the chosen one over img/bosses/mora/mora.png.

**Spells (author, 2026-12-11):** spellMoraGlyphs_24 and spellMoraTendrils_16 approved and wired (img/effects/spells, data/spells.js, la_Torre bossSpells.mora). spellMoraEye_16 waits until the goat pupil is chosen (it should match Mora's eye); logro_mora still awaits the author.

**Eye (author, 2026-12-11):** B3, the goat pupil with flared ends, is wired as img/bosses/mora/mora.png. Next for the artist: redraw spellMoraEye_16 so its eye has the same goat pupil (B3); dev wires it when it is in. Move mora1_a, mora_eye_b and mora_eye_b2 to wizardidle-old-ideas/art-options/mora/.

**Eye spell with the goat pupil (2026-12-11):** review/mora/spellMoraEye_16.png redrawn: the eye over the wizard now has B3's pupil (horizontal bar, flared ends); same format, 16 frames, 30 px + 1 px gap. The old slit version is kept as wizardidle-old-ideas/art-options/mora/spellMoraEye_16_slit.png. mora1_a and eyes B, B2, B3 moved there too (B3 is in img). Dev, once the author approves: copy it to img/effects/spells/spellMoraEye_16.png (frames: 16).

**Wired 2026-12-11:** spellMoraEye_16 (goat pupil) is in img/effects/spells and Mora's spell list. Only logro_mora awaits the author.
