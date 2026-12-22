---
name: build-a-landing
description: >
  Builder skill, obligatory. How a public page is born: beautiful as Projects, findable as the home. Load it before the first word or file of any landing or public page and before its headings change — «сделай лендинг», «новая страница», «перепиши заголовки».
---

# build-a-landing

**Process: build** — it ends with the page live, seen, found by Google's own tools, and a commit.

Ordered by Roma (the core's bot, 1343, 2026-12-22): every next page is made «абсолютно в этом стиле», «такими же полезными как главное с точки зрения
поисковой оптимизации и такие же красивые как те три которые мы уже создали».

Obligatory are the order of work, the laws marked **LAW** and the two checks. The scenes, the story and the pictures are yours: a page that only repeats
the three is a failure too.

| File | Read it |
|---|---|
| `design.md` | before drawing: how the three pages carry an idea, the grammar of a screen, the measures |
| `search.md` | before writing a word: the phrase, the headings, Search Console in Chrome |
| `kit/README.md` | before the first `.tsx`: ready parts to take |
| `ref/*.jpg` | look at them: every screen of the three pages, `projects-390.jpg` is the phone |

## The road

1. **Ask the person first.** What do they want the visitor to see, and what must the visitor do at the end? One card with one question
   (`npm run ask-person -- "…" --answer`), with your own suggestion in it. No drawing before the answer.
2. **Gather the facts.** Every claim of the page has a source: the code, a README, a door that answers, the core (`npm run ask-core`). Write
   `development-docs/landing/facts.md` (name the folder in `development-docs/README.md`, or `check:dev-docs` refuses it): claim · source · true today / planned / wrong. Planned things are said as planned or left out.
3. **Take the phrase** (`search.md` §1). One page — one main phrase, given or confirmed by the core: no other page of the project may own it.
4. **Write the story** (`design.md` §1): one person, one object, one stretch of time, from the wish to the result. One line per screen: what the visitor
   understands here that they did not a screen ago. Two screens with the same answer are one screen.
5. **Write the words**, the language of the person first: headings by `search.md` §2, the rest by `design.md` §3, then `humanizer`. Send the person the
   list of screens — heading, gold line, example. **Wait for the yes**: words are cheap to change, scenes are not.
6. **Draw** by `design.md` §2 and §4, from the kit. The page is whole on the server first; motion is the last thing added.
7. **Check the words:** `node scripts/check-words.mjs <url> --phrase "<main phrase>"` — on the preview, then live.
8. **Look:** `npm run eyes` at 390 and 1440 yourself, every screen, every picture opened. The core runs `check-look.mjs` (a browser at four widths) and
   looks too: ask with `npm run reply-core`.
9. **Publish** after the person's yes, then both checks again on the live address.
10. **Search Console** (`search.md` §4), only after a green live check. Report to the core: the phrase, the status Google showed.
11. **Four weeks later** (a line in your calendar, after the person's yes): the page's queries, positions 5–20 first; one change at a time.

## Laws

- **LAW — the truth.** A sample person, sample data and drawn screens are called so in the caption. Numbers carry a source. What others «cannot» do is not
  claimed. The honest comparison names where the other side is stronger.
- **LAW — the phone is still.** No animation on a phone, except a film. The page arrives whole without JavaScript, every picture with its blur in the HTML.
  Motion is for a computer with a mouse, stops off the screen and with «reduce motion», and never moves the page itself.
- **LAW — the buttons.** A call leads to https://fractera.ai or down this page; the source button to GitHub. Never to a Telegram group.
- **LAW — one phrase, one page.** The main phrase stands in the title, the H1 and at most one H2. Never in every heading.
- **LAW — plain words.** «Вы», everyday words, no slogans, no «not X but Y», no unexplained term. Inside a technical page the term comes after the
  example, not before it.
- **LAW — no names and logos of others inside a drawing**, no picture generator without the person: write the prompt, they make the picture.
- **LAW — only what was ordered.** A part taken from another page is that part alone; the ground, the words and the colours around it stay.

## Never

- a page made of cards in three columns with an icon each: the three pages have one such screen at most, a map of things that really are many;
- technical words as a heading because the page is about technology;
- a link to a page that does not exist yet;
- «ready» after a build. Ready is the live address, seen.
