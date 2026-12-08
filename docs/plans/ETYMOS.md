# Etymos: the broken prison, six fragments and a secret bestiary

Plan by the thinker, 2026-12-08, from the author's notes of 2026-11-19 (thinker notes), 2026-11-21 and 2026-11-22 (art notes) and the quest trophy rules of 2026-11-24 (dev notes). Dev and artist wait for the author's OK on this plan before building or drawing anything.

## The idea in one paragraph

Etymos, the void elemental boss, is not one creature. The first time a wizard destroys him, his shell cracks and six elemental fragments burst out into the world. Etymos is gone from then on; the fragments take his place as rare-strength minibosses. Each fragment kill earns its own achievement and killing all six earns a very rare one. The fragments live in a secret section of the bestiary that does not exist until the break. If the wizard was hunting Etymos for the guild, he brings back no trophy: he goes back to the guild and tells them what he let loose.

The author's line, to use in the game (where it goes is open question 4):

> The boss was never one being. It was a prison containing six elemental fragments. Defeating it releases them back into the world.

## Why it is good for engagement

- **A victory with a cost.** Most kills only take something away. This one adds six new things to the world, caused by the wizard. That is a story beat, not just a number going up.
- **A hunt across the map.** Six named targets, a bestiary page with empty slots and a tier ladder of achievements give the player a reason to keep watching. The empty slots work like a collection log.
- **A secret that shows itself.** The bestiary section appears only after the break, so finding it is a surprise in itself.
- **It closes a loop and opens one.** The guild report closes the Etymos hunt, and the fragment hunts open the next one.

## Already decided (from the author's notes, not asked again)

| Date | Decision |
|---|---|
| 2026-11-19 | Six minibosses replace Etymos after he is killed; one achievement per fragment, plus a very rare one for killing all six at least once; they live in a secret bestiary section. |
| 2026-11-21 | Once Etymos is destroyed for the first time he is **out of the game** and the fragments replace him. The fragments have **rare-level strength**, not boss-level. |
| 2026-11-22 | The la_esencia scenes stay **as they are**. This supersedes the 2026-11-21 idea of removing the regular la_esencia enemies that look like Etymos (contradiction resolved toward the newer note; the fragments still have to read as different, see Art). |
| 2026-11-22 | The miniboss sprites come from **the second row of the elemental atlas** (Etymos broken, not whole), in ../wizardidle-old-ideas/unorganzed_sprites/etymos/. |
| 2026-11-22 | The destruction is animated, following the step-by-step concept in the same folder. |
| 2026-11-22 | Of the atlas's two purples and two greens, only **arcane** and **toxic (poison)** count; the plant/nature green is ignored. |
| 2026-11-24 | **Etymos hunt: the quest is given, but there is no trophy.** He returns to the guild to report what happened. Fragment hunts may be offered later. |
| 2026-11-17 | Achievements belong to the player, saved per world, and each is either **lifetime** (world stats) or **one life** (the current wizard). Every achievement below is tagged. |

## Proposal (drafts for the open questions)

### 1. Why Etymos breaks into six

Draft (open question 3): long ago the **Tower's mages** (Midas's Tower, where a hundred deities are worshipped) caught six wild elements that were ravaging the land and **sealed them in one void shell**: Etymos. The shell wanders la_esencia, half aware, and fights whoever comes near. The wizard kills it, as he kills everything, and only then learns what it was. The fragments are free, and some of the harm is his.

This fits the story as it stands: it gives Chapter V (Repentance, guilt for the harm he did) one more thing to regret, and it makes the Tower an institution that hides its dangers (it hid the prophecy too). **Etymos and his makers are never called deities** (see Narrative flags).

### 2. The six fragments

The original list: **air, fire, poison, water, ice, gold.** The atlas also has arcane purple. How many and which is open question 1. Each fragment gets a short name and a home (open question 5). Draft homes, by element:

