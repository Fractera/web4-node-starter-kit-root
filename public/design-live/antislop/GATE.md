# The gate

This page was made with the skill `antislop` of miqdadbadjuber/anti-slop, release 4.1.7 (MIT). The skill is a filter: it brings no look, it asks of every piece of a page what the piece serves, and it does not let a page out without this report. The numbers are filled in by `boards/build.mjs` from `boards/measured.json`.

**Mode: DURING.** The skill asks which of its two modes to use before it starts. The task of this page answered: during, while drawing. **Direction:** the task and the co-founder's text, so R-37 is met. The agent that drew the page also judged it. Another main agent looks at it after this report.

## 1. The Design Read

> Reading this as: the landing of a personal assistant for people who do not write code, in a flat, cut-out, heavy-type style, dial ENERGY 3 / RHYTHM 3 / MOTION 1.

- **ENERGY 3.** The showcase always takes the loudest setting: one headline of 130 px, one board over half of the window.
- **RHYTHM 3.** No two sections share a composition.
- **MOTION 1.** Nothing moves unless a hand moves it. One piece drops, one is lifted.

## 2. The reasons (R-31)

| Decision | Reason in one line |
| --- | --- |
| Boards and pieces | Everything is in its place already and one piece waits: that is the product, and it is this skill too |
| Pistachio ground | Clear daylight behind dark holes; a hole has to be the darkest thing in the picture |
| Olive boards | Dark enough for milk pieces, light enough for dark holes and dark words |
| Milk pieces | They have your yes; the same colour everywhere, so it can be learned |
| Vermilion | «Waits for you», and nothing else; the script refuses it on anything that does not wait |
| Dark pieces | They have no hole on this board: Telegram, Claude, theirs, and what was thrown out |
| Gabarito | Its bowls are arcs with a straight cut, like the pieces; the word is Portuguese for a template; its zero is plain; no page of this showcase had used it |
| One headline size far above the rest | One thing to read first on every screen: the h1 is 1.45 times the largest h2 |
| Buttons square at one end and round at the other | A button is a piece too, so it has the outline of one, and it is not a pill |
| Six jobs round one board | Four are settled and two wait, and the board shows which without a word |
| Hours as a row of holes | The night is filled one hour after another; an empty place would be seen |
| Three steps as one hole three times | Board, piece above it, piece in it: the drawing changes, so no numbers in circles |
| A plain table | The comparison is said in words; a drawing would take sides |
| Wide empty bands between sections | The boards are heavy; without air they would grow into one |
| The hole beside a question | It is empty while the answer is shut and filled when it is open, with a plus and a minus |

## 3. The first run: the page as first drawn

Judged unchanged, commit `315959b`. It did not pass.

| Rule | FAIL | What was mended |
| --- | --- | --- |
| R-03 | The words of the last button lay on one another and could not be read | The three words share one line now |
| R-03, R-25 | The second night board was taller than its picture and covered the line about 07:00, 3.15 : 1 there | The board ends where its picture ends |
| R-03 | «3 March» ran over the slanted edge of its piece; other notes and two openings touched theirs | New places, a flatter wedge, and a script that tests every word against its outline |
| R-03 | On an upright tablet of 700 × 900 the empty hole ended at 917 px, under the edge of the window | The first screen follows the height there too |
| R-26 | Laid on the hole to the left, the piece covered the button «One hole right» | It keeps clear of the request above and the buttons below |
| R-19 | In one picture the piece was caught moving while the page loaded, with no hand near it | Movement is allowed only after a hand has touched the board |
| R-20 | The questions stood without the motif of the page, a plus and a minus like anywhere | Each question has its hole |
| R-38 | The notes, the post and the talk were made up and did not say so | A line under the memory board says it |
| No rule | A lifted cross in red looks like the emblem of the Red Cross, a protected sign. The skill has no rule for that; it was seen in a picture | The piece «Pay» has another shape, and the script refuses a red cross |

A mistake of our own: the first run also reported pairs of colours of 1.00 : 1 in many places. The script had read the picture while the page was scrolled. Those readings were thrown away, the script was mended, and the page was measured again.

### Found by the core after our PASS

