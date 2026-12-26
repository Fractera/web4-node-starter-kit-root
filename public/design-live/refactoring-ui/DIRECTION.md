# How this page was drawn

This page was made with the skill `refactoring-ui` of wondelai/skills (MIT). The skill retells the book «Refactoring UI» by Adam Wathan and Steve Schoger. They did not write this skill, and the words quoted here are the skill's, not the book's.

Its core sentence: «Design in grayscale first. Add color last.» So git holds this page twice: whole in greys, then with one colour. The numbers in this file are filled in by `sky/build.mjs` from the lists and from the measured page.

## 1. Before the first drawing

This part was written and committed (`2dd5e0b`) before the first drawing existed.

**Who looks, and at what.** Someone who does not write code, on a phone, between two other things, often in daylight. They have a few seconds. This is an assumption drawn from the landing's own words; nobody measured the visitors.

**The fixed points.** Her words, word for word where the task says so. Her calls lead to fractera.ai. The scene has one held thing and one «Yes». Nothing under 13 px, nothing to press under 44 px, nothing moves on a phone.

**What is seen on the first screen**

1. **First: the one balloon that is held, with the request on it.** It wins by size alone: about three quarters of the window high. It is also the darkest large thing, so it wins without its colour.
2. **Second: the headline.** The largest letters of the screen, near-black, with free ground around them.
3. **Third: «Get Fractera free».** The only filled near-black plate.

«Yes» is not a fourth thing. The cord ties it to the balloon, and the eye comes down the cord to it. The facts, the second button and the balloons that have gone are meant to be found later.

**What competes, before anything is drawn.** On a landing of this text there are nine headings, six jobs, three steps, six rows and seven questions. If each gets a box, thirty-one boxes compete. So nothing gets a box. Only two kinds of thing may be filled and dark: what waits for a yes, and a call to install.

**The order of work.** The whole page in greys first, in one commit, and scored. Then the one colour, in the next commit, and scored again. If the greys do not hold the page, the colour may not come.

**The typeface.** Red Hat Display, variable from 300 to 900. Its o, e and a are close to circles and stay open, so the letters are relatives of the thing that is drawn. Rank here is made by weight as well as by size, so a family with an even range of weights was the first need. Its zero is a plain oval and it has numerals of one width for the hours of the night. Outfit, Urbanist, Figtree, Albert Sans and Kumbh Sans were set beside it with the same headline. No page of this showcase has used it.

**The contradictions, settled before drawing**

- The skill gives a headline 36 px. Here it is three times that on a wide window: the headline is half of what the page has to say. The steps between the sizes stay about 1.2, so the scale is only made longer.
- The skill allows small capital labels and 12 px. Here there are none, and 13 px is the floor.
- The skill lifts things with shadows. The drawing is flat, so its own other way is used: things overlap, and lighter stands against darker.
- The skill's spacing has no 20 px. The side margin of a phone is 20 px, because 16 is tight beside a round thing and 24 takes a word from each line. It is the one exception, and the script knows it by name.

## 2. The ten steps, in short

| The skill's step | Here |
| --- | --- |
| 1. Check what you were told | The contrast figures of the task were counted again. «About» in the task became exact values: words 1A1F26 and the night 14181E became one grey, `#161B21`, so that the greys are nine and not ten. The text was held against the truth table of the brief |
| 2. List the fixed points | Her headline and nine headings, seven questions, one scene with one «Yes», no movement on a phone. In part 1 |
| 3. Find what competes | Thirty-one things could have had a box. None has. Filled and dark are only the held balloons and the calls |
| 4. Make the layout match the order | Balloon, headline, dark button. On a phone the headline comes before the balloon in the reading order, because it is the landing's promise; the balloon is still the larger thing |
| 5. Give each color one job | Red means «waits for your yes». A held balloon also stands on a straight cord in a ring, and one that has gone has an outline and a loose bent cord |
| 6. Measure every pairing | Part 5, and every word again on its real ground in a picture of the page. The lowest pair is 5.29 : 1 |
| 7. Build it to hold | All 28 balloons come from one list. Heights in the night follow from the minutes, held ones from the ground and the cord. «Yes» has a rest, a hover, a pressed and a focus state |
| 8. Make handed-over parts stand alone | `SCALES.md` holds every step of the scales and what is not on them |
| 9. Plan for no | If the colour is refused, commit `e1a5559` is a whole page. If something has to go first, it is the far balloons of the first screen, then the small drawings of «Open code.» |
| 10. Test the costliest complaint | The costliest would be a «Yes» that cannot be pressed, or that lies below the fold. On a phone of 360 by 640 it ends at 631 px. A mouse walks to it and presses it at 1280, 1440 and 1920 |

## 3. The score in greys

Commit `e1a5559`, before any colour. The skill asks eight questions and counts `round(yes / 8 × 10)`.

