# Games at the dice houses

Variety for the three dice houses (the City, the Town, the Desert tent): **three dice games and two card games**. *Six, five, four* stays. This plan adds **two dice games (Sevens, with six dice, and Shut the box)** and **two small card games (Fifteen and Brag)**, played with a plain tavern deck of cards numbered 1 to 6.

**The pattern stays the same as 6-5-4:** the wizard plays on his own and the player watches. It is a gold bet against the house's gambler, played on the event clock in short rounds, one console line per beat. The magnified zoom panel (96x80) shows the play and small sideways objects sit on the scene table. **No number here is final:** stand lines, payouts, the raise, the house weights and achievement counts all wait for a sim and playtests.

## Decisions

| Topic | Decision |
|---|---|
| How many games | **3 dice + 2 card games at the dice houses** (author, 2026-12-08: first 2 + 2, then both new dice games kept) |
| The tarot | **Stays a reading by the old woman in the Forest, not a game** (author, 2026-12-08). Whether the card games borrow its deck is question 2 |
| Who plays | **The wizard plays on his own, the player watches**, as in 6-5-4 (author, 2026-12-08) |
| The old card-game idea | **Replaced by this plan.** The 1-6 tavern cards from the old sprite sheet are kept. The game moves from the tavern keeper to the gambler at the dice house. The empty `cardCombat()` stub in combat.js is not where these games go: they are minigames like 6-5-4 |
| New dice games | **Both: Sevens, played with 6 dice, and Shut the box, with 6 tiles** (author, 2026-12-08, question 1) |
| Card deck | *Open (question 2).* Proposed: a separate tavern deck, cards 1 to 6, no suits |
| Which house offers what | *Open (question 3).* Proposed: a menu per house |
| A part for the player | *Open (question 4).* Proposed: watch-only first, a touch later |

## The five games at a glance

| Game | Kind | Shape | What the eye reads |
|---|---|---|---|
| Six, five, four | dice | build a ship, captain and crew (6, 5, 4), then the cargo | five dice, the cargo sum |
| **Sevens** | dice | six dice, pair them into sevens (6+1, 5+2, 4+3), most sevens wins | dice pushed together in pairs |
| **Shut the box** | dice | roll, shut the numbered tiles, fewest points left wins | a row of tiles going down |
| **Fifteen** | cards | draw towards 15 without going over | a row of cards and a sum |
| **Brag** | cards | three cards each, one swap, a raise, the best hand wins | two hands of three |

Each one feels different. 6-5-4 is a sequence, Sevens is matching pairs, Shut the box is clearing tiles, Fifteen is push-your-luck, and Brag is a bluff.

## Sevens (dice, new)

The author's "sevens" from the 2026-11-21 notes, played with **six dice** (author, 2026-12-08).

**Rules:**
- Each player rolls **six dice**, the wizard first, then the gambler, with **up to three rolls** each.
- Any two dice that **add up to 7** (6+1, 5+2, 4+3) are pushed together as **a seven** and set aside. Sevens are never lost.
- He rerolls the **loose dice** (the ones not in a seven). Three sevens end his turn at once.
- **The most sevens wins.** If both have the same number of sevens, the **higher sum of loose dice** wins. Still equal: the bet comes back.
- **Three sevens on the first roll** ("sevens all round") wins at once, with a bonus. The size of the bonus waits for the sim.

**The one choice:** before his **last roll**, he decides whether to reroll every loose die or to **keep his high loose dice** (5s and 6s) for the tie-break. The wizard rolls first and has no score to beat, so his rule is simple: with two sevens and high loose dice he keeps them, otherwise he rerolls. The gambler plays second and knows the target, so his choice follows his habit (see *Gamblers*).

**Beats** (up to three rolls per player): one beat per roll, then a result beat.
- *"Sevens. He rolls 6, 1, 3, 3, 5, 2: two sevens already."*
- *"He rolls the last two: 4 and 4. Two sevens, eight loose."*
- *"The gambler finds a 4 and a 3 on his last roll. Two sevens, but only five loose. The wizard takes the bet."*
- *"Three sevens on the first roll!"*

