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
