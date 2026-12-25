# Three layers and one mobile

How this page was made by the method of the skill Design System (nextlevelbuilder/ui-ux-pro-max-skill, MIT). A raw value is given a
purpose, a purpose is given to a part of the page. This file is written by `layers/build.mjs` from `layers/tokens.json` and the finished
page; the guard `node layers/build.mjs --check` is red when either is stale.

The mobile on the first screen is the same drawing: the top rod is the raw values, the arms under it are the purposes, the plates are the
parts. Turn one purpose and everything that hangs from it follows.

- 46 raw values, 54 purposes, 85 values of 15 parts.
- Morning and Night change 9 purposes. No raw value changes and no part is rewritten by hand.
- No part takes a raw value directly, the guard refuses it. The skill's own starter file is looser: its button takes its padding from the raw layer.

## Every raw value, its purposes, its parts

A purpose with a set in brackets takes that raw value only in that set. Without brackets it is Day, and every set that says nothing else.

| Raw value | Is | Purposes | Values of the parts |
|---|---|---|---|
| color.vermilion | `#F04A24` | color.ground, color.ready (morning), color.press (morning), color.request (night), color.ready (night), color.press (night) | page-ground, plate-request-fill, plate-ready-fill, yes-fill, button-fill, switch-on-text |
| color.ink | `#15120F` | color.text, color.steel, color.request, color.on-ready, color.on-waiting, color.press, color.on-press (morning), color.ground (night), color.on-request (night), color.on-press (night) | page-ground, page-text, page-focus, steel-color, plate-request-fill, plate-request-text, plate-ready-text, plate-waiting-text, yes-fill, yes-text, button-fill, button-text, button-line, switch-line, switch-on-fill, switch-on-text, switch-off-text, room-wall, table-line, question-line |
| color.white | `#FFFFFF` | color.on-request, color.waiting, color.on-press, color.on-agreed, color.text (night), color.steel (night) | page-text, page-focus, steel-color, plate-request-text, plate-waiting-fill, plate-agreed-text, yes-text, yes-undo-fill, button-text, button-line, switch-line, switch-on-fill, switch-off-text, room-wall, table-line, question-line |
| color.blush | `#F9DED4` | color.ready, color.ground (morning) | page-ground, plate-ready-fill, switch-on-text |
| color.green | `#12704A` | color.agreed | plate-agreed-fill, yes-undo-text |
| shadow.wall | `10px 20px 12px rgb(21 18 15 / .26)` | shadow.fall | plate-shadow |
| shadow.dark | `10px 20px 12px rgb(0 0 0 / .7)` | shadow.fall (night) | plate-shadow |
| space.2 | `0.5rem` | space.close | name-gap |
| space.3 | `0.75rem` | space.between-buttons | button-gap |
| space.4 | `1rem` | space.between-lines, space.inside-switch | switch-side, table-space, question-space |
| space.5 | `1.25rem` | space.on-first-screen | headline-gap, headline-beside |
| space.6 | `1.5rem` | space.inside-button | button-side |
| space.8 | `2rem` | space.between-groups | section-gap, headline-top |
| space.12 | `3rem` | space.beside-steel | section-beside |
| space.edge | `clamp(1.25rem, 4vw, 5.5rem)` | space.margin | page-margin |
| space.air | `clamp(4.5rem, 7.5vw, 10rem)` | space.between-sections | section-space |
| space.thumb | `3.25rem` | space.touch | button-height, switch-height, question-height |
| size.text | `clamp(1.0625rem, 0.4vw + 0.85rem, 1.375rem)` | voice.read | page-size |
| size.lead | `clamp(1.1875rem, 0.7vw + 0.85rem, 1.75rem)` | voice.open | lead-size, question-size |
| size.large | `clamp(1.375rem, 2vw, 2.5rem)` | voice.name | name-size |
| size.huge | `clamp(1.9rem, 4.7vw, 6rem)` | voice.say | heading-size |
| size.poster | `min(6.9vw, 11.5svh)` | voice.promise | headline-size |
| size.poster-phone | `clamp(2.6rem, 14vw, 7rem)` | voice.promise-phone | headline-size-phone |
| size.cut | `19px` | voice.on-plate | plate-size |
| size.cut-large | `34px` | voice.on-last-plate | plate-size-large |
| size.cut-mid | `26px` | voice.on-heavy-plate | plate-size-mid |
| weight.text | `440` | stress.read | page-weight |
| weight.bold | `700` | stress.name | name-weight, plate-weight, button-weight |
| weight.heavy | `880` | stress.say | headline-weight, heading-weight |
| width.wide | `125%` | stress.say-width | headline-width, heading-width |
| line.hair | `1px` | line.rule | table-line-width, question-line-width |
| line.steel | `3px` | line.wire | steel-width, button-line-width, switch-line-width, room-wall-width |
| leading.tight | `0.98` | stress.say-leading | headline-leading, heading-leading |
| leading.open | `1.5` | stress.read-leading | page-leading |
| radius.round | `99rem` | shape.press | button-radius, switch-radius |
| time.turn | `420ms` | motion.answer | page-repaint, steel-dip, plate-turn |
| time.sway | `2600ms` | motion.rest | steel-sway |
| place.axis | `66%` | place.axis | steel-axis |
| place.axis-phone | `1rem` | place.axis-phone | steel-axis-phone |
| place.screen | `max(560px, min(80svh, 52vw))` | place.hanging-height | mobile-height |
| place.sheet | `44rem` | place.hanging-width-phone | mobile-width-phone |
| place.line | `34em` | place.reading-line | section-line |
| place.house | `52.8%` | place.room | room-width |
| angle.breath | `0.5deg` | motion.near | steel-breath-angle |
| angle.dip | `1.6deg` | motion.touch | steel-touch-angle |
| angle.swing | `3.4deg` | motion.agreed | steel-swing-angle |