**Gambler AI:** the pairing is fixed (the most sevens a roll allows), so the gambler only decides on the last roll whether to keep high loose dice. The careful one keeps them whenever he is level on sevens. The bold one always rerolls everything, hoping for another seven. The sharp one picks whichever gives him the better odds against the wizard's score.

## Shut the box (dice, new)

The author named it in the 2026-11-21 notes (dev-notes: "other games: shut the box, sevens").

**Rules (short version, 6 tiles):**
- A box with six tiles, **1 to 6**, all open. Each player plays his own box, the wizard first, then the gambler.
- He rolls **two dice** while his open tiles add up to more than 6. After that he rolls **one die**.
- He shuts open tiles that **add up to the roll** (one tile, or several).
- When no open tiles can make the roll, his turn ends. **His score is the sum of the tiles still open.**
- **Lower score wins.** Equal scores: the bet comes back.
- **Shutting every tile** ("shut the box") wins at once, with a bonus. The size of the bonus waits for the sim.

**Beats** (about 3 to 5 rolls per player): one beat per roll, then a result beat.
- *"He rolls a 4 and a 3 and shuts the 6 and the 1."*
- *"He rolls a 6 and a 5. Nothing open makes 11: he stops with 8 left."*
- *"The gambler rolls an 11: the 6 and the 5 go down."*
- *"The gambler stops with 3 left. The house takes the bet."*
- *"He shuts the last tile. The box is shut!"*

**The wizard's choice:** shut the **fewest tiles**. If two options use the same number of tiles, shut the **highest** ones. The console line names the tiles, so the choice is easy to follow.

**Gambler AI:** the same rule, with one twist per house (see *Gamblers*). The sharp City gambler plays the best choice. A plainer one sometimes shuts the single high tile when a pair would have been better.

## Fifteen (cards, new)

After the old French *quinze*, the ancestor of twenty-one, which fits the medieval tone.

**The deck:** the tavern deck, cards 1 to 6, four copies of each (24 cards), shuffled for each game.

**Rules:**
- The wizard draws first, one card per beat, and **stands** when his total reaches his **stand line**. If he goes **over 15**, he **busts** and loses at once.
- If he stands, the gambler draws until he reaches **his own fixed stand line**, the same every game, as a croupier's. If the gambler goes over 15, the wizard wins.
- **Closer to 15 wins.** Equal totals: the bet comes back. **Exactly 15** is announced (a stat; a bonus only if the sim says the game needs one).

**Why the gambler has a fixed line:** if he drew until he beat the wizard's total, the house would win most games, and a wizard who mostly loses is no fun to watch. A fixed line is readable and easy to measure.

**The wizard's stand line depends on his belief:** a devout or believing wizard leaves more to fate and draws one card more, a doubter is careful, and an atheist counts the cards. This is only flavour that the player can see in how he plays. The lines wait for the sim.

**Beats** (about 3 to 5 cards each):
- *"Fifteen. He draws a 5... a 4... a 3. Twelve: he stands."*
- *"The gambler draws a 6 and a 6, then a 4. Sixteen: over."*
- *"Fifteen on the nose."*

## Brag (cards, new)

After the old British three-card game (a descendant of primero). It plays as a small bluff in five beats.

**Hands, best first:** **Prial** (three the same; 6-6-6 is the best hand) > **Run** (three in a row; 4-5-6 is the best run, 1-2-3 the lowest) > **Pair** (higher pair, then the odd card) > **High card**. With no suits there are no flushes. Equal hands: the bet comes back.

**Beats:**
1. **Deal:** three cards each. His cards lie face up on the panel, the gambler's face down. *"Brag. Three cards each."*
2. **His swap:** he may swap one card for the top of the deck. *"He throws away a 2 and draws a 5."*
3. **Gambler's swap:** shown as a back changing (the face stays hidden). *"The gambler swaps one card."*
4. **The raise:** the wizard **raises** (the bet grows, by an amount that waits for the sim) or **checks**. If he raises, the gambler **calls** or **folds**. A fold ends the game: the wizard wins the original bet and the hands are not shown. *"He raises. The gambler thinks... and folds."*
5. **Showdown:** both hands face up. *"A pair of fours against a run. The house wins."*

**The wizard's play:**
- **Swap:** keep a prial, run or pair. Otherwise swap the lowest card, unless two cards are one step from a run.
- **Raise:** with a pair or better. Sometimes he raises on nothing (a **bluff**). Bolder wizards bluff more often, using the same belief flavour as in Fifteen.

