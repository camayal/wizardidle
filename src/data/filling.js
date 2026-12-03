// Wizard Idle - filling scenes (docs/plans/SCENES.md): the scenes shown between two fixed places of the travel graph,
// so a trip has length. Composed from parts (floor + props + front layer), picked by the wizard's seed.
// Only the zones listed here have them so far (first proof: the City and its bridges).
//
// A terrain (keyed by the zone the wizard walks out of or into):
//   floors: the floor pictures (scene names, 256 x 96) the seed picks from; a floor may be mirrored.
//           PLACEHOLDER: existing scenes of the zone until the artist cuts real floors (img/places/filling/).
//   props:  { art, x, y, front, w?, h? } pictures laid over the floor, the seed picks `propsPerScene` of them. `front` ones also go
//           in the front layer (over the wizard). A prop never covers the walk band (WALK_BAND) unless it is `front`.
//           Empty until the artist hands over props; the engine already honours them.
export const terrains = {
    la_Ciudad: {
        floors: ['la_Ciudad1', 'la_Ciudad2', 'la_Ciudad3'],
        props: [],
        propsPerScene: 2,
    },
};

// The strip of the scene the wizard walks along (art px, top and bottom of the scene's 96 rows): no ordinary prop may cover it.
export const WALK_BAND = { top: 20, bottom: 64 };
