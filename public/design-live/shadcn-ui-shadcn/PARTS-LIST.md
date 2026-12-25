# Parts list

Written by `kit/build.mjs` from `kit/parts.mjs`. Every number here and on the page is counted by that script.

38 parts, 27 broken out and used further down, 11 still in the frame. 293 bridges drawn on three widths of the page, each checked to touch its part; 3011 gaps measured, the narrowest 6.2 units. Pressed, «Yes» drops 111.8 units on a computer and 89.4 on a phone, turns by five degrees and touches no bar.

## What the skill printed

What the commands of the skill printed on 2026-12-25, CLI shadcn 4.24.1. All of them only read; the project had no changed file after them.

- `info --json`: Next.js 16.2.0 with server components, Tailwind v4, style new-york, base radix, icons lucide, registries @shadcn and @ai-elements, 33 components installed.
- `docs`: Asked for 15 parts: links came for 13, and «No documentation links available» for bubble and message. The pages of switch, slider, button, calendar, accordion, table and card were opened.
- The code of nine parts was read with `view`: switch, slider, button, calendar, bubble, table, accordion, card, kbd.
- `search @shadcn -q …`:

| Asked | Items | What was taken from it |
| --- | --- | --- |
| switch | 8 | @shadcn/switch |
| button | 33 | @shadcn/button |
| bubble | 1 | @shadcn/bubble |
| message | 2 | @shadcn/message, @shadcn/message-scroller |
| calendar | 5 | @shadcn/calendar |
| slider | 6 | @shadcn/slider |
| table | 18 | @shadcn/table |
| accordion | 2 | @shadcn/accordion |
| card | 60 | @shadcn/card |
| tabs | 16 | @shadcn/tabs |
| settings | 1 | @shadcn/sidebar-01 |
| field | 13 | @shadcn/field |
| alert | 12 | @shadcn/alert |
| attachment | 1 | @shadcn/attachment |
| input otp | 9 | @shadcn/input-otp |
| kbd | 8 | @shadcn/kbd |
| house | 1 | @shadcn/sidebar-01, a sidebar and no house |
| microphone | 0 | nothing |
| key | 0 | nothing |
| puzzle | 0 | nothing |

## The controls in the first frame

The proportions were read from the code of the parts, not guessed.

| No. | On the page | shadcn part | What its code or the skill says | How it is kept here |
| --- | --- | --- | --- | --- |
| 1 | a switch, on | Switch | `h-[1.15rem] w-8`, a round thumb of the height of the track | 226 × 130 is the same 1.74 : 1; the thumb stands at the right: on |
| 2 | a round send button | Button, an icon size | `size-9`, one icon | a circle with one arrow cut through it |
| 3 | a speech bubble with a request in it | Message and Bubble | the coloured surface is a Bubble, never a styled div | one outline holds the request, its answer and «Undo» |
| 4 | a calendar leaf with one day marked | Calendar | a square cell, `--cell-size`, one day selected | days are openings, the selected one is left whole; four columns, not seven: it is a sign for a month, not a month |
| 5 | a slider | Slider | `h-1.5` for the track, `size-4` for the thumb | 27 : 72 is the same 0.375 |
| 6 | a key | none | `search key` printed nothing | drawn |
| 7 | a microphone | none | `search microphone` printed nothing; the composition would be an InputGroup with a Button in its addon | drawn |
| 8 | the button Yes | Button, default | `h-9`, `rounded-md` (8 px at 36): the corner is 0.22 of the height | 340 × 130 with a corner of 28 is 0.22 |

## The page itself

| On the page | shadcn part | Rule of the skill | How it is kept here |
| --- | --- | --- | --- |
| Get Fractera, Read the code, Get the link | Button, default | a built-in variant before a style of your own | one filled look for every first action |
| See how it works, Undo, Read the parts list | Button, outline | the same | one outlined look for every second action |
| «Yes», «Pay» and the last button | Button with one token of its own | a new state is a CSS variable, not a raw colour | `--waits` is the only yellow, and only on what waits for the person |
| The comparison | Table: header, body, rows, heads, cells | whole compositions | a real table with heads for columns and rows; on a phone each row is stacked and keeps its roles |
| The answers | Accordion: item, trigger, content | items inside their group | the browser’s own `details` and `summary`, so it works without a script |
| The white sheets | Card | full card composition, not everything in the content | the assembly sheet has a title, a body and a foot with its button; the sheet of the table holds the table alone |
| Colours | the pairs name / name-foreground | colours only by meaning | eight named colours in one place: ground, plastic, edge, ink, paper, waits, waits-edge, under |
| Space between things | gap | no `space-x`, no `space-y` | `gap` in rows, columns and lists |

## All the parts

