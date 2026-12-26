# The line for your name: how this page was drawn

The page was drawn by the rules of the skill `web-typography` of wondelai/skills (version 1.7.0, MIT). The skill retells the book «On Web Typography» by Jason Santa Maria, who did not write the skill. Every rule quoted here is the skill's, taken from its files and not from the book. Numbers come from the scripts in `paper/`; where a judgement is ours, it says so.

## The idea

The skill knows two kinds of type: «type for a moment» and «type to live with». This page adds one thing that is never type. Papers lie flat, seen from above. Everything on them is prepared and set. At the foot of each there is one ruled line, and only you write there. The assistant prepares the whole paper and stops at the line.

- Coral means «waits for you» and nothing else: 5 papers wait, 9 lines in all with the ones that are not papers. 4 papers are signed, 11 are only printed, 1 is blank.
- Handwriting stands only where a person has said something: a yes, a note, a correction. Never in a heading.
- The words are the landing of Fractera. The idea lives in the drawing and in small captions.

## What was tried for the two jobs

Six free families for each job, all under SIL OFL 1.1, measured by `paper/tests.mjs` in the letters as the browser draws them and in the files themselves. The bars are ours: the skill says what to look at and gives a number only for a few things. Where the reader already has a font, that font is the bar: Liberation Serif, which has the widths of Times New Roman (x-height 0.458, Il1 0.255 / 0.251 / 0.225, unevenness 0.129). The bars for Il1 and for closed letters were settled after the first run, when we saw that the reader's own serif did not pass the ones we had guessed.

How to read it: «e / c» is how open the letter is, as a share of the height of x. «Thin» is the thin stroke as a share of the thick one. «Il1» is the ink that only one of two letters has, laid over each other, for I and l, I and 1, l and 1. «O0» the same for O and zero. «Uneven» is how much the darkness changes along a line. Kerning is in thousandths of an em for AV, To and Ty.

### Type to live with, at 18 px, weight 400

| Family | x-height | e / c | Thin | Il1 | O0 | Uneven | Kerning | Characters | Figures of one width | Weights | Italic | File | Licence | What it failed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Source Serif 4 | 0.474 | 0.333 / 0.502 | 0.479 | 0.272 / 0.295 / 0.297 | 0.829 | 0.13 | -119 -70 -40 | all there | yes | 7 | 51.3 KB | 49.3 KB | OFL 1.1 | not hinted |
| Newsreader | 0.424 | 0.429 / 0.623 | 0.463 | 0.174 / 0.509 / 0.569 | 0.857 | 0.121 | -88 -116 -94 | all there | yes | 7 | 59.3 KB | 53.7 KB | OFL 1.1 | x-height 0.424, under 0.458; Il1: 0.174; not hinted; 53.7 KB, over 50 |
| Merriweather | 0.554 | 0.347 / 0.556 | 0.492 | 0.234 / 0.335 / 0.391 | 0.524 | 0.131 | -93 -34 13 | all there | yes | 7 | 106 KB | 103.9 KB | OFL 1.1 | not hinted; 103.9 KB, over 50 |
| Lora | 0.498 | 0.434 / 0.522 | 0.373 | 0.233 / 0.478 / 0.45 | 0.832 | 0.13 | -39 -49 0 | all there | yes | 4 | 38.8 KB | 36 KB | OFL 1.1 | no kerning in Ty; not hinted |
| STIX Two Text | 0.472 | 0.347 / 0.479 | 0.404 | 0.235 / 0.224 / 0.276 | 0.891 | 0.106 | -100 -70 -50 | all there | yes | 4 | 31.7 KB | 29.5 KB | OFL 1.1 | not hinted |
| Roboto Serif | 0.506 | 0.206 / 0.403 | 0.617 | 0.168 / 0.402 / 0.412 | 0.901 | 0.124 | -60 -65 0 | all there | yes | 9 | 72.1 KB | 64.5 KB | OFL 1.1 | closed: e 0.206, c 0.403; Il1: 0.168; no kerning in Ty; not hinted; 64.5 KB, over 50 |

