# widget-static-fractera-home — the home of fractera.ai

Roma's home (Telegram 1078, 2026-12-20): nine sections in his order — Hero, Benefits, How we live now, What it does, How it works,
Why your data stays yours, Comparison, FAQ, the final call — in the look of the new pages (Design, Projects, Geochron). Built by the
core's main agent through this repository while root's Claude account was at its weekly limit.

## Parts

- `index.tsx` — the page: the nine sections; the `dark` class gives the shadcn parts inside (Table, the FAQ section) their night tokens.
- `hero.tsx` — section 1: the serif headline, the golden line, «Get Fractera free» and «See how it works» (→ `#how-it-works`), the four
  facts, the two phones.
- `sections-a.tsx` — sections 2–4; `sections-b.tsx` — sections 5–9. The questions are root's own `section-faq`, whole (its FAQPage
  JSON-LD is the machine copy of the visible words); the comparison is shadcn's `Table`.
- `duo.tsx`, `duo.module.css`, `real-phone.tsx`, `real-phone.module.css` — the picture slot: Geochron's two phones of its section
  «Сегодня · План и Дела» (Fractera/fractera-geochron 3d7d24c, 1:1), its screenshots in `public/home/duo/<plan|deeds>-<en|ru>.webp`.
  Roma replaces the picture of each section with his own: one `<Duo />` element per section.
- `get-fractera.client.tsx` — the one island: the button opens the install window of the former first screen (AppDialog, the steps of
  `hello.cta`, the GitHub link). Never a link to a Telegram channel or group.
- `words.ts` — the words from `_data/<lang>.json` → `home` (en is Roma's text word for word, ru its translation; other languages get
  English until their translation pass — `development-docs/translation-debt.md`).
- `markdown.ts` — the machine copy (`/<lang>/index.md`, `llms-full.txt`): the same sections, words and order.

## Cost

- Static: rendered at build, `revalidate` of the route (300 s); no request-time data, no cookies.
- JavaScript: only the install button's island (AppDialog). No motion, no observers: the same finished picture on a phone and a computer.
- Pictures: four webp screenshots (63–129 KB), blurred previews in the HTML (`StaticImage`), the hero's pair eager, the rest lazy; the
  same two files repeat in every section, so the browser loads each once.
- Font: Geologica (variable, local `@fontsource-variable/geologica`); the headline is Georgia (system).
