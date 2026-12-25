# Foundations: the measures of this page

How this page is made with the skill `visual-design-foundations` of wshobson/agents. The skill asks for a few measures before anything is drawn, and for nothing outside them. The tables are
written by `arch/build.mjs` from `arch/rows.css` and the finished stylesheet; nothing in them is typed by hand.

## 1. The idea

An arch is built from both sides at once. Every stone is cut to its measure and set, a wooden support holds them, and only the stone at the top is missing. When it is set, the arch carries itself.
It is Fractera: the assistant cuts and sets everything and holds it, and the last stone is your yes. It is also the skill: an arch stands because every stone is cut to one measure.

## 2. The row of type

18 px, and each size four thirds of the one before. The ratio is the skill's own «perfect fourth», taken without rounding.

| Name | Pixels | To the one before | Rules that use it |
|---|---|---|---|
| `--t0` | 13.50 |  | 3 |
| `--t1` | 18.00 | 1.333 | 12 |
| `--t2` | 24.00 | 1.333 | 15 |
| `--t3` | 32.00 | 1.333 | 11 |
| `--t4` | 42.67 | 1.333 | 10 |
| `--t5` | 56.89 | 1.333 | 8 |
| `--t6` | 75.85 | 1.333 | 5 |
| `--t7` | 101.14 | 1.333 | 4 |
| `--t8` | 134.85 | 1.333 | 2 |
| `--t9` | 179.80 | 1.333 | 1 |

A headline does not grow with the window; it steps from one size of the row to the next.

## 3. The row of distances

Every distance is a multiple of eight.

| Name | Pixels | | Rules that use it |
|---|---|---|---|
| `--s1` | 8 | 1 × 8 | 17 |
| `--s2` | 16 | 2 × 8 | 16 |
| `--s3` | 24 | 3 × 8 | 16 |
| `--s4` | 32 | 4 × 8 | 22 |
| `--s5` | 48 | 6 × 8 | 22 |
| `--s6` | 64 | 8 × 8 | 18 |
| `--s7` | 96 | 12 × 8 | 7 |
| `--s8` | 128 | 16 × 8 | 3 |
| `--s9` | 192 | 24 × 8 | 2 |

Icons have five sizes, also on the grid: 16, 24, 32, 48, 64. The mark in the header takes 32, the sign of a question 24, and the section «Open code.» shows all five.

What stands outside the row, by name:

- **The edge of a phone**: 5 % of its window, held between 18 and 20 px. The row offers 16 and 24. The task asked for 18 to 20, so it is one named measure, `--edge`, used for nothing else.
- **Places and widths** are shares of the window, not distances. In 5 places a margin also takes in a share of a drawing, where words have to line up with a stone.
- **Lines** are 2, 3 or 4 px thick.
- **Drawings** are cut in the measures of the row and then grow with the window as a whole, as a photograph would. No word stands inside a drawing: it would be pulled off the row of type.

## 4. Weights and lines

Two weights, 400 and 800. The skill advises two or three. Three line heights: 1 for headings, 1.2 for small headings and buttons, 1.5 for text.

## 5. Colours by their job

There are four paints: a warm orange, a very dark aubergine, a pale cream and a deep plum. No part names a paint; it names a job: `ground`, `text`, `stone-set`, `stone-waits`, `support`, `button`.

| Where | Pair | Contrast | Needed |
|---|---|---|---|
| words on the page | `#2A0F2E` on `#FF7F2A` | 6.90 | 4.5 |
| words on a set stone and on the house | `#2A0F2E` on `#FFF1DC` | 15.64 | 4.5 |
| words on the stone that waits | `#FFF1DC` on `#2A0F2E` | 15.64 | 4.5 |
| a button at rest | `#FFF1DC` on `#2A0F2E` | 15.64 | 4.5 |
| a button under the mouse and pressed | `#FFF1DC` on `#6B2150` | 9.63 | 4.5 |
| words in the section turned round | `#FFF1DC` on `#2A0F2E` | 15.64 | 4.5 |
| the number on the day drawn out | `#2A0F2E` on `#FFF1DC` | 15.64 | 4.5 |
| the ring of the keyboard | `#2A0F2E` on `#FF7F2A` | 6.90 | 3 |
| the same in the section turned round | `#FFF1DC` on `#2A0F2E` | 15.64 | 3 |
| the waiting stone on the page | `#2A0F2E` on `#FF7F2A` | 6.90 | 3 |
| the support and the night on the page | `#6B2150` on `#FF7F2A` | 4.25 | 3 |
| a set stone on the page | `#FFF1DC` on `#FF7F2A` | 2.27 | not text: the shape and the gaps tell it |
| a day of the month in the section turned round | `#FF7F2A` on `#2A0F2E` | 6.90 | 3 |

