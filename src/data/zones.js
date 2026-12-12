// Wizard Idle v2 - data module. Content is unchanged from v1 (hand-written by Carlos Alonso Maya Lastra).

// Zones (localities). `enemies`, `bossSpell`, `destinations`... are comma-separated lists, as in v1.
// The forest lists the Capricor; once its last one is killed the game removes it at load
// (see initialName in game.js). In v1 this check lived right here, inside the data.

export const zones = {
    el_Castillo: {legend:" ,cries can be heard in the distance",name:"Castle",enemies:"el_Espectro,el_Esqueleto,el_Guerrero,el_Vampiro",bossSpell:"spellMaldicion_8,spellWhiteMaldicion_8,spellChispasWhite_8,spellPinBlue_16,spellPush1",boss:"infraespectro",drop:"ectoplasma",maxdestination:3,destinations:"el_Pantano,la_Pradera,el_Bosque"},
    la_Ciudad: {legend:"",name:"City",enemies:"el_Guerrero,el_Hechicero,el_Pillo,la_Hechicera",bossSpell:"spellPush2,spellRainPurple_24,spellRingRose_8,spellSparkRose_8,spellSpiralRose_15",boss:"doria",drop:"NA",maxdestination:2,destinations:"el_Bosque,la_Pradera"},
    la_Pradera: {legend:"",name:"Prairie",enemies:"Animalejo,el_Mediano,el_Tauren",bossSpell:"spellPush10,spellPush6,spellPush9",boss:"goro",drop:"hierba",maxdestination:9,destinations:"la_Ciudad,el_Poblado,el_Desierto,el_Castillo,la_Gruta,la_Cueva,las_Dunas,la_Mina,el_Pantano"},
    el_Poblado: {legend:"",name:"Town",enemies:"el_Palmeru,el_Tocand",bossSpell:"spellPush9,spellRingGreen_8",boss:"kkck",drop:"NA",maxdestination:2,destinations:"el_Bosque,la_Pradera"},
    la_Cueva: {legend:"",name:"Cave",enemies:"Animalejo,Baba,el_Golem,el_Vampiro",bossSpell:"spellEarthSpike_10,spellPush10,spellPush6,spellPush9",boss:"protromus",drop:"gema",maxdestination:3,destinations:"la_Pradera,las_Dunas,el_Desierto"},
    la_Gruta: {legend:"",name:"Grotto",enemies:"el_Cicolpus,el_Golem,el_Ojo",bossSpell:"spellPush10,spellPush6,spellPush9",boss:"bicaptop",drop:"hueso",maxdestination:2,destinations:"la_Pradera,el_Duenon"},
    la_Torre: {legend:"",name:"Tower",enemies:"el_Elemental,el_Hechicero,la_Hechicera",bossSpell:"spellChispasBlue_8,spellChispasGreen_8,spellChispasReddish_8,spellChispasRed_8,spellChispasWhite_8,spellChispasYellow_8,spellMaldicion_8,spellPinBlue_16,spellPoisson_8,spellPush1,spellPush2,spellPush3,spellPush4,spellPush5,spellPush7,spellPush8,spellRainBlue_24,spellRainGreen_24,spellRainPurple_24,spellRainRed_24,spellRainSpark_24,spellRingBlue_8,spellRingGreen_8,spellRingPale_8,spellRingRose_8,spellRingYellow_8,spellSparkGold_8,spellSparkGreen_8,spellSparkRose_8,spellSparkWhite_8,spellSparkYellow_8,spellSpiralBlue_15,spellSpiralGreen_15,spellSpiralRed_15,spellSpiralRose_15,spellSpiralYellow_15,spellWhiteMaldicion_8,spellWhiteSpin_16,spellEarthSpike_10,spellIceSpike_10",bossSpells:{mora:"spellChispasGreen_8,spellRainGreen_24,spellRingGreen_8,spellSparkGreen_8,spellSpiralGreen_15"},boss:"midas",drop:"esencia",maxdestination:1,destinations:"la_Tundra"},
    el_Bosque: {legend:" ,the air is fresh and clean,something stalks in the shadows",name:"Forest",enemies:"el_Elfo,Animalejo,el_Ent,el_Herbo,la_Amazona,el_Capricor",bossSpell:"spellChispasGreen_8,spellPoisson_8,spellPush3,spellPush7,spellRainGreen_24,spellRingGreen_8,spellSparkGreen_8,spellSpiralGreen_15",boss:"herbus",drop:"hongo",maxdestination:7,destinations:"la_Pradera,el_Volcan,la_Tundra,el_Pantano,el_Castillo,la_Ciudad,el_Poblado"},
    el_Pantano: {legend:"",name:"Swamp",enemies:"Baba,Polipoide,el_Elidoy,el_Purbipco,la_Hidra,Bicho",bossSpell:"spellPoisson_8,spellPush3",boss:"cuboq",drop:"hongo",maxdestination:5,destinations:"la_Cueva,el_Castillo,la_Pradera,el_Bosque,la_Tundra,el_Heidan",hidrasName:"mother",headsMax:10,hidrasSpells:"spellChispasGreen_8,spellPoisson_8,spellRainGreen_24,spellRingGreen_8,spellSparkGreen_8,spellSpiralGreen_15,spellEarthSpike_10",hidrasXPMultiplier:10},
    las_Dunas: {legend:"",name:"Dunes",enemies:"Momia,el_Gris,el_Seleneco,el_Tricolpus",bossSpell:"spellPush2,spellRainPurple_24,spellRingRose_8,spellSparkRose_8,spellSpiralRose_15,spellMaldicion_8,spellWhiteMaldicion_8",boss:"skeleton",drop:"NA",maxdestination:2,destinations:"la_Pradera,la_Mina",hidrasName:"hydskon",headsMax:5,hidrasSpells:"spellMaldicion_8,spellWhiteMaldicion_8,spellRainRed_24,spellRingPale_8,spellSpiralRed_15",hidrasXPMultiplier:5},
    la_Tundra: {legend:"",name:"Tundra",enemies:"el_Carcero,el_Elemental,el_Yaktaur",bossSpell:"spellChispasBlue_8,spellPush8,spellRainBlue_24,spellRingBlue_8,spellSparkWhite_8,spellSpiralBlue_15,spellWhiteSpin_16,spellIceSpike_10",boss:"rainbow",drop:"hierba",maxdestination:4,destinations:"el_Volcan,la_Torre,el_Bosque,el_Pantano",hidrasName:"icedra",headsMax:5,hidrasSpells:"spellChispasBlue_8,spellRainBlue_24,spellRingBlue_8,spellSparkWhite_8,spellSpiralBlue_15,spellWhiteSpin_16,spellIceSpike_10",hidrasXPMultiplier:5},
    el_Volcan: {legend:"",name:"Volcano",enemies:"el_Dare,el_Dragonian,el_Dragus,el_Golem,el_Roco",bossSpell:"spellChispasRed_8,spellPush4,spellRainRed_24,spellRingPale_8,spellSparkYellow_8,spellSpiralRed_15",boss:"fenix",drop:"NA",maxdestination:2,destinations:"la_Tundra,el_Bosque"},
    el_Desierto: {legend:" ,the hot dry air dries his bones",name:"Desert",enemies:"Animalejo,Momia,el_Cornovit,el_Orco,la_Salamandra",bossSpell:"spellChispasGreen_8,spellPoisson_8,spellPush3,spellPush7,spellRainGreen_24,spellRingGreen_8,spellSparkGreen_8,spellSpiralGreen_15",boss:"medusa",drop:"hueso",maxdestination:3,destinations:"la_Pradera,la_Mina,el_Heidan"},
    el_Heidan: {legend:"",name:"Heidan",enemies:"el_Angelicus,el_Dranei,el_Falconifen,el_Umigubi,la_Esencia",bossSpell:"spellChispasReddish_8,spellChispasYellow_8,spellPush5,spellRainSpark_24,spellRingYellow_8,spellSparkGold_8,spellSpiralYellow_15",boss:"arcangel",drop:"esencia",maxdestination:2,destinations:"el_Desierto,el_Pantano"},
    el_Duenon: {hardMult:2,hardUntil:150,legend:" ,the smell of rotten flesh poisons the air",name:"Duenon",enemies:"el_Demonio,el_Diabillo,el_Ojo,la_Esencia,el_Caos",bossSpell:"spellChispasBlue_8,spellChispasGreen_8,spellChispasReddish_8,spellChispasRed_8,spellChispasWhite_8,spellChispasYellow_8",boss:"etymos",drop:"ectoplasma",maxdestination:2,destinations:"la_Cueva,la_Gruta"},
    la_playa: {legend:" ,the sea breeze carries a hiss from the waves",name:"Beach",enemies:"la_Naga",boss:"lamia",bosses:"lamia,greater_naga",bossSpell:"spellPoisson_8,spellPush3,spellPush7,spellPushWater,spellRingWater_8,spellSparkGreen_8,spellPush9,spellPush6,spellPush10",bossSpells:{lamia:"spellPoisson_8,spellPush3,spellPush7,spellPushWater,spellRingWater_8,spellSparkGreen_8",greater_naga:"spellPush9,spellPush6,spellPush10"},drop:"NA",maxdestination:3,destinations:""},
    la_Mina: {legend:"",name:"Mine",enemies:"el_Enano,el_Maro,el_Ogro,el_Rojo",bossSpell:"spellPush10,spellPush6,spellPush9,spellChispasRed_8,spellPush4,spellRainRed_24,spellRingPale_8",boss:"rojo",drop:"gema",maxdestination:3,destinations:"la_Pradera,el_Pantano,el_Duenon"},
};

