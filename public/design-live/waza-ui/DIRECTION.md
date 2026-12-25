# The direction, and the review

This page was made with the skill `ui` of tw93/Waza (MIT). The skill locks a direction before it draws: five questions, then three lines. At the end it looks at the finished page against a list of bans and a list of common traps. This file is that run. The numbers are filled in by `row/build.mjs` from `row/measured.json`.

The skill wants its first line to begin with a small ninja sign. That line belongs to the talk with a person, and the task of this page left the sign out here.

## 1. The five questions

| Question | Answer | Where it comes from |
| --- | --- | --- |
| Who uses this, and in what context? | People who do not write code and heard that an assistant can live in Telegram. Most read on a phone, with a minute to spare. | Stated assumption. The co-founder's text says «Do I need to code? No» and speaks of walks, dinners and groceries. Nobody measured the visitors |
| What is the aesthetic direction? | A row of plates on edge, seen flat from the side: solid colour, one ground line, one tall typeface. No picture of a domino, no pips, no hand. | The task of this page |
| What is the design signature? | One ground line that runs through the window in every section, and everything stands on it. | The task, and our choice to make the rules of the table and of the questions the same line |
| What are the hard constraints? | One file, no library, readable without a script, works by keys, 320 to 1920 px, words at 4.5 : 1 or better, nothing moves by itself on a phone. | The rules of this showcase |
| What is the signature micro-interaction? | One: the first plate is your yes, and the whole row goes over. | The task |

No question went to a person: the task answered them or the assumption is written down.

## 2. The thesis

The direction was given before the first line of code. These three lines were put on paper when the first drawing stood, before the review.

- **Visual.** Heavy flat plates on one line, in clear daylight, with the calm of a thing that is set up and waits.
- **Content.** The co-founder's landing in her words: the promise, what it does, memory, home, asks first, the night, three steps, the comparison, open code, questions, the promise again. The drawing never speaks instead of them.
- **Interaction.** Two ideas and no more. Your touch sends the row over, one plate after another. «Undo» stands it up again in half the time.

**The typeface.** Three words for the page: tall, plain, sure. The three fonts that come to hand first are Inter, Oswald and Roboto Condensed; all three were put aside. Reddit Sans Condensed is a little narrow and tall like the plates, stays friendly in small text, has a plain zero, is free, and no page of this showcase had used it.

## 3. The first review: the page as first drawn

Judged unchanged, commit `08999bf`, in pictures at 1440, 820 and 390 px. The skill asks for its bans and its traps to be gone through one by one.

**Absolute Bans**

| Ban | On the first drawing |
| --- | --- |
| A thick coloured edge at the side of a text | None. The build refuses `border-left` and `border-right` |
| Gradient text | None. The build refuses every gradient |
| Glass and blur | None. The build refuses blur and filters |
| Purple to blue, cyan on dark | None. The ground is a clear turquoise, the dark is a blue-violet; no gradient joins them |
| Rounded cards with a shadow | No shadow. The plates are rounded rectangles, and they stand on a line and carry the meaning of the page |
| A window over the page as a way out | None |
| `transition: all`, or moving width and height | None. Only turning and colour change |

**Common Traps**

| Trap | On the first drawing |
| --- | --- |
| Headline, one line, two buttons side by side | Her words bring exactly these four things, and they stay. They are not stacked: the line and one button stand beside the second line of the headline, the other button stands under the ground line and leads down to the jobs. The row holds the first screen, not the buttons |
| A grid of the same cards | None. The six jobs stand under plates of six sizes, in columns of six widths |
| Logo left, links in the middle, button far right | Logo and links stand together at the left, and there is no button up there |
| Sections that change between white and light grey | One ground, one night |
| A centred icon over a heading over a paragraph | None |
| A footer of four equal columns | No footer. After the page comes the band of the showcase, which a script writes |
| Would other content fit the layout unchanged? | Partly. The table and the questions would. The rows would not: each is counted from what it says |

**What it did find**

| Seen | Mended |
| --- | --- |
| **At a glance the first screen was a bar chart.** Flat plates of very different heights on one line look like a diagram, and so did Send, Post and Pay. A stranger would have asked what is being measured | The plates of these rows have nearly one height and differ in thickness |
| The last button said «GetFracterafree»: the spaces were lost between its three parts | The spaces are back |
| On a phone a big empty hole stood over the night. `night` was the name of the dark section and of a row, and the row took the padding of the section | The names of rows carry a prefix. The build refuses a name with two meanings |
| The question about the valve lay on the date of its answer; on a phone the pulled plate cut through the words | The note has its own place beside the plate, measured from the plate |
| The quotation mark of the request hung 8 px from the edge of a phone | It hangs only where there is a margin for it |
| In one opening a single «a» had a line of its own | Another sentence |

## 4. The second review

After the mends the page was measured and looked at again. The first measuring still refused it, and one of our own mends had made a new fault.

| Seen | Mended |
| --- | --- |
| The rows had been cut to their real height, and the leaning plate of the second step now touched the heading «Ready in 3 steps.» | More air above the row |
| Words stood 17 to 27 px from a plate on many windows: the hours, the answer after «Yes», the note, the last headline | All stand 30 px away or more |
| «Smart memory.» broke into two lines at 1100 px | It stays on one line there |
| At 1920 px the first button and the second ended at different margins | Both end at the same one |

**Would a stranger at a glance say that an AI made this?** Our answer is no for the first screen: the headline is as wide as the window, the row is the only picture, and it does something when you touch it. The weakest place is «Open code.»: two buttons stand side by side there, and the five questions are the most ordinary part of the page. This is the answer of the agent that drew it, not of a stranger.