| Fragment | Draft home region | Why |
|---|---|---|
| Air | the Tower slopes or the mountain chain | wind, height |
| Fire | the desert | heat (dev to confirm no fire boss already holds the desert) |
| Poison (toxic) | the swamp | venom, rot |
| Water | the beach (la_playa) | the sea |
| Ice | the Tundra | cold; the Rainbow and spectra are there too (see flags) |
| Gold | the City | wealth, Midas's coin (see flags) |
| (Arcane, if seven or swapped in) | la_esencia, where the shell stood | the void it came from |

### 3. Where and how often

- Strength: rare-level (decided).
- Frequency: in words only, no numbers until a playtest. Draft: about as often as other rares in the same zone; a fragment can be met again after it is killed (open question 6).
- Entrance: regular elementals already arrive by their element; the fragments reuse that entrance in their colour. No new entrance art.

### 4. Attacks

Draft (open question 7): rares move by code plus an effect, like regular enemies, with **one existing spell of their school** each (fire spell for fire, ice for ice and so on). No new attack strips in the first build. If the author wants more later: one signature attack strip per fragment.

### 5. Sprites and the destruction animation (what the artist draws)

- **Six (or seven) fragment sprites** from the atlas's second row, cleaned to the game's rare-enemy size (dev confirms the size, see the dev question). Translucent like Etymos (the ghost-like rule in docs/ideas/extras.md). They must read as **broken pieces of Etymos**, not as the regular la_esencia elementals: cracks, a shard of the void shell still stuck to them, the colour glowing through.
- **The destruction strip**, from the step-by-step concept: Etymos stops, cracks run over the shell, six colours glow through the cracks one by one, the shell bursts, the fragments fly off in six directions and out of the scene, the empty shell crumbles to dust. Proposed as a **scene-wide strip (256 x 96 frames, transparent except Etymos and the fragments)**, the same idea as the lamia jump-in entrance, so the fragments can fly far. The first frame must match the Etymos sprite at his normal place so the swap is seamless.
- **Bestiary art**: an empty silhouette for an unseen fragment (dev may do it in code by darkening the sprite; artist only if the author wants a drawn one) and, optionally, a cracked Etymos for his old entry.
- **Optional trophy art** for the fragment hunts: a shard in each fragment's colour (only if open question 10 says fragment hunts give trophies).
- House rules: options first on one sprite, the author picks in the art console; files only in the review drop; rejected options go to wizardidle-old-ideas/art-options/etymos, never deleted.

### 6. Achievements (tiers in src/data/rarity.js)

Names are drafts. No tier is fixed here: after the build, dev runs the achievement-rates playtest and tools/odds.py, and the author sets tiers from that. The only intent written down: **"all six" sits above any single fragment, and the break itself sits below every fragment.**

| Draft name | When | Lifetime or one life (open question 8) |
|---|---|---|
| "The empty shell" | Destroy Etymos (see the break) | lifetime |
| One per fragment, e.g. "Ash on the wind" (air), "Ember" (fire)... | Kill that fragment once | lifetime |
| "The prison, undone" | Kill all six at least once | lifetime (draft) or one life |

### 7. The secret bestiary section

Draft (open question 9): the section **does not exist** until the break. After the break a new page appears at the end of the bestiary, titled with the author's line or a short name ("The Six"), with six dark slots. A slot fills with the fragment's sprite and name the first time he **sees** it, and gets a mark when he **kills** it. Etymos's own entry shows him cracked from then on.

### 8. Quest and guild report

- An Etymos hunt is given as usual. When he kills Etymos, the break plays, and **no trophy** drops. He walks back to the guild and **reports** instead.
- Draft (open question 10): the guild pays as for any hunt, the report text tells them what was inside, and from then on the board can offer **fragment hunts**, one fragment at a time.
- If he kills Etymos without a hunt quest, the break still plays and the line still shows; no guild visit.

## Narrative flags (gaps and contradictions found)

