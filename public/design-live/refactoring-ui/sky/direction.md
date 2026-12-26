# How this page was drawn

This page was made with the skill `refactoring-ui` of wondelai/skills (MIT). The skill retells the book «Refactoring UI» by Adam Wathan and Steve Schoger. They did not write this skill, and the words quoted here are the skill's, not the book's.

Its core sentence: «Design in grayscale first. Add color last.» So git holds this page twice: whole in greys, then with one colour. The numbers in this file are filled in by `sky/build.mjs` from the lists and from the measured page.

## 1. Before the first drawing

This part was written and committed (`2dd5e0b`) before the first drawing existed.

{{first}}

## 2. The ten steps, in short

| The skill's step | Here |
| --- | --- |
| 1. Check what you were told | The contrast figures of the task were counted again. «About» in the task became exact values: words 1A1F26 and the night 14181E became one grey, `#161B21`, so that the greys are nine and not ten. The text was held against the truth table of the brief |
| 2. List the fixed points | Her headline and nine headings, seven questions, one scene with one «Yes», no movement on a phone. In part 1 |
| 3. Find what competes | Thirty-one things could have had a box. None has. Filled and dark are only the held balloons and the calls |
| 4. Make the layout match the order | Balloon, headline, dark button. On a phone the headline comes before the balloon in the reading order, because it is the landing's promise; the balloon is still the larger thing |
| 5. Give each color one job | Red means «waits for your yes». A held balloon also stands on a straight cord in a ring, and one that has gone has an outline and a loose bent cord |
| 6. Measure every pairing | Part 5, and every word again on its real ground in a picture of the page. The lowest pair is {{lowest}} : 1 |
| 7. Build it to hold | All {{n_balloons}} balloons come from one list. Heights in the night follow from the minutes, held ones from the ground and the cord. «Yes» has a rest, a hover, a pressed and a focus state |
| 8. Make handed-over parts stand alone | `SCALES.md` holds every step of the scales and what is not on them |
| 9. Plan for no | If the colour is refused, commit `{{greyCommit}}` is a whole page. If something has to go first, it is the far balloons of the first screen, then the small drawings of «Open code.» |
| 10. Test the costliest complaint | The costliest would be a «Yes» that cannot be pressed, or that lies below the fold. On a phone of 360 by 640 it ends at {{ends360}} px. A mouse walks to it and presses it at 1280, 1440 and 1920 |

## 3. The score in greys

Commit `{{greyCommit}}`, before any colour. The skill asks eight questions and counts `round(yes / 8 × 10)`.

| Question | Yes? | Why |
| --- | --- | --- |
{{greyRows}}

**{{greyYes}} of 8, {{greyScore}} of 10.**

In greys a held balloon had {{greyWait}} : 1 against the ground (`{{greyOf}}`), the darkest of those that had gone {{greyDark}} : 1. It was the darkest large thing of every light scene. The red that replaced it has 4.61 : 1, so the order does not rest on the colour.

## 4. The score with its colour

Between the two commits one thing was mended besides the colour: the labels «Seen first», «Seen second» and «Seen third» are small and grey now, and what is seen is large and dark.

| Question | Yes? | Why |
| --- | --- | --- |
{{redRows}}

**{{redYes}} of 8, {{redScore}} of 10.** The score is ours. Nobody else has checked it, and a full score by eight questions does not say that a page is beautiful.

**What carries the colour:** {{lit}} things on a wide window: {{litBalloons}} held balloons, their {{litCords}} cords and one «Yes». Beside them it is only in the second small drawing of «Open code.», which shows this very step. The colour covers {{area}} % of the page and {{areaFirst}} % of the first screen.

## 5. Every pair, measured

Two decimals, cut and never rounded up.

| Pair | Colours | Ratio | Needed |
| --- | --- | --- | --- |
{{pairs}}

The faces of the balloons that have gone are under 3 : 1 on the ground on purpose: they are the quiet part. Their outline carries them. At night the red of the day would have only {{dayAtNight}} : 1, so the lighter step of the same scale is used there, with dark words.

## 6. What this page does against the skill, and why

| The skill | This page | Why |
| --- | --- | --- |
| A headline of 36 px | {{h1}} px on a wide window | It is the promise of the landing and leads all other words. The steps of the scale go on by about 1.2 |
| Labels and 12 px captions, small capitals | Nothing under 13 px, no capitals | The readers hold a phone |
| Shadows show height | None. On the first screen a nearer balloon overlaps a farther one and is darker | The skill names «depth without shadows» as its own other way. A flat side view has no light |
| Spacing 4 to 64, nothing else | One exception, {{edge}} px at the sides of a phone. Sections stand 64 + 64 px apart | 16 is tight beside a round thing, 24 takes a word from each line |
| Body text from 1.5 line height, aligned left | Kept. Only words on a balloon are centred | A balloon has no left edge to come back to |
| Red for errors, not for a main button | Red waits for your yes | Here nothing is wrong and nothing is deleted. The colour has one job on the whole page, and the main button is near-black. The colour came with the task |
| Each colour in 5 to 9 shades | Nine greys, five reds of which three are used | A scale is a store, not a duty |
| Movement of about 200 ms | {{whole}} ms to go, {{sink}} ms to come back | The balloon crosses half the window. Longer way, longer time; the skill says so too |

## 7. The scene

«Yes»: the request fades in {{fade}} ms, only then the cord lets go; the balloon rises along its own line in {{rise}} ms, starts softly and takes the grey of the others. {{done}} ms after the press it stands, with its lower part in sight. The line in the same place says what will happen. «Undo» is shorter, {{sink}} ms. By a key, on a phone and for whoever asks for less motion it changes at once. Under a mouse that really moves, the balloon pulls at its cord by {{gave}} px; a scroll under a still mouse does not wake it.

The ends of knot, cord and ring were compared in every window, before «Yes», after it, after «Undo», and in every picture of the way between. The largest gap is {{gap}} px.

## 8. Checked, and not checked

Checked in Chromium without a window, at {{looksAt}} widths ({{windows}}), at 200 % zoom and with less motion, {{looks}} looks in all:

- the nearest word on a balloon to its outline, counted along the curve: {{closest}} px, {{near}} asked for;
- the nearest word on the ground to a balloon or a cord: {{clearest}} px, {{clear}} asked for;
- the first screen of a phone: at 390 by 844 the balloon takes {{share390}} % of the width and «Yes» ends at {{ends390}} px; at 360 by 640 it takes {{share360}} % and ends at {{ends360}} px;
- the longest line of running text: {{long}} letters;
- a font that comes late moves the first screen by {{late}} at most, 320 px included;
- a mouse that walks over the scene moves it by {{moved}} px; in a copy that was broken on purpose, by {{jumped}} px, and the walk sees it;
- {{things}} things to press give no way under the mouse.

| Pressed | What it did | |
| --- | --- | --- |
{{clicks}}

**Found after the page was handed over,** by the main agent of the node: on a phone the line of the ground ran through both openings in the floor of the house, so they read as crossings. The line is broken there now, and the measuring reads {{doors}} openings from pictures, on every width, and refuses a line across one. It also asked to say that the score is our own count, and to keep «pay button» on one line.

**Not checked.** The blur test was done on pictures blurred by a script and looked at by the one who drew the page. A look by somebody else belongs to the main agent of the node. No real telephone, no Safari, no Firefox, no screen reader, no person who tries it by hand.