The lowest pair of words and ground: 6.90 : 1. Cream words never stand on orange. A set stone on the orange is not told by contrast alone: it has a shape and a gap around it, and nothing has to be read from its colour.

## 6. The arches

- `arch/arches.py` makes 22 drawings. An arch is given by its span, its rise, the number of its stones and their thickness; the centre, the radius and the angle of a stone are counted.
- Every joint points to the centre and is one gap wide from end to end. The stones of an arch are the same stone turned, equal to a tenth of a pixel.
- The script fails when two stones overlap or gape, when a joint misses the centre, when the last stone does not fit its gap or touches a neighbour on the way down, and when an arch without its last stone has no
  support close under every stone.
- Two exceptions, both meant. In the month one day is longer than the others; it keeps its angle and its place. The three steps are three stones of growing thickness, cut to one centre.
- Eleven stones of forty minutes are exactly the night from 23:40 to 07:00.

## 7. Type

Lexend, one variable family, SIL Open Font License. It was drawn to make reading easier: wide letters, open shapes, even distances. In its heavy cut it stands flat and calm like a stone, and in its plain cut it reads well
at 13.5 px. Its zero is plain. There is no second family. Until it arrives, Arial or Roboto stand in for it, resized so that they take the same room (`arch/fallback.py`).

## 8. What the skill says and this page does not take

- **Its row of sizes** (12 to 48 px). Too small for this headline, and not one ratio; see part 9.
- **Its row of distances with 4, 12 and 20.** Here only multiples of eight.
- **Its icon sizes 12 and 20.** Here 16, 24, 32, 48 and 64.
- **Fluid type with `clamp()`.** Between its two ends a size takes every value there is, and that is what the row should prevent.
- **Its colours**: a blue brand, five greys, green, yellow and red for states. This page has no states to warn about.
- **A dark mode.** One section is turned round instead: aubergine ground, cream words, orange stones.
- **Icons from a library and the React components.** The page is static, and its only sign is a small arch.
- **Capital labels with wide letters** (`text-caption`, `text-overline`). There are none here.
- **A 9 px size.** Nothing on this page is under 13.5 px.

## 9. Mistakes we met in its own numbers

Read and counted on 2026-12-25.

1. `SKILL.md` calls its sizes a «Modular Scale (ratio-based sizing)». From 12 to 48 px the ratio goes 1.17, 1.14, 1.13, 1.11, 1.20, 1.25, 1.20, 1.33. That is a list, not a ratio.
2. `references/typography-systems.md` has a row «using perfect fourth (1.333)» with 14, 18 and 24 px in it. The function in the same file gives 12, 16, 21.33 and 28.43.
3. The `h1` of `SKILL.md` ends at 3.5rem, and that of the reference at 4rem. Neither size is in its row.
4. The «8-point grid» holds 4, 12 and 20 px. It is a grid of four.
5. Its warning colour #ca8a04 on white has 2.94 : 1, its success colour #16a34a 3.30 : 1, its info colour #0891b2 3.68 : 1. Its own table asks for 4.5 for text.
6. `references/color-systems.md`: `meetsWCAG("#ffffff", "#3b82f6")` is marked «true (4.5:1 for AA normal)». The pair has 3.68 : 1, and the function returns false.
7. The same file: `--color-text-tertiary`, #9ca3af on #f9fafb, has 2.43 : 1. The green and the red of the states have 2.28 and 3.76 on white.
8. The table of contrast calls text «large» from 18 px. WCAG means 18 points, which is 24 px, or 14 points in bold.
9. `references/spacing-iconography.md`: the icon buttons are marked 32, 40 and 48 px. Padding and icon add up to 28, 36 and 44. Two of the three are under the 44 px that the same file asks for.
