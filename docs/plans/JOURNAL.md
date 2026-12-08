# Journal style for the console

The console should read like an expedition chronicle, not a system log. The wizard's name now starts most lines ("Hazum sees a bag", "Hazum takes the bag and finds 568"). This plan keeps those messages as they are made today. One formatting step inside the existing `print()` then rewrites the lines it recognises into short journal entries. Every other line passes through unchanged.

Source: the author's console proposal (2026-12-06, dev-notes, now archived). Status: **approved 2026-12-08, ready for dev**. Nothing is built.

## How hard, how risky (the author's question)

- **Code risk: low.** It is one step at the top of `print()`, a pure function from one line to one line. The game systems that make messages are not touched. Simulations never print, so sims and balance tools are unaffected.
- **Writing effort: medium, and it grows.** Each pattern needs two to four journal variants written by hand. The first pass covers about a dozen patterns (below). More can be added one at a time.
- **Main risk: dropping the name.** A nameless line has to stay clear on its own (see "When the name goes", and Question 1).
- **Upkeep risk: patterns can break silently.** If someone rewords a message at its source, its rule stops matching. The line then shows the old way: nothing breaks, it just isn't a journal line any more. The dev counter (see "Unmatched lines") catches this.
- **Destructive: no.** A rule that fails to match leaves the line as it is today. A Settings switch (Question 4) can turn the whole layer off.

## Constraints

- **One line in, one line out.** The layer never holds a line back, never waits for the next one, never merges two lines and never reorders them.
- **No shared narrative state.** The layer doesn't remember earlier lines and doesn't read game state to decide wording. The only exception would be the one variable Question 1 asks about. Picking a variant at random is fine: it is not state.
- **Sequencing stays where it already is.** Some messages already know what came before them: "sees **another** bag" uses the previous event, and fight starts say "another battle". The layer keeps that word ("Another bag lies nearby"). It does not work it out itself.
- **Inside `print()`, first thing.** The rewrite happens before the reading-time count and before the divine-hold queue. Holds and reading time then see the final text. (The divine hold is existing behaviour, not new buffering.)
- **Messages are HTML.** A name-led line begins with the bold name, often inside a text-effect wrapper (Loot, Bad, Bless...). A rule matches the plain words after the name. It keeps the wrapper, the icons and the numbers exactly as they came.
- **The source messages stay working.** With the layer off, or with no rule matching, the console shows today's text.
- **The texts mode previews console lines.** Its preview should go through the same layer. Otherwise the author reviews text the player never sees.

## When the name goes and when it stays

The rule depends on the kind of message, never on the line before it.

**The name stays** on the heavy beats. Players are attached to a named wizard who can die, and these lines are where that attachment is built:
- falls, deaths, revives, losing hope, getting up alone
- quests taken, finished, dropped or given up
- belief level changes, the heart hardening, a heal refused
- the touches and other divine lines, and dreams
- entering a new zone, standing at the foot of the Tower
- unique finds: a relic, the prism, Medusa's shield, the crosier
- status effects that stop him: turned to stone, charmed, too cold to attack
- any line with another actor in the same sentence (an enemy, a caravan, a stranger, the healer, a boss)

**The name goes** on routine lines: walking, exploring, searching, seeing a container or object, opening loot, leaving a shrine, statue, rune or book, ordinary fight starts, and his own critical attacks.

**How a nameless line is written: no subject at all.** The thing becomes the subject, or there is no verb ("A forgotten bag yields 568", "The road goes on"). Bare-verb fragments like "Walks on." are left out. The console adds new lines at the top, old lines fall off the bottom, and Settings can hide whole kinds of lines. So the line the reader sees next to "Walks on." could be "The goblin attacks!", and the fragment would read as the goblin's. A line with no subject can't be misread that way. (This changes the author's "implicit subject" idea. Question 1 asks whether that's acceptable.)

**Other characters are always named.** No rewrite may leave a line where an enemy or other character could be read as the one acting.

**Pronouns.** Nameless lines avoid "he" and "his" too ("into the pack", not "into his pack"), for the same reason.

## First pass: patterns to transform

Each rule matches a stable piece of the message. It never matches the randomly picked verbs, because those lists change. Each rule gives two to four variants picked at random, so the console keeps the variety the random lists give today. A single fixed line per rule would make the console more repetitive than it is now, which costs engagement.