### Type for a moment, at 30 px, weight 900

| Family | x-height | Thin | Il1 | O0 | Uneven | Kerning | Characters | Figures of one width | Weights | Italic | File | Licence | What it failed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Chivo | 0.51 | 0.575 | 0.321 / 0.275 / 0.373 | 0.218 | 0.088 | 0 0 0 | all there | yes | 7 | 37.2 KB | 33.4 KB | OFL 1.1 | no kerning in AV, To, Ty at 900; not hinted |
| Libre Franklin | 0.528 | 0.62 | 0.125 / 0.27 / 0.357 | 0.158 | 0.094 | -120 -120 -100 | all there | no | 9 | 31.2 KB | 27.9 KB | OFL 1.1 | Il1: 0.125, «AI» reads as «Al»; not hinted |
| Overpass | 0.51 | 0.96 | 0.076 / 0.462 / 0.472 | 0.255 | 0.122 | -105 -85 -40 | all there | yes | 9 | 38.8 KB | 37.4 KB | OFL 1.1 | Il1: 0.076, «AI» reads as «Al»; not hinted |
| Epilogue | 0.53 | 0.748 | 0.065 / 0.489 / 0.508 | 0.366 | 0.125 | -60 -60 -50 | all there | yes | 9 | 35.7 KB | 33.9 KB | OFL 1.1 | Il1: 0.065, «AI» reads as «Al»; not hinted |
| League Spartan | 0.408 | 0.851 | 0.06 / 0.395 / 0.408 | 0.277 | 0.13 | -72 -80 -72 | all there | no | 9 | none | 22.6 KB | OFL 1.1 | Il1: 0.06, «AI» reads as «Al»; not hinted |
| Rethink Sans | 0.494 | 0.883 | 0.013 / 0.397 / 0.405 | 0.498 | 0.101 | -84 -130 -100 | all there | yes | 4 | 35.3 KB | 34 KB | OFL 1.1 | Il1: 0.013, «AI» reads as «Al»; not hinted |

### The choice

- **STIX Two Text** for everything that is read. It fails one test that all twelve fail: none of these files carries instructions for a coarse screen. Source Serif 4 passes as many, but a paragraph set in it is less even and its file is larger, and it is the skill's own example. The closest rejected.
- **Chivo** for headlines and buttons. The headline of this page says «AI». In five of the six faces a capital I and a small l are nearly the same stroke, so «AI» can be read as «Al». Chivo gives the I its serifs. The test for kerning found its fault: at weight 900 the file closes no pair at all, though at weight 400 it does. So the page closes it by the numbers of the regular cut, but only where a heading begins with T or Y, through `::first-letter`. Inside a line, as in «Telegram» of the headline, it stays as the file sets it: to close it there the word would have to be cut into pieces, and whoever takes the text out of the page, or listens to it, would get a broken word.
- They are plainly different: a heavy sans with one weight of stroke, and a light serif made for reading.
- The hand is Covered By Your Grace (OFL), taken as 30 drawn letters and not loaded as a font.

### What it costs

| Face | Job | File | First visit |
|---|---|---|---|
| Chivo | headlines, buttons | `chivo-latin-wght-normal.woff2` | 33.4 KB |
| STIX Two Text | everything that is read | `stix-two-text-latin-wght-normal.woff2` | 29.5 KB |

Together 62.9 KB for every visitor, on every visit without a cache. No italic is loaded, because the page uses none.

## The letters in a line

Counted one by one where the browser puts them, not in `ch`. Full lines of running text; the last line of a paragraph is left out, because it ends where the words end.

| Window | Full lines | Shortest | Middle | Longest | Under 45 |
|---|---|---|---|---|---|
| 390 | 49 | 22 | 43 | 49 | 32 |
| 1440 | 38 | 30 | 56 | 68 | 10 |

