# Day, night and weather plan

A plan for the sky over the world: a day clock, the sun with its small sun, the two moons, region air, light at night and decorative weather. From the author's note of 2026-11-29 11:04 (weather, day and night) and dev's note of 2026-12-11 (the code side). Nothing here is built yet. Dev waits for the author's OK before building.

**Phase 1 is decoration only** (the author): night and weather change what the player sees, never how the wizard plays. Phase 2 (night and weather change play) is listed at the end, to keep phase 1 ready for it.

## The three layers (agreed, not reopened)

From back to front, as dev and the author agreed on 2026-12-11:

1. **Sky layer** (behind every outdoor scene, a canvas under the scene): the moving sky, drawn by code (see *The sky* below).
2. **Colour overlay** (over the scene and the sprites, under the spells): a tint that follows the clock: warm at dawn, none at noon, orange at dusk, dark blue at night. Interiors skip it. It works on all 424 scenes with no new art.
3. **Light sources** (at night): a darkness layer with soft holes around the staff and around lamps and windows (a new "light" hotspot kind).

Build order (agreed): layers 2 and 3 first (no art), then the sky cut and layer 1 region by region. An uncut scene still works with layers 2 and 3: its painted day sky is simply tinted.

## The day clock

**What it counts.** One world clock per world, saved with the world. It drives the tint, the sky, the weather and the caravan camp. Earlier direction (plans/SCENES.md, Open item 4): "a tint from the game clock, not real time". This plan follows it unless the author changes it.

**Real time or play time.** Three ways:
- **Play time** (recommended): the clock runs while the game runs. Every player sees every hour of the day, whatever time of day they play.
- **Real local clock**: night when the player's own night comes. Strong mood, but a player who only plays in the evening never sees noon, and it fights the away rule below.
- **The wizard's age**: the sky follows his life. Ties sky and age together, but a new wizard always starts at the same dawn.

**Length of a day.** This is a feel value, kept in config and set in the play-test console, not here. Things that pull on it:
- **Engagement:** a typical session should show at least one dawn or one dusk. If the player never sees the light change, the feature is invisible. That argues for a short day.
- **The soft-dead line** (plans: completed_AWAY, candidate 1, still a placeholder): "has lain in the {zone} since dawn … before nightfall". It was chosen because a month away is about 7 world hours, which fits inside one long day. With a short day, several dawns pass during that month and the line is false. See *Story gaps found*, item 1.
- **The caravan camp** moves every `config.home.campDays` days (campDayPassed()). Whatever a "day" means now decides how often the home moves. A short day moves it more often.
- **The wizard's age** (tombs show ages): if age and the sky run on different clocks, a wizard can see many hundreds of dawns and still be young. Dev question 2.

**Away time.** Recommended: the sky follows the away rule already decided (DECISIONS 2026-11-17, completed_AWAY): away time divided by 108 becomes world time, and the sky moves by that world time. On return the sky shows wherever the clock landed: the player can come back to a night. Nothing is announced (the 108 factor stays a FAQ hint). Sky events that happen while away are not counted as seen.

**Phases of the day.** Dawn, day, dusk, night, with smooth blends between them (light strength moves continuously, never in steps). The length of the night is not fixed: the small sun decides it (next section).

## The sky

**One moving sky for every outdoor scene, drawn by code** (author, 2026-12-11). It is not a painted picture per region: a fixed picture cannot move the sun, the small sun or the moons, and cannot change the light smoothly. The sky draws:
- a gradient by time of day,
- the sun and the small sun,
- the two moons, with their phases,
- stars (fading in at dusk, out at dawn),
- light strength following the clock.

The sky layer must not depend on the scene height: the author's v3.0.0 note (taller scenes to show tree tops, mountains and "moons and suns cycles") will reuse it on a taller canvas.

### The sun and the small sun

The author: two suns, linked; the small sun turns around the big one. Seen from the world, both suns cross the sky together, and the small sun swings from one side of the big sun to the other over a cycle of several days.

