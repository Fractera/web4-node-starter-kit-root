# Step 1 — the Fractera site 2.0 on root

Asked by: the architect Roma (Telegram 1135, 2026-12-07), relayed by the core's main agent with its measurements.
Status: APPROVED by the core 2026-12-07 with three amendments (below). Build of root — yes.

## The core's amendments (2026-12-07)
- (a) Blog: the archive's translations are ready — publish every archive language that is in root's set; only what the archive lacks goes to translation debt; languages outside root's set stay in the archive.
- (b) Starters: no 1-hour safety revalidate and no `POST /api/starters-refresh` in v1 — refresh only by `npm run starters:sync` on «обнови стартеры».
- (c) Logo: replace the shipped fallbacks `public/icons/*` (and the `/favicon.ico` fallback) with the same orange avatar; the header's source stays CONFIG.

## What was measured before the plan (2026-12-07)

- Live title and description of https://fractera.ai/en equal the task's text; they live in `app/[lang]/(publicLayer)/_data/{en,ru}.json`.
- The element list in the header is `lib/menu/catalog-group.ts` (`catalogGroups`), merged into `siteShellData()`
  (`lib/shell/site-shell-data.ts`). The SAME function feeds root's own header (`components/menu/top/top-menu.server.tsx`) and the
  static door `/api/shell/<lang>` that the other elements draw their header from. So root can drop the list from its own header
  without touching what the others receive.
- The logo is a setting: `cfg.logo` / `cfg.iconMark` (APP-CONFIG, synced from CONFIG). Today it is `null`, so the head falls back to the
  shipped F8 files in `public/icons/`. `/favicon.ico`, `/api/config-image/icon-<size>`, the manifest and `og-default.png` already follow
  the setting at request time — no rebuild once CONFIG sets the logo.
- The custom template's home (fractera-custom-item-starter v0.3.275) is one self-contained widget
  `widget-static-hello-agentic` (night background, typewriter with pause, genie picture, CTA). Root comes from another line
  (fractera-root-starter v3.0.74): a merge of the two template lines is risky, so the first screen is PORTED — that one widget folder.
  It needs `@fontsource-variable/nunito` (not installed in root).
- Root's languages: en, ru. The old blog (core commit c3885c84) has 11 languages as `.ts` data + a `page.tsx` per post.

## Substeps — each one commit with its proof

### 1-1 Header without the element list · Pass: main
- `siteShellData(lang, { own: true })` for root's own header: no `catalogGroups`; `/api/shell/<lang>` keeps calling it without the flag.
- Root's own header gets «Блог» / «Blog» and «Стартеры» / «Starters» (a dropdown, 1-4).
- Proof: `curl /ru` has no «Нативные элементы» / «Кастомные элементы»; `curl /api/shell/ru` still has them (negative control —
  other elements unchanged); `npm run eyes` screenshot of the header.

### 1-2 The home = the custom template's first screen · Pass: design (small port, done in main unless it grows)
- Copy `widget-static-hello-agentic` into `app/[lang]/(publicLayer)/_widgets/static/`, register it, install the Nunito font.
- `_data/en.json` and `ru.json`: body → the hello widget; `title` and `description` stay byte-for-byte; the old `rootHome` widget is
  removed with its folder (the route owns its own). `/api/first-task` stays as a door — only the home stops using it.
- Proof: `curl` title/description equal the task's text (en, ru); eyes screenshot of the first screen with the typewriter; `markdown.ts`
  twin `/en/index.md` answers.

### 1-3 The blog back at /<lang>/blog and /<lang>/blog/<slug> · Pass: main
- A branch `blog` in root's own shape: list page + posts as data folders `blog/_pages/<slug>/{meta,en,ru}.json` read by one child route
  (skill `use-page-tree`), static, markdown twins (`index.md`), snippets, the sitemap, hreflang en/ru.
