# How the three pages carry an idea

Measured on the live pages on 2026-12-22 at 1440 and 390, and read in their code. `ref/` has every screen.

## 1. The story

**One person, one object, one stretch of time.** The visitor never reads «about the product»; they watch one thing happen.

| Page | Who and what | The stretch | The first screen promises | The last scene shows |
|---|---|---|---|---|
| Projects | «вы», one message with three matters | one Tuesday | matters an agent carries to the end | the author on a beach with a phone |
| Geochron | Claire, 41, one Thursday in London | 06:15 to night, 25 events, 11 places | time, places and people in one plan | the day that holds together |
| Design | a home bakery «Вишня» without a site | one evening, to the opening | a design chosen from 108 | «Пекарня открыта», the site on a laptop |

**The same example runs through every screen and changes.** In Projects one message arrives (1), splits into three matters (2), each gets its model (3),
its hour (4), its card (5), its place among the others (6), and in the morning one question (8). Each screen starts from what the last one produced.
That is what makes a visitor scroll. An example that is new on every screen explains nothing.

**The order of a page:**
1. **The promise** — one screen, understood in five seconds, with the first piece of the example.
2. **It lives** — the thing at work, before any explanation. Geochron shows Claire's whole day first and says «Дальше техническая часть» after it.
3. **How** — step by step, one idea a screen.
4. **Where it ends** — limits and an honest comparison: two leaning cards and a shared one between, `+` `=` `−`, the other side's strong points first.
5. **For whom, and the start** — one action.
6. **How this page was made** — a sheet of a notebook, honest about who drew it and how long it took.
7. **Questions and answers** — three to five, the questions people really ask, short whole answers.

A technical subject keeps this order. Its principle is shown as an event in somebody's life first («the computer is off for a night — what happens to
the shop?»), then named, then opened up.

## 2. The sky is the clock

One ground runs down the whole page without a seam: **the bottom colour of a screen is the top colour of the next.** Night (`#050716`) → violet
(`#33207a`) → plum (`#862d66`) → red dawn (`#a12f50`) → gold (`#ffab66`) → cream day (`#fff3dd`) → sunset → night for the questions and the footer.
The light grows as the visitor understands more; the result stands in daylight. On light screens the ink is dark (`#2b0f16`), never white on gold.
Each screen has one soft glow behind its picture, stars fade out by dawn, a 7 % grain lies over everything.

Geochron stays in one night and lets the clock on its screen do the same job. Your page needs its own version of this: a thing that visibly moves from the
first screen to the last. Do not take the dawn because it is there.

## 3. The grammar of a screen

Words on one side, the scene on the other; the sides alternate. The words, in this order:

| Part | Length on the three pages | Its job |
|---|---|---|
| Kicker: icon tile + «Шаг 2 · Оптимизация» | 1–4 words | where I am |
| H2 | 2–7 words, two lines at most | the search phrase (`search.md`) |
| Gold line under it | up to 12 words | the same thing said to a person |
| «Как это работает» | 170–270 characters | what happens, in order |
| «Что вы получите» | 100–220 characters | what the visitor no longer has to do |
| «Например,» card, ruled paper, hand font | 100–200 characters | the running example, its next piece; second person or the hero's name |
| Caption under the scene | one line | what is real and what is a sample |

The first screen adds: brand and a green «Открытый исходный код» pill, H1, gold line, lead of 2–3 sentences, two buttons and GitHub, the first card.
A technical screen may run to 650 characters in one part, as Geochron's does, when the scene beside it carries the same thing.

## 4. The scene

- **It shows the sentence beside it.** The visitor who reads nothing must get the point from it. Test: cover the words — what does the picture say?
- A real screen in a drawn phone when the screen exists; otherwise one of the four kinds below, with a caption that says it is a sample. The page's own
  object, seen changing.
- One scene a screen, large: about half the width, 600 px high and more. A small picture in a big card is the mark of a cheap page.
- Phones lean: `perspective 1650px`, `rotateY ±25deg`, `rotateZ ±6deg`, a metal edge, a glass plate behind, one glare. The tilt mirrors the side.
- **LAW — the closed list.** Four kinds and no fifth (Roma, 2026-12-22, `SKILL.md`, Laws). Look at the picture, take the code, change the words and the data:

