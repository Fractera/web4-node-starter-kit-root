# The review of this page

This page was drawn first and then reviewed by the skill `web-design-guidelines` of vercel-labs/agent-skills, version 1.1.0, on 2026-12-25. The skill draws nothing:
it reads finished files, holds them against a fixed list of rules and answers in short lines, the file, the line and what is wrong. The list lies inside the
skill, pinned to commit 434b7f9 of vercel-labs/web-interface-guidelines; its checksum was compared before the review and is right. Nothing was fetched anew.

104 rules, 25 findings, 16 mended, 9 left as they are. The numbers on the page are counted from this file by `ticks/build.mjs`.

The files read are the ones written by hand: `ticks/page.html`, `ticks/page.css` and `ticks/yes.js`. `index.html` is made from them.

## The first answer

Of the page as first drawn, commit 806f658, unchanged since. The lines are numbered below in this order.

<!-- first -->
## ticks/page.html

ticks/page.html:5 - strokes run to the edge, no `viewport-fit=cover` and `env(safe-area-inset-*)`
ticks/page.html:6 - missing `<meta name="theme-color">`
ticks/page.html:15 - skip link lands past the headline and the scene → main content
ticks/page.html:20 - names lack `translate="no"`: Fractera, Telegram, Claude, Haiku, Sonnet, Opus
ticks/page.html:28 - headings and buttons in sentence case → Title Case
ticks/page.html:37 - button label "Yes" is generic
ticks/page.html:39 - passive voice: "Nothing is posted", again at 108
ticks/page.html:46 - counts in words: "Two strokes", "One stroke", "three" at 91 → numerals
ticks/page.html:49 - narrow columns, "and" in headings → `&`
ticks/page.html:91 - hardcoded times "23:40", "07:00" → `Intl.DateTimeFormat`
ticks/page.html:145 - passive voice: "This page was checked too"
ticks/page.html:156 - open answers not in the URL
ticks/page.html:156 - first person: "Do I need a server?" → second person
ticks/page.html:159 - `8 GB`, `16 GB` → `8&nbsp;GB`, `16&nbsp;GB`

## ticks/page.css

ticks/page.css:9 - dark page, `<html>` missing `color-scheme: dark`
ticks/page.css:9 - no `overscroll-behavior: none` inside `@media (pointer: fine)`
ticks/page.css:17 - headings and anchors lack `scroll-margin-top`
ticks/page.css:24 - focus ring of the last button is cream on lime, 1.18 : 1, not visible
ticks/page.css:41 - buttons and links lack `touch-action: manipulation`
ticks/page.css:48 - `:focus` → `:focus-visible`
ticks/page.css:67 - SVG transform on `<path>` → on a `<g>` with `transform-box: fill-box`
ticks/page.css:135 - `summary` has no `hover:` state, nor has the name in the header
ticks/page.css:135 - `summary` leaves `-webkit-tap-highlight-color` to the browser
ticks/page.css:147 - last button turns lime under the mouse, on a lime stroke: it disappears

## ticks/yes.js

ticks/yes.js:4 - state of the scene not in the URL
<!-- end -->

## What was mended

<!-- mended -->
- 1: `viewport-fit=cover`; the side margin is never smaller than the safe area, and the header keeps clear of the top one.
- 2: `theme-color` is the bottle green of the page; the build compares the two.
- 3: the link leads to `#content`, where the headline begins, and says «Skip to the content».
- 4: the build wraps every one of these names in the text of the page in `translate="no"`.
- 10: the drawing keeps the hours as data; the words are made from the same data by `Intl.DateTimeFormat`, so they cannot differ.
- 11: «The skill Web Design Guidelines checked this page too».
- 14: both numbers hold their unit.
- 15: `color-scheme: dark` on `<html>`.
- 17: `scroll-margin-top: 24px` on every heading and anchor.
- 18: the ring of the last button is bottle green, 9.83 : 1 on lime.
- 19: `touch-action: manipulation` on every link, button and question.
- 20: `.skip:focus-visible`.
- 21: the stroke that fills is a `<g>` with `transform-box: fill-box`; it still grows from the corner.
- 22: a question and the name in the header are underlined under the mouse.
- 23: the browser's own flash is off everywhere on purpose; a pressed question is underlined instead.
- 24: under the mouse the last button turns cream.
<!-- end -->