// The bosses of a zone (a zone may have a couple: `bosses`, a comma list; otherwise just `boss`).
export const bossesOf = (zone) => (zone.bosses ? zone.bosses.split(",") : [zone.boss]).filter(Boolean);


// `places`: still read by cabin.js (where the hideaway stands) and travelOverrides.js; travel itself uses the graph.
// Every place the wizard can stand: map coordinates for special backgrounds (altars, inns, dice houses)
// and the five stages of each zone with their internal moves and inter-zone destinations.
export const places = {
    el_Bosque_altar: {x:0.54,y:0.56},
    el_Castillo_altar: {x:0.732,y:0.364},
    el_Desierto_altar: {x:0.832,y:0.684},
    el_Desierto_taberna: {x:0.8,y:0.7},
    las_Dunas_taberna: {x:0.2,y:0.668},
    el_Duenon_altar: {x:0.556,y:0.816},
    el_Heidan_altar: {x:0.92,y:0.93},
    el_Pantano_altar: {x:0.64,y:0.332},
    el_Poblado_altar: {x:0.68,y:0.592},
    el_Poblado_casadados: {x:0.68,y:0.592},
    el_Poblado_taberna: {x:0.68,y:0.592},
    el_Volcan_altar: {x:0.52,y:0.484},
    la_Ciudad_casadados: {x:0.292,y:0.492},
    la_Ciudad_altar: {x:0.292,y:0.492},
    la_Ciudad_taberna: {x:0.292,y:0.492},
    la_Cueva_altar: {x:0.456,y:0.668},
    la_Gruta_altar: {x:0.32,y:0.724},
    la_Mina_altar: {x:0.384,y:0.644},
    la_Pradera_altar: {x:0.412,y:0.624},
    la_Torre_altar: {x:0.412,y:0.336},
    la_Tundra_altar: {x:0.596,y:0.52},
    las_Dunas_altar: {x:0.164,y:0.675},
    la_playa_altar: {x:0.9,y:0.324},
    el_Bosque1: {zone:"el_Bosque",x:0.292,y:0.404,moves:"el_Bosque2,el_Bosque3,el_Bosque8,el_Bosque9",destinations:"la_Ciudad1,la_Ciudad2,la_Ciudad3,la_Ciudad4,la_Ciudad5,la_Ciudad10,la_Ciudad9,la_Ciudad8,la_Pradera1,la_Tundra1"},
    el_Bosque9: {zone:"el_Bosque",x:0.278,y:0.418,moves:"el_Bosque2,el_Bosque3,el_Bosque8,el_Bosque1",destinations:"la_Ciudad1,la_Ciudad2,la_Ciudad3,la_Ciudad4,la_Ciudad5,la_Ciudad10,la_Ciudad9,la_Ciudad8,la_Pradera1,la_Tundra1"},      // explore scene (author, 2026-12-08): same map spot as el_Bosque1
    el_Bosque10: {zone:"el_Bosque",x:0.322,y:0.33,moves:"el_Bosque1",destinations:""},      // the old reader's clearing (docs/plans/TAROT.md, src/tarot.js): her cabin stands here once found; reached from el_Bosque1
    el_Bosque11: {zone:"el_Bosque",x:0.35,y:0.36,moves:"",destinations:""},      // spare scene (lean-to, interior el_bosque11_in): not linked yet, the author links it in Modes > Travel
    el_Bosque8: {zone:"el_Bosque",x:0.306,y:0.39,moves:"el_Bosque2,el_Bosque3,el_Bosque1,el_Bosque9",destinations:"la_Ciudad1,la_Ciudad2,la_Ciudad3,la_Ciudad4,la_Ciudad5,la_Ciudad10,la_Ciudad9,la_Ciudad8,la_Pradera1,la_Tundra1"},      // explore scene (author, 2026-12-08): same map spot as el_Bosque1
    el_Bosque2: {zone:"el_Bosque",x:0.332,y:0.32,moves:"el_Bosque1,el_Bosque9,el_Bosque8",destinations:"el_Heidan1,el_Heidan2,el_Heidan3,el_Pantano4,el_Pantano10,el_Pantano5,la_Tundra1"},
    el_Bosque3: {zone:"el_Bosque",x:0.428,y:0.524,moves:"el_Bosque1,el_Bosque9,el_Bosque8,el_Bosque4",destinations:"la_Ciudad1,la_Ciudad2,la_Ciudad3,la_Ciudad4,la_Ciudad5,la_Ciudad10,la_Ciudad9,la_Ciudad8,la_Gruta4,la_Gruta7,la_Gruta5,la_Pradera4,la_Tundra1,la_Tundra2,la_Tundra5"},
    el_Bosque4: {zone:"el_Bosque",x:0.628,y:0.548,moves:"el_Bosque3,el_Bosque5",destinations:"el_Desierto2,el_Poblado1,el_Poblado7,el_Poblado6,el_Poblado2,el_Poblado3,el_Poblado4,el_Poblado5,la_Pradera2,la_Tundra3,la_Tundra4,la_Tundra5"},
    el_Bosque5: {zone:"el_Bosque",x:0.652,y:0.452,moves:"el_Bosque4",destinations:"el_Castillo1,el_Castillo2,el_Castillo3,el_Castillo4,el_Castillo5,el_Poblado1,el_Poblado7,el_Poblado6,el_Poblado2,el_Poblado3,el_Poblado4,el_Poblado5,la_Tundra3,la_Tundra4,la_Tundra5"},
    el_Bosque6: {zone:"el_Bosque",x:0.49,y:0.59,moves:"el_Bosque7",destinations:""},      // portal tower base (data/portals.js)
    el_Bosque7: {zone:"el_Bosque",x:0.5,y:0.59,moves:"el_Bosque6",destinations:""},      // portal tower top
    el_Castillo1: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo2,el_Castillo3,el_Castillo4,el_Castillo5,el_Castillo7,el_Castillo8",destinations:"el_Bosque5,la_Pradera5,la_Tundra3"},
    el_Castillo2: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo1,el_Castillo3,el_Castillo4,el_Castillo5,el_Castillo9,el_Castillo24",destinations:"el_Bosque5,la_Pradera5,la_Tundra3"},
    el_Castillo3: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo1,el_Castillo2,el_Castillo4,el_Castillo5,el_Castillo15,el_Castillo17",destinations:"el_Bosque5,la_Pradera5,la_Tundra3"},
    el_Castillo4: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo1,el_Castillo2,el_Castillo3,el_Castillo5,el_Castillo8",destinations:"el_Bosque5,la_Pradera5,la_Tundra3"},
    el_Castillo5: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo1,el_Castillo2,el_Castillo3,el_Castillo4,el_Castillo6,el_Castillo25",destinations:"el_Bosque5,la_Pradera5,la_Tundra3"},
    el_Castillo6: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo5,el_Castillo16",destinations:""},      // guardroom (el_castillo_cuartel)
    el_Castillo7: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo1",destinations:""},      // back gate, from inside (el_castillo_trasera)
    el_Castillo8: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo1,el_Castillo4,el_Castillo10,el_Castillo24",destinations:""},      // stair hall, ground and basement (el_castillo_escalera)
    el_Castillo9: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo2,el_Castillo18",destinations:""},      // prison (el_castillo_celdas)
    el_Castillo10: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo8,el_Castillo11,el_Castillo14",destinations:""},      // watchtower (el_castillo_atalaya)
    el_Castillo11: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo10,el_Castillo21",destinations:""},      // north wall walk (el_castillo_adarve_n)
    el_Castillo12: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo21,el_Castillo22",destinations:""},      // east wall walk (el_castillo_adarve_e)
    el_Castillo13: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo22,el_Castillo23",destinations:""},      // south wall walk (el_castillo_adarve_s)
    el_Castillo14: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo23,el_Castillo10",destinations:""},      // west wall walk (el_castillo_adarve_w)
    el_Castillo15: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo3",destinations:""},      // grain store (el_castillo_almacen_ne)
    el_Castillo16: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo6",destinations:""},      // woodshed and tools (el_castillo_almacen_sw)
    el_Castillo17: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo3",destinations:""},      // arms store (el_castillo_armeria)
    el_Castillo18: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo9,el_Castillo24,el_Castillo26",destinations:""},      // torture room (el_castillo_tortura)
    el_Castillo19: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo20",destinations:""},      // barracks (el_castillo_barracas)
    el_Castillo20: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo19,el_Castillo24",destinations:""},      // lavatory (el_castillo_letrinas)
    el_Castillo21: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo11,el_Castillo12",destinations:""},      // NE defence top (el_castillo_torre_ne)
    el_Castillo22: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo12,el_Castillo13",destinations:""},      // SE defence top (el_castillo_torre_se)
    el_Castillo23: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo13,el_Castillo14",destinations:""},      // SW defence top (el_castillo_torre_sw)
    el_Castillo24: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo2,el_Castillo8,el_Castillo18,el_Castillo20,el_Castillo26",destinations:""},      // basement stair hall (picture el_castillo_escalera_b1: the stair ends here)
    el_Castillo25: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo5",destinations:""},      // chapel (el_castillo_altar), an ordinary scene as well as the shrine's place
    el_Castillo26: {zone:"el_Castillo",x:0.732,y:0.364,moves:"el_Castillo24,el_Castillo18",destinations:""},      // grim vault (el_castillo_estatua), an ordinary scene as well as the statue's place
    el_Desierto1: {zone:"el_Desierto",x:0.8,y:0.7,moves:"el_Desierto2,el_Desierto3,el_Desierto4,el_Desierto5",destinations:"el_Poblado1,el_Poblado7,el_Poblado6,el_Poblado2,el_Poblado3,el_Poblado4,el_Poblado5,la_Pradera2"},
    el_Desierto2: {zone:"el_Desierto",x:0.808,y:0.624,moves:"el_Desierto1,el_Desierto3,el_Desierto4",destinations:"la_Mina3,el_Bosque4,el_Poblado1,el_Poblado7,el_Poblado6,el_Poblado2,el_Poblado3,el_Poblado4,el_Poblado5,la_Pradera2"},
    el_Desierto3: {zone:"el_Desierto",x:0.852,y:0.632,moves:"el_Desierto1,el_Desierto2,el_Desierto4",destinations:"la_Pradera2"},
    el_Desierto4: {zone:"el_Desierto",x:0.848,y:0.764,moves:"el_Desierto1,el_Desierto2,el_Desierto3,el_Desierto5",destinations:"la_Mina3,la_Pradera2"},
    el_Desierto5: {zone:"el_Desierto",x:0.86,y:0.808,moves:"el_Desierto1,el_Desierto4",destinations:"la_Mina3,el_Heidan4,el_Heidan5"},
    el_Desierto6: {zone:"el_Desierto",x:0.8,y:0.74,moves:"el_Desierto7",destinations:""},      // portal tower base (data/portals.js)
    el_Desierto7: {zone:"el_Desierto",x:0.81,y:0.74,moves:"el_Desierto6",destinations:""},      // portal tower top
    el_Duenon1: {zone:"el_Duenon",x:0.332,y:0.776,moves:"el_Duenon2,el_Duenon3,el_Duenon4,el_Duenon5",destinations:"la_Cueva5,la_Gruta1,la_Gruta2,la_Gruta3,la_Gruta6,la_Gruta4,la_Gruta7,la_Gruta5,la_Pradera4,las_Dunas2,las_Dunas5,las_Dunas6"},
    el_Duenon2: {zone:"el_Duenon",x:0.416,y:0.728,moves:"el_Duenon1,el_Duenon3,el_Duenon5",destinations:"la_Gruta1,la_Gruta2,la_Gruta3,la_Gruta6,la_Gruta4,la_Gruta7,la_Gruta5,la_Pradera4"},
    el_Duenon3: {zone:"el_Duenon",x:0.404,y:0.832,moves:"el_Duenon1,el_Duenon2,el_Duenon4,el_Duenon5",destinations:"la_Cueva5,la_Gruta1,la_Gruta3,la_Gruta6,la_Gruta4,la_Gruta7,la_Gruta5"},
    el_Duenon4: {zone:"el_Duenon",x:0.392,y:0.9,moves:"el_Duenon1,el_Duenon3,el_Duenon5",destinations:"la_Cueva5"},
    el_Duenon5: {zone:"el_Duenon",x:0.504,y:0.8,moves:"el_Duenon1,el_Duenon2,el_Duenon3,el_Duenon4",destinations:"la_Cueva5"},
    el_Duenon6: {zone:"el_Duenon",x:0.62,y:0.792,moves:"",destinations:""},
    el_Heidan1: {zone:"el_Heidan",x:0.124,y:0.216,moves:"el_Heidan2,el_Heidan3",destinations:"el_Bosque2,el_Pantano4,el_Pantano10"},
    el_Heidan2: {zone:"el_Heidan",x:0.26,y:0.108,moves:"el_Heidan1,el_Heidan3",destinations:"el_Bosque2,el_Pantano4,el_Pantano10"},
    el_Heidan3: {zone:"el_Heidan",x:0.555,y:0.23,moves:"el_Heidan1,el_Heidan2,el_Heidan5",destinations:"el_Bosque2,el_Pantano4,el_Pantano10"},
    el_Heidan4: {zone:"el_Heidan",x:0.928,y:0.932,moves:"el_Heidan5",destinations:"el_Desierto5"},
    el_Heidan5: {zone:"el_Heidan",x:0.53,y:0.665,moves:"el_Heidan4,el_Heidan3",destinations:"el_Desierto5"},
    el_Heidan6: {zone:"el_Heidan",x:0.488,y:0.168,moves:"",destinations:""},
    el_Heidan7: {zone:"el_Heidan",x:0.4,y:0.064,moves:"",destinations:""},
    el_Heidan8: {zone:"el_Heidan",x:0.748,y:0.936,moves:"",destinations:""},
    el_Heidan9: {zone:"el_Heidan",x:0.868,y:0.928,moves:"",destinations:""},
    el_Heidan10: {zone:"el_Heidan",x:0.652,y:0.696,moves:"",destinations:""},
    el_Heidan11: {zone:"el_Heidan",x:0.484,y:0.852,moves:"",destinations:""},
    el_Heidan12: {zone:"el_Heidan",x:0.44,y:0.82,moves:"el_Heidan13",destinations:""},      // portal tower base (data/portals.js)
    el_Heidan13: {zone:"el_Heidan",x:0.45,y:0.82,moves:"el_Heidan12",destinations:""},      // portal tower top
    el_Pantano1: {zone:"el_Pantano",x:0.692,y:0.168,moves:"el_Pantano2",destinations:"la_Cueva1,la_Pradera3"},
    el_Pantano2: {zone:"el_Pantano",x:0.6,y:0.236,moves:"el_Pantano1,el_Pantano3,el_Pantano4,el_Pantano10,el_Pantano5",destinations:"la_Cueva1"},
    el_Pantano3: {zone:"el_Pantano",x:0.5,y:0.172,moves:"el_Pantano2,el_Pantano4,el_Pantano10,el_Pantano5",destinations:"la_Cueva1"},
    el_Pantano4: {zone:"el_Pantano",x:0.476,y:0.244,moves:"el_Pantano2,el_Pantano3,el_Pantano5,el_Pantano10",destinations:"el_Heidan1,el_Heidan2,el_Heidan3,la_Cueva1,el_Bosque2"},
    el_Pantano10: {zone:"el_Pantano",x:0.49,y:0.256,moves:"el_Pantano2,el_Pantano3,el_Pantano5,el_Pantano4",destinations:"el_Heidan1,el_Heidan2,el_Heidan3,la_Cueva1,el_Bosque2"},      // explore scene (author, 2026-12-08): same map spot as el_Pantano4
    el_Pantano5: {zone:"el_Pantano",x:0.488,y:0.296,moves:"el_Pantano2,el_Pantano3,el_Pantano4,el_Pantano10",destinations:"el_Bosque2,la_Tundra2"},
    el_Pantano11: {zone:"el_Pantano",x:0.53,y:0.19,moves:"",destinations:""},      // spare scene (hollow-tree hut, interior el_pantano11_in): not linked yet, the author links it in Modes > Travel
    el_Pantano6: {zone:"el_Pantano",x:0.656,y:0.348,moves:"",destinations:""},
    el_Pantano7: {zone:"el_Pantano",x:0.668,y:0.276,moves:"",destinations:""},
    el_Pantano8: {zone:"el_Pantano",x:0.7,y:0.215,moves:"el_Pantano9",destinations:""},      // portal tower base (data/portals.js)
    el_Pantano9: {zone:"el_Pantano",x:0.71,y:0.215,moves:"el_Pantano8",destinations:""},      // portal tower top
    el_Poblado1: {zone:"el_Poblado",x:0.68,y:0.592,moves:"el_Poblado2,el_Poblado3,el_Poblado4,el_Poblado5,el_Poblado6,el_Poblado7",destinations:"el_Bosque4,el_Bosque5,el_Desierto1,el_Desierto2,la_Pradera2,la_Tundra4,la_Tundra5"},
    el_Poblado7: {zone:"el_Poblado",x:0.696,y:0.604,moves:"el_Poblado2,el_Poblado3,el_Poblado4,el_Poblado5,el_Poblado6,el_Poblado1",destinations:"el_Bosque4,el_Bosque5,el_Desierto1,el_Desierto2,la_Pradera2,la_Tundra4,la_Tundra5"},      // explore scene (author, 2026-12-08): same map spot as el_Poblado1
    el_Poblado6: {zone:"el_Poblado",district:"los_Cazadores",x:0.696,y:0.58,moves:"el_Poblado2,el_Poblado3,el_Poblado4,el_Poblado5,el_Poblado1,el_Poblado7",destinations:"el_Bosque4,el_Bosque5,el_Desierto1,el_Desierto2,la_Pradera2,la_Tundra4,la_Tundra5"},      // the hunters' hut seen from outside (the street of the guild visit, STREET_DOORS in ui/render.js); same map spot as el_Poblado1
    el_Poblado2: {zone:"el_Poblado",x:0.68,y:0.592,moves:"el_Poblado1,el_Poblado7,el_Poblado6,el_Poblado3,el_Poblado4,el_Poblado5",destinations:"el_Bosque4,el_Bosque5,el_Desierto1,el_Desierto2,la_Pradera2,la_Tundra4,la_Tundra5"},
    el_Poblado3: {zone:"el_Poblado",x:0.68,y:0.592,moves:"el_Poblado1,el_Poblado7,el_Poblado6,el_Poblado2,el_Poblado4,el_Poblado5",destinations:"el_Bosque4,el_Bosque5,el_Desierto1,el_Desierto2,la_Pradera2,la_Tundra4,la_Tundra5"},
    el_Poblado4: {zone:"el_Poblado",x:0.68,y:0.592,moves:"el_Poblado1,el_Poblado7,el_Poblado6,el_Poblado2,el_Poblado3,el_Poblado5",destinations:"el_Bosque4,el_Bosque5,el_Desierto1,el_Desierto2,la_Pradera2,la_Tundra4,la_Tundra5"},
    el_Poblado5: {zone:"el_Poblado",x:0.68,y:0.592,moves:"el_Poblado1,el_Poblado7,el_Poblado6,el_Poblado2,el_Poblado3,el_Poblado4",destinations:"el_Bosque4,el_Bosque5,el_Desierto1,el_Desierto2,la_Pradera2,la_Tundra4,la_Tundra5"},
    el_Volcan1: {zone:"el_Volcan",x:0.608,y:0.524,moves:"el_Volcan2,el_Volcan3,el_Volcan4,el_Volcan5",destinations:"la_Mina2"},
    el_Volcan2: {zone:"el_Volcan",x:0.528,y:0.432,moves:"el_Volcan1,el_Volcan3,el_Volcan4,el_Volcan5",destinations:"la_Mina2,la_Tundra2"},
    el_Volcan3: {zone:"el_Volcan",x:0.44,y:0.504,moves:"el_Volcan2,el_Volcan1,el_Volcan4,el_Volcan5",destinations:"la_Mina2,la_Tundra2"},
    el_Volcan4: {zone:"el_Volcan",x:0.54,y:0.54,moves:"el_Volcan2,el_Volcan3,el_Volcan1,el_Volcan5",destinations:"la_Mina2"},
    el_Volcan5: {zone:"el_Volcan",x:0.488,y:0.536,moves:"el_Volcan2,el_Volcan3,el_Volcan1,el_Volcan4",destinations:"la_Mina2,la_Tundra2"},
    el_Volcan6: {zone:"el_Volcan",x:0.32,y:0.528,moves:"",destinations:""},
    la_Ciudad1: {zone:"la_Ciudad",x:0.292,y:0.492,moves:"la_Ciudad2,la_Ciudad3,la_Ciudad4,la_Ciudad5,la_Ciudad10,la_Ciudad9,la_Ciudad8",destinations:"el_Bosque1,el_Bosque9,el_Bosque8,el_Bosque3,la_Pradera1,la_Pradera4,la_Tundra1"},
    la_Ciudad2: {zone:"la_Ciudad",x:0.292,y:0.492,moves:"la_Ciudad1,la_Ciudad3,la_Ciudad4,la_Ciudad5,la_Ciudad10,la_Ciudad9,la_Ciudad8",destinations:"el_Bosque1,el_Bosque9,el_Bosque8,el_Bosque3,la_Pradera1,la_Pradera4,la_Tundra1"},
    la_Ciudad3: {zone:"la_Ciudad",x:0.292,y:0.492,moves:"la_Ciudad1,la_Ciudad2,la_Ciudad4,la_Ciudad5,la_Ciudad10,la_Ciudad9,la_Ciudad8",destinations:"el_Bosque1,el_Bosque9,el_Bosque8,el_Bosque3,la_Pradera1,la_Pradera4,la_Tundra1"},
    la_Ciudad4: {zone:"la_Ciudad",x:0.292,y:0.492,moves:"la_Ciudad1,la_Ciudad2,la_Ciudad3,la_Ciudad5,la_Ciudad10,la_Ciudad9,la_Ciudad8",destinations:"el_Bosque1,el_Bosque9,el_Bosque8,el_Bosque3,la_Pradera1,la_Pradera4,la_Tundra1"},
    la_Ciudad5: {zone:"la_Ciudad",x:0.292,y:0.492,moves:"la_Ciudad1,la_Ciudad2,la_Ciudad3,la_Ciudad4,la_Ciudad8,la_Ciudad9,la_Ciudad10",destinations:"el_Bosque1,el_Bosque9,el_Bosque8,el_Bosque3,la_Pradera1,la_Pradera4,la_Tundra1"},
    la_Ciudad10: {zone:"la_Ciudad",x:0.276,y:0.504,moves:"la_Ciudad1,la_Ciudad2,la_Ciudad3,la_Ciudad4,la_Ciudad8,la_Ciudad9,la_Ciudad5",destinations:"el_Bosque1,el_Bosque9,el_Bosque8,el_Bosque3,la_Pradera1,la_Pradera4,la_Tundra1"},      // explore scene (author, 2026-12-08): same map spot as la_Ciudad5
    la_Ciudad9: {zone:"la_Ciudad",x:0.308,y:0.504,moves:"la_Ciudad1,la_Ciudad2,la_Ciudad3,la_Ciudad4,la_Ciudad8,la_Ciudad5,la_Ciudad10",destinations:"el_Bosque1,el_Bosque9,el_Bosque8,el_Bosque3,la_Pradera1,la_Pradera4,la_Tundra1"},      // explore scene (author, 2026-12-08): same map spot as la_Ciudad5
    la_Ciudad8: {zone:"la_Ciudad",x:0.308,y:0.48,moves:"la_Ciudad1,la_Ciudad2,la_Ciudad3,la_Ciudad4,la_Ciudad5,la_Ciudad10,la_Ciudad9",destinations:"el_Bosque1,el_Bosque9,el_Bosque8,el_Bosque3,la_Pradera1,la_Pradera4,la_Tundra1"},      // explore scene (author, 2026-12-08): same map spot as la_Ciudad5
    la_Ciudad6: {zone:"la_Ciudad",x:0.27,y:0.47,moves:"la_Ciudad7",destinations:""},      // portal tower base (data/portals.js)
    la_Ciudad7: {zone:"la_Ciudad",x:0.28,y:0.47,moves:"la_Ciudad6",destinations:""},      // portal tower top
    la_Cueva1: {zone:"la_Cueva",x:0.6,y:0.144,moves:"la_Cueva2",destinations:"el_Pantano1,el_Pantano2,el_Pantano3,el_Pantano4,el_Pantano10"},
    la_Cueva2: {zone:"la_Cueva",x:0.428,y:0.744,moves:"la_Cueva1,la_Cueva3",destinations:"el_Pantano1,el_Pantano2,el_Pantano3"},
    la_Cueva3: {zone:"la_Cueva",x:0.112,y:0.428,moves:"la_Cueva4,la_Cueva2",destinations:"la_Pradera1"},
    la_Cueva4: {zone:"la_Cueva",x:0.404,y:0.288,moves:"la_Cueva2,la_Cueva3,la_Cueva5",destinations:"el_Duenon4"},
    la_Cueva5: {zone:"la_Cueva",x:0.38,y:0.928,moves:"la_Cueva4",destinations:"el_Duenon1,el_Duenon3,el_Duenon4,el_Duenon5"},
    la_Cueva6: {zone:"la_Cueva",x:0.24,y:0.176,moves:"",destinations:""},
    la_Gruta1: {zone:"la_Gruta",x:0.284,y:0.712,moves:"la_Gruta2,la_Gruta3,la_Gruta6,la_Gruta4,la_Gruta7,la_Gruta5",destinations:"el_Duenon1,el_Duenon2,el_Duenon3,la_Pradera4,las_Dunas2,las_Dunas5,las_Dunas6"},
    la_Gruta2: {zone:"la_Gruta",x:0.324,y:0.708,moves:"la_Gruta1,la_Gruta3,la_Gruta6,la_Gruta4,la_Gruta7,la_Gruta5",destinations:"el_Duenon1,el_Duenon2,la_Pradera4,las_Dunas2,las_Dunas5,las_Dunas6"},
    la_Gruta3: {zone:"la_Gruta",x:0.356,y:0.692,moves:"la_Gruta1,la_Gruta2,la_Gruta4,la_Gruta7,la_Gruta5,la_Gruta6",destinations:"el_Duenon1,el_Duenon2,el_Duenon3,la_Pradera4,las_Dunas2,las_Dunas5,las_Dunas6"},
    la_Gruta6: {zone:"la_Gruta",x:0.356,y:0.676,moves:"la_Gruta1,la_Gruta2,la_Gruta4,la_Gruta7,la_Gruta5,la_Gruta3",destinations:"el_Duenon1,el_Duenon2,el_Duenon3,la_Pradera4,las_Dunas2,las_Dunas5,las_Dunas6"},      // explore scene (author, 2026-12-08): same map spot as la_Gruta3
    la_Gruta4: {zone:"la_Gruta",x:0.392,y:0.676,moves:"la_Gruta1,la_Gruta2,la_Gruta3,la_Gruta6,la_Gruta5,la_Gruta7",destinations:"el_Bosque3,el_Duenon1,el_Duenon2,el_Duenon3,la_Pradera4,las_Dunas2,las_Dunas5,las_Dunas6"},
    la_Gruta7: {zone:"la_Gruta",x:0.392,y:0.66,moves:"la_Gruta1,la_Gruta2,la_Gruta3,la_Gruta6,la_Gruta5,la_Gruta4",destinations:"el_Bosque3,el_Duenon1,el_Duenon2,el_Duenon3,la_Pradera4,las_Dunas2,las_Dunas5,las_Dunas6"},      // explore scene (author, 2026-12-08): same map spot as la_Gruta4
    la_Gruta5: {zone:"la_Gruta",x:0.42,y:0.664,moves:"la_Gruta1,la_Gruta2,la_Gruta3,la_Gruta6,la_Gruta4,la_Gruta7",destinations:"el_Bosque3,el_Duenon1,el_Duenon2,el_Duenon3,la_Pradera4"},
    la_Mina1: {zone:"la_Mina",x:0.856,y:0.332,moves:"la_Mina4",destinations:"la_Pradera3,la_Pradera5"},
    la_Mina2: {zone:"la_Mina",x:0.468,y:0.592,moves:"la_Mina5,la_Mina3,la_Mina4",destinations:"el_Volcan4,el_Desierto4,las_Dunas2"},
    la_Mina3: {zone:"la_Mina",x:0.812,y:0.632,moves:"la_Mina4,la_Mina2",destinations:"el_Desierto4"},
    la_Mina4: {zone:"la_Mina",x:0.748,y:0.46,moves:"la_Mina1,la_Mina3,la_Mina2",destinations:"el_Desierto4,la_Pradera3,la_Pradera5"},
    la_Mina5: {zone:"la_Mina",x:0.128,y:0.616,moves:"la_Mina2",destinations:"las_Dunas2"},
    la_Pradera1: {zone:"la_Pradera",x:0.176,y:0.404,moves:"la_Pradera4",destinations:"la_Cueva3,el_Bosque1,el_Bosque9,el_Bosque8,el_Bosque2,la_Ciudad1,la_Ciudad2,la_Ciudad3,la_Ciudad4,la_Ciudad5,la_Ciudad10,la_Ciudad9,la_Ciudad8"},
    la_Pradera2: {zone:"la_Pradera",x:0.728,y:0.68,moves:"la_Pradera4",destinations:"el_Bosque4,el_Desierto1,el_Desierto2,el_Desierto3,el_Desierto4,el_Poblado1,el_Poblado7,el_Poblado6,el_Poblado2,el_Poblado3,el_Poblado4,el_Poblado5"},
    la_Pradera3: {zone:"la_Pradera",x:0.844,y:0.26,moves:"la_Pradera5",destinations:"el_Pantano1,la_Mina1"},
    la_Pradera4: {zone:"la_Pradera",x:0.332,y:0.616,moves:"la_Pradera1,la_Pradera2",destinations:"el_Bosque3,el_Duenon1,el_Duenon2,la_Ciudad1,la_Ciudad2,la_Ciudad3,la_Ciudad4,la_Ciudad5,la_Ciudad10,la_Ciudad9,la_Ciudad8,la_Gruta1,la_Gruta2,la_Gruta3,la_Gruta6,la_Gruta4,la_Gruta7,la_Gruta5,las_Dunas2,las_Dunas5,las_Dunas6"},
    la_Pradera5: {zone:"la_Pradera",x:0.876,y:0.38,moves:"la_Pradera3",destinations:"la_Mina1,el_Castillo1,el_Castillo2,el_Castillo3,el_Castillo4,el_Castillo5"},
    la_Pradera6: {zone:"la_Pradera",x:0.256,y:0.352,moves:"",destinations:""},
    la_Pradera7: {zone:"la_Pradera",x:0.72,y:0.52,moves:"",destinations:""},
    la_Pradera8: {zone:"la_Pradera",x:0.232,y:0.436,moves:"",destinations:""},
    la_Pradera9: {zone:"la_Pradera",x:0.356,y:0.556,moves:"",destinations:""},
    la_Pradera10: {zone:"la_Pradera",x:0.272,y:0.54,moves:"",destinations:""},
    la_Pradera13: {zone:"la_Pradera",x:0.256,y:0.636,moves:"",destinations:""},
    la_Pradera15: {zone:"la_Pradera",x:0.764,y:0.428,moves:"",destinations:""},
    la_Torre1: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:"la_Tundra1"},      // the exterior (picture la_torre_exterior, media.js FILE_OF): the old rooms 1-5 are gone, the rooms are reached through the gate
    la_Torre2: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_entrada (floor G)
    la_Torre3: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_vestibulo (floor G)
    la_Torre4: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_antesala (floor 1)
    la_Torre5: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_cocina (floor 1)
    la_Torre6: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_comedor (floor 1)
    la_Torre7: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_estatua (floor 1)
    la_Torre8: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_barracas (floor 2)
    la_Torre9: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_duelo (floor 2)
    la_Torre10: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_enfermeria (floor 2)
    la_Torre11: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_aula (floor 3)
    la_Torre12: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_galeria (floor 3)
    la_Torre13: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_pentagrama (floor 3)
    la_Torre14: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_scriptorium (floor 3)
    la_Torre15: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_altar (floor 4)
    la_Torre16: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_panteon (floor 4)
    la_Torre17: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_tesoro (floor 4)
    la_Torre18: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_biblioteca (floor 5)
    la_Torre19: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_consejo (floor 5)
    la_Torre20: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_herbolario (floor 5)
    la_Torre21: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_videntes (floor 5)
    la_Torre22: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_portales (floor 6)
    la_Torre23: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_portales_sellado (floor 6)
    la_Torre24: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_trono (floor 6)
    la_Torre25: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_dormitorio (floor 7)
    la_Torre26: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_estudio (floor 7)
    la_Torre27: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_mapa (floor 7)
    la_Torre28: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_telescopio (floor 7)
    la_Torre29: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_trofeos (floor 7)
    la_Torre30: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_calabozos (floor B1)
    la_Torre31: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_calabozos2 (floor B1)
    la_Torre32: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_carcelero (floor B1)
    la_Torre33: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_celdas (floor B1)
    la_Torre34: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_tortura (floor B1)
    la_Torre35: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_boveda (floor B2)
    la_Torre36: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_cisterna (floor B2)
    la_Torre37: {zone:"la_Torre",x:0.412,y:0.336,moves:"",destinations:""},      // la_torre_cripta (floor B2)
    la_Tundra1: {zone:"la_Tundra",x:0.38,y:0.436,moves:"la_Tundra2",destinations:"el_Bosque1,el_Bosque9,el_Bosque8,el_Bosque2,el_Bosque3,la_Ciudad1,la_Ciudad2,la_Ciudad3,la_Ciudad4,la_Ciudad5,la_Ciudad10,la_Ciudad9,la_Ciudad8,la_Torre1"},
    la_Tundra2: {zone:"la_Tundra",x:0.484,y:0.428,moves:"la_Tundra1,la_Tundra3,la_Tundra4,la_Tundra5",destinations:"el_Volcan2,el_Bosque3,el_Bosque5,el_Pantano5"},
    la_Tundra3: {zone:"la_Tundra",x:0.62,y:0.42,moves:"la_Tundra2,la_Tundra4,la_Tundra5",destinations:"el_Bosque4,el_Bosque5,el_Castillo1,el_Castillo2,el_Castillo3,el_Castillo4,el_Castillo5"},
    la_Tundra4: {zone:"la_Tundra",x:0.596,y:0.452,moves:"la_Tundra2,la_Tundra3,la_Tundra5",destinations:"el_Bosque4,el_Bosque5,el_Poblado1,el_Poblado7,el_Poblado6,el_Poblado2,el_Poblado3,el_Poblado4,el_Poblado5"},
    la_Tundra5: {zone:"la_Tundra",x:0.588,y:0.484,moves:"la_Tundra2,la_Tundra3,la_Tundra4",destinations:"el_Bosque3,el_Bosque4,el_Bosque5,el_Poblado1,el_Poblado7,el_Poblado6,el_Poblado2,el_Poblado3,el_Poblado4,el_Poblado5"},
    la_Tundra7: {zone:"la_Tundra",x:0.572,y:0.368,moves:"la_Tundra8,la_Tundra9",destinations:""},      // the ice cave (author, 2026-12-08): reached through mouth_tundra_hielo, whose inside half is la_tundra6's art
    la_Tundra8: {zone:"la_Tundra",x:0.584,y:0.384,moves:"la_Tundra7,la_Tundra9",destinations:""},
    la_Tundra9: {zone:"la_Tundra",x:0.596,y:0.368,moves:"la_Tundra7,la_Tundra8",destinations:""},
    la_playa1: {zone:"la_playa",x:0.928,y:0.156,moves:"",destinations:""},
    la_playa2: {zone:"la_playa",x:0.9,y:0.324,moves:"",destinations:""},
    la_playa3: {zone:"la_playa",x:0.936,y:0.464,moves:"",destinations:""},
    la_playa4: {zone:"la_playa",x:0.864,y:0.468,moves:"",destinations:""},
    la_playa5: {zone:"la_playa",x:0.76,y:0.484,moves:"",destinations:""},
    las_Dunas1: {zone:"las_Dunas",x:0.07,y:0.6,moves:"las_Dunas2,las_Dunas3,las_Dunas4",destinations:"la_Mina5"},
    las_Dunas2: {zone:"las_Dunas",x:0.2,y:0.668,moves:"las_Dunas1,las_Dunas3,las_Dunas4,las_Dunas5,las_Dunas6",destinations:"la_Mina5,el_Duenon1,la_Gruta1,la_Gruta2,la_Gruta3,la_Gruta6,la_Gruta4,la_Gruta7,la_Pradera4"},
    las_Dunas3: {zone:"las_Dunas",x:0.07,y:0.53,moves:"las_Dunas1,las_Dunas2,las_Dunas4",destinations:"la_Mina5,la_Pradera4"},
    las_Dunas4: {zone:"las_Dunas",x:0.088,y:0.66,moves:"las_Dunas1,las_Dunas2,las_Dunas3,las_Dunas5,las_Dunas6",destinations:"la_Mina5,la_Pradera4"},
    las_Dunas5: {zone:"las_Dunas",x:0.14,y:0.688,moves:"las_Dunas2,las_Dunas4,las_Dunas6",destinations:"el_Duenon1,la_Gruta1,la_Gruta2,la_Gruta3,la_Gruta6,la_Gruta4,la_Gruta7,la_Pradera4"},
    las_Dunas6: {zone:"las_Dunas",x:0.152,y:0.702,moves:"las_Dunas2,las_Dunas4,las_Dunas5",destinations:"el_Duenon1,la_Gruta1,la_Gruta2,la_Gruta3,la_Gruta6,la_Gruta4,la_Gruta7,la_Pradera4"},      // explore scene (author, 2026-12-08): same map spot as las_Dunas5
};

// The caravan's camp as his home (Chapter I, Path A; author, 2026-12-10): a TRANSITORY stage, one per region the caravan travels (Prairie, Desert, Tundra, Dunes).
// Added here by a loop, not as lines of the table above, so tools/travel_graph.py never puts it in the generated graph: travelGraph.js adds its node at run time,
// sets it beside the stage the camp is pitched at (state.main.camp, src/caravanCamp.js) and links it to that stage only. Only the camp's region has it; the others are hidden.
export const CAMP_ZONES = ['la_Pradera', 'el_Desierto', 'la_Tundra', 'las_Dunas'];
export const CAMP_NO = 90;
export const campStageOf = (zone) => `${zone}${CAMP_NO}`;
export const CAMP_STAGES = CAMP_ZONES.map(campStageOf);
for (const zone of CAMP_ZONES) places[campStageOf(zone)] = { zone, x: 0, y: 0, moves: '', destinations: '', transitory: true };
