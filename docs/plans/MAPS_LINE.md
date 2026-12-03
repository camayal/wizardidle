# Line maps plan: redraw the world maps as ink line maps

Redraw the three world maps (ground, aboveground, underground) as ink line maps on paper, like the Tower floor pages, in place of the 250 px colour pixel art. Asked by the author on 2026-12-02. This file is self-contained: it holds the context, what is decided and what is still open. If adopted, it supersedes the colour-art and style rows of [MAPS.md](MAPS.md) (see the note there); the approved layouts in MAPS.md stay as the shape to follow. Nothing is built yet.

---

## Context

**Files today**

| What | Where | Notes |
|---|---|---|
| Current maps | `img/ui/mapa.png` (ground), `img/ui/mapaboveground.png`, `img/ui/mapaunderground.png` | 250 px colour pixel art. The installed ground map is the approved `mapa_b4` with the C4 Prairie bridge rework; the aboveground map is the approved `mapaboveground_b` (blurred ground map behind two cloud masses) |
| Line map drafts | `wizardidle-review/line maps/` (`ground.png`, `above.png`, `under.png`) | About 1254 px, soft (anti-aliased) edges, near-black ink on cream paper, wavy frame. Style reference only (see "Licence") |
| Tower floor pages | `img/ui/tower_map_*.png` (7 to 1, g, b1, b2) | Tan torn paper, brown ink, labels drawn by the game as text over the picture |

**How maps work in the game (confirmed by dev, 2026-12-02)**

- Maps are plain pictures. No game code reads map pixels at runtime.
- Travel links are all set by hand (config `manualLinksOnly=1`); the travel graph builder no longer reads map colours.
- Every point is a hand-set `x, y` in 250 px map coordinates. A new picture keeps every point as long as the geography stays where it is in that 250 px frame.

**The author's reasons for line maps**

1. Easy to maintain: a line or a symbol is quick to add, move or erase.
2. It need not match a scene perfectly: a sketch map leaves room for the scenes.
3. Illusion of a larger terrain: patterns and empty paper read as distance.
4. Room for names: lakes, gulfs, the river, the sea.
5. One family with the Tower map and the future town, city and castle maps.

**What the drafts show**

- Ground: coast and region outlines as solid lines, sea as small wave marks, trees for forest, grass tufts, a castle, a tower, a cross (cemetery), houses, palms in the south-west, a hatched island with a triangle (volcano mouth), the sacred stairs ending in a cloud cluster. Roads are drawn as double lines.
- Above: two big cloud masses with short dashes inside, small free clouds, little building icons, a stair top bottom right.
- Under: rock with small caret marks, tunnels as pale outlined bands, a lava pool, rail tracks as ladder lines, stairs.
- Missing from the ground draft: Desert, Dunes, Tundra, Swamp, la_Gruta, el_Duenon, la_playa. Lakes and sea use the same wave mark.

## Decisions

| Question | Decision |
|---|---|
| Direction (thinker recommendation, 2026-12-02; author asked for this plan) | **A: redrawn line maps, no hidden colour layer.** The maps stay plain pictures. Adoption is confirmed when the ground pilot is approved |
| Frame (thinker, 2026-12-02) | **Keep the 250 px coordinate frame** so every existing point stays valid. The geography of each line map traces the installed map of that layer |
| Travel graph (dev, 2026-12-02) | **Resolved: links are manual, nothing reads colours.** The old con "the travel graph reads the map colours" no longer applies |
| Terrain vocabulary (author, 2026-12-02) | **Terrains are patterns and ornaments:** sparse dots for desert, little grass tufts for prairie, mountains for the tundra, dense dots for swamp, curly waves for lakes, rivers as curly curves wider than a road, roads as one solid thick line |
| Roads (author, 2026-12-02) | **One solid thick line.** The drafts' double-line roads do not follow this; the author's word wins |
| Names (author, 2026-12-02) | **Names of lakes, gulfs and other places appear on the maps.** They come from the author or STORY.md. STORY.md has no water names yet |
| How the redraw starts | *Open, question 1 (recommended: ground pilot)* |

