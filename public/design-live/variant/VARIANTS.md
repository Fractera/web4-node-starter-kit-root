# The variants of one request

This page was made with the skill `variant` of jakubkrehel/skills (MIT). The skill takes one described piece of an interface and builds three versions of it that differ on purpose. A person chooses. Here is its run on this page. The numbers are filled in by `lamps/build.mjs` from `lamps/measured.json`.

**State: chosen: Poster, by the main agent of the node in the place of a person, 2026-12-25.** The page opens with it. An agent built the page alone, so no person stood beside it to choose. The reason stands in part 6.

## 1. The piece

The request of the first screen with its answer: what the assistant has prepared, the question, and the button «Yes» at the end of the cord. Nothing else of the page was varied. Foot, stem, arm and cord are the same drawing in all three, and the script refuses the page if they are not.

**The brief in one sentence:** a prepared post under a lamp, on the first screen of the landing beside the headline, has to be read and answered with one yes, by mouse, by finger and by key.

## 2. The ground

- Styling: one file of plain CSS with four colours and one typeface; no component library and no motion library. Everything is flat.
- Neighbours: the largest headline of the page on its left on a computer and above it on a phone, and two buttons of the page.
- Voice: short sentences without technical words.

## 3. The axis

**Structure**: how the request is grouped and in what order it is read. It was taken because the request is so short that density has nothing to pack, and because emphasis, type and voice would have left one and the same sentence in the same place. The size of the letters and the shade of the lamp follow from the position: a line needs a wide low shade, a large sentence a tall one, three lines a straight one.

| Name | Position | Address |
| --- | --- | --- |
| Note | One line: the words and the question run together | [variants/note.html](variants/note.html) |
| Poster | One large sentence, the question apart under it | [variants/poster.html](variants/poster.html) |
| List | Three short lines: what, where, when | [variants/list.html](variants/list.html) |

## 4. The floor

All three have to clear the 13 escalation triggers of `better-interface`, a skill of the same collection. `lamps/measure.mjs` opened the pages 72 times: every variant in 18 windows from 320 to 1920 px wide (320, 344, 360, 375, 390, 393, 412, 430, 600, 768, 820, 1000, 1024, 1089, 1280, 1440, 1728, 1920), each variant alone in four, once as at 200% zoom and once with less motion asked for, always before and after «Yes».

| Trigger | What was found in all three |
| --- | --- |
| A control without a name | None of 23 on the page with all answers open |
| No visible focus | None: each was focused, each has its outline |
| Reached by the mouse and not by a key | None. Enter, Space, Escape and the left and right arrows were pressed and did their work |
| Motion that ignores «less motion» | None: nothing on the page can move then, nor on a phone |
| Cut or covered at 320 px or at 200% zoom | Nothing |
| Contrast under what is needed | The lowest pair of words and ground is 7.78, 4.5 is needed |
| Meaning by colour alone | None: with the light the shade changes, a line says what happens, and «Undo» stands where «Yes» stood |
| Nothing undoes it | «Undo» and Escape do |
| Text cut off with no way to read it | None |
| Hidden without a sign | The answers to the questions are folded; each has a plus or a minus |
| An error that does not help | Does not apply: there is nothing that can fail |
| A colour against its meaning | None: the script refuses yellow on anything but light |
| A change told by motion alone | None |

Beyond the triggers: no word stands nearer than 28 px to a lamp it does not belong to (nearest: 28). At 390 × 844 the request and «Yes» of every variant end at 531 px or higher, at 360 × 640 at 502 px or higher.

## 5. The three, measured

| Variant | Request at 1440, px | Its letters, px | Request at 390, px | Its letters, px | Lowest contrast on the first screen |
| --- | --- | --- | --- | --- | --- |
| Note | 376 × 20 | 26 | 238 × 12 | 16.4 | 7.78 |
| Poster | 374 × 172 | 63 and 30 | 230 × 98 | 39 and 19 | 7.78 |
| List | 263 × 160 | 27 | 192 × 90 | 18.5 | 7.78 |

The pairs of colours, by WCAG 2:

| Pair | Colours | Contrast | Needed |
| --- | --- | --- | --- |
| words on the ground | `#0A2A26` on `#7FC8A0` | 7.78 | 4.5 |
| words in the light | `#0A2A26` on `#FFE98A` | 12.59 | 4.5 |
| words on a call | `#FFF9EC` on `#0A2A26` | 14.59 | 4.5 |
| words on a call under the mouse | `#0A2A26` on `#FFF9EC` | 14.59 | 4.5 |
| words at night | `#FFF9EC` on `#0A2A26` | 14.59 | 4.5 |
| a line of a lamp on the ground | `#0A2A26` on `#7FC8A0` | 7.78 | 3 |
| a line of a lamp in the light | `#0A2A26` on `#FFE98A` | 12.59 | 3 |
| the edge of a milk shade | `#0A2A26` on `#FFF9EC` | 14.59 | 3 |
| a line of a lamp at night | `#FFF9EC` on `#0A2A26` | 14.59 | 3 |
| the light of a window at night | `#FFE98A` on `#0A2A26` | 12.59 | 3 |

## 6. The decision

| Variant | Axis position | Right when | Costs |
| --- | --- | --- | --- |
| Note | One line: the words and the question run together | The same kind of request comes every day and you know it by heart | Nothing in it stands out; where it goes is said only after the yes |
| Poster | One large sentence, the question apart under it | One request matters and has to be read from across the room | Only a short request fits; where it goes is said only after the yes |
| List | Three short lines: what, where, when | The yes reaches other people, and the place or the time could be wrong | Three things to read before one yes |

- **Where the picker runs:** on the first screen of [the page](index.html): the buttons «Previous» and «Next».
- **Which key flips it:** the left and right arrows, while the lamp has the focus or the mouse is over it. Every variant is also a link: `index.html?__variant=poster`.
- **Judged at:** 1440 × 900 and 390 × 844 in pictures, the other windows by measuring.

The skill names no favourite, and its table marks none. The choice was made after it, on the three seen beside one another at 1440 and 390, before and after «Yes».

**The choice: Poster.** The request is the thing the visitor must read. In Note it is lost beside the headline. In List «To your channel» and «Now» have to be put together by the reader. What Poster costs is accepted: only a short request fits, and where it goes is said after the yes.

After the choice one thing was mended: on a phone the answer stood too near the request. Now there are 15.9 px of air between them at 320 px, 17.4 at 360, 19.6 at 390 and 42.5 at 1440, and nothing under the lamp moves when «Yes» is pressed.

## 7. Where the skill was not followed

- **The other two are not deleted.** The skill asks to delete the losers and the picker once a choice is made. Poster is chosen, and the other two stay all the same, because this page shows the run itself.
- **The picker is part of the page.** The skill wants a dark neutral list outside the design, with up and down among its keys and `H` to hide it. Here the choice is part of the scene, so it wears the colours of the page. Up and down keep scrolling the page.
- **There are small pictures of the three** in the section «Open code.». The skill warns that small pictures distort spacing. They lead to the full size and are not meant for judging.

## 8. The typeface

Wix Madefor Display, one variable file, weights 800 and 400. Its bowls are round and a little wide, like the shades; its zero is plain, without a bar or a slash; and no page of this showcase had used it.

## 9. Not verified

- A real telephone and a real tablet; Safari and Firefox; a screen reader.
- Whether a person understands at once that the ball on the cord is a button. Nobody tried it by hand.
- A longer request. Every variant was judged with one post of four words; the Poster has no room for a long one.
- Whether the choice would be the same after a week of daily use. It was made from pictures.
