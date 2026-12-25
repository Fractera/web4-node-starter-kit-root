# Parts — what this page is made of

Written by `parts/build.mjs` from `parts/parts.json` and `parts/walk.json`; do not edit it by hand.

## The ring

The page has one bold thing, its focus ring. shadcn/ui marks the part that has the keyboard with `ring-2 ring-ring ring-offset-2`: two
pixels of line, two of gap, in a colour that is itself named `ring`. Here the same line is 14 to 22 pixels thick, the gap 5 to 10. It is
one SVG path in the whole page, and it is the real outline: the browser's own is switched off only while the script that draws this
one runs. Without the script the browser draws an outline of the same thickness, colour and gap.

- It stands round the headline's «One thing» when the page opens, then round whatever a key or a press reaches.
- After «Yes» in the first scene it opens and is gone: nothing is waiting. The next Tab, or reading on, brings it back.
- Round the house it leaves one gap as wide as the door. In the last section the ground is the ring's own colour, so the line is white there.
- It slides for 340 ms on a computer. On a phone, and where less motion is asked for, it stands in the new place at once.
- In the shared band under the page (the Fractera design studio) it steps aside: that band has an outline of its own.

### While somebody only reads

There is one ring, and it is on the screen. When the place it stands at has left the window, it goes to the thing that waits in the section
being read: the open tab, or what is «left for you» in its panel; the switch «Publish»; the open day of the memory; the house, then its
door; the hour of the night; the first step not yet ticked; the last button. If that thing is not whole on the screen, a neighbour of it stands
in. Nothing waits in the table and in the questions, so there the ring keeps its last place. This is only showing: the page never scrolls by itself, and the
keyboard stays where the person left it. What a person has reached by a key or a press keeps the ring as long as it is on the screen, and gets it back when
it returns. A mouse over the first scene changes the ground of an answer or of «Yes» and the edge of the switch; the ring does not move for it. Without the script every section
carries its own ring, round the same thing.

Scrolled without a press by a script, on 2026-12-25, once every 40 px and once a screen at a time:

| Window | Places | Ring not whole, outside the table and the questions | Screens | Ring not whole on a screen |
|---|---|---|---|---|
| 1440 x 900 | 239 | 1, 93 % of it seen | 12 | 0 |
| 390 x 844 | 238 | 0 | 13 | 0 |
| 393 x 852 | 238 | 0 | 13 | 0 |
| 360 x 640 | 241 | 6, five of them beside the band under the page | 16 | 1, the band itself |
| 820 x 1180 | 244 | 0 | 10 | 0 |
| 1920 x 1080 | 299 | 5, 70 % of it seen or more | 13 | 0 |

In none of them did the keyboard move, the page scroll by itself, or the ring lie on a word.

## The parts

shadcn/ui is React. This page is one static file, so each part keeps shadcn's form and behaviour and stands on the browser's own
control wherever that does the same.

| On the page | How many | Follows | Built on | Keys | What a reader hears |
|---|---|---|---|---|---|
| Links and link buttons | 12 | Button, `asChild` on a link | `<a href>` | Enter | the words, «link» |
| The request | 1 | Command, `CommandInput` | `<input type="text">` with `role="combobox"` | typing narrows the answers; Down and Up move through them, Down from the last goes on to the switch; Enter takes the answer and goes to «Yes» | «You asked for», the request, then the answer the ring is on, with its place in the list |
| The yes | 1 | Button | `<button>` | Enter, Space; Up goes back to the switch | «Yes, button»; afterwards «Nothing is waiting for you.» and what happens with the post |
| Start again | 1 | Button, `variant="outline"` | `<button>`, there only after the yes | Enter, Space | «Start again, button» |
| Reminder switch | 1 | Switch | `<input type="checkbox" role="switch">` | Space; Down goes on to «Yes», Up back to the answers | its label, «switch, off» |
| Tabs of the six jobs | 6 | Tabs, `TabsTrigger` | `<button role="tab">` | one Tab stop for all six; arrows, Home and End move and open | the word, «tab, selected, 1 of 6» |
| Panels of the six jobs | 6 | Tabs, `TabsContent` | `role="tabpanel"`, one open at a time; without the script all six stand open | Tab from the open tab | the tab's word, then the text |
| Publish | 1 | Switch that opens an Alert Dialog | `<input type="checkbox" role="switch">` | Space opens the question; the switch never stays on | «Publish, switch, off», that it opens a dialog, and the sentence under it |
| Not now · Yes, publish it | 2 | Alert Dialog, cancel and action | `<dialog>` opened as a modal, two `<button>` | the first has the keyboard when it opens; Tab stays inside; Escape is «Not now»; then back to the switch | the question, its explanation, the button |
| Draft, Look things up, Remember, Bring things up | 4 | Switch | `<input type="checkbox" role="switch">` | Space | the label, «switch, on» |
| Memory | 4 | Accordion, `type="single"` | `<details name>` and `<summary>`; opening one closes the other | Enter, Space | the date and the line, «collapsed» or «expanded» |
| The house | 1 | Collapsible | `<button aria-expanded>` | Enter, Space | «Memory Files Keys What goes out of the door?, button, collapsed» |
| The night | 1 | Slider | `<input type="range">` | arrows, Home, End | «Move through one night», then the hour and what happens in it |
| The three steps | 3 | Checkbox | `<input type="checkbox">` | Space | the step, «checkbox, not checked»; after the third «That was the whole setup.» |
| Questions | 7 | Accordion, `type="multiple"` | `<details>` and `<summary>` | Enter, Space | the question, «collapsed» or «expanded» |

