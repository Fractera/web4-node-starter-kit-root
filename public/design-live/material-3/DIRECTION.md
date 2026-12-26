# The scalloped edge: how this page was drawn

The page was drawn by the rules of the skill `material-3` of hamen/material-3-skill (version 1.1.1, MIT, Copyright (c) 2026 CWTI Ltd). The skill retells Material Design 3, which is Google's. Google did not write the skill and has nothing to do with this page. Every rule quoted here is taken from the files of the skill, not from Google's own pages. Numbers come from the scripts in `shapes/`; where a judgement is ours, it says so.

## The idea

A shape with a wavy, scalloped edge is not settled yet: it waits for you. At your yes its waves draw in, and it is smooth: settled. Everything that is done has a smooth edge.

- That is the skill: a small set of named shapes, one seed of colour, depth by tone.
- It is Fractera too: the assistant prepares, and only your yes makes it final.
- The burnt orange means «waits for you» and nothing else. 9 shapes on the page wait. The buttons that call to install are the darkest tone of the seed.
- Between the two there is a third state, used only for the night and for the three steps: waves that are already shallower and not orange. Something is still being done there, and nobody has to answer.
- The words are the landing of Fractera. The idea lives in the drawing and in small captions.

The idea, the seed and the scene came with the task. The typeface, the exact tones, the forms and places of the shapes and the captions were our choice.

## One seed and every colour made from it

The seed is `#D6249F`: hue 344.7, strength 0.234 in OKLCH, tone 49.6. A tone is the lightness L* from 0 to 100, as in the skill.

**These tones are our own count.** The skill counts them with Google's library and its colour space HCT. We used no library: `shapes/colour.mjs` keeps the hue and the strength of the seed in OKLCH, looks for the lightness that gives the asked tone, and lowers the strength only where a screen cannot show it. The official tool may give slightly different numbers.

The accent is the same strength turned by 60 degrees, to hue 44.7. The files of the skill do not say how far the third row is turned; the 60 degrees are ours.

| Row | Tone asked | Colour | Tone measured | Its work here |
|---|---|---|---|---|
| seed | 6 | `#2F001F` | 6.4 | the night |
| seed | 10 | `#3D002A` | 10.3 | words, buttons to install |
| seed | 20 | `#620046` | 20.2 | one of the six jobs |
| seed | 30 | `#890064` | 30.0 | second words |
| seed | 40 | `#B40083` | 40.2 | one of the six jobs |
| seed | 48 | `#D11C9B` | 47.9 | what is settled |
| seed | 60 | `#F64ABB` | 60.0 | what settles at night |
| seed | 72 | `#FF89D0` | 72.0 | lines, shapes that rest |
| seed | 80 | `#FFAEDC` | 80.0 | a room in the house |
| seed | 84 | `#FFBFE3` | 84.0 | a hill on it |
| seed | 88 | `#FFD0E9` | 88.1 | the ground |
| seed | 95 | `#FFECF6` | 95.1 | the lighter ground |
| seed | 98 | `#FFF7FB` | 97.9 | words on what is settled |
| accent | 20 | `#581E00` | 20.1 | words on it at night |
| accent | 40 | `#A24000` | 40.2 | what waits, under a mouse |
| accent | 46 | `#B94A00` | 45.9 | what waits for you |
| accent | 76 | `#FFA67E` | 76.1 | what waits at night |
| accent | 98 | `#FFF8F5` | 98.0 | words on what waits |

The names of the roles are the skill's. By day and, in one section, at night:

