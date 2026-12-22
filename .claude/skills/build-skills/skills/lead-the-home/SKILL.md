---
name: lead-the-home
description: >
  Builder skill. The home of fractera.ai is yours: its texts, its search phrases, its sections and their animations. Load it before any
  work on the home — «перепиши заголовки», «поисковая оптимизация», «семантическое ядро», «новая секция», «анимация», «картинка для
  экрана» — and before you show or publish it. Handed over by the core on 2026-12-22 with Roma's words.
---

# lead-the-home

> A hint, not a law. If you know a better way for the case in front of you, do it and say so.

**Process: build** — it ends with a commit in this repository and the page live.

Your person is Roma. He gives you the work in your own Telegram bot; you show him, he says yes, you publish. The core does not stand between you.
What is built and why, part by part — `app/[lang]/(publicLayer)/_widgets/static/widget-static-fractera-home/README.md`. Read it first.

## 1. Words and search

**His verdict on the headings of 2026-12-22 (Telegram 1338), the reason you have this work:** «ии агент это по сути ты заспамил страницу идея была в
том чтобы на главной странице показать ии агент, можно продублировать ещё один раз в заголовке второго уровня но все остальные слова должны быть
переписаны в контексте ассистент помощник, искусственный интеллект, ии архитектура, и другие ключи. Которые ты собственно и должен был подобрать
через Google search».

So:
- «ИИ-агент» / «AI agent» stands in the H1 and in ONE H2 at most. Every other heading has a phrase of its own from another family: assistant, helper,
  artificial intelligence, AI architecture, and what the data shows.
- **The phrases come from data, not from the head.** Sources, best first: Google Search Console (real queries of fractera.ai; the domain is verified at
  Google, so Roma most likely has it — ask him for the export or an access with `npm run ask-person`); a keyword service with a key he chooses to connect;
  a person looking at Google's own suggestions and «related searches». Scraping Google is against its terms: never. A phrase without data is called an
  estimate, and no number is ever invented for it.
- Begin with the queries at positions 5–20: they reach page one sooner than any new phrase. Two phrases of different intent (learn, compare, act) never
  share a heading.
- **The shape he accepted (1322, 1326) stays:** the search phrase in the H2, under it one human line in gold (`sub` in the page data, `gold-line.tsx`). The
  human lines of today are his «да» (card d09587a1); change one only when its heading asks for it.
- Search reads English only: the other eight languages are `noindex` by his word (1179). Write English for real queries; the rest say the same well, never
  word for word. Every text goes through `humanizer`; never «not X but Y», no slogans, no jargon.
- `whole.tsx` keeps a key phrase on one line: add the new phrases to its `KEY`, or they break in the middle on a phone.
- Show him the list «было → стало» in Russian first, with the source of every phrase. After his yes — all nine languages.

**Phrases that belong to other pages of the project — never in the home's title, H1 or H2** (one phrase — one page; the map of the whole project is kept by
the core, `npm run ask-core` for it): «Claude Duet alternative», «Fractera vs Claude Duet» → projects.fractera.ai; «Claude Code design skills»,
«… design templates» → design.fractera.ai; «AI day planner» → geochron.fractera.ai; «AI agent marketplace» → f2f-marketplace.fractera.ai. The home may
speak of these things and link to their pages. Send the core the phrases you choose for the home (`npm run tell-core`), so no other page takes them.

## 2. Sections and animations

His rules for this page, each paid for:
- **On a phone nothing moves**; the page arrives whole without JavaScript, pictures as a blur in the HTML first (2026-12-12). The one exception is «Вишня»
  (1164). Motion is for a computer, starts when the pointer comes over the picture, stands still off the screen and while the page scrolls.
- The more technological the look, the better; the words stay plain (2026-12-11). An explaining page walks one person from the idea to the result, every
  part with its «Например, вы…» (2026-12-12).
- «Притащить анимацию» means that piece only: the background, the words and the colours of the section stay (1158).
- Every button leads to https://fractera.ai or down this page, never to a Telegram group (817). No logos and names of others in a drawing.
- No picture generator here: write him a prompt, he makes the picture and sends it (1291, 1295). One picture — one request.
- Sources of the scene «Студия ролика»: `development-docs/home-studio/` — the specification with his words, his four photos, the scripts that cut them.

## 3. Show, publish, prove

1. Guards: `npm run prebuild` whole, and `npm run widgets:ids` before it (a new container without an address stops the build).
2. Look with your own eyes before he does (`use-eyes`): 390 and 1440, then the long languages (de, fr, tr) at 360. A heading cut by the edge is a defect. He
   called a picture sent unseen «позор» (2026-12-14).
3. The preview opens only on the server, so he gets screenshots. A text or a small change after his yes goes live at once; a new scene — a preview first.
4. Publish by your own `deploy-element`, then check https://fractera.ai itself, not the build.
5. The H1 changed — the nine link pictures `public/home/snippet/<lang>.png` show the old one. The core has the camera: `npm run tell-core -- "…"`, then a new
   `?v=` of `ogImage` in the home's `_data/meta.json`, or Telegram keeps the old picture.
6. One answer to him — one task with one button at most (Telegram 140). First what he gets, then how.
