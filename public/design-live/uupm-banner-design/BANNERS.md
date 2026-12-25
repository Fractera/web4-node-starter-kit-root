# Banners

Written by `signals/build.mjs`; do not edit it by hand. The method is the skill's own: purpose, place and size first, then directions with
their reasons, then the finished sizes and the check of each.

## The brief

Answered by Fractera for this page.

- **Purpose:** the first screen of a website and three covers that lead to it.
- **Sizes:** 1920 × 1080 (the first screen of a website), 1500 × 500 (the cover of an X profile), 1080 × 1080 (a square post), 1080 × 1920 (a story). All four stand in the skill's table; its website hero may be 600 to 1080 high.
- **Content:** the headline of this page, «One flag says yes. The rest is ready.», the name Fractera, one call, «Get Fractera free».
- **Brand:** no colours or typeface were given. The five colours are those of the International Code of Signals.
- **Style:** no wish was given, so three directions were drawn at one size, 1500 × 500.

## Three directions

1. **Bold typography** ([banner](banners/words-1500x500.html), [PNG](banners/words-1500x500.png)). Two lines of black letters on signal yellow. The reason: it is read first and from furthest away. What it lacks: it
   names a flag and shows none, so the sentence stays a riddle.
2. **Flat colour, flags on a line** ([banner](banners/line-1500x500.html), [PNG](banners/line-1500x500.png)). Y, E and S spell the word, then flag C says it alone, larger than all three. The reason: the picture proves the
   headline, and a line of flags can be cut at both ends and folded into two rows without losing its sense.
3. **Geometric, one flag** ([banner](banners/cloth-1500x500.html), [PNG](banners/cloth-1500x500.png)). Flag C is the whole banner and the words stand in its white bands. The reason: the strongest shape of the three. What it lacks:
   without the letters beside it nobody learns that this flag means yes, and on a tall banner its bands become walls.

**Chosen: the second.** The four sizes run from three times as wide as high to almost twice as high as wide, and only the line of flags keeps its meaning in all of them.

## The four finished banners

The dashed line is the safe zone, the middle 80 % of each side. Black boxes are words, the red box is the call, grey boxes are flags. Only flags and the line leave the zone.
The boxes are counted from the outlines of the letters in the font file, not measured by eye. The build stops if a word or the call leaves the zone,
lies over a flag, or if a word runs into the call.

### 1920 × 1080, the first screen of a website

[HTML](banners/line-1920x1080.html) · [PNG](banners/line-1920x1080.png)

![The safe zone of 1920 × 1080](banners/line-1920x1080-safe.svg)

Safe zone: x 192 to 1728, y 108 to 972. Words cover 16.2 % of the banner.

| What | x | y | wide | high | to the nearest edge of the safe zone |
|---|---|---|---|---|---|
| One flag says yes. | 196 | 677 | 1065 | 147 | 4.3 px |
| The rest is ready. | 195 | 814 | 1033 | 150 | 3.4 px |
| Fractera | 1351 | 788 | 226 | 51 | 133.4 px |
| the call «Get Fractera free» | 1348 | 872 | 380 | 100 | 0.0 px |

### 1500 × 500, the cover of an X profile

[HTML](banners/line-1500x500.html) · [PNG](banners/line-1500x500.png)

![The safe zone of 1500 × 500](banners/line-1500x500-safe.svg)

Safe zone: x 150 to 1350, y 50 to 450. Words cover 10.2 % of the banner.

| What | x | y | wide | high | to the nearest edge of the safe zone |
|---|---|---|---|---|---|
| One flag says yes. | 152 | 310 | 486 | 67 | 2.0 px |
| The rest is ready. | 152 | 377 | 472 | 68 | 1.5 px |
| Fractera | 842 | 396 | 163 | 37 | 17.6 px |
| the call «Get Fractera free» | 1090 | 388 | 260 | 62 | 0.0 px |

### 1080 × 1080, a square post

[HTML](banners/line-1080x1080.html) · [PNG](banners/line-1080x1080.png)

![The safe zone of 1080 × 1080](banners/line-1080x1080-safe.svg)

Safe zone: x 108 to 972, y 108 to 972. Words cover 23.1 % of the banner.

| What | x | y | wide | high | to the nearest edge of the safe zone |
|---|---|---|---|---|---|
| One flag | 112 | 418 | 461 | 143 | 4.2 px |
| says yes. | 111 | 582 | 538 | 113 | 2.8 px |
| The rest | 111 | 691 | 477 | 110 | 3.3 px |
| is ready. | 112 | 818 | 493 | 146 | 3.7 px |
| Fractera | 664 | 804 | 208 | 47 | 100.2 px |
| the call «Get Fractera free» | 662 | 882 | 310 | 90 | 0.0 px |

### 1080 × 1920, a story

[HTML](banners/line-1080x1920.html) · [PNG](banners/line-1080x1920.png)

![The safe zone of 1080 × 1920](banners/line-1080x1920-safe.svg)

