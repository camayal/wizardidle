// Wizard Idle v2 - Achievement rarity: eight tiers, from the grey common to the golden divine.
// Tiers come from tools/odds.py (share of players who ever earn it, with players quitting at random;
// data docs/playtests/2026-11-18-odds-data) and judgment: hydramystery (bots know the mantra, a person must find it)
// and the never-seen ones (tocado, eagle, capricorreturns, namesake) keep their guessed tier. Re-run odds.py after real testing. Achievements not listed are common.

const tiers = [
    {key: "common",    name: "Common",    color: "#6e6e6e"},
    {key: "uncommon",  name: "Uncommon",  color: "#2e8b2e"},
    {key: "rare",      name: "Rare",      color: "#2468c8"},
    {key: "epic",      name: "Epic",      color: "#8a3fc0"},
    {key: "legendary", name: "Legendary", color: "#e07a10"},
    {key: "mythic",    name: "Mythic",    color: "#c02828"},
    {key: "ancient",   name: "Ancient",   color: "#1a9aa8"},
    {key: "divine",    name: "Divine",    color: "#d4a017"},
];


/// NOTE FOR DEV: I THINK RARITY SHOULD BE IN src/data/achievements.js, NOT HERE. 
/// We can leave tiers because probably in the future we can use the same tier system for other things, but rarity is specific to achievements.d
const rarityOf = {
    logro_lvl2: "common", logro_primerbossderrotado: "common", logro_primeraderrotaporboss: "common", logro_gallina: "uncommon", logro_attack500: "common",
    logro_ultimocapricor: "common", logro_killedbysheep: "common",
    logro_attack1000: "uncommon", logro_killedbychicken: "uncommon",
    logro_level140: "rare", logro_level200: "rare", logro_hategod: "rare", logro_runas: "rare", logro_hydramystery: "rare",
    logro_mythicalseven: "legendary",      // placeholder: 3 + 3 of a pair that makes seven on the first throw is 60 in 46656, about 0.13% of Sevens games
    logro_shutbox: "rare",      // placeholder: depends on belief and luck, to be rated by the sim
    logro_pathcaravan: "uncommon", logro_pathshelter: "uncommon", logro_pathshaman: "uncommon",      // placeholders: each wizard takes one path by his personality
    logro_camplost: "rare",
    logro_gruaimin_many: "uncommon", logro_gruaimin_last: "rare", logro_gruaimin_pet: "epic", logro_gruaimin_ouch: "rare",      // placeholders: Path B only (src/gruaimin.js)
    logro_cigotuvis: "epic",      // placeholder: the secret library boss (config.libraryBoss.p per fight in two late Tower rooms)      // placeholder: a second fall in one wave of the defence
    logro_escort: "uncommon",   // placeholder: strangers on the road ask for escorts fairly often; re-rate with a playtest (the bots do not take quests)
    logro_sevensall: "rare",      // placeholder: about 4% of the Sevens games he plays (the bots never play dice); re-rate with a playtest
    logro_tarotfound: "epic", logro_tarotfirst: "epic",      // placeholders: the bots never visit the cabin (rare find, 1.2% per Forest explore), so the playtest cannot rate them; judge by hand
    logro_hardened: "rare", logro_mercy: "rare", logro_wrath: "rare", logro_distant: "rare",
    logro_tocado: "rare", logro_vistoaguilaencueva: "rare",
    logro_pots: "epic", logro_botines: "epic",
    logro_tabernero: "legendary", logro_capricorreturns: "legendary",
    logro_etymosbreak: "rare", logro_fragment_air: "epic", logro_fragment_fire: "epic", logro_fragment_poison: "epic", logro_fragment_water: "epic", logro_fragment_ice: "epic", logro_fragment_gold: "epic", logro_fragments: "mythic",      // placeholders: the break below every fragment, all six above them; set the real tiers after the odds playtest
    logro_libros: "mythic", logro_spectra: "legendary",
    logro_namesake: "divine",
};

export { tiers, rarityOf };
