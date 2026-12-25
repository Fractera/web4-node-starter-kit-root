# The type of this page

This file is the record of one run of the skill `better-typography` from jakubkrehel/skills on 2026-12-25. The numbers in parts 2, 3 and 6 are counted by a script (`lines/measure.mjs`), which opens the finished page in a browser without a window at {{windows}} px and reads what the browser drew. The reports in parts 4 and 5 were written by the agent that set the page.

## 1. The family, and why

One family sets everything: Piazzolla, by Juan Pablo del Peral of Huerta Tipográfica, with two axes, weight 100 to 900 and optical size 8 to 30.

- The page has no picture, so the letters have to carry it. In the heavy cut Piazzolla has cut corners and a leaning dot on the i, and it stays sturdy; in the light cut it is calm enough for a long line.
- The axis of optical size works by itself (`font-optical-sizing` stays at `auto`): the notes at 16 px get a wider, stronger drawing than the headline.
- A companion without serifs was allowed and left out. The skill says that every extra font, weight and size thins the hierarchy, and Piazzolla reads well at 15 px.
- The skill says never to propose a new typeface unless the task asks for one. This task asked. The skill itself names no face; the choice is ours.

## 2. The scale

Sizes in px at a window of 390 and of 1440. Line height has no unit; letter spacing is in em. The last column is the longest line of that role, in characters, at 390 / 1440.

| Role | What it sets | 390 | 1440 | Line height | Weight | Letter spacing | Characters |
|---|---|---:|---:|---|---|---|---:|
{{scale}}

The longest line of running text at any of the windows has {{longest}} characters. The smallest thing to press is {{press}} px.

### The set lines

Every line comes from one list (`lines/list.mjs`), at 1440 px. A finished line ends with a full stop. A line that waits for a person ends with the caret.

| Line | Size | Weight | Width | Ends with |
|---|---:|---:|---:|---|
{{lines}}

### The big signs

Size at 1440 px. The last column is the nearest that a word which does not belong to the sign comes to it, at any window; {{near}} px is the least allowed.

| Sign | Size | Nearest word |
|---|---:|---:|
{{signs}}

## 3. Colour of the text

The skill leaves contrast to a neighbour of its own, `better-colors`. It was not run. The pairs were counted by the script of this page.

| Pair | Colours | Contrast |
|---|---|---:|
{{contrast}}

## 4. The first report

The page as first drawn, unchanged, is commit 58fa903; the line numbers belong to it. {{first}} findings: {{high}} high, {{medium}} medium, {{low}} low. Every location is in `public/better-typography/lines/`.

### Verification: resized with real content

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| HIGH | `page.css:123` | The brackets, the four words and the two names stand in one row down to 700 px; «Claude» leaves the window at 700, 768 and 820 px | Below 1000 px the brackets lie down and the names stand above and below | Text clipped at 200% zoom: a window of 1440 px is 720 px wide then, and one of the two names is gone with no way back to it |

### Cap the measure

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| MEDIUM | `page.css:53`, `page.css:54` | `max-width:31em` and `32em`: up to 77 characters in a line | `29.5em` and `30.5em` | Over 75 characters the eye loses the start of the next line |

### Fewer fonts, sizes and weights

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| MEDIUM | `page.css:11`, `page.css:47`, `page.css:184` | Weight `300` at 26.9 to 27.8 px on windows under 390 px, and on the plus and minus of the questions at 24 px | The role «Line» never under `1.75rem`; the plus and minus at `400` | Weights 100 to 300 belong at 28 px and up; on a small phone the thin strokes fade |

### Letter-spacing by size

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| MEDIUM | `page.css:38`, `page.css:39`, `page.css:42`, `page.css:83`, `page.css:127` | `letter-spacing:-.02em` and `-.025em` in weight 900, `-.01em` in 700: «Finally yours.» reads as one word | `-.01em` and `-.012em`, with `word-spacing:.075em` from weight 700 up and `.04em` elsewhere | The heavy cut has a word space of 0.116 em, the light one 0.156 em. The spacing of the light headings broke the heavy ones |

