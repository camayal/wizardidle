// Wizard Idle - the relics: permanent finds that raise one stat for good (docs/dev-notes.md, author 2026-12-08).
// id, name, stat (a key of statObj in wizard.js), text for the item card. pool: false = a story relic, never given at random
// (the crosier shard and the letter wait for their belief effects, docs/plans/for_implementation_faith.md).
// Art: img/objects/item_relic_<id>.png (inventory) and prop_relic_<id>.png (in a scene).
export const relics = [
    { id: "gauntlet",  name: "Knight's gauntlet",      stat: "pAttack",     text: "A dented steel glove that keeps its grip. His attacks land more often." },
    { id: "rod",       name: "Archmage's rod",         stat: "fAttack",     text: "A short rod with a living crystal at its tip. His spells hit harder." },
    { id: "scale_charm", name: "Serpent-scale charm",  stat: "pPolymorph",  text: "A coiled scale on a cord. His polymorph comes easier." },
    { id: "imp_eye",   name: "Imp's eye",              stat: "pCritic",     text: "A red gem eye in a claw of metal. He sees where to strike: more critical hits." },
    { id: "whetstone", name: "Executioner's whetstone", stat: "fCritic",    text: "A worn stone with a notch of red. His critical hits hurt more." },
    { id: "phial",     name: "Healer's phial",         stat: "pHeal",       text: "A stoppered vial with a soft glow. His healing works more often." },
    { id: "reliquary", name: "Saint's reliquary",      stat: "fHeal",       text: "A tiny gilded box, warm to the touch. His heals restore more." },
    { id: "purse",     name: "Miser's purse",          stat: "pBotin",      text: "A fat pouch with a coin tied to its string. He finds loot more often." },
    { id: "boots",     name: "Wanderer's boots",       stat: "pChangeZone", text: "A worn travel boot with a feather. He moves on to new lands sooner." },
    { id: "medallion", name: "Pilgrim's medallion",    stat: "pFindCapel",  text: "A round medallion on a cord. He finds the way to shrines more often." },
    { id: "crosier_shard", name: "Shard of the Divine crosier", stat: null, pool: false, text: "The broken tip of a golden staff. It hums when he thinks of the god." },
    { id: "letter",    name: "Letter from a fallen wizard", stat: null, pool: false, text: "A folded, sealed letter in a hand he almost knows." },
];
export const relicOf = Object.fromEntries(relics.map((r) => [r.id, r]));
