# Design System

The file the skill keeps at the end of its work, by its own template. Every value is read from the finished page or from the list the page is drawn from; none is typed by hand. The window is 1440 px wide, the phone 390.

## Direction

**Personality:** Boldness & Clarity

**Foundation:** warm

**Depth:** surface steps and a seam of {{seam}} px. No shadow anywhere

**Focal pattern:** what waits for the person stands out of the line and is the only orange thing. {{outs}} drawers stand out on the whole page. Everything that is done is shut

## Tokens

### Spacing
Side margin: {{side}} px, on a phone {{m_side}} px
Between sections: {{gap}} px, on a phone {{m_gap}} px
Between a word on the ground and a drawer: {{near}} px or more; the nearest one measured is {{nearest}} px

### Colors
```
{{tokens}}
```
Steps from the ground, as contrast: {{whisper}}
The orange covers {{orangeFirst}} % of the first screen and {{orange}} % of the page

### Radius
Scale: 0. Drawers have square corners, and so do buttons

### Typography
Font: Work Sans, variable
Ratio: 4 : 3 from {{body0}} px. On a phone the text starts at {{m_body0}} px and the words on drawers grow with the window, so its sizes keep no strict ratio
Sizes on the page, with the number of lines set in each: {{sizes}}
On a phone: {{m_sizes}}
Weights: {{weights}}
Line height of the text: {{body1}} px, on a phone {{m_body1}} px

## Patterns

### Button Primary
- Height: {{btn1}} px, in the first screen of a phone {{m_btn0}} px
- Padding at the sides: {{btn2}} px
- Radius: 0
- Font: {{btn3}} px, {{btn4}} weight
- Background: straw. Never orange
- Usage: calls that lead to the install

### «Yes»
- Size: {{yes0}} × {{yes1}} px, on a phone {{m_yes0}} × {{m_yes1}} px
- Font: {{yes2}} px
- Place: on the front end of the drawer it sends home

### Drawer
- Height: its own. Neighbours differ by {{apart}} % or more. The first cabinet, in units of a 1440 window: {{heights}}
- Pull: a small bar at the front, a third of the height
- States: shut and brown, or out and orange. There is no third one
- Reach: a drawer keeps at least one part in {{hold}} of its length inside the cabinet
- Motion: the words fade in {{fade}} ms, the drawer goes home in {{home}} ms and comes out in {{out}} ms, `cubic-bezier(.23,1,.32,1)`. After a key and on a phone: at once

### Table row
- Padding: {{row}} px above and below
- Line: 1 px seam

### Question
- Height: {{question}} px or more, on a phone {{m_question}} px

## Decisions

| Decision | Rationale | Date |
|----------|-----------|------|
| Surface steps, no shadow | The cabinet is seen flat from the side, and there is no light in the picture | 2026-12-25 |
| One accent with one meaning | A person has to know at once what waits. A second orange thing would be a lie | 2026-12-25 |
| Nothing under 13 px | The readers hold a phone. The skill allows 11 and 12 | 2026-12-25 |
| A pressed button changes colour and keeps its size | A drawer front does not shrink | 2026-12-25 |
