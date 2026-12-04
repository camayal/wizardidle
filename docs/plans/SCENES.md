# Scenes plan: fixed places and filling scenes

The world is **fixed places marked in the travel graph** (recognisable scenes with important elements), with **filling scenes** shown *between* them so a trip feels like a journey: city to the bridge is 1-2 filling scenes, city to parts of the Prairie about 4. Trimmed 2026-12-03: the old plan of a fully random composed world (2026-11-13; dropped by the author as a design mistake) and the full text are archived as completed_SCENES.

## Built (dev, checked 2026-12-03)

- Filling scenes are composed from parts (floor + props + front layer), seeded per wizard (`state.seed`), counted from the travel graph per leg, with the same events as exploring.
- Art for 14 regions: Prairie, Forest, Desert, Dunes, Swamp, Tundra, Town, City, Beach, Dueñon, Volcano, Cave, Grotto, Mine, Heidan. The Tower and the Castle have none, on purpose.
- Real floors and props only on legs the author marks as road (Modes > Travel); other legs use placeholder floors.
- Exits are nudged through the clickable spots (hotspots, built).

## Rules that still hold

- **Protected spots:** no prop covers the wizard's place, the enemy's spot, the find spots, the statue, doors and the path to them, or the enemies' entrance paths (the strip from the right edge to the enemy's spot, and the ground at his spot).
- **Fixed places** (inn doors, shrines, dice houses, stairs) live in one scene each, so they can be found, remembered and shown on the map.
- **The walk stays:** out at the right edge, in from the left.

## Open

1. **How many floor and prop variants per terrain** (art cost against variety; the author decides per region).
2. **Rare filling scenes:** can a filling scene come in a rare variant? The 2026-11-13 decision for rare variants still fits if yes: a soft console line the first time (*"{name} has never seen the Forest like this"*), a stat (`explore.rareScenes`, per world) and a few achievements (first rare scene, all of a zone's).
3. **Off-road legs:** they still use placeholder floors. Do they get real art, or stay plain?
4. **Light and weather** (not built): day, dusk and night as a tint from the game clock, not real time (none underground); weather per zone (rain in the Forest and Swamp, snow in the Tundra, sand in the Desert and Dunes, ash near the Volcano; none in the Heidan or underground). Test a night tint on two or three scenes first: tinting pixel art can muddy the palette.
5. **Fog on the maps** (scene by scene or zone by zone): see docs/ideas/world.md and the MAPS.md "Left to do" list.
