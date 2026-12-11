# To test in the browser

Everything dev built without a browser (no node on the dev machine) and has not seen running. The author deletes a line when it has been tested and works. Dev adds a line here for anything new it could not run (not in dev-notes or ideas.md any more). Details of each item: docs/dev-notes.md, CHANGELOG.md, ideas.md.

## Scenes and art (2026-12-01)
- [ ] Every scene still loads after the move (all 202 files now at img/places/<zone>/<scene>.png, no tall folder): walk each zone, the connectors, the border, the healer cabins (places/curandero/) and the tower (la_torre_* names); watch the console for 404s.
- [ ] The viewer and frame (img/ui/frame.png, 96 rows) look right at the start of the game, with no flash of a wrong size (the tall switch is gone from the code, layout runs with SCENE_ROWS from the beginning).
- [ ] Spells, Mercy shield, scroll heights and the Wrath strike still line up in the 96-row viewer.
- [ ] The 5 healer cabin backgrounds and the volcano-to-mine door (mouth_volcan_mina) show their new art.

## Travel, connectors and walking
- [ ] The five new borders both ways (border_pradera_pantano, border_pantano_pradera with its flipped art, border_pradera_dunas, border_cueva_mina_w and _e with their front overlays); the old stages la_Pradera11/12/14 and la_Mina6/7 are gone, so check no map spot or link points to them.
- [ ] Bridges, stairs, cave and mine mouths, the ladder, the pier (dead end, 3 s stop): every walk both ways, openings (mouthDoors), mirrored strip east to west.
- [ ] One arrival rule after every connector walk; the pier visit crosses its bridge; road strangers walk in and out.
- [ ] Gruta mouths (mouth_gruta_cueva, the big canyon entrance mouth_dunas-pradera_gruta with front overlays); Dunas2 underground inn.
- [ ] Spare scenes el_Bosque11 (lean-to, near el_Bosque2) and el_Pantano11 (hollow-tree hut, near el_Pantano3) show as unlinked dots in Modes > Travel (2026-12-10); move them with "change coord" if the spot is wrong, link them, Save verdict, reload, and walk in. The hunters' hut el_Poblado6 still has its dot (the graph tool used to skip lines with a district).
- [ ] Regions walk in the dev panel, Travel mode tools (Modes > Travel), crossFight un-mirroring after the last spell.

## Houses, dice, inns
- [ ] Dice house table and tumble (City, Town), the gambler, the desert tent dice (door x 180), the trophy room of the hunters' hut.

## Quests, strangers, healer
- [ ] Quest system end to end: offers at inns and boards, wanted posts, props behind the wizard, strangers and bubbles, delivery to a stranger recipient, secret quests (prism, rune, medusa), quest history, quest route on the map, one boss hunt per wizard, subject cooldown.
- [ ] Healer cabin on a quest (src/cabin.js, four looks), Information scroll, hunters' guild report.

## Faith and rescuers
- [ ] Faith steps 1 to 8: candle and belief meter, own prayers and milestones, unanswered prayers, god's face and the miracles (Mercy, Wrath strike), invisible hand, winning back (sign, pilgrim, dream), free revive.
- [ ] Rescuers: pagan caravan camp and carry-away, gravedigger, shaman walk-in, rescue scene fade and dream, story locks (chapters VI and VII).

