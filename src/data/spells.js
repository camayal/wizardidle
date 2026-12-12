// Wizard Idle v2 - data module. Content is unchanged from v1 (hand-written by Carlos Alonso Maya Lastra).

// Spell animations: sprite sheet name -> school (for sound + stats), frame count and display name.
export const spells = {
    spellAnk_8: {school:"na",frames:16, name:"Faith"},
    spellBread_16: {school:"na",frames:16,name:"Eat"},
    spellChispasBlue_8: {school:"Frost",frames:16,name:"<span style='color:#1E90FF'>Ice shards</span>"},
    spellChispasGreen_8: {school:"Nature",frames:16,name:"<span style='color:#00AB00'>Poison needles</span>"},
    spellChispasReddish_8: {school:"Thunder",frames:16,name:"<span style='color:#FFD800'>Golden touch</span>"},
    spellChispasRed_8: {school:"Fire",frames:16,name:"<span style='color:#E32300'>Crimson flash</span>"},
    spellChispasWhite_8: {school:"Arcane",frames:16,name:"<span style='color:#BA47E0'>Arcane flare</span>"},
    spellChispasYellow_8: {school:"Thunder",frames:16,name:"<span style='color:#FFD800'>Sparks</span>"},
    spellColorSpin_16: {school:"Divine",frames:32,name:"<span style='background: linear-gradient(to right, #1E90FF, #4800FF, #FFD800, #E32300, #BA47E0, #00AB00);-webkit-text-fill-color:transparent;-webkit-background-clip:text;background-clip:text;'>Multielemental vortex</span>"},
    spellHeal_8: {school:"na",frames:16,name:"Heal"},
    spellKey_8: {school:"na",frames:16,name:"Open chest"},
    spellMaldicion_8: {school:"Shadow",frames:16,name:"<span style='color:#4800FF'>Curse</span>"},
    spellPinBlue_16: {school:"Arcane",frames:16,name:"Polymorphy"},
    spellPinRed_16: {school:"na",frames:16,name:"Death"},
    spellPoisson_8: {school:"Nature",frames:16,name:"<span style='color:#00AB00'>Toxic touch</span>"},
    spellPush1: {school:"Arcane",frames:12,name:"<span style='color:#BA47E0'>Arcane blast</span>"},
    spellPush10: {school:"Physical",frames:12,name:"Staff"},
    spellPush2: {school:"Arcane",frames:12,name:"<span style='color:#BA47E0'>Sonic boom</span>"},
    spellPush3: {school:"Nature",frames:12,name:"<span style='color:#00AB00'>Toxic strike </span>"},
    spellPush4: {school:"Fire",frames:12,name:"<span style='color:#E32300'>Fire explosion</span>"},
    spellPush5: {school:"Thunder",frames:12,name:"<span style='color:#FFD800'>Shock</span>"},
    spellPush6: {school:"Physical",frames:12,name:"Staff and cause hemorrhage"},
    spellPush7: {school:"Nature",frames:12,name:"<span style='color:#00AB00'>Viper strike</span>"},
    // the Water school (the nagas' only so far): placeholders, copies of the frost art and sound until the artist and musician make the real ones
    spellPushWater: {school:"Water",frames:12,name:"<span style='color:#00B4D8'>Water bolt</span>"},
    spellRingWater_8: {school:"Water",frames:16,name:"<span style='color:#00B4D8'>Whirlpool</span>"},
    spellPush8: {school:"Frost",frames:12,name:"<span style='color:#1E90FF'>Ice hit</span>"},
    spellPush9: {school:"Physical",frames:12,name:"Staff"},
    spellRainBlue_24: {school:"Frost",frames:24,name:"<span style='color:#1E90FF'>Blizzard</span>"},
    // Mora's own spells (the library boss, author 2026-12-11): fluorescent green, school unknown; `sound` stands in until the school has one of its own
    spellMoraGlyphs_24: {school:"Unknown",sound:"Arcane",frames:24,name:"<span style='color:#39FF14'>Forbidden glyphs</span>"},
    spellMoraEye_16: {school:"Unknown",sound:"Arcane",frames:16,name:"<span style='color:#39FF14'>The gaze between pages</span>"},
    spellMoraTendrils_16: {school:"Unknown",sound:"Arcane",frames:16,name:"<span style='color:#39FF14'>Tendrils of the deep</span>"},
    spellRainGreen_24: {school:"Nature",frames:24,name:"<span style='color:#00AB00'>Toxic rain</span>"},
    spellRainMultiColor_24: {school:"Divine",frames:24,name:"<span style='background: linear-gradient(to right, #1E90FF, #4800FF, #FFD800, #E32300, #BA47E0, #00AB00);-webkit-text-fill-color:transparent;-webkit-background-clip:text;background-clip:text;'>Multielemental tempest</span>"},
    spellRainPurple_24: {school:"Arcane",frames:24,name:"<span style='color:#BA47E0'>Arcane rain</span>"},
    spellRainRed_24: {school:"Fire",frames:24,name:"<span style='color:#E32300'>Armageddon</span>"},
    spellRainSpark_24: {school:"Thunder",frames:24,name:"<span style='color:#FFD800'>Storm</span>"},
    spellRingBlue_8: {school:"Frost",frames:16,name:"<span style='color:#1E90FF'>Frozen mist</span>"},
    spellRingGreen_8: {school:"Nature",frames:16,name:"<span style='color:#00AB00'>Poison cloud</span>"},
    spellRingPale_8: {school:"Fire",frames:16,name:"<span style='color:#E32300'>Superheated steam</span>"},
    spellRingRose_8: {school:"Arcane",frames:16,name:"<span style='color:#BA47E0'>Arcane atmosphere</span>"},
    spellRingYellow_8: {school:"Thunder",frames:8,name:"<span style='color:#FFD800'>Electrostatic ring</span>"},
    // Providence (the god's touch on the scene): 16 px frames, no gutter between them
    spellProvidence_a: {school:"na",frames:6,size:16,gap:0,ms:90,name:"Providence"},
    spellProvidence_b: {school:"na",frames:6,size:16,gap:0,ms:90,name:"Providence"},
    spellProvidence_c: {school:"na",frames:6,size:16,gap:0,ms:90,name:"Providence"},
    // The invisible hand and the signs (src/hand.js): effects on the enemy or the wizard, and the herbs (a still shown for ms)
    spellWeaken: {school:"na",frames:6,size:16,gap:0,ms:90,name:"Weakened"},
    // The nudge door glow (gold rim breathing round the arch, 32 px frames, the door 20 x 27 bottom-centre): a followed nudge toward an exit or a mouth
    spellDoorGlow: {school:"na",frames:6,size:32,gap:0,ms:160,name:"Door glow"},
    spellGraze: {school:"na",frames:6,size:16,gap:0,ms:90,name:"Graze"},
    spellHerb_a: {school:"na",frames:1,size:16,gap:0,ms:900,name:"Herb"},
    spellHerb_b: {school:"na",frames:1,size:16,gap:0,ms:900,name:"Herb"},
    spellHerb_c: {school:"na",frames:1,size:16,gap:0,ms:900,name:"Herb"},
    // The god's miracles (src/miracles.js): Sanctuary 40 px, Wrath strike 64 x 96 (h = frame height; exact = drawn 1:1 over the enemy from the top of the tall viewer, ground burst on the walk line)
    spellMercyShield: {school:"na",frames:4,size:40,gap:0,ms:140,name:"Mercy shield"},
    spellWrathStrike_sword: {school:"na",frames:8,size:64,h:96,exact:true,gap:0,ms:90,name:"Wrath strike"},
    spellWrathStrike_pillar: {school:"na",frames:8,size:64,h:96,exact:true,gap:0,ms:90,name:"Wrath strike"},
    spellMushroom_black: {school:"na",frames:1,size:32,gap:0,ms:900,name:"Mushroom"},
    spellMushroom_blue: {school:"na",frames:1,size:32,gap:0,ms:900,name:"Mushroom"},
    spellMushroom_brown: {school:"na",frames:1,size:32,gap:0,ms:900,name:"Mushroom"},
    spellMushroom_green: {school:"na",frames:1,size:32,gap:0,ms:900,name:"Mushroom"},
    spellMushroom_green2: {school:"na",frames:1,size:32,gap:0,ms:900,name:"Mushroom"},
    spellMushroom_grey: {school:"na",frames:1,size:32,gap:0,ms:900,name:"Mushroom"},
    spellMushroom_grey2: {school:"na",frames:1,size:32,gap:0,ms:900,name:"Mushroom"},
    spellMushroom_orange: {school:"na",frames:1,size:32,gap:0,ms:900,name:"Mushroom"},
    spellMushroom_purple: {school:"na",frames:1,size:32,gap:0,ms:900,name:"Mushroom"},
    spellMushroom_red: {school:"na",frames:1,size:32,gap:0,ms:900,name:"Mushroom"},
    spellMushroom_red2: {school:"na",frames:1,size:32,gap:0,ms:900,name:"Mushroom"},
    spellMushroom_silver: {school:"na",frames:1,size:32,gap:0,ms:900,name:"Mushroom"},
    spellMushroom_tan: {school:"na",frames:1,size:32,gap:0,ms:900,name:"Mushroom"},
    spellMushroom_teal: {school:"na",frames:1,size:32,gap:0,ms:900,name:"Mushroom"},
    spellMushroom_white: {school:"na",frames:1,size:32,gap:0,ms:900,name:"Mushroom"},
    spellMushroom_yellow: {school:"na",frames:1,size:32,gap:0,ms:900,name:"Mushroom"},
    spellSparkGold_8: {school:"Thunder",frames:16,name:"<span style='color:#FFD800'>Shock</span>"},
    spellSparkGreen_8: {school:"Nature",frames:16,name:"<span style='color:#00AB00'>Poison sparks</span>"},
    spellSparkRose_8: {school:"Arcane",frames:16,name:"<span style='color:#BA47E0'>Arcane sparks</span>"},
    spellSparkWhite_8: {school:"Frost",frames:16,name:"<span style='color:#1E90FF'>Ice sparks</span>"},
    spellSparkYellow_8: {school:"Fire",frames:16,name:"<span style='color:#E32300'>Fire sparks</span>"},
    spellSpiralBlue_15: {school:"Frost",frames:15,name:"<span style='color:#1E90FF'>Frozen spiral</span>"},
    spellSpiralGreen_15: {school:"Nature",frames:15,name:"<span style='color:#00AB00'>Rancid spiral</span>"},
    spellSpiralRed_15: {school:"Fire",frames:15,name:"<span style='color:#E32300'>Flame spiral</span>"},
    spellSpiralRose_15: {school:"Arcane",frames:15,name:"<span style='color:#BA47E0'>Arcane spiral</span>"},
    spellSpiralYellow_15: {school:"Thunder",frames:15,name:"<span style='color:#FFD800'>Electric spiral</span>"},
    spellStudyGood_15: {school:"na",frames:30,name:"Study ok"},
    spellStudySleep_15: {school:"na",frames:30,name:"Study sleep"},
    spellStudyTry_16: {school:"na",frames:32,name:"Study try"},
    spellWhiteMaldicion_8: {school:"Shadow",frames:16,name:"<span style='color:#4800FF'>White curse</span>"},
    spellWhiteSpin_16: {school:"Frost",frames:32,name:"<span style='color:#1E90FF'>Wind of cold</span>"},
    spellEarthSpike_10: {school:"Nature",frames:20,name:"<span style='color:#00AB00'>Earth spike</span>"},
    spellIceSpike_10: {school:"Frost",frames:20,name:"<span style='color:#1E90FF'>Ice spike</span>"},
    spellChispasMulti_12: {school:"Divine",frames:24,name:"<span style='background: linear-gradient(to right, #1E90FF, #4800FF, #FFD800, #E32300, #BA47E0, #00AB00);-webkit-text-fill-color:transparent;-webkit-background-clip:text;background-clip:text;'>Multielemental sparks</span>"},
    spellCoins: {school:"na",frames:20,name:"Coin"},
    spellSleep_24: {school:"na",frames:24,name:"Sleep"},
    spellMultiDivine_28: {school:"na",frames:28,name:"Divine interaction"},
    spellMiniDados_18: {school:"na",frames:18,name:"Dice",ms:80},   // ms: its own frame time (1.44 s, under the dice game's 1.5 s step; dice.ogg is 2.07 s)
};