**Gambler AI:** he calls with a pair or better. Each house's gambler has a habit (see below).

## Six, five, four (stays)

No rule change. It is listed here so that all five games share one picker, one stats scheme and the same achievements. *Today's bet and "another round" behaviour: see the dev question.*

## Bet

- **The same bet as 6-5-4 today** for every game (the sizing is a dev question). He plays only with the gold the house asks for.
- **Extras that wait for the sim:** the Sevens and Shut the box bonuses, the Brag raise, and maybe an exact-15 bonus. The sim checks each game's **wizard win rate** against 6-5-4's before any extra is set. Every game should feel about as fair as 6-5-4.

## Gamblers: one habit per house

The three gambler looks already exist (`jugon`, `jugon_poblado`, `jugon_desierto`). A **habit** per house gives each place its own character without new rules:

| House | Gambler's habit | In play |
|---|---|---|
| City | **Sharp** | best choices in Sevens and Shut the box; calls a Brag raise a little more readily |
| Town | **Careful** | in Sevens keeps high loose dice when level; in Fifteen stands lower; in Brag folds more often to a raise |
| Desert tent | **Bold** | in Sevens always rerolls; in Fifteen stands higher; in Brag calls almost anything |

## Which house offers which game

Each house has its own **menu** and a **favourite**, so that the houses feel different and a player can come to know them:

| House | Dice | Cards | Favourite | Why |
|---|---|---|---|---|
| City (red dice) | 6-5-4, Sevens, Shut the box | Fifteen, Brag | **Brag** | the big house, the sharp crowd, the bluff |
| Town (wooden dice) | 6-5-4, Shut the box | Fifteen | **Shut the box** | a homely table game |
| Desert tent (bone dice) | 6-5-4, Sevens | Brag | **Sevens** | caravan traders: quick bone dice, a bluff at night |

**Menus with 3 dice + 2 card games:** only the City offers all five. The Town and the tent each offer three, at least one dice game and one card game, and **each of those two lacks a different dice game and a different card game**. 6-5-4 stays in every house as the common game. A player who has seen all three houses has met every game, and each house is remembered by its favourite.

