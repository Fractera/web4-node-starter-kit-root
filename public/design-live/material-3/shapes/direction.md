# The scalloped edge: how this page was drawn

The page was drawn by the rules of the skill `material-3` of hamen/material-3-skill (version 1.1.1, MIT, Copyright (c) 2026 CWTI Ltd). The skill retells Material Design 3, which is Google's. Google did not write the skill and has nothing to do with this page. Every rule quoted here is taken from the files of the skill, not from Google's own pages. Numbers come from the scripts in `shapes/`; where a judgement is ours, it says so.

## The idea

A shape with a wavy, scalloped edge is not settled yet: it waits for you. At your yes its waves draw in, and it is smooth: settled. Everything that is done has a smooth edge.

- That is the skill: a small set of named shapes, one seed of colour, depth by tone.
- It is Fractera too: the assistant prepares, and only your yes makes it final.
- The burnt orange means «waits for you» and nothing else. {{n_waits}} shapes on the page wait. The buttons that call to install are the darkest tone of the seed.
- Between the two there is a third state, used only for the night and for the three steps: waves that are already shallower and not orange. Something is still being done there, and nobody has to answer.
- The words are the landing of Fractera. The idea lives in the drawing and in small captions.

The idea, the seed and the scene came with the task. The typeface, the exact tones, the forms and places of the shapes and the captions were our choice.

## One seed and every colour made from it

The seed is `{{seed}}`: hue {{seedHue}}, strength {{seedStrength}} in OKLCH, tone {{seedTone}}. A tone is the lightness L* from 0 to 100, as in the skill.

**These tones are our own count.** The skill counts them with Google's library and its colour space HCT. We used no library: `shapes/colour.mjs` keeps the hue and the strength of the seed in OKLCH, looks for the lightness that gives the asked tone, and lowers the strength only where a screen cannot show it. The official tool may give slightly different numbers.

The accent is the same strength turned by 60 degrees, to hue {{accentHue}}. The files of the skill do not say how far the third row is turned; the 60 degrees are ours.

| Row | Tone asked | Colour | Tone measured | Its work here |
|---|---|---|---|---|
{{tones}}

The names of the roles are the skill's. By day and, in one section, at night:

| Role | Day | Night |
|---|---|---|
{{roles}}

Where our tones are not those of its table: the ground is 88 and not 98, because a nearly white page would hide the seed; it comes from the row of the seed and not from a neutral row. What is settled has 48 and not 40, so that it is brighter than a button. The accent has 46 and not 40, because at 40 this orange turns brown.

## Every pair, measured

Contrast by WCAG 2, two decimals, cut and never rounded up. Text needs 4.5, a shape that means a state needs 3. The three columns are the three seeds a visitor can choose in the section about the open code; the first is the page.

| Pair | On the page | Orchid | Teal | Blue | Needs |
|---|---|---|---|---|---|
{{pairs}}

In the finished page the colour under every word was read again from a picture, at 320, 390, 820, 1024 and 1440 px: {{pairsN}} different pairs, the weakest {{lowest}}.

## The scale of type

One typeface in five steps, as the skill has them. Sizes in px.

| Step | Where | Computer | Phone |
|---|---|---|---|
| display | the headline, the last heading | 104 and 152 at 1440 | 12.4 % of the width, 43 at 390 |
| headline | headings of sections, the promise under «Knows you» | 84, 48 | 44, 34 |
| title | small headings, the table | 28, 26 | 25, 20 |
| body | text, second text | 20, 18 | 18, 16 |
| label | buttons | 20 | 18 |

The skill's own body is 16 and its label 14: made for an app held in the hand, small for a page that is read. Nothing here is under {{smallest}} px.

**Not Roboto.** The skill calls Roboto the right default and says that the advice to avoid it does not apply. It also says how to replace it, by two names, brand and plain. Every page of this showcase has a face of its own, so both names hold Parkinsans, by Red Stone, SIL OFL 1.1, one variable file of {{kb}} KB, weights 300 to 800. Its o is nearly a circle, so the words stand in round shapes as if they were made for them; its a and g are drawn with enough will to be grown-up. The zero is plain. Weights used: 800, 700, 600, 400.

Until our file arrives, the words stand in a font of the device, resized to ours:

| Name | Font of the device | Size |
|---|---|---|
{{spare}}

