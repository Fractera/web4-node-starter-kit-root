# The direction, and the review

This page was made with the skill `interface-design` of dammyjay93 (MIT). It is a skill for product screens: dashboards, admin panels, tools, settings. It says of itself: «Not for: Landing pages, marketing sites, campaigns, brand-only work.» This page is a landing. The skill was used outside its own field, and part 6 says what of it still held.

The numbers in this file are filled in by `cabinet/build.mjs` from the measured page.

## 1. Before the first drawing

{{first}}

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
| Words stood 15 to 27 px from a drawer in «What it does», in the night, beside «Send?» and under the steps | All stand {{nearest}} px away or more |
| On narrow phones the last words under the house were cut by their own cabinet. The measuring had missed it, because cut words still have a place | More room, and the measuring now looks for words that are cut |
| In a still of the movement «Undo» lay on the orange drawer while it slid past | The next line comes {{line}} ms after the touch, when the drawer is past it; the measuring looks at every picture of the way |
| When the font came late, the line of four facts broke elsewhere and pushed the page down by a line | The break is fixed on a phone |

The four checks again:

| Check | Now |
| --- | --- |
| Swap | As before. The table and the questions stay plain on purpose |
| Squint | Holds. The page shows the test of the first scene in «Open code.». The headline is left out of that small drawing; on the real screen it is the second thing one sees |
| Signature | {{outs}} drawers stand out, in six places |
| Token | The colours pass. The sizes `--s0` to `--s8` and the units `--ux` and `--uy` still have the names of any project |

**Against the approval bar: approved by the agent that drew it, with the exceptions of part 5.** That is not the word of a design lead, and nobody else has judged it by this list.

### Found by the core after we had handed the page over

| Seen | Mended |
| --- | --- |
| On a phone the pull of the drawer that had gone home hung about 5 px to the left of its face, and at 320 px the edge of that drawer was a double line. It took its distance from the drawing for a computer, and it was moved to its place instead of being drawn there | The drawer is now drawn shut among its neighbours and moved out from there. The measuring compares it with the shut drawers beside it, in a picture, at every window: the largest difference is {{away}} px, more than 1 is refused |

## 5. The rules this page does not follow, and why

- **Shadows to lift things.** The page is a flat side view. The skill allows surface steps without shadows, and that is the strategy here.
- **A pressed button at 97 % of its size.** It changes colour and keeps its size.
- **An accent of about 10 %.** The orange covers {{orangeFirst}} % of the first screen and {{orange}} % of the page. The first screen has one job, and this is it.
- **Quiet borders.** The seam is {{seam}} px and clearly seen. The browns are so near to each other that without it the shut drawers would melt into the ground.
- **Four levels of text colour.** There are two, straw and worn straw; weight and size make the rest.
- **Sizes of 11 and 12 px.** Nothing is under 13.
- **Only `transform` and `opacity` move.** The colour of the drawer changes too, in 90 ms at the end of its way.
- **Less than 300 ms.** The slide takes {{home}} ms. With the words fading first the whole answer takes {{whole}} ms.
- **The system file at `.interface-design/system.md`.** It is `SYSTEM.md` beside this page.

## 6. A skill outside its field: what still held

**Held.** Naming the one focal thing out loud, for every section. Rank by weight and colour before size. Surfaces of one hue. One accent with one meaning. Colours from a place that exists. The four checks: two of them failed at first and found real faults.

**Did not fit.** Its density and its base of 14 px are made for people who work in a screen all day. Its states for loading, empty and error have nothing to describe here. It has no word about a headline, an offer or the order of a landing; those came from the landing's own text and from the rules of this showcase. It wants one focal thing for a view, and a landing is many views: here every section has its own.

## 7. How a cabinet is built

- {{cabinets}} drawings from one list, {{drawers}} drawers: {{shut}} shut, {{waiting}} waiting. Computer and phone have drawings of their own, and both are counted.
- The script refuses: neighbours whose heights differ by less than {{apart}} %, a drawer that stands out and does not wait, one that waits and is shut, one with less than a fifth of its length inside, another number of open drawers than promised, words that leave their drawer. The build refuses orange on anything else.
- Where nothing waits, nothing stands out: in the house, in the memory, in the first two steps and in the four drawers of the skill.
- A shut drawer has less than 3 : 1 against the ground: {{whisper}}. That is wanted. Its seam ({{seam}} px, 3 : 1 or better) and its words carry it.
- The drawers of the night are as high as the minutes they took: {{night}}. Together 440, from 23:40 to 07:00.

## 8. What was measured

- Windows: {{windows}}, and 640 × 450 for a zoom of 200 %, and 1440 with less motion; before and after «Yes».
- The drawer, the request and «Yes» end at {{ends390}} px on a phone of 390 × 844 and at {{ends360}} px on one of 360 × 640.
- The h1 is {{h1}} px at 1440, the largest h2 {{h2}}. {{words}} words, {{headings}} headings. The last heading ends {{end}} px or more above the end of its section.
- «Yes»: the words fade first, the drawer starts after {{starts}} ms and was home {{done}} ms after the touch. «Undo»: the drawer was within 14 px of its place after {{rose}} ms. Under a mouse it gives {{gave}} px.
- A font that comes 1.5 s late moves the first screen by {{late}} at most.
- The mouse walks to «Yes», «Undo» and back in 14 steps at 1280, 1440 and 1920 px: the scene moves by {{moved}} px. A copy that was broken on purpose moves by {{jumped}} px and is refused in every run.
- Distance is asked of words on the ground, {{near}} px. Words on a drawer have to stay inside it.

| Pair | Colours | Ratio | Needs |
| --- | --- | --- | --- |
{{pairs}}

The lowest pair of words and ground seen in the pictures of the page: {{lowest}} : 1.

| Pressed | What it does | |
| --- | --- | --- |
{{clicks}}

## 9. Not checked

A real telephone, Safari, Firefox, a screen reader, a visitor who tries it by hand, and the opinion of a designer. One browser engine was used, Chromium.

## 10. What stands in for something else

The post, the {{notes}} cards, the talk and the call to Mum are made up, and the page says so. «Yes» on this page posts nothing. Every button that installs leads to https://fractera.ai.