*Open questions are at the end; answers move up here.*

## Symbol vocabulary

One ink, one pen family. "Density" is how close the marks sit; the pilot settles the real spacing. Every row is a starting point for the pilot, not a fixed spec.

| Item | Symbol | Density | Notes |
|---|---|---|---|
| Desert (el_Desierto) | Sparse single dots | Low, even | Author's mark. Add a few cacti or a lone tent so it never reads as empty paper |
| Dunes (las_Dunas) | Curved crescent strokes (dune ridges) over sparse dots | Medium | Needs its own mark, not the desert's. Palms only at its south-west beach by the lake (MAPS.md) |
| Prairie (la_Pradera) | Little grass tufts (three strokes) | Medium, loose | Author's mark. Already in the ground draft |
| Tundra (la_Tundra) | Small mountains with snow caps (a white top line), on sparse dots | Medium | **Clash:** the author gave the tundra mountains, but mountains also have their own row. The snow cap tells them apart. Question 7 |
| Swamp (el_Pantano) | Dense dots plus reed marks (short upright strokes with a bulb) | High | Dense dots alone may not read apart from desert dots at small size; the reeds carry it |
| Forest (el_Bosque) | Round trees, trunks showing | Close, overlapping | As in the drafts. Keep the trees larger than any other symbol so the forest is the anchor of the map |
| Volcano (el_Volcan mouth on the ground map) | A cone with a crater and a smoke curl | One symbol | Underground zone: on the ground map only its mouth. On the underground map, the lava pool with short wavy heat strokes |
| Mountains (ranges, not tundra) | Peaks drawn side by side, hatched on one side (shade from the same corner on every map) | Chained | No snow cap |
| Lakes | Curly waves (small spirals or curls) | Medium | Author's mark. Name slot in the open water |
| Sea | Plain paper with a few long, flat wave lines, plus short ripple strokes along the coast | Low | Must differ from lakes. Emptier paper also helps the "larger world" feeling |
| Rivers and creeks | Two curly lines with paper between, wider than a road | Continuous | Author's mark. The creek in the Prairie and the one in the Swamp are thinner rivers of the same kind |
| Roads | One solid thick line | Continuous | Author's mark. A road ends at a place symbol; a coastline never does, which keeps the two apart |
| Bridges | Two short parallel strokes across the river with small end ticks | One per bridge | Only the Prairie and the Swamp have bridges (MAPS.md) |
| Pier | A short plank line out into the water, with posts | One | For la_playa, if the beach gets one |
| Beach (la_playa) | A dotted sand strip along the coast | Low | North-east beach, about map spot 229,80 (MAPS.md). Not on the draft |
| Cave and mine mouths | An arch with a dark (hatched) opening; the mine adds a small pick or a rail end | One each | Must sit where the underground map puts its matching entrance (see the frame rules) |
| Grotto (la_Gruta) | A small arch half in water, with curly waves at its foot | One | Not on the draft |
| Duenon (el_Duenon) | Place symbol to be designed with the author (what is it to the player?) | One | Not on the draft. Ask the author before drawing |
| Stairs and clouds (sacred stairs, el_Heidan) | A ladder line climbing to a cluster of about 5 small clouds | One per stair | As in the drafts. On the aboveground map the stair top shows where each one arrives |
| Cemetery | A small cross, or a few headstones behind a low fence | One | The draft's lone cross could read as a church; headstones read clearer |
| Towns (el_Poblado, la_Ciudad) | Houses with roofs; the city larger, with a wall line | One cluster each | Size tells town from city |
| Castle (el_Castillo) | Towers with flags, crenellated wall | One | As in the draft |
| Tower (la_Torre) | One tall tower with a pointed roof | One | Same outline as the Tower pages' exterior, so the two maps feel linked |

## Borders, layers, phone, colour

**Zone borders.** The pattern change is the border: where tufts stop and dots start, a new zone starts. Coasts and region edges stay solid lines (as in the drafts). Where two land zones meet and their patterns are close (desert next to dunes, swamp next to prairie), add a thin dotted line. No border line anywhere else, so the map stays airy.

