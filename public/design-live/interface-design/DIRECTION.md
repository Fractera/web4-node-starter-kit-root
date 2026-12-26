# The direction, and the review

This page was made with the skill `interface-design` of dammyjay93 (MIT). It is a skill for product screens: dashboards, admin panels, tools, settings. It says of itself: «Not for: Landing pages, marketing sites, campaigns, brand-only work.» This page is a landing. The skill was used outside its own field, and part 6 says what of it still held.

The numbers in this file are filled in by `cabinet/build.mjs` from the measured page.

## 1. Before the first drawing

The skill says: explore first, propose after. This part was written and committed before the first drawing existed, and it has not been edited since.

### Intent

- **Who is this human?** Someone who does not write code and has heard that an assistant can live in Telegram. They read on a phone, between two other things. Five minutes ago a question was left open in some chat; in five minutes they will be busy again. This is an assumption drawn from the landing's own words. Nobody measured the visitors.
- **What must they accomplish?** Understand one thing: it prepares, I say yes. Then take the link.
- **What should it feel like?** Like a heavy old cabinet in a workshop: everything is shut and in its place, so the one drawer that stands out is seen from across the room. Warm, dark, quiet, certain. Not cosy and not antique.

### Domain

A cabinet with drawers of different heights. The front line all shut drawers end on. The pull. The carcase that holds a drawer by its last fifth. A paper label. A tray of dated cards. The empty slot behind a drawer that is out. The push of a hand that sends it home.

### Color world

What you would see if you stood in front of it: dark stained oak; the same oak where hands have rubbed it lighter; the darkness inside an open slot; straw-coloured paper of a label; the same paper worn; one apricot thing somebody left for you. Six colours, five of them of one hue.

### Signature

One drawer stands out, and it is what waits for you. Pressing «Yes» slides it home. In a product that does things on its own and stops before the last step, this is the last step.

### Defaults, and what replaces them

| The obvious choice | Instead |
| --- | --- |
| A picture of a phone with a chat at the right of the headline | A cabinet as tall as the window, and one drawer that comes out of it towards the headline |
| Six equal cards with an icon each | One cabinet of six drawers of six heights; two of them stand out |
| Dark ground, several accents, soft shadows for depth | One hue in steps of a whisper, one accent with one meaning, no shadow at all |

### Direction

The words are the landing of Fractera. The drawing is one cabinet that is built differently in every section. Rank comes from weight and colour before size. Depth comes from surface steps and a thin seam; nothing is lifted by a shadow.

### The checkpoint of the scene

```
Intent:     a person with a minute to spare decides one thing; it should feel certain
Hierarchy:  the drawer that stands out. It wins by colour (the only apricot), by reach and by the empty room above and below it
Palette:    stained oak, rubbed oak, the dark of a slot, paper, worn paper, apricot: all from a cabinet and what lies in it
Depth:      surface steps and a seam. A side view has no light and no shadow
Surfaces:   four browns of one hue, a step lighter and a step darker than the ground; the slot is the darkest
Typography: Work Sans, 800 for what leads, 600 for names, 430 for text; three ranks can share one size
Spacing:    base 8 px; tight inside a drawer (16 to 24), wide between the parts of the page (128 to 160)
```

### The typeface

Work Sans, variable from 100 to 900. It goes back to the plain grotesques of the years before 1930, the letters of tool catalogues and printed labels, and it was redrawn for reading on a screen. The skill builds rank by weight, so a family with a long, even range of weights is the first need; the hours of the night scene need numerals of one width, and it has them; its zero is plain. Libre Franklin was tried beside it and put aside: the file we could use has no numerals of one width. Not Inter, because the skill names it as the default. No page of this showcase has used Work Sans.

### Two contradictions, settled before drawing

- The skill lifts things with layered shadows and presses a button to 97 % of its size. This page is flat. Of the four depth strategies the skill offers, one is surface steps without shadows, and this one is taken. A pressed button changes colour and keeps its size.
- The skill allows captions of 11 and 12 px. Here nothing is under 13 px, because the readers hold a phone.

The order can be seen in git: these words are commit `10f9e3f`, the page as first drawn is commit `63d84b2`, the mended page comes after both. The question the skill puts to a person at this point, «Does that direction feel right?», was not asked: the idea, the colours and the scene came with the task. The intent, the domain, the names, the typeface and the build of every cabinet were decided here.

