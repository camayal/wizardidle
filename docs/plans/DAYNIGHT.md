# Day and night plan

A plan for the sky over the world: a day clock, the sun with its small sun, the two moons, region air and light at night. Weather comes in a later phase (author, 2026-12-11). From the author's note of 2026-11-29 11:04 (weather, day and night) and dev's note of 2026-12-11 (the code side). Nothing here is built yet. Dev waits for the author's OK before building.

**Phase 1 is time only, and mostly decoration:** night changes what the player sees. The one play change is rest: a rest moves the clock, and camping follows new rules (see *Rest and the clock*). Weather and other night effects come later (end of this plan).

## The three layers (agreed, not reopened)

From back to front, as dev and the author agreed on 2026-12-11:

1. **Sky layer** (behind every outdoor scene, a canvas under the scene): the moving sky, drawn by code (see *The sky*).
2. **Colour overlay** (over the scene and the sprites, under the spells): a tint that follows the clock: warm at dawn, none at noon, orange at dusk, dark blue at night. Roofed scenes skip it. It works on all 424 scenes with no new art.
3. **Light sources** (at night): a darkness layer with soft holes around the staff and around lamps and windows (a new "light" hotspot kind).

Build order (agreed): layers 2 and 3 first (no art), then the sky cut and layer 1 region by region. An uncut scene still works with layers 2 and 3: its painted day sky is simply tinted.

## The day clock

- **One clock per world**, saved on `world` (the sky belongs to the world, not to one wizard). There is no world clock yet: play time today is per wizard (dev, 2026-12-11).
- **Play time** drives it (author): the clock runs while the game runs, so every player sees every hour of the day.
- **A full day inside one session** (author). Start guess: **15 real minutes per day**, a config value to set in playtests.
- **Phases:** dawn, day, dusk, night, with smooth blends (light strength moves continuously, never in steps). Night length is not fixed: the small sun decides it (below).
- **Away time:** the sky moves by away time divided by 108 (the away rule, DECISIONS 2026-11-17). On return the sky shows wherever the clock landed; the player may come back to a night. Nothing is announced. Sky events that happen while away are not counted as seen. With 15-minute days, one world hour is four sky days, so a month away (about 7 world hours) passes about a month of sky days: the moons and the caravan camp move on while the player is gone.
- **The caravan camp** (campDayPassed(), `config.home.campDays`, today 3) counts sky days. Nothing calls it yet; this clock is what it was waiting for. Check in playtests how often the home should move with 15-minute days.
- **The wizard's age** grows with levels, not with time (dev, 2026-12-11), so the sky never ages him. See *Story gaps found*, item 2.

## The sky

**One moving sky for every outdoor scene, drawn by code** (author, 2026-12-11). It is not a painted picture per region: a fixed picture cannot move the sun, the small sun or the moons, and cannot change the light smoothly. The sky draws:
- a gradient by time of day,
- the sun and the small sun,
- the two moons, with their phases,
- stars (fading in at dusk, out at dawn),
- light strength following the clock.

The sky layer must not depend on the scene height: the author's v3.0.0 note (taller scenes to show tree tops, mountains and "moons and suns cycles") will reuse it on a taller canvas.

**The goal is variety, not realism** (author). The model below is borrowed from real astronomy so that it holds together, but every value is chosen for how many different nights it gives.

### The astronomical model

The world circles a pair of suns, the way real planets do around double stars (a "circumbinary" orbit). The small sun orbits the big one (author). Seen from the world, both suns cross the sky together each day, and the small sun swings from one side of the big sun to the other and back over a cycle of several days.

Everything follows from four clocks, all config values:

| Clock | What it moves |
|---|---|
| The day | The whole sky turns once: suns, moons and stars rise and set |
| The small sun's cycle | How far the small sun stands ahead of or behind the big sun |
| The big moon's cycle | Its place among the stars and its phase |
| The small moon's cycle | The same, **going round the other way** (author) |

**Rule for variety:** the three cycle lengths share no common factor, so their combinations repeat rarely and the sky seldom looks the same twice. Dev picks start values by that rule; the author sets them in the console.

### The sun and the small sun

What the player sees over the small sun's cycle:
- **Small sun ahead:** it rises first. A thin, pale "first light" comes before the real dawn. Longer day, shorter night.
- **Small sun behind:** it sets last. A long, cold afterglow after dusk. Longer day, shorter night.
- **Small sun beside the big one** (in line): both rise and set together. The shortest day and **the longest night**.

This answers "some nights are longer than others": night length follows the small sun's cycle.

**Rare event, the crossing:** now and then, at the in-line point, the small sun passes in front of the big sun (a small dark dot, a slight dimming). Rare by design: it needs the in-line day to meet a second, slower condition.

### The two moons