## Other
- [ ] Guild report scene (2026-12-01): scribble bubble on the wizard, then on the hunter; boss trophy: hunter flips and walks right, wizard follows, hunter walks in at the wall and turns, wizard stops under the next plaque, plaque shows and leaves the inventory, then pay; Capricor: wizard beside the hunter, head appears, walks back; plain hunt: paid in the hall.
- [ ] Rainbow and the seven spectra (fusion, prism, achievement logro_spectra).
- [ ] Second tab dimension (read-only second tab, claim) and the 29 wired creature sounds.
- [ ] Scroll tabs and the scroll jumping fixes, tabs remembered, stats pages (quest.*, revive.*, explore.pier, travel.crossing*).
- [ ] The five small notes of 2026-12-01 (trophy room order, miracle rules, ghost float and heal, read-time setting, Midas escape).
- [ ] Art mode: a scene_* strip of 96 rows shows with its 256 x 96 frame (frame height now read from the file).
- [ ] 96-row scene spells and overlays (2026-12-01): cast a few spells and watch boss attacks (lightning with its storm cloud, rains, divine light, maelstrom, meteor shower, rune circle): they now cover the whole 96-row viewer (sceneFxCanvas, ui/bossAttacks.js) and line up with the old lower 64 rows. Check the 15 overlays (bridges, stairs, la_mina6/7, caravan camp) sit right in front of their scene, and quest bubbles still sit above heads (overlay canvas is taller now, y shifted in render.showBubble).
- [ ] Stats and faith pages hide lines still at none (src/ui/statsPages.js, line() and tidy()): a fresh wizard shows only lines with something in them and no empty section titles; lines appear as stats become non-zero; Name, Level and Completion behave.
- [ ] Faith meter redraw (img/ui/faith/, beliefMeter in src/ui/statsPages.js): thinner lit band, bigger candle (64x48 frames, flicker over 256 px), the needle still sits on the stone ring and sweeps with the lit glass, the lost window is the dark one (option A) with the cold candle; check all four belief levels.
- A rescue by caravan/staff: the dream line in the console reads as a full sentence (e.g. fall.carried, light.stair).
- Divine orders: three square rock buttons with icons on the Faith scroll's Quests page (size 4.2em, border-image rim, press moves the icon, atheist greyed with hover text)
- Hunt in my name order: button appears at the start, hunts 3-5 animalejos in Prairie/Cave/Forest then completes; hidden-shrine button appears at level 30; buttons grey during the wait; atheist sees shrine buttons greyed and hunt open
- Quest bubble: board, inn host, stranger calling out and the parcel recipient show the 26x22 bubble with the right scroll, not mirrored wrongly on the left; offer line in the console starts with the little scroll
- Nudge at a rune, statue or book: a followed nudge only raises the chance the study works (+0.3), it can still fail; the 'guided / sudden inspiration' line shows only on a success after a nudge
- Nudge interrupts: touch the shelves (or a shrine/exit spot) while he walks out of the scene toward it side: he stops where he stands and goes for it; a spot behind him does nothing and costs no faith; while he studies a rune/book/statue a followed nudge elsewhere drops the study; in a fight nothing is interrupted
- Hunt rewards: finishing a wanted hunt, a boss hunt or Hunt in my name gives XP and gold (console line has both, purse goes up, Stats > Gold shows From quests)
- Caravan rescue (Prairie/Desert/Dunes, fall with ~2 min wait): the caravan walks in right to left (hunter first, stops beside the wizard), fade + dream, then the camp: fire near him, five folk and the mule without overlaps, a bit higher than him; console 'thanks the caravan and leaves them N gold'; he walks right in front of the camp, scene reloads without the camp and he walks in ready for the next event; Stats > Gold shows Given to the caravan
- Shaman rescue (Forest/Swamp/Tundra fall): after the green herb healing the console says he pays N gold (or has nothing); story helpers (levels 130-148, 190+): the regular heal spell shows when the light is back
- Bubbles: after a quest bubble (stranger, board, post, inn host) nothing stays at the giver's spot once he leaves or the scene changes; caravan: pagans walk facing left, mule right, wizard leaves the camp to the left and arrives from the right of the next scene
- Tower pan (2026-12-02): first arrival of a new wizard at the Tower: camera climbs la_torre_full (7 s), 3 console lines, then he walks in; not again for that wizard; Stats > Travels line. Check the bottom of la_torre_full matches the tower exterior scene.
- Tower scenes (2026-12-02): walk la_Torre1-5 and the altar/statue: pictures still load after the rename (media.js FILE_OF); la_torre_exterior is the new crop.
- Tower scenes redrawn (2026-12-02): walk la_Torre1-5, the altar and the statue event: pictures load, hotspots (shelves, palantir, doors in la_torre_galeria / pentagrama) still sit on their props, and the wizard walks clear of furniture.
- Tower map pile (2026-12-02): open the map in la_Torre1-5 (or the altar): pile over the world map, marker in the room; tap the floor column squares (page slides up from below, old top settles crooked, scroll sound); tap a crooked page; resize the window with the map open; `?tower=3` in dev shows it anywhere; Stats > Travels 'Tower map pages turned'. Dev travel tool: the f7..fb2 buttons show the floor maps with the labels, add a point there and save: check tools/travel_graph.py still regenerates src/data/travelGraph.js.
- Floor 7 map labels line up with the dotted slices; calabozos/carcelero scenes look right
- Tower map: swipe up/down on the pile changes floor (phone); label tidy on floors 7, 4, 3, B1
- Tower exterior point (2026-12-02): travel Tundra to the Tower arrives on the exterior picture (stage la_Torre1); Travel tool, ground map: the exterior sits at 103,84 with gate_la_torre below it; Tower G map shows gate_la_torre_in at the door
- Tower gate walk (2026-12-02): first arrival = exterior + pan; later arrivals show gate_la_torre; once gate_la_torre_in is linked to a room, exterior to room fades through the gate and back; exploring on the exterior with no rooms linked just walks through the scene
- Tower rooms as stages (2026-12-02): la_Torre2-37 are the rooms (zones.js, names in towerFloors.js TOWER_ROOMS); travel console shows them grey on their floor maps; from the exterior he walks the gate to the vestibule and on; each room shows its own picture; the portal room shows la_Torre22 (open) or la_Torre23 (sealed) by portalScene (sealed now); room gallery hotspots are on la_torre12; stats page shows "Tower rooms seen". Everything is open from level 1 until the story locks exist.
- Tower story locks (2026-12-02): at level 1 only the exterior, G, floors 1-3 and B1 are walkable (travel console: use dev level); 139 opens floors 4, 5 and the throne room; 140 the portal room (sealed look), floor 7 and B2; 149-199 floors 6 and 7 unreachable; 190 the portal room shows la_Torre22 (open look); 200 floors 6 and 7 reopen
- Tower: at lvl 1, travelCost/route to a floor 4+ room must be Infinity/empty; at lvl 139 they open (src/travelGraph.js from()).
- Secret routes (2026-12-02): dev 'Learn secret route: duenon_pentagram' (Quests group); then from el_Duenon5 the Tower's Pentagram study (la_Torre13) is a destination, and back, even at level 1; Stats shows 'Secret routes learned' and Secrets found counts it; chests (config.secretRoutes.pChest .01) can teach it. swamp_cistern is not ready (waits for art).
- Swamp sewer route (2026-12-02): dev level 140+, 'Learn secret route: swamp_cistern'; from el_Pantano1-3 the Cistern (la_Torre36) is a destination: he walks into the open-gate mouth, fades, steps into the Cistern. Check the twin's start x (128), water rows 87-95 under the wizard, closed grate shown below level 140 (scene viewer), swamp_cistern not learnable below 140.