## 2. The first review: the page as first drawn

Judged unchanged, commit `63d84b2`, in pictures at 1440, 820 and 390 px, then measured. The skill gives four checks and a longer review with six lenses.

### The four checks

| Check | On the first drawing |
| --- | --- |
| **Swap.** Would another font or a standard layout feel different? | Yes for the cabinets: each is counted from what it says. No for the table and the questions: they could stand on any page. They are meant to be quiet |
| **Squint.** Is the rank still there with blurred eyes? | Yes on the first screen: the orange drawer first, the headline second. **No in «What it does» and in the night:** the drawers that stood out lay on each other and became one orange field |
| **Signature.** Five places where it can be pointed at | The scene. Posting and paying. «Send?». The three openings at 07:00. The drawer with the last button. The first request in step three is a sixth |
| **Token.** Do the names belong to this world? | Half. `--carcase`, `--inside`, `--label`, `--seam`, `--waiting` do. `--front-a` to `--front-d` could be anybody's |

### The six lenses

| Lens | Found | Weight |
| --- | --- | --- |
| A. Hierarchy | One thing leads on the first screen. The second button is only an outline, the facts are small and worn | passed |
| A. Hierarchy | «Post it?» was 25 px beside a sentence of 45. The question is the thing a person answers, and it looked like a remark | should fix |
| A. Hierarchy | Neighbouring orange drawers ran into one | should fix |
| B. Type and colour | A scale of 4 : 3 and four weights. Numerals of one width for the hours | passed |
| B. Type and colour | The headline was set so tight that its letters touched, and the tail of the «g» in «Telegram» stood in the line below | should fix |
| C. Surfaces and depth | One hue, four quiet steps, one strategy | passed |
| D. Rhythm | Beside the four drawers of «Open code.» half a screen was empty, and the squint drawing stood alone below | should fix |
| D. Rhythm | The words on the two waiting jobs were centred, all other words start at the left | should fix |
| E. States | Every button has a rest, a hover, a pressed and a focus state. Nothing can be disabled, loading or empty here | passed |
| E. States | **On a phone «Yes» could not be pressed.** The empty layer for the line that comes later lay over it. No picture shows this; the measuring did | blocker |
| F. Reuse and content | Real buttons, links and `details`. No control was rebuilt | passed |
| F. Reuse and content | The last button said «GetFracterafree» | should fix |
| F. Reuse and content | On a phone the first hour of the night did not fit its drawer | should fix |

**The verdict on the first drawing: not approved.** One blocker is enough.

## 3. What was mended

| Seen | Mended |
| --- | --- |
| «Yes» was covered on a phone | The layer lets every touch through; only «Undo» on it can be pressed |
| Orange drawers ran together | A seam in the colour of the ground parts them |
| «Post it?» was small | The question has the size of the sentence and differs by weight alone |
| The headline was too tight and touched the next line | Looser letters, and the row below stands lower |
| Centred words on two drawers | They start at the left |
| The empty half screen | The squint drawing stands there. It was redrawn too: at first it was a cross that nobody could read |
| «GetFracterafree» | The spaces are back |
| The first hour of the night | Shorter words |
| `--front-a` to `--front-d` | `--oak`, `--oak-shade`, `--oak-rubbed`, `--oak-stain` |

## 4. The second review

The mended page was measured in every window and looked at again.

| Seen | Mended |
| --- | --- |
| Words stood 15 to 27 px from a drawer in «What it does», in the night, beside «Send?» and under the steps | All stand 29 px away or more |
| On narrow phones the last words under the house were cut by their own cabinet. The measuring had missed it, because cut words still have a place | More room, and the measuring now looks for words that are cut |
| In a still of the movement «Undo» lay on the orange drawer while it slid past | The next line comes 250 ms after the touch, when the drawer is past it; the measuring looks at every picture of the way |
| When the font came late, the line of four facts broke elsewhere and pushed the page down by a line | The break is fixed on a phone |

The four checks again:

| Check | Now |
| --- | --- |
| Swap | As before. The table and the questions stay plain on purpose |
| Squint | Holds. The page shows the test of the first scene in «Open code.». The headline is left out of that small drawing; on the real screen it is the second thing one sees |
| Signature | 9 drawers stand out, in six places |
| Token | The colours pass. The sizes `--s0` to `--s8` and the units `--ux` and `--uy` still have the names of any project |