In all 18 windows the longest line has 68 characters. The width of a paragraph is held by `max-width: 27.5em`. The two samples on the page: 118 characters as a browser sets the text and 50 as we set it, in a window of 1440 px; on the page the numbers are counted again in the window you have.

## Until the fonts arrive

The skill matches two fonts by size x x-height share. That sum is in the last column. The width of our own words decided, because a line that breaks elsewhere moves the page, and for Arial, Roboto and Times the two do not agree.

| Spare | For | Resized to | The sum |
|---|---|---|---|
| Head spare (Arial Bold) | Chivo | 103.31% | ours 52 x 0.511 = 26.57 px; theirs 52 x 0.528 = 27.46 px, resized x 1.033 = 28.36 px; by x-height alone it would be 96.78% |
| Head spare Roboto (Roboto Bold) | Chivo | 110.17% | ours 52 x 0.511 = 26.57 px; theirs 52 x 0.528 = 27.46 px, resized x 1.102 = 30.25 px; by x-height alone it would be 96.78% |
| Text spare (Times New Roman) | STIX Two Text | 105.62% | ours 20 x 0.473 = 9.46 px; theirs 20 x 0.459 = 9.18 px, resized x 1.056 = 9.70 px; by x-height alone it would be 103.05% |
| Text spare Noto (Noto Serif) | STIX Two Text | 89.18% | ours 20 x 0.473 = 9.46 px; theirs 20 x 0.536 = 10.72 px, resized x 0.892 = 9.56 px; by x-height alone it would be 88.25% |

With both files held back for more than a second, the first screen moved by 0.0020 at most, at 320, 360, 390, 430, 820 and 1440 px. 0.1 is where it begins to be bad.

## The ten steps, in short

1. **Plan the length.** Her words are given: 1057 words with the print on the papers.
2. **List the facts.** From the brief: what is true of Fractera today, two buttons, seven questions, six rows. Nothing else is promised.
3. **Give each symptom its own cause.** «Yes» out of reach at 200 % was the height of the scene and not the font. «Al» was the letter and not the spacing.
4. **Work with rendered sizes.** `TYPE.md` is read from the browser.
5. **Count fonts per page.** Two files, both on the first screen, both preloaded.
6. **Commit to one choice and cost it.** 62.9 KB. The closest rejected pair, Source Serif 4 with Libre Franklin, is 77.2 KB.
7. **Test the fallback against the same needs.** The four spares have all our characters. Noto Serif comes closest to the x-height of ours, Roboto Bold is the furthest.
8. **Make the code match the advice.** Line length, line height, figures and the spares stand in `paper/page.css` and are read back from the page.
9. **Leave headroom.** Every word keeps 20 px or more to the edge of its paper, 13 px on the small slips. At 200 % the page is laid out anew.
10. **Set tests that can fail.** They did: see the first score. What cannot be tested here is said below.

## The ten questions, twice

The answers are ours, for both. The first is the page as first drawn, commit `d95dbdf`, unchanged.

### As first drawn: 6 of 10

| Question | | Why |
|---|---|---|
| Is body text 16px or larger? | yes | 20 px on a computer, 18 px on a phone |
| Is line length under 75 characters? | yes | the longest line of running text had 68 |
| Is line height 1.4+ for body? | yes | 1.55 |
| Is there clear contrast between type levels? | yes | 116, 85, 27 and 20 px, and two faces that cannot be taken for one another |
| Tested at actual sizes on real screens? | **no** | only in a browser without a window |
| Is total font payload under 200KB? | yes | two files, 62.9 KB |
| Are fallback fonts specified? | yes | Arial and Georgia were named, but not yet matched |
| Does the page work at 200% zoom? | **no** | in a window of 720 px the sheet was cut above «Yes», and «Yes» could not be pressed |
| Are headings free of orphaned words? | **no** | «domain», «dos» and «place» stood alone at the end of three headings |
| Are links visually distinct? | **no** | the three links of the header looked like plain words |