Tower map pile: open the map inside the Tower, tap the x on the pile corner (closes, marker on the Tower gate of the world map), tap the Tower on the world map (pile opens again, on the ground floor if outside). Check the tap target position on the new ground map, and a window resize with the pile closed.
New ink ground map (mapa_ink6): check the city, town, Tower, bridges and grotto points still line up in Modes > Travel.
Map wizard marker: the red-ink wizard stands with his feet on his point on all three maps and on the Tower page; check size on a phone, and on busy areas (mountains, forest).
Quest X on the map: take a quest that names its place, open the map; the red X sits centred on the goal, on the right layer page.
- Map wizard: his feet should sit on the old bubble-tip spots (world maps and Tower pile).
- Tower first visit: after the pan the picture fades into the gate scene, no flash of the old scene.
- Tower rooms: never leave straight to the Tundra (only from the exterior, via the gate).
- Tower floor change: walks to the stair room's door (x 200 provisional), fades, crosses la_torre_escalera, fades into the other floor; floor 7 walks out right. Check up and down, and that the origin scene does not flash.
- Tower stair walk stops at each room's marked door (jailer's room: door on the left).
- Hotspots mode: la_Torre31 (calabozos2) thumbnail and scene load.
- Dev scenarios 'Tower walk: first visit...' and 'back again, random rooms': check the console lines, that no room is missed, doors and stairs each way, and the gate scene (never the plain exterior) after the first pan.
- Tower: walking is floor by floor (never G to floor 7), the gate walk (gate door, fade, vestibule door and back), no re-walk into the same scene; gate/stair scenes listed in Hotspots > Tower.
- Tower stairs: fade in the middle of the stair scene (up, down, floor 7), landing at the new floor's stair door and walking right out into the next room; calabozos2 (la_Torre31): walks in, stops 3 s, walks back left into la_Torre30 entering from its right. Stair door x of the stair rooms is still provisional where no door is marked.
- Tower multi-floor climb (G to 3, dev walk or a quest): only stair scenes between, fade in the middle of each, last one walks right into the room at its stair door; single floor hop looks the same.
- Soft fade on every plain scene change (feel: not too slow for idle play, nothing stuck dark, god nudge while walking out) and the slow fade between stair scenes on a multi-floor climb.
- A fall with a rescuer (pagans, shaman, ghost, digger, helpers) or getting up alone: touching the wizard while it plays does nothing (no revive, no heal) and the touch works again after; the god's hotspots on him are blocked too.
- Filling scenes: any move or zone change walks 1-4 extra scenes per route leg (placeholder floors from the region he is in, maybe mirrored; also before/after bridges and mouths; none in the Tower; a dead-end room still works); same trip looks the same each time, a new wizard's differs; crossing fights can happen inside them; Stats > Travels shows "Filling scenes walked"; no console errors (blob scenes, front layer empty until props exist).
- Map: die on a quest and get revived (healer hideout) with the map open: no quest route or marker while there, route back after; open the map and leave it alone while he changes zone, layer (cave, Heidan) or Tower floor: the page follows him; tap a ribbon or turn a Tower page: it stays where you put it; closing and reopening the map starts following again.
- Map marker in filling scenes: open the map during a trip (Prairie to the pier, any long leg): the marker stays visible and moves along the road scene by scene, in the right layer.
- Prairie filling scenes: trip along the road (Poblado to the Castle, Pradera7 to 15) shows the new road floors and 2 props (some in front of the wizard); a trip on any other Prairie leg still shows the old placeholder scene with no props; seams between scenes look continuous, mirrored floors too.
- Modes > Travel > Road row: pick a source and a target, press 'Along the road' (orange band, link info says 'along the road'), Save verdict, reload; a trip over that link shows the road floors and props, other Prairie legs still the old scenes; 'Not road' removes it. Also re-check the map marker in a filling scene (it moves along the leg).
- Prairie off-road legs: any trip over an unmarked Prairie leg (e.g. Pradera1 to Pradera6, Pradera4 to Pradera13) shows meadow floors with no road and 2 props (no signpost or fence); a trip over a leg marked as road shows the road floors; look at the seams between scenes, mirrored too.