**Against the approval bar: approved by the agent that drew it, with the exceptions of part 5.** That is not the word of a design lead, and nobody else has judged it by this list.

### Found by the core after we had handed the page over

| Seen | Mended |
| --- | --- |
| On a phone the pull of the drawer that had gone home hung about 5 px to the left of its face, and at 320 px the edge of that drawer was a double line. It took its distance from the drawing for a computer, and it was moved to its place instead of being drawn there | The drawer is now drawn shut among its neighbours and moved out from there. The measuring compares it with the shut drawers beside it, in a picture, at every window: the largest difference is 0.0 px, more than 1 is refused |

## 5. The rules this page does not follow, and why

- **Shadows to lift things.** The page is a flat side view. The skill allows surface steps without shadows, and that is the strategy here.
- **A pressed button at 97 % of its size.** It changes colour and keeps its size.
- **An accent of about 10 %.** The orange covers 16.2 % of the first screen and 7.9 % of the page. The first screen has one job, and this is it.
- **Quiet borders.** The seam is 2 px and clearly seen. The browns are so near to each other that without it the shut drawers would melt into the ground.
- **Four levels of text colour.** There are two, straw and worn straw; weight and size make the rest.
- **Sizes of 11 and 12 px.** Nothing is under 13.
- **Only `transform` and `opacity` move.** The colour of the drawer changes too, in 90 ms at the end of its way.
- **Less than 300 ms.** The slide takes 270 ms. With the words fading first the whole answer takes 350 ms.
- **The system file at `.interface-design/system.md`.** It is `SYSTEM.md` beside this page.

## 6. A skill outside its field: what still held

**Held.** Naming the one focal thing out loud, for every section. Rank by weight and colour before size. Surfaces of one hue. One accent with one meaning. Colours from a place that exists. The four checks: two of them failed at first and found real faults.

**Did not fit.** Its density and its base of 14 px are made for people who work in a screen all day. Its states for loading, empty and error have nothing to describe here. It has no word about a headline, an offer or the order of a landing; those came from the landing's own text and from the rules of this showcase. It wants one focal thing for a view, and a landing is many views: here every section has its own.

## 7. How a cabinet is built

- 22 drawings from one list, 107 drawers: 89 shut, 18 waiting. Computer and phone have drawings of their own, and both are counted.
- The script refuses: neighbours whose heights differ by less than 8 %, a drawer that stands out and does not wait, one that waits and is shut, one with less than a fifth of its length inside, another number of open drawers than promised, words that leave their drawer. The build refuses orange on anything else.
- Where nothing waits, nothing stands out: in the house, in the memory, in the first two steps and in the four drawers of the skill.
- A shut drawer has less than 3 : 1 against the ground: oak `#5B3121` 1.23, oak-shade `#3E1C11` 1.13, oak-rubbed `#663A28` 1.41, oak-stain `#512A1B` 1.09. That is wanted. Its seam (2 px, 3 : 1 or better) and its words carry it.
- The drawers of the night are as high as the minutes they took: 00:20 (40), 01:45 (85), 02:40 (55), 04:35 (115), 06:10 (95), 07:00 (50). Together 440, from 23:40 to 07:00.

## 8. What was measured

- Windows: 320, 344, 360, 375, 390, 393, 412, 430, 600, 700, 820, 1000, 1024, 1089, 1280, 1366, 1440, 1920, and 640 × 450 for a zoom of 200 %, and 1440 with less motion; before and after «Yes».
- The drawer, the request and «Yes» end at 497 px on a phone of 390 × 844 and at 467 px on one of 360 × 640.
- The h1 is 142 px at 1440, the largest h2 80. 1153 words, 33 headings. The last heading ends 40 px or more above the end of its section.
- «Yes»: the words fade first, the drawer starts after 95 ms and was home 320 ms after the touch. «Undo»: the drawer was within 14 px of its place after 120 ms. Under a mouse it gives 10 px.
- A font that comes 1.5 s late moves the first screen by 0.0045 at most.
- The mouse walks to «Yes», «Undo» and back in 14 steps at 1280, 1440 and 1920 px: the scene moves by 0 px. A copy that was broken on purpose moves by 300 px and is refused in every run.
- Distance is asked of words on the ground, 28 px. Words on a drawer have to stay inside it.