### Line-height by role

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| MEDIUM | `page.css:38`, `page.css:39`, `page.css:83` | `.85` to `.95` on the headline, the headings and the set lines, which take three to five lines on a phone | `1.1` for display text, `1.4` for anything of three lines or more | The skill asks for more air so that the eye finds the next line |

### Smart punctuation

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| LOW | `page.html:90` | An ordinary space in «8 May», «26 September» and the other dates of the notes | `&nbsp;` | A day and its month are one value and were torn apart at the end of a line |

### Wrap deliberately

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| LOW | `page.css:102`, `page.css:41` | «domain.» and «goat.”» alone in the last line | `text-wrap:balance` on every set line | A lone last word reads like a mistake |

### Trim text boxes in tight containers

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| LOW | `page.css:65` | The room above and below the letters of a button comes from the font | `text-box:trim-both cap alphabetic` on the words of a button | The words sat a little low |

### Size floors

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| LOW | `page.css:224` | On a phone the headline and the request are set in `cqw` alone | A part in `rem` | A reader who asks the browser for larger text gets it everywhere but here |

**«Block»**

One finding is `HIGH`.

## 5. The second report

The page as it stands. Seven findings are mended. Two are left, both on purpose, with the reason in part 6.

### Line-height by role

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| MEDIUM | `page.css`: `h1`, `.s-poster`, `.s-title`, `.s-large`, `.s-line` | `.85` to `1.15`, on a phone over three to five lines | `1.1` for display text, `1.4` for anything of three lines or more | The skill asks for more air so that the eye finds the next line |

### Size floors

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| LOW | `page.css`: `--s-request`, `--s-display` on a phone, `.hours` on a phone, the signs | Set in `cqw` alone | A part in `rem` | A reader who asks the browser for larger text gets it everywhere but here |

**«Approve»**

No `HIGH` remains; the rest stays in the table as work to do.

### What the first report missed

Three things came to light only in pictures taken after it, and all three are mended. The tail of the «g» in «Telegram» touched the line under the headline on a tablet; the script had put the foot of a letter too high, and it now counts tails too. The request broke into two lines at 1100 px, because `text-wrap: balance` had taken the place of `nowrap`. The word «Yes» stood against the question mark without a space.

Not verified:

- Safari and Firefox, a real telephone, the way iOS smooths light letters on a dark ground.
- `text-box` where a browser does not know it. The skill calls it an enhancement; the buttons then keep the room of the font.
- `hyphens` and lines from right to left: the page has one language and one direction.
- The page with the reader's own font size changed in the browser.

Not on this page, so nothing to report: inputs, cut-off text with an ellipsis, a font style the file does not hold.

## 6. Rules this page does not follow

1. **Line height 1.1 for display text, 1.4 from three lines on.** The headline stands in three lines at 0.85, on a phone in four at 0.86. In a cut this heavy the lines are what the eye follows, and at 1.4 a headline falls apart into separate lines. The rule is made for descriptions in cards, and its own example is one. Running text here stands at 1.5.
2. **Sizes in `rem`.** The request everywhere, and the headline on a phone, fill the width of the window. Larger, they would be cut. Zoom with the fingers works.
3. **A small set of sizes.** The page has more roles than the five of the skill's starting scale, because type is the only drawing it has. Each role has one size, one line height and one job; only the signs are as large as their place asks.
4. **60 to 75 characters.** 75 is held everywhere. 60 is not reached on a phone, where a line of 18 px holds fewer.

Three things asked for a closer look:

- **Typographic signs.** The skill wants curly quotes, en dashes and the ellipsis character. The words of the page were fixed in advance. The quotes and apostrophes are curly, which changes no word. The words have no range and no ellipsis, so there was nothing else to change.
- **The em dash.** The skill puts one where two hyphens stand. The words have no double hyphen, so none was added.
- **«Never `text-wrap: balance` on paragraphs».** It stands on headings and set lines only. Running text has `pretty`.

## 7. What a script cannot say

Whether the page is beautiful, and whether the light lines are light enough. Still pictures of it were looked at. The agent that set the page also judged it.