The second run ended with a PASS for R-26 and R-35, and the page was handed over (commit `07e442f`). The main agent of the node then took a real mouse to it. Both PASSes were wrong.

| Rule | FAIL | What was mended |
| --- | --- | --- |
| R-26, R-35 | Under a real mouse the whole board of the first screen jumped to the left edge, over the headline, and «Yes» could not be pressed. One class name meant two things: «the mouse is here» and «the board of the last section» | What the page is doing is kept in attributes of the scene, never in a class; the build refuses a class set by the script |
| No rule | A thin red edge showed in the hole under every lifted piece and looked like a second piece stuck in it. The task had allowed it | The edge of every hole is the same deep olive; the build refuses vermilion on anything but a piece that waits |

Why our gate did not see it: a script's click finds a button wherever it has gone. Now a mouse walks, part 4. Our first version of that walk looked only where the mouse came to rest, and it let the broken page pass at 1280 and 1920 px: the board flickered, away at one step and back at the next. The walk looks after every step now, and the broken page is refused at all three widths.

## 4. The last run: the Delivery Gate

`boards/measure.mjs` opened the page 40 times: at the widths 320, 344, 360, 375, 390, 393, 412, 430, 600, 700, 820, 1000, 1024, 1089, 1280, 1440, 1728, 1920, once as at 200% zoom and once with less motion asked for, before and after «Yes», with all answers open.

### Hard gate

| Rule | | Evidence |
| --- | --- | --- |
| R-02 em dash | PASS | None in the page; the build refuses one |
| R-03 phone | PASS | No sideways scroll, no word cut, on another word or outside its piece at any width; everything to press is 44 px or more. The request, the hole and «Yes» end at 577 px of 844 and at 544 px of 640 |
| R-17 numbers | PASS | 8 GB and 16 GB, three steps, and the dials of this file. Dates and hours belong to the examples. No statistics |
| R-18 testimonials | PASS | None |
| R-23 assets | PASS | The drawings were ordered by the task. The mark is Fractera's own. No faces, no avatars |
| R-24 navigation | PASS | «Your data», «Questions» and «Code» lead where they say, table in part 5 |
| R-25 contrast | PASS | The lowest pair of words and ground, read from pictures of the page, is 4.64 : 1 |
| R-26 dead controls | PASS | All 20 things to press do what they say, part 5. Proven by a mouse too: at 1280, 1440 and 1920 px it walks from the corner of the window to «Yes» in 14 steps, rests half a second and presses that place; then «Undo», both hole buttons and «Yes» again. The board moved by 0 px at most, 24 are allowed |
| R-27 states | N/A | The page loads no data. The board has its three states: waiting, laid on another hole, said yes |
| R-28 questions | PASS | Seven, all about this product; the co-founder wrote them |
| R-32 keys | PASS | Every control was focused and has a 4 px outline; arrows, Enter, Space and Escape were pressed |
| R-33 patch scripts | **FAIL** | Our own script makes the page out of its sources and rewrites none of them. But two scripts of the showcase then write into the finished page: one adds the sizes of pictures, one adds the band with three buttons under it. That is the house rule for every page here, and it stays |
| R-34 themes | N/A | There is no toggle |
| R-35 run and clicked | PASS | Part 5; no error and no warning in the console. The mouse was also laid on each of 20 things to press down the page: nothing gave way under it. The same walk goes over a copy with the old mistake put back: there the board jumps by 740 px, and the copy is refused |
| R-36 claims | PASS | No claim of security, speed or compliance. What the product does is the co-founder's text; it was not tested here |
| R-37 direction | PASS | The task gave it |
| R-38 real content | PASS | After the mending: what is made up says so |
| R-39 semantics | PASS | Buttons and links are native, each has a name and a pointer; `lang`, title, landmarks, one h1 and 26 headings without a skipped level; no control is ever disabled, so there is no such state |
| R-40 loading | PASS | One picture, with its size, not lazy. No script from outside. When the font came a second and a half late, the first screen moved by 0.0019 at most (320 to 1440 px, 0.1 is the usual limit). Loading time: not measured |

### Purpose gate