`[gold]`, `[faith]`, `[atk]` stand for the icons; `N` for the number the message already carries; `{x}` for a captured word.

| # | Today | Journal variants |
|---|---|---|
| 1 | Hazum sees a {bag/barrel/box/chest/pot} | A {x} lies by the road. / Something waits ahead: a {x}. |
| 2 | Hazum sees another {x} | Another {x} lies nearby. / And another {x}. |
| 3 | Hazum takes the bag and finds [gold]N | A forgotten bag yields [gold]N. / The bag holds [gold]N. |
| 4 | Hazum opens the chest and finds [gold]N | The chest gives up [gold]N. / Inside the chest: [gold]N. |
| 5 | Hazum breaks the {pot/barrel/box} and finds [gold]N | The {x} breaks: [gold]N inside. / Among the pieces of the {x}: [gold]N. |
| 6 | Hazum is searching... | A closer search begins... / The search goes on... |
| 7 | Hazum is exploring... | The land ahead is unknown... / New ground underfoot... |
| 8 | Hazum walks on... | The road goes on... / On, along the road... |
| 9 | Hazum sees something... | Something stirs ahead... / Something catches the eye... |
| 10 | Hazum leaves the shrine and continues the journey ([faith]N) | The shrine falls behind ([faith]N). / Back to the road ([faith]N). |
| 11 | Hazum leaves the statue and continues | The statue falls behind. / The statue is left to the wind. |
| 12 | Hazum leaves the {rune/book} and continues | The {x} stays where it lay. / The {x} is left behind. |
| 13 | Hazum takes the {artefact} and continues | The {x} goes into the pack. / One more {x} for the road. |
| 14 | Hazum finds an enemy! / has entered in a battle! / start a fight! (also "another") | An enemy blocks the way! / A fight! (Another fight! when the message says another) |
| 15 | Hazum performs a critic attack! ([atk]N) × M | A critical strike! ([atk]N) × M |

Boss and hydra fight starts keep the name: a boss is a heavy beat, and the boss is a second actor.

**Kept on purpose (no rule).** The lines listed under "The name stays", inn and camping lines, offerings, gaming house and dice lines, the pier, quest lines, and anything from STORY.md. A later pass can add inn and rest lines once the first pass has been played.

## Unmatched lines

- A line that matches no rule is printed exactly as it came.
- A rule whose captures don't fit (for example an icon is missing) also prints the line as it came. A half-rewritten line never shows.
- **Dev counter (DEV only).** It counts name-led lines that matched no rule, grouped by their first few words, and shows the count in the dev tools. That is the list for the next pass. It also shows when a source rewording has broken a rule. It is never saved and never shown to players.

## Engagement

- **For:** less name spam, more voice, and lines that are faster to read during long idle stretches. The random variants keep the console fresh.
- **Watch:** the name is part of the attachment to a mortal wizard. That is why the heavy beats keep it. If playtests show the wizard feels distant, more lines get their name back. This is a list change, not a rewrite.

## Not part of this plan (reported)

- `game.js` line ~101 (the unfinished boss fight): "struck down while **the god** looked away" breaks the 2026-11-25 decision on words for the divine. It should be "while you looked away".
- Grammar slips at the source, which the layer would carry along whenever it doesn't match (or is off). Fix them at the source, separately: "is entering to the" (zone entry), "has entered in a battle", "start a fight" (missing s), "performs a critic attack", "your heals work weaker on him" (taint).

## Open questions

1. Name memory: no memory, the name goes by message kind only, nameless lines have no subject (recommended) / a single last-subject variable inside the formatter so "Walks on." fragments are possible (breaks the no-state rule) / Type something.
2. Whose voice: an unnamed chronicler writing for you, third person, may say "you" (recommended, it matches STORY.md's "the scroll speaks to you") / the wizard's own diary, first person / Type something.
3. First-pass scope: the 15 patterns above, journey and fight only (recommended, small enough to play and judge) / also inn, rest and quest lines now / Type something.
4. Switch: "Journal style" in Settings > Text in the console, on by default (recommended, lets the author compare in play at no cost) / always on, no switch / Type something.

## Decisions

Author, 2026-12-08:
1. Name memory: none. The name goes by message kind; nameless lines have no subject.
2. Voice: an unnamed chronicler writing for you.
3. First pass: the 15 patterns, journey and fight lines only.
4. Switch: a "Journal style" option in Settings > Text, on by default.