| Pair | Colours | Ratio | Needs |
| --- | --- | --- | --- |
| words on the ground | `#F7E9BF` on `#4A2417` | 11.16 | 4.5 |
| quiet words on the ground | `#DCC59A` on `#4A2417` | 8.03 | 4.5 |
| words at night | `#F7E9BF` on `#241009` | 15.06 | 4.5 |
| quiet words at night | `#DCC59A` on `#241009` | 10.84 | 4.5 |
| words on straw | `#4A2417` on `#F7E9BF` | 11.16 | 4.5 |
| words on the drawer that waits | `#4A2417` on `#FF8A3D` | 5.76 | 4.5 |
| words on oak | `#F7E9BF` on `#5B3121` | 9.11 | 4.5 |
| quiet words on oak | `#DCC59A` on `#5B3121` | 6.56 | 4.5 |
| words on oak-shade | `#F7E9BF` on `#3E1C11` | 12.59 | 4.5 |
| quiet words on oak-shade | `#DCC59A` on `#3E1C11` | 9.06 | 4.5 |
| words on oak-rubbed | `#F7E9BF` on `#663A28` | 7.89 | 4.5 |
| quiet words on oak-rubbed | `#DCC59A` on `#663A28` | 5.68 | 4.5 |
| words on oak-stain | `#F7E9BF` on `#512A1B` | 10.23 | 4.5 |
| quiet words on oak-stain | `#DCC59A` on `#512A1B` | 7.36 | 4.5 |
| the drawer that waits on the ground | `#FF8A3D` on `#4A2417` | 5.76 | 3 |
| the drawer that waits at night | `#FF8A3D` on `#241009` | 7.77 | 3 |
| a seam on the ground | `#A9835C` on `#4A2417` | 3.91 | 3 |
| the outline of the last button on its drawer | `#4A2417` on `#FF8A3D` | 5.76 | 3 |

The lowest pair of words and ground seen in the pictures of the page: 5.68 : 1.

| Pressed | What it does | |
| --- | --- | --- |
| Link «Skip to the content» | scrolls to the section `#content` | PASS |
| Link «Fractera» | leads to https://fractera.ai | PASS |
| Link «Your data» | scrolls to the section `#home` | PASS |
| Link «Questions» | scrolls to the section `#faq` | PASS |
| Link «Code» | leads to https://github.com/Fractera/web4-node-starter-kit | PASS |
| Link «Get Fractera free» | leads to https://fractera.ai | PASS |
| Link «See how it works» | scrolls to the section `#jobs` | PASS |
| Link «See how it works» | scrolls to the section `#jobs` | PASS |
| Link «Get the link» | leads to https://fractera.ai | PASS |
| Link «Read the code» | leads to https://github.com/Fractera/web4-node-starter-kit | PASS |
| Link «Read the whole review» | opens `DIRECTION.md` beside the page | PASS |
| Link «Get Fractera free» | leads to https://fractera.ai | PASS |
| Button «Yes» | the request fades, the drawer slides home until its front is flush and takes a quiet brown; the line says «It goes to your channel at noon.» | PASS |
| Button «Undo» | the drawer comes out again, the request can be read again | PASS |
| Keys on the scene: Enter, Space, Escape | Enter and Space say yes or take it back, Escape takes it back, at once and without a movement; the focus goes to the button that is there | PASS |
| Question «Do I need a server?» | opens and closes, by mouse and by Enter | PASS |
| Question «Do I need to code?» | opens and closes, by mouse and by Enter | PASS |
| Question «Which AI models work?» | opens and closes, by mouse and by Enter | PASS |
| Question «What computer do I need?» | opens and closes, by mouse and by Enter | PASS |
| Question «Can my team use it?» | opens and closes, by mouse and by Enter | PASS |
| Question «Is it really free?» | opens and closes, by mouse and by Enter | PASS |
| Question «What does Telegram see?» | opens and closes, by mouse and by Enter | PASS |

## 9. Not checked

A real telephone, Safari, Firefox, a screen reader, a visitor who tries it by hand, and the opinion of a designer. One browser engine was used, Chromium.

## 10. What stands in for something else

The post, the 58 cards, the talk and the call to Mum are made up, and the page says so. «Yes» on this page posts nothing. Every button that installs leads to https://fractera.ai.