## What each set changes

| Purpose | Day | Morning | Night |
|---|---|---|---|
| color.ground | vermilion | blush | ink |
| color.ready | blush | vermilion | vermilion |
| color.press | ink | vermilion | vermilion |
| color.on-press | white | ink | ink |
| color.text | ink | as by day | white |
| color.steel | ink | as by day | white |
| color.request | ink | as by day | vermilion |
| color.on-request | white | as by day | ink |
| shadow.fall | wall | as by day | dark |

## Colours in pairs

Contrast of every text and its ground, 4.5 : 1 or more in all three sets. White on vermilion would be 3.68 : 1, so ink stands there.
Green beside vermilion is hard to tell apart for some people: the plate also turns over, its outline is mirrored and it says «Agreed».

| Text | Ground | morning | day | night |
|---|---|---|---|---|
| page-text | page-ground | 14.60 | 5.07 | 18.66 |
| steel-color | page-ground | 14.60 | 5.07 | 18.66 |
| plate-request-text | plate-request-fill | 18.66 | 18.66 | 5.07 |
| plate-ready-text | plate-ready-fill | 5.07 | 14.60 | 5.07 |
| plate-waiting-text | plate-waiting-fill | 18.66 | 18.66 | 18.66 |
| plate-agreed-text | plate-agreed-fill | 6.10 | 6.10 | 6.10 |
| yes-text | yes-fill | 5.07 | 18.66 | 5.07 |
| yes-undo-text | yes-undo-fill | 6.10 | 6.10 | 6.10 |
| button-text | button-fill | 5.07 | 18.66 | 5.07 |
| switch-on-text | switch-on-fill | 14.60 | 5.07 | 18.66 |
| switch-off-text | page-ground | 14.60 | 5.07 | 18.66 |

## The arms

The weight of a plate is the area of its outline; the turning force is weight times distance from the pivot. The pivot of every arm is
counted, none is placed by hand. The guard reads the finished page, not the plan, and fails when left and right differ by more than half a
percent, when a wire crosses a plate or a word, when two plates touch or a word leaves its plate. The worst arm is 0.20 % off: places are
rounded to a tenth of a unit. The arm «is» leans on purpose, and the guard asks that it leans to its heavy side.