**How the game is picked:**
1. **First game of a visit:** the house picks from its menu, favouring its favourite (the weights wait for playtests). The console says it at the door: *"The gambler shuffles a deck. Brag tonight."*
2. **Another round** (the author's earlier wish: he stays at the table instead of leaving and coming back): if he **won**, he keeps the same game. If he **lost**, he asks for a **different** game from the menu, *"for a change of luck."* This tells a tiny story each visit, and over a long run each wizard shows a favourite game in his stats.

## Stats (dev adds these, dotted names)

Per wizard and per world, and hidden while zero (statsPages rule). **The names should line up with the dice stats that 6-5-4 already has** (dev question). If 6-5-4 already keeps totals such as `dice.played` and `dice.goldWon`, the new dice game adds to them, and the card games get the same totals under `cards.*`.

| Stat | Counts |
|---|---|
| `dice.sevens.played`, `.won`, `.lost`, `.tied` | Sevens games |
| `dice.sevens.all` | three sevens (any roll) |
| `dice.sevens.allFirst` | three sevens on the first roll |
| `dice.sevens.none` | games he ended with no seven |
| `dice.sevens.kept` | times he kept high loose dice on the last roll, and `dice.sevens.keptWon` when that won |
| `dice.box.played`, `.won`, `.lost`, `.tied` | Shut the box games |
| `dice.box.shut` | times he shut every tile |
| `dice.box.best` (min) | his lowest score left |
| `cards.played`, `.won`, `.lost`, `.tied` | all card games |
| `cards.goldWon`, `cards.goldLost` | gold over all card games |
| `cards.fifteen.played`, `.won`, `.lost`, `.tied` | Fifteen games |
| `cards.fifteen.exact`, `cards.fifteen.bust` | totals of exactly 15 / over 15 |
| `cards.brag.played`, `.won`, `.lost`, `.tied` | Brag games |
| `cards.brag.prial`, `cards.brag.run` | his prials and runs |
| `cards.brag.raised`, `cards.brag.folded` | his raises / gambler folds to them |
| `cards.brag.bluffWon` | the gambler folded while the wizard held only a high card |
| `dice.streak`, `cards.streak` (max) | longest winning run |
| `dice.house.<house>` | visits per house (city, poblado, desierto), if no such count exists yet |

## Achievements (drafts, each for the author's approval)

Counts are placeholders. Each achievement is marked lifetime (world stats) or one life (current wizard), per the 2026-11-17 decision. Three v1 placeholders already have icons and fit here.

| Draft | Trigger | Kind | Icon |
|---|---|---|---|
| **Sevens all round** | three sevens on the first roll | one life | new |
| **Seven by seven** | three sevens, N times | lifetime | new |
| **Shut the box** | shut every tile once | one life | new |
| **High roller** | win N dice games (any dice game) | lifetime | `logro_jugon` (*gambler*) |
| **Card sharp** | win N card games | lifetime | new |
| **Fifteen on the nose** | exactly 15, N times | lifetime | new |
| **Prial of sixes** | 6-6-6 in Brag | one life | new |
| **Bold as brass** | the gambler folds to a bluff, N times | lifetime | new |
| **Full cargo** | the highest cargo in 6-5-4 | one life | `logro_fullcarga` (*full cargo*) |
| **Loaded dice** | win N dice games in a row | one life | `logro_dadoscargados` (*loaded dice*) |
| **Every table** | win at all five games | one life | new |
| **Regular** | play in all three houses | lifetime | new |

## Dev needs

1. **One game picker** for the house: menu, favourite, another round (same game after a win, a different one after a loss). 6-5-4 becomes one entry among five.
2. **Sevens:** rules with an injectable random, pairing (the most sevens a roll allows), the last-roll keep choice for the wizard and the three gambler habits, the beats. **Six dice** where 6-5-4 has five: the scene table needs a **sixth tiny-die spot**, and the zoom panel shows **six big dice in two rows of three**, with each seven pushed together as a pair (or set to one side) so the sevens read at a glance. The big dice of each house (City d1-d6, `dice_big_poblado_*`, `dice_big_desierto_*`) are reused as they are.
3. **Shut the box:** rules with an injectable random (so a sim can test it), the wizard and gambler choice rules, the beats.
4. **A tavern deck module:** a shuffled 24-card deck (1 to 6, four copies each), with draw and deal. It is separate from data/tarot.js.
5. **Fifteen and Brag:** rules, the stand lines (belief flavour and house habit), Brag's swap, raise and bluff, the beats.
6. **Zoom panel:** draw the game's pieces on the cloth: six big dice in pairs (Sevens), the tile row with two big dice (Shut the box), two rows of cards, gambler on top and wizard at the bottom, with the deck pile (cards). Tarot already lays cards on a panel, so that part may be reusable.
7. **Scene table:** six tiny dice for Sevens, and small sideways objects for the other games (a tiny box; a few tiny cards and a pile), like the tarot's dummy cards.
8. **A sim:** each game's wizard win rate against 6-5-4's, before any bonus, raise or weight is set (tools/, like the faith and gold playtests).
9. **Stats** above; **achievements** go to the author first.
10. **Docs:** the 1-6 card entry in docs/ideas/extras.md points here; PROFESSIONS.md's tavern keeper no longer hosts a card game.

**Question for dev** (paste as is):
> For docs/plans/GAMES.md: (1) How is the 6-5-4 bet sized, and does the wizard already stay for "another round" at the table? (2) Which `dice.*` stat names does 6-5-4 write today? (3) Can the zoom panel and the scene table take six dice (Sevens) and other sprites per beat (tiles, cards), or are they fixed to five dice? (4) Does a touch at the dice table do anything today? (5) Is `cardCombat()` still in combat.js, and can it go?

## Artist needs

**Measurements:** zoom panel 96x80, cloth about 86x70 (measure on `img/places/dice/dice_zoom_poblado.png`). The scene table is 34x21. The big dice are 20x20 per house (red City d1-d6, wooden `dice_big_poblado_*`, bone `dice_big_desierto_*`). The tarot's dummy table card is 6x4 lying sideways.

**Card size (the artist decides):** **five cards side by side must fit across the cloth, in two rows** (gambler and wizard), with room for a deck pile. Report the size so dev follows it. The tarot cards (24x41) are too big for this: only three fit across, so a whole hand would not show.

**Order of work:** options first for the author in the art console: one card face (the 5) and one back, in two or three looks, and the box with one tile open and one shut. Then the rest.

| What | Size | Count | Notes |
|---|---|---|---|
| Tavern card faces | artist's size (5 across the cloth) | 6 | 1 to 6, pips, no words. Look at the old 1-6 cards in `townactions.gif` (D.E. Gervais) first and say whether they can be reused or redrawn |
| Card backs | same | 3 | one per house, matching its dice: red (City), wood brown (Town), bone/sand (Desert) |
| Shut-the-box box | fits the cloth with the big dice below | 1 (+ house tints if cheap) | a wooden tray with six tiles numbered 1 to 6 |
| Box tiles | to fit the box | 2 states x 6 | open (number up) and shut (flipped down) |
| Tiny box on the table | about 8x5, sideways | 1 | for the 34x21 scene table |
| Tiny table cards | 6x4 sideways | 3 | the tarot dummy recoloured with each house's back, a few laid flat and a small pile |
| Sevens | none new | 0 | the six big dice and the tiny dice of each house are reused. Only if dev finds the pairs hard to read: a faint mark under a paired seven on the cloth (1 sprite), checked in the art console first |
| Zoom panel | 96x80 | 0 | the existing `dice_zoom_<style>` felt should do for cards and the box. Change it only if the cards don't read on it |

**Sound (for the musician, later):** a shuffle, a card laid down, a tile clack. They go in SOUNDS.md when dev builds the games.

## Later (not in this plan)

- **Your touch at the table** (faith): reroll one die, turn the gambler's top card, or expose a gambler who cheats. It would give the player a part (see question 4). The tarot plan names the touch on a face-down card as its first thing to bring back, so the two could share one idea.
- **The Tower games in the king's time** (author, 2026-11-27): the magic entity that plays games in the Tower could be the one table offering all five games, perhaps with one of its own.
- **Professions:** the Ring of luck's free reroll (PROFESSIONS.md) could also give a free swap in Brag.

## Story gaps and contradictions found

1. **The sign says dice.** The author wants each house marked with a poster (art-notes). Now that cards are played there too, the poster could show dice and a card, or the houses could be called **gaming houses** in the console texts.
2. **The tavern keeper's card game** (PROFESSIONS.md, section 6) contradicted this plan, so it now points here.
3. **The Desert's gambler** still stands in for the tent keeper (dev-notes). If she gets her own sprite, who deals the cards in the tent: she or a caravan gambler?
4. **Two "sevens" ideas:** this plan's Sevens is a pairing game with six dice, not the old over-or-under-7 bet. If the console ever names the game, the help page should say how it is played, so nobody expects the betting game.

## Open questions

1. ~~**The new dice game.**~~ **Decided:** both, Sevens with 6 dice and Shut the box with 6 tiles (author, 2026-12-08; see Decisions).
2. **The card deck.** (a) *Recommended:* **a separate tavern deck, 1 to 6, no suits**: 6 faces and 3 backs to draw, the old sprite confirms the idea, and the tarot keeps its mystery. (b) The tarot's minor arcana 1 to 6: the art exists, but the cards are too big for a hand on the cloth. (c) A 1-6 deck with four suits, which brings back flushes in Brag: 24 faces. (d) Type something.
3. **Which house offers which game.** (a) *Recommended:* **a menu and a favourite per house** (table above): each house has its own character. (b) Every house offers all five games. (c) One game per house plus 6-5-4 everywhere. (d) Type something.
4. **A part for the player.** (a) *Recommended:* **watch-only now, your touch at the table later**: ship the games first, then add the hook together with the tarot touch. (b) Add your touch with the games. (c) Watch-only for good. (d) Type something.
5. **Belief flavour in how he plays** (stand line, bluffing). (a) *Recommended:* **yes**: it costs little and the player sees his belief at the table. (b) No, one rule for every wizard. (c) Type something.
6. **Another round.** (a) *Recommended:* **same game after a win, a different game after a loss**: a tiny story each visit. (b) The house picks again every round. (c) Type something.