## The second answer

Of the same files after the mending. The lines have moved by one.

<!-- second -->
## ticks/page.html

ticks/page.html:29 - headings and buttons in sentence case → Title Case
ticks/page.html:38 - button label "Yes" is generic
ticks/page.html:40 - passive voice: "Nothing is posted", again at 109
ticks/page.html:47 - counts in words: "Two strokes", "One stroke", "three" at 92 → numerals
ticks/page.html:50 - narrow columns, "and" in headings → `&`
ticks/page.html:157 - open answers not in the URL
ticks/page.html:157 - first person: "Do I need a server?" → second person

## ticks/page.css

ticks/page.css:9 - no `overscroll-behavior: none` inside `@media (pointer: fine)`

## ticks/yes.js

ticks/yes.js:4 - state of the scene not in the URL
<!-- end -->

## What was left, and why

<!-- left -->
- 5: the words of the landing are fixed by the person who owns them, and they are written in sentence case.
- 6: the word is the idea of the page. The question stands right above it and is tied to it by `aria-describedby`, so a screen reader says both.
- 7: fixed words. «Nothing is posted until your yes» puts the weight on nothing, where it belongs.
- 8: the two strokes are the parts of the sign, not a count to compare; «three heating offers» is what a person says aloud.
- 9: fixed words, and they fit their columns.
- 12: seven short answers. Several can be open at once, and nothing is lost when the page is opened anew.
- 13: the questions are asked by the visitor. The answers say «you».
- 16: the rule itself warns of its price: it also takes the swipe back between pages from a trackpad.
- 25: an address that opens with the yes already given would show somebody else's yes.
<!-- end -->

## Every rule

The text of the rules is Vercel's (MIT, see `CREDITS.md`), but for number 20, which is said in our words. 32 were kept from the start, 17 led to a mend, 8 are not followed, and 47 have nothing to
judge here: there is no form, no long list, no film and no code that draws the page twice.

