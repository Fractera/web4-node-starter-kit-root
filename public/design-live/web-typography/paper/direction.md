# The line for your name: how this page was drawn

The page was drawn by the rules of the skill `web-typography` of wondelai/skills (version 1.7.0, MIT). The skill retells the book «On Web Typography» by Jason Santa Maria, who did not write the skill. Every rule quoted here is the skill's, taken from its files and not from the book. Numbers come from the scripts in `paper/`; where a judgement is ours, it says so.

## The idea

The skill knows two kinds of type: «type for a moment» and «type to live with». This page adds one thing that is never type. Papers lie flat, seen from above. Everything on them is prepared and set. At the foot of each there is one ruled line, and only you write there. The assistant prepares the whole paper and stops at the line.

- Coral means «waits for you» and nothing else: {{n_waiting}} papers wait, {{waiting}} lines in all with the ones that are not papers. {{n_signed}} papers are signed, {{n_printed}} are only printed, {{n_blank}} is blank.
- Handwriting stands only where a person has said something: a yes, a note, a correction. Never in a heading.
- The words are the landing of Fractera. The idea lives in the drawing and in small captions.

## What was tried for the two jobs

Six free families for each job, all under SIL OFL 1.1, measured by `paper/tests.mjs` in the letters as the browser draws them and in the files themselves. The bars are ours: the skill says what to look at and gives a number only for a few things. Where the reader already has a font, that font is the bar: Liberation Serif, which has the widths of Times New Roman ({{sameText}}). The bars for Il1 and for closed letters were settled after the first run, when we saw that the reader's own serif did not pass the ones we had guessed.

How to read it: «e / c» is how open the letter is, as a share of the height of x. «Thin» is the thin stroke as a share of the thick one. «Il1» is the ink that only one of two letters has, laid over each other, for I and l, I and 1, l and 1. «O0» the same for O and zero. «Uneven» is how much the darkness changes along a line. Kerning is in thousandths of an em for AV, To and Ty.

### Type to live with, at 18 px, weight 400

| Family | x-height | e / c | Thin | Il1 | O0 | Uneven | Kerning | Characters | Figures of one width | Weights | Italic | File | Licence | What it failed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
{{textTests}}

### Type for a moment, at 30 px, weight 900

| Family | x-height | Thin | Il1 | O0 | Uneven | Kerning | Characters | Figures of one width | Weights | Italic | File | Licence | What it failed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
{{headTests}}

### The choice

- **STIX Two Text** for everything that is read. It fails one test that all twelve fail: none of these files carries instructions for a coarse screen. Source Serif 4 passes as many, but a paragraph set in it is less even and its file is larger, and it is the skill's own example. The closest rejected.
- **Chivo** for headlines and buttons. The headline of this page says «AI». In five of the six faces a capital I and a small l are nearly the same stroke, so «AI» can be read as «Al». Chivo gives the I its serifs. The test for kerning found its fault: at weight 900 the file closes no pair at all, though at weight 400 it does. So the page closes it by the numbers of the regular cut, but only where a heading begins with T or Y, through `::first-letter`. Inside a line, as in «Telegram» of the headline, it stays as the file sets it: to close it there the word would have to be cut into pieces, and whoever takes the text out of the page, or listens to it, would get a broken word.
- They are plainly different: a heavy sans with one weight of stroke, and a light serif made for reading.
- The hand is Covered By Your Grace (OFL), taken as {{letters}} drawn letters and not loaded as a font.

### What it costs

| Face | Job | File | First visit |
|---|---|---|---|
{{fonts}}

Together {{kb}} KB for every visitor, on every visit without a cache. No italic is loaded, because the page uses none.

## The letters in a line

Counted one by one where the browser puts them, not in `ch`. Full lines of running text; the last line of a paragraph is left out, because it ends where the words end.

| Window | Full lines | Shortest | Middle | Longest | Under 45 |
|---|---|---|---|---|---|
| 390 | {{phoneN}} | {{phoneMin}} | {{phoneMid}} | {{phoneMax}} | {{phoneUnder}} |
| 1440 | {{wideN}} | {{wideMin}} | {{wideMid}} | {{wideMax}} | {{wideUnder}} |

In all {{looksAt}} windows the longest line has {{longest}} characters. The width of a paragraph is held by `max-width: {{measure}}em`. The two samples on the page: {{rawCount}} characters as a browser sets the text and {{setCount}} as we set it, in a window of 1440 px; on the page the numbers are counted again in the window you have.

## Until the fonts arrive

The skill matches two fonts by size x x-height share. That sum is in the last column. The width of our own words decided, because a line that breaks elsewhere moves the page, and for Arial, Roboto and Times the two do not agree.

| Spare | For | Resized to | The sum |
|---|---|---|---|
{{spare}}