Together 45 controls and 6 panels. «What a reader hears» is taken from the names, roles and states in the markup; no screen reader was listened to.

## The whole page with Tab alone

Walked on 2026-12-25 in Chrome 150 on a Mac, window 1440 x 733, real presses of the Tab key, each stop written down by a script. 38 stops; at 38 of them the ring stood round the thing that had the keyboard; no trap; the order is the order of reading.

| | Stop | The ring's line, px | Its gap, px |
|---|---|---|---|
| 1 | Skip to the six jobs | 18.7 | 8.6 |
| 2 | Fractera, the mark | 14 | 5 |
| 3 | Your data | 14 | 5 |
| 4 | Questions | 14 | 5 |
| 5 | Code | 14 | 5 |
| 6 | Get Fractera, in the header | 14 | 5 |
| 7 | Get Fractera free | 21.6 | 8.6 |
| 8 | See how it works | 21.6 | 8.6 |
| 9 | The request; the ring on its chosen answer | 21.6 | 8.6 |
| 10 | Remind me on Friday to buy flour | 21.6 | 8.6 |
| 11 | Yes | 21.6 | 8.6 |
| 12 | Remind, the open tab | 18.7 | 8.6 |
| 13 | The panel of the open tab | 18.7 | 8.6 |
| 14 | Publish | 18.7 | 8.6 |
| 15 | Draft | 18.7 | 8.6 |
| 16 | Look things up | 18.7 | 8.6 |
| 17 | Remember | 18.7 | 8.6 |
| 18 | Bring things up | 18.7 | 8.6 |
| 19 | 3 May | 18.7 | 8.6 |
| 20 | 17 June | 18.7 | 8.6 |
| 21 | 9 August | 18.7 | 8.6 |
| 22 | 30 October | 18.7 | 8.6 |
| 23 | The house | 18.7 | 8.6 |
| 24 | The night, the ring on its thumb | 18.7 | 8.6 |
| 25 | Step 1 | 18.7 | 8.6 |
| 26 | Step 2 | 18.7 | 8.6 |
| 27 | Step 3 | 18.7 | 8.6 |
| 28 | Get the link at fractera.ai | 18.7 | 8.6 |
| 29 | Do I need a server? | 18.7 | 8.6 |
| 30 | Do I need to code? | 18.7 | 8.6 |
| 31 | Which AI does it use? | 18.7 | 8.6 |
| 32 | What computer do I need? | 18.7 | 8.6 |
| 33 | Can my team use it? | 18.7 | 8.6 |
| 34 | Is it really free? | 18.7 | 8.6 |
| 35 | What does Telegram see? | 18.7 | 8.6 |
| 36 | Read the code | 18.7 | 8.6 |
| 37 | See every part and how it answers | 18.7 | 8.6 |
| 38 | Get Fractera, in the last section | 18.7 | 8.6 |