What the player sees over that cycle:
- **Small sun ahead:** it rises first. A thin, pale "first light" comes before the real dawn. The day is longer, the night shorter.
- **Small sun behind:** it sets last. A long, cold afterglow after dusk. Again a longer day, a shorter night.
- **Small sun beside the big one** (in line): both rise and set together. The shortest day and **the longest night**.

This is the answer to "some nights are longer than others": night length follows the small sun's cycle, and it is astronomically sound for a world circling a pair of suns. No seasons in phase 1.

**Rare event, the crossing:** now and then, when the small sun lines up, it passes in front of the big sun (a small dark dot, a slight dimming) or behind it. Rare by design.

### The two moons

The author asked for something astronomically accurate. Proposed:
- **The big moon:** slow, a long cycle of phases, the main night light.
- **The small moon:** fast, a short cycle. Real small fast moons (like Mars's Phobos) orbit faster than their world turns, so they **rise in the west and set in the east, and can cross the sky more than once a night.** Curious players will notice it runs backwards. It costs only a direction in code.
- **Phases** follow each moon's angle to the suns, as with a real moon. When the two suns stand apart, a moon could show a faint second sliver lit by the small sun (optional art detail, later).
- **Night brightness** follows the moons: both full, a pale silver night (the darkness layer is light); both new, **the dark night** (the darkest; the staff and lamps matter most).
- **Tides** follow the moons (recommended): high tide when the moons pull together, low when they pull apart. The Beach tide is then a sky effect, not a dice roll.

**Cycle lengths** are config values set in the play-test console. The design rule: the three cycles (small sun, big moon, small moon) have lengths with no common factor, so their combinations repeat rarely and the sky rarely looks the same twice.

**Rare sky events** (each with a stat, and a quiet console line the first time, if the author wants it):
- twin full moons,
- the dark night (both moons new),
- the longest night (small sun in line, no moons),
- the crossing (small sun over the big sun),
- a moon over a sun (an eclipse).

### Region air (see-through layers)

Every region shares the same moving sky. **A region with its own air puts a see-through layer between the sky and the scene** (author, 2026-12-11): a colour tint over the sky, plus slow drifting cloud strips if the region needs them. The sun and moons are still there, seen through the air.

- **Dueñon:** a green tint over the sky, so the sun and moons look dim and sickly green, plus murky clouds drifting slowly, cut from the artist's painted Dueñon clouds. Rancid green by day, murky green-black at night (author, 2026-12-11). The artist's samples (wizardidle-review/sky_cut/sky_duenon_day.png and sky_duenon_night.png) are only the colour target for noon and midnight.
- **Swamp:** grey, damp air. It must read differently from Dueñon: muted and wet, not sick and saturated.
- **Tundra:** pale, cold air; clear nights with many stars. The Tundra's painted haze is nearly opaque and reads as a white band at night (art fix, below).
- Other regions in phase 1 show the plain sky, unless the author wants more (for example a faint warm glow over the City at night with fewer stars, more stars over the Tower and the Desert, the Heidan above the clouds with clouds below it). Each extra region is one colour target and, if needed, one cloud strip.

The same mechanism serves the **sandstorm** and the **blizzard** weather: a moving see-through layer between sky and scene.

## Weather (decoration only)

The author's list for phase 1:

| Weather | Where |
|---|---|
| Clear sky | every outdoor region |
| Cloudy sky | every outdoor region |
| Rain | outdoor regions where rain fits (Prairie, Forest, Swamp, Town, City, Castle, Beach), not the Desert, Dunes or Tundra |
| Snow | Tundra |
| Blizzard | Tundra |
| Sandstorm | Desert, Dunes |
| High and low tide | Beach (follows the moons, above) |

**How it is picked** (recommended): one weather per region at a time, rolled at dawn and at dusk from the region's list with config weights, seeded per world so a reload shows the same weather. Walking into another region shows that region's own weather. Interiors show none. No weights here: they are config values set by feel in the console.

**Phase 2:** weather starts to matter (author: later).

## Interior flags

Every scene gets a sky flag (dev question 4 asks whether it can come from what already exists):
- **Open:** sky, tint, darkness and weather. All outdoor scenes, including Dueñon (open sky, author) and the portal tower's top.
- **Roofed:** no sky, no tint, no weather; its own fixed light. Caves, the Grotto, the Mine, the Volcano's underground scenes, Castle and Tower rooms, cabins, the shaman's hut, inns, dice houses, `_in` scenes.
- **Painted night:** a scene drawn at night (el_bosque8, the firefly clearing): no tint, until its day version exists.

A per-scene override covers the odd ones (a room with a big window, a balcony).

## Light sources

At night the darkness layer gets soft holes:
- **The staff:** a steady glow around the wizard (the author's idea). Recommended: the glow's colour follows the staff's state through the story.
- **Without the staff:** from about level 150 the seer carries the staff away until Heidan (199), and there may be other times he is without it. Recommended: a small lantern of his own, dimmer than the staff, so the loss can be seen at night.
- **Lamps and windows:** a new "light" hotspot kind, marked per scene in the hotspot dev tool (the author marks them, or the artist).
- **Fire:** inn and camp fires, the caravan fire pit, Volcano lava glow.
- **Spells:** spells are already drawn above the overlay; a spell can also open a brief hole in the darkness (a flash). Cheap, and it makes night fights look alive.

## Sleep and the clock

Today a rest is a fade to dark and back. Recommended for phase 1: **a rest does not move the clock** (no play change, and the player keeps seeing nights). Skipping to dawn waits for the fatigue system (author's note of 2026-11-29 20:47, phase 2).

## Stats to track

Dev owns stats and names. Proposed (world = lifetime, wizard = one life):
- Days passed: live and away separately (world).
- Dawns and nights seen live, with the page visible (world).
- Each rare sky event seen (world).
- Weather seen, per kind, in its own namespace (e.g. `weather.seen.<kind>`), so the weather blizzard never mixes with the boss-effect blizzard stat.
- Kills and deaths by night and by day (wizard and world): free to record now, useful in phase 2.

**Achievement ideas, for the author's approval** (names are drafts): a hundred nights seen; twin full moons; the dark night; the crossing (small sun over the big sun); every weather seen; a night of rain in every rainy region.

## Build order

**Dev**
1. The world clock (saved per world, play time, away by the 108 rule), plus a **time-of-day scrubber and a speed control in the dev tools**. The author reviews in the console; no tint or sky can be judged without it.
2. Sky flags for every scene (open, roofed, painted night, override).
3. Layer 2, the colour overlay, first on two or three scenes (plans/SCENES.md warned that tinting pixel art can muddy it); the author approves in the console, then all scenes.
4. Layer 3, darkness and light: staff glow, the lantern without the staff, the "light" hotspot kind, fires, spell flashes.
5. The sky model as plain data: clock to sun, small sun and moon positions, phases, night length, rare events. Checked in the play-test tool (how often each rare event comes up).
6. Layer 1, the sky drawn by code: gradient, sun and small sun, moons, stars, light strength.
7. The region air layers: tint plus drifting cloud strips (Dueñon first, then Swamp and Tundra), reused for sandstorm and blizzard.
8. Weather state per region and its drawing (rain, snow, clouds, tides from the moons).
9. The caravan camp counts clock days.
10. Stats; achievements once the author approves them.

**Artist**
1. sky_cut.py: fix the bluish fringe where the old sky met the land.
2. Sky cut, region by region in batches of about 25, starting with the region shown most (the Prairie). Review after the first region before going on. Thin-sky scenes (el_bosque1, la_ciudad2) may skip the cut.
3. Tundra haze: thin it so it does not read as a white band at night.
4. Beach sea: decide with the author whether the tint is enough at night or a night sea is needed; tide art (high and low water lines) for the Beach scenes.
5. The sun, the small sun and the two moons with their phase frames: several options on one sprite first, the author picks, then the rest.
6. Region air: per-region colour targets for noon and midnight (Dueñon done as samples), and drifting cloud strips cut from the painted clouds (Dueñon first).
7. Weather: rain, snowflakes, cloud shapes for the cloudy sky, sandstorm and blizzard strips.
8. el_bosque8 (firefly clearing): the day version, so it can follow the clock (art-notes 2026-12-08).

## Questions for dev

Paste to dev; answers go in the Decisions section.

1. Does live play advance a world clock now (one world minute per real minute) that the sky can read, and where is it saved? What does away.js add to it on return?
2. How does the wizard's age advance today (level, play time, world time)? Tombs show ages.
3. What does `config.home.campDays` count today, with no day clock, and what calls campDayPassed()?
4. Can a scene's open or roofed status come from what exists (region, map tier, `_in` names), or does each scene need a new flag?

## Story gaps found

1. **The soft-dead line and the sky.** Candidate 1 ("since dawn … before nightfall") was chosen for a day longer than a month's 7 world hours. A short day makes it false, and on return the sky may show night. Options: let the line read the sky as it is on return (a dawn, day, dusk and night variant; recommended, text and sky agree), or pick a line with no time of day in it.
2. **Dream texts with one moon or one sun:** `chap.moon` ("The moon turns over like a coin") and `night.sun` ("The sun goes out like a pinched wick") in docs/ideas/dreams.md. With two moons on screen, "the moon" reads as a mistake. "The sun" can stay (the big sun). Fix: "the pale moon", "one of the moons", or keep it as dream logic.
3. **Blizzard twice:** a boss effect and a weather. Its stats need separate names (above), and the draft achievement "Weather-proof" (boss blizzards and earthquakes) collides with real weather. Rename one of them.
4. **The staff light and the staffless chapters:** if the glow is the staff's, nights from about level 150 to 199 have no staff light (lantern, above). Check also the staff in the Volcano's lava (docs/ideas/world.md).
5. **STORY.md sceneries table:** Dueñon is listed as **deep** (with the Cave, the Grotto and the Mine), but it has an open sky. Its place phrases must not say "underground". The Beach is missing from the table.
6. **Echo games:** the sky is per world, so a new wizard after an erasure starts under the moons where the last one left them. The seer, who remembers every time jump, could notice. A possible déjà-vu line.
7. **The final battle in the divine realm:** which sky? A suggestion for later: no clock there; both suns and both moons stand in the sky at once.

## Phase 2 (night and weather change play, later)

Waiting for the author: the Fence who trades at night (PROFESSIONS.md), fatigue and sleep that skips to dawn (author's note 2026-11-29 20:47), camp ambushes and robberies at night, night enemies, weather that changes fights, the light radius mattering in the dark, a staff glow that grows with the story.

## Decisions

| Date | Question | Decision |
|---|---|---|
| 2026-12-11 | Layers | Dev's three layers (sky, colour overlay, light sources), agreed by the author. Layers 2 and 3 first, then sky cut and layer 1 region by region |
| 2026-11-29 | Phase 1 scope | Weather, day and night are decoration only; play changes come later (author) |
| 2026-11-29 | Suns | A big sun and a small sun linked to it; the small sun turns around the big one (author) |
| 2026-12-11 | Region skies | Not painted pictures. One moving sky drawn by code for every outdoor scene; a region with its own air adds a see-through tint and drifting cloud strips. Dueñon: green tint, dim sickly sun and moons, murky clouds from the painted ones; the artist's day and night samples are the noon and midnight colour targets. Same mechanism for Swamp, Tundra, sandstorm and blizzard (author) |
| 2026-12-11 | Dueñon | Open sky, rancid green by day, murky green-black at night (author) |
| 2026-11 (earlier) | Clock base, prior direction | plans/SCENES.md: tint from the game clock, not real time; none underground. Still open for the author to confirm below |

Open (asked in this order): 1 clock base; 2 day length (the caravan camp follows the clock); 3 the soft-dead line; 4 away time; 5 sky flags; 6 staff light and the staffless chapters; 7 sleep and the clock; 8 the sky model (night length from the small sun, cycles, the backward small moon, tides from the moons, rare events); 9 weather picking; 10 sky cut scope.