| Drawing | Arm | Left | Right | Off |
|---|---|---|---|---|
| hero-wide | top | 16651058 | 16654995 | 0.02 % |
| hero-wide | left | 2336069 | 2335739 | 0.01 % |
| hero-wide | right | 2764662 | 2760442 | 0.15 % |
| hero-wide | low | 1965860 | 1969753 | 0.20 % |
| hero-narrow | top | 2162545 | 2159792 | 0.13 % |
| hero-narrow | right | 648595 | 649888 | 0.20 % |
| is-wide | is | 55650634 | 2089132 | leans 13 degrees |
| is-narrow | is | 1756909 | 719433 | leans 13 degrees |
| could-wide | could | 15086618 | 15085484 | 0.01 % |
| could-narrow | could | 1785806 | 1784873 | 0.05 % |
| jobs-wide | jobs | 30403573 | 30405407 | 0.01 % |
| jobs-narrow | jobs | 4623061 | 4620328 | 0.06 % |
| memory-wide | memory | 10384192 | 10386572 | 0.02 % |
| memory-narrow | memory | 1291516 | 1292953 | 0.11 % |
| home-wide | home | 4210842 | 4211107 | 0.01 % |
| home-wide | home-a | 845435 | 845181 | 0.03 % |
| home-wide | home-b | 1062244 | 1062896 | 0.06 % |
| home-narrow | home | 904455 | 903930 | 0.06 % |
| hours-wide | hours | 16797248 | 16797419 | 0.00 % |
| hours-narrow | hours | 1542687 | 1543197 | 0.03 % |
| steps-wide | steps | 22178231 | 22174304 | 0.02 % |
| steps-wide | steps-a | 5357547 | 5361525 | 0.07 % |
| steps-narrow | steps | 1723929 | 1722654 | 0.07 % |
| last-wide | last | 22671290 | 22671668 | 0.00 % |
| last-wide | last-a | 5255093 | 5255578 | 0.01 % |
| last-wide | last-b | 1358184 | 1357614 | 0.04 % |
| last-wide | last-c | 1635280 | 1636559 | 0.08 % |
| last-narrow | last | 1885436 | 1885164 | 0.01 % |

## The order of the sections

`search-slides.py` was asked five times: for a strategy, for «problem», «vision», «comparison» and «cta».

- Taken: the strategy «Nancy Duarte Sparkline», what is against what could be, twice, then the new state. It came second; the first
  answer, a case study with a customer's quote, was refused: this page has no customer to quote. «What is» leans, «what could be» is level;
  «You forgot it» and the old plate are the second pair; the last arm is the new state.
- Taken: «Pattern Break: YES» between «problem» and «vision» (the lean and the level), a table for the comparison, a last screen with one call.
- Refused: a gradient behind the call and white text on it (the page is flat, and white fails on vermilion); a background photograph from
  Pexels (nothing is loaded from other sites); «Scarcity Urgency» («Only so many available»): it would be a lie; `animate-pulse` and
  `animate-fade-up`: nothing here moves before a person does something; a grid of cards for «problem».

## What the first script gave

`generate-tokens.cjs` on `tokens.json`, the output as it is:

