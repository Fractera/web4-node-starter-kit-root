# TOKENS.md: one source, three levels

The page beside this file was drawn with the skill `tailwind-design-system` of wshobson/agents. The skill's idea: a value is said once, in the
stylesheet itself, and goes from there to every part. Its «Design Token Hierarchy» has three levels, brand, meaning and part. We ran it for real:
`pipe/tokens.css` is one `@theme` rule with {{tokens}} variables ({{l1}} + {{l2}} + {{l3}}), compiled by Tailwind {{version}}, the one that already stood in this
site's `node_modules`. No package was added or changed. Change one line of the first level, run `node pipe/build.mjs`, and the whole page follows.

This file is written by the same script, from the same variables.

## 1. Colours

| Brand | Written as | In hex | Meaning | Parts that take it |
|---|---|---|---|---|
{{colour}}

Paper and ink are neutral ends, magenta is the pipe, wine is nearly the same hue at night, the tint is the same hue nearly white. Nothing else is on the page.
Magenta is close to the strongest an ordinary screen can show at this lightness and hue: the script refuses a colour outside sRGB.

## 2. Corners

| Brand | Value | Meaning | Parts that take it |
|---|---|---|---|
{{radius}}

## 3. Time

| Brand | Value | Meaning | Parts that take it |
|---|---|---|---|
{{time}}

The curve: {{ease}}.

The rounded corners inside the drawn things (the calendar leaf, the laptop) belong to the drawing, like its lines. The band with three buttons under the page is
the site's own and keeps its own look.

The slow one fills the pipe, and empties it. The quick one is the valve that answers a mouse. Both work on a computer only: on a phone nothing moves.

## 4. Every pair, measured

| Where | Front | Ground | Contrast | Needed |
|---|---|---|---|---|
{{pairs}}

The lowest contrast of words is {{low}} : 1.

## 5. How a part is put together

The skill builds a component as base, variants, sizes, states. Three parts of the page follow it:

- **Button.** Base: ink, white words, round ends, 56 px high. Variant: quiet, only the outline. Sizes: 48 px beside the valve, and the large one that comes out of the
  pipe at the end. States: under the mouse it turns magenta; the keyboard ring is magenta.
- **Valve.** Base: a round disc wider than its pipe. Variants: shut (ink, the bar across the pipe) and open (magenta, the bar along it). Sizes: from the hand-sized one on the
  first screen to the small ones of the questions. States: near, pressed.
- **Pipe.** Base: a flat band. Variants: full, night, empty. The width is its size.

The pipe has {{valves}} valves and {{shut}} of them are shut: the post on the first screen, the shop, the cart, the posts, and «paid, posted, sent». Ink always
means «this waits for you», so buttons are ink too.

## 6. What the skill says that a static page cannot take

- **Class Variance Authority, `cn()`, Radix, React 19.** They run in a React project. Here a variant is a second class in the stylesheet.
- **The theme provider and the dark theme.** «Don't forget dark mode», says the skill. This page has one look on purpose, white ground and one strong colour, so it has no
  `.dark` rule. A second theme would be a second set of the {{l2}} meanings; the parts would not change.
- **Forms, dialogs, the popover, the grid of cards.** The page has none of them.
- **Utilities in the markup.** The skill writes `bg-primary` on the element. Tailwind made such classes from our tokens (`bg-button`, `text-valve-words`, `rounded-valve`),
  and the button and the valve take them by `@apply`. The rest of the page is ordinary CSS that reads the same variables.
- **Sizes of type and spaces are not tokens here.** They follow the width of the window, because the drawing does.

We cleared Tailwind's own palette with `--*: initial`, as the skill shows for a minimal setup, and used `@theme static`, so that every variable is in the page even
if no class asks for it.

## 7. Mistakes we met in its code

Found by reading the files on 2026-12-25 and by compiling its Quick Start with Tailwind {{version}}. The Quick Start itself compiles.

1. **The hierarchy is not in the example.** The text names three levels, brand, semantic, component. The Quick Start writes raw values straight into the semantic names, has no brand
   level, and gives `bg-primary`, a utility, as the example of a component token. One value, `oklch(14.5% 0.025 264)`, is typed six times in the light theme alone.
2. **An error text that cannot be read in the dark.** Its form field writes the error in `text-destructive`. In the dark theme that is `#8D1B19` on `#050A15`, 2.17 : 1, where
   4.5 is needed. The same red works as the ground of a button (8.63 : 1).
3. **A white gap in the dark.** `--color-ring-offset` is defined in both themes and no class of the skill reads it. The button uses `ring-offset-2` without a colour, and
   Tailwind's own default for it is `#fff`: in the dark theme the focus ring gets a white gap.
4. **Hard-coded colours in the theme provider.** It writes `#09090b` and `#ffffff` for the phone's address bar. The skill's dark ground is `#050A15`, so the two differ, and a
   change of the source does not reach the bar. Its own rule says «Don't hardcode colors».
5. **`line-t` does not survive its own advice.** The utility uses `gray-950`. After `--color-*: initial`, shown a few lines below, the build stops with «Cannot apply unknown utility
   class».
6. **Names of version 3.** `outline-none` now removes the outline in the high-contrast mode of Windows too; the old behaviour is called `outline-hidden`. `bg-gradient-to-r` still compiles,
   but the name in version 4 is `bg-linear-to-r`.
7. **`@theme inline` cuts the chain.** The skill recommends it «when referencing other CSS variables». Then the class holds the first variable directly, and a `.dark` rule that
   changes `--color-primary` no longer reaches `bg-primary`. Our levels point to each other in a plain `@theme`, and the chain stays whole.
8. **Durations are written inside each animation** (0.2 s, 0.3 s, 0.15 s), not once. Here they are tokens.

## 8. The typeface

Hubot Sans by GitHub, under the SIL Open Font License, one variable file for everything. It is technical, with a slab on the capital I and a stroke through the zero, and still
round and friendly. Its widest and heaviest cut (900 at 125 % width) is heavy enough to stand beside the pipe. The text is the same family
at 460 and normal width; a second family would have been a second source.

One character is ours. The zero of Hubot Sans has a bar across it, in every feature of the full font, and «23:40» set large read as a Greek letter. `pipe/zero.py` makes a plain
zero from its letter O: the same weight, narrowed along the font's own width axis until it is as wide as the zero it replaces. It is a font of one character, called
«Pipe Zero» because the licence reserves the name of the original. The hours stay real text, and no line moved.

Until the font arrives, the words stand in Arial or Roboto resized to the same widths, cut by cut (`pipe/fallback.py`).

## 9. What the script refuses

`node pipe/build.mjs --check` fails when a colour, a corner or a duration stands outside `tokens.css`; when a level points past the next one; when a variable is used nowhere; when
two pieces of the pipe do not meet; when a pipe crosses a word, a thing or another pipe; when a thing
stands nearer than 28 px to the words (a name beside its own thing excepted); when something is full behind a shut valve; when a branch has no end; when a number in the
words is not the number in the drawing. The list `pipe/list.mjs` holds {{pieces}} pieces for a computer, a tablet and a phone.