- Two posts: `the-end-of-prompt-engineering`, `trillion-dollar-service-opportunity`, texts from the archive in en and ru; the other
  9 languages are kept unpublished in `translation-debt.md` (root's set is en, ru).
- Proof: `/en/blog`, `/ru/blog` and both posts 200 en+ru; `/en/blog/index.md`; sitemap lists them; a non-existent slug → 404.

### 1-4 Starters — two levels over the store's catalogue, no rebuild for a new one · Pass: main
- The store's answer (via the core, 2026-12-07; the store is walled and holds no node key, so no a2a): a PUBLIC read-only door,
  no key — `GET https://f2f-marketplace.fractera.ai/api/starters?limit=&cursor=&section=&since=` and `GET /api/starters/<slug>`, plus
  its list of sections. Whitelisted fields: slug, title, summary, section, listedAt, changedAt, price, what it gives, how to install.
  Sections are the store's data, the first ten: search-research (Exa), ai-media, texts-content, messaging, payments-commerce,
  data-memory, auth-access, automation, analytics, dev-tools. An archived starter disappears from the door (its page → 404).
  Root does NOT keep a second copy of the catalogue: pages read the public door with `fetch` inside ISR (tag `starters`).
- Addresses (skill `use-route-parameters`):
  `/<lang>/starters` (all, newest first, 25) · `/<lang>/starters/page/<n>` · `/<lang>/starters/<section>` (+ `/page/<n>`) ·
  `/<lang>/starters/<section>/<slug>` (the starter). `page` is a reserved section slug.
- SEO for thousands: every list page self-canonical and indexable, `rel=prev/next`, out-of-range page → 404, an empty section is never
  drawn nor listed; starter pages in the sitemap (split by 50 000 when needed); a starter with no description → `noindex`.
- Header «Стартеры»: a dropdown of sections + «Все стартеры» (the shape of the custom template's Projects).
- A starter's page: what it does, its price, «install from your Fractera node → Маркетплейс»; no checkout.
- Without a rebuild: pages are generated on demand (`dynamicParams`) and refreshed by `revalidateTag("starters")`, triggered by
  (a) `npm run starters:sync` — model-free, run on the architect's «обнови стартеры»: it pulls `since=<last sync>` (kept in
  `SERVICE_DATA_DIR`) and revalidates the lists, the changed sections and starters. Nothing else refreshes them in v1 — no timer,
  no push door (amendment b).
- Proof: `/en/starters` lists «Веб-поиск Exa»; its page 200; a test starter listed in the store appears after `starters:sync` with no
  build (negative control: before the sync it is absent, and a slug the store does not have → 404); page 2 with one starter → 404.

### 1-5 The logo — the cheerful orange avatar · Pass: main
- Read from the project settings (CONFIG sets `logo` — the core asked it). Root adds no hard-coded copy. If the shipped fallback
  files in `public/icons/` must also change (the head before CONFIG answers), only with the core's word.
- Proof: `curl /favicon.ico`, `/api/config-image/icon-192`, the manifest and `/og-default.png` return the avatar (hash compared with
  `from-core/fractera-avatar-github.jpg` cut), header `<img src>` is the logo.

### 1-6 One build, Preview, then Accept
- One rebuild for 1-1…1-5 after Roma's explicit «yes» to the build (`before-a-build`); Preview on the core's «Preview & Deploy»;
  the final proofs of the task on the preview, then on https://fractera.ai after Accept.

## Questions to the core (not answered by the task)
1. ANSWERED 2026-12-07 — the public door above; no push in v1.
2. ANSWERED — sections are the store's. Asked back to the store: section titles in en and ru (and their one-line description for the
   section page), the starter's texts in ru as well as en (or a `lang=` parameter), and `listedAt` as ISO time for «newest first».
3. The logo: is CONFIG's `logo` set already, and should the shipped `public/icons/` fallback change too?

### 1-5 Languages: root's own ten, English alone open to search · Pass: main
- Roma, Telegram 1176 (via the core): «индекс сейчас он должен быть открыт только для английского языка. Все остальные языки пока должны быть закрыты для индексации… А вот переводы должны показываться и автоматическое переключение сайта на нужный язык в зависимости от устройства тоже должно работать».
- Root's own set in `APP-CONFIG/app-config.json` `languages`: en ru it de fr es pt tr zh — Roma's list (Telegram 1169, via the core): «Итальянский, немецкий, французский, испанский, португальский, Турецкий, китайский»; nl and pl (first taken from the archive) removed, `indexed: []`; CONFIG's set untouched; `.env.local` mirrors it (the preview bakes `NEXT_PUBLIC_SUPPORTED_LANGUAGES`).
- Search: only English is indexable (`INDEXED_LANGUAGES` = en); every other language is served with `noindex`, left out of the sitemap and of hreflang; the blog index printed hreflang on its closed versions — now `alternatesLanguages` like posts.
- `proxy.ts`: crawlers (user agent) get English; a first visit (no `NEXT_LOCALE`) to an `/en/…` document opens in the device's language when it is one of the ten (307 + cookie); the cookie keeps every later visit and a manual choice.
- Translations: both posts and the blog index in the archive's languages of the set (de es fr it pt tr) (converted from c3885c84 by matching the English leaves — the method reproduced the published ru.json byte for byte); the shell's 9 dictionaries, the starters' chrome and the header groups in all ten. Debt: the home's words and legal pages (`translation-debt.md`).