1. **The prophecy.** "An exile... shall strike a god down." If Etymos, or whoever built the prison, is framed as a deity, killing him fires the prophecy early. Etymos must stay a creature and a prison; his makers are mortal mages (draft) or nameless.
2. **Mirror of the Rainbow.** In the Tundra, seven spectra fuse into the Rainbow. Here one shell splits into six. Either tie them on purpose ("what a prism gathers, the prison scatters") or keep them apart and say so in their texts. A seventh fragment would make the clash worse (open questions 1 and 11).
3. **The gold fragment and Midas.** A gold elemental loose in the world touches Midas's golden touch. The quest rules say "Midas: no kill quest until a story moment". The gold fragment must not give Midas's power away or answer a question the story keeps for Chapter VII. Flagged, not solved.
4. **Etymos has no lore.** Etymos is not in docs/STORY.md at all. The author's prison line is his only story so far. If the Tower built the prison (draft), STORY.md may want one console beat that hints at it (a sealed room, a record of "six bound").
5. **An older note may be stale.** The thinker notes still carry "Plot for the dark skeleton sprites" (six hooded skeletons, six colours). Those sprites seem to have become the Rainbow's seven spectra. If so, that note is done. If not, a second set of six coloured beings sits next to the six fragments. The author should check.
6. **Two counts of colours.** The original list has six with no arcane. The art note keeps arcane and toxic. The colour list in the task said "arcane/poison". Open question 1 settles it.

## Open questions (ask in this order, one at a time)

1. **How many fragments, and is arcane one of them?**
   - (Recommended) Six: air, fire, poison, water, ice, gold. The arcane purple is Etymos's own void shell, the empty prison left after the break. This keeps the author's first list and avoids seven, the Rainbow's number.
   - Six, with arcane and poison as one fragment (purple with green venom).
   - Seven: arcane and poison apart.
   - Type something (or talk first).
2. **Is the break once per wizard or once per world?**
   - (Recommended) Once per wizard. Every new wizard meets Etymos whole and sees the break, and the achievements carry over in the world.
   - Once per world. After the first break, later wizards only meet the fragments.
   - Type something (or talk first).
3. **Why does Etymos hold six fragments?**
   - (Recommended) The Tower's mages sealed six wild elements in one shell long ago. It ties into the Tower and Chapter V's guilt, and the makers are mortal.
   - No reason given. The author's line is the whole story, a mystery.
   - The elements fled into one shell to hide from something. Close to the Rainbow, so riskier.
   - Type something (or talk first).
4. **Where does the author's line show?**
   - (Recommended) In the console at the break, and as the header of the secret bestiary page. It shows at the moment it happens and stays readable later.
   - Only in the guild report.
   - As the text of the "empty shell" achievement.
   - Type something (or talk first).
5. **Where do the fragments roam?**
   - (Recommended) Each in the region of its element (the draft table). It turns them into a hunt across the map.
   - All six in la_esencia, where Etymos stood.
   - They start in la_esencia and scatter to their regions after he first meets each one.
   - Type something (or talk first).
6. **Can a fragment be met again after he kills it?**
   - (Recommended) Yes, it keeps turning up as a rare in its home. This lets "all six" be finished and keeps the world alive.
   - No, once each per wizard, like the Tundra spectra.
   - Type something (or talk first).
7. **How do the fragments attack?**
   - (Recommended) Like rares: moved by code plus one existing spell of their school. No new art, and they can ship soon.
   - One new signature attack strip each (six more strips for the artist).
   - Type something (or talk first).
8. **"Kill all six": lifetime or one life?**
   - (Recommended) Lifetime, and one-life achievements could come later. Six rares spread over the map can take more than one wizard.
   - One life. Harder and rarer, and it shows which wizard did it.
   - Both: lifetime "all six" plus a rarer one-life version.
   - Type something (or talk first).
9. **How does the secret bestiary section show up?**
   - (Recommended) It does not exist until the break, then appears as a new page with six dark slots that fill when seen and get marked when killed. The surprise is the page itself.
   - A locked page is visible from the start ("???"), and it opens at the break.
   - Type something (or talk first).
10. **What happens at the guild after the Etymos hunt?**
    - (Recommended) Full pay, the report tells them what was inside, and from then on the board can offer fragment hunts, each with a shard trophy in the fragment's colour. This closes one loop and opens the next.
    - Full pay and the report only. No fragment hunts for now.
    - The guild does not believe him and pays half, with fragment hunts later.
    - Type something (or talk first).