```css
/* Design Tokens - Auto-generated */
/* Do not edit directly - modify tokens.json instead */

/* === PRIMITIVES === */
:root {
  --primitive-color-vermilion: #F04A24;
  --primitive-color-ink: #15120F;
  --primitive-color-white: #FFFFFF;
  --primitive-color-blush: #F9DED4;
  --primitive-color-green: #12704A;
  --primitive-shadow-wall: 10px 20px 12px rgb(21 18 15 / .26);
  --primitive-shadow-dark: 10px 20px 12px rgb(0 0 0 / .7);
  --primitive-space-2: 0.5rem;
  --primitive-space-3: 0.75rem;
  --primitive-space-4: 1rem;
  --primitive-space-5: 1.25rem;
  --primitive-space-6: 1.5rem;
  --primitive-space-8: 2rem;
  --primitive-space-12: 3rem;
  --primitive-space-edge: clamp(1.25rem, 4vw, 5.5rem);
  --primitive-space-air: clamp(4.5rem, 7.5vw, 10rem);
  --primitive-space-thumb: 3.25rem;
  --primitive-size-text: clamp(1.0625rem, 0.4vw + 0.85rem, 1.375rem);
  --primitive-size-lead: clamp(1.1875rem, 0.7vw + 0.85rem, 1.75rem);
  --primitive-size-large: clamp(1.375rem, 2vw, 2.5rem);
  --primitive-size-huge: clamp(1.9rem, 4.7vw, 6rem);
  --primitive-size-poster: min(6.9vw, 11.5svh);
  --primitive-size-poster-phone: clamp(2.6rem, 14vw, 7rem);
  --primitive-size-cut: 19px;
  --primitive-size-cut-large: 34px;
  --primitive-size-cut-mid: 26px;
  --primitive-weight-text: 440;
  --primitive-weight-bold: 700;
  --primitive-weight-heavy: 880;
  --primitive-width-wide: 125%;
  --primitive-line-hair: 1px;
  --primitive-line-steel: 3px;
  --primitive-leading-tight: 0.98;
  --primitive-leading-open: 1.5;
  --primitive-radius-round: 99rem;
  --primitive-time-turn: 420ms;
  --primitive-time-sway: 2600ms;
  --primitive-place-axis: 66%;
  --primitive-place-axis-phone: 1rem;
  --primitive-place-screen: max(560px, min(80svh, 52vw));
  --primitive-place-sheet: 44rem;
  --primitive-place-line: 34em;
  --primitive-place-house: 52.8%;
  --primitive-angle-breath: 0.5deg;
  --primitive-angle-dip: 1.6deg;
  --primitive-angle-swing: 3.4deg;
}

/* === SEMANTIC === */
:root {
  --color-ground: #F04A24;
  --color-text: #15120F;
  --color-steel: #15120F;
  --color-request: #15120F;
  --color-on-request: #FFFFFF;
  --color-ready: #F9DED4;
  --color-on-ready: #15120F;
  --color-waiting: #FFFFFF;
  --color-on-waiting: #15120F;
  --color-press: #15120F;
  --color-on-press: #FFFFFF;
  --color-agreed: #12704A;
  --color-on-agreed: #FFFFFF;
  --shadow-fall: 10px 20px 12px rgb(21 18 15 / .26);
  --space-margin: clamp(1.25rem, 4vw, 5.5rem);
  --space-between-sections: clamp(4.5rem, 7.5vw, 10rem);
  --space-between-groups: 2rem;
  --space-between-lines: 1rem;
  --space-close: 0.5rem;
  --space-touch: 3.25rem;
  --space-beside-steel: 3rem;
  --space-on-first-screen: 1.25rem;
  --space-inside-button: 1.5rem;
  --space-between-buttons: 0.75rem;
  --space-inside-switch: 1rem;
  --voice-promise: min(6.9vw, 11.5svh);
  --voice-promise-phone: clamp(2.6rem, 14vw, 7rem);
  --voice-say: clamp(1.9rem, 4.7vw, 6rem);
  --voice-name: clamp(1.375rem, 2vw, 2.5rem);
  --voice-open: clamp(1.1875rem, 0.7vw + 0.85rem, 1.75rem);
  --voice-read: clamp(1.0625rem, 0.4vw + 0.85rem, 1.375rem);
  --voice-on-plate: 19px;
  --voice-on-last-plate: 34px;
  --voice-on-heavy-plate: 26px;
  --motion-answer: 420ms;
  --motion-rest: 2600ms;
  --motion-touch: 1.6deg;
  --motion-near: 0.5deg;
  --motion-agreed: 3.4deg;
  --place-axis: 66%;
  --place-axis-phone: 1rem;
  --place-reading-line: 34em;
  --place-room: 52.8%;
  --place-hanging-height: max(560px, min(80svh, 52vw));
  --place-hanging-width-phone: 44rem;
  --stress-read: 440;
  --stress-read-leading: 1.5;
  --stress-say: 880;
  --stress-say-width: 125%;
  --stress-say-leading: 0.98;
  --stress-name: 700;
  --line-wire: 3px;
  --line-rule: 1px;
  --shape-press: 99rem;
}

/* === COMPONENTS === */
:root {
  --page-ground: #F04A24;
  --page-text: #15120F;
  --page-margin: clamp(1.25rem, 4vw, 5.5rem);
  --page-size: clamp(1.0625rem, 0.4vw + 0.85rem, 1.375rem);
  --page-weight: 440;
  --page-leading: 1.5;
  --page-repaint: 420ms;
  --page-focus: #15120F;
  --section-space: clamp(4.5rem, 7.5vw, 10rem);
  --section-gap: 2rem;
  --section-beside: 3rem;
  --section-line: 34em;
  --headline-size: min(6.9vw, 11.5svh);
  --headline-size-phone: clamp(2.6rem, 14vw, 7rem);
  --headline-weight: 880;
  --headline-width: 125%;
  --headline-leading: 0.98;
  --headline-gap: 1.25rem;
  --headline-top: 2rem;
  --headline-beside: 1.25rem;
  --heading-size: clamp(1.9rem, 4.7vw, 6rem);
  --heading-weight: 880;
  --heading-width: 125%;
  --heading-leading: 0.98;
  --name-size: clamp(1.375rem, 2vw, 2.5rem);
  --name-weight: 700;
  --name-gap: 0.5rem;
  --lead-size: clamp(1.1875rem, 0.7vw + 0.85rem, 1.75rem);
  --steel-color: #15120F;
  --steel-width: 3px;
  --steel-sway: 2600ms;
  --steel-dip: 420ms;
  --steel-axis: 66%;
  --steel-axis-phone: 1rem;
  --steel-touch-angle: 1.6deg;
  --steel-breath-angle: 0.5deg;
  --steel-swing-angle: 3.4deg;
  --plate-request-fill: #15120F;
  --plate-request-text: #FFFFFF;
  --plate-ready-fill: #F9DED4;
  --plate-ready-text: #15120F;
  --plate-waiting-fill: #FFFFFF;
  --plate-waiting-text: #15120F;
  --plate-agreed-fill: #12704A;
  --plate-agreed-text: #FFFFFF;
  --plate-shadow: 10px 20px 12px rgb(21 18 15 / .26);
  --plate-size: 19px;
  --plate-size-large: 34px;
  --plate-weight: 700;
  --plate-turn: 420ms;
  --plate-size-mid: 26px;
  --yes-fill: #15120F;
  --yes-text: #FFFFFF;
  --yes-undo-fill: #FFFFFF;
  --yes-undo-text: #12704A;
  --button-fill: #15120F;
  --button-text: #FFFFFF;
  --button-line: #15120F;
  --button-line-width: 3px;
  --button-height: 3.25rem;
  --button-side: 1.5rem;
  --button-radius: 99rem;
  --button-weight: 700;
  --button-gap: 0.75rem;
  --switch-line: #15120F;
  --switch-on-fill: #15120F;
  --switch-on-text: #F04A24;
  --switch-off-text: #15120F;
  --switch-line-width: 3px;
  --switch-height: 3.25rem;
  --switch-side: 1rem;
  --switch-radius: 99rem;
  --room-wall: #15120F;
  --room-wall-width: 3px;
  --room-width: 52.8%;
  --table-line: #15120F;
  --table-line-width: 1px;
  --table-space: 1rem;
  --question-line: #15120F;
  --question-line-width: 1px;
  --question-height: 3.25rem;
  --question-space: 1rem;
  --question-size: clamp(1.1875rem, 0.7vw + 0.85rem, 1.75rem);
  --mobile-height: max(560px, min(80svh, 52vw));
  --mobile-width-phone: 44rem;
}
```