The next Tab leaves the page for the shared band. Walked by keys as well: the request, a word typed into it, the arrows through the answers to the switch and to «Yes», Enter, the sentence, «Start again».

## The skill's accessibility list, as the plan

- **All interactive elements keyboard accessible.** Yes, walked above.
- **Focus indicators visible.** The page's one bold thing.
- **Screen reader announces all content correctly.** Names, roles and states are in the markup; not listened to.
- **Form errors announced.** The page has no form to send. A request that fits no answer is said aloud (`role="status"`).
- **Contrast meets WCAG AA.** The table below; the build refuses less.
- **Semantic HTML.** Header, nav, main, sections named by their headings, a real table.
- **Names for icon-only buttons.** There are none; the mark has its text beside it, or its alternative text on the narrowest screens.
- **Dialog focus trap.** The browser's modal dialog: Tab stays inside, the keyboard returns to the switch.
- **Live regions.** After the yes, after publishing, after the third step, and for a request with no answer.
- **Reduced motion.** The ring stands in the new place at once.
- **Works at 200 % zoom.** Measured as a window half as wide: 1440 px at 200 % is 720 px, inside the measured range.
- **Tab order logical.** It is the order of the text; no tabindex above 0.
- **Skip link.** The first stop.
- **Automated check.** axe-core on the page at 1440 and 390 px, before and after the yes: no rule failed; it could not judge the contrast of the headline's ringed words and of the words on the drawn house, and those pairs are in the table below.

## Colour

Written into `parts/tailwind.config.js` by the skill's `tailwind_config_gen.py`; Tailwind reads that file when the page is built. The names are shadcn's.

| Pair | Contrast | Where |
|---|---|---|
| foreground #0C1A14 and background #D3DBD2 | 12.64 : 1 | text on the ground |
| foreground #0C1A14 and card #EAEFE8 | 15.35 : 1 | text on a panel, and the letters of a dark button |
| ring #4016FF and background #D3DBD2 | 5.34 : 1 | the ring and the word it holds, on the ground |
| ring #4016FF and card #EAEFE8 | 6.49 : 1 | the ring and the word it holds, on a panel |
| ring-foreground #FFFFFF and ring #4016FF | 7.56 : 1 | letters on the thing it holds, and the last section with its white ring |
| ring #4016FF and the answer under a mouse #C3CCC3 | 4.59 : 1 | its first word when the ring holds it |
| card #EAEFE8 and «Yes» under a mouse #303C36 | 9.87 : 1 | the word on the button |

The ring on the dark ink would have 2.37 : 1, less than the 3 : 1 it needs. So it never lies on ink: the gap always shows the ground.

## The picture: One Closed Line

The skill's canvas method asks for a short philosophy before the picture. This is the one the page was drawn from.

A closed line is the oldest way to say «this one». A pencil goes round a date, a finger round a name on a list. The line adds nothing to
the thing; it takes the rest away.

So there is one line and never two. It is thick enough to be a shape, with round corners, because it has to fit a sentence, a switch and
a house without becoming another object. Between the line and the thing there is always air of the ground.

The colour belongs to the line. Nothing else may wear it but the thing inside. Everything outside is stone and dark ink, flat, at rest.

The line leaves the window once, on the first screen, at the left: it comes from somewhere and will go on. Once it opens, when nothing is left to
hold. At the end it grows until it is the room, and what it holds is one button.

The method also says that nothing may fall off the page. The ring on the first screen breaks that rule on purpose; nothing else does.

## Type

- **Boldonse**, from the skill's own `canvas-fonts` folder, for the headline and the big words. It is so wide that nine letters fill a phone, and its strokes are nearly as heavy as the ring. Its capitals are taller than its type size, so the copy here has its line metrics set to the ink; the outlines are untouched. That way the ring's gap is the same on every side.
- **National Park**, from the same folder, for everything you read. It comes from the wooden signs of the American parks, letters cut by a router: a stroke of one width with round ends, which is how the ring is drawn too. It is calm in a paragraph, and no page here used it before.
- Longest unbreakable words in Boldonse are measured at 320 px; the page has no text outside the window from 320 to 1920 px, in any state the script could reach.

Both under the SIL Open Font License 1.1; the texts are `../assets/fonts/boldonse-OFL.txt` and `../assets/fonts/national-park-OFL.txt`.
