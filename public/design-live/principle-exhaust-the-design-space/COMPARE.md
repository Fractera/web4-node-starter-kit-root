# Three first screens, side by side

This page was made by the skill `principle-exhaust-the-design-space` of cursor/plugins (part of pstack, MIT). The whole skill is one rule: when a screen or an interaction has no
precedent, build two or three competing prototypes and compare them side by side before you commit to one. It says it is also meant for product decisions that depend on feel and not
on logic. It gives no colours, no type, no layout and no way to compare. So the way to compare on this page is ours.

The idea came with the task: three chairs. You do not choose a chair by reading about it. Three stand side by side, you sit down in one, and it is yours. The assistant sets
out the drafts, you take one, and nothing goes out before your yes.

What had no precedent is the scene: how to show a choice among three drafts on the first screen of a landing. That was built three times.

- [First screen A](drafts/a.html): a row on one floor. The headline runs across the window in two lines, the three chairs stand under it.
- [First screen B](drafts/b.html): one large chair, two small ones beside it on the same floor. The request stands under the headline.
- [First screen C](drafts/c.html): the three chairs seen from straight above, without a floor. The request stands at the top.

All three have the same words, the same colours, the same type and the same working scene. `seats/build.mjs` refuses drafts whose words differ.

## What was measured

Counted by `seats/build.mjs` from the lists the drawings are made of and from the files. The share of the screen is counted in pixels: the chairs are drawn in black on white at 1440 × 900 and
390 × 844, and the black pixels are counted.

| Measured | A | B | C |
|---|---|---|---|
| Headline on a computer, 1440 × 900 | 118 px | 108 px | 108 px |
| Headline on a phone, 390 × 844 | 56 px | 56 px | 56 px |
| From the request to «Yes» on a phone | 8 px | 8 px | 8 px |
| From «Yes» to the draft it sends, on a phone | 82 px | 93 px | 103 px |
| Share of the screen the chairs take, computer | 18 % | 17 % | 18 % |
| The same on a phone | 20 % | 19 % | 19 % |
| Drafts that can be read before a choice, computer | 3 | 1 | 3 |
| The same on a phone | 1 | 1 | 1 |
| Largest and smallest words of a draft, computer | 22 and 21 px | 32 and 9 px | 23 and 23 px |
| Weight of the file | 29 KB | 29 KB | 26 KB |

A draft counts as readable when its words have at least 13 px and its sheet lies whole in the window.

## What each one does best and worst

- **A.** Best: 3 drafts can be read before anything is pressed, at 21 and 22 px, and the headline is the largest of the three, 118 px against 108 and 108. Worst: no chair leads,
  so the eye has to walk along the row, and the armchair is cut by the window.
- **B.** Best: one draft in very large words, 32 px, and one shape that is seen at once. Worst: only 1 draft can be read; the words on the small chairs have 9 px. It looks as if the
  assistant had chosen already, and that is the opposite of the idea.
- **C.** Best: the request stands at the top beside the headline and is read before the drafts; all 3 drafts can be read, and the file is the lightest, 26 KB. Worst: from above a chair is a
  square, a circle and a box. Without the word «chair» nobody has to see chairs there, and with no floor nothing holds the three together.

On a phone the three are close to each other: a phone has room for one chair in front, so each shows 1 draft, and the request and «Yes» stand 8 px apart in all of them. From «Yes» to the draft it
sends it is 82 px in A, 93 in B and 103 in C.

## Which one became the page

**A.** The page has to say that three drafts are ready and that the choice is yours. Only a row says both without a word: the three are equal, and all three can be read. B is the stronger poster, but it
shows a choice already made. C is a clever view that needs an explanation.

What the page took from the two that lost:

- From B: a taken chair comes forward and grows, the other two step back and become small. So B's picture is on the page after all, but the visitor makes it. On a phone the chair in front, with the others
  at the edges, is B's arrangement too.
- From C: the three chairs from straight above stand beside the comparison table.

## What was not judged

The skill puts feel first, and feel is what was not judged here. The three were looked at as still pictures from a headless browser, on a computer and on a phone, and the scene was worked by a script.
Nobody pressed a chair with a hand on a real telephone before the choice was made. Someone who does may turn the choice over; the drafts stay here for that.

Added on 2026-12-25, after the page was handed over: the main agent of our node photographed the three side by side, on a computer and on a phone, worked the scene through and kept A. A hand on a real telephone
is still missing.

## The lines on the page

- A, on the page: All three drafts can be read before you choose.
- B, on the page: One draft is very clear. The words on the other two are too small to read.
- C, on the page: All three can be read, but from above they hardly look like chairs.

## Type and colour

Baloo 2 alone, 800 for headings, buttons and words on seats, 500 for text. Its letters are round and open and their corners are a little soft, like an upholstered edge, and the heavy cut stays readable at a
great size. Its zero is plain. No second family was needed.

| Pair | Colours | Measured | Needed |
|---|---|---|---|
| words on the page | `#1E1430` on `#CDB9F5` | 9.90 | 4.5 |
| words in the dark section and on a dark button | `#FBF6EA` on `#1E1430` | 16.25 | 4.5 |
| words on «Yes» | `#FBF6EA` on `#B8321A` | 5.55 | 4.5 |
| words on a draft that waits | `#FBF6EA` on `#1F5B3A` | 7.44 | 4.5 |
| words on the draft you took and on a milk seat | `#1E1430` on `#FBF6EA` | 16.25 | 4.5 |
| the red chair on the page | `#B8321A` on `#CDB9F5` | 3.38 | 3 |
| a green thing on the page | `#1F5B3A` on `#CDB9F5` | 4.53 | 3 |

Red has one meaning on the first screen: the chair you took and «Yes». In the row of jobs a red seat is a job that runs by itself, and a milk one waits for you.

## What the drawings hold to

Every seat comes from one list, `seats/list.mjs`. `seats/seats.mjs` refuses a leg that does not end exactly on the floor line, a seat that waits and is red, a chair across a word, and a word nearer than 28 px to a
thing that is not its own. On a phone the chairs keep at least 10 px from the request, because there they stand right under it.
