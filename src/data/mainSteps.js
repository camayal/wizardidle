// Wizard Idle - the main quest's steps (docs/plans/MAIN_QUEST.md). Placeholder chain: only the first links, with working texts, so the slot and
// its card can be tried. Add the real steps here as the chapters are built; texts are the author's to polish (they can move to the Texts mode).
//   id: { chapter, title, text (the card), whisper (the fallback line when he drifts), next: id | { <path>: id } | '' (the end), robe?: tier, fork?: 'persona', escort?: true (no push: the escort errand finishes it, quests.js ensureMainEscort) (finishing it sets his path from his personality, Fork 1) }
export const MAIN_STEPS = {
    prologue: { chapter: 'Prologue: The Whisper', title: 'Exiled', text: 'Cast out of the City, his future as a mage in peril. Something whispers that the road ahead is not empty.', whisper: 'The whisper says: walk. Anywhere but the City.', next: 'fork1' },
    fork1: { chapter: 'Chapter I: The Exile', title: 'A place to survive', text: 'Find a way to live in exile: a road, the wilderness or a shaman.', whisper: 'Stay away from the City, the Towns, the Castle and the Tower.', fork: 'persona', next: { A: 'reunite', B: '', C: '' } },
    reunite: { chapter: 'Chapter I: The Exile (the road)', title: 'A lost caravaner', text: 'A stranger on the road has lost his caravan. Walk him back to the camp.', whisper: 'He cannot go alone: stay with him until the wagons are in sight.', escort: true, next: '' },
};
export const FIRST_STEP = 'prologue';
