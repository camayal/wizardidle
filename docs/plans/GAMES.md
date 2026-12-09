# Games at the dice houses

Variety for the three dice houses (the City, the Town, the Desert tent): **three dice games**. *Six, five, four* stays, and this plan adds **Sevens** (six dice) and **Shut the box** (six tiles). The card games are abandoned and kept under *Parked*.

**The pattern stays the same as 6-5-4:** the wizard plays on his own and the player watches. It is a gold bet against the house's gambler, played on the event clock in short rounds, one console line per beat. The magnified zoom panel (96x80) shows the play and small sideways objects sit on the scene table. **No number here is final:** payouts, bonuses, the house weights and achievement counts all wait for a sim and playtests.

## Decisions

| Topic | Decision |
|---|---|
| How many games | **3 dice games at the dice houses: six-five-four, Sevens, Shut the box** (author, 2026-12-08) |
| New dice games | **Both: Sevens, played with 6 dice, and Shut the box, with 6 tiles** (author, 2026-12-08, question 1) |
| Card games | **Abandoned.** The tarot stays special: no separate playing-card deck, no Fifteen, no Brag (author, 2026-12-08, question 2). Their rules are kept under *Parked* |
| The tarot | **Stays a reading by the old woman in the Forest, not a game** (author, 2026-12-08) |
| Who plays | **The wizard plays on his own, the player watches**, as in 6-5-4 (author, 2026-12-08) |
| The old 1-6 card sprites | **Not used.** The card game against tavern NPCs (the empty `cardCombat()` stub) is not built; see *Parked* |
| Which house offers what | *Open (question 3).* Proposed: a menu and a favourite per house |
| A part for the player | *Open (question 4).* Proposed: watch-only first, a touch later |
| Belief in how he plays | *Open (question 5).* Proposed: yes, as flavour |
| Another round | *Open (question 6).* Proposed: same game after a win, a different one after a loss |

## The three games at a glance

| Game | Shape | What the eye reads |
|---|---|---|
| Six, five, four | build a ship, captain and crew (6, 5, 4), then the cargo | five dice, the cargo sum |
| **Sevens** | six dice, pair them into sevens (6+1, 5+2, 4+3), most sevens wins | dice pushed together in pairs |
| **Shut the box** | roll, shut the numbered tiles, fewest points left wins | a row of tiles going down |

Each one feels different: 6-5-4 is a sequence, Sevens is matching pairs, and Shut the box is clearing tiles.

## Sevens (new)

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

## Shut the box (new)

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

## Six, five, four (stays)

No rule change. It is listed here so that all three games share one picker, one stats scheme and the same achievements. *Today's bet and "another round" behaviour: see the dev question.*

## Belief at the table (proposal, question 5)

He plays the same rules, but his belief shows in the one choice each game gives him. A **devout or believing** wizard leaves things to fate: in Sevens he always rerolls for another seven, and in Shut the box he simply shuts the highest tiles. A **doubter** follows the plain rules above. An **atheist** counts: he keeps high loose dice whenever that is the better bet, and he picks the best tiles. It is flavour only, but the player can see it in how he plays. Whether one way wins more often is for the sim.

## Bet

- **The same bet as 6-5-4 today** for every game (the sizing is a dev question). He plays only with the gold the house asks for.
- **Extras that wait for the sim:** the Sevens and Shut the box bonuses. The sim checks each game's **wizard win rate** against 6-5-4's before any extra is set. Every game should feel about as fair as 6-5-4.

## Gamblers: one habit per house

The three gambler looks already exist (`jugon`, `jugon_poblado`, `jugon_desierto`). A **habit** per house gives each place its own character without new rules:

| House | Gambler's habit | In play |
|---|---|---|
| City | **Sharp** | best choices in Sevens and Shut the box |
| Town | **Careful** | in Sevens keeps high loose dice when level; in Shut the box sometimes takes the single high tile |
| Desert tent | **Bold** | in Sevens always rerolls everything |

## Which house offers which game (proposal, question 3)

| House | Games | Favourite | Why |
|---|---|---|---|
| City (red dice) | 6-5-4, Sevens, Shut the box | **6-5-4** | the big house has every table; the red dice and the old game are its sign |
| Town (wooden dice) | 6-5-4, Shut the box | **Shut the box** | a homely wooden tray for a homely house |
| Desert tent (bone dice) | 6-5-4, Sevens | **Sevens** | caravan traders: quick bone dice, six at a time |

6-5-4 is played in every house. The City offers all three games. The Town and the tent each add a different new game, which becomes their favourite, so a player meets every game only by visiting all three houses, and he remembers each house by its favourite.