| Role | Day | Night |
|---|---|---|
| `surface` | p88 `#FFD0E9` | p6 `#2F001F` |
| `surface-bright` | p95 `#FFECF6` | p10 `#3D002A` |
| `on-surface` | p10 `#3D002A` | p95 `#FFECF6` |
| `on-surface-variant` | p30 `#890064` | p80 `#FFAEDC` |
| `surface-container` | p84 `#FFBFE3` | p20 `#620046` |
| `surface-container-highest` | p72 `#FF89D0` | p30 `#890064` |
| `outline-variant` | p72 `#FF89D0` | p30 `#890064` |
| `primary` | p48 `#D11C9B` | p60 `#F64ABB` |
| `on-primary` | p98 `#FFF7FB` | p6 `#2F001F` |
| `tertiary` | t46 `#B94A00` | t76 `#FFA67E` |
| `on-tertiary` | t98 `#FFF8F5` | t20 `#581E00` |
| `inverse-surface` | p10 `#3D002A` | p95 `#FFECF6` |
| `inverse-on-surface` | p95 `#FFECF6` | p10 `#3D002A` |

Where our tones are not those of its table: the ground is 88 and not 98, because a nearly white page would hide the seed; it comes from the row of the seed and not from a neutral row. What is settled has 48 and not 40, so that it is brighter than a button. The accent has 46 and not 40, because at 40 this orange turns brown.

## Every pair, measured

Contrast by WCAG 2, two decimals, cut and never rounded up. Text needs 4.5, a shape that means a state needs 3. The three columns are the three seeds a visitor can choose in the section about the open code; the first is the page.

| Pair | On the page | Orchid | Teal | Blue | Needs |
|---|---|---|---|---|---|
| words on the ground | `#3D002A` on `#FFD0E9` | 12.54 | 12.64 | 12.49 | 4.5 |
| second words on the ground | `#890064` on `#FFD0E9` | 6.87 | 6.90 | 6.85 | 4.5 |
| words on the lighter ground | `#3D002A` on `#FFECF6` | 15.08 | 15.13 | 15.05 | 4.5 |
| second words on the lighter ground | `#890064` on `#FFECF6` | 8.26 | 8.26 | 8.25 | 4.5 |
| words on a hill | `#3D002A` on `#FFBFE3` | 11.21 | 11.28 | 11.21 | 4.5 |
| second words on a hill | `#890064` on `#FFBFE3` | 6.14 | 6.16 | 6.15 | 4.5 |
| words at night | `#FFECF6` on `#2F001F` | 16.28 | 16.34 | 16.21 | 4.5 |
| second words at night | `#FFAEDC` on `#2F001F` | 10.81 | 10.90 | 10.80 | 4.5 |
| words on what is settled | `#FFF7FB` on `#D11C9B` | 4.58 | 4.58 | 4.57 | 4.5 |
| words on what waits | `#FFF8F5` on `#B94A00` | 4.94 | 4.94 | 4.92 | 4.5 |
| words on it under the mouse | `#FFF8F5` on `#A24000` | 6.11 | 6.16 | 6.14 | 4.5 |
| words on what waits at night | `#581E00` on `#FFA67E` | 6.87 | 6.87 | 6.81 | 4.5 |
| «Yes» | `#B94A00` on `#FFF8F5` | 4.94 | 4.94 | 4.92 | 4.5 |
| «Yes» under a mouse | `#581E00` on `#FFF8F5` | 12.49 | 12.53 | 12.44 | 4.5 |
| «Yes» under a finger | `#581E00` on `#FFA67E` | 6.87 | 6.87 | 6.81 | 4.5 |
| a button to install | `#FFD0E9` on `#3D002A` | 12.54 | 12.64 | 12.49 | 4.5 |
| the same under a mouse | `#FFD0E9` on `#890064` | 6.87 | 6.90 | 6.85 | 4.5 |
| what waits, on the ground | `#B94A00` on `#FFD0E9` | 3.82 | 3.83 | 3.78 | 3 |
| what waits, on the lighter ground | `#B94A00` on `#FFECF6` | 4.59 | 4.58 | 4.55 | 3 |
| what waits, on a hill | `#B94A00` on `#FFBFE3` | 3.41 | 3.41 | 3.39 | 3 |
| what waits, at night | `#FFA67E` on `#2F001F` | 9.65 | 9.67 | 9.59 | 3 |
| what is settled, on the ground | `#D11C9B` on `#FFD0E9` | 3.55 | 3.54 | 3.53 | 3 |
| what is settled, on the lighter ground | `#D11C9B` on `#FFECF6` | 4.27 | 4.24 | 4.25 | 3 |
| what is settled, on a hill | `#D11C9B` on `#FFBFE3` | 3.17 | 3.16 | 3.16 | 3 |
| what settles at night | `#F64ABB` on `#2F001F` | 5.79 | 5.86 | 5.80 | 3 |