// Spells the wizard learns, one tier every 10 levels (v1: spellTier0..spellTier20).
export const spellTiers = [
    // the staff hits (spellPush6, 9, 10: school Physical) are left out: he is a wizard, only spells;
    // bosses still use them (zones.js bossSpell)
    "spellPush1,spellPush2,spellPush3,spellPush4,spellPush5", // tier 0
    "spellPush7,spellPush8", // tier 1
    "spellChispasBlue_8,spellChispasGreen_8,spellChispasReddish_8", // tier 2
    "spellChispasRed_8,spellChispasWhite_8,spellChispasYellow_8", // tier 3
    "spellMaldicion_8,spellPoisson_8", // tier 4
    "spellSpiralBlue_15,spellSpiralGreen_15", // tier 5
    "spellSpiralRed_15,spellSpiralRose_15", // tier 6
    "spellSpiralYellow_15,spellWhiteSpin_16", // tier 7
    "spellWhiteMaldicion_8,spellRingBlue_8", // tier 8
    "spellEarthSpike_10,spellIceSpike_10", // tier 9
    "spellRingGreen_8,spellRingPale_8", // tier 10
    "spellRingRose_8,spellRingYellow_8", // tier 11
    "spellSparkGold_8,spellSparkGreen_8", // tier 12
    "spellSparkRose_8,spellSparkWhite_8", // tier 13
    "spellRainBlue_24,spellRainRed_24,spellSparkYellow_8", // tier 14
    "spellRainGreen_24", // tier 15
    "spellRainSpark_24", // tier 16
    "spellRainPurple_24", // tier 17
    "spellChispasMulti_12", // tier 18
    "spellRainMultiColor_24", // tier 19
    "spellColorSpin_16", // tier 20
];

// Spells an enemy can cast, by the `type` of its sprite (v1: wizard_spells, melee_spells...).
export const npcSpells = {
    wizard: "spellPush1,spellPush2,spellPush3,spellPush4,spellPush5,spellPush7,spellPush8",
    melee: "spellPush9,spellPush6,spellPush10",
    fire: "spellPush4",
    frost: "spellPush8",
    nature: "spellPush3,spellPush7",
    arcane: "spellPush1,spellPush2",
    thunder: "spellPush5",
    divine: "spellChispasMulti_12",
    // the beach nagas: poison and water (Water is its own school now)
    naga_caster: "spellPush3,spellPush7,spellPoisson_8,spellPushWater",
    range: "spellPoisson_8,spellPush3",
    water: "spellPushWater",
};
