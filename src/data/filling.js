// Wizard Idle - filling scenes (docs/plans/SCENES.md): the scenes shown between two nodes of the travel graph, so a trip has length.
// Made on the fly for whatever region the leg is in (the region of the stage at its end), composed from parts picked by the wizard's seed.
//
// Floors: the region's own scenes (placeholder, until the artist cuts real floors into img/places/filling/<zone>/); a floor may be mirrored.
// Props: `props[zone]` = [{ art, x, y, h?, front }] pictures laid over the floor, the seed picks `propsPerScene` of them; `front` ones also go in
//        the front layer (over the wizard). A prop never covers the walk band (WALK_BAND) unless it is `front`. Empty until the artist hands over parts.
export const props = {};
export const propsPerScene = 2;

// Regions that never get filling scenes for now (the Tower has its own walks, doors and stairs; the Castle waits).
export const noFilling = new Set(['la_Torre', 'el_Castillo']);

// The strip of the scene the wizard walks along (art px, top and bottom of the scene's 96 rows): no ordinary prop may cover it.
export const WALK_BAND = { top: 20, bottom: 64 };
