// Wizard Idle - the text of every chapter scroll (Prologue to Epilogue). This is the one place the story's scroll
// texts live: the game (src/story.js chapterHtml) and the Texts dev mode (src/dev/texts.js) both read it.
// docs/STORY.md keeps the design (prophecy, decisions, console beats, the notes for the code).
// A paragraph can hold slots: {name} {zone} {shrineZone} {staffName} {loop} (filled by src/ui/text.js markup) and
// <place> <faith> <path> <echo> written with angle brackets ⟨like this⟩, filled from `slots` by the variant that fits
// (place: open/wild/cold/hot/deep/walls; faith: Devout/Believer/Doubter/Atheist; path: Road/Wilderness/Shaman; echo: normal/echo).
// A slot variant of '' prints nothing.

export const CHAPTER_TEXTS = {
    prologue: {
        title: "Prologue", sub: "The Beginning", when: "lvl 1",
        paras: [
            "You heard him first.",
            "A whisper in Midas's Tower, where a hundred gods are worshipped and you are not one of them.",
            "For that whisper, his king exiled him from the Tower.",
            "Now {name} walks alone, with a borrowed staff and a god he has never seen.",
            "He believes you are listening.",
            "Are you?",
        ],
    },
    prologueEcho: {
        title: "Prologue, after an erasure", sub: "", when: "echo",
        paras: [
            "You have heard him before.",
            "You will hear him again.",
            "A whisper in Midas's Tower. A king who will not touch him. A road beyond the gates.",
            "Time is nothing to you. To him, it is everything.",
            "Will this one win?",
        ],
    },
    ch1: {
        title: "Chapter I", sub: "The Exile", when: "lvl 10",
        paras: [
            "⟨place⟩ has taught him what the Tower never did: hunger, fear, the weight of a staff swung in anger.",
            "He talks to you at night. Small things. The cold. The slimes. Why Midas read the sentence himself, and never once looked at him.",
            "⟨path⟩ ⟨echo⟩",
            "⟨faith⟩",
        ],
        slots: {
            place: [
                ["open", "The open road"],
                ["wild", "The forest mud"],
                ["cold", "The frozen waste"],
                ["hot", "The burning sand"],
                ["deep", "The dark under the earth"],
                ["walls", "Every locked door"],
            ],
            path: [
                ["Road", "Every time he falls, he wakes by the caravan's fire, under someone else's blanket. The drivers only shrug: he was here at dawn."],
                ["Wilderness", "Every time he falls, a hooded healer carries him to a cabin he can never find again. He never sees the healer's face."],
                ["Shaman", "Every time he falls, he wakes in the shaman's hut, smoke in his hair. The spirits are not done with him, the shaman says."],
            ],
            echo: [
                ["normal", ""],
                ["echo", "Some nights he wakes sure he has walked this road before."],
            ],
            faith: [
                ["Devout", "He thanks you anyway, every night, for things he cannot name."],
                ["Believer", "He has started to wonder."],
                ["Doubter", "He has started to wonder if anyone is there at all."],
                ["Atheist", "He has decided that no one is. He is wrong."],
            ],
        },
    },
    ch2: {
        title: "Chapter II", sub: "Devotion", when: "lvl 30",
        paras: [
            "He found your shrine ⟨place⟩, in a land of a hundred gods where no one remembers your name.",
            "⟨faith⟩ and for the first time you let him feel you. Warmth. A Divine crosier in his hands.",
            "On the road out, a hooded stranger bandaged his arm and refused his coins.",
            "\"Who do you pray to?\" the stranger asked. {name} told him.",
            "⟨echo⟩",
        ],
        slots: {
            place: [
                ["open", "in the long grass beside the road"],
                ["wild", "half-buried in moss and roots"],
                ["cold", "under a crust of old ice"],
                ["hot", "half-swallowed by the sand"],
                ["deep", "in a cave no torch had reached in years"],
                ["walls", "behind a market stall, hidden in plain sight"],
            ],
            faith: [
                ["Devout", "He knelt as if he had waited his whole life for it,"],
                ["Believer", "He knelt,"],
                ["Doubter", "He knelt, half expecting nothing,"],
                ["Atheist", "He almost walked past. Something made him kneel,"],
            ],
            echo: [
                ["normal", "The stranger smiled, as if he already knew."],
                ["echo", "The stranger's smile slipped for a moment, as if he had heard that answer before."],
            ],
        },
    },
    ch3: {
        title: "Chapter III", sub: "Knowledge", when: "lvl 50",
        paras: [
            "⟨faith⟩",
            "He reads everything: runes, ruined books, the margins of his own exile scroll.",
            "That is where he finds it. A seers' mark in red wax beneath the king's seal, and words too small to be meant for him:",
            "<i>\"An exile, heard by a single god…\"</i>",
            "Seers do not sign the sentences of apprentices. ⟨echo⟩",
            "Why was he worth a prophecy?",
        ],
        slots: {
            faith: [
                ["Devout", "Prayer is not enough anymore. He wants to understand you."],
                ["Believer", "Prayer is not enough anymore. He wants to understand you."],
                ["Doubter", "Prayer has not answered him. Perhaps books will."],
                ["Atheist", "He no longer prays. He wants proof, one way or the other."],
            ],
            echo: [
                ["normal", ""],
                ["echo", "Beside the mark, in fresher ink, someone has scratched a tally: {loop} lines."],
            ],
        },
    },
    ch4: {
        title: "Chapter IV", sub: "The Forbidden", when: "lvl 90",
        paras: [
            "The staff woke tonight, deep underground, lighting the stone like a lantern.",
            "Light ran through the cracks like blood through veins, and the wood healed itself in his hands. It feels sacred. ⟨faith⟩",
            "It is not yours.",
            "⟨echo⟩",
            "{name} sleeps with it across his chest, and dreams of thrones.",
            "You watch him dream, and for the first time, you are afraid.",
        ],
        slots: {
            faith: [
                ["Devout", "He weeps, because it feels like you."],
                ["Believer", "It feels like you."],
                ["Doubter", "For the first time in months, he feels close to you."],
                ["Atheist", "He doesn't believe in sacred things. He holds it anyway."],
            ],
            echo: [
                ["normal", "You search every shrine and every memory, and you cannot say whose it is."],
                ["echo", "You have watched this staff wake before. Every time, you swear you will take it from him."],
            ],
        },
    },
    ch5: {
        title: "Chapter V", sub: "Repentance", when: "lvl 110",
        paras: [
            "He woke where the screaming stopped, the staff warm in his hand.",
            "He does not remember the fight. Only the silence after it, and strangers' faces.",
            "He buried every one of them ⟨place⟩, and prayed for them, not to you. ⟨faith⟩",
            "The hooded stranger watched him dig. ⟨echo⟩",
            "\"Guilt is a kind of prayer,\" he said. \"Who are you praying to now?\"",
            "That night, the staff whispered back.",
        ],
        slots: {
            place: [
                ["open", "in the soft earth beside the road"],
                ["wild", "in the black mud"],
                ["cold", "in frozen ground, with bleeding hands"],
                ["hot", "in sand that would not stay"],
                ["deep", "under stones, in the dark"],
                ["walls", "outside the walls, where no one would see"],
            ],
            faith: [
                ["Devout", "He has no right to your forgiveness, he says. Only theirs."],
                ["Believer", "He has no right to your forgiveness, he says. Only theirs."],
                ["Doubter", "Your forgiveness would mean nothing now. He wants theirs."],
                ["Atheist", "There is no one to forgive him, he says. Only them, and they are dead."],
            ],
            echo: [
                ["normal", ""],
                ["echo", "He knew exactly where to stand, as if he had stood there before."],
            ],
        },
    },
    ch6: {
        title: "Chapter VI", sub: "Corruption", when: "lvl 130",
        paras: [
            "At the heart of the Volcano, he held the staff over the lava and let it drink.",
            "In the fire, the staff remembered who made it. Not you. The dead had been patient.",
            "It came out black and red, and it no longer asked for faith. It took it.",
            "⟨faith⟩ When he falls, the staff drags him up again.",
            "<i>…shall strike a god down.</i>",
            "⟨echo⟩",
        ],
        slots: {
            faith: [
                ["Devout", "He walked out still whispering your name, out of habit. By the next shrine, he had stopped."],
                ["Believer", "He doesn't kneel at your shrines anymore."],
                ["Doubter", "He stopped kneeling long ago. Now he doesn't even look at your shrines."],
                ["Atheist", "He had stopped believing in you long ago. He had not expected to stop needing you."],
            ],
            echo: [
                ["normal", "Which god?"],
                ["echo", "Which god? This time, you almost say it out loud."],
            ],
        },
    },
    ch7: {
        title: "Chapter VII", sub: "The Ascent", when: "lvl 140",
        paras: [
            "Midas fell on the steps of his own throne. ⟨echo⟩",
            "\"I never touched you,\" the king whispered. \"I only sent you away. I would not be the crown that fed you to the dead.\"",
            "He laughed, and blood ran into his beard. \"The seers said <i>bends his road</i>. Exile is a road too.\"",
            "The curse had come home, in the shape of the boy he spared.",
            "{name} took the crown from the dead king's head, still warm.",
            "The mages flee. He sits on the empty throne, wondering what they hid.",
        ],
        slots: {
            echo: [
                ["normal", ""],
                ["echo", "\"I dream of these steps,\" he said. \"Every time.\""],
            ],
        },
    },
    ch8a: {
        title: "Chapter VIII, Part I", sub: "Overthrow", when: "lvl 149",
        paras: [
            "They came at dawn, ⟨place⟩: every mage who fled the Tower, and a sorceress with a seer's red eyes.",
            "\"I wrote your prophecy,\" she said. \"I will not watch it come true.\" ⟨echo⟩",
            "Her curse sealed his wounds. No spell will heal him now.",
            "⟨faith⟩",
            "Far behind the crowd, a hooded figure watches, hands folded, and does not move.",
        ],
        slots: {
            place: [
                ["open", "across the open grass"],
                ["wild", "through the trees"],
                ["cold", "over the snow"],
                ["hot", "out of the heat haze"],
                ["deep", "down every tunnel at once"],
                ["walls", "through every gate"],
            ],
            echo: [
                ["normal", ""],
                ["echo", "Then she looked past him, at you. \"Again? How many times, god?\""],
            ],
            faith: [
                ["Devout", "He calls your name between every blow."],
                ["Believer", "He calls your name between every blow."],
                ["Doubter", "He hasn't called your name in months. He calls it now, between every blow."],
                ["Atheist", "He swore he would never call your name again. He calls it between every blow."],
            ],
        },
    },
    ch8b: {
        title: "Chapter VIII, Part II", sub: "The Escape", when: "on death during the lynching",
        paras: [
            "They tore the staff from his hands, and the seer carried it away.",
            "He crawled ⟨place⟩ at nightfall, alive, and remembered one thing: the folded hands of a hooded man who never moved.",
            "You could have stopped them. A word. A touch.",
            "But a broken man might never strike a god, and you were ready to catch him at the edge.",
            "You told yourself it was mercy.",
            "⟨echo⟩",
        ],
        slots: {
            place: [
                ["open", "out of the trampled grass"],
                ["wild", "out of the mud"],
                ["cold", "out of the red snow"],
                ["hot", "out of the sand"],
                ["deep", "out of the dark"],
                ["walls", "out of the gutter"],
            ],
            echo: [
                ["normal", "It was a gamble."],
                ["echo", "It was a gamble. You have lost it before."],
            ],
        },
    },
    ch9: {
        title: "Chapter IX", sub: "Vindication", when: "lvl 160",
        paras: [
            "He has stopped fighting the way he used to. He walks, he falls, he gets up. ⟨place⟩",
            "⟨faith⟩",
            "The hooded healer has not left his side since the lynching. He cleans the wounds, shares his bread, says little.",
            "{name} calls him friend. The first since the Tower.",
            "⟨echo⟩",
            "But he has started to look at the healer's hands.",
        ],
        slots: {
            place: [
                ["open", "Every road looks the same now."],
                ["wild", "The forest no longer frightens him. Nothing does."],
                ["cold", "He no longer feels the cold."],
                ["hot", "He no longer feels the heat."],
                ["deep", "He stays in the dark for days."],
                ["walls", "He walks the streets and no one sees him."],
            ],
            faith: [
                ["Devout", "At night he asks you one thing, again and again: why didn't you protect me?"],
                ["Believer", "At night he asks you one thing, again and again: why didn't you protect me?"],
                ["Doubter", "At night he asks the dark, in case you are in it: why didn't you protect me?"],
                ["Atheist", "He doesn't pray. But at night, without meaning to, he asks: why didn't you protect me?"],
            ],
            echo: [
                ["normal", "You let him believe."],
                ["echo", "You let him believe. You always do."],
            ],
        },
    },
    ch10: {
        title: "Chapter X", sub: "Disobedience", when: "lvl 190",
        paras: [
            "He knew those hands.",
            "Folded, behind the crowd, while the seer cursed him and he called your name.",
            "His question had an answer after all.",
            "The healer was gone by morning. ⟨echo⟩",
            "In the silence you left, a voice from below found him: \"We would never have watched.\"",
            "He has stopped asking whether you are listening. He hopes you are.",
        ],
        slots: {
            echo: [
                ["normal", "So was his prayer."],
                ["echo", "So was his prayer. You have watched it go before. It does not get easier."],
            ],
        },
    },
    ch11: {
        title: "Chapter XI", sub: "The Return of the King", when: "lvl 200",
        paras: [
            "In Heidan, the seer fought him for the staff.",
            "She fell to her knees at last. \"I wrote you,\" she said. \"I cannot unwrite you. ⟨echo⟩\" She told him its true name: {staffName}. He had heard it before, in the voice from below.",
            "He reforged it in his own blood and set a crown of ash on his head.",
            "\"Midas lent you his curse,\" she said. \"This crown makes it yours forever.\" He put it on anyway.",
            "<i>…and rise as the Omni.</i>",
            "He is coming for you.",
        ],
        slots: {
            echo: [
                ["normal", ""],
                ["echo", "Believe me, god, I have tried."],
            ],
        },
    },
    trueDeath: {
        title: "True death", sub: "", when: "rare: nobody comes",
        paras: [
            "No one came.",
            "⟨faith⟩",
            "{name} lies still in the {zone}, at the edge of the gray, where souls wait until the end of days.",
            "For you, god, time is nothing.",
            "For the world, it is everything.",
            "Somewhere, another apprentice is already whispering.",
        ],
        slots: {
            faith: [
                ["Devout", "He called your name until the end. No caravan came, no shaman, not you."],
                ["Believer", "Not the caravans, not the shamans, not you."],
                ["Doubter", "He wondered, at the end, whether you had ever been there at all."],
                ["Atheist", "He had stopped waiting for gods long ago. Tonight, not even the world came."],
            ],
        },
    },
    epilogueUnmaking: {
        title: "Epilogue", sub: "The Unmaking", when: "if you win",
        paras: [
            "He fell at your feet, still holding the staff.",
            "Below, the dead reached for him. You were faster. You always were.",
            "You took his soul in your own hands, and unmade it.",
            "The prophecy is broken. You were right.",
            "No one prays to you now.",
            "⟨echo⟩",
        ],
        slots: {
            echo: [
                ["first erasure", "But time is nothing to you. You could hear him again."],
                ["later erasures", "But time is nothing to you. You have unmade {loop} of them. You could hear him again."],
            ],
        },
    },
    epilogueLastLight: {
        title: "Epilogue", sub: "The Last Light", when: "if he wins",
        paras: [
            "The hand that prayed has struck its god down.",
            "He rose as the Omni, and the dead came to collect him. He swallowed them. Then the gods. Then the Tower, the meadow, the stars, the last of the light. ⟨echo⟩",
            "Nothing is left but him, and a universe waiting to be made.",
            "Your story ends here.",
            "His is just beginning.",
        ],
        slots: {
            echo: [
                ["normal", ""],
                ["echo", "Beside him stood every wizard you ever unmade."],
            ],
        },
    },
};