**The other checks of the skill.** One anchor on the first screen: the row. The page can be followed by its headings alone. One job to a section. The movement carries the meaning. There are no shadows to take away.

### Found by the core after we had handed the page over

| Seen | Mended |
| --- | --- |
| On a phone «Your assistant. Finally yours.» stood on the very end of its section, and the band of the showcase cut the tails of both «y» | The heading has air under it: 36 px or more at every window, counted from the tails of the letters. The measuring refuses less than 20 px. Before this it did not look there |

## 5. The rules this page does not follow, and why

- **A named scale of three or four radii.** The task gives every plate one small radius of its own. Buttons share one radius of 6 px.
- **Nothing over 300 ms without a reason.** The row needs 700 ms. The reason: it is pressed once, it is the one movement of the page, and six plates have to be seen one after another. «Undo» takes 340 ms.
- **OKLCH for colours.** The task gave four colours as hex values, and they were kept.
- **A shadow instead of a border for depth.** The page has no depth. A milk plate has an outline, because milk on turquoise alone is too weak.
- **`text-wrap: balance` only for a chosen headline.** All section headings use it; they were looked at in pictures at 390, 820, 1100 and 1440 px.

Followed to the letter: a movement started by a key is never animated. «Yes» by Enter or Space changes the row at once.

## 6. What was measured

- 21 rows, 182 plates from one list: 26 lean, 7 lie, 20 wait. Computer and phone have drawings of their own, and both are counted. A script finds the angle of every leaning plate: the first one at which its rounded corner or its side touches the next plate. It refuses a plate that leans on nothing, enters another plate or leaves the ground, also in every counted picture of the way over.
- «Yes» sends the first plate over by 39 degrees. In the browser the last plate lay flat about 739 ms after the touch. «Undo» is set to 340 ms.
- Windows: 320, 344, 360, 375, 390, 393, 412, 430, 600, 700, 820, 1000, 1024, 1089, 1280, 1366, 1440, 1920, and 640 × 450 for a zoom of 200 %, and 1440 with less motion; before and after «Yes».
- The request, the row and «Yes» end at 642 px on a phone of 390 × 844 and at 607 px on one of 360 × 640.
- The h1 is 125 px at 1440, the largest h2 85. 1076 words, 34 headings. The nearest strange word to a plate: 30 px.
- A font that comes 1.5 s late moves the first screen by 0.0010 at most.
- The mouse walks to «Yes», «Undo» and back in 14 steps at 1280, 1440 and 1920 px: the scene moves by 0 px. A copy that was broken on purpose moves by 300 px and is refused in every run. The mouse was also laid on 18 things to press down the page; none gives way.

| Pair | Colours | Ratio | Needs |
| --- | --- | --- | --- |
| words on the ground | `#17123A` on `#5CCFC6` | 9.46 | 4.5 |
| words on a plate that waits | `#FFFBF0` on `#B3124F` | 6.52 | 4.5 |
| words on a dark plate | `#FFFBF0` on `#17123A` | 17.15 | 4.5 |
| words on a milk plate, and at night | `#17123A` on `#FFFBF0` | 17.15 | 4.5 |
| words on a call | `#5CCFC6` on `#17123A` | 9.46 | 4.5 |
| a dark plate on the ground | `#17123A` on `#5CCFC6` | 9.46 | 3 |
| a plate that waits on the ground | `#B3124F` on `#5CCFC6` | 3.59 | 3 |
| the outline of a milk plate on the ground | `#17123A` on `#5CCFC6` | 9.46 | 3 |
| the outline of a milk plate on the plate | `#17123A` on `#FFFBF0` | 17.15 | 3 |
| a milk plate at night | `#FFFBF0` on `#17123A` | 17.15 | 3 |
| the outline of a plate that waits at night | `#FFFBF0` on `#17123A` | 17.15 | 3 |

The lowest pair of words and ground seen in the pictures of the page: 6.52 : 1.

| Pressed | What it does | |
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
| Link «Read the whole review» | opens `DIRECTION.md` beside the page | PASS |
| Link «Get Fractera free» | leads to https://fractera.ai | PASS |
| Button «Yes» | the first plate leans on the second, the second on the third, to the edge; all turn milk; the line says «All five are set now.» | PASS |
| Button «Undo» | the row stands up again, the question is asked again | PASS |
| Keys on the scene: Enter, Space, Escape | Enter and Space say yes, Escape takes it back, at once and without a movement | PASS |
| Question «Do I need a server?» | opens and closes, by mouse and by Enter | PASS |
| Question «Do I need to code?» | opens and closes, by mouse and by Enter | PASS |
| Question «Which AI models work?» | opens and closes, by mouse and by Enter | PASS |
| Question «What computer do I need?» | opens and closes, by mouse and by Enter | PASS |
| Question «Can my team use it?» | opens and closes, by mouse and by Enter | PASS |
| Question «Is it really free?» | opens and closes, by mouse and by Enter | PASS |
| Question «What does Telegram see?» | opens and closes, by mouse and by Enter | PASS |

## 7. Not checked

A real telephone, Safari, Firefox, a screen reader, a visitor who tries it by hand, and the opinion of a stranger. Of the skill's list of things that are often forgotten, a page for wrong addresses, legal links and a cookie notice are not part of this preview.

## 8. What stands in for something else

The five reminders, the 47 notes and the speech are made up, and the page says so. Every button that installs leads to https://fractera.ai.