**How the game is picked:**
1. **First game of a visit:** the house picks from its menu, favouring its favourite (the weights wait for playtests). The console says it at the door: *"The gambler rattles a cup of six dice. Sevens tonight."*
2. **Another round** (the author's earlier wish: he stays at the table instead of leaving and coming back): if he **won**, he keeps the same game. If he **lost**, he asks for a **different** game from the menu, *"for a change of luck."* In a two-game house, that means the other game. This tells a tiny story each visit, and over a long run each wizard shows a favourite game in his stats.

## Stats (dev adds these, dotted names)

Per wizard and per world, and hidden while zero (statsPages rule). **The names should line up with the dice stats that 6-5-4 already has** (dev question). If 6-5-4 already keeps totals such as `dice.played` and `dice.goldWon`, the new games add to them.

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
| `dice.streak` (max) | longest winning run over all dice games |
| `dice.house.<house>` | visits per house (city, poblado, desierto), if no such count exists yet |

## Achievements (drafts, each for the author's approval)

Counts are placeholders. Each achievement is marked lifetime (world stats) or one life (current wizard), per the 2026-11-17 decision. Three v1 placeholders already have icons and fit here.

| Draft | Trigger | Kind | Icon |
|---|---|---|---|
| **Sevens all round** | three sevens on the first roll | one life | new |
| **Seven by seven** | three sevens, N times | lifetime | new |
| **Shut the box** | shut every tile once | one life | new |
| **High roller** | win N dice games (any game) | lifetime | `logro_jugon` (*gambler*) |
| **Full cargo** | the highest cargo in 6-5-4 | one life | `logro_fullcarga` (*full cargo*) |
| **Loaded dice** | win N dice games in a row | one life | `logro_dadoscargados` (*loaded dice*) |
| **Every table** | win at all three games | one life | new |
| **Regular** | play in all three houses | lifetime | new |

## Dev needs

1. **One game picker** for the house: menu, favourite, another round (same game after a win, a different one after a loss). 6-5-4 becomes one entry among three.
2. **Sevens:** rules with an injectable random, pairing (the most sevens a roll allows), the last-roll keep choice for the wizard and the three gambler habits, the beats. **Six dice** where 6-5-4 has five: the scene table needs a **sixth tiny-die spot**, and the zoom panel shows **six big dice in two rows of three**, with each seven pushed together as a pair (or set to one side) so the sevens read at a glance. The big dice of each house (City d1-d6, `dice_big_poblado_*`, `dice_big_desierto_*`) are reused as they are.
3. **Shut the box:** rules with an injectable random (so a sim can test it), the wizard and gambler choice rules, the beats. The zoom panel shows the box (tile row) with the big dice below it. The scene table shows a tiny box lying sideways, like the tarot's dummy cards.
4. **Belief flavour** in the one choice of each game, if question 5 says yes.
5. **A sim:** each game's wizard win rate against 6-5-4's, before any bonus or weight is set (tools/, like the faith and gold playtests).
6. **Stats** above; **achievements** go to the author first.

**Question for dev** (paste as is):
> For docs/plans/GAMES.md: (1) How is the 6-5-4 bet sized, and does the wizard already stay for "another round" at the table? (2) Which `dice.*` stat names does 6-5-4 write today? (3) Can the zoom panel and the scene table take six dice (Sevens) and other sprites per beat (a tile box), or are they fixed to five dice? (4) Does a touch at the dice table do anything today? (5) Is `cardCombat()` still in combat.js? The card games are abandoned, so can it go?

## Artist needs

**Measurements:** zoom panel 96x80, cloth about 86x70 (measure on `img/places/dice/dice_zoom_poblado.png`). The scene table is 34x21. The big dice are 20x20 per house (red City d1-d6, wooden `dice_big_poblado_*`, bone `dice_big_desierto_*`).

**Order of work:** options first for the author in the art console: the box with one tile open and one shut, in two or three looks. Then the rest.

| What | Size | Count | Notes |
|---|---|---|---|
| Shut-the-box box | fits the cloth with the big dice below | 1 (+ house tints if cheap) | a wooden tray with six tiles numbered 1 to 6 |
| Box tiles | to fit the box | 2 states x 6 | open (number up) and shut (flipped down) |
| Tiny box on the table | about 8x5, sideways | 1 | for the 34x21 scene table |
| Sevens | none new | 0 | the six big dice and the tiny dice of each house are reused. Only if dev finds the pairs hard to read: a faint mark under a paired seven on the cloth (1 sprite), checked in the art console first |
| Zoom panel | 96x80 | 0 | the existing `dice_zoom_<style>` felt should do for the box |

**Sound (for the musician, later):** a tile clack for Shut the box, and maybe a cup of six dice for Sevens. They go in SOUNDS.md when dev builds the games.

## Later (not in this plan)

- **Your touch at the table** (faith): reroll one die, or expose a gambler who cheats. It would give the player a part (see question 4). The tarot plan names the touch on a face-down card as its first thing to bring back, so the two could share one idea.
- **The Tower games in the king's time** (author, 2026-11-27): the magic entity that plays games in the Tower could be the one table offering all three games, perhaps with one of its own.
- **Professions:** the Ring of luck's free reroll (PROFESSIONS.md) fits every dice game.

## Story gaps and contradictions found

1. **The Desert's gambler** still stands in for the tent keeper (dev-notes). If she gets her own sprite, does she run the dice table, or does a caravan gambler?
2. **Two "sevens" ideas:** this plan's Sevens is a pairing game with six dice, not the old over-or-under-7 bet. If the console ever names the game, the help page should say how it is played, so nobody expects the betting game.
3. **The old 1-6 card sprites and `cardCombat()`** came from a card game the author confirmed in 2026-11. It is now abandoned. docs/ideas/extras.md and PROFESSIONS.md (the tavern keeper) point to *Parked*, so the idea is not proposed again by mistake.

## Parked: the card games (abandoned 2026-12-08)

The author abandoned the card games so the tarot stays special. They are kept here, not deleted. Their art, stats and achievements are dropped.

**The deck:** a plain tavern deck, cards 1 to 6, four copies of each (24 cards), no suits, shuffled for each game. It would have needed 6 faces and a back per house; the old 1-6 cards in `townactions.gif` (D.E. Gervais) were the starting point. The tarot cards (24x41) are too big for a hand on the zoom cloth.

**Fifteen** (after the old French *quinze*, the ancestor of twenty-one):
- The wizard draws first, one card per beat, and **stands** at his **stand line**. Over 15, he **busts** and loses.
- If he stands, the gambler draws to **his own fixed stand line**, as a croupier's. If he does not have one, the house wins too often to be fun to watch. Over 15, the wizard wins.
- **Closer to 15 wins.** Equal: the bet comes back. **Exactly 15** is announced.
- Beats: *"Fifteen. He draws a 5... a 4... a 3. Twelve: he stands."* *"The gambler draws a 6 and a 6, then a 4. Sixteen: over."*

**Brag** (after the old British three-card game, a descendant of primero):
- Hands, best first: **Prial** (three the same; 6-6-6 best) > **Run** (three in a row; 4-5-6 best) > **Pair** > **High card**. Equal: the bet comes back.
- Beats: (1) deal three each, the gambler's face down; (2) the wizard swaps one card; (3) the gambler swaps one; (4) the wizard **raises** or checks, and the gambler **calls** or **folds** (a fold gives the wizard the bet with the hands unseen); (5) showdown.
- The wizard keeps a prial, run or pair, otherwise swaps his lowest card. He raises with a pair or better and sometimes **bluffs**. The gambler calls with a pair or better, shaded by his house's habit.

## Open questions

1. ~~**The new dice game.**~~ **Decided:** both, Sevens with 6 dice and Shut the box with 6 tiles (author, 2026-12-08; see Decisions).
2. ~~**The card deck.**~~ **Decided:** no card games; the tarot stays special (author, 2026-12-08; see *Parked*).
3. **Which house offers which game.** (a) *Recommended:* **6-5-4 everywhere; the City has all three (favourite 6-5-4), the Town adds Shut the box, the tent adds Sevens** (each new game is its house's favourite): each house has its own character. (b) Every house offers all three games, with a different favourite each. (c) Swap them: Sevens in the Town, Shut the box in the tent. (d) Type something.
4. **A part for the player.** (a) *Recommended:* **watch-only now, your touch at the table later**: ship the games first, then add the hook together with the tarot touch. (b) Add your touch (reroll one die) with the games. (c) Watch-only for good. (d) Type something.
5. **Belief in how he plays** (the keep choice in Sevens, the tile choice in Shut the box). (a) *Recommended:* **yes**: it costs little and the player sees his belief at the table. (b) No, one rule for every wizard. (c) Type something.
6. **Another round.** (a) *Recommended:* **same game after a win, a different game after a loss**: a tiny story each visit. (b) The house picks again every round. (c) Always the same game for the whole visit. (d) Type something.