| Rule | | Evidence |
| --- | --- | --- |
| R-01 gradients | PASS | None: the script looked at every element of the page |
| R-04 icons | PASS | No icon. Plus and minus beside the questions |
| R-06 type | PASS | One family, reason in part 2; no capitals and no wide letters by style |
| R-07 background | PASS | Plain colour |
| R-08 arrows | PASS | None |
| R-09 badges | PASS | None |
| R-10 glass, R-12 shadow, R-13 glow | PASS | None. The depth is one hard edge on the upper side of a hole |
| R-14 equal cards | PASS | Six jobs, six outlines, six sizes; what waits stands higher |
| R-19 motion | PASS | One movement of 240 ms, only after a hand, as MOTION 1 says; none on a phone or where less motion is asked for |
| R-22 illustrations | PASS | 26 boards with 55 holes, all from one list, each showing what its section says |

### Liveliness

| Question | | Evidence |
| --- | --- | --- |
| Dials declared | PASS | Part 1 |
| Page agrees with the dials | PASS | A board beside the headline, one through the window, one that is the section, one in the middle, two at night, three that grow, three in a column, one seen from near |
| One focal point a screen | PASS | The vermilion piece, or the largest heading where nothing waits. At night three pieces wait beside one another: there the row is the point |
| Space is structure | PASS | Part 2 |
| One accent | PASS | Vermilion on 13 drawn pieces, all of which wait |
| A motif | PASS | A piece and its hole |
| Read before drawing | PASS | The read and the dials came first |

### Craft and quality

| Rule | | Evidence |
| --- | --- | --- |
| C-1 reasons | PASS | Part 2 |
| C-2 everything works | PASS | Part 5 |
| C-3 no section to fill a template | PASS | Each carries a part of the co-founder's text |
| C-4 holds up | PASS | Part 4, with keys, at 200% zoom and with a late font |
| C-5 evidence | PASS | See R-17, R-36 and R-38 |
| R-05 template layouts | **FAIL** | «Ready in 3 steps.» is on the skill's list by name. Answer of the owner: her words stay. No circles and no numbers; three boards of growing size |
| R-11 pills | PASS | A button is square at one end; boards have one corner of their own |
| R-15 calls | PASS | «Get Fractera free», «Get the link», «Read the code». «See how it works» is hers and near to «Learn more»; it goes to the jobs |
| R-16 buzzwords | PASS | None of the skill's list is on the page |
| R-20 another name on it | PASS | With another name the boards would still say «one piece waits for your yes». Few products can say that |
| R-21 dark mode | PASS | One light theme, with a reason: milk, vermilion and dark mean something here, and on a dark ground a hole could not be the darkest thing. The night section is dark because it is night |
| R-29 palette | PASS | Three core colours, one accent, milk as the neutral, and a deeper olive for the edge of a hole |
| R-30 clone | PASS | None intended and none known to us |
| R-31 reasons in a line | PASS | Part 2 |

**Result: two FAILs stay.** The skill says that a report with a FAIL must not be shipped. This page is handed over all the same, by the owner's word on the steps and by the house rule on the band.

## 5. The click-through (R-35)

At 1440 × 900, one after another. Addresses outside the page were compared with the two right ones and not opened.

| What was pressed | What happened | |
| --- | --- | --- |
| Link «Skip to the content» | scrolls to the section `#content` | PASS |
| Link «Fractera» | leads to https://fractera.ai | PASS |
| Link «Your data» | scrolls to the section `#home` | PASS |
| Link «Questions» | scrolls to the section `#faq` | PASS |
| Link «Code» | leads to https://github.com/Fractera/web4-node-starter-kit | PASS |
| Link «Get Fractera free» | leads to https://fractera.ai | PASS |
| Link «See how it works» | scrolls to the section `#jobs` | PASS |
| Link «Get the link» | leads to https://fractera.ai | PASS |
| Link «Read the code» | leads to https://github.com/Fractera/web4-node-starter-kit | PASS |
| Link «Read what the skill found» | opens `GATE.md` beside the page | PASS |
| Link «Get Fractera free» | leads to https://fractera.ai | PASS |
| Button «One hole left» | the piece lies on the hole to the left, stays on top and says so | PASS |
| Button «One hole right» | the piece comes back over its own hole | PASS |
| Button «Yes» | the piece drops into its hole and turns milk; the line says «It goes out to your channel now.» | PASS |
| Button «Undo» | the piece is lifted out, the question stands again | PASS |
| Keys on the board: left and right arrow, Enter, Space, Escape | the arrows move the piece from hole to hole, Enter and Space say yes, Escape lifts it out | PASS |
| Question «Do I need a server?» | opens and closes, by mouse and by Enter | PASS |
| Question «Do I need to code?» | opens and closes, by mouse and by Enter | PASS |
| Question «Which AI models work?» | opens and closes, by mouse and by Enter | PASS |
| Question «What computer do I need?» | opens and closes, by mouse and by Enter | PASS |
| Question «Can my team use it?» | opens and closes, by mouse and by Enter | PASS |
| Question «Is it really free?» | opens and closes, by mouse and by Enter | PASS |
| Question «What does Telegram see?» | opens and closes, by mouse and by Enter | PASS |