| No. | Part | Moulded in | Now |
| --- | --- | --- | --- |
| 1 | a switch, on | the first frame | in the frame |
| 2 | a round send button | the first frame | in the frame |
| 3 | a speech bubble with a request in it | the first frame | in the frame |
| 4 | a calendar leaf with one day marked | the first frame | in the frame |
| 5 | a slider | the first frame | in the frame |
| 6 | a key | the first frame | in the frame |
| 7 | a microphone | the first frame | in the frame |
| 8 | the button Yes | the first frame | in the frame until you press it |
| 9 | a map pin | What it does | out: the place is empty, the part is used below it |
| 10 | a round foot | What it does | out: the place is empty, the part is used below it |
| 11 | a window | What it does | out: the place is empty, the part is used below it |
| 12 | an awning | What it does | out: the place is empty, the part is used below it |
| 13 | a door | What it does | out: the place is empty, the part is used below it |
| 14 | a written sheet | What it does | out: the place is empty, the part is used below it |
| 15 | a pencil | What it does | out: the place is empty, the part is used below it |
| 16 | three bars | What it does | out: the place is empty, the part is used below it |
| 17 | a list on a board | What it does | out: the place is empty, the part is used below it |
| 18 | a tick | What it does | out: the place is empty, the part is used below it |
| 19 | the left half of a book | What it does | out: the place is empty, the part is used below it |
| 20 | the right half of a book | What it does | out: the place is empty, the part is used below it |
| 21 | three stairs | What it does | out: the place is empty, the part is used below it |
| 22 | a basket | What it does | out: the place is empty, the part is used below it |
| 23 | its handle | What it does | out: the place is empty, the part is used below it |
| 24 | the button Pay, which waits for you | What it does | out: the place is empty, the part is used below it |
| 25 | a light bulb | Smart memory | out: the place is empty, the part is used below it |
| 26 | the left half of the roof with the word Memory | Your assistant lives with you | out: the place is empty, the part is used below it |
| 27 | the right half of the roof with the word Files | Your assistant lives with you | out: the place is empty, the part is used below it |
| 28 | a wall plate with the word Notes | Your assistant lives with you | out: the place is empty, the part is used below it |
| 29 | a wall plate with the word Tasks | Your assistant lives with you | out: the place is empty, the part is used below it |
| 30 | a wall plate with the word Passwords | Your assistant lives with you | out: the place is empty, the part is used below it |
| 31 | a wall plate with the word Reminders | Your assistant lives with you | out: the place is empty, the part is used below it |
| 32 | a cake stand | Your best ideas don’t keep office hours | out: the place is empty, the part is used below it |
| 33 | the lower layer | Your best ideas don’t keep office hours | out: the place is empty, the part is used below it |
| 34 | the upper layer | Your best ideas don’t keep office hours | out: the place is empty, the part is used below it |
| 35 | a candle | Your best ideas don’t keep office hours | out: the place is empty, the part is used below it |
| 36 | a coin: nothing is paid | Knows you. Acts for you | in the frame |
| 37 | a megaphone: nothing is posted | Knows you. Acts for you | in the frame |
| 38 | an envelope: nothing is sent | Knows you. Acts for you | in the frame |

A place in a band is drawn smaller than the thing below it, so that all the places fit in one or two rows. On a phone the first frame has four parts: 1, 3, 4 and 8.

## Refused, and why

- `init`, `add`, `apply`: the page may change nothing in the project of this site. No component was installed.
- React, Tailwind and the code of the parts: this page is one static file. Shapes, proportions and rules were taken; the browser’s own button, table and details do the work.
- Tabs with a card and controls, the skill’s example of a settings page: a page that is read from top to bottom would hide half of its words behind a tab.
- MessageScroller: there is one message here, and nothing to scroll.
- Sonner, the message that slides in: the answer to «Yes» stands where the question stood.
- Lucide icons: every drawing had to hang on bridges, so all of them come from the one list.
- A community registry: the skill says to ask the person which one. None was needed.

## Type

One family, Rubik, and no companion. Its corners are slightly rounded, like those of a number cut into a mould, and its heavy weights stay sturdy at 100 pixels. It was drawn for Chrome Cube Lab, a project about a plastic cube. One variable file carries the weights 420 to 800.

## Contrast

| Words | Ground | Where | Contrast |
| --- | --- | --- | --- |
| ink #06281D | ground #F9DADF | text on the page | 12.13 : 1 |
| ink #06281D | paper #FFFFFF | text on white | 15.80 : 1 |
| ink #06281D | waits #FFC93C | words on what waits | 10.29 : 1 |
| paper #FFFFFF | plastic #0D5740 | words and numbers on plastic | 8.56 : 1 |
| paper #FFFFFF | ink #06281D | a button under the pointer | 15.80 : 1 |
| plastic #0D5740 | ground #F9DADF | the plastic itself | 6.57 : 1 |
| plastic #0D5740 | paper #FFFFFF | drawings on the sheet | 8.56 : 1 |