The two moons go round in opposite directions (author). Real worlds have moons like that (Neptune's Triton goes backwards). In the sky:
- **One moon** rises in the east and sets in the west, a little later each night, like ours.
- **The small moon** is the fast one that goes backwards (author): it rises in the west and sets in the east, and drifts against the stars the other way. The big moon is the slow one that rises in the east.
- Because they travel towards each other, **they meet in the sky often**: a visible moment when one passes the other. Each meeting happens with different phases, at a different hour.
- **Phases** follow each moon's angle to the suns, as with a real moon. When the two suns stand apart, a moon could show a faint second sliver lit by the small sun (optional art detail, later).
- **Night brightness** follows the moons: both full, a pale silver night (the darkness layer is light); both new, **the dark night** (the darkest; the staff and lamps matter most).

### Rare sky events

Each has a stat and a quiet console line the first time it is seen (author's choice of option 1):
- twin full moons,
- the dark night (both moons new),
- the longest night (small sun in line, no moons up),
- the crossing (small sun over the big sun),
- the moons meeting while both are full,
- a moon over a sun (an eclipse).

### Region air (see-through layers)

Every region shares the same moving sky. **A region with its own air puts a see-through layer between the sky and the scene** (author, 2026-12-11): a colour tint over the sky, plus slow drifting cloud strips if the region needs them. The sun and moons are still there, seen through the air.

- **Dueñon:** a green tint over the sky, so the sun and moons look dim and sickly green, plus murky clouds drifting slowly, cut from the artist's painted Dueñon clouds. Rancid green by day, murky green-black at night (author, 2026-12-11). The artist's samples (C:/Users/camayal/OneDrive/Documentos/GitHub/wizardidle-review/sky_cut/sky_duenon_day.png and sky_duenon_night.png) are only the colour target for noon and midnight.
- **Swamp:** grey, damp air. It must read differently from Dueñon: muted and wet, not sick and saturated.
- **Tundra:** pale, cold air; clear nights with many stars. The Tundra's painted haze is nearly opaque and reads as a white band at night (art fix, below).
- Other regions in phase 1 show the plain sky, unless the author wants more (for example a faint warm glow over the City at night with fewer stars, more stars over the Tower and the Desert, the Heidan above the clouds with clouds below it). Each extra region is one colour target and, if needed, one cloud strip.

The same layer will later carry the sandstorm and the blizzard (weather phase).

## Sky flags

Open is the default: sky, tint and darkness. Only two flags (author, 2026-12-11), no per-scene override:

- **Roofed:** no sky, no tint; its own fixed light. Given by rule (dev, 2026-12-11): `_in` scenes, the Castle rooms (isCastleRoom), the Tower rooms, la_Cueva, la_Mina, la_Gruta and the healer cabins. Plus one short list for the rest (taverns, dice houses, the shaman's hut, the Volcano's underground scenes and any odd scene); dev drafts the list and the author checks it in the console.
- **Night:** el_bosque8 (the firefly clearing), the only painted-night scene. It becomes a normal scene by day, and its glowing insects show only at night. Until its day version exists it is a placeholder.

Dueñon is open (author) and the portal tower's top is open.

## Light sources

At night the darkness layer gets soft holes:
- **The staff:** a steady glow around the wizard whose colour follows the staff's state through the story (author).
- **Without the staff:** while the seer has it (about levels 150-199), a dimmer lantern of his own (author), so the loss can be seen at night.
- **Lamps and windows:** a new "light" hotspot kind, marked per scene in the hotspot dev tool.
- **Fire:** inn and camp fires, the caravan fire pit, the Volcano's lava glow.
- **Spells:** spells are already drawn above the overlay; a spell can also open a brief hole in the darkness (a flash), so night fights look alive.

## Rest and the clock

**Today** (dev, 2026-12-11): the event picker sometimes rolls the inn event, and he rests only if his HP is below max (or a delivery's inn turns up). No HP threshold, no timer. In a zone with an inn (la_Ciudad, el_Poblado, el_Desierto) he looks for the inn; anywhere else he camps. An inn or a home heals all the missing HP; a camp heals the missing HP divided by a random 1 to 5 (about half on average).

Decided (author, 2026-12-11): **a rest moves the clock**, under new rules.
- **A night at an inn moves the clock to the next dawn.**
- **Camping happens only late at night** and lasts a few in-game hours. It is never a super-well rest (today's camp heal already fits: about half the missing HP). The camping branch of the inn event fires only late at night.
- **Worn out before late night:** he keeps going, healing after fights, and camps when late night comes.
- During the rest's dark fade the clock jumps forward, so he wakes to a later sky.
- Dreams already come on rests (completed SLEEP plan); with camping only at night, dreams stay night things.
- **The inn event by day:** he does not sleep. For now he goes to the inn only to look for quests (the inn's job offers); he sleeps there only at dusk or at night.

**To watch in the play-test console:** a night at an inn skips to dawn, so in inn zones (la_Ciudad, el_Poblado, el_Desierto) the player may rarely see a night. Night is the new thing to look at; if nights feel rare there, the author decides what to change.
- **For later:** wizards get physiological cycles, circadian rhythm included (author). This joins the author's 2026-11-29 20:47 note on eating, fatigue and hobbies.

## Stats to track

Dev owns stats and names. Proposed (world = lifetime, wizard = one life):
- Sky days passed: live and away separately (world).
- Dawns and nights seen live, with the page visible (world).
- Nights slept through (rest) and camps made at night (wizard and world).
- Each rare sky event seen (world).
- Kills and deaths by night and by day (wizard and world): free to record now, useful later.

**Achievement ideas, for the author's approval** (names are drafts): a hundred nights seen; twin full moons; the dark night; the crossing; the moons meeting while full. Weather achievements wait for the weather phase.

## Build order

**Dev**
1. The world clock on `world` (play time, away by the 108 rule), plus a **time-of-day scrubber and a speed control in the dev tools**. The author reviews in the console; no tint or sky can be judged without it.
2. Sky flags: roofed by rule plus the short list; the night flag on el_bosque8.
3. Layer 2, the colour overlay, first on two or three scenes (plans/SCENES.md warned that tinting pixel art can muddy it); the author approves in the console, then all scenes.
4. Layer 3, darkness and light: staff glow by staff state, the lantern without the staff, the "light" hotspot kind, fires, spell flashes.
5. Rest and the clock (events.js inn event, wakeUp): a night at an inn jumps to the next dawn; the camping branch fires only late at night and moves the clock a few hours; the soft-dead line replaced (src/data/awayTexts.js).
6. The sky model as plain data: the four clocks to sun, small sun and moon positions, phases, night length, rare events. Checked in the play-test tool (how often each rare event comes up).
7. Layer 1, the sky drawn by code: gradient, sun and small sun, moons, stars, light strength.
8. The region air layers: tint plus drifting cloud strips (Dueñon first, then Swamp and Tundra).
9. The caravan camp counts sky days (campDayPassed()).
10. Stats; achievements once the author approves them.

**Artist**
1. sky_cut.py: fix the bluish fringe where the old sky met the land.
2. Sky cut, region by region in batches of about 25, **Prairie first; the author reviews after the first region** before the next. Thin-sky scenes (el_bosque1, la_ciudad2) may skip the cut.
3. Tundra haze: thin it so it does not read as a white band at night.
4. Beach sea: decide with the author whether the tint is enough at night or a night sea is needed.
5. The sun, the small sun and the two moons with their phase frames: several options on one sprite first, the author picks, then the rest.
6. Region air: per-region colour targets for noon and midnight (Dueñon done as samples), and drifting cloud strips cut from the painted clouds (Dueñon first).
7. el_bosque8: the day scene, with the glowing insects on their own layer, shown only at night.

## Questions for dev

All five answered 2026-12-11 (Decisions).

## Story gaps found

1. **Dream texts with one moon:** `chap.moon` ("The moon turns over like a coin") in docs/ideas/dreams.md. With two moons on screen, "the moon" reads as a mistake. Fix: "the pale moon", "one of the moons", or keep it as dream logic. `night.sun` can stay (the big sun).
2. **Days and age:** with 15-minute days a wizard sees thousands of dawns, while his age grows only with levels. If a stats page shows "days" next to his age, they contradict. Suggested: count "dawns seen", never "days lived", and keep it away from the age line.
3. **The staffless nights:** the lantern covers levels 150-199. Check also the staff in the Volcano's lava (docs/ideas/world.md): does he carry it there, or is that another lantern time?
4. **STORY.md sceneries table:** Dueñon is listed as **deep** (with the Cave, the Grotto and the Mine), but it has an open sky. Its place phrases must not say "underground". The Beach is missing from the table.
5. **Echo games:** the sky is per world, so a new wizard after an erasure starts under the moons where the last one left them. The seer, who remembers every time jump, could notice. A possible déjà-vu line.
6. **The final battle in the divine realm:** which sky? A suggestion for later: no clock there; both suns and both moons stand in the sky at once.
7. **For the weather phase:** "blizzard" is both a boss effect and a weather. Weather stats need their own names, and the draft achievement "Weather-proof" (boss blizzards and earthquakes) collides with real weather.

## Later phases

**Weather** (moved here by the author, 2026-12-11; decoration first, influential later). The author's list: clear sky, cloudy sky, rain, snow and blizzard in the Tundra, sandstorms, high and low tide. Notes kept for then:
- Tides can follow the moons (high when the moons pull together), not a dice roll.
- Sandstorm and blizzard use the region air layer.
- A first idea for picking: one weather per region, rolled at dawn and dusk, seeded per world.
- Weather stats in their own namespace (`weather.seen.<kind>`).
- Art: rain, snowflakes, cloud shapes, sandstorm and blizzard strips, tide lines for the Beach scenes.

**Night changes play** (author: later): physiological cycles and fatigue, eating, the Fence who trades at night (PROFESSIONS.md), camp ambushes and robberies, night enemies, the light radius mattering in the dark, a staff glow that grows with the story.

## Decisions

| Date | Question | Decision |
|---|---|---|
| 2026-12-11 | Layers | Dev's three layers (sky, colour overlay, light sources), agreed by the author. Layers 2 and 3 first, then sky cut and layer 1 region by region |
| 2026-11-29 | Suns | A big sun and a small sun; the small sun orbits the big one (author) |
| 2026-12-11 | Region skies | Not painted pictures. One moving sky drawn by code for every outdoor scene; a region with its own air adds a see-through tint and drifting cloud strips. Dueñon: green tint, dim sickly sun and moons, murky clouds from the painted ones; the artist's day and night samples are the noon and midnight colour targets. Same mechanism for Swamp and Tundra, and later sandstorm and blizzard (author) |
| 2026-12-11 | Dueñon | Open sky, rancid green by day, murky green-black at night (author) |
| 2026-12-11 | 1. Clock base | **Play time** (author) |
| 2026-12-11 | 2. Day length | **A full day within one session.** Start guess 15 real minutes, a config value set in playtests (author) |
| 2026-12-11 | 3. Soft-dead line | **Replace it with one line that names no time of day** (author). The line is chosen below |
| 2026-12-11 | 4. Away time | **The sky moves by away time / 108** (author) |
| 2026-12-11 | 5. Sky flags | **Only "roofed" and "night".** Open is the default; no per-scene override. el_bosque8 is the only painted-night scene, a placeholder: glowing insects only at night, a plain scene by day (author) |
| 2026-12-11 | 6. Staff light | **The glow follows the staff's state; a dimmer lantern while the seer has the staff (about levels 150-199)** (author) |
| 2026-12-11 | 7. Rest | **A rest moves the clock.** Camping only late at night, a few in-game hours, never a super-well rest. For later: physiological cycles, circadian included (author) |
| 2026-12-11 | 8. Sky model | **Close to option 1, for variety, not realism:** one sun orbits the other; the two moons go round in opposite directions; night length from the small sun; cycles that rarely line up; rare events with a stat and a quiet first console line (author) |
| 2026-12-11 | 9. Weather | **Skipped for now; time only.** Weather moves to a later phase (author) |
| 2026-12-11 | 10. Sky cut | **Region by region in batches of about 25, Prairie first; the author reviews after the first region** (author) |
| 2026-12-11 | Dev Q1, clock | No world clock yet. Play time is `state.meta.playTimeMs` per wizard; away.js adds world hours only to the stat `away.worldHours`. The day clock needs a new saved field on `world` (dev) |
| 2026-12-11 | Dev Q2, age | Age grows with levels, not time (per level, also on away levels); the sky does not age him (dev) |
| 2026-12-11 | Dev Q3, camp | `config.home.campDays` = 3; nothing calls campDayPassed() yet (dev) |
| 2026-12-11 | Dev Q4, roofed | `_in` names, Castle rooms, Tower rooms, la_Cueva, la_Mina, la_Gruta and the healer cabins are roofed by rule; the rest (taverns, dice houses, odd scenes) on one short list (dev) |

| 2026-12-11 | Soft-dead line | **"{name} opens one eye. 'If you are coming,' he whispers, 'come now.'"** Replaces candidate 1 (author) |
| 2026-12-11 | Inn rest | **A night at an inn moves the clock to the next dawn** (author) |
| 2026-12-11 | Worn out before late night | **He keeps going, healing after fights, and camps when late night comes** (author) |
| 2026-12-11 | Backward moon | **The small moon is the fast one that crosses the sky backwards** (author) |
| 2026-12-11 | Dev Q5, camping today | The inn event is rolled by the event picker; he rests only if HP is below max (or a delivery's inn). Inn zones (la_Ciudad, el_Poblado, el_Desierto) look for the inn, elsewhere he camps. Inn or home heals all missing HP; a camp heals missing HP / random 1-5. With the new rule the camping branch fires only late at night (dev) |

| 2026-12-11 | Inn event by day | **He does not sleep.** For now he goes to the inn only to look for quests (the inn's job offers); he sleeps there only at dusk or at night (author) |

Nothing open. The plan is ready to build once the author gives dev the OK.
