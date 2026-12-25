# Themes: one plate, another sheet

How this page is made with the skill `design-system-patterns` of wshobson/agents. The tables are written by `plate/build.mjs` from `plate/themes.css`; nothing in them is typed by hand.

## 1. The idea

A part of the page never knows a colour. It knows a name: `ground`, `text`, `plate`, `accent`. A theme says what the name means today. The page draws this rule: a stencil plate whose holes
stay as they are, and a sheet behind it that can be changed. It is also what Fractera does: the assistant has cut everything out and laid the sheet behind it, and one hole stays bare until you say yes.

Three levels, each points only to the one before it:

1. **Paints**, {{paints}} raw values. No part may name one.
2. **Themes**, {{names}} names, the contract. Day, Night and Shop each give a value to every one of them. Shop is another brand: other colours and square corners.
3. **Parts**, {{parts}} names such as `button-ground`. They point to the contract, never to a paint.

## 2. The contract

| Name | Day | Night | Shop |
|---|---|---|---|
{{contract}}

| Name of a part | Takes |
|---|---|
{{partlist}}

`plate/build.mjs` fails when a theme leaves a name without a value, when a part takes a raw value or a paint past its name, when a name points nowhere or in a circle, when a name is used by nobody, when a
theme sets anything but names, and when the stylesheet of the page asks which theme it is.

## 3. Contrast in all three themes

| Where | Pair | Day | Night | Shop | Needed |
|---|---|---|---|---|---|
{{contrast}}

The lowest pair of words and ground: {{low}} : 1.

## 4. The choice

- Three real radios. `:root:has(#theme-night:checked)` gives the names other values; no script takes part. In a browser without `:has` the page stays in Day.
- The theme changes at once, without a fade.
- The page does not follow the device by itself. Its cover and its pictures in the catalog show Day, and the page has to be the same for everyone who comes from them. Day stands first for everybody; the rest is a choice.
- The names of the parts are written again in every scope of a theme (`:root, .as-day, .as-night, .as-shop`). A custom property is counted where it is written: said only on `:root`, `button-ground` would keep the
  accent of the page inside a panel of another theme. The section «Open code.» shows three themes side by side, and this is what makes it work.

## 5. The plate

- `plate/shapes.py` is the one list: outline, shapes, places, bridges, filled or bare. `plate/cut.py` makes {{drawings}} drawings of it. Every plate is one path with real holes; the sheet is one drawing behind it.
- A true stencil: what stands inside a hole hangs on bridges. The script fails when a piece hangs on nothing, when a bridge is thinner than 6 px on a phone of 320 or a tablet of 700, when two shapes touch, when
  the sheet leaves a filled shape open or shows in a bare one.
- The holes are the same to the pixel in all themes: the page carries each plate once, and a theme has no way to touch it.
- Slots, the second half of the skill: a plate is a part with open places that somebody else fills. The same `plate` takes a shop, a month, a night; the button takes a link or a button.

## 6. Type

Sofia Sans, one variable family: 1000 for headings and numerals, 440 for text. It is plain and solid, a little engineered, drawn for the city of Sofia, and its heaviest weight stands up to a flat plate without stencil forms.
Its zero is plain. The numerals 1, 2, 3 and the question mark on the plates are its own outlines with bridges cut through. There is no second family.

## 7. What the skill offers and a static page cannot take

- **The React provider** (`ThemeProvider`, `useTheme`): there is no React here. The radios do its work.
- **The kept choice** (`localStorage`): it needs a script that runs before the first paint, and it would make two visitors see two pages. A reload brings Day back.
- **The system theme** (`prefers-color-scheme`): see part 4.
- **Style Dictionary**, the pipeline from Figma to CSS, iOS and Android: one page has one platform, and `themes.css` is its source.
- **Class Variance Authority, Radix Slot, polymorphic and headless components**: they are React code. Their idea stays in the button: a base, variants, states.

## 8. Mistakes we met in its own code

Read on 2026-12-25.

1. `references/details.md`, Pattern 1: `--text-secondary` points to `--color-gray-600`, and that sample never defines it. The words silently take the colour of what is around them.
2. `references/design-tokens.md`, the CSS output: the same with `--color-white`, `--color-gray-600`, `--color-gray-200` and four more of the dark theme.
3. `references/design-tokens.md`: the light theme has `success`, `warning` and `danger`, the dark one has none of them; and its `accent.subtle` points to `blue.950`, which the list of paints does not have. This is what a contract is for.
4. `references/theming-architecture.md`: the light `--color-text-subtle`, #94a3b8 on white, has {{subtle}} : 1. The `foreground.subtle` of `design-tokens.md`, #a3a3a3 on white, has {{gray}} : 1. Text needs 4.5.
5. `references/theming-architecture.md`, `.button-primary`: the text is `white` by hand while the accent changes with the theme. {{whitelight}} : 1 in the light theme, {{whitedark}} in the dark one, {{whitehover}} under the mouse. Here
   `on-accent` is a name of the contract.
6. The same file: `@media (prefers-contrast: high)`. The value is called `more`; the rule never works.
7. `references/component-architecture.md`: the accordion uses `AccordionItemContext` and `useAccordionItemContext`, and neither is written anywhere.