| Kind | Take it when | Pictures in `ref/kinds/` | Where the code lives |
|---|---|---|---|
| **1. A living phone** — a chat that looks real, one phone or several in turn, pieces of a message lit in colours, a line from each to its name | people write to each other; one thing becomes several; three clients get three letters | `1-…` | Geochron: `artifacts*.ts(x)`, `real-phone.tsx`, `secretary*.ts(x)`, `today*.tsx` · Projects: `Phone` in `index.tsx`, `callout.client.tsx` |
| **2. A flat panel** — cream cards, orange and striped bars, statuses in pills, one line of result, all in one dark frame | things are sorted, compared, counted; who gets what and why | `2-…` | Geochron: `how.tsx` (`Groups`, `Road`), `how.module.css`, `how-data.ts` |
| **3. A diagram** — tracks under a ruler of hours, threads between places, a card taken apart with callouts, one message on three roads | time, a road, the parts of one thing | `3-…` | Geochron: `board.client.tsx`, `flow-*.ts(x)` · Projects: `scenes.client.tsx` (`AnatomyScene`, `ForkScene`, `PlanScene`, `RoutingScene`) |
| **4. A picture with flat screens** — a phone and the pages that fly out of it, layers over a phone, an editing strip, a laptop at the end | something is made: a site, a video, a letter | `4-…` | Design: `widget-static-showcase-home/`, `public/home/` · the home of fractera.ai, `#your-product` and `#content`: ask the core |

  Geochron — github.com/Fractera/fractera-geochron, `app/[lang]/(publicLayer)/_widgets/static/widget-static-geochron/`; Projects — Fractera/fractera-projects,
  `…/widget-static-fractera-projects/`; Design — Fractera/fractera-design. All three are public, MIT.
- Two kinds may stand on one screen when one leads to the other: a phone on the left, the panel with what came of it on the right.
- Motion explains: a message splits, a matter finds its place. Transform and opacity only, once, after the page has come to rest; the finished state is
  what the server sends. Anything that runs longer than five seconds has a pause button.
- Weight: a phone is a flat device with CSS shadows, never a stack of 3D slices — one page of slices closed an iPhone (about 1.46 GB).

## 5. Measures

| What | Value |
|---|---|
| Column | 1180 px at most; words up to 520 px; scene 1.12 of the words |
| Screen | padding `clamp(64px, 7vw, 104px)` × `clamp(20px, 5vw, 72px)`; about one window high at 1440 |
| H1 | `clamp(2.5rem, 4.6vw, 4.125rem)`, weight 780, line 0.98, tracking −0.045em |
| H2 | `clamp(2rem, 3.3vw, 3rem)`, weight 740, line 1.04, tracking −0.038em |
| Gold line under the H1 | `clamp(1.3125rem, 2vw, 1.75rem)`, weight 600, `#ffd9a4` |
| Gold line under an H2 | `clamp(1.1rem, 1.5vw, 1.3rem)`, weight 600, line 1.35, 1.5rem before the text; on light screens the red `#b3122f` |
| Text | 17.5 px, line 1.62, weight 350, `#dcd8f3` on night, `#4b2a30` on day |
| Buttons | 56 px high, radius 18, 17.5 px / 640; red `#d1203a`, the second one glass |
| Fonts | Geologica Variable; Shantell Sans for the card and the sheet; both carry Cyrillic |
| Card «Например,» | cream `#fffaf0`, a rule every 28 px, tilt −0.4deg, label in `#b3122f` |
| Page | 12 to 17 thousand px at 1440, 21 to 28 thousand at 390 |

On a phone: one column, words first, then the scene; buttons across the full width; nothing wider than the screen at 360.

## 6. What was refused before, so it is not repeated

- «полный отстой» — six screenshots with captions as an explanation (451). A person must see the way from the idea to the result.
- «позор» — a picture sent unseen (2026-12-14). Open every picture.
- «просто жуткий позор», «отвратительно» — a town of forty isometric cafés with cups on the roofs, letters А, Б, В on poles and a van (2026-12-22,
  `ref/kinds/REFUSED-…`). A toy, a new kind of drawing, and nobody could tell from it what the agent does. The core had accepted it: its look is no excuse.
- An animation brought together with its ground and its words when only the animation was asked for (1158).
- Animation on a phone (544–551).
- Text in the language of technology: «Никто не будет это читать» (1317).
