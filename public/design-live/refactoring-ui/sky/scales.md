# The scales of this page

Counted by `sky/build.mjs` from the list, the stylesheet and the measured page. Nothing in the tables is typed.

## Spacing

The skill's scale: 4, 8, 16, 24, 32, 48, 64. The one exception is {{edge}} px, the side margin of a phone.

| Step | Used in the stylesheet |
| --- | --- |
{{space}}

The script reads every margin, padding and gap and refuses a value that is not here. Inside a scene the same steps are drawn in units of its frame, which grows with the window. Places of things in a drawing are coordinates and not spacing.

## Type

The skill's sizes from 14 to 36, then the same step.

| Size | Step from the one before | Used in the stylesheet |
| --- | --- | --- |
{{type}}

The two largest are drawn in units of the first screen. Words on balloons follow the size of their balloon and are never under 13 px. What a browser really shows, in px, with the number of lines:

- 1440 px wide: {{sizesWide}}
- 390 px wide: {{sizesPhone}}

One family, Red Hat Display. Text 500, names and buttons 700 to 800, headings 800.

## Greys

Nine, all with one cool tint. The third column is the distance between the largest and the smallest channel: 0 would be a pure grey.

| Shade | Colour | Tint | On the ground | Used in the stylesheet |
| --- | --- | --- | --- | --- |
{{greys}}

## The one colour

| Shade | Colour | Its grey in the first commit | On the ground | At night | Job |
| --- | --- | --- | --- | --- | --- |
{{reds}}

## Balloons

One outline, {{n_balloons}} balloons: {{n_up}} have gone, {{n_held}} are held, {{n_filling}} is filling, {{n_empty}} is empty. Widths in units of the frame, 1440 for a computer and 390 for a phone. Neighbours differ by 6 % or more.

| Scene | Computer | Phone |
| --- | --- | --- |
{{sizes}}