| Question | Yes? | Why |
| --- | --- | --- |
| Does the rank read when squinting? | yes | The page was blurred in a picture. The held balloon stands out in every scene that has one, then the headings |
| Does it work in greys? | yes | It is in greys. What is held is a dark face on a straight cord, what has gone is a pale face with an outline |
| Is there enough white space? | yes | Sections stand 128 px apart, groups 48 or 64, words of one group 8 to 24 |
| Are labels quieter than their values? | **no** | Under the small drawing «Seen first», «Seen second» and «Seen third» were large, bold and dark, and what is seen was small and grey |
| Is every distance on the scale? | yes | The script reads every margin, padding and gap and refuses any other |
| Is the width of text held? | yes | The longest line of running text is counted in letters, in every window |
| Is there enough contrast? | yes | Every word on its real ground, every state, 4.5 : 1 or more |
| Do shadows fit the height of things? | yes | There is no shadow. A nearer balloon overlaps a farther one and is darker |

**7 of 8, 9 of 10.**

In greys a held balloon had 4.62 : 1 against the ground (`#5C6572`), the darkest of those that had gone 1.81 : 1. It was the darkest large thing of every light scene. The red that replaced it has 4.61 : 1, so the order does not rest on the colour.

## 4. The score with its colour

Between the two commits one thing was mended besides the colour: the labels «Seen first», «Seen second» and «Seen third» are small and grey now, and what is seen is large and dark.

| Question | Yes? | Why |
| --- | --- | --- |
| Does the rank read when squinting? | yes | The page was blurred in a picture. The held balloon stands out in every scene that has one, then the headings |
| Does it work in greys? | yes | The colour is as light as the grey it replaced, to a hundredth of the ratio (part 3), so the rank does not rest on it |
| Is there enough white space? | yes | Sections stand 128 px apart, groups 48 or 64, words of one group 8 to 24 |
| Are labels quieter than their values? | yes | Mended: «Seen first» is small and grey, what is seen is large and dark. In the table the names of the rows are small, in the night the hour is the thing to read |
| Is every distance on the scale? | yes | The script reads every margin, padding and gap and refuses any other |
| Is the width of text held? | yes | The longest line of running text is counted in letters, in every window |
| Is there enough contrast? | yes | Every word on its real ground, every state, 4.5 : 1 or more |
| Do shadows fit the height of things? | yes | There is no shadow. A nearer balloon overlaps a farther one and is darker |

**8 of 8, 10 of 10.** The score is ours. Nobody else has checked it, and a full score by eight questions does not say that a page is beautiful.

**What carries the colour:** 19 things on a wide window: 9 held balloons, their 9 cords and one «Yes». Beside them it is only in the second small drawing of «Open code.», which shows this very step. The colour covers 9.3 % of the page and 18.1 % of the first screen.

## 5. Every pair, measured

Two decimals, cut and never rounded up.

| Pair | Colours | Ratio | Needed |
| --- | --- | --- | --- |
| words on the ground | `#161B21` on `#E1E4E8` | 13.57 | 4.5 |
| second words on the ground | `#4B5563` on `#E1E4E8` | 5.92 | 4.5 |
| words on the paler ground | `#161B21` on `#F1F3F5` | 15.56 | 4.5 |
| second words on the paler ground | `#4B5563` on `#F1F3F5` | 6.79 | 4.5 |
| words on a balloon that has gone, 200 | `#161B21` on `#C3C9D0` | 10.37 | 4.5 |
| words on a balloon that has gone, 300 | `#161B21` on `#B3BAC3` | 8.84 | 4.5 |
| words on a balloon that has gone, 400 | `#161B21` on `#A3ABB5` | 7.46 | 4.5 |
| words on a held balloon and on «Yes» | `#F1F3F5` on `#C8102E` | 5.28 | 4.5 |
| «Yes» under a mouse | `#F1F3F5` on `#950A21` | 8.05 | 4.5 |
| words at night | `#F1F3F5` on `#161B21` | 15.56 | 4.5 |
| second words at night | `#B3BAC3` on `#161B21` | 8.84 | 4.5 |
| words on a balloon of the night, 600 | `#F1F3F5` on `#4B5563` | 6.79 | 4.5 |
| words on a balloon of the night, 700 | `#F1F3F5` on `#2B333D` | 11.48 | 4.5 |
| words on a held balloon at night | `#161B21` on `#FF6B78` | 6.28 | 4.5 |
| a call: its words | `#E1E4E8` on `#161B21` | 13.57 | 4.5 |
| a held balloon and its cord on the ground | `#C8102E` on `#E1E4E8` | 4.61 | 3 |
| a held balloon and its cord on the paler ground | `#C8102E` on `#F1F3F5` | 5.28 | 3 |
| a held balloon at night | `#FF6B78` on `#161B21` | 6.28 | 3 |
| the outline of a balloon on the ground | `#6B7480` on `#E1E4E8` | 3.71 | 3 |
| the outline on the paler ground | `#6B7480` on `#F1F3F5` | 4.25 | 3 |
| the outline at night | `#6B7480` on `#161B21` | 3.65 | 3 |