**Layer cue (ground, above, under on one paper).** Same paper and ink on all three, so they read as pages of one atlas. Three cues:

- A corner mark that matches the map ribbon icons already drawn (`img/ui/ribbon/icon_map_ground`, `icon_map_above`, `icon_map_underground`).
- A frame motif per layer: the plain wavy frame for ground, a cloud-puff frame for above, a rough rock frame for under.
- The ground coastline as a faint thin dotted ghost line on the above and under maps. This replaces the blurred ground background of the approved aboveground map, and shows where the clouds and tunnels sit under or over the world.
- A paper tint per layer is question 3.

**Phone readability.** The drafts are about 1254 px with soft edges; shrunk to 250 px their thin lines turn to grey mush. Rules for the pilot, tested in a browser on a phone at the smallest zoom:

- No line thinner than one map pixel at 250 px; outlines (coast, roads) at two.
- No symbol smaller than a few map pixels across; place symbols (castle, tower, towns, mouths) clearly bigger than terrain marks.
- Hard (non-blurred) edges, unless the dev question below allows a larger image.
- Leave every point's spot clear of busy pattern, so the marker and labels stay readable.

**Colour.** Ink and paper only, in one shared pair (question 2). The game's marker stays the only strong colour on the map, which makes "you are here" pop.

## Answers to the earlier cons

| Con | Answer |
|---|---|
| The travel graph reads colours | Resolved: links are manual; nothing reads map pixels |
| Zones lose their colour identity | Each zone gets its own pattern (table above); the names over the picture do the rest. A tint per layer is question 3 |
| Art cost: soft edges | Draw hard-edged at the shipped size (or at an exact multiple, if dev allows) |
| Art cost: missing zones | Desert, Dunes, Tundra, Swamp, la_Gruta, el_Duenon, la_playa each have a row above; the ground pilot covers them all |
| Art cost: underground entrances | Frame rule 4 below |
| Art cost: aboveground background | The ghost coastline replaces the blurred ground map |
| Phone readability | The rules above, tested in a browser before the full set |
| Matching the Tower paper and ink | One shared pair, question 2 |
| Overrides MAPS.md rows | Only the colour-art and style rows ("repaint the current layout" as colour art, the style step). The approved layouts `mapa_b4` (with the C4 bridge) and `mapaboveground_b` stay as the shape to trace. Note added in MAPS.md |
| Licence of the line-art origin | Question 6. Until it is answered, the drafts are a style reference only and the artist draws every line by hand |
| Names | From the author or STORY.md, never invented by the artist. Question 4 |

## Frame and alignment rules (for the artist)

1. **Trace the installed map of the same layer** (`mapa.png`, `mapaboveground.png`, `mapaunderground.png`), not the draft's geography. The draft gives the style only; its coasts do not match the game.
2. **Same 250 px frame, same edges.** Coasts, lakes, the river, stairs, mouths and every place stay where they are in that frame, so the hand-set points keep working.
3. **Check by overlay:** lay the new map over the old one at 250 px; coastlines and place symbols must match within a pixel or two. The author then checks the points in the travel dev tool (Modes > Travel).
4. **Entrances line up across layers:** the mine, cave and volcano mouths on the ground map, and the stair tops on the aboveground map, sit at the same frame position as their matching point on the other layer.
5. **Keep spots clear:** no dense pattern under a place point; leave room above each place for a name label.
6. **No names in the picture.** The game draws names as text over the map, like the Tower labels. Leave the space.
7. **Work file in layers** (coast, terrain per zone, places, frame), even though the shipped image is flat. It keeps later changes cheap and leaves the door open for question 5.
8. Options first on one crop (art: options first); the author reviews in the art dev console.

## Steps