### Finished: 9 of 10

| Question | | Why |
|---|---|---|
| Is body text 16px or larger? | yes | 20 px on a computer, 18 px on a phone; the print on the small papers is a picture of small print and never under 13 px |
| Is line length under 75 characters? | yes | the longest line of running text has 68, counted in every window |
| Is line height 1.4+ for body? | yes | 1.55 |
| Is there clear contrast between type levels? | yes | 116, 85, 27 and 20 px, and two faces |
| Tested at actual sizes on real screens? | **no** | still no: no real phone, no Safari, no Firefox, no Windows |
| Is total font payload under 200KB? | yes | two files, 62.9 KB on a first visit |
| Are fallback fonts specified? | yes | four, matched to the width of our own words; late files move nothing by more than 0.0023 |
| Does the page work at 200% zoom? | yes | windows of 1440 and 1280 px at 200 %: nothing cut, «Yes» and every other thing can be pressed |
| Are headings free of orphaned words? | yes | none in 18 windows and at 200 %, looked for by the script |
| Are links visually distinct? | yes | the links of the header are underlined, every other one is a button |

Mended in between: the scene of a tablet is as tall as its paper needs; the names of three jobs break where they should; the links of the header are underlined; the spare fonts are matched. Also, outside the ten questions: handwriting lay over printed words on two papers, a note ran off the notebook, and the line of one paper was hidden by another.

## Rules this page does not follow

- **A headline near 48 to 56 px.** Ours is 116 px on a computer and 52 px on a phone. It is a poster for one sentence, thirteen characters a line at most, and it does not push the request off the first screen of a phone.
- **Headlines at a line height of 1.1 to 1.25.** Ours stand at 1.0. At this size the space between the lines already looks larger than it is.
- **One ratio between the levels.** The scale has steps of 4 : 3, but headings jump over several of them, from 27 px to 85 px.
- **Captions may be 12 px.** Nothing here is under 13; the smallest is 13.2267 px, on the papers of a phone.
- **45 characters at least.** A phone does not have the room at 18 px. We kept the size. The three columns on a computer have short lines too.
- **The line of the four facts** has 77 characters on a computer. It is a list of four short things and not a text; it is left out of the count above.
- **`font-display: fallback` for the headline face.** We use `swap` for both, because the spare is matched.
- **The left sample** breaks the skill's rules on purpose. That is what it is there to show.

## The scene

«Yes» writes the word along the way of a pen in 540 ms (Y 84, Y 104, e 176, s 98 ms for the strokes, with short rests), the line takes the quiet colour, and one line says what will now happen. «Undo» takes the writing back in 243 ms. Each stroke uncovers only its own piece of its own letter: 0 points of a later letter show early, 100 % of the word is there at the end. By a key, on a phone and where less motion is asked for, it changes at once. The button keeps 14.5 px or more to the lower edge of the sheet that can be seen. «Yes» ends at 670 px in a window of 390 x 844 and at 599 px in one of 360 x 640.

A mouse walked to «Yes» and «Undo» in small steps at 1280, 1440 and 1920 px and pressed the place where the button stood when it set off: the scene moved by 0 px. In a copy broken on purpose it moved by 300 px, and the walk refused it. 18 things to press were passed over by the mouse, and none gave way.

