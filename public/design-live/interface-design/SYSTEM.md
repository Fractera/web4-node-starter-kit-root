# Design System

The file the skill keeps at the end of its work, by its own template. Every value is read from the finished page or from the list the page is drawn from; none is typed by hand. The window is 1440 px wide, the phone 390.

## Direction

**Personality:** Boldness & Clarity

**Foundation:** warm

**Depth:** surface steps and a seam of 2 px. No shadow anywhere

**Focal pattern:** what waits for the person stands out of the line and is the only orange thing. 9 drawers stand out on the whole page. Everything that is done is shut

## Tokens

### Spacing
Side margin: 48 px, on a phone 19.5 px
Between sections: 152 px, on a phone 96 px
Between a word on the ground and a drawer: 28 px or more; the nearest one measured is 29 px

### Colors
```
--carcase: #4A2417
--inside: #241009
--label: #F7E9BF
--worn: #DCC59A
--seam: #A9835C
--oak: #5B3121
--oak-shade: #3E1C11
--oak-rubbed: #663A28
--oak-stain: #512A1B
--waiting: #FF8A3D
```
Steps from the ground, as contrast: oak `#5B3121` 1.23, oak-shade `#3E1C11` 1.13, oak-rubbed `#663A28` 1.41, oak-stain `#512A1B` 1.09
The orange covers 16.2 % of the first screen and 7.9 % of the page

### Radius
Scale: 0. Drawers have square corners, and so do buttons

### Typography
Font: Work Sans, variable
Ratio: 4 : 3 from 19 px. On a phone the text starts at 17 px and the words on drawers grow with the window, so its sizes keep no strict ratio
Sizes on the page, with the number of lines set in each: 19 (181), 25 (51), 34 (19), 45 (4), 60 (6), 80 (14), 107 (3), 142 (4)
On a phone: 14 (13), 15 (12), 17 (193), 19 (4), 21 (60), 24 (3), 26 (8), 30 (3), 31 (1), 32 (3), 40 (2), 46 (16), 54 (4), 72 (1)
Weights: 430, 600, 700, 800
Line height of the text: 28.5 px, on a phone 25.5 px

## Patterns

### Button Primary
- Height: 56 px, in the first screen of a phone 46 px
- Padding at the sides: 24 px
- Radius: 0
- Font: 19 px, 700 weight
- Background: straw. Never orange
- Usage: calls that lead to the install

### «Yes»
- Size: 188 × 146 px, on a phone 84 × 104 px
- Font: 60 px
- Place: on the front end of the drawer it sends home

### Drawer
- Height: its own. Neighbours differ by 8 % or more. The first cabinet, in units of a 1440 window: 122, 258, 72, 152, 188, 68, 40
- Pull: a small bar at the front, a third of the height
- States: shut and brown, or out and orange. There is no third one
- Reach: a drawer keeps at least one part in 5 of its length inside the cabinet
- Motion: the words fade in 80 ms, the drawer goes home in 270 ms and comes out in 200 ms, `cubic-bezier(.23,1,.32,1)`. After a key and on a phone: at once

### Table row
- Padding: 18 px above and below
- Line: 1 px seam

### Question
- Height: 76 px or more, on a phone 68 px

## Decisions

| Decision | Rationale | Date |
|----------|-----------|------|
| Surface steps, no shadow | The cabinet is seen flat from the side, and there is no light in the picture | 2026-12-25 |
| One accent with one meaning | A person has to know at once what waits. A second orange thing would be a lie | 2026-12-25 |
| Nothing under 13 px | The readers hold a phone. The skill allows 11 and 12 | 2026-12-25 |
| A pressed button changes colour and keeps its size | A drawer front does not shrink | 2026-12-25 |