Safe zone: x 108 to 972, y 192 to 1728. Words cover 10.9 % of the banner.

| What | x | y | wide | high | to the nearest edge of the safe zone |
|---|---|---|---|---|---|
| One flag | 112 | 1209 | 420 | 130 | 3.8 px |
| says yes. | 111 | 1363 | 490 | 103 | 2.6 px |
| The rest | 111 | 1467 | 434 | 101 | 3.0 px |
| is ready. | 111 | 1587 | 449 | 133 | 3.4 px |
| Fractera | 664 | 1552 | 208 | 47 | 100.2 px |
| the call «Get Fractera free» | 662 | 1638 | 310 | 90 | 0.0 px |

How the PNG files are made: a script draws them from the same numbers as the HTML, with the letters as outlines from the font file. They are not
screenshots of a browser. Each has the exact size of its HTML.

The skill asks for less than 20 % of text in an advertisement. The square post has 23.1 %: it is a post, not an advertisement, and as an advertisement it would need a smaller headline.

## Type

**Barlow Condensed**, 800, for the headlines. A banner is wide or narrow and rarely both, so the letters must be narrow and heavy: at 100 px the headline's
first line is 671 px long. The family was drawn after the car plates, highway signs, buses and trains of California: letters made to be read at a glance from
far away, as flags are. **Barlow**, 500 and 700, of the same family, is its quiet companion for running text. Both are free under the SIL Open Font License 1.1.

## The flags

The page flies 48 flags of 24 kinds. Each kind is described in words in `signals/code.json`, read from the colour chart of the official United States edition of the Code
(https://www.dco.uscg.mil/Portals/9/NMC/pdfs/examinations/Pub102_2020.pdf, page 2 of the PDF). A script turns the words into colours and compares them with the drawing: 1191412 points, none
wrong. Points within 2 units of a border between two colours are left out, as are the fold and the curve of the cloth.

| Flag | Described as |
|---|---|
| 1 | pennant, field white, disc red at 23 of the length |
| 2 | pennant, field blue, disc white at 24 of the length |
| 3 | pennant, columns: red 3, white 3, blue 4 |
| A | columns: white 3, blue 7; swallowtail |
| B | columns: red 1; swallowtail |
| C | rows: blue 1, white 1, red 1, white 1, blue 1 |
| D | rows: yellow 1, blue 3, yellow 1 |
| E | rows: blue 1, red 1 |
| F | field white, diamond red to the four edges |
| G | columns: yellow 1, blue 1, yellow 1, blue 1, yellow 1, blue 1 |
| K | columns: yellow 1, blue 1 |
| M | field blue, saltire white 18 |
| N | checks 4 by 4: blue first, white |
| O | falling diagonal: red above, yellow below |
| P | field blue, rectangle white 58 by 44 |
| Q | columns: yellow 1 |
| R | field red, cross yellow 25 |
| S | field white, rectangle blue 58 by 50 |
| T | columns: red 1, white 1, blue 1 |
| U | checks 2 by 2: red first, white |
| W | field blue, rectangle white 58 by 58, rectangle red 28 by 28 |
| X | field white, cross blue 25 |
| Y | stripes rising to the right, 10: yellow first at the upper left, red last at the lower right |
| Z | four triangles meeting in the middle: yellow above, blue at the free edge, red below, black at the line |

The light signal in the section on office hours is read back by the same script from the finished page, by a second key, the tree of the code, and not by the table it was drawn from (page 17 of the
same book): long is three times short, a gap between letters is three, a gap between words is seven on a computer and a new row on a phone.

## The page as banners

Every section below the first screen has a proportion from the skill's table. It stands in small type at the lower edge of the section.

| Section | Phone, under 700 px | Tablet, to 1088 px | Computer |
|---|---|---|---|
| jobs | 160 × 600 | 1000 × 1500 | 1200 × 628 |
| home | 850 × 2000 | 1080 × 1080 | 1080 × 1080 |
| memory | 1080 × 1920 | 640 × 360 | 1080 × 1920 |
| hours | 300 × 600 | 6 × 3 | 1500 × 500 |
| steps | 1000 × 1500 | 800 × 418 | 1000 × 1500 |
| asks | 1080 × 1080 | 820 × 312 | 300 × 250 |
| versus | 320 × 100 | 728 × 90 | 728 × 90 |
| faq | 300 × 250 | 300 × 600 | 300 × 600 |
| open | 800 × 418 | 970 × 250 | 970 × 250 |
| last | 33 × 78 | 336 × 280 | 2560 × 1440 |

The comparison, the answers and the notes on the code are ordinary text under their banners, as tall as they need to be.

## Contrast

| Words | Ground | Ratio |
|---|---|---|
| black | fog | 13.60 |
| black | mid fog | 11.26 |
| black | mist | 16.20 |
| black | white | 19.69 |
| black | yellow | 13.20 |
| black | red | 4.70 |
| white | black | 19.69 |
| yellow | black | 13.20 |
| white | blue | 9.65 |
| blue | fog | 6.67 |