- It writes the end value everywhere: `--button-fill` holds a colour, not a link to its purpose. In the browser the layers are flat; the
  chain lives in the JSON, so a change of one raw value needs one more run of the script.
- It knows one theme, `dark`. The page has three sets, so `build.mjs` runs it once more for each and renames that rule. The results stand in
  `layers/tokens.css`, 29 values in each set.
- A theme's rule holds only what differs from the base. A set inside another set would let the outer one leak in (the night and the morning
  stand side by side in «Said at 23:40»), so each rule here restates every value that any set changes.

## What the second script gave

`validate-tokens.cjs --dir layers`, the output as it is, only the path of the folder on the machine cut to `layers` (exit code 1):

```text
Scanning layers for token violations...

⚠️  Found 3 potential token violations:

📁 layers/page.css
   Line 113: Hardcoded rem value
   Found: : 68.01rem
   Suggestion: Use var(--space-*) or var(--font-size-*) token
   Context: @media (min-width: 68.01rem) and (hover: hover) and (prefers-reduced-motion: no-

   Line 135: Hardcoded rem value
   Found: : 68rem
   Suggestion: Use var(--space-*) or var(--font-size-*) token
   Context: @media (max-width: 68rem) {

   Line 160: Hardcoded rem value
   Found: : 68rem
   Suggestion: Use var(--space-*) or var(--font-size-*) token
   Context: @media (max-width: 68rem), (hover: none) {


📊 Summary:
   Hardcoded rem value: 3
```