<!-- rules -->
| No. | Part | Rule | On this page |
|---|---|---|---|
| 1 | Accessibility | Icon-only buttons need `aria-label` | nothing to judge: no button without words |
| 2 | Accessibility | Form controls need `<label>` or `aria-label` | nothing to judge: no form |
| 3 | Accessibility | Interactive elements need keyboard handlers (`onKeyDown`/`onKeyUp`) | kept: buttons, links and `<summary>` bring their own |
| 4 | Accessibility | `<button>` for actions, `<a>`/`<Link>` for navigation (not `<div onClick>`) | kept |
| 5 | Accessibility | Images need `alt` (or `alt=""` if decorative) | kept |
| 6 | Accessibility | Decorative icons need `aria-hidden="true"` | kept |
| 7 | Accessibility | Async updates (toasts, validation) need `aria-live="polite"` | kept: `role="status"` |
| 8 | Accessibility | Use semantic HTML (`<button>`, `<a>`, `<label>`, `<table>`) before ARIA | kept |
| 9 | Accessibility | Headings hierarchical `<h1>`–`<h6>`; include skip link for main content | mended, finding 3 |
| 10 | Accessibility | `scroll-margin-top` on heading anchors | mended, finding 17 |
| 11 | Accessibility | Meaningful media needs captions, transcripts, or descriptions as applicable | nothing to judge: no film, no sound |
| 12 | Accessibility | Media controls need keyboard support; decorative media needs assistive-tech hiding | nothing to judge |
| 13 | Focus States | Interactive elements need visible focus: `focus-visible:ring-*` or equivalent | mended, finding 18 |
| 14 | Focus States | Never `outline-none` / `outline: none` without focus replacement | kept |
| 15 | Focus States | Use `:focus-visible` over `:focus` (avoid focus ring on click) | mended, finding 20 |
| 16 | Focus States | Group focus with `:focus-within` for compound controls | nothing to judge |
| 17 | Focus States | Sticky headers/footers/overlays must not cover the focused element | nothing to judge: nothing sticks |
| 18 | Forms | Inputs need `autocomplete` and meaningful `name` | nothing to judge: no form |
| 19 | Forms | Use correct `type` (`email`, `tel`, `url`, `number`) and `inputmode` | nothing to judge: no form |
| 20 | Forms | A paste is never stopped (`onPaste` + `preventDefault`) | nothing to judge: no form |
| 21 | Forms | Labels clickable (`htmlFor` or wrapping control) | nothing to judge: no form |
| 22 | Forms | Disable spellcheck on emails, codes, usernames (`spellCheck={false}`) | nothing to judge: no form |
| 23 | Forms | Checkboxes/radios: label + control share single hit target (no dead zones) | nothing to judge: no form |
| 24 | Forms | Submit button stays enabled until request starts; spinner during request | nothing to judge: no form |
| 25 | Forms | Errors inline next to fields; focus first error on submit | nothing to judge: no form |
| 26 | Forms | Placeholders end with `…` and show example pattern | nothing to judge: no form |
| 27 | Forms | `autocomplete="off"` on non-auth fields to avoid password manager triggers | nothing to judge: no form |
| 28 | Forms | Warn before navigation with unsaved changes (`beforeunload` or router guard) | nothing to judge: no form |
| 29 | Animation | Honor `prefers-reduced-motion` (provide reduced variant or disable) | kept |
| 30 | Animation | Animate `transform`/`opacity` only (compositor-friendly) | kept |
| 31 | Animation | Never `transition: all`—list properties explicitly | kept |
| 32 | Animation | Set correct `transform-origin` | kept |
| 33 | Animation | SVG: transforms on `<g>` wrapper with `transform-box: fill-box; transform-origin: center` | mended, finding 21; the origin is the corner of the tick, not its centre, because the stroke grows from there |
| 34 | Animation | Animations interruptible—respond to user input mid-animation | kept |
| 35 | Animation | Autoplay motion >5 seconds alongside other content needs pause, stop, or hide controls | nothing to judge: nothing moves by itself |
| 36 | Animation | Muted decorative loops must stop under `prefers-reduced-motion` | nothing to judge |
| 37 | Typography | `…` not `...` | kept: none on the page |
| 38 | Typography | Curly quotes `“` `”` not straight `"` | kept |
| 39 | Typography | Non-breaking spaces: `10&nbsp;MB`, `⌘&nbsp;K`, brand names | mended, finding 14, and 4 for the names |
| 40 | Typography | Loading states end with `…`: `"Loading…"`, `"Saving…"` | nothing to judge |
| 41 | Typography | `font-variant-numeric: tabular-nums` for number columns/comparisons | nothing to judge: no column of numbers |
| 42 | Typography | Use `text-wrap: balance` or `text-pretty` on headings (prevents widows) | kept |
| 43 | Content Handling | Text containers handle long content: `truncate`, `line-clamp-*`, or `break-words` | nothing to judge: every text is ours and fixed |
| 44 | Content Handling | Flex children need `min-w-0` to allow text truncation | nothing to judge |
| 45 | Content Handling | Handle empty states—don't render broken UI for empty strings/arrays | nothing to judge |
| 46 | Content Handling | User-generated content: anticipate short, average, and very long inputs | nothing to judge |
| 47 | Images | `<img>` needs explicit `width` and `height` (prevents CLS) | kept |
| 48 | Images | Below-fold images: `loading="lazy"` | nothing to judge: one picture, on the first screen |
| 49 | Images | Above-fold critical images: `priority` or `fetchpriority="high"` | nothing to judge: that picture is a small mark, not the main thing |
| 50 | Performance | Large lists (>50 items): virtualize (`virtua`, `content-visibility: auto`) | nothing to judge: the longest list has 7 lines |
| 51 | Performance | No layout reads in render (`getBoundingClientRect`, `offsetHeight`, `offsetWidth`, `scrollTop`) | kept |
| 52 | Performance | Batch DOM reads/writes; avoid interleaving | kept |
| 53 | Performance | Prefer uncontrolled inputs; controlled inputs must be cheap per keystroke | nothing to judge |
| 54 | Performance | Add `<link rel="preconnect">` for CDN/asset domains | nothing to judge: everything lies beside the page |
| 55 | Performance | Critical fonts: `<link rel="preload" as="font">` with `font-display: swap` | kept |
| 56 | Performance | Prefer `<video autoplay muted loop playsinline>` over animated GIF; provide a still alternative | nothing to judge |
| 57 | Performance | Short non-essential loops: Safari H.264 MP4 `<picture>` source, `prefers-reduced-motion` media condition, and still fallback | nothing to judge |
| 58 | Navigation & State | URL reflects state—filters, tabs, pagination, expanded panels in query params | not followed, finding 12 |
| 59 | Navigation & State | Links use `<a>`/`<Link>` (Cmd/Ctrl+click, middle-click support) | kept |
| 60 | Navigation & State | Deep-link all stateful UI (if uses `useState`, consider URL sync via nuqs or similar) | not followed, finding 25 |
| 61 | Navigation & State | Destructive actions need confirmation modal or undo window—never immediate | kept: «Undo» |
| 62 | Touch & Interaction | `touch-action: manipulation` (prevents double-tap zoom delay) | mended, finding 19 |
| 63 | Touch & Interaction | `-webkit-tap-highlight-color` set intentionally | mended, finding 23 |
| 64 | Touch & Interaction | `overscroll-behavior: contain` in modals/drawers/sheets | nothing to judge |
| 65 | Touch & Interaction | Page rubber-band suppression: `overscroll-behavior: none` on `<html>` inside `@media (pointer: fine)`; keep coarse-pointer page defaults for pull-to-refresh. Test hybrid touch devices: `pointer` describes the primary input, and `none` also disables scroll chaining and native swipe navigation | not followed, finding 16 |
| 66 | Touch & Interaction | During drag: disable text selection, `inert` on dragged elements | nothing to judge |
| 67 | Touch & Interaction | Drag/swipe/pinch/path gestures need tap/click and keyboard alternatives unless essential | nothing to judge |
| 68 | Touch & Interaction | `autoFocus` sparingly—desktop only, single primary input; avoid on mobile | kept |
| 69 | Safe Areas & Layout | Full-bleed layouts need `env(safe-area-inset-*)` for notches | mended, finding 1 |
| 70 | Safe Areas & Layout | Avoid unwanted scrollbars: `overflow-x-hidden` on containers, fix content overflow | kept |
| 71 | Safe Areas & Layout | Flex/grid over JS measurement for layout | kept |
| 72 | Dark Mode & Theming | `color-scheme: dark` on `<html>` for dark themes (fixes scrollbar, inputs) | mended, finding 15 |
| 73 | Dark Mode & Theming | `<meta name="theme-color">` matches page background | mended, finding 2 |
| 74 | Dark Mode & Theming | Native `<select>`: explicit `background-color` and `color` (Windows dark mode) | nothing to judge |
| 75 | Locale & i18n | Dates/times: use `Intl.DateTimeFormat` not hardcoded formats | mended, finding 10 |
| 76 | Locale & i18n | Numbers/currency: use `Intl.NumberFormat` not hardcoded formats | kept: numbers of one or two digits |
| 77 | Locale & i18n | Detect language via `Accept-Language` / `navigator.languages`, not IP | nothing to judge: one language |
| 78 | Locale & i18n | Brand names, code tokens, identifiers: wrap with `translate="no"` to prevent garbled auto-translation | mended, finding 4 |
| 79 | Hydration Safety | Inputs with `value` need `onChange` (or use `defaultValue` for uncontrolled) | nothing to judge |
| 80 | Hydration Safety | Date/time rendering: guard against hydration mismatch (server vs client) | nothing to judge |
| 81 | Hydration Safety | `suppressHydrationWarning` only where truly needed | nothing to judge |
| 82 | Hover & Interactive States | Buttons/links need `hover:` state (visual feedback) | mended, finding 22 |
| 83 | Hover & Interactive States | Interactive states increase contrast: hover/active/focus more prominent than rest | mended, finding 24 |
| 84 | Content & Copy | Active voice: "Install the CLI" not "The CLI will be installed" | mended, finding 11; not followed, finding 7 |
| 85 | Content & Copy | Title Case for headings/buttons (Chicago style) | not followed, finding 5 |
| 86 | Content & Copy | Numerals for counts: "8 deployments" not "eight" | not followed, finding 8 |
| 87 | Content & Copy | Specific button labels: "Save API Key" not "Continue" | not followed, finding 6 |
| 88 | Content & Copy | Error messages include fix/next step, not just problem | nothing to judge |
| 89 | Content & Copy | Second person; avoid first person | not followed, finding 13 |
| 90 | Content & Copy | `&` over "and" where space-constrained | not followed, finding 9 |
| 91 | Anti-patterns (flag these) | `user-scalable=no` or `maximum-scale=1` disabling zoom | kept |
| 92 | Anti-patterns (flag these) | `onPaste` with `preventDefault` | nothing to judge |
| 93 | Anti-patterns (flag these) | `transition: all` | kept |
| 94 | Anti-patterns (flag these) | `outline-none` without focus-visible replacement | kept |
| 95 | Anti-patterns (flag these) | Inline `onClick` navigation without `<a>` | kept |
| 96 | Anti-patterns (flag these) | `<div>` or `<span>` with click handlers (should be `<button>`) | kept |
| 97 | Anti-patterns (flag these) | Images without dimensions | kept |
| 98 | Anti-patterns (flag these) | Large arrays `.map()` without virtualization | nothing to judge |
| 99 | Anti-patterns (flag these) | Form inputs without labels | nothing to judge |
| 100 | Anti-patterns (flag these) | Icon buttons without `aria-label` | nothing to judge |
| 101 | Anti-patterns (flag these) | Hardcoded date/number formats (use `Intl.*`) | mended, finding 10 |
| 102 | Anti-patterns (flag these) | `autoFocus` without clear justification | kept |
| 103 | Anti-patterns (flag these) | Animated GIF when compressed video is suitable | nothing to judge |
| 104 | Anti-patterns (flag these) | Gesture-only action without tap/click and keyboard alternative | nothing to judge |
<!-- end -->