## Landscape, map zoom (2026-12-03)
- [ ] Phone landscape without a console: scene centred top and bottom. With a console: unchanged.
- [ ] Any device: open the map or stats during a fight or a find: the translucent HP/gold/faith bar is shown the whole time the scroll is open (over the scene, or over the scroll in phone landscape), values and heart updating, and gone when the scroll closes.
- [ ] Phone: the map cannot be scrolled sideways any more (and every other scroll page still scrolls up and down).
- [ ] Map: pinch zoom, mouse wheel, drag to pan, only the picture zooms (title and region name stay), the Tower marker and quest cross zoom with it, tapping the Tower still opens its pages, zoom resets when the map is reopened, ribbons (ground, underground, above) still work zoomed.
- [ ] Filling scenes in every region (walk between places in Forest, Desert, Dunes, Swamp, Tundra, Town, City, Beach, Dueñon, Volcano, Cave, Grotto, Mine, Heidan): floors join, props show, front props pass over the wizard, no missing-art warnings in the console.
- [ ] Scrolls: the lower roll hangs from the paper's bottom edge on every page, in portrait, desktop and phone landscape, also after rotating with a scroll open.
- [ ] Map zoomed: the picture's edges fade softly; at zoom 1 nothing changes; markers, quest cross and Tower pages still line up on the map while zoomed and panned.
- Map quest route: dotted line should curve smoothly through each node, passing exactly over them (dev option on).
- Faith meter: needle sits on the new semicircle's stone ring and the lit glass follows it. Map zoom edge blur a bit softer.
- Red route during filling scenes: line stays whole from the last stage until he arrives at the next one.
- Boss lock: start a boss fight, reload the page mid-fight: wizard falls, gets up weak, line in the Battles stats.
- HUD heart: white edge visible in the top bar and the scroll bar.
- Crossroads (la_Pradera9): trips between it and the Tundra, Tower or Volcano: he walks to the middle (about x 155) and the scene fades; coming from them he appears in the middle and walks left to his place. Check the door x (fallback 155 in crossroadsStages) and that City or Town trips are unchanged.
- Quests page Trophies list: open the Quests page after a boss hunt and check the plaques show.
- Study a book or statue many times: now and then a job appears (console line 'margin note' / 'carved line'). Also check deliveries stop appearing at level 140 (dev: set level).
- Belief setup (fixes A, B no floor and C are on, D off): a Devout wizard not helped in a boss fight loses belief; a silent god's wizard (no touches for 10+ minutes) keeps drifting down past Doubter into Atheist (console line 'no longer believes in anything'); an Atheist who walks past a shrine or has a calling dream moves only after your sign, dream touch (sleeping bag) or a pilgrim (stat belief.gated.* counts the gated ones, not shown on the page); the free revive still counts double.
- Gravedigger's taint: fall in the Castle, Duenon or Gruta until the gravedigger raises him: console line about the grave dust; your heals work half; more corrupted enemies; killing one gives no faith; a shrine visit, a boss kill or 15 minutes clear it (console line). Check the 'The gravedigger's taint' lines on the Faith page.

