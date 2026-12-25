# The ten themes, and the one this page wears

Theme Factory (anthropics/skills, `skills/theme-factory`) draws no layout. It holds ten ready themes, shows them, waits for a choice, then
puts the chosen one on a finished thing and checks that it can be read. If none fits, it makes an eleventh. This is the record of that
road for this page, 2026-12-25. The tables are written by `journey/build.mjs` from the skill's own files.

## The ten, as the files give them

<!--j:table-->
| Theme | Four colours, as its file gives them | Headers | Body |
|---|---|---|---|
| Ocean Depths | Deep Navy `#1a2332`, Teal `#2d8b8b`, Seafoam `#a8dadc`, Cream `#f1faee` | DejaVu Sans Bold | DejaVu Sans |
| Sunset Boulevard | Burnt Orange `#e76f51`, Coral `#f4a261`, Warm Sand `#e9c46a`, Deep Purple `#264653` | DejaVu Serif Bold | DejaVu Sans |
| Forest Canopy | Forest Green `#2d4a2b`, Sage `#7d8471`, Olive `#a4ac86`, Ivory `#faf9f6` | FreeSerif Bold | FreeSans |
| Modern Minimalist | Charcoal `#36454f`, Slate Gray `#708090`, Light Gray `#d3d3d3`, White `#ffffff` | DejaVu Sans Bold | DejaVu Sans |
| Golden Hour | Mustard Yellow `#f4a900`, Terracotta `#c1666b`, Warm Beige `#d4b896`, Chocolate Brown `#4a403a` | FreeSans Bold | FreeSans |
| Arctic Frost | Ice Blue `#d4e4f7`, Steel Blue `#4a6fa5`, Silver `#c0c0c0`, Crisp White `#fafafa` | DejaVu Sans Bold | DejaVu Sans |
| Desert Rose | Dusty Rose `#d4a5a5`, Clay `#b87d6d`, Sand `#e8d5c4`, Deep Burgundy `#5d2e46` | FreeSans Bold | FreeSans |
| Tech Innovation | Electric Blue `#0066ff`, Neon Cyan `#00ffff`, Dark Gray `#1e1e1e`, White `#ffffff` | DejaVu Sans Bold | DejaVu Sans |
| Botanical Garden | Fern Green `#4a7c59`, Marigold `#f9a620`, Terracotta `#b7472a`, Cream `#f5f3ed` | DejaVu Serif Bold | DejaVu Sans |
| Midnight Galaxy | Deep Purple `#2b1e3e`, Cosmic Blue `#4a4e8f`, Lavender `#a490c2`, Silver `#e6e6fa` | FreeSans Bold | FreeSans |
<!--/j-->

The names of the typefaces and the colours are the files' own. One name and its value disagree: «Deep Purple» of Sunset Boulevard,
`#264653`, is a dark blue-green. It is used here as the value says.

## The choice

**Desert Rose.** The choice was made for the owner by the node's main agent, before the page was built. None of the ten had to be
replaced, so no eleventh theme was made.

The skill gives a thing one theme and keeps the thing. The page shows exactly that: it wears Desert Rose from the first line to the last,
and the window on the first screen lets a visitor put the other nine on the same hill, the same road and the same house.

## How each colour of Desert Rose is used

- **Dusty Rose** `#d4a5a5`, the primary colour: the ground of the page and of every second section, the sky over the last house.
- **Sand** `#e8d5c4`, the neutral ground: the other sections, the line beside a stop, every light in a window, text on burgundy.
- **Deep Burgundy** `#5d2e46`, the dark contrast: all text, the rail, the window frames, the buttons, two sections as a ground.
- **Clay** `#b87d6d`, the accent: frames of the six windows, thin rules, hills and walls. Never a letter.

No fifth colour, no tint, no gradient, no shadow. The band of the design studio under the page has colours of its own.

## The contrast, counted by a script

The rule for text here is 4.5 : 1 or more, in every size.

<!--j:contrast-->
| Pair | Ratio | On this page |
|---|---|---|
| Dusty Rose and Clay | 1.57 : 1 | never text |
| Dusty Rose and Sand | 1.52 : 1 | never text |
| Dusty Rose and Deep Burgundy | 5.00 : 1 | text |
| Clay and Sand | 2.38 : 1 | never text |
| Clay and Deep Burgundy | 3.18 : 1 | never text |
| Sand and Deep Burgundy | 7.58 : 1 | text |
<!--/j-->

## What had to be adjusted

1. **Clay lost its text role.** The skill's own showcase sets small text in clay on burgundy. The pair is under 4.5 : 1, so on this page
   clay only draws.
2. **Rose and sand do not separate shapes.** They are too close to each other, so everything that is pressed or framed has a burgundy
   edge or a burgundy ground.
3. **The typeface has a stand-in.** The theme names FreeSans Bold for headers and FreeSans for text. FreeSans is a desktop family and no
   web font of this showcase. Arimo stands in: a free family (SIL Open Font License 1.1) with the same plain skeleton, both being heirs of
   the same mid-century grotesque. It is one file for both weights, 700 and 400, and no other page of the showcase uses it.
4. **A lit window needs the lightest colour next to the darkest.** In the ten lands the house took different walls and roofs for that
   reason; its shape and its place never change.
5. **The order of the four colours is not an order of use.** The files name a ground, an accent and a text colour in different places, so
   each land was coloured by hand and then checked by the script: four colours, no fifth.