In the finished page the colour under every word was read again from a picture, at 320, 390, 820, 1024 and 1440 px: 25 different pairs, the weakest 4.58.

## The scale of type

One typeface in five steps, as the skill has them. Sizes in px.

| Step | Where | Computer | Phone |
|---|---|---|---|
| display | the headline, the last heading | 104 and 152 at 1440 | 12.4 % of the width, 43 at 390 |
| headline | headings of sections, the promise under «Knows you» | 84, 48 | 44, 34 |
| title | small headings, the table | 28, 26 | 25, 20 |
| body | text, second text | 20, 18 | 18, 16 |
| label | buttons | 20 | 18 |

The skill's own body is 16 and its label 14: made for an app held in the hand, small for a page that is read. Nothing here is under 13 px.

**Not Roboto.** The skill calls Roboto the right default and says that the advice to avoid it does not apply. It also says how to replace it, by two names, brand and plain. Every page of this showcase has a face of its own, so both names hold Parkinsans, by Red Stone, SIL OFL 1.1, one variable file of 27.0 KB, weights 300 to 800. Its o is nearly a circle, so the words stand in round shapes as if they were made for them; its a and g are drawn with enough will to be grown-up. The zero is plain. Weights used: 800, 700, 600, 400.

Until our file arrives, the words stand in a font of the device, resized to ours:

| Name | Font of the device | Size |
|---|---|---|
| Head Spare | Arial Bold | 109.38% |
| Head Spare Roboto | Roboto Bold | 114.77% |
| Text Spare | Arial | 114.23% |
| Text Spare Roboto | Roboto | 113.94% |

With a font that comes 1.2 seconds late the first screen moves by 0.0048 at most, at 320, 360, 390, 430, 820 and 1440 px.

## The scale of corners

- `full`: every button, every circle, every pill.
- In the drawings a corner is part of a form and follows the size of the window, so the named steps of 4 to 48 cannot be used there. This is a rule we do not follow; see below.
- No corner of a style sheet stands outside the scale; the script refuses it.

## The shapes

One formula, `shapes/shape.mjs`: a few corners, a radius that rounds them, a number of waves, their height, their depth from 0 to 1. One corner is a circle, two a pill, four a square, five a house. The page moves its scene with the same function.

- The hollows between the waves always lie on the smooth outline. A shape that settles only draws its crests in, so it never comes nearer to the words in it.
- Waves run along the edge at one length and one height, round corners too.
- 40 shapes: 9 wait, 7 are settling, 6 are settled, 18 are ground, rooms and notes.
- The script refuses a kink, a wave of another height than its neighbours, an outline that crosses itself, a smooth shape that is not true, a scalloped shape that does not wait, a waiting one that is smooth, two waiting ones where one is promised, equal neighbours in the band of the six jobs, a hole between them, and a night that does not grow smoother. The scene is tested at 21 depths.
- The six jobs are not placed by hand: each is pushed towards the others until 4 to 6 units are left.
- The night is true to its clock. The area of a shape is the number of things finished by that hour. The task itself is invented.

**Shapes that change into one another do not exist for the web** in this system. The skill says so and offers a change of the corner radius instead. That cannot make waves, so the movement here is drawn by our own script.

## One press, as measured

A browser without a window, 1440 x 900, 35 pictures in the first 600 ms. Five presses in a row; this is the one in the middle by its length. The clock starts when the finger comes down.

