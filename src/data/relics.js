// Wizard Idle - the relics: permanent finds that raise one stat for good (docs/dev-notes.md, author 2026-12-08).
// id, name, stat (a key of statObj in wizard.js), text for the item card. pool: false = a story relic, never given at random
// (the crosier shard and the letter wait for their belief effects, docs/plans/for_implementation_faith.md).
// Art: img/objects/item_relic_<id>.png (inventory) and prop_relic_<id>.png (in a scene).
export const relics = [
    { id: "gauntlet",  name: "Knight's gauntlet",      stat: "pAttack",     text: "A knight's steel glove, dented by a hundred blows and still gripping tight. Since he took it, his hand finds its mark more often: his attacks land more." },
    { id: "rod",       name: "Archmage's rod",         stat: "fAttack",     text: "A short rod with a crystal that glows when he speaks the old words. Carrying it, his spells come out stronger and hit harder." },
    { id: "scale_charm", name: "Serpent-scale charm",  stat: "pPolymorph",  text: "A single serpent scale on a cord, cold and smooth. When he works a polymorph, the magic bends to his will more easily." },
    { id: "imp_eye",   name: "Imp's eye",              stat: "pCritic",     text: "A red gem eye in a claw of black metal, always watching. It shows him where the weak spot is: more of his blows are critical hits." },
    { id: "whetstone", name: "Executioner's whetstone", stat: "fCritic",    text: "An executioner's whetstone, worn smooth with a notch of red. Whatever he strikes, the blow bites deeper: his critical hits hurt more." },
    { id: "phial",     name: "Healer's phial",         stat: "pHeal",       text: "A stoppered glass vial with a soft green light inside. Near it, wounds close sooner: his healing works more often." },
    { id: "reliquary", name: "Saint's reliquary",      stat: "fHeal",       text: "A tiny gilded box, warm to the touch, said to hold a saint's last breath. When he heals, he restores more of what was lost." },
    { id: "purse",     name: "Miser's purse",          stat: "pBotin",      text: "A fat pouch with a coin tied to its string, which never seems empty of luck. Coins find him more often: more loot on the road." },
    { id: "boots",     name: "Wanderer's boots",       stat: "pChangeZone", text: "One worn travel boot with a feather tucked in the lace. It itches to walk: he moves on to new lands sooner." },
    { id: "medallion", name: "Pilgrim's medallion",    stat: "pFindCapel",  text: "A round medallion on a cord, rubbed bright by many pilgrims before him. The roads to shrines open up to him: he finds them more often." },
    { id: "crosier_shard", name: "Shard of the Divine crosier", stat: null, pool: false, text: "The broken tip of a golden staff. It hums faintly when he thinks of the god, as if it remembered a hand that held it." },
    { id: "letter",    name: "Letter from a fallen wizard", stat: null, pool: false, text: "A folded, sealed letter in a hand he almost knows. He has not dared to open it, but it weighs on him like a voice from the past." },
];
export const relicOf = Object.fromEntries(relics.map((r) => [r.id, r]));