| What was pressed | What it does | |
|---|---|---|
| Link «Skip to the content» | scrolls to the section `#content` | PASS |
| Link «Fractera» | leads to https://fractera.ai | PASS |
| Link «Your data» | scrolls to the section `#home` | PASS |
| Link «Questions» | scrolls to the section `#faq` | PASS |
| Link «Code» | leads to https://github.com/Fractera/web4-node-starter-kit | PASS |
| Link «Get Fractera free» | leads to https://fractera.ai | PASS |
| Link «See how it works» | scrolls to the section `#jobs` | PASS |
| Link «Get the link» | leads to https://fractera.ai | PASS |
| Link «Read the code» | leads to https://github.com/Fractera/web4-node-starter-kit | PASS |
| Link «Read how it was drawn» | opens `DIRECTION.md` beside the page | PASS |
| Link «Get Fractera free» | leads to https://fractera.ai | PASS |
| Button «Yes» | the word is written on the line in 540 ms, the line and its cross take the quiet colour, «It goes to the printer at nine.» stands beside the button | PASS |
| Button «Undo» | the writing goes the way it came, faster, and the line waits again | PASS |
| Keys on the sheet: Enter, Space, Escape | Enter and Space say yes or take it back, Escape takes it back, at once and without a movement; the focus goes to the button that is there | PASS |
| Question «Do I need a server?» | opens and closes, by mouse and by Enter | PASS |
| Question «Do I need to code?» | opens and closes, by mouse and by Enter | PASS |
| Question «Which AI models work?» | opens and closes, by mouse and by Enter | PASS |
| Question «What computer do I need?» | opens and closes, by mouse and by Enter | PASS |
| Question «Can my team use it?» | opens and closes, by mouse and by Enter | PASS |
| Question «Is it really free?» | opens and closes, by mouse and by Enter | PASS |
| Question «What does Telegram see?» | opens and closes, by mouse and by Enter | PASS |

## Colours, measured

Two decimals, never rounded up to a pass. The lowest pair of words read from a picture of the page is 4.68 : 1.

| Pair | Colours | Ratio | Needs |
|---|---|---|---|
| words on the ground | `#FBF6EA` on `#2C2272` | 12.33 | 4.5 |
| second words on the ground | `#C9C2EE` on `#2C2272` | 7.87 | 4.5 |
| words at night | `#FBF6EA` on `#140F38` | 16.85 | 4.5 |
| second words at night | `#C9C2EE` on `#140F38` | 10.76 | 4.5 |
| print on the first paper and the turned part | `#1F1850` on `#FBF6EA` | 14.92 | 4.5 |
| second words on the first paper and the turned part | `#5A5488` on `#FBF6EA` | 6.36 | 4.5 |
| the waiting line on the first paper and the turned part | `#D63A1E` on `#FBF6EA` | 4.34 | 3 |
| print on the second paper | `#1F1850` on `#F0E7D0` | 13.06 | 4.5 |
| second words on the second paper | `#5A5488` on `#F0E7D0` | 5.57 | 4.5 |
| the waiting line on the second paper | `#D63A1E` on `#F0E7D0` | 3.80 | 3 |
| print on the third paper | `#1F1850` on `#DDD0B0` | 10.51 | 4.5 |
| «Yes»: its word | `#FFFFFF` on `#D63A1E` | 4.68 | 4.5 |
| «Yes» under a mouse | `#FFFFFF` on `#A92A12` | 6.93 | 4.5 |
| «Yes» against its paper | `#D63A1E` on `#FBF6EA` | 4.34 | 3 |
| the waiting line on the ground | `#FF8A6B` on `#2C2272` | 5.76 | 3 |
| a call: its words | `#2C2272` on `#FBF6EA` | 12.33 | 4.5 |
| the signed line on its paper | `#5A5488` on `#FBF6EA` | 6.36 | 3 |
| the signed line on the third paper | `#5A5488` on `#DDD0B0` | 4.48 | 3 |

The coral of the papers has only 2.83 : 1 on the indigo ground, so the last line of the page stands in a lighter step.

## What was not checked

- Real screens. No phone, no tablet, no Windows, no Safari, no Firefox. The answer is a no and stays a no in the score.
- A screen reader. The words are there for it, nobody listened.
- Georgia and the serif of an iPhone as spares: this computer does not have them. Times New Roman was measured through Liberation Serif, which has its widths.
- Whether somebody who does not know the idea sees it.