With a font that comes 1.2 seconds late the first screen moves by {{late}} at most, at 320, 360, 390, 430, 820 and 1440 px.

## The scale of corners

- `full`: every button, every circle, every pill.
- In the drawings a corner is part of a form and follows the size of the window, so the named steps of 4 to 48 cannot be used there. This is a rule we do not follow; see below.
- No corner of a style sheet stands outside the scale; the script refuses it.

## The shapes

One formula, `shapes/shape.mjs`: a few corners, a radius that rounds them, a number of waves, their height, their depth from 0 to 1. One corner is a circle, two a pill, four a square, five a house. The page moves its scene with the same function.

- The hollows between the waves always lie on the smooth outline. A shape that settles only draws its crests in, so it never comes nearer to the words in it.
- Waves run along the edge at one length and one height, round corners too.
- {{n_shapes}} shapes: {{n_waits}} wait, {{n_settling}} are settling, {{n_still}} are settled, {{n_ground}} are ground, rooms and notes.
- The script refuses a kink, a wave of another height than its neighbours, an outline that crosses itself, a smooth shape that is not true, a scalloped shape that does not wait, a waiting one that is smooth, two waiting ones where one is promised, equal neighbours in the band of the six jobs, a hole between them, and a night that does not grow smoother. The scene is tested at 21 depths.
- The six jobs are not placed by hand: each is pushed towards the others until 4 to 6 units are left.
- The night is true to its clock. The area of a shape is the number of things finished by that hour. The task itself is invented.

**Shapes that change into one another do not exist for the web** in this system. The skill says so and offers a change of the corner radius instead. That cannot make waves, so the movement here is drawn by our own script.

## One press, as measured

A browser without a window, 1440 x 900, {{pictures}} pictures in the first 600 ms. Five presses in a row; this is the one in the middle by its length. The clock starts when the finger comes down.

| ms | Depth of the waves |
|---|---|
{{depths}}

- First change after {{answers}} ms, half of the way after {{half}} ms, the new line can be read after {{told}} ms, everything still after {{still}} ms. «Undo» takes {{back}} ms.
- The curve is the skill's «emphasized» one, `cubic-bezier(0.2, 0, 0, 1)`, with its duration `long4`, {{yesMs}} ms, and `medium2`, {{undoMs}} ms, for the way back.
- «Yes» stays where it was, and the next press is taken at any moment.
- By a key, on a phone and for whoever asks for less motion the change happens at once.

| What was pressed | By | What must happen | What did |
|---|---|---|---|
{{tried}}

A mouse walked to «Yes» and «Undo» in small steps at 1280, 1440 and 1920 px and pressed the place where the button stood when it set off: scene and button moved by {{moved}} px. In a copy broken on purpose the scene moved by {{jumped}} px, and the walk refused it. {{things}} things to press were passed over by the mouse, and none gave way.

## Which widths the page answers

The five classes of the skill, and what changes at each border:

| Class | From | What changes |
|---|---|---|
| compact | 0 | one column; the shape under the headline takes the whole width; Telegram and Claude stand under the house; the night runs down; margins 20 |
| medium | 600 | drawings of a tablet; small headings in two columns; margins 40 |
| expanded | 840 | the first screen side by side; heading and text of a section in two columns |
| large | 1200 | drawings of a computer; the notes and the row of tones beside their text; margins 56 |
| extra-large | 1600 | larger headings and text, margins 88 |

Looked at in {{looksAt}} windows, on both sides of every border: {{windows}} px, and at 200 % zoom. On a phone the request and «Yes» are on the first screen: «Yes» ends at {{yes390}} px of 844, {{yes360}} of 640 at 360 px, {{yes320}} of 640 at 320 px.

Words keep at least {{word}} px to the edge of a shape, before «Yes», after it and after «Undo». A button has at least {{air}} px of free ground and is at least {{high}} px high. The narrowest space between two words of a heading is {{words}} of the size of its letters, read from {{spacesN}} places.

## The audit, twice

The skill scores a page in ten parts, 0 to 10 each; 7 and more pass, 4 to 6 warn. Both scores are ours.

### As first drawn, commit `{{firstCommit}}`: {{firstScore}} of 100

| Part | Score | | Why |
|---|---|---|---|
{{firstRows}}

### Finished: {{lastScore}} of 100

| Part | Score | | Why |
|---|---|---|---|
{{lastRows}}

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