- Called wrong: all of them. They are the widths in `@media`, and CSS does not allow a variable there.
- Missed: it does not open an .html file. Asked about the page itself it answers «No token violations found» though the page holds every
  value, so the rules of this page live in `layers/page.css`, where it can read them.
- Missed: it looks only right after a colon. `padding: 0 12px` or `min(100%, 40px)` would pass. The page's own count of values written by hand
  finds 14, all left on purpose: the widths in `@media`, the zero angles and times of rest, the one pixel of text kept for screen readers,
  the small lift of an underline, the height of the first screen and of the wire above the last arm. Plain multipliers inside `calc()` are not counted.

| Line of page.css | Value | Where |
|---|---|---|
| 2 | `0deg` | `@property --t { syntax: "<angle>"; inherits: true; initial-value: 0deg }` |
| 10 | `.2em` | `a { color: inherit; text-underline-offset: .2em }` |
| 13 | `1px` | `.vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%)` |
| 13 | `1px` | `.vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%)` |
| 44 | `0deg` | `.arm { --t: 0deg; transform: rotate(var(--t)) }` |
| 58 | `100svh` | `.hero { min-height: 100svh; padding-block: var(--headline-top) var(--section-space); align` |
| 108 | `100vh` | `.last .scene::before { content: ""; position: absolute; left: var(--steel-axis); width: va` |
| 113 | `68.01rem` | `@media (min-width: 68.01rem) and (hover: hover) and (prefers-reduced-motion: no-preference` |
| 120 | `0s` | `.face, .back { transition: transform calc(var(--plate-turn) / 2) ease-in calc(var(--plate-` |
| 121 | `0s` | `.back { transition-delay: 0s, calc(var(--plate-turn) / 2) }` |
| 122 | `0s` | `.hero:has(#yes:checked) .face { transition-delay: 0s, calc(var(--plate-turn) / 2) }` |
| 127 | `0deg` | `0%, 100% { --t: 0deg }` |
| 135 | `68rem` | `@media (max-width: 68rem) {` |
| 160 | `68rem` | `@media (max-width: 68rem), (hover: none) {` |

The coordinates inside the drawings are not values of the design: they are counted from the areas of the plates (`layers/scenes.mjs`,
`layers/draw.mjs`).

## Why Mona Sans

A mobile is wire and cut sheet: thin lines and big plain masses. Mona Sans has both in one variable file. At 125 % width and weight 880 its
letters are broad flat shapes, close to the plates; at 100 % and 440 they are quiet enough for a table. No earlier page of this showcase uses it.