1. **Dev question below** (image size). Its answer sets the drawing size.
2. **Ground pilot:** the artist draws one crop of the ground map in two or three takes of the vocabulary (paper/ink per question 2), covering forest, prairie, desert, dunes, swamp, a lake, the river with its bridge, a road and two place symbols. The author picks one.
3. **Full ground map** in the chosen take. Dev installs it as `img/ui/mapa.png`. The author checks every point in Modes > Travel and on a phone.
4. **Above and under maps** in the same style, with the layer cues. Dev installs them; the author checks the points, the stair tops and the mouths.
5. **Names as text over the picture:** the author (or STORY.md) supplies names; dev draws them like the Tower labels.
6. **Shared paper and ink with the Tower pages:** if the answer to question 2 changes the Tower pages, the artist recolours them after the world maps.
7. **Licence check** of the drafts' origin before any of their lines reach the game (question 6).
8. The map ribbons follow once all three maps are approved (already decided in MAPS.md).

## Who does what

- **Author:** answers the questions; picks the pilot take; checks points in Modes > Travel and on a phone; supplies or approves the names; says where the drafts came from.
- **Artist:** the pilot crop and takes; the three full maps by the frame rules; recolouring the Tower pages if needed. Everything to the review drop.
- **Dev:** answers the dev questions; installs the maps; moves any point that drifted; draws the names as text over the maps; adds the layer corner mark if it is drawn by the game rather than painted.
- **Thinker:** keeps this plan; adds water and region names to STORY.md once the author gives them; checks the names against the story.

## Questions for dev (paste as is)

**D1. Image size.** Is the world map image drawn scaled into a fixed box, with the marker and point x,y scaled the same way? Could the map ship at an exact multiple of 250 px (for example 1000 or 1250) while points stay in 250 px coordinates? If not, the artist draws crisp 250 px art.

**D2. Labels.** Can the Tower floor label overlay also draw names on the three world maps (name, x, y in 250 px coordinates per layer)?

## Open questions (ask the author one at a time)

**1. How should the redraw start?**
- A. Ground pilot: one crop, two or three takes, then the full ground map (Recommended: cheapest test of readability and points)
- B. All three maps as rough sketches at once, then polish
- C. Redraw the full ground map straight away in the drafts' style
- D. Type something

**2. Which paper and ink do all maps share?**
- A. The Tower pages' tan paper and brown ink (Recommended: ten Tower pages already ship; one family at the lowest cost)
- B. The drafts' cream paper and near-black ink, and recolour the Tower pages
- C. Keep them apart: world maps cream and black, Tower pages tan and brown
- D. Type something

**3. Does each layer get its own paper tint?**
- A. No tint: the corner mark, the frame motif and the ghost coastline tell the layers apart (Recommended: one atlas, fewest colours)
- B. A slight tint per layer (pale blue above, the shared tan on the ground, a darker grey-brown under)
- C. Tint only the underground map
- D. Type something

**4. Who writes the names, and when?**
- A. The author gives the names after the ground pilot; the thinker adds them to STORY.md and checks them against the story (Recommended: names fit the final shapes)
- B. The thinker proposes a list now for the author to approve
- C. No names at first; add them later
- D. Type something

**5. Fill the map in as the player explores?** (unvisited zones blank or faint until the wizard first goes there)
- A. Later: ship the full maps first; the layered work files keep this open (Recommended: a strong engagement idea, but it needs its own plan and stats)
- B. Now, as part of this redraw
- C. Never: always the full map
- D. Type something

**6. Where do the line-art drafts come from?**
- A. Treat them as a style reference only; the artist draws every line by hand (Recommended: no licence question can reach the game)
- B. The author made them; record the source and use them as a base
- C. They come from an outside source; check its licence and credit it like the Gervais art
- D. Type something

**7. Tundra or mountains?** (the author gave mountains to the tundra; ranges elsewhere also use mountains)
- A. Tundra: snow-capped small mountains on sparse dots; other ranges: plain hatched peaks (Recommended: keeps the author's mark and tells them apart)
- B. Tundra gets a different mark (snowflakes or frost strokes); mountains stay mountains
- C. Only the tundra has mountains; no other ranges on the map
- D. Type something

## Story notes

- STORY.md names no lake, gulf, river or sea yet. The line maps make room for these names, so the world needs them (question 4).
- The draft's cross east of the castle: check the cemetery's place on the map against the game and the cemetery plan before drawing it.
- el_Duenon has no symbol: what it looks like on a map should come from what it is in the story.
