// Journal style for the console (docs/plans/JOURNAL.md): one pure step, one line in and one line out. It
// recognises a few name-led routine lines and says them like a chronicle; every other line comes out as it
// went in. No memory of earlier lines, no game state: the variants are picked at random.
// A rule matches the words after the bold name; the effect wrapper, icons and numbers are kept as they came.

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const OBJ = "bag|barrel|box|chest|pot";

// [pattern on the rest of the line, (match) => journal text]
const RULES = [
    [/^ sees an? (bag|barrel|box|chest|pot)$/, (m) => pick([`A ${m[1]} lies by the road.`, `Something waits ahead: a ${m[1]}.`])],
    [/^ sees another (bag|barrel|box|chest|pot)$/, (m) => pick([`Another ${m[1]} lies nearby.`, `And another ${m[1]}.`])],
    [/^ takes the bag and finds (.+)$/, (m) => pick([`A forgotten bag yields ${m[1]}.`, `The bag holds ${m[1]}.`])],
    [/^ opens the chest and finds (.+)$/, (m) => pick([`The chest gives up ${m[1]}.`, `Inside the chest: ${m[1]}.`])],
    [/^ breaks the (barrel|box|pot) and finds (.+)$/, (m) => pick([`The ${m[1]} breaks: ${m[2]} inside.`, `Among the pieces of the ${m[1]}: ${m[2]}.`])],
    [/^ is searching\.\.\.$/, () => pick(["A closer search begins...", "The search goes on..."])],
    [/^ is exploring\.\.\.$/, () => pick(["The land ahead is unknown...", "New ground underfoot..."])],
    [/^ walks on\.\.\.$/, () => pick(["The road goes on...", "On, along the road..."])],
    [/^ sees something\.\.\.$/, () => pick(["Something stirs ahead...", "Something catches the eye..."])],
    [/^ leaves the shrine and continues the journey (\(.*\))$/, (m) => pick([`The shrine falls behind ${m[1]}.`, `Back to the road ${m[1]}.`])],
    [/^ leaves the statue and continues$/, () => pick(["The statue falls behind.", "The statue is left to the wind."])],
    [/^ leaves the (rune|book) and continues$/, (m) => pick([`The ${m[1]} stays where it lay.`, `The ${m[1]} is left behind.`])],
    [/^ takes the (.+) and continues$/, (m) => pick([`The ${m[1]} goes into the pack.`, `One more ${m[1]} for the road.`])],
    [/^ (?:enters (a|another) battle|finds (a|another|an) enemy|starts (a|another) fight)!$/, (m) => ((m[1] || m[2] || m[3]) == "another")
        ? pick(["Another fight!", "Another enemy blocks the way!"]) : pick(["An enemy blocks the way!", "A fight!"])],
    // shrines and temples
    [/^ (?:finds|sees) an? (shrine|temple)$/, (m) => pick([`A ${m[1]} stands by the road.`, `A ${m[1]} rises ahead.`])],
    [/^ (?:finds|sees) the same shrine(?: again)?$/, () => pick(["The same shrine again.", "The shrine stands where it stood."])],
    [/^ (?:decides to come back to the shrine|returns to the shrine|wants to spend more time at the temple)$/, () => pick(["Back to the shrine.", "The shrine calls again."])],
    [/^ (?:finds|sees) (?:a|the same) (shrine|temple)(?: again)? and walks past it without a thought$/, (m) => pick([`The ${m[1]} is passed without a thought.`, `The ${m[1]} goes by unvisited.`])],
    [/^ (?:finds|sees) (?:a|the same) (shrine|temple)(?: again)? but does not go in, and walks on (\(.*\))$/, (m) => pick([`The ${m[1]} is passed by ${m[2]}.`, `No prayer at the ${m[1]} ${m[2]}.`])],
    // the road
    [/^ (?:has seen enough of this place|feels the call of the road|wants to see other lands)$/, () => pick(["The road calls.", "Time to see other lands."])],
    [/^ comes back from the pier$/, () => pick(["Back from the pier.", "The pier is left behind."])],
    [/^ (?:walks out on the pier|goes to the end of the pier|wants to see the water from the pier)$/, () => pick(["The pier reaches out over the water.", "The water calls from the end of the pier."])],
    // statues, runes and books
    [/^ finds an? ([^!]+) statue$/, (m) => pick([`A ${m[1]} statue stands ahead.`, `A ${m[1]} statue waits by the road.`])],
    [/^ wants to try to study the ([^!]+) statue again$/, (m) => pick([`The ${m[1]} statue draws a second look.`, `Back to the ${m[1]} statue.`])],
    [/^ finds (an? |another )(rune|book)$/, (m) => m[1] == "another " ? pick([`Another ${m[2]}.`, `And another ${m[2]} lies there.`]) : pick([`A ${m[2]} lies in the way.`, `A ${m[2]} waits to be read.`])],
    [/^ leaves the healer's hideaway$/, () => pick(["The healer's hideaway falls behind.", "The hideaway is left behind."])],
    // inns, camping and rest
    [/^ enters an inn$/, () => pick(["An inn offers shelter.", "The inn door stands open."])],
    [/^ (?:is still tired|wants to rest a little more|feels tired|wants to rest|is falling asleep)$/, () => pick(["Weariness sets in.", "A rest is due."])],
    [/^ *(?:feels good and continues his journey|goes on with his trip|wants to explore a little more|has the energy to go on)$/, () => pick(["Strength enough for the road.", "The road is still waiting."])],
    [/^ (?:looks for a safe place to rest|hides to rest|falls asleep)$/, () => pick(["A hidden corner for the night.", "Sleep comes under the open sky."])],
    [/^ (?:sleeps|recovers his strength|rests)( \(.*\))?$/, (m) => pick([`The night passes${m[1] || ""}.`, `A night's rest${m[1] || ""}.`])],
    [/^ cannot afford a bed, but gets a free drink$/, () => pick(["No gold for a bed, but a drink is offered.", "A free drink for the penniless."])],
    [/^ (?:feels totally renewed|feels well rested|feels full of energy|regains his health) (\(.*\))$/, (m) => pick([`Strength returns ${m[1]}.`, `A good rest ${m[1]}.`])],
    [/^ (?:feels slightly renewed|feels poorly rested|has a little more energy|regains some health) (\(.*\))$/, (m) => pick([`A little strength returns ${m[1]}.`, `A thin rest ${m[1]}.`])],
    [/^ couldn't rest well$/, () => pick(["Sleep does not come easily.", "A restless night."])],
    // the gaming house
    [/^ (?:finds a gaming house and enters|wants to try his luck at the dice|wants to gamble)$/, () => pick(["The dice house tempts.", "The dice are in the cup."])],
    [/^ (?:decides to come back to the gaming house|returns to the dice house|wants to spend more coins at the gaming house)$/, () => pick(["Back to the dice house.", "The dice call again."])],
    [/^ (?:stays for another round|asks for one more game|orders a drink and plays again)$/, () => pick(["Another round.", "One more game."])],
    [/^ exits the gaming house$/, () => pick(["Out of the gaming house.", "The dice house falls behind."])],
    // fights: his spells and heals (the fight-round lines)
    [/^ (?:cast|attacks with) (.+?)( \(.*)$/s, (m) => pick([`${m[1]} strikes${m[2]}`, `${m[1]} hits${m[2]}`])],
    [/^ (?:casts a healing spell and restores|casts minor healing|uses restoration) ?(\(.*\))$/, (m) => pick([`A healing light mends ${m[1]}.`, `Wounds close ${m[1]}.`])],
    // studying statues, runes and books (the guided quest wordings are quest lines and stay named)
    [/^ (?:finds powerful information in the statue|learns new mystical arts from the statue's inscriptions|feels the power of the statue)\. Increases the (<i>.*<\/i>)$/, (m) => pick([`The statue gives up its secret: ${m[1]} rises.`, `Power rises from the statue: ${m[1]} grows.`])],
    [/^ (?:tries to understand what is written in the statue|reads the glyphs at the base of the statue|observes the statue|interprets the shape of the figure and the material)$/, () => pick(["The glyphs at the statue's base are slowly read...", "The statue is studied in silence..."])],
    [/^ (?:does not find any pattern|cannot understand the glyphs on the statue|does not know the purpose of the statue)$/, () => pick(["The statue keeps its secret.", "The glyphs make no sense."])],
    [/^ hears something but nothing happens$/, () => pick(["Something is heard, but nothing happens.", "A sound from the stone, then silence."])],
    [/^ (?:finds useful information in the|learns new things from the|feels the power of knowledge in the) (rune|book|artefact) and increases the (<i>.*<\/i>)$/, (m) => pick([`The ${m[1]} teaches something new: ${m[2]} rises.`, `Knowledge from the ${m[1]}: ${m[2]} grows.`])],
    [/^ (?:tries to understand what is written in the|reads the glyphs in the|analyzes the information in the|continues reading the) (rune|book|artefact)$/, (m) => pick([`The ${m[1]} is studied slowly...`, `The ${m[1]} is read once more...`])],
    [/^ (?:does not find any pattern in the|cannot understand anything in the|does not understand the language in the) (rune|book|artefact)$/, (m) => pick([`The ${m[1]} keeps its secret.`, `The ${m[1]} makes no sense.`])],
    // shrine offerings and prayers
    [/^ offers (.+?) (to (?:revere|please|exalt|adore|venerate|idolize|cherish|honor) you)$/, (m) => `An offering of ${m[1]} ${m[2]}.`],
    [/^ *(?:concentrates on his prayer|prays for greatness|tries to please you|begs for your help) (\(.*\))$/, (m) => pick([`A prayer goes up ${m[1]}.`, `A quiet prayer ${m[1]}.`])],
    // the hunters' guild and the mysterious healer
    [/^ walks to the hunters' guild to report$/, () => pick(["The road leads to the hunters' guild.", "On to the hunters' guild to report."])],
    [/^ enters the hunters' guild$/, () => pick(["The hunters' guild door opens.", "Into the hunters' guild."])],
    [/^ hangs the trophy on the wall$/, () => pick(["A trophy goes up on the wall.", "One more trophy on the wall."])],
    [/^ awakens (confused|perplexed|perturbed)$/, (m) => pick([`A ${m[1]} waking.`, `Awake, and ${m[1]}.`])],
    [/^ is treated by a mysterious healer$/, () => pick(["A mysterious healer tends the wounds.", "Unknown hands tend the wounds."])],
    [/^ is fully recovered (\(.*\)) and the mysterious guy vanishes$/, (m) => pick([`Fully recovered ${m[1]}, and the mysterious healer is gone.`, `Healed ${m[1]}: the stranger has vanished.`])],
    // between regions and scenes
    [/^ sets out to leave the (.+), bound for the (.+)$/, (m) => pick([`The ${m[1]} is left behind, bound for the ${m[2]}.`, `Away from the ${m[1]}, toward the ${m[2]}.`])],
    [/^ has left the (.+) behind$/, (m) => pick([`The ${m[1]} lies behind.`, `The ${m[1]} is left far behind.`])],
    [/^ comes to (.+)$/, (m) => pick([`The way leads to ${m[1]}.`, `On to ${m[1]}.`])],
    [/^ performs a <b>critical strike!<\/b>(.*)$/s, (m) => `A <b>critical strike!</b>${m[1]}`],
];

// Name-led lines no rule matched (dev only, never saved): the list for the next pass, and the sign that a source
// rewording has broken a rule.
const misses = {};
function journalMisses() { return { ...misses }; }

const NAMED = /^((?:<span[^>]*>)*)<b>[^<]*<\/b>(.*?)((?:<\/span>)*)$/s;

function journalize(data) {
    const s = String(data);
    const m = NAMED.exec(s);
    if (!m) return data;
    for (const [re, make] of RULES) {
        const r = re.exec(m[2]);
        if (r) return m[1] + cap(make(r)) + m[3];
    }
    const key = m[2].replace(/<[^>]*>/g, "").trim().split(/\s+/).slice(0, 3).join(" ");
    misses[key] = (misses[key] || 0) + 1;
    return data;
}

export { journalize, journalMisses };
