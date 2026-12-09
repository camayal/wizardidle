# Tarot plan: the old reader's cabin

The author chose tarot as the next build, before the story (2026-12-08). **Scope today (author):** a simple card game, its art, stats and build steps. **Only one person reads the tarot: an old human who lives in a cabin in the Forest** (author, 2026-12-08). That keeps the encounters rare and the spoilers few. The cards show on the same left-side zoom panel as the dice. Reading the future, omens and story links wait until the story is done (see *Later*).

**Starting point:** the author's standalone module `wizardidle-review/src/tarot.js` (written outside the team, no game imports). Today we take its deck and its art paths; its story spread is parked. **No number here is final:** the stake, payouts and rarity wait for playtests.

## Decisions

| Question | Decision |
|---|---|
| Who reads the tarot (author, 2026-12-08) | **One old human, in a cabin in the Forest.** Not the dice houses: they keep dice only. The dice zoom panel is reused in the cabin |

## The module: what today's build takes

- **Keep:** the deck list (22 major arcana with traditional names, and 4 suits, wands, cups, swords, pentacles, from ace to 10), the card ids and the three art sizes (big card, 10×20 tiny, console icon). Pure logic with an injectable random, so dev can test it.
- **Note:** the module says 78 cards but has **62**; the 16 court cards (page, knight, queen, king) are missing (question 3).
- **Out of today's build:** the forced future card (always the next chapter's major), the omens, the verdict and summary texts, the faith-points line. The third card is a **plain random card**. Why: the omen texts spoil the story (they call the hooded stranger "your god" at VIII, announce the final battle at XI, name Midas's fall thirty levels early, quote the verse before III reveals it), speak to the wizard as "you" (in STORY.md "you" is always the player), and print faith-point thresholds that are balance numbers. Details under *Later*.

## The old reader

- **Who:** an old woman (question 5) who has lived alone in the Forest longer than anyone remembers. Not a mage, not a sorceress, never called a "seer": the seers belong to the story (the red wax mark, the sorceress who wrote the prophecy), and mages leave from VII to 149. She is just old, and good with cards.
- **Her manner:** few words, dry. She plays for coins, "an old habit".
- **One reader in the world** means one set of art, no per-house styles.

## The cabin

- **Where:** the **Forest** (el_Bosque), a fixed place in one Forest scene: a small cabin with a door among the trees, like an inn door or a shrine. SCENES.md: fixed places live in one scene each, so they can be found, remembered and shown on the map.
- **How he finds it** (question 4, recommended): the cabin is **hidden until found**. While he explores the Forest, a rare search finds the path to it. Once found, the cabin shows in its scene and on the map.
- **How often he visits:** after the first find, he may knock when he passes that scene, **at most once in a while** (a cooldown in config: levels or hours, from playtests). **Smoke from the chimney means she will open; no smoke means she is away (the cooldown runs).** So the player can read the cabin at a glance. This keeps tarot rare without hiding it.
- **Never during a story pull:** no find and no knock while a story event holds or drags him (the Volcano pull in VI, the Tower drag at 139, the lynching at 149, the walk to the shrine at 190, the walk to Heidan at 199, and XI).
- **Not the healer's cabin.** The hooded healer's cabin (`img/places/curandero/curanderobg_*`, chosen near where he fell) is **your** cabin in the story, the one *he can never find again*. The reader's cabin must never be mistaken for it:
  - The **same wood interior family** (log walls, beams, dark plank floor), so it belongs to the world.
  - **Its own look:** darker and warmer, lit by candles; a small round table with a cloth in the middle (the card table); dried herbs and a string of cards pinned on the wall; an old chair; no potions, no hand picture. Her door outside has a carved card or a lantern.
  - The healer's cabin can appear in the Forest too (the wild look); the two must differ at a glance.

## The round

The wizard plays on his own; the player watches.

1. **He knocks.** If the cooldown is over and he has the gold, the scene fades into the cabin. He walks to the table; she sits opposite (where the gambler sits in the dice house). The zoom panel opens on the left, over the cabin's floor backdrop.
2. **Stake.** He puts down his stake in gold (config).
3. **Shuffle and deal:** three cards face down on the cloth.
4. **Turn them**, one at a time, with the flip and a short console line per card (the card's name and its console icon).
5. **Pay out** (question 1, recommended rule): count the **major arcana** among the three.
   - none: he loses the stake
   - one: the stake comes back
   - two: he wins the stake
   - three: a big win
   The payouts are placeholders until playtests. The majors stand out (a picture) against the suit cards (pips), so the result reads at a glance.
6. **One round per visit.** She deals once; "come back another time". (Unlike the dice house's "another round": a rare visit should feel like a visit.)
7. **He leaves.** The panel closes, the scene fades back to the Forest, and the cooldown starts.

**Belief:** none today. A reading never moves belief (faith plan: only your acts win an Atheist back).

## Stats (dev adds these, dotted names)

Every stat counts **per wizard and per world**; lines stay hidden while zero (statsPages rule).

| Stat | Counts |
|---|---|
| `tarot.found` | the cabin found (per wizard: when; per world: how many wizards found it) |
| `tarot.games` | rounds played |
| `tarot.won`, `tarot.lost`, `tarot.even` | rounds won, lost, stake back |
| `tarot.gold.won`, `tarot.gold.lost` | gold won and lost |
| `tarot.majors3` | rounds with three majors |
| `tarot.card.<id>` | each card turned |

**Records page:** *Your card*, the card turned most often in this world.

**Achievements** (drafts, each for the author's approval): *The cabin in the woods*, find her cabin (one life) · *Three trumps*, three majors in one round (lifetime) · *Full deck*, see every card (lifetime; rare visits make this a long goal). The placeholder `logro_jugon` (*gambler*, icon drawn, `planned:true`) could count dice and cards together.

## Dev needs

1. **Bring the module in** from the review drop with the story parts left out: deck, ids, a `deal3(random)`, no forced future card, no omen or summary text.
2. **The cabin as a fixed place** in one Forest scene: hidden until a rare search finds it, then shown in the scene and on the map; a door he walks to; a cooldown between visits (chimney smoke on when she will open, off while the cooldown runs); no find or knock during a story pull (see *The cabin*).
3. **The interior:** a new 256×96 scene, the reader at the table (the gambler's spot), the wizard at the table spot.
4. **The zoom panel** reused with the cabin's own panel art and backdrop; layout from question 2.
5. **The round:** stake, shuffle, deal three, turn one at a time with console lines and icons, pay out by majors, leave.
6. **The stats above**; achievements go to the author first.
7. **Config placeholders:** stake, payouts, the find chance, the cooldown, and a playtest line (finds per run, rounds per hour, gold won and lost).

**Questions for dev** (the author pastes them):
1. Can a hidden fixed place (a door in one Forest scene) be added, found by a search, then remembered and shown on the map, like inns and shrines?
2. Can the dice zoom panel and table spot be reused in a non-dice scene (the cabin) with its own panel art, or does tarot need its own ui module reusing paintZoom?
3. Do console lines show icons today, and at what pixel size? The module asks for a console icon per card.
4. Does the dice house already skip story windows (Volcano and Tower pulls, the lynching, the walks at 190 and 199)? Can the cabin use the same check?
5. Which folder for the art: the module's `img/story/tarot/...`, or `img/places/...` beside the dice and the healer's cabins? And are the `img/story/curanderobg_*` copies leftovers beside the live `img/places/curandero/` ones?

## Artist needs

Measured from the existing art: scenes are 256×96; the dice zoom panel `dice_zoom_<style>` is 96×80 with a wooden frame about 5 px (cloth about 86×70); the dice backdrop 116×96; the dice table 34×21; the gambler 32×32. The healer's cabins are `img/places/curandero/curanderobg_*.png` (log walls, beams, plank floor).

**The 63 px card does not fit three in a row on the panel:** at the tarot ratio it is about 36 wide; three are about 108, more than the 86 of cloth. Question 2 picks the layout.

**Order of work:** first **options** for the author to pick in the art console: the old reader (two or three looks), and one card (the back and the Fool, two or three styles). Then the cabin, then batch the cards into the review drop.

| Item | Size | Count | Notes |
|---|---|---|---|
| The old reader | 32×32 | 1 | old woman, seated or standing at the table like the gambler; a shawl, grey hair; not a mage, no red eyes; 2 idle frames if cheap (shuffling hands) |
| Cabin interior | 256×96 | 1 | the healer-cabin wood family, its own look: candles, round table with cloth in the card-table spot, herbs and pinned cards on the wall, old chair; no potions, no hand picture |
| Cabin outside | fits a Forest scene | 2 states | a small cabin and door among the trees, a carved card or lantern by the door. **State 1: chimney smoke** (she will open). **State 2: no smoke** (away, cooldown). Drawn as a prop over one Forest scene (dev says which) |
| Cabin table | 34×21 | 1 | small round table with a cloth, for the scene |
| Zoom panel | 96×80 (or the size question 2 picks) | 1 | `tarot_zoom_cabin`: the dice zoom's frame idea, a reading cloth instead of felt |
| Panel backdrop | 116×96 | 1 | the cabin's plank floor, like the dice backdrops |
| Card faces | at most 63 high, about 36 wide | 62 (78 with court cards) | a 1 px frame, the number or rank in tiny pixels, no words. Majors: a picture each. Suits: the suit sign repeated by rank, one layout system, not 40 paintings |
| Card back | same | 1 | |
| Tiny cards | 10×20 | 62 (or 78) + back | the spread row in the panel; a major can be its main colour and one shape |
| Console icons | dev confirms the size | 62 (or 78) | beside each card's console line |
| Flip strip | 4 frames at card size | 1 | back, narrow back, edge, narrow blank front; code draws the face last |
| Deck pile | card size plus 2–3 px of depth | 1 | backs up, plus 2 shuffle frames (split, rejoined) |
| Table-top cards | about 4×6 | 1 | flat cards and a small pile on the scene table |

## Later (parked until the story is done)

- **Reading the future:** the module's future card as the next chapter's major. Show it only near its chapter, not for dozens of levels (from 50 to 89 every future card would be the Moon). With one rare reader, a story card becomes an event.
- **Rewrite the chapter omens** as pictures with no names (*"A crown falls in a tall house"*), never quoting an unrevealed verse line, spoken about the wizard rather than to him, with "god" avoided. The `summary` field stays off screen.
- **The module's chapter keys match STORY.md** (1, 10, 30, 50, 90, 110, 130, 140, 149, 150, 160, 190, 200) and its belief names match the faith plan. Fix: the caller maps *Lost* (X) to atheist, and passes the chapter he has really read, since VIII part II happens only on a death in the lynching and the module assumes it at 150.
- **Chapter card swap** to match the script: VII the Tower, VIII-I the Hanged Man, VIII-II Death, X the Star reversed, the World after XI.
- **Your touch on the face-down card** (faith): change it; a story card "will not turn", which foreshadows the final battle. Off in VII, X and XI.
- **Who she is:** does she know his name before he says it (careful: the stranger already "smiled as if he knew your name" in II, so this beat would blur her with the healer)? Does she know the hooded stranger (who watches from the Forest at 40 and 70)? Is she the seer's teacher, or the seer's opposite? To decide with the story.
- **Story beats:** the seer turns the World at XI; he tears the Hermit in X; she shuts her door after the lynching; the black museum shows his last card; story faces (the Star with the candle out, the Hermit with your face). Echo line after an erasure only.
- **Card games in the dice houses or taverns,** and the Tower games in the king's time (author's note, 2026-11-27).

## Gaps and contradictions found (report)

1. **Two cabins in the Forest.** The healer's cabin is your cabin, *never found again*; the reader's cabin is found and remembered. They must look different (see *The cabin*), and no text should let the player think the reader's cabin is the healer's.
2. **The staff after the lynching:** in STORY.md only VIII part II (*on death during the lynching*) has the seer carry the staff away, and XI needs it in Heidan. If he survives to 150 without falling, nothing takes the staff.
3. **"Seer" is used three ways in STORY.md** (the seers' red wax mark, the red-eyed sorceress who wrote the prophecy, the seer of Heidan); it reads as one person but never says so.
4. **Another card game is already planned:** `docs/ideas/extras.md` (1–6 playing cards against tavern NPCs, the `cardCombat()` stub) and `PROFESSIONS.md` (the tavern keeper hosts "later, the card game"). The reader's tarot does not replace it by itself; those lines stay until the author decides.
5. **The module's "78 cards" is 62.**
6. **Healer-cabin art in two folders:** `curanderobg_*` exists in `img/story/` and in `img/places/curandero/` (the live one, per MAP.md). The `img/story/` copies may be leftovers, like the removed `casadados.png` (dev question 5).
7. **The Town dice-house bug** (ROADMAP.md) no longer blocks tarot; it stays with the professions vendors as decided.

## Open questions (blocking today)

Asked one at a time, as options; the recommended option first.

1. **How a round is won.**
   - **Count the majors among the three cards** (Recommended: readable at a glance, keeps the three-card spread the reading will use later)
   - High card against her: each turns one, the higher wins
   - A fee for a reading, no win or loss (a gold sink only)
   - Type something
2. **The panel layout (a 63 px card is too big for three in a row).**
   - **One big card at a time, the three as tiny cards beside it** (Recommended: keeps the 63 px art and the existing 96×80 panel)
   - A wider panel with three big cards (new panel art)
   - Smaller cards, three in a row (about 22×36; the 63 px art goes unused)
   - Type something
3. **Deck size.**
   - **62 cards, as the module** (Recommended: suit faces are one layout system; court cards would add 16 portraits)
   - 78 with the court cards
   - 22 major only (cheapest, but the majors-count rule needs suits)
   - Type something
4. **How he finds the cabin.**
   - **Hidden until a rare Forest search finds it; then on the map, with a cooldown between visits** (Recommended: rare but not lost; finding her is a moment)
   - Always visible in its scene, visits limited only by the cooldown
   - It appears at random and can't be found again (like the healer's cabin; risks confusing the two)
   - Type something
5. **The reader.**
   - **An old woman** (Recommended: the classic card reader, reads at once to players)
   - An old man
   - Type something