| ms | Depth of the waves |
|---|---|
| 0 | 1.00 |
| 50 | 0.99 |
| 100 | 0.80 |
| 150 | 0.52 |
| 200 | 0.35 |
| 300 | 0.16 |
| 400 | 0.07 |
| 600 | 0.00 |

- First change after 25 ms, half of the way after 166 ms, the new line can be read after 244 ms, everything still after 609 ms. «Undo» takes 317 ms.
- The curve is the skill's «emphasized» one, `cubic-bezier(0.2, 0, 0, 1)`, with its duration `long4`, 600 ms, and `medium2`, 300 ms, for the way back.
- «Yes» stays where it was, and the next press is taken at any moment.
- By a key, on a phone and for whoever asks for less motion the change happens at once.

| What was pressed | By | What must happen | What did |
|---|---|---|---|
| «Yes» by Enter | key | at once, nothing moves | as promised |
| Enter again | key | at once, nothing moves | as promised |
| Escape | key | at once, nothing moves | as promised |
| «Yes» by Space, Tab, «Undo» by Space | key | at once, nothing moves | as promised |
| Enter and Escape as fast as it goes | key | at once, nothing moves | as promised |
| Escape in the middle | mouse, then key | wavy again at once | as promised |
| «Yes» twice at once | finger | at once | as promised |
| «Yes» twice at once | mouse | stays yes, nothing happens twice | as promised |
| «Yes» again while the waves draw in | finger | at once | as promised |
| «Yes» again when it is still | finger | at once | as promised |
| «Undo» while the request fades | finger | at once | as promised |
| «Yes» again while the waves draw in | mouse | stays yes, the waves go on | as promised |
| «Undo» in the middle | finger | at once | as promised |
| «Yes» while the waves come back | finger | at once | as promised |
| «Yes», «Undo», «Yes» as fast as it goes | finger | at once | as promised |
| «Yes» again when it is still | mouse | stays yes | as promised |
| «Undo» while the request fades | mouse | wavy again | as promised |
| «Undo» in the middle | mouse | the waves come back from where they are | as promised |
| «Yes» while the waves come back | mouse | they draw in from where they are | as promised |
| «Yes», «Undo», «Yes» as fast as it goes | mouse | the last press wins | as promised |

A mouse walked to «Yes» and «Undo» in small steps at 1280, 1440 and 1920 px and pressed the place where the button stood when it set off: scene and button moved by 0 px. In a copy broken on purpose the scene moved by 368 px, and the walk refused it. 21 things to press were passed over by the mouse, and none gave way.

## Which widths the page answers

The five classes of the skill, and what changes at each border:

| Class | From | What changes |
|---|---|---|
| compact | 0 | one column; the shape under the headline takes the whole width; Telegram and Claude stand under the house; the night runs down; margins 20 |
| medium | 600 | drawings of a tablet; small headings in two columns; margins 40 |
| expanded | 840 | the first screen side by side; heading and text of a section in two columns |
| large | 1200 | drawings of a computer; the notes and the row of tones beside their text; margins 56 |
| extra-large | 1600 | larger headings and text, margins 88 |

Looked at in 22 windows, on both sides of every border: 320, 344, 360, 375, 390, 412, 430, 599, 600, 768, 820, 839, 840, 1024, 1199, 1200, 1280, 1366, 1440, 1599, 1600, 1920 px, and at 200 % zoom. On a phone the request and «Yes» are on the first screen: «Yes» ends at 515 px of 844, 481 of 640 at 360 px, 441 of 640 at 320 px.

Words keep at least 16 px to the edge of a shape, before «Yes», after it and after «Undo». A button has at least 12 px of free ground and is at least 48 px high. The narrowest space between two words of a heading is 0.20 of the size of its letters, read from 1078 places.

## The audit, twice

The skill scores a page in ten parts, 0 to 10 each; 7 and more pass, 4 to 6 warn. Both scores are ours.

### As first drawn, commit `80d8dfe`: 60 of 100

