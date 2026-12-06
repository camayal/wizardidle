// Wizard Idle - the clickable spots of the scenes (docs/plans/HOTSPOTS.md), made in the dev tools (Modes >
// Hotspots) and saved by tools/serve.py: do not edit by hand. { scene (lower case): [{ x, y, w, h, kind, to, label }] }
// in sprite px of the scene's lower 64 rows (256 x 64). kind: exit (a way out: `to` is the stage, zone or connector he is nudged
// toward); more kinds come from the code itself (finds, props, places, mouths).
export const hotspots = {
    "bridge_south_east": [
        {
            "x": 113,
            "y": 27,
            "w": 51,
            "h": 10,
            "kind": "exit",
            "to": "el_Poblado",
            "label": "the town"
        }
    ],
    "el_bosque4": [
        {
            "x": 76,
            "y": 22,
            "w": 30,
            "h": 18,
            "kind": "idea",
            "to": "",
            "label": "the spiderweb",
            "note": "we need one of the spiders in the sprites collection to add as enemy this is special, the spider decends from the top of the tree and its position is on the spiter web"
        },
        {
            "x": 157,
            "y": 29,
            "w": 28,
            "h": 16,
            "kind": "idea",
            "to": "",
            "label": "the spiderweb",
            "note": "we need one of the spiders in the sprites collection to add as enemy this is special, the spider decends from the top of the tree and its position is on the spiter web"
        }
    ],
    "el_bosque5": [
        {
            "x": 1,
            "y": 1,
            "w": 255,
            "h": 25,
            "kind": "idea",
            "to": "",
            "label": "",
            "note": "get some fruits"
        }
    ],
    "el_bosque6": [
        {
            "x": 118,
            "y": 33,
            "w": 20,
            "h": 17,
            "kind": "exit",
            "to": "el_Bosque7",
            "label": ""
        }
    ],
    "el_bosque7": [
        {
            "x": 148,
            "y": 38,
            "w": 41,
            "h": 15,
            "kind": "exit",
            "to": "el_Bosque6",
            "label": ""
        }
    ],
    "el_castillo2": [
        {
            "x": 131,
            "y": 35,
            "w": 33,
            "h": 16,
            "kind": "idea",
            "to": "",
            "label": "",
            "note": "get some goods or transform this into a mimic"
        }
    ],
    "el_desierto1": [
        {
            "x": 155,
            "y": 16,
            "w": 27,
            "h": 32,
            "kind": "place",
            "to": "inn",
            "label": "the tent"
        }
    ],
    "el_desierto6": [
        {
            "x": 118,
            "y": 32,
            "w": 20,
            "h": 15,
            "kind": "exit",
            "to": "el_Desierto7",
            "label": ""
        }
    ],
    "el_desierto7": [
        {
            "x": 142,
            "y": 38,
            "w": 46,
            "h": 15,
            "kind": "exit",
            "to": "el_Desierto6",
            "label": ""
        }
    ],
    "el_duenon2": [
        {
            "x": 109,
            "y": 39,
            "w": 32,
            "h": 21,
            "kind": "idea",
            "to": "",
            "label": "",
            "note": "hurt wizard a little bit, if killed we need ach"
        }
    ],
    "el_heidan12": [
        {
            "x": 119,
            "y": 31,
            "w": 20,
            "h": 17,
            "kind": "exit",
            "to": "el_Heidan13",
            "label": ""
        }
    ],
    "el_heidan13": [
        {
            "x": 144,
            "y": 37,
            "w": 44,
            "h": 16,
            "kind": "exit",
            "to": "el_Heidan12",
            "label": ""
        }
    ],
    "el_heidan3": [
        {
            "x": 216,
            "y": 22,
            "w": 38,
            "h": 30,
            "kind": "exit",
            "to": "el_Heidan5",
            "label": "the portal"
        },
        {
            "x": 149,
            "y": 32,
            "w": 25,
            "h": 17,
            "kind": "idea",
            "to": "",
            "label": "the chest",
            "note": "open the chest and get some gold"
        }
    ],
    "el_heidan5": [
        {
            "x": 212,
            "y": 21,
            "w": 42,
            "h": 31,
            "kind": "exit",
            "to": "el_Heidan3",
            "label": "the portal"
        },
        {
            "x": 68,
            "y": 25,
            "w": 110,
            "h": 31,
            "kind": "idea",
            "to": "",
            "label": "gold",
            "note": "get some gold"
        }
    ],
    "el_pantano2": [
        {
            "x": 79,
            "y": 48,
            "w": 99,
            "h": 13,
            "kind": "walk_obstacle",
            "to": "",
            "label": ""
        }
    ],
    "el_pantano6": [
        {
            "x": 218,
            "y": 25,
            "w": 22,
            "h": 16,
            "kind": "exit",
            "to": "el_Castillo7",
            "label": "the gate"
        }
    ],
    "el_pantano8": [
        {
            "x": 118,
            "y": 31,
            "w": 22,
            "h": 16,
            "kind": "exit",
            "to": "el_Pantano9",
            "label": ""
        }
    ],
    "el_pantano9": [
        {
            "x": 140,
            "y": 36,
            "w": 47,
            "h": 17,
            "kind": "exit",
            "to": "el_Pantano8",
            "label": ""
        }
    ],
    "la_ciudad4": [
        {
            "x": 41,
            "y": 22,
            "w": 24,
            "h": 19,
            "kind": "idea",
            "to": "",
            "label": "the dice house",
            "note": "go into the dice house (needs a dice-house event)"
        }
    ],
    "la_ciudad6": [
        {
            "x": 118,
            "y": 28,
            "w": 22,
            "h": 18,
            "kind": "exit",
            "to": "la_Ciudad7",
            "label": ""
        }
    ],
    "la_ciudad7": [
        {
            "x": 146,
            "y": 40,
            "w": 43,
            "h": 18,
            "kind": "exit",
            "to": "la_Ciudad6",
            "label": ""
        }
    ],
    "la_cueva5": [
        {
            "x": 88,
            "y": 49,
            "w": 67,
            "h": 14,
            "kind": "walk_obstacle",
            "to": "",
            "label": ""
        }
    ],
    "la_mina1": [
        {
            "x": 4,
            "y": 50,
            "w": 19,
            "h": 11,
            "kind": "walk_obstacle",
            "to": "",
            "label": ""
        }
    ],
    "la_mina2": [
        {
            "x": 71,
            "y": 48,
            "w": 54,
            "h": 14,
            "kind": "walk_obstacle",
            "to": "",
            "label": ""
        }
    ],
    "la_playa4": [
        {
            "x": 145,
            "y": 33,
            "w": 19,
            "h": 7,
            "kind": "idea",
            "to": "",
            "label": "",
            "note": "find some gold"
        }
    ],
    "la_pradera15": [
        {
            "x": 202,
            "y": 0,
            "w": 52,
            "h": 35,
            "kind": "exit",
            "to": "el_Castillo",
            "label": "the castle"
        }
    ],
    "la_pradera2": [
        {
            "x": 33,
            "y": 27,
            "w": 72,
            "h": 10,
            "kind": "exit",
            "to": "el_Poblado",
            "label": ""
        }
    ],
    "la_pradera3": [
        {
            "x": 102,
            "y": 18,
            "w": 154,
            "h": 33,
            "kind": "exit",
            "to": "el_Pantano",
            "label": "the swamp"
        }
    ],
    "la_pradera4": [
        {
            "x": 115,
            "y": 24,
            "w": 40,
            "h": 18,
            "kind": "idea",
            "to": "",
            "label": "",
            "note": "a secret place we need to develop this idea"
        }
    ],
    "la_pradera7": [
        {
            "x": 166,
            "y": 27,
            "w": 75,
            "h": 12,
            "kind": "exit",
            "to": "el_Poblado",
            "label": "the town"
        }
    ],
    "la_pradera9": [
        {
            "x": 149,
            "y": 5,
            "w": 19,
            "h": 22,
            "kind": "exit",
            "to": "la_Torre",
            "label": "the tower"
        },
        {
            "x": 149,
            "y": 28,
            "w": 25,
            "h": 19,
            "kind": "exit",
            "to": "la_Tundra",
            "label": "the tundra"
        },
        {
            "x": 103,
            "y": 35,
            "w": 17,
            "h": 10,
            "kind": "exit",
            "to": "la_Ciudad",
            "label": "the city"
        }
    ],
    "la_torre12": [
        {
            "x": 14,
            "y": 3,
            "w": 76,
            "h": 36,
            "kind": "place",
            "to": "book",
            "label": "the bookshelves"
        },
        {
            "x": 162,
            "y": 3,
            "w": 38,
            "h": 45,
            "kind": "place",
            "to": "book",
            "label": "the bookshelves"
        },
        {
            "x": 116,
            "y": 30,
            "w": 30,
            "h": 25,
            "kind": "dream",
            "to": "nightmare",
            "label": "the palantir"
        }
    ],
    "la_torre14": [
        {
            "x": 215,
            "y": 22,
            "w": 30,
            "h": 21,
            "kind": "exit",
            "to": "stairs",
            "label": ""
        }
    ],
    "la_torre16": [
        {
            "x": 215,
            "y": 22,
            "w": 28,
            "h": 22,
            "kind": "exit",
            "to": "stairs",
            "label": ""
        }
    ],
    "la_torre2": [
        {
            "x": 209,
            "y": 23,
            "w": 27,
            "h": 21,
            "kind": "exit",
            "to": "stairs",
            "label": ""
        }
    ],
    "la_torre21": [
        {
            "x": 208,
            "y": 23,
            "w": 30,
            "h": 21,
            "kind": "exit",
            "to": "stairs",
            "label": ""
        }
    ],
    "la_torre22": [
        {
            "x": 167,
            "y": 17,
            "w": 24,
            "h": 27,
            "kind": "exit",
            "to": "la_Ciudad7",
            "label": ""
        },
        {
            "x": 113,
            "y": 11,
            "w": 31,
            "h": 32,
            "kind": "exit",
            "to": "el_Pantano9",
            "label": ""
        },
        {
            "x": 14,
            "y": 14,
            "w": 27,
            "h": 29,
            "kind": "exit",
            "to": "el_Bosque7",
            "label": ""
        },
        {
            "x": 217,
            "y": 16,
            "w": 25,
            "h": 29,
            "kind": "exit",
            "to": "el_Desierto7",
            "label": ""
        },
        {
            "x": 62,
            "y": 16,
            "w": 29,
            "h": 29,
            "kind": "exit",
            "to": "el_Heidan13",
            "label": ""
        }
    ],
    "la_torre24": [
        {
            "x": 209,
            "y": 22,
            "w": 32,
            "h": 23,
            "kind": "exit",
            "to": "stairs",
            "label": ""
        }
    ],
    "la_torre3": [
        {
            "x": 119,
            "y": 9,
            "w": 58,
            "h": 35,
            "kind": "exit",
            "to": "exittower",
            "label": ""
        }
    ],
    "la_torre32": [
        {
            "x": 11,
            "y": 23,
            "w": 33,
            "h": 19,
            "kind": "exit",
            "to": "stairs",
            "label": ""
        }
    ],
    "la_torre37": [
        {
            "x": 212,
            "y": 23,
            "w": 33,
            "h": 21,
            "kind": "exit",
            "to": "stairs",
            "label": ""
        }
    ],
    "la_torre6": [
        {
            "x": 203,
            "y": 25,
            "w": 28,
            "h": 19,
            "kind": "exit",
            "to": "stairs",
            "label": ""
        }
    ],
    "la_torre9": [
        {
            "x": 206,
            "y": 24,
            "w": 32,
            "h": 20,
            "kind": "exit",
            "to": "stairs",
            "label": ""
        }
    ],
    "ladder_cueva4_mina2_cave": [
        {
            "x": 141,
            "y": 3,
            "w": 19,
            "h": 43,
            "kind": "exit",
            "to": "ladder_cueva4_mina2_mine",
            "label": "the ladder down"
        }
    ],
    "ladder_cueva4_mina2_mine": [
        {
            "x": 102,
            "y": 46,
            "w": 38,
            "h": 16,
            "kind": "exit",
            "to": "ladder_cueva4_mina2_cave",
            "label": "the ladder up"
        },
        {
            "x": 99,
            "y": 50,
            "w": 46,
            "h": 13,
            "kind": "walk_obstacle",
            "to": "",
            "label": ""
        }
    ],
    "las_dunas2": [
        {
            "x": 226,
            "y": 32,
            "w": 31,
            "h": 29,
            "kind": "place",
            "to": "inn",
            "label": "the tavern"
        }
    ],
    "las_dunas5": [
        {
            "x": 128,
            "y": 47,
            "w": 28,
            "h": 11,
            "kind": "idea",
            "to": "",
            "label": "skeleton",
            "note": "find a rune"
        }
    ],
    "mouth_volcan_mina_under": [
        {
            "x": 72,
            "y": 42,
            "w": 53,
            "h": 18,
            "kind": "walk_obstacle",
            "to": "",
            "label": ""
        }
    ]
};