The faces of the balloons that have gone are under 3 : 1 on the ground on purpose: they are the quiet part. Their outline carries them. At night the red of the day would have only 2.94 : 1, so the lighter step of the same scale is used there, with dark words.

## 6. What this page does against the skill, and why

| The skill | This page | Why |
| --- | --- | --- |
| A headline of 36 px | 130 px on a wide window | It is the promise of the landing and leads all other words. The steps of the scale go on by about 1.2 |
| Labels and 12 px captions, small capitals | Nothing under 13 px, no capitals | The readers hold a phone |
| Shadows show height | None. On the first screen a nearer balloon overlaps a farther one and is darker | The skill names «depth without shadows» as its own other way. A flat side view has no light |
| Spacing 4 to 64, nothing else | One exception, 20 px at the sides of a phone. Sections stand 64 + 64 px apart | 16 is tight beside a round thing, 24 takes a word from each line |
| Body text from 1.5 line height, aligned left | Kept. Only words on a balloon are centred | A balloon has no left edge to come back to |
| Red for errors, not for a main button | Red waits for your yes | Here nothing is wrong and nothing is deleted. The colour has one job on the whole page, and the main button is near-black. The colour came with the task |
| Each colour in 5 to 9 shades | Nine greys, five reds of which three are used | A scale is a store, not a duty |
| Movement of about 200 ms | 570 ms to go, 300 ms to come back | The balloon crosses half the window. Longer way, longer time; the skill says so too |

## 7. The scene

«Yes»: the request fades in 120 ms, only then the cord lets go; the balloon rises along its own line in 450 ms, starts softly and takes the grey of the others. 561 ms after the press it stands, with its lower part in sight. The line in the same place says what will happen. «Undo» is shorter, 300 ms. By a key, on a phone and for whoever asks for less motion it changes at once. Under a mouse that really moves, the balloon pulls at its cord by 6 px; a scroll under a still mouse does not wake it.

The ends of knot, cord and ring were compared in every window, before «Yes», after it, after «Undo», and in every picture of the way between. The largest gap is 0.03 px.

## 8. Checked, and not checked

Checked in Chromium without a window, at 18 widths (320, 344, 360, 375, 390, 412, 430, 600, 640, 768, 820, 844, 999, 1000, 1089, 1280, 1440, 1920), at 200 % zoom and with less motion, 60 looks in all:

- the nearest word on a balloon to its outline, counted along the curve: 20.0 px, 20 asked for;
- the nearest word on the ground to a balloon or a cord: 18 px, 16 asked for;
- the first screen of a phone: at 390 by 844 the balloon takes 88 % of the width and «Yes» ends at 744 px; at 360 by 640 it takes 82 % and ends at 631 px;
- the longest line of running text: 69 letters;
- a font that comes late moves the first screen by 0.0017 at most, 320 px included;
- a mouse that walks over the scene moves it by 0 px; in a copy that was broken on purpose, by 500 px, and the walk sees it;
- 18 things to press give no way under the mouse.

| Pressed | What it did | |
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
| Link «Read how it was drawn» | opens `DIRECTION.md` beside the page | PASS |
| Link «Get Fractera free» | leads to https://fractera.ai | PASS |
| Button «Yes» | the request fades, the cord lets go, the balloon rises and takes the grey of the others; the line says «It goes to your channel at nine.» | PASS |
| Button «Undo» | the balloon comes down to its ring, held and in its colour, and the request can be read again | PASS |
| Keys on the scene: Enter, Space, Escape | Enter and Space say yes or take it back, Escape takes it back, at once and without a movement; the focus goes to the button that is there | PASS |
| Question «Do I need a server?» | opens and closes, by mouse and by Enter | PASS |
| Question «Do I need to code?» | opens and closes, by mouse and by Enter | PASS |
| Question «Which AI models work?» | opens and closes, by mouse and by Enter | PASS |
| Question «What computer do I need?» | opens and closes, by mouse and by Enter | PASS |
| Question «Can my team use it?» | opens and closes, by mouse and by Enter | PASS |
| Question «Is it really free?» | opens and closes, by mouse and by Enter | PASS |
| Question «What does Telegram see?» | opens and closes, by mouse and by Enter | PASS |

**Found after the page was handed over,** by the main agent of the node: on a phone the line of the ground ran through both openings in the floor of the house, so they read as crossings. The line is broken there now, and the measuring reads 40 openings from pictures, on every width, and refuses a line across one. It also asked to say that the score is our own count, and to keep «pay button» on one line.

**Not checked.** The blur test was done on pictures blurred by a script and looked at by the one who drew the page. A look by somebody else belongs to the main agent of the node. No real telephone, no Safari, no Firefox, no screen reader, no person who tries it by hand.