## Tower portals skeleton (2026-12-04)
- [ ] Nothing visible yet (stages and art missing): in the dev panel > Quests, 'Learn secret route: portal_ciudad' prints 'wakes' and the Stats page shows 'Tower portals awake'; the game still loads and the travel console shows no errors with the portal stage names not in the graph yet.
- [ ] Map marks: with the portal stages placed in the travel console, walking into a portal tower base prints 'He marks ...' and the map shows a tiny tower (the spark twinkles after 'Learn secret route: portal_x' in the dev panel). Untested: the marks only draw on stages that are map nodes.
- [ ] Portal tower stages (la_Ciudad6/7, el_Pantano8/9, el_Bosque6/7, el_Desierto6/7, el_Heidan12/13): after linking them in the travel console, walking up shows the base, then the top with the empty arch (the coloured swirl after 'Learn secret route: portal_x'), the front merlons overlay over the wizard, the dead-end pause at the top.
- [ ] Palantir and orb: the portal room shows the palantir in the centre (open and sealed look); dev panel > Quests > "Midas's orb: find it" puts the orb in the inventory page; 'Palantir: link it' lights it in the open look in both the open and the sealed look.
- [ ] Portal room layers (needs the artist's la_torre_portales_off and _on_<place> files wired): each portal and the palantir lights alone in any order (dev panel > Quests: 'Learn secret route: portal_x', find the orb, link the palantir, 'light every element'); until the layered art is in the plain picture shows.
- [ ] Castle rooms (el_Castillo6-14: guardroom, back gate inside, stair hall, prison, watchtower, four wall walks): walking in the castle sometimes shows them, each picture loads (no 404 in the console), no fight or event breaks, you never leave the castle from one of them (only el_Castillo1-5 lead out), the wall walks go round in a ring and the Stats page shows 'Castle rooms seen'. Dev panel: pick the stage el_Castillo10 to see the watchtower.
- [ ] Castle floors in the travel console (Modes > Travel > Castle...): the three floor maps show with every room's point (el_Castillo1-24, the four stairs_castillo points), moving a point and linking works and survives a reload; after linking, a walk up to the watchtower shows the east stair picture twice, up to the SE top once (and back down walking left).
- [ ] Castle floor maps on the map scroll: standing in a castle room (needs its point in the travel graph: they are set), open the map: three pages on the world map, his marker on the right floor and spot; swipe up/down and tap the squares; close with the seal (the castle's tap spot appears on the world map, tap it to reopen); the Tower's pile still works exactly as before (open in a tower room, close, reopen, '7' and 'B2' marks only on the Tower); closing one building's pile does not close the other's.
- [ ] Notice board (City) and wanted posts: the board stands a little higher than before, the wizard's feet are clear of it as he reads; the board or post stays in the scene after he has finished reading, until he walks out and the scene fades (author reported it vanishing earlier: note exactly when).
- Portal tops: no fights/chests/finds (isPortalTop); Tower map room names back.
- Portal tower vanish at the door spots (up, down, awake portal); needs Heidan and portal room spots.
- Portal room: needs exit hotspots (to = each top) on la_Torre22 to test the landing.

## Dev round 2026-12-08
- [ ] Dev panel > scenarios 'Portal tower: <place>, awake/asleep' and the grand tour: he goes up from the base (also Forest, Desert, Swamp), an awake top steps into the Tower, an asleep top pauses and walks back.
- [ ] Tap a nudge spot: the Providence flash in the scene is about three times bigger (the console line is the old style again).
- [ ] A tower's awake portal: he walks to the arch (x about 108 on the top), melts away, appears at that tower's portal in the portal room; from the room he melts away at a portal and appears at the arch on the top.
- [ ] With a quest in hand the exploring lines speak of the quest (hunt, explore, delivery, study, shrine).
- [ ] Leaving a region over filling scenes or a bridge prints 'sets out to leave the X, bound for the Y' and later 'has left the X behind'.
- [ ] On a tower top he does not walk to his usual place after appearing (fade out and fade in at the portal and the stairs).
- [ ] The Cleanse order (Faith scroll): the quest names a region, corrupted creatures turn up there, 3 to 5 kills finish it and print the taint's "cleansed at your word" line when he was tainted (config.quests.cleanseOrderKills).
- Status icons: taint (dev), a poison-cloud boss, Medusa's gaze: dots appear under the XP box, hover text, also on the bar when a scroll is open; compact/mobile layout too.
- Relics: raise config.relics chances in the console or play: finish a quest / open chests / kill a boss, a relic line appears, the Inventory shows it with its card, Stats shows a Relics section.

## Backlog from the dev notes (2026-12-08)
- [ ] Bridge arrival: no walk-in after the last bridge scene.
- [ ] Stranger parcel delivery.
- [ ] Information scroll.
- [ ] Sparkle lines.
- [ ] Hotspots mode (Modes > Hotspots) and the Tower hotspots (door, shelves).
- [ ] Crossing fights: Dev panel > Connectors > "Walk it with a fight", also mirrored (right to left).
- [ ] Dice house (City and Town): he walks to the round table, the throw is mirrored for the gambler.
- [ ] Desert tent dice: the bone table in el_desierto_taberna, the gambler jugon as keeper.
- [ ] Dunas2 underground inn.
- [ ] Healer cabin (src/cabin.js): the four looks.
- [ ] Journal style (no node on the dev machine, nothing was run): console lines for bag/chest/pot, searching, exploring, walking, shrines, statues, runes/books, fights and critical strikes lose the name and read as a chronicle; also shrines, pier, statues, runes/books, inn and rest, gaming house, spell and heal lines in fights; Settings has no journal switch; the texts mode preview shows the journal wording; the browser console shows no error. In the dev console `(await import('./src/journal.js')).journalMisses()` lists name-led lines no rule matched.

## Portal quest and door glow (2026-12-08)
- [ ] At level 140+ a whisper starts "Wake the ... portal", he walks to that tower's top and the portal wakes (Tower portal room lights); check all five.
- [ ] A followed nudge on an exit or a mouth shows the gold door glow over the spot (32px, door at the bottom centre) and not Providence.

## Etymos fragments (2026-12-08, no art yet: sprites show broken until the artist delivers)
- [ ] Kill Etymos (Dev tests: force the boss): the line shows, he is gone from the Duenon boss pool, the stats page says 'Etymos shattered'.
- [ ] After the break, fights in Desert/Swamp/Beach/Tundra/Heidan (air elsewhere) sometimes are a fragment (pFragment); it floats in, casts its element's spell, is named 'Fragment of ...'.
- [ ] Bestiary Secrets list shows the line and six slots, filled once seen and marked on a kill; killing all six in one life gives 'The prison, undone'.
- [ ] An Etymos hunt reports at the guild with the guild line and no trophy; later fragment hunts are offered.
- [ ] Etymos break strip v4 (rock cracking, approved as an iteration; a supernova v2 is coming): it plays anchored on him at the last blow, nothing cut at the borders, then your line shows; with no strip the scene just clears.
- [ ] After the break the bestiary's Etymos entry shows the cracked sprite (etymos_cracked).
- [ ] A fragment hunt carries its shard bottle (proof_shard_<element>) in the inventory until he reports at the guild.

## Four new borders (2026-12-08)
- [ ] Walk border_desierto_pradera, border_pantano_tundra, border_pradera_tundra (a road) and border_torre_tundra both ways from their linked scenes; check the mirrored walk and that the travel reaches them.
- [ ] Map scroll on a short screen (2026-12-08): the region name, legend and active quest under the picture scroll up and down (mouse wheel outside the picture, finger drag outside it); zoom and drag on the picture still work, also after scrolling the page (src/ui/mapZoom.js, index.html).
- [ ] Portal marks on the map scroll (2026-12-08): a tiny 5x6 brown pixel tower, and for an open portal a cross on top in the portal colour (bright middle, fainter arms, pulsing); check the look and the spot it stands on (src/ui/scrolls.js).
- [ ] Town stage el_Poblado6 is the hunters hut outside (the file was renamed el_poblado6.png) and the quest spot "the hunters hut" completes there; check it comes up, and that a guild report (hunt report, trophy) walks to its door at x 128, goes in and comes back out to it, like the tavern in el_Poblado4.
- [ ] Six new scenes (la_Ciudad8/9, la_Gruta6/7, el_Pantano10, las_Dunas6): they come up in play, the quest spots (market, fountain, crystal hall, pool, walkway, well) complete only there; the new stages share the map spot of la_Ciudad5, la_Gruta3, la_Gruta4, el_Pantano4, las_Dunas5.
- [ ] Four more scenes (el_Bosque8 firefly clearing and el_Bosque9 oldest tree, el_Poblado7 and la_Ciudad10 wells): they come up in play; the firefly and oldest-tree explore quests complete only in their scenes. el_Bosque8 is a night scene: it will need a day version when day and night exist.
- [ ] Ice cave (2026-12-08): the mouth mouth_tundra_hielo (outside: hill with an icy arch, door x 180) leads in to la_tundra6's art (door x 28, only the right half of the arch shows; check the walk in and out), then the stages la_Tundra7 to 9 (waterfall, mammoth hall, hole in the roof); the explore spot "the ice cave" completes in la_Tundra7. Positions on the map are guesses (mouth near (127,100), cave dots near (143,92)): move and link them in the travel console.
- Map marks (2026-12-08): the artist's tower and five flashes are wired through src/mapMarks.js (ui/scrolls.js drawMapMarks); check the flash sits on the tower top and twinkles.
- Dice zoom panel (2026-12-08): shows from the first throw until he leaves; floor backdrop, wood/bone big dice and per-table roll sound in each of the three houses; City dice house has a new tile floor.
- Portal room swap (2026-12-08): City arch big in the centre, Swamp narrow; check lit layers, a few ring pixels may be rough, and the wizard walks to the right arch.
- Tarot (2026-12-08, placeholder art): never run in a browser. Set config.tarot.pFind to 1 and play a Forest scene: the cabin is found (map mark is the tower's picture; chimney smoke and her door are not drawn yet, door x 150 in el_Bosque9 is a guess). Then pKnock 1 in el_Bosque10 (her clearing, reached from el_Bosque1): he walks in (placeholder interior = the City dice house, reader = the old stranger), pays, three plain cards turn on the panel, console lines, he leaves. Check the resize repaint, the Stats page 'The old reader' section, the two achievements, and that dice houses still work.
- Tarot cabin outside (2026-12-08): once found, el_Bosque10 (her clearing) shows the cabin (src/tarotCabin.js, made like the portal room): smoke and a lit window while she will open, none while the cooldown runs; its door at scene x 132: check the cabin sits on clear ground (nothing under it) and the wizard stops at the door. The map mark is still the tower's picture (map_mark_cabin is drawn, not approved).
- Dice games (2026-12-09): Sevens in the City and the desert tent (six dice, pairs in columns on the zoom panel, sixth spot on the small table), the game picker (door line, same game after a win, another after a loss), a board no longer appears next to a portal tower; check the Dice houses stats page lines.
- Dice scenarios (2026-12-09): Dev panel > Tests has Dice: Sevens (City, desert tent), Sevens all round, Sevens tie, 6-5-4 forced (City, tent) and Dice: another round; the zoom panel now hides itself as he gets up at the end of a visit.
- Robes (2026-12-09): from the console run `(await import('./src/robes.js')).giveRobe(4,'Test robe','Story.')`: the robe appears in the Inventory page with its card, the Stats page shows Robes. Home icon: art('home_buff') should resolve to img/ui/home_buff.png.
- Homes (2026-12-09): from the console `(await import('./src/homes.js')).composeHome('hut')` (or 'shelter', 'wagonAttack' (two wagons: the burning house wagon at the left, the goods cart at x 128, in a line); the covered home wagon only on the camp's own stage: `composeHome('wagon', state.main.camp.stage)`) returns a blob url of the scene with the prop; open it in a tab to check the base stands behind the walk band and the shelter does not overlap tree roots on el_Bosque2. The interiors: art('curanderobg_shelter'), art('curanderobg_shaman').
- Shelter outside (2026-12-09): homes.js lays clear ground under every home prop so no tree roots or shadows show below it; checked on el_Bosque2 in a still, check in the browser.

- Main quest rules (2026-12-09): in the console `(await import('./src/mainQuest.js')).setPath('C')`, then let him fall: he should wake in the Swamp (el_Pantano3) with the shaman. `setFlag('shrinesClosed')` makes shrines vanish; `setFlag('towerUpper')` and `setFlag('towerB2')` open those Tower floors at any level. `composeHome('wagon','la_Pradera3')` should return ''.
- Main quest card (2026-12-09): console `(await import('./src/mainQuest.js')).startMain()`; open the Faith scroll: a card 'Prologue: The Whisper' above Errands with a push button. Pushing shows 'A place to survive', pushing again removes the card. Stats page shows The story.
- Volcano and rescuers (2026-12-09): console `(await import('./src/mainQuest.js')).setFlag('volcanoSealed')`: no walk leads into the Volcano, even from the Mine or Tundra. `setFlag('rescuersLocked')` then `setPath('B')`: a fall in the Pradera has no caravan; walking explores in the Pradera may meet the caravan (gold paid, then it revives him).
- Stats: Battles shows 'Humans and the like defeated' after killing a warrior, wizard, rogue, dwarf, elf... outside Heidan and Dueñon.
- Away: with flag rescuersLocked set (dev console) and an empty cemetery, a long absence leaves him neither soft dead nor dead.
- Set flag zoneHard (state.main.flags) and fight in Dueñon at a low level: enemies tougher; at level 150 back to normal.
- Main quest: push through the prologue and fork1; Stats shows 'Path taken' matching his personality.
- Escort: take an escort errand; the traveller walks behind him, hides when a fight starts, comes back after; Blink (walk_obstacle scene) and a portal take them along; falling loses the quest.
- Main quest Path A (2026-12-09): new wizard shows the Prologue card; push twice (path from personality). Console `(await import('./src/mainQuest.js')).setPath('A')` before the second push to force A: card 'A lost caravaner' with no button, an escort errand appears, the stranger walks behind him to la_Pradera2, arrival finishes it and the card goes.
- Chapter I scroll (2026-12-09): reach level 10 (or run the chapter from the console): the scroll shows place, path and faith lines instead of an empty page.
- Sparing (2026-12-09): in the console set `enemyTypes.el_pillo.spareable = true` (import data/enemies.js) and fight rogues: sometimes the wizard lets one go (console line, no XP), Stats shows 'Enemies he spared'.
- Citizens (2026-12-09): console `(await import('./src/mainQuest.js')).setFlag('rampage')`, walk the City, Town or Desert: about half the fights are a citizen (a stranger picture, 1 HP), Stats shows 'Citizens struck down'.
- Chapter I walls (2026-12-09): with the Path A step 'A lost caravaner' on (setPath('A') then push the prologue and fork), the map offers no walk to the City, Town, Castle or Tower, and errands never name them; after the escort is done they open again.
- Escorted helps (2026-12-09): with the Path A main escort on, let him fall: no touch, he gets up beside the stranger (console says so); with your touch, no cabin, he wakes where he fell; the escort stays on.
- Main quest steps with goals (2026-12-09): console `const m=await import('./src/mainQuest.js'); m.completeStep('B')` after the prologue and fork steps: card 'The old shelter' with no push button; entering the Forest finishes it. Path C: entering the Swamp finishes 'The shaman's hut' and puts a mark on the map. Push through the two placeholder chapters: 'The staff wakes' finishes in Dueñon (zone hits harder), then citizens fill City/Town/Desert fights and the card shows 'n of 20'; at 20 the console says the light goes out and 'Where the screaming stopped' appears. Sim bots with story=1 pass all of it.
- Main quest steering and Chapter II (2026-12-09): with no errand on, at 'The staff wakes' he walks to Dueñon; at 'The staff's hunger' he heads for the City, Town or Desert. A new wizard sees no shrines and no god orders in Chapter I; at Chapter II they appear, and his first prayer at a shrine moves the card to Chapter III (no push button on 'Your shrine').

- Chapter I paths B and C and the home (2026-12-09): new wizard, push the prologue, push Fork 1 (the Chapter I scroll opens then, with his path's line; closing it resumes). Path B: 'Sleeping rough' counts 10 kills in the Forest, then he walks to Forest scene 2, the shelter appears there and the card moves on. Path C: he walks to Swamp scene 3, the hut appears and a mark shows on the map; then 8 Swamp kills and the shaman is unlocked. After the path: camp in the home's zone and the console says he goes back to rest there, full HP and a buff line; XP and hits are 15% higher for 20 minutes; Stats > Rest and The story show home lines. Console shortcut: `const m=await import('./src/mainQuest.js'); m.completeStep()` skips a step.- Portal towers: at a base, goUp event (first visit always, then 12%); awake portals only on a route; the top is never a random pick; a quest still steers up. Exit arrow points down for spots on/below the walk line (row 44 guess).
- Evening notes 2026-12-09: console merging repeated lines, Divine orders subheading, folded console settings, map active-quest line, finished study touch, underground revive hideout, wild dogs locked, Prairie2-Town6 bridge route: test each once.

- Map: the Objective line and blue X under the quest line (needs a god hint toward an exit, or story pull with no quest); legend text size now matches the scroll.

- Chapter I bars: A (stranger met, escort, camp, each wave kill), B (hunts then shelter), C (hut then materials); no "N of M" text on the card.

- Moving camp (2026-12-10): Dev panel > main quest tests has three new Path A entries. (1) Stand in the camp: a bare region floor with no props and the COVERED wagon (canvas top), not the goods cart. At Prairie 4 during the attack: two wagons, the burning red-roofed house wagon on the left and the goods cart. The map mark sits a little way off Prairie 4. He walks on to Prairie 4 through one filling scene, and Prairie 4 shows no wagon. (2) Tired near the camp: "goes back to the caravan's camp to rest", he walks into the camp scene, sleeps by the wagon, wakes full with the hearth buff, then walks on. (3) The camp moves: the console names the new region, the map mark moves there, and the scene has a new floor. Also check: winning the defence (the "one kill from the last wave" test) leaves Prairie 4 bare and pitches the camp; no quest or errand ever names the camp place; a fall never puts the healer's cabin there; an old save with the camp won gets it pitched beside Prairie 4 after its first step; the hidden camp places of the other regions never show in Modes > Travel; no console errors.
- Homes inside and revive rule (2026-12-10): with the hut or shelter as home, camp in its zone: he walks to the door, goes in (interior), sleeps, leaves by the door; the hearth buff fires. A fall touched by you ALWAYS ends in the healer's cabin, in Paths A, B and C, during and after the quests, except the two story exceptions (the escort fall: the caravaner helps him; the camp defence: the caravan's healers lift him in the camp); Stats shows no 'Woke at his home'.
- Path C hut and gathering (2026-12-11): on the hut step, walk into el_Pantano3: the hut and the shaman are already there as he walks in (by a plain move and by entering the Swamp from another zone, and when the letter steers him). After the shaman's talk, with an errand in hand: the console says he puts it aside, he walks to the Swamp and roams it (no leaving, no new errands, inn offers queue), the paused errand resumes once the gathering is done; Stats shows 'Errands put aside for the shaman'.
- Etymos report (2026-12-11): after killing Etymos on a boss hunt, the walk to the guild never mentions a trophy or proof ("nothing to carry back but what he saw", "the tale of the six fragments"), and at the counter no "lays the proof" line.
- Path C end (2026-12-11): after the polypoid's heart, the card reads 'Back to the hut' and he walks to el_Pantano3 (errands still wait); the shaman thanks him, he sleeps (dark + dream), at dawn the shaman's 'yours to rest in' line, full HP, the campfire icon after his name; then the Chapter II card. The ingredients leave the inventory then. Also check the campfire icon after the caravan's camp night and after camping in his home's zone.
- Toolbar (2026-12-11): the first button shows his portrait (also after a tier change, e.g. lvl 9 -> 10); Wizard opens on Character, ribbons Inventory (tap an item, its card closes) and Faith (candle keeps flickering); Journal: Quests (orders, up/down/X, quest card), Quest log (past quests, trophy cards), Chapters (titles; tap opens the text as first shown, tap again folds; reload with a chapter scroll open shows the same text); Records: Stats ticking, Achievements, Other wizards only with earlier wizards; Beyond opens on Bestiary, Kill last and its double press still works; page titles not under the ribbons.