| Part | Score | | Why |
|---|---|---|---|
| Color tokens | 6 | warn | Every colour comes from the seed and carries the name of a role; the style sheet holds no raw colour. But at 390 and 820 px the words of «Knows you» lay on the huge orange shape: a pair nobody meant. The orange, tone 40, looked brown. |
| Typography | 7 | pass | Five steps, two names for the typeface, sizes as variables. Sizes are larger than the skill's, and the headline has a size of its own. |
| Shape | 6 | warn | Buttons are full, one formula for the rest. The two openings stood out of the wall of the house; two shapes of the night and two of the steps ran into each other. |
| Elevation | 9 | pass | Depth is tone alone. No shadow anywhere. |
| Components | 5 | warn | Plain HTML that follows the filled and the outlined button; no component of the system, and a whole tone in the place of its state layers. |
| Layout | 4 | warn | The five classes were there. At 1440 px the headline touched the scene and the question of the morning lay on its first answer; at 390 and 820 px the huge shape covered text and showed four waves, not two. |
| Navigation | 4 | warn | Three links in a small top bar on a computer; under 1200 px two of them were simply gone. |
| Motion | 8 | pass | The skill's curve and its durations by name. No springs. |
| Accessibility | 4 | warn | Buttons of 48 px and more, visible focus, one heading level after another. But at 390 px the headline was cut by the window, and dark words stood on dark orange. |
| Theming | 7 | pass | Roles on the root, a dark scheme for one section, three seeds for another. The page does not follow the dark setting of a device. |

### Finished: 74 of 100

| Part | Score | | Why |
|---|---|---|---|
| Color tokens | 8 | pass | Every pair is measured for all three seeds. The drawings name a tone and not always a role, and the ground is darker than the skill's table has it. |
| Typography | 7 | pass | As before: the five steps are kept, the sizes are ours. |
| Shape | 8 | pass | Every outline is tested, nothing runs into anything. The corners of the drawings are not the named steps. |
| Elevation | 9 | pass | Depth is tone alone. No shadow anywhere. |
| Components | 5 | warn | Not changed: still plain HTML. |
| Layout | 8 | pass | Looked at on both sides of every border; no word is cut or covered. The drawings are wider than the skill allows for content. |
| Navigation | 6 | warn | The three links stay down to 600 px. On a phone only the link to the code is left. There is no bar, rail or drawer, by choice. |
| Motion | 8 | pass | Measured picture by picture; no movement for a key, a phone or a wish for less. No springs. |
| Accessibility | 8 | pass | Contrast read from pictures, buttons of 48 px and more, keys tried, 200 % zoom. No screen reader and no person has tried it. |
| Theming | 7 | pass | As before: the device's dark setting is not followed. |

Mended in between, the heaviest first: the headline was cut at 390 px; the huge shape lay on the words of its section on phones and tablets; the headline touched the scene on a computer; edges of the hills ran through text; the question of the morning lay on its first answer; two shapes of the night and two of the steps ran into each other; the orange was brown; the openings of the house stood out of its wall.

## Rules this page does not follow

- **Its components.** No web component and no library, so buttons, the table and the questions are plain HTML with the names of its roles. This costs the score most.
- **Navigation.** A navigation bar, a rail or a floating button belongs to an app with several screens. This is one page: three links at the top are enough. We did not put them in for show.
- **A dark scheme of its own.** The night is a dark scheme for one section. The page does not follow the dark setting of a device, because day and night mean something here.
- **Content no wider than 840 to 1040.** Text keeps to 32 em at most, but the drawings use the whole window.
- **Corners in the drawings** follow the size of the window and not the named steps.
- **Springs.** The newest movement of the system is made of springs. On the web the skill itself falls back on a curve and a duration, and so do we.
- **State layers.** The skill lays 8 % of the text colour over what the mouse is on. Here a whole tone is changed instead.

## What could not be checked

A real telephone, Safari, Firefox, Windows, a foldable device, a screen reader, people. Whether our tones differ from Google's tool, and by how much: we did not run it. Whether the skill retells Google's rules rightly: we read the skill and not the pages behind it.