11. **Should the fragments be tied to the Rainbow's spectra?**
    - (Recommended) Keep them apart for now. Fusion in the Tundra and the break in la_esencia are separate stories, and a tie can come in a later chapter.
    - Tie them on purpose: one line that links the prism and the prison.
    - Type something (or talk first).
## Decisions

Answered by the author, 2026-12-08 (all 11):
1. **Six fragments: air, fire, poison, water, ice, gold.** Arcane purple is not a fragment (it is Etymos's own void shell).
2. **The break is once per wizard.** Each new wizard meets Etymos whole; achievements carry over in the world.
3. **No reason given.** Etymos is a weird entity from the underworld (Duenon is the underworld taking the world), special by nature.
4. **The author's line shows in the console at the break and as the header of the bestiary's secret list.**
5. **Homes:** fire = el_Desierto, poison = el_Pantano, water = la_Playa, ice = la_Tundra, **gold = el_Heidan** (gold is divine power), **air = every other region** (not one of those five).
6. **A fragment can be met again after it is killed**, as a rare in its home.
7. **Attacks like rares:** moved by code plus one existing spell of their school; no new attack art.
8. **"Kill all six" is one life** (a single wizard); each single fragment and the break stay as the plan tags them.
9. **They appear in the bestiary's existing Secrets list** (src/ui/bestiary.js, with the hydras, stains until met), not a new page.
10. **Guild:** full pay, the report tells what was inside, then the board can offer fragment hunts with a shard trophy in the fragment's colour.
11. **Not tied to the Rainbow's spectra:** totally different things.

## Question for dev (the author pastes it)

```
Etymos plan (docs/plans/ETYMOS.md): which zone and stages have Etymos as boss? What are the tier names
in src/data/rarity.js, in order? What size are rare enemy sprites (bosses are 64x64)? Can the
spectra.js pattern (per-creature flag, rare spawn in one zone) carry six fragments, and can the
bestiary hide a whole section until a flag is set?
```

## Tasks (after the author's OK, not before)

### Dev
1. Answer the dev question above; the thinker updates the plan with the answers.
2. Break flag (per wizard or per world, question 2): set when Etymos dies the first time; take him out of the boss pool and the hunt offers from then on.
3. Play the destruction strip at Etymos's death (scene-wide strip, a new kind like the lamia entrance), then the author's line in the console (question 4).
4. Add the fragments as rares with their home zones (question 5), their rule for meeting again (question 6), the elementals' element entrance and their attacks (question 7).
5. Stats for each fragment seen and killed and for the break, through stats.js; the achievements (section 6) with their lifetime or one-life tag; tiers placeholders until the achievement-rates playtest and tools/odds.py; report each achievement to the author for approval.
6. Secret bestiary section (question 9) and the cracked Etymos entry.
7. Etymos hunt ends without a trophy and with a guild report; fragment hunts and shard trophies if question 10 says so. Texts in data/questTexts.js.
8. Add the untested items to TO_TEST_IN_BROWSER.md.

### Artist
1. Fragment sprites: options first on one fragment (from the atlas second row, translucent, cracks and a shard of the shell, at the size dev gives), the author picks in the art console, then the rest.
2. The destruction strip from the step-by-step concept, scene-wide 256 x 96 frames, first frame matching the Etymos sprite; options first on a few key frames.
3. Optional: a cracked Etymos for the bestiary, shard trophies (only if question 10 says so), drawn silhouettes (only if the author wants them drawn instead of darkened in code).
4. Everything goes to the review drop with a line in its index.txt; rejected options to wizardidle-old-ideas/art-options/etymos.

## Build status (dev, 2026-12-08)
Fragments art: look A approved by the author (wired in img/enemies/fragment/); look C kept in old-ideas/art-options/etymos. The break strip is being redone (author: cracks too thin, ending scenes not like his reference sheet).
Built: break flag, boss pool, six rare fragments with homes, kill and all-six achievements, bestiary Secrets, Etymos guild report, fragment hunts (no trophy yet), stats. Waiting for the artist: fragment sprites, break strip (dev wires it when it lands), shard trophies, cracked Etymos.