With both files held back for more than a second, the first screen moved by {{late}} at most, at 320, 360, 390, 430, 820 and 1440 px. 0.1 is where it begins to be bad.

## The ten steps, in short

1. **Plan the length.** Her words are given: {{words}} words with the print on the papers.
2. **List the facts.** From the brief: what is true of Fractera today, two buttons, seven questions, six rows. Nothing else is promised.
3. **Give each symptom its own cause.** «Yes» out of reach at 200 % was the height of the scene and not the font. «Al» was the letter and not the spacing.
4. **Work with rendered sizes.** `TYPE.md` is read from the browser.
5. **Count fonts per page.** Two files, both on the first screen, both preloaded.
6. **Commit to one choice and cost it.** {{kb}} KB. The closest rejected pair, Source Serif 4 with Libre Franklin, is 77.2 KB.
7. **Test the fallback against the same needs.** The four spares have all our characters. Noto Serif comes closest to the x-height of ours, Roboto Bold is the furthest.
8. **Make the code match the advice.** Line length, line height, figures and the spares stand in `paper/page.css` and are read back from the page.
9. **Leave headroom.** Every word keeps {{near}} px or more to the edge of its paper, {{nearSlip}} px on the small slips. At 200 % the page is laid out anew.
10. **Set tests that can fail.** They did: see the first score. What cannot be tested here is said below.

## The ten questions, twice

The answers are ours, for both. The first is the page as first drawn, commit `{{firstCommit}}`, unchanged.

### As first drawn: {{firstYes}} of 10

| Question | | Why |
|---|---|---|
{{firstRows}}

### Finished: {{lastYes}} of 10

| Question | | Why |
|---|---|---|
{{lastRows}}

Mended in between: the scene of a tablet is as tall as its paper needs; the names of three jobs break where they should; the links of the header are underlined; the spare fonts are matched. Also, outside the ten questions: handwriting lay over printed words on two papers, a note ran off the notebook, and the line of one paper was hidden by another.

## Rules this page does not follow

- **A headline near 48 to 56 px.** Ours is {{h1d}} px on a computer and {{h1m}} px on a phone. It is a poster for one sentence, thirteen characters a line at most, and it does not push the request off the first screen of a phone.
- **Headlines at a line height of 1.1 to 1.25.** Ours stand at 1.0. At this size the space between the lines already looks larger than it is.
- **One ratio between the levels.** The scale has steps of 4 : 3, but headings jump over several of them, from 27 px to 85 px.
- **Captions may be 12 px.** Nothing here is under 13; the smallest is {{smallest}} px, on the papers of a phone.
- **45 characters at least.** A phone does not have the room at 18 px. We kept the size. The three columns on a computer have short lines too.
- **The line of the four facts** has 77 characters on a computer. It is a list of four short things and not a text; it is left out of the count above.
- **`font-display: fallback` for the headline face.** We use `swap` for both, because the spare is matched.
- **The left sample** breaks the skill's rules on purpose. That is what it is there to show.

## The scene

«Yes» writes the word along the way of a pen in {{total}} ms ({{pen}} ms for the strokes, with short rests), the line takes the quiet colour, and one line says what will now happen. «Undo» takes the writing back in {{undo}} ms. Each stroke uncovers only its own piece of its own letter: {{early}} points of a later letter show early, {{covered}} % of the word is there at the end. By a key, on a phone and where less motion is asked for, it changes at once. The button keeps {{air}} px or more to the lower edge of the sheet that can be seen. «Yes» ends at {{ends390}} px in a window of 390 x 844 and at {{ends360}} px in one of 360 x 640.

A mouse walked to «Yes» and «Undo» in small steps at 1280, 1440 and 1920 px and pressed the place where the button stood when it set off: the scene moved by {{moved}} px. In a copy broken on purpose it moved by {{jumped}} px, and the walk refused it. {{things}} things to press were passed over by the mouse, and none gave way.

| What was pressed | What it does | |
|---|---|---|
{{clicks}}

## Colours, measured

Two decimals, never rounded up to a pass. The lowest pair of words read from a picture of the page is {{lowest}} : 1.

| Pair | Colours | Ratio | Needs |
|---|---|---|---|
{{pairs}}

The coral of the papers has only {{coralOnGround}} : 1 on the indigo ground, so the last line of the page stands in a lighter step.

## What was not checked

- Real screens. No phone, no tablet, no Windows, no Safari, no Firefox. The answer is a no and stays a no in the score.
- A screen reader. The words are there for it, nobody listened.
- Georgia and the serif of an iPhone as spares: this computer does not have them. Times New Roman was measured through Liberation Serif, which has its widths.
- Whether somebody who does not know the idea sees it.
