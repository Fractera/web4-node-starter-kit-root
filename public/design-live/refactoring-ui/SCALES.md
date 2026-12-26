# The scales of this page

Counted by `sky/build.mjs` from the list, the stylesheet and the measured page. Nothing in the tables is typed.

## Spacing

The skill's scale: 4, 8, 16, 24, 32, 48, 64. The one exception is 20 px, the side margin of a phone.

| Step | Used in the stylesheet |
| --- | --- |
| 4 px | 1 |
| 8 px | 10 |
| 16 px | 15 |
| 24 px | 13 |
| 32 px | 7 |
| 48 px | 9 |
| 64 px | 5 |

The script reads every margin, padding and gap and refuses a value that is not here. Inside a scene the same steps are drawn in units of its frame, which grows with the window. Places of things in a drawing are coordinates and not spacing.

## Type

The skill's sizes from 14 to 36, then the same step.

| Size | Step from the one before | Used in the stylesheet |
| --- | --- | --- |
| 14 px |  | 4 |
| 16 px | 1.14 | 9 |
| 18 px | 1.13 | 4 |
| 20 px | 1.11 | 4 |
| 24 px | 1.20 | 6 |
| 30 px | 1.25 | 2 |
| 36 px | 1.20 | 3 |
| 43 px | 1.19 | 2 |
| 52 px | 1.21 | 1 |
| 62 px | 1.19 | 0 |
| 75 px | 1.21 | 0 |
| 90 px | 1.20 | 2 |
| 108 px | 1.20 | 0 |
| 130 px | 1.20 | 0 |

The two largest are drawn in units of the first screen. Words on balloons follow the size of their balloon and are never under 13 px. What a browser really shows, in px, with the number of lines:

- 1440 px wide: 14 (3), 16 (34), 18 (102), 19 (6), 20 (20), 21 (5), 22 (18), 24 (46), 25 (3), 26 (7), 27 (1), 28 (1), 30 (8), 32 (6), 36 (2), 38 (2), 64 (5), 75 (12), 80 (2), 108 (2), 130 (4), 160 (1)
- 390 px wide: 14 (6), 15 (4), 16 (29), 17 (15), 18 (138), 19 (3), 20 (32), 21 (5), 22 (7), 24 (23), 27 (4), 28 (3), 30 (4), 38 (5), 43 (16), 52 (4), 90 (1)

One family, Red Hat Display. Text 500, names and buttons 700 to 800, headings 800.

## Greys

Nine, all with one cool tint. The third column is the distance between the largest and the smallest channel: 0 would be a pure grey.

| Shade | Colour | Tint | On the ground | Used in the stylesheet |
| --- | --- | --- | --- | --- |
| 50 | `#F1F3F5` | 4 | 1.14 | 10 |
| 100 | `#E1E4E8` | 7 | 1.00 | 5 |
| 200 | `#C3C9D0` | 13 | 1.30 | 6 |
| 300 | `#B3BAC3` | 16 | 1.53 | 2 |
| 400 | `#A3ABB5` | 18 | 1.81 | 2 |
| 500 | `#6B7480` | 21 | 3.71 | 4 |
| 600 | `#4B5563` | 24 | 5.92 | 7 |
| 700 | `#2B333D` | 18 | 10.01 | 1 |
| 900 | `#161B21` | 11 | 13.57 | 9 |

## The one colour

| Shade | Colour | Its grey in the first commit | On the ground | At night | Job |
| --- | --- | --- | --- | --- | --- |
| 100 | `#FFE1E4` | `#E6E8EC` | 1.04 | 14.13 | not used |
| 300 | `#FF6B78` | `#949DA7` | 2.15 | 6.28 | waits, at night |
| 500 | `#C8102E` | `#5C6572` | 4.61 | 2.94 | waits, by day |
| 700 | `#950A21` | `#414A57` | 7.02 | 1.93 | «Yes» under a mouse |
| 900 | `#4B0512` | `#1D232B` | 12.38 | 1.09 | not used |

## Balloons

One outline, 28 balloons: 17 have gone, 9 are held, 1 is filling, 1 is empty. Widths in units of the frame, 1440 for a computer and 390 for a phone. Neighbours differ by 6 % or more.

| Scene | Computer | Phone |
| --- | --- | --- |
| hero | 300, 156, 108, 70, 520 held | 150, 120, 52, 34, 343 |
| jobs | 250, 330, 215, 180, 368 held, 282 held | 190, 212, 164, 150, 252, 216 |
| house | 112, 152, 186, 172 | 98, 106, 126, 136 |
| hours | 204, 220, 196, 220, 176, 190 held, 140 held, 206 held | 160, 172, 154, 172, 150, 126, 114, 132 |
| asks | 1240 held | 560 |
| step1 | 250 | 210 |
| step2 | 190 | 140 |
| step3 | 350 held | 300 |
| last | 960 held | 420 |
