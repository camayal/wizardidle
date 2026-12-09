// Wizard Idle - the tarot deck of the old reader in the Forest (docs/plans/TAROT.md). 78 cards: 22 major arcana, then four suits
// (wands, cups, swords, pentacles) of ace to 10 plus page, knight, queen and king. Pure data and a pure dealer: no game imports.
// The deck, the ids and the themes come from the author's standalone module (wizardidle-review/src/tarot.js); its story spread,
// omens and verdicts are parked until the story is done (plan: "Later"). A reading is flavour: three plain random cards.

const MAJOR = [
    ['fool', 'The Fool', 'a first step into an uncertain road'],
    ['magician', 'The Magician', 'resourcefulness, will, and the tools at hand'],
    ['high_priestess', 'The High Priestess', 'quiet knowledge and things not yet spoken'],
    ['empress', 'The Empress', 'care, growth, and what is being protected'],
    ['emperor', 'The Emperor', 'authority, order, and the weight of command'],
    ['hierophant', 'The Hierophant', 'faith, tradition, and a search for meaning'],
    ['lovers', 'The Lovers', 'a bond or a choice that asks for commitment'],
    ['chariot', 'The Chariot', 'determination moving through resistance'],
    ['strength', 'Strength', 'patience and courage under pressure'],
    ['hermit', 'The Hermit', 'study, solitude, and an inward search'],
    ['wheel_of_fortune', 'Wheel of Fortune', 'a turning point whose pattern is not yet clear'],
    ['justice', 'Justice', 'consequences, responsibility, and a hard reckoning'],
    ['hanged_man', 'The Hanged Man', 'waiting, sacrifice, and a changed point of view'],
    ['death', 'Death', 'an ending that makes room for something new'],
    ['temperance', 'Temperance', 'balance, restraint, and slow healing'],
    ['devil', 'The Devil', 'a binding influence, a temptation, a costly habit'],
    ['tower', 'The Tower', 'a rupture that tears down a false certainty'],
    ['star', 'The Star', 'a small light, recovery, and renewed hope'],
    ['moon', 'The Moon', 'uncertainty, fear, and the danger of mistaken appearances'],
    ['sun', 'The Sun', 'clarity, warmth, and a moment of open truth'],
    ['judgement', 'Judgement', 'a reckoning, a call, and a choice that cannot be avoided'],
    ['world', 'The World', 'a cycle brought to completion'],
];

export const SUITS = ['wands', 'cups', 'swords', 'pentacles'];
const SUIT_NAME = { wands: 'Wands', cups: 'Cups', swords: 'Swords', pentacles: 'Pentacles' };
const SUIT_THEME = { wands: 'ambition and creative force', cups: 'feeling and connection', swords: 'thought and conflict', pentacles: 'work and material care' };
const RANK_THEME = ['a beginning', 'a choice or a balance', 'growth through cooperation', 'a need for stability', 'friction and loss',
    'a passage', 'a test of resolve', 'movement and effort', 'a moment of culmination', 'the close of a cycle'];
const COURT = [['page', 'Page', 'a young messenger of'], ['knight', 'Knight', 'a rider bound to'], ['queen', 'Queen', 'a steady keeper of'], ['king', 'King', 'a ruler over']];

// Every card: { id, name, suit ('major' or a suit), theme }. The id is the file name (img/story/tarot/cards/tarot_card_<id>.png).
export const DECK = [
    ...MAJOR.map(([slug, name, theme], i) => ({ id: `major_${String(i).padStart(2, '0')}_${slug}`, name, suit: 'major', theme })),
    ...SUITS.flatMap((suit) => [
        ...RANK_THEME.map((theme, i) => ({ id: i == 0 ? `${suit}_ace` : `${suit}_${String(i + 1).padStart(2, '0')}`, name: `${i == 0 ? 'Ace' : i + 1} of ${SUIT_NAME[suit]}`, suit, theme: `${theme} of ${SUIT_THEME[suit]}` })),
        ...COURT.map(([slug, label, who]) => ({ id: `${suit}_${slug}`, name: `${label} of ${SUIT_NAME[suit]}`, suit, theme: `${who} ${SUIT_THEME[suit]}` })),
    ]),
];

// Three different cards, plain random (`random` returns 0 up to 1, injectable for tests).
export function deal3(random = Math.random) {
    const pool = DECK.slice(), hand = [];
    for (let i = 0; i < 3; i++) hand.push(pool.splice(Math.floor(random() * pool.length), 1)[0]);
    return hand;
}

// What she says as a card turns: third person about the wizard, medieval and dry, about the card and never the story. `place` is 0, 1 or 2
// (behind him, beside him, before him); the opener, the way she says it and the closing change from reading to reading.
const pick = (list, random) => list[Math.floor(random() * list.length)];
const OPENERS = [
    ['Behind him: ', 'What lies behind him: ', 'The road he has walked: ', 'She turns the first card slowly. '],
    ['Beside him: ', 'What walks with him now: ', 'The card at his side: ', 'The second card, she taps twice. '],
    ['Before him: ', 'What waits on his road: ', 'The last card, and the one she likes least to turn: ', 'She holds the third card a moment. '],
];
const SAYS = ['she mutters', 'she murmurs', 'she says, low', 'she says, and sniffs', 'she tells the candle'];
const cap = (text) => text.charAt(0).toUpperCase() + text.slice(1);
// The suit cards read as "<rank> in matters of <suit>": a beginning in matters of feeling and connection.
const about = (card) => card.suit === 'major' || /^(a young|a rider|a steady|a ruler)/.test(card.theme) ? card.theme : card.theme.replace(' of ', ' in matters of ');
export const readingLine = (card, place, random = Math.random) => `${pick(OPENERS[place], random)}<b>${card.name}</b>, ${pick(SAYS, random)}. ${cap(about(card))}.`;

// Her last word, by how many great cards (major arcana) came up among the three.
const CLOSINGS = [
    ['Small things, mostly. A road is made of small things.', 'Nothing grand today. Be glad of it.', 'Plain cards. Plain days are no bad thing.'],
    ['One great card among them. Mind it.', 'A single great card. It will not be the last he sees of it.', 'Only one of the great ones. Enough, for most.'],
    ['Two of the great ones at once. The cards are not idle with this one.', 'Two great cards. She does not say what she thinks of that.'],
    ['Three great cards together. She has seen that only a few times in her long life.', 'All three of the great ones. She is quiet for a long while.'],
];
export const closingLine = (hand, random = Math.random) => pick(CLOSINGS[hand.filter((c) => c.suit === 'major').length], random);
