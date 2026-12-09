# Tarot plan: the old reader's cabin

The author chose tarot as the next build, before the story (2026-12-08). **Scope today (author):** a simple fortune reading, its art, stats and build steps. **Only one person reads the tarot: an old woman who lives in a hidden cabin in the Forest.** That keeps the visits rare and the spoilers few. The cards show on the same left-side zoom panel as the dice. **It is not a game:** no win, no payout, no game effect; the reading is flavour. Reading the future, omens and story links wait until the story is done (see *Later*). **Reopened 2026-12-09 by the main quest** (plans/MAIN_QUEST.md): the flavour build stays as it is, and the main quest adds scripted story readings (see *Story readings*).

**Starting point:** the author's standalone module `wizardidle-review/src/tarot.js` (written outside the team, no game imports). Today we take its deck, its card themes and its art paths; its story spread is parked. **No number here is final:** the fee, the find chance and the cooldown wait for playtests.

## Decisions

Decided by the author on 2026-12-08.

| Question | Decision |
|---|---|
| Who reads the tarot | **One old human, in a cabin in the Forest.** The dice houses keep dice only. The dice zoom panel is reused in the cabin |
| Game or reading | **Not a game: a medieval-style fortune reader.** No win rule, no payout, no majors count |
| What a reading gives | **Flavour only:** he pays a fee in gold, she turns three random cards, one short reading line per card in the console. No game effect, no story spoilers (omens stay in *Later*) |
| The reader | **An old woman** |
| Finding the cabin | **Hidden until a rare Forest search finds it,** then shown on the map, with a cooldown between visits. Chimney smoke means she will open |
| Panel layout | **Keep the 96×80 panel; three cards side by side on its cloth.** The artist sizes the cards to fit three exactly on the cloth (see *Artist needs*); the module's 63 px height is not binding |
| Console icons and tiny faces | **None.** Card icons are impossible at text size: the console shows the reading text only. The scene table shows a few generic dummy tiny cards (one dummy for all), not the 78 faces |
| Deck | **All 78 cards:** the module's 62 plus the 16 court cards (page, knight, queen, king of each suit; files like `wands_page`) |
| Story role (2026-12-09, reopened by plans/MAIN_QUEST.md) | **Scripted readings in III, VIII and IX/X; she is the underworld's mouth.** The flavour readings above stay flavour; the story readings are separate main quest steps |

## The module: what today's build takes

