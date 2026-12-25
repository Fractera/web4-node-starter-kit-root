# DESIGN — Paint deck

Written by the method of the skill `design-system` (affaan-m/ecc), mode 1, on 2026-12-25. The values live in `design-tokens.json`;
`build.mjs` writes `tokens.css`, `design-preview.html` and the token part of the page from it. Here is why each value is what it is.

## The idea

A system of ten marks is a deck of ten paint chips. The page is that deck: opened as a fan on the first screen, pulled out chip by chip
below, closed at the end.

## Color

- **Ten pigments, one per mark.** Mineral names and mineral depth: cinnabar, ink, orpiment, azurite, rose madder, slate, malachite,
  chalk, umber, ultramarine. In the deck a light chip always stands between dark ones, so no two neighbors can be mixed up.
- **Letters are only chalk or ink.** Orpiment, madder and chalk take ink, the rest take chalk. The weakest pair is azurite with chalk, 4.57 : 1.
- **The ground is neutral grey** (`booth`), because color is judged on neutral grey in a viewing booth. It carries no hue of its own.
- **At night the ground turns** (`booth-night`), the pigments do not: a paint chip keeps its color.
- **The main button is ink on the ground**, not an eleventh color. The hole at its end says that it is a chip too.
- **Flat only.** No gradient, no glass, no purple running into blue: the skill names them as marks of generic AI design.

## Type

- **Saira, 125 % wide**, for headlines, numbers and marks: a technical grotesque with real figures. At 100 % it engraves the labels.
- **Public Sans** for reading: quiet beside a loud neighbor.
- **One scale:** 18 px upward, each step 1.25 times the last (22, 28, 35, 44, 55, 69, 86, 107), with 15 and 13 below. No fluid sizes:
  a phone, a computer and a wide screen take different steps of the same scale, so a size written on the page is the size you see.
- **The exception:** marks and names on the fan are sized from the chip itself, because the chip grows with the window.

## Space

4, 8, 16, 24, 40, 64, 104 px. From 24 on, each is the sum of the two before it, so any two neighbors add up to the next.

## Corners, lines, shadows

- **6 px corner** on everything that is a chip; a full round only on holes and rivets. The wide sections have no corner at all.
- **6 px cut edge** between sections: the paper core of a chip seen from the side.
- **No shadow.** Chips lie on each other; the order and the edge show it.

## Movement

- The fan opens once, 900 ms, on a computer. A chip slides 38 px along its length under the pointer: the length of the slot in it.
- A phone and a visitor who asks for less motion get the open fan, still.

## Do and do not

- Do give every new section a chip of its own, with the number and the rivet at the same places.
- Do not tint a pigment or make it lighter for a hover. Do not add a color outside the tokens.