### 1-6 Corrections before the preview (the core, 2026-12-07) · Pass: main, then texts
- The guest's console «Failed to load resource: 401» on the home: the header's `/api/me` was cut by the `/api/*` gate before its
  handler, which answers a guest `{ guest: true }` itself — `/api/me` is now a public door (proven: the built proxy answers 200).
- Roma 1172: the home's buttons are visible and do nothing — `Button type="button"`, no link; `cta.href` stays in the data.
- Pass texts (Roma 1171): the home's en and ru words through `humanizer` (title and description byte for byte), then the home
  (lead, four points, the button, 75 phrases) and the four legal pages into it de fr es pt tr zh; both posts and the blog index into zh.

### 1-7 The starters mirror the blog · Pass: design
- Roma 1181: the list is the blog's list (a featured card, then 4:3 cards), covers drawn by root (a constellation from the slug, tokens only) until the store gives `cover`; sections in the header dropdown, 25 per page. A starter's page: header with crumbs, title, summary, price; then the store field `page` full width in a sandboxed iframe (no top navigation, popups to a new tab), a plain link always under it and alone when framing is refused.
- Proof: prebuild green; the dev render shows the shared cards on /ru/starters and /en/blog, the iframe with its sandbox on the Exa starter page, the link text; the framing check true for the Exa page, false for github.com and a dead host.