## 6. Thrown out

These three were refused by the question «what does this serve?» while the page was planned, so they were never drawn. They lie beside the dials on the page.

- **A fourth piece, «9:00».** The post says what, when and where. The piece would have been there to fill the board.
- **Small labels «what», «when», «where»** over the pieces. The words on the pieces say it.
- **Arrows on the two buttons that move the piece** (R-08). «Left» and «right» are words already.

## 7. Where the owner's words met a rule (R-37)

The skill says: name it, ask, write the answer down. The answer was given before the page was begun: her words stay.

| Words | Rule | Answer |
| --- | --- | --- |
| «Ready in 3 steps.» and its three steps | R-05 | Kept |
| «See how it works» | R-15 | Kept |

## 8. Colours, measured

| Pair | Colours | Contrast | Needed |
| --- | --- | --- | --- |
| words on the ground | `#2B1426` on `#D3DB8E` | 11.61 | 4.5 |
| words on a board | `#2B1426` on `#8C9440` | 5.22 | 4.5 |
| words on a seated piece | `#2B1426` on `#FFFBEA` | 16.44 | 4.5 |
| words on a piece that waits | `#FFFBEA` on `#D4371A` | 4.64 | 4.5 |
| words on a call | `#D3DB8E` on `#2B1426` | 11.61 | 4.5 |
| words at night | `#FFFBEA` on `#2B1426` | 16.44 | 4.5 |
| a hole on its board | `#2B1426` on `#8C9440` | 5.22 | 3 |
| a seated piece on its board | `#FFFBEA` on `#8C9440` | 3.15 | 3 |
| the cut line round a lifted piece, on the board | `#2B1426` on `#8C9440` | 5.22 | 3 |
| the cut line round a lifted piece, on the piece | `#2B1426` on `#D4371A` | 3.54 | 3 |
| a lifted piece on the ground | `#D4371A` on `#D3DB8E` | 3.28 | 3 |
| a lifted piece at night, and over its hole | `#D4371A` on `#2B1426` | 3.54 | 3 |
| a board at night | `#8C9440` on `#2B1426` | 5.22 | 3 |
| a thrown out piece on the ground | `#2B1426` on `#D3DB8E` | 11.61 | 3 |

A board on the day ground has 2.22 : 1. Nothing has to be read from its edge: holes, pieces and words on it are measured by themselves. A vermilion piece on an olive board has 1.47 : 1, so a dark cut line runs round every lifted piece.

## 9. What the script refuses

A piece without a hole, a hole without a piece where nothing is told about it, two pieces of one shape on one board, a state kept in a class, a lifted piece that is not vermilion, vermilion that does not wait, an outline whose ends do not meet, a hole nearer than 12 px to the edge of its board or to another hole, a word nearer than 28 px to a board it does not belong to (nearest: 29 px), a red cross. A piece and its hole are one outline used twice: 87 outlines, each drawn once.

## 10. Not verified

- A real telephone and a real tablet, Safari, Firefox, a screen reader.
- Whether a person sees at once that the red piece is a button. Nobody tried it by hand.
- The addresses outside the page were not opened.
- The band under the page belongs to the showcase and was not judged. It has a gradient, a shadow and icons with thin lines, and this skill would ask about all three.
