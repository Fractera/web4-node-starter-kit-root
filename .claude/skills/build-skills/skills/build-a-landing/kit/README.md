# The kit — the real parts of projects.fractera.ai (Fractera/fractera-projects d64508e, MIT) and two parts of the home

Take a part, never retype it. Copy into your own widget folder (`_widgets/static/widget-static-<name>-landing/`), then give new `data-block` addresses
with `npm run widgets:ids` and check the imports against your element: these files import `@/components/ui/*`, `@/lib/utils`, `lucide-react` and, for
the film only, `@/_tools/phone-film` (leave the film out unless you have the tool). Fonts: `@fontsource-variable/geologica`, `@fontsource-variable/shantell-sans`.

| File | What it is |
|---|---|
| `screen-parts.tsx` | `Screen`, `Copy` (kicker, H2, how, gain, recipe) and `Recipe` — the grammar of every screen |
| `landing.module.css` | the sky (`sky1`…`sky13`), the type, the buttons, the recipe card, the phone, the comparison fan, the grid of cards, the notebook sheet, the motion gate |
| `index.tsx`, `later-screens.tsx` | the whole page in order: how screens, phones, JSON-LD and the questions stand together — an example, not a form to fill |
| `landing.i18n.ts`, `words.ts` | the words of a page in one file per page, typed, en and ru: the length and the voice to match |
| `stage-motion.client.tsx` | the only motion island: computer, mouse, no reduced motion; a screen plays once when the page rests |
| `callout.client.tsx`, `callout.module.css` | a gold line that draws itself to a detail |
| `markdown.ts` | the machine copy of the same words |
| `gold-line.tsx`, `whole.tsx` | from the home: the human line under a search heading; a phrase that never breaks in the middle. Put your own phrases into `KEY` |

More scenes to take whole: Geochron (Fractera/fractera-geochron — two phones, a board, a day on a scale, source list), Design (Fractera/fractera-design — phones
with screens drawn in HTML, a laptop, cards). All three repositories are public.