### 1-40 The home's headings from search data · Pass: main, then texts
- Roma 1338 (the core's handover 2026-12-22, skill `lead-the-home`): «ИИ-агент» in the H1 and in one H2 at most; every other heading a phrase of its own from another family (assistant, helper, artificial intelligence, AI architecture), taken from data — Search Console of fractera.ai first (card faa5bfdb); without it every phrase is an estimate, no invented numbers.
- The list «было → стало» in Russian with the source of each phrase → his yes → en written for real queries, the other seven say the same well (noindex), `whole.tsx` `KEY`, the gold lines stay unless a heading asks.
- Proof: `npm run widgets:ids` + `npm run prebuild` green; eyes at 390 and 1440, de/fr/tr at 360 — no heading cut; the live https://fractera.ai shows the new headings in nine languages; the core shoots the nine snippets, `ogImage ?v=` changed; the chosen phrases sent to the core.

### 1-42 The screen «Architecture» on the home · Pass: main · DONE 2026-12-23, live as 0112250
- Roma, Telegram 195, 205, 206: the first screen of the element Architecture, as it is, before «Что искусственный интеллект может сделать для вас»; copied, nothing created anew. Its
  yes to publishing — to the core, 1438.
- Done (fd91bd6): that element's files byte for byte in `widget-static-fractera-home/architecture/`, its ru and en words, seven languages translated, the section in the machine copy, the sources of its
  pictures in `development-docs/home-board/`.
- Proof: every guard of `prebuild` green; `shelves.check.mjs` — no line crosses a gold name in nine languages; thirteen pictures equal the original (`from-core/shots-16`); live on https://fractera.ai in
  ru, en, de, zh: the order of the sections, one h1, the sales section untouched, the pictures answer.
- Not checked by me: the film on the live page (the core let it play inside the draft at 1440 × 900 and 800).

### 1-43 The motherboard of the home becomes a video, with its final words · Pass: main · DONE 2026-12-23, live; the eight other films — 1-49
- Roma to the core, 1464, narrowed by 1468 and 1469, verbatim in `current-step.md`: only `#architecture`; the scenes with phones stay live, or their words would be smeared. The plan with the
  measurements — `SERVICE_DATA_DIR/from-core/scene-as-video-2026-12-23.md`, its first part first; the words of the section and the start from an empty place (1470, 1471, 1473) —
  `from-core/board-words-2026-12-23.md`; the words of the sales section, his text (1476, 1479) — `from-core/sales-words-2026-12-23.md`. All of it goes live as one change (1438).
- Done: the live scene left the build for `development-docs/home-board/scene/`; `board-film.tsx` and `film-player.client.tsx` in its place; the heading, the gold line, «how it works», «what you gain» and the
  recipe card by the parts of the other screens (`Telling`); both sections' words in nine languages; the machine copy the same; the Russian film (6.9 MB) and nine still pictures.
- Proof: the whole `prebuild` green (exit 0), types green. The player put through 22 cases in a real browser (`from-core/shots-22/player-at-work.png`): the first frame 0.3 s after the page rests, stands away and
  in a hidden tab and goes on from the same second, the visitor's pause holds, the end stands, far away the picture takes its place, again from the empty ground, no file and a browser that starts nothing give the
  picture. The ground of the film is within 1.1 of 255 of the page's ground. Pictures looked at: 360, 390, 680, 820, 1100, 1280, 1440, 1920, 2560 and nine languages. The core's measure of the section: the page's process
  100 % → 32 %, drawing 83 % → 64 %, 587 animations → one video, 1539 elements → 79; its looks: `from-core/shots-20/look.md`, `shots-21/look.md`.
- Mistakes met on the way: an empty `data-on` read as «no», so the button after a pause began the film anew (seen by the core in the test's log); the scene's offset in the recording was 70 units, not the 50 of
  `geometry.json` (found by laying the still over the old picture); a row of ten steps beside the button had been squeezed to nothing since the scene was drawn, left out by the core's word.
- Live, checked 16:35 CET in nine languages: every word of both sections on the page and in the machine copy, one h1, the still 200, the Russian film 206, no trace of the old scene. The words had gone out at 13:46, before
  the code, by my early merge (`anti-patterns.md`).
- Not checked: Safari and Firefox (the camera is a Chromium).

### 1-44 «Architecture» is a section, not a first screen · Pass: main · by the core's main agent · DONE 2026-12-23, live
- Roma to the core, 1489, verbatim in `current-step.md`: the badge «Fractera», the badge «Open source» and both buttons leave `#architecture`; the heading is of the second level, all sizes are those of the other sections.
- Done, code only: `architecture/first-screen.tsx`, `hero.module.css` (the left edge counted from `.sec` and `.inner` of the neighbours), `landing.module.css` (the sheet of the badges and buttons is gone).
- Left for the next release: `home.architecture.ui` in nine languages and in `words.ts` has no reader any more; the live old code needs it until the build.

### 1-45 A new section: the agent in the browser · Pass: main · by the core's main agent · DONE 2026-12-23, live
- Roma to the core, 1529 (2026-12-23, 13:59 UTC): his text «Ии помощник для автоматизаций через Browser use», «Нам нужно поставить такую секцию после автоматизации работы с клиентами. … прямо сейчас можешь создать эту секцию и
  опубликовать её с дыркой места анимации». The task for its animation comes next, to the core.
- Done: `home.browser` in nine languages (through humanizer; his thoughts, his order), `Browser` in `sections-c.tsx` (`#browser-use`, hs550, hs551) between `#proactive` and `#talk`, the machine copy and `llms.txt`.
- The place of the scene is EMPTY ON PURPOSE. Never fill it with the duo of phones or anything of our own.
- The sides and bands go on alternating: the new screen is violet with the picture at the left, so `#talk` took the night and its words stand at the left now. Its words and its scene are the same.

### 1-46 The column of the home is 80 % of the window · Pass: main · by the core's main agent · DONE 2026-12-23, live
- Roma to the core, 1566 (2026-12-23, 15:06 UTC): «основную ленту десктоп сайта сделать 80% от ширины экрана но не более 1800 пикселей сейчас у нас слишком длинный текст».
- Done, styles only: `--home-w` and `--home-copy` on `.page` (`home.module.css`), read by `.inner` of the home and of the step screens, by `.words` of «Architecture» and by the fan of the comparison. On a computer
  `max(1180px, min(80vw, 1800px))`: up to a window of 1475 px the column stays the 1180 px it was (80 % would be narrower than today). The words' column may grow to 46rem. The FAQ and the final call keep their 54rem.
- Seen on the live page with these rules at 1366, 1920 and 2560: the step screens are 90 to 200 px lower at 1920. A phone and a tablet (up to 68rem) are untouched; the narrow width of the header's switch still wins.

### 1-47 The film of the screen «the agent in the browser» · Pass: main · by the core's main agent · its build started 16:33 CET
- Roma to the core, 1540 (2026-12-23, 14:21 UTC): the whole story of the picture, from the video to the paid order; 1559 «Да так уже хорошо», 1563 (the phone is always seen whole, it goes away to the right), 1571 (the card under the laptop:
  the control of the browser is on, then off). Never a video: live HTML (1469).
- Done: `browser/` of the home's widget (its README says how), `public/home/browser/` (our own renders and two still pictures in each language), `home.browserFilm` and `home.browser.caption` in nine languages.
- A computer with a mouse and motion plays it only before the eyes; a phone, a touch screen and «reduce motion» get one still picture of 1245 × 1440, 135 KB before the optimiser, and none of the film's code.
- Seen before the release in a build of the section alone at 1366, 1440, 1920, 2560 and 390: plays, pauses, stands out of the eyes, no sideways scroll, no errors; about 6 ms of the main thread a frame on this server without a graphics card.
- A change of the film: the core's `data/main-agent/browser-section/film.mjs`, `css.mjs`, `site/words.json`, then `site/port.mjs` and `site/stills.mjs stills`.

### 1-48 The film of the screen «sales and the talk with clients», the insides of the wide column, a shorter «Architecture» · Pass: main · by the core's main agent
- Roma to the core, 1495 and 1519 (2026-12-23): the story of the picture; 1525 «Анимация создана превосходно»; 1583: why is it not on the site yet. His answer to the core's card: the 25 portraits (1513) are generated by a model, these people do not exist.
- Done: `clients/` of the home's widget, `public/home/clients/` (no face changed), `home.clientsFilm` and `home.proactive.caption` in nine languages; the pair of phones left this screen. One stage for both films: `film-stage/`.
- 1583, 1587, 1589: the column did not widen in his browser. The cause, reproduced: the footer's width switch keeps «narrow» for a year. 1593: the switch stays, wide is the default, as it was.
- What stands inside grows with the column (`--home-pic`: the pairs of phones and the scenes by 6 to 36 %), the headings and the gold lines run the whole width.
- 1578: `home.architecture.hero.how` lost its last sentence (the sandbox) in nine languages.
- The still pictures of a film have no blurred preview: next/image drew a grey stain in the place of a transparent picture.

### 1-49 The film of the motherboard in the eight other languages · Pass: main · committed, the core publishes
- The core's task of 2026-12-23, 17:05 CET, by Roma's 1464 and 1473: en, de, fr, es, it, pt, tr, zh get the film that begins from the empty ground, in one release.
- Done: `public/home/board/<lang>.mp4` for eight languages, byte for byte the core's files; `ru.mp4` and the nine stills untouched (the core's stills are byte for byte the same); `home.architecture.ui` (brand, grows, get) out of
  nine `_data/<lang>.json` and `words.ts`: no reader in `app`, `components`, `lib`, `scripts` since 1-44.
- Proof: `prebuild` exit 0, `tsc` exit 0; each film H.264, 1124 × 1500, 24 frames a second, 1433 frames, 59.7 s, bt709; frames of every film looked at: the empty ground first, the words of its own language, the finished board last.
- Not checked: the player on the page with these eight files and the live address: the core looks after the release.

### 1-50 A new section: planning the day · Pass: main · by the core's main agent
- Roma to the core, 1599 (2026-12-23, 16:40 UTC): the builder's section «one day, three buttons» goes into the Russian home after «the agent in the browser»; the heading is his, the words are his thoughts through humanizer.
- «Теория множеств Уилкинсона» of his dictation is the multiple resource theory of Christopher Wickens: so geochron.fractera.ai says it («по теории Уикенса видит, что можно делать одновременно»).
- Done: `day/` of the home's widget (its README line says how), `public/home/day/`, the machine copy and `llms.txt` in Russian. The three buttons stand by the phone: under it on a computer, over it on a phone.
- Seen in a build of the section alone at 1440, 1920, 390 and with «reduce motion»: plays, each button, pause, stands out of the eyes, no sideways scroll, no errors.

### 1-51 A new section: the marketplace of ready products · Pass: main · by the core's main agent
- Roma to the core, 1604 (2026-12-23, 17:22 UTC): the section «ИИ маркетплейс реальных продуктов», his thoughts through humanizer, not longer than the words of «planning the day»; one huge shop icon in the place of the picture until his illustration comes; «Architecture» goes right under it.
- Done: `home.market` in nine languages, `Market` in `sections-c.tsx`, `market.module.css`, the machine copy and `llms.txt`. The sides go on alternating: `#talk` has its picture at the left on the violet band, `#benefits` at the right.
- «За минуту» of his line became «за несколько минут», as his own paragraph says. The store has no competitor tracker today (asked live), so the caption says that the service and its price are made up.

### 1-52 The film of the marketplace screen and the shopping centre behind it · Pass: main · by the core's main agent
- Roma to the core, 1609 (2026-12-23): a shopping centre of five storeys under a glass vault in the colours of «planning the day», a phone with the Personal HQ, ten templates of a fishing shop for 2 to 10 dollars, two of them «Fractera design», the screens of each fly in and out. 1612: his photographs. 1615: the screens fly into the phone one by one and make one page. 1623, on the ten key pictures: «Прекрасно и задний фон просто потрясающий».
- Done: `market/` of the home's widget (its README line says how), `public/home/market/`, `home.marketFilm` and the caption in nine languages; the same stage and player as the other two films, no new code for a phone: it gets one still picture.
- The looks of the ten shops are those of our Design pages; the phone and the shops' screens are Russian on the Russian home and English on every other one (1625), the words beside them stand in nine languages.

### 1-53 Drawings behind five more screens · Pass: main · by the core's main agent
- Roma to the core (2026-12-23), after 1-52 («Выглядит просто космически»): 1628 a robot line behind «the agent in the browser»; 1629 an endless flat scheme of files and folders behind the sales screen; 1633 a film studio with the train of the first film behind the content screen; 1635 interface parts running away as the titles of a space film behind the site builder; 1638 the street along the Sagrada Familia, the park at the right, behind the first screen.
- Done: `back.tsx`, `back.module.css` (one part for all six, `StepScreen` takes `back`), `public/home/back/`; the bands of `#your-product` and `#proactive` turned from night to violet, or the drawing would not be seen. The flat Sagrada of the scene «What a matter is made of» is switched off in `scenes.client.tsx`; the tool itself is untouched.
- Decorations only: hidden from screen readers, asked for when the screen is near, 51 to 96 KB each.

### 1-54 The motherboard without an empty screen, a calmer studio · Pass: main · by the core's main agent
- Roma to the core, 1645 (2026-12-23): cut the laptop's film so that it begins with the motherboard already lying in its place, no empty screen; the light of the scene with the train 5 % down, the spotlights stay.
- Done: `public/home/board/<lang>.mp4` begin at second 2.9 of the old ones after half a second of the standing board (57.3 s; from second 4 on the old film is copied, not encoded again); `<lang>-first.webp`, the same first frame, stands under the film from the first byte (`board-film.tsx`, `.first`), so nothing is empty while the film loads. `public/home/back/studio.avif` and its phone twin: the brightest tenth of the picture is 6 % darker.
- A phone, a touch screen and «reduce motion» get the finished board as before.

### 1-55 Roma's own pictures behind the screens · Pass: main · by the core's main agent
- Roma to the core, 1656 (2026-12-23): no more drawings from me for these; his pictures (the train in the studio, the street at the Sagrada Familia, the robot line, the shopping centre) go behind the screens under a dark gradient, every other background follows their colours. 1662, 1665: the rockets behind the first screen with as little contrast as needed; the night city and the field of forms, «think how to use them»; 1669: the scheme of deals behind the sales screen.
- Done: `start` behind the first screen, `city` behind `#day-plan` instead of the drawn streets of London, `crawl` behind `#your-product` instead of my field (his 1648 about its turn is answered by his own picture). `public/home/back/`, 15 to 110 KB each. The first screen asks for its picture with a low priority: the headline never waits for it.
- `sales` behind `#proactive` on the Russian home; its papers carry Russian words, so the other eight languages keep the wordless `flow`, recoloured.
- A car maker's sign on two stands of the robot line and a payment sign on a form are painted over.
- The sources are 1280 × 720, the size Telegram keeps for a photo; bigger ones replace them without a change in the code.

### 1-56 Home computer or dedicated server · Pass: main · by the core's main agent
- Roma to the core, 1671 (2026-12-23): his server room behind the section about the computer and the server, no phones, a table of pluses and minuses instead. The home computer: free, memory and disk are easy to add, absolute privacy. The server: around the clock, holds up better against attacks, no expensive computer to buy, a sandbox for every microservice.
- All ten backgrounds are evened out to one brightness (Roma, 1676: a recognisable style, about the same brightness).
- Done: `home-or-server.tsx`, `home.yours` in nine languages (the heading and the gold line stay, the four cards left), the same table in the machine copy.

### 1-57 The backgrounds on a phone · Pass: main · by the core's main agent
- Roma to the core, 1678, 1680 (2026-12-23), from his phone: the pictures are monstrously big and take all the attention, of Barcelona only a car is seen; the first screen 35 % quieter, the factory, the train and Barcelona 20 %; the night city and the scheme of documents have the ideal contrast and size.
- Done: `back.module.css` (one column), the phone's cuts of `public/home/back/` 1016 of 2311 points wide instead of 780 and shown 128 vw high instead of 58 % of the screen; `data-back` names the picture for its own lift.

### 1-58 The motherboards behind the laptop · Pass: main · by the core's main agent
- Roma to the core, 1673, 1675 (2026-12-23): his picture of motherboards is the background of «our laptop», the film of `#architecture`; 1676: every background in a recognisable style and about one brightness.
- Done: `.ground` in `architecture/`, `public/home/back/board.avif`; the nine films and their first frames were made anew from the kept frames with the picture in the place of the bare ground, so no rectangle is seen round the film.
- 1690: a store of piggy banks behind `#talk`, «its own Claude model for every task»: `banks`, its pink calmed down to the violet of the others.
- 1694, 1703: New York behind `#benefits`, «zero-token». In the first picture the statue was lost behind the words and the phones; the second is laid smaller than the screen, the statue stands in the gap.
- 1705: the screens with his pictures stand one after another, those without go below: the table «computer or server» moved up under `#benefits`. The film with the motherboards: ru, en, de, fr now (`FILMED` in `architecture/first-screen.tsx`), es, it, pt, tr, zh in 1-59.
- 1-59: the films of es, it, pt, tr, zh carry the motherboards too; `FILMED` is gone.

### 1-60 One flat colour behind the home on a phone · Pass: main · by the core's main agent

- Roma 1709 (2026-12-23): on the mobile version take the backgrounds we made away from every screen, everything stays one plain colour.
- Done: up to 68rem `.page` and every `.sec` are the flat `--violet-b`, `#architecture` too; `.back`, `.ground` and the stars of `#two-apps` are not shown, and the source for a phone is an empty picture, so nothing is downloaded. The thirteen `*-phone.avif` are deleted (git keeps them). A computer is unchanged.

### 1-61 Projects, Geochron and Design are pages of this site · Pass: main · by the core's main agent

- Roma 1715 (2026-12-24): the screens Projects, Geochron and Design, each an element with its own subdomain, become ordinary pages of this project, their structure carried over one to one; then the header, the home, the links between the pages, search, the sitemap, the metadata, the pages for AI, and Search Console by hand.
- The pages: `/<lang>/projects`, `/<lang>/geochron`, `/<lang>/design` — data folders in `_pages/` (`bare`, `main`), the widgets `widget-static-fractera-projects`, `widget-static-geochron`, `widget-static-showcase-home` copied from the live code of the elements ozpvp (36828c5), ihyek (0ea41f1) and tiho3 (1b2170c). The copy is made by the core's script `data/main-agent/pages-port/port.mjs` (outside git): every difference from the source is written there; a later change of a source is brought by running it again, never by hand here.
- Different from the sources: the Design page has its own class `.dsp` and its own files `public/design-page/` (`.dp` and `/home/` belong to the home); the cards of the catalogue lead to design.fractera.ai, where the skill pages stay; buttons that led outside lead to `/<lang>#get`; the cookie banner is the site's own; a language without its words answers in English and is closed to search.
- Around them: `lib/menu/own-pages.ts` (the one place of their addresses), the header and the footer lead inside the site, `widget-static-next-pages` (three cards at the foot of each page, BreadcrumbList, `MoreLink`), five links on the home (`#matter`, `#your-product`, `#day-plan`, `#what-it-does`, `#comparison`), the sitemap (0.9) and `llms.txt` («main») by `meta.main`, one `#` heading in each Markdown copy.
- Found on the way: `proxy.ts` led every `/projects` to the retired Projects service (step 211): the rule is gone.

### 1-63 The nested pages of Design · Pass: main · by the core's main agent

- Roma 1732 (2026-12-24): Design has 14 more pages inside. They moved after its home: `/<lang>/design/<slug>`, 13 articles about design skills (`design/_pages/`, one route `design/[slug]`, its Markdown twin), and the 14 live previews, `public/design-live/<slug>/index.html` (Dithered has a preview and no article). Copied by `port.mjs design`; never edited here.
- Added to the page factory: `slots` (actions under the title, a part before the questions, a card before «back»), `next`, `heroAlt`, `sourceCode` (schema.org SoftwareSourceCode); the section `section-design-preview`. The articles keep the font of their own site.
- Search: the articles are open in English, in the sitemap (0.7) and in `llms.txt` («Design skills for Claude Code»); the previews answer `X-Robots-Tag: noindex` as before (his word of 2026-12-12), their pictures stay open. The cards of `/design` lead here; the 94 skills without a live page still lead to design.fractera.ai.

### 1-64 The blog in the footer · Pass: main · by the core's main agent

- Roma asked root on 2026-12-22, it was promised «after the headings» and forgotten; asked again on 2026-12-24 (1736). «Blog» stands in the footer of every page between Design and the legal pages, in nine languages. Both posts and the blog are in Google's index (seen in Search Console on 2026-12-24).

### 1-65 Projects, Geochron and Design in nine languages · Pass: texts · by the core's main agent

- Roma to the core, Telegram 1737 and 1743, 2026-12-24. The words of the page are translated into de, es, fr, it, pt, tr, zh (written with the skill `humanizer`, in the voice of the home: its «you» and its names of things); what is drawn inside pictures, phones, scenes and films stays English on every page but the Russian one, by his word. Each widget has `i18n/<lang>.json` laid over the English words by `lib/i18n/over.ts`; the Design drawing gets its words in `say.ts`; the letters of Turkish and French come from two latin-ext font files. The pages of the design skills are English (they open under /ru too): the seven other languages are led to /en by `next.config.ts`, not permanently. Search is unchanged: English only. The film of the first screen of Projects was Russian on the seven languages, now it is English. All of it is written by the core's script (data/main-agent/pages-port), a word changed by hand here would be lost at its next run.
- 1-66: the machine copy of the page «Design» (`/<lang>/design/index.md`) answers again: the folder `design/[slug]` of 1-63 had taken its address, and the check of that release did not look at it. Eight titles made shorter, so that with «| Fractera» they fit 70 signs.

### 1-68 The page «Architecture» · Pass: main · by the core's main agent

- Roma to the core, Telegram 1751–1795, 2026-12-24: `/<lang>/ai-workspace-architect`, sixteen parts of the node in theses, a technical page without a story; in Russian and English, the other seven languages lead to English. A button in the header and the footer.

### 1-69 Sixteen documents inside «Architecture», the marketplace's film as a video, a team behind the two Mini Apps · Pass: main · by the core's main agent

- `/<lang>/ai-workspace-architect/<slug>`: one document for each part (Telegram 1753, 1771, 1801), in Russian and English, one look (`_components/document.module.css`, after the design skill kami, MIT): two figures each (places for Roma's pictures), limits, questions, the footnote that these are starters.
- The film of `#marketplace` is a video (1805): `film-stage/video.client.tsx`, `VideoScene`; its source is in `development-docs/home-market/`. The hall behind it is laid by the units of the film, so the video and the page show one picture.
- Roma's picture of a meeting behind `#two-apps` (1806), a computer only.
- 1-70 (1822): every document has three ways in more and three ways out («Related parts»), headings of its own, its own snippet; every picture of the site is called «Fractera | the heading of its section» (`lib/picture-alt.ts`; Roma 1925), the second one of a section with a word of what it shows; no alt stands twice on a page. The texts, the links and the alts are laid by the core's `data/main-agent/architecture-page/nested/build.py`, checked by its `audit.mjs`.
- Roma's pictures (Telegram 1829–1922, 2026-12-24), drawn by him in one evening by the core's orders: sixteen scenes of dark glass on the page «Architecture» (`public/architecture/main/<slug>.webp`, 4:3; on a computer their night melts into the band, `.drawn`, `.dusk`), thirty-two ink drawings in the documents (`public/architecture/<name>.webp`, 16:9, one paper and one ink with the page). The names of the files say what is drawn.
- A short compound («ИИ-агента») is no longer cut after its hyphen in the title of a page (`components/content-page/page-header.server.tsx`).