- **Keep:** the deck list (22 major arcana with traditional names; 4 suits, wands, cups, swords, pentacles, ace to 10), the card ids, each card's one-line theme (for the reading lines), the big card art (the module's tiny and console-icon paths are dropped). Pure logic with an injectable random, so dev can test it.
- **Add:** the 16 court cards. Ids and files `<suit>_page`, `<suit>_knight`, `<suit>_queen`, `<suit>_king` (for example `wands_page`, `cups_queen`), each with a theme line in the module's style.
- **Out of today's build:** the forced future card (always the next chapter's major), the omens, the verdict and summary texts, the faith-points line. All three cards are **plain random draws**. Why: the omen texts spoil the story (they call the hooded stranger "your god" at VIII, announce the final battle at XI, name Midas's fall thirty levels early, quote the verse before III reveals it), speak to the wizard as "you" (in STORY.md "you" is always the player), and print faith-point thresholds that are balance numbers. Details under *Later*.
- **Reading lines:** short, medieval in tone, about the card, never about the story: *"The Knight of Cups. A rider with a full cup and a light heart."* Third person about the wizard, no "you", and the word "god" avoided.

## The old reader

- **Who:** an old woman who has lived alone in the Forest longer than anyone remembers. Not a mage, not a sorceress, never called a "seer": the seers belong to the story (the red wax mark, the sorceress who wrote the prophecy), and mages leave from VII to 149. To the player she is just old, and good with cards. **In the story she is the underworld's mouth** (decided 2026-12-09): nothing in her flavour readings shows it, and only IX reveals it.
- **Her manner:** few words, dry, medieval. She takes her fee before the cards.
- **One reader in the world** means one set of art, no per-house styles.

## The cabin

- **Where:** the **Forest** (el_Bosque), a fixed place in one Forest scene: a small cabin with a door among the trees, like an inn door or a shrine. SCENES.md: fixed places live in one scene each, so they can be found, remembered and shown on the map.
- **How he finds it:** hidden until found. While he explores the Forest, a rare search finds the path to it. Once found, the cabin shows in its scene and on the map.
- **How often he visits:** after the first find, he may knock when he passes that scene, at most once in a while (a cooldown in config: levels or hours, from playtests). **Smoke from the chimney means she will open; no smoke means she is away (the cooldown runs).**
- **Never during a story pull:** no find and no knock while a story event holds or drags him (the Volcano pull in VI, the Tower drag at 139, the lynching at 149, the walk to the shrine at 190, the walk to Heidan at 199, and XI).
- **Not the healer's cabin.** The hooded healer's cabin (`img/places/curandero/curanderobg_*`, chosen near where he fell) is **your** cabin in the story, the one *he can never find again*. The reader's cabin must never be mistaken for it:
  - The **same wood interior family** (log walls, beams, dark plank floor), so it belongs to the world.
  - **Its own look:** darker and warmer, lit by candles; a small round table with a cloth in the middle; dried herbs and a string of cards pinned on the wall; an old chair; no potions, no hand picture. Outside, a carved card or a lantern by the door.

## The reading

The wizard goes on his own; the player watches.

1. **He knocks.** If the smoke is up and he has the gold, the scene fades into the cabin. He walks to the table; she sits opposite (where the gambler sits in the dice house). The zoom panel opens on the left, over the cabin's floor backdrop.
2. **The fee.** He pays in gold (config). Console: she takes it.
3. **Shuffle and lay out:** three cards face down on the cloth, side by side.
4. **Turn them**, one at a time, with the flip; each card gets one console line, text only: the card's name and a short reading line from its theme.
5. **She sends him off** with one closing line. One reading per visit.
6. **He leaves.** The panel closes, the scene fades back to the Forest, the smoke goes out and the cooldown starts.

**Belief:** none. A reading never moves belief (faith plan: only your acts win an Atheist back).

## Story readings (main quest, decided 2026-12-09)

Three scripted readings, outside the flavour build, written with plans/MAIN_QUEST.md. Not built yet; texts to write.

| Chapter | Reading | What it does |
|---|---|---|
| III | **The fork reading.** The quest leads him to her cabin (no rare search needed this once) | picks Fork 2: A, the Tower library; B, the seer's old apprentice |
| VIII | **The false omen.** She sends him where the mob will find him | opens the lynching; the player cannot see the lie yet |
| IX/X | **The reveal.** The cards show what she serves | the tarot is revealed as the underworld's tool; leads into "We would never have watched" (STORY.md X) |

- The rules of *The reading* still hold (fee, three cards, text-only lines, third person, "god" avoided) unless a story reading needs a fixed card.
- **Never spoil early:** each story reading speaks only of its own chapter.
- The *Later* ideas (story faces, the Hermit with your face, the touch on a face-down card) are the natural tools for these readings.

## Stats (dev adds these, dotted names)

Every stat counts **per wizard and per world**; lines stay hidden while zero (statsPages rule).

| Stat | Counts |
|---|---|
| `tarot.found` | the cabin found (per wizard: the level; per world: how many wizards found it) |
| `tarot.readings` | readings |
| `tarot.gold.spent` | gold paid in fees |
| `tarot.card.<id>` | each card turned (78) |
| `tarot.suit.<suit>` | cards turned per suit (wands, cups, swords, pentacles, major) |
| `tarot.majors` | major arcana turned |
| `tarot.first.<id>` | first time each card was seen (level and wizard), for "firsts" on the Records page |

**Records page:** *Your card*, the card turned most often in this world; *first reading* (which wizard, which level).

**Achievements** (drafts, each for the author's approval):

| Draft name | Trigger | Kind |
|---|---|---|
| The cabin in the woods | find her cabin | one life |
| Crossed her palm | first reading | lifetime |
| Major arcana | see all 22 major cards | lifetime |
| The royal court | see all 16 court cards | lifetime |
| Full deck | see all 78 cards | lifetime (rare visits make this a long goal) |

## Dev needs

1. **Bring the module in** from the review drop with the story parts left out: deck, ids, themes, a `deal3(random)`; no forced future card, no omen, verdict or summary text. **Add the 16 court cards** (`<suit>_page`, `_knight`, `_queen`, `_king`) with theme lines.
2. **The cabin as a fixed place** in one Forest scene: hidden until a rare search finds it, then shown in the scene and on the map; a door he walks to; a cooldown between visits (smoke on when she will open, off while the cooldown runs); no find or knock during a story pull (see *The cabin*).
3. **The interior:** a new 256×96 scene, the reader at the table (the gambler's spot), the wizard at the table spot.
4. **The zoom panel** reused with the cabin's own panel art and backdrop: three cards side by side, at the size the artist delivers.
5. **The reading:** fee, shuffle, lay out three, turn one at a time with a text console line each, a closing line, leave. No effect on the game.
6. **The stats above**; achievements go to the author first.
7. **Config placeholders:** the fee, the find chance, the cooldown; a playtest line (finds per run, readings per hour, gold spent).

**Questions for dev** (the author pastes them):
1. Can a hidden fixed place (a door in one Forest scene) be found by a search, then remembered and shown on the map, like inns and shrines?
2. Can the dice zoom panel and table spot be reused in a non-dice scene (the cabin) with its own panel art, or does tarot need its own ui module reusing paintZoom?
3. Does the dice house already skip story windows (Volcano and Tower pulls, the lynching, the walks at 190 and 199)? Can the cabin use the same check?
4. Which folder for the art: the module's `img/story/tarot/...`, or `img/places/...` beside the dice and the healer's cabins? And are the `img/story/curanderobg_*` copies leftovers beside the live `img/places/curandero/` ones?

## Artist needs

**Measurements:** scenes are 256×96. The dice zoom panel `dice_zoom_<style>` is **96×80 with a wooden frame about 5 px, so the cloth is about 86×70**; measure the exact cloth on `img/places/dice/dice_zoom_poblado.png` before sizing. The dice backdrop is 116×96, the dice table 34×21, the gambler 32×32. The healer's cabins are `img/places/curandero/curanderobg_*.png` (log walls, beams, plank floor).

**Card size (the artist decides):** **three cards side by side must fit exactly on the cloth**, with even gaps between them and at both sides, and with room above or below for the deck pile. The tarot shape is about 1 to 1.7 (width to height). The module's 63 px height is not binding. Report the size chosen so dev follows it.

**Order of work:** first **options** for the author to pick in the art console: the old woman (two or three looks), and one card (the back and the Fool, at the chosen size, two or three styles). Then the cabin, then the cards in batches into the review drop.

| Item | Size | Count | Notes |
|---|---|---|---|
| The old woman | 32×32 | 1 | at the table like the gambler; a shawl, grey hair; not a mage, no red eyes; 2 idle frames if cheap (hands on the deck) |
| Cabin interior | 256×96 | 1 | the healer-cabin wood family, its own look: candles, a round table with a cloth in the table spot, herbs and pinned cards on the wall, an old chair; no potions, no hand picture |
| Cabin outside | fits a Forest scene | 2 states | a small cabin and door among the trees, a carved card or lantern by the door. **Smoke** (she will open) and **no smoke** (away). A prop over one Forest scene (dev says which) |
| Cabin table | 34×21 | 1 | a small round table with a cloth, for the scene |
| Zoom panel | 96×80 | 1 | `tarot_zoom_cabin`: the dice zoom's frame idea, a reading cloth instead of felt |
| Panel backdrop | 116×96 | 1 | the cabin's plank floor, like the dice backdrops |
| Card faces | three fit the cloth (artist's size) | 78 | a 1 px frame, the number or rank in tiny pixels, no words. Majors (22): a picture each. Pips (40): the suit sign repeated by rank, one layout system. Court (16): page, knight, queen, king per suit, a figure each with the suit sign |
| Card back | same | 1 | |
| Flip strip | 4 frames at card size | 1 | back, narrow back, edge, narrow blank front; code draws the face last |
| Deck pile | card size plus 2–3 px of depth | 1 | backs up, plus 2 shuffle frames (split, rejoined) |
| Dummy table cards | about 4×6 | 1 | one generic tiny card (no face) used for all, a few laid flat plus a small pile on the 34×21 scene table |

## Later (parked until the story is done)

- **Reading the future:** the module's future card as the next chapter's major. Show it only near its chapter, not for dozens of levels (from 50 to 89 every future card would be the Moon). With one rare reader, a story card becomes an event.
- **Rewrite the chapter omens** as pictures with no names (*"A crown falls in a tall house"*), never quoting an unrevealed verse line, spoken about the wizard rather than to him, with "god" avoided. The `summary` field stays off screen.
- **The module's chapter keys match STORY.md** (1, 10, 30, 50, 90, 110, 130, 140, 149, 150, 160, 190, 200) and its belief names match the faith plan. Fix: the caller maps *Lost* (X) to atheist, and passes the chapter he has really read, since VIII part II happens only on a death in the lynching and the module assumes it at 150.
- **Chapter card swap** to match the script: VII the Tower, VIII-I the Hanged Man, VIII-II Death, X the Star reversed, the World after XI.
- **Your touch on a face-down card** (faith): change it; a story card "will not turn", which foreshadows the final battle. Off in VII, X and XI. **The first thing to bring back:** today the reading is watch-only, and this is the cheapest way to give the player a part.
- **Game effects from a reading** (suits leaning on crit, loot, heals, quest odds), with idle never punished.
- **Who she is:** *decided 2026-12-09: the underworld's mouth.* Still open: does she know his name before he says it (careful: the stranger already "smiled as if he knew your name" in II, so this beat would blur her with the healer)? Does she know the hooded stranger (who watches from the Forest at 40 and 70)? Is she the seer's teacher, or the seer's opposite? To decide with the story.
- **Story beats:** the seer turns the World at XI; he tears the Hermit in X; she shuts her door after the lynching; the black museum shows his last card; story faces (the Star with the candle out, the Hermit with your face). An echo line after an erasure only.
- **Card games** in the dice houses or taverns, and the Tower games in the king's time (author's note, 2026-11-27).

## Gaps and contradictions found (report)

1. **Two cabins in the Forest.** The healer's cabin is your cabin, *never found again*; the reader's cabin is found and remembered. They must look different (see *The cabin*), and no text should let the player think the reader's cabin is the healer's.
2. **The staff after the lynching:** in STORY.md only VIII part II (*on death during the lynching*) has the seer carry the staff away, and XI needs it in Heidan. If he survives to 150 without falling, nothing takes the staff. *Fixed by the main quest (2026-12-09): under her curse he always falls, so the staff is always taken.*
3. **"Seer" is used three ways in STORY.md** (the seers' red wax mark, the red-eyed sorceress who wrote the prophecy, the seer of Heidan); it reads as one person but never says so.
4. **Another card game is already planned:** `docs/ideas/extras.md` (1–6 playing cards against tavern NPCs, the `cardCombat()` stub) and `PROFESSIONS.md` (the tavern keeper hosts "later, the card game"). The reading does not replace it; those lines stay until the author decides.
5. **The module's "78 cards" was 62;** the court cards are now added by this plan.
6. **Healer-cabin art in two folders:** `curanderobg_*` exists in `img/story/` and in `img/places/curandero/` (the live one, per MAP.md). The `img/story/` copies may be leftovers, like the removed `casadados.png` (dev question 5).
7. **The Town dice-house bug** (ROADMAP.md) does not block tarot; it stays with the professions vendors as decided.

## Open questions

None block today's build. The story readings' texts and their cards come with the main quest (see *Story readings*); the rest with the story (see *Later*).