## What the skill cannot see

It reads code and does not look at the page. It cannot see that a word lies on a drawing, that a stroke is cut in the wrong place or that a page is dull. Its answer had
nothing about two faults that a picture showed at once while the page was being drawn: the stroke that fills lay beside its outline, and on a tablet the outline ran
through a line of text. Both were mended before the review. A third was made by a mend itself: with finding 4 closed, the words of the question «What does Telegram see?» stood far
apart, and the second answer did not see it either; the next picture did, and it is mended. Three things watch over that here: `ticks/ticks.mjs` refuses strokes that do not meet, a waiting tick with a full
long stroke and a word nearer than 28 px to a thing that is not its own; `ticks/build.mjs` refuses a pair of colours under 4.5 : 1; and the page was opened in 33 windows from 320 to 1920 px wide.

## What was decided here, not by the skill

- **The idea** came with the task: a tick has two strokes, the assistant draws the first and your yes is the second. A full stroke is done, an outline waits.
- **The type** is Bricolage Grotesque alone, 800 and 400. Where its strokes meet, it is cut in narrow and sharp, like the corner of a tick, and that shows most in the large sizes. Its zero is
  plain. The font has a cut for every size, so one file gives the headline and the small text.
- **The colours**: bottle green `#0E3A2D`, cream `#F3F7E4`, lime `#D4F03C`, grey-blue `#8FB8C9`. Cream on green 11.58 : 1, green on lime and lime on green 9.83, grey-blue on green 5.94.

<!-- shown: 3, 18, 22, 24 -->
