# The brief of this page

Made on 2026-12-25 by the steps of the design-brief skill (nexu-io/open-design, `skills/design-brief`, last changed 2026-08-18). The skill
turns a wish into eight dimensions, takes only values from its own list, writes [DESIGN.md](DESIGN.md) and
[brief-preview.html](brief-preview.html), and says at the end what nobody told it.

## 1. The brief as it was given

```
[PLAN:@DESIGN|type=landing]
  |palette=earth_tones|accent=emerald
  |typography=dm_sans|display=clash_display
  |layout=asymmetric
  |mood=professional_minimal
```

`density` and `exclude` were left open on purpose.

## 2. The values it became

| Dimension | Value | Set by | What it means |
|---|---|---|---|
| palette | earth_tones | the brief | ground #FFFBEB, surface #FEF3C7, text #451A03, second text #92400E |
| accent | emerald | the brief | #10B981, under the pointer #059669 |
| typography | dm_sans | the brief | DM Sans, 400, 1rem/1.6 |
| display | clash_display, then space_grotesk | the brief, then its licence | Space Grotesk, 700, clamp(2rem, 5vw, 3.5rem) |
| layout | asymmetric | the brief | no token in the skill; here: rows of unequal length from one line at the left |
| mood | professional_minimal | the brief | rounded-md buttons, no shadows |
| density | balanced | the rule | 72px between sections, 24px/40px inside |
| exclude | none | the rule | nothing more is forbidden |

**Why not Clash Display.** Its licence (ITF Free Font License 2.0, 17 August 2026) lets you host the font for your own website. It does not
let you give the file away through a repository, and the code of this showcase is public. Space Grotesk stands in the same list of the
skill and has an open licence (SIL OFL 1.1).

## 3. The report of defaults

```
Dimensions resolved from defaults:
- density: set to "balanced" (rule: Always → balanced)
- exclude: set to "none" (rule: Always → none, no constraints unless specified)
```

## 4. What we found in the skill itself

Counted by a script over its `SKILL.md` and measured with the WCAG formula, on 2026-12-25.

- **Two fonts of the phrase table lead nowhere.** Its table of phrases turns "monospace" into `typography=jetbrains_mono` and offers
  `typography=playfair` for "serif". Neither has a line in the table of tokens, and the skill says that a value without a line there is not
  valid. (`playfair` is there as a display font only.)
- **Three whole dimensions have no line there either:** `layout`, `mood` and `exclude`, eleven values together. The same goes for the phrase
  "mobile first": it becomes `responsive=mobile_first`, which is not one of the eight dimensions. Mood works through rules in the text; what `asymmetric` looks like is left to the one who draws.
- **`accent=slate` is the other way round:** it has tokens and a phrase, and is missing from the list of the eight dimensions.
- **White words do not fit on most of its accents.** At 4.5 : 1 only slate passes; blue passes under the pointer.

| Accent | White on it | White on its hover | Its own earth_tones text on it | The same text on its hover |
|---|---|---|---|---|
| coral | 2.80 | 3.56 | 5.34 | 4.21 |
| electric_blue | 3.68 | 5.17 | 4.07 | 2.90 |
| emerald | 2.54 | 3.77 | 5.90 | 3.97 |
| muted_sage | 2.61 | 3.62 | 5.73 | 4.14 |
| slate | 4.76 | 7.58 | 3.15 | 1.98 |

- The skill asks for "contrast text" on a button and does not say which. Here it is #451A03. On the hover colour that same text falls to
  3.97, so a button of this page keeps its colour under the pointer and gets a dark edge.
- Text on its four palettes is fine: the lowest pair is 4.55 (second text on the surface of light_clean).

## 5. Where the page goes its own way

- The first headline, the last one and the words on the wheels are larger than the 3.5rem the skill allows.
- The drums take the whole window; the 1200px hold for text and the table.
- The subtle border of a card, 8 % of the text colour, is left out: it would be a seventh colour.
- The accent is on the screen at most twice at a time on our part of the page, as the line and one button. The band of three buttons under
  the page belongs to the showcase and has its own style.

## 6. How the wheels are counted

A word sits on a wheel of radius R at an angle from the line. Its place is R · sin, its size is S · cos; nothing else shows the turn. One
list, [wheels/wheels.mjs](wheels/wheels.mjs), holds every word, and the build stops when a word on the line is not whole, when two words
touch, when a word is wider than its wheel, or when one of the eight wheels carries a value the skill does not know.
