# widget-static-fractera-home — the home of fractera.ai

Roma's home (Telegram 1078, 2026-12-20; his new order 1106–1110): the hero, his screens 2–6, then the sections in his order — Hero, Benefits, How we live now, What it does, How it works,
Why your data stays yours, Comparison, FAQ, the final call — in the look of the new pages (Design, Projects, Geochron). Built by the
core's main agent through this repository while root's Claude account was at its weekly limit.

## Parts

- `index.tsx` — the page: the nine sections; the `dark` class gives the shadcn parts inside (Table, the FAQ section) their night tokens.
- Headings (Roma, Telegram 1317, 1322, 1326; his verdict 1338 and root's substep 1-40): «AI agent» stands in the H1 and in one H2 (the three
  steps); every other H2 carries a search phrase of its own from another family — personal AI assistant, AI website builder, AI content
  creation, sales automation, Claude model, zero-token architecture, Telegram Mini Apps, AI helper, artificial intelligence, self-hosted AI,
  private AI, the brand, free AI assistant, and Roma's own for the motherboard, microservice architecture for a multi-agent AI workspace (1471 to the core) — and the line under it says the same to a person (`sub` in the page data, drawn by `gold-line.tsx`
  in the gold of the first screen's lead). One phrase is never repeated in all of them: Google counts that as keyword stuffing. English is the
  language search reads, so its phrases are written for real queries, not translated; the sources of each phrase —
  `development-docs/home-seo/2026-12-22-search-console.md`. `whole.tsx` keeps a key phrase on one line while it fits the narrowest phone.
- `hero.tsx` — section 1: the serif headline, the golden line, «Get Fractera free» and «See how it works» (→ `#how-it-works`), the four
  facts, the two living phones (Roma, Telegram 1086, 1090, 1094).
- The first screen's film: `hero-phones.tsx` (server: two stills, one painted — the film's first moment where the film plays, the
  snippet's 11:45 everywhere else, a phone first of all; Roma, Telegram 1266) → `film-duo.tsx` (the two phones, the callouts
  «Telegram bot» / «Telegram Mini App», words `home.film`) → `hero-film.client.tsx` (the gate: a computer with motion fetches the film
  after paint) → `hero-live.client.tsx` (the scenes one after another, the board following the chat's clock; off the screen or in a
  hidden tab the whole film stands still and goes on from the same moment when it comes back — Roma, Telegram 1167). The left screen is
  Geochron's player copied whole from Fractera/fractera-geochron 3d7d24c — `phone-player.client.tsx` (+ `onClock`, + a pausable run), `phone.tsx`,
  `phone.module.css`, `feed.ts`, `feed-card.mjs`, `typeset.mjs`, `widths.mjs`, `choice.mjs`, `day.ts`, `geo.client.tsx`; the right one is
  Geochron's board as the Mini App's «Дела» screen — `board-view.tsx` (pure), `board-follow.client.tsx` (follows the clock, the card in
  the centre, a trip's sheet after it). Claire's day: `public/home/film/` (`day`, `scenes`, `snippets`, `ui` in ru and en; every other
  language watches the English film), read by `film-data.ts` on the server and fetched by the browser; its pictures `public/geochron/`.
- `sections-c.tsx` — Roma's screens 2–6 (Telegram 1106, 1108, 1110), right after the hero: «What a matter is made of» (Projects' screen
  whole, its scene `AnatomyScene`), your own site or Telegram app (Design's scene «Вишня», below), content with AI, the proactive mode
  (the first has its own scene, `studio.tsx`; the second keeps the duo of phones until its picture: «анимация позже»), «talk the way you like» (Projects' scene «Each matter gets its own model», `ForkScene`).
  Their parts are Projects' own (`screens.tsx`, `screens.module.css`: Copy, Recipe, SceneStage from Fractera/fractera-projects d64508e);
  the scenes are the tool `_tools/phone-film` taken whole from Projects (`source` in its card), fed by `scenes.client.tsx` with their
  ru/en scenarios and the pictures of `public/film/fractera-anatomy` and `public/film/fractera-routing`. Words: `home.screens`,
  `home.matter`, `home.site`, `home.content`, `home.proactive`, `home.talk` in all nine languages.
- `cherry.tsx`, `cherry.client.tsx`, `cherry.css`, `cherry-html.ts` — the third screen's picture (Roma, Telegram 1136, 1150: «целиком … без
  изменений»): Design's scene «Вишня» (design.fractera.ai, #dp-approve: the coffee shop's Mini App phone, its approve button, the three
  pages that fly out of it) taken from the live page as it is — the picture's HTML in ru and en (other languages show en), every rule
  that touches it in its order with its @media, Design's wrappers `.dp › .s.l.day › .in` so the rules hold unchanged, its fonts and
  pictures in `public/home/cherry/` (all CC0 or public domain, `img/SOURCE.json`). Only the picture is Design's: the band and the
  words stay the home's own (Roma, Telegram 1158). On a computer the pages fly in when the pointer first comes over the picture and
  stay, the phone leans to it as on Design; on a phone or a tablet — the home's own exception (Roma 1164 and his card's «да») — they
  fly out of the phone once, when the screen comes before the eyes; a calm setting or no script — everything simply stands.
- `studio.tsx`, `studio-phone.tsx`, `studio-layers.tsx`, `studio-tape.tsx`, `studio-parts.tsx`, `studio.css`, `studio-pose.json` — the picture
  of the screen «Create audio and video» (Roma, Telegram 1261): a phone with a video page of white-and-red placeholders (no words, no
  logo), four layers in which one clip is put together (photo, motion, voice, the whole clip) and an editor's tape under them; the
  pattern is Design's «a page in layers» (#dp-proto), the phone is cherry.css's. The runner is Roma's photo (Telegram 1295, made in Nano
  Banana to our prompt): `public/home/studio/photo.webp` and the player's frame are cut from it; his three squares (1302–1304: the start,
  the water, the fortieth kilometre) are the row on the top layer (`more-1..3.webp`) and, with the finish, the twelve frames of the tape; its
  outline and joints are traced on it by hand (`studio-pose.json`) — a new photo needs a new trace. Words: `home.studio` in nine
  languages. A phone gets the finished picture, nothing moves; on a computer the layers fly out on the first hover, then the row lands square by square (1305), and the tape, the
  voice and the trail run while the scene is on the screen and the page does not scroll (`SceneLife` in `cherry.client.tsx`).
- `sections-a.tsx` — the sections built before (1078): Benefits, How we live now, What it does; `sections-b.tsx` — How it works,
  Why your data stays yours, Comparison, FAQ, the final call. The questions are root's own `section-faq`, whole (its FAQPage
  JSON-LD is the machine copy of the visible words); the comparison is Projects' honest comparison with Claude Duet
  (Fractera/fractera-projects d64508e, its words in ru/en word for word, `compare.module.css` its look) on the home's own band, with
  the line on who owns Claude, Claude Code and Claude Duet; the first screen's second button «Compare with Claude Duet» comes down to
  it (Roma, Telegram 1175, 1176). The home's meta, lead and `llms.txt` say «like Claude Duet, but private and economical» (1172).
- `architecture/` — the screen «Architecture» right under the marketplace screen (since 1604) (Roma, Telegram 195, 205, 206; its heading, line and paragraphs of
  2026-12-23, to the core 1470, 1471): the words on the left by the parts of every other screen (`Telling` of `screens.tsx`), the motherboard on the right as a film of one
  minute. `first-screen.tsx` — the entrance; `board-film.tsx` — the place of the board and the finished board as a picture with its three gold names in HTML;
  `film-player.client.tsx` — the player; `hero.module.css` — the two halves and the ground, the same as inside the film. The film begins with the bare board lying in its
  place (1645), and the same frame stands there as a picture until the film moves, so the place is never empty and nothing is seen to change (1473); it plays while the board is before the eyes, stands still elsewhere and goes on from the same second; one round button under it: pause, go on, again. A
  phone, a touch screen, «reduce motion», a page without a script and a film that did not come get the picture; a phone has the names as a list. Files:
  `public/home/board/<lang>.mp4`, `<lang>-first.webp`, `<lang>.webp`; behind it Roma's motherboards (1673, 1675), `public/home/back/board.avif`, the same picture as inside the film. The scene it is recorded from and how to record it again — `development-docs/home-board/`. Words: `home.architecture`
  (`notes[…].name` are the gold names, their `text` is for the machine copy; the rest of `board` is seen in the film: a change asks for a new recording).
- `film-stage/` — the stage of the home's films. A film of the marketplace is a video since 1805 (`VideoScene`, `video.client.tsx`, `video.module.css`: the player goes round and round, stands out of the eyes; the hall behind it is laid by the units of the stage, the same picture as inside the video). The two others are drawn live (1469): `films.ts` — which films there are; `scene.tsx` — two still pictures from the
  server, the browser takes one; `player.client.tsx` — a computer with a mouse and motion loads the film one window away, plays it before the eyes, stands elsewhere and goes on from the
  same second, one round button. A phone, a touch screen and «reduce motion» get the still picture and none of the film's code.
- `film-stage/network.tsx`, `relay.client.tsx`, `relay.module.css` — the network of Web4 (`#network` and the first screen of «Web4-A2A»; Roma, 2635–2666): two videos, the beginning once and then the circle
  for ever, handed from one `<video>` to the other at the last frame. Behind it the night Earth, `public/home/back/earth-film.avif`, laid by the units of the stage, the same picture as inside the videos. Files: `public/home/network/earth-{start,round}-{ru,en}.mp4`,
  `still-{ru,en}.webp` (a phone, no motion), `snippet-{ru,en}.webp`. Words: `home.network`. Made by the core's `data/main-agent/web4-network-scene/film/`.
- `back/class.avif` behind `#team` (2707; its scene is the one of «Launch» without a ground, `team-film.tsx`) and `back/robots.avif` behind `#what-it-does` (2713): his pictures, toned by the core's `data/main-agent/market-section/photo.mjs`.
- `clients/` — the film of `#proactive` (1495, 1513, 1519, 1525): the strip of clients from the CRM, a red one, the offer the AI writes, three ways back: a call, WhatsApp, a letter; 42 seconds, then
  a circle without a seam. Words: `home.clientsFilm`; the numbers and faces: `people.ts`, `public/home/clients/`. Made by the core's `data/main-agent/client-section/site/port.mjs`.
- `browser/` — the film of `#browser-use` (1540, 1559, 1563, 1571): a laptop where the agent finds a video, gathers the parts and fills the cart, a phone with the bot's chat and the project;
  45.6 seconds, over and over. Words: `home.browserFilm`; `public/home/browser/` (our own renders; the shop, brands and prices are invented). Made by `data/main-agent/browser-section/site/port.mjs`.
  Both films: `film.ts` is the clock (`seek(t)` draws any second), `markup.ts` the drawing. A change goes to the core's files, not here by hand; a change of a word asks for new still
  pictures (`FILM=clients|browser site/stills.mjs stills`).
- `home-or-server.tsx`, `home-or-server.module.css` — «home computer or dedicated server» (`#your-data`, right under `#benefits` since 1705: the screens with a background go first; Roma to the core, Telegram 1671): shadcn's `Table` on a pane of dark glass, eight lines, four won by each side, in the place of the two phones and the four cards; his server room (`servers`) behind it. On a phone the name of a line stands over its two cells. Words: `home.yours` (`rows`: what, who wins, the computer's words, the server's words); the machine copy gives the same table.
- `late/` — the text first, the heavy after it (Roma to the core, Telegram 3210). `late-picture` — a background: 24 blurred pixels in the HTML, the real file waits behind every other one and comes out of the blur when the page is alive. `wake` with `.rest` —
  the screens below the first are laid out when their turn comes (`content-visibility`), woken one by one after `load`; an address with a place in it (`#comparison`) has them all at once. `when-loaded` — films and videos begin after `load`. The
  styles travel in the HTML (`next.config.ts`, `inlineCss`). Measured by the core's data/main-agent/home-speed/. A new screen needs nothing; a new background goes through `Back` or `LatePicture`, never a bare `<img>`.
- `back.tsx`, `back.module.css` — what stands behind the picture of a screen (`StepScreen` takes `back`; the first screen and `day/` put `Back` themselves). Roma's own pictures under a dark gradient (to the core, Telegram 1651–1666): `start` (the first screen, rockets, quiet), `street` (`#matter`, the street along the Sagrada Familia), `crawl` (`#your-product`, a field of interface parts), `studio` (`#content`, a train leaves the screen of a film studio), `line` (`#browser-use`, a robot line of a car factory), `city` (`#day-plan`, a night city with its routes), `mall-film` (`#marketplace`, a shopping centre, laid by `film-stage/`), `banks` (`#talk`, a store of piggy banks, 1690), `team` (`#two-apps`, a meeting before a board, 1806), `liberty` (`#benefits`, New York, 1703: the statue between the words and the phones, the tower right of them), `servers` (`#your-data`, a server room). `sales` (`#proactive`, a scheme of deals) is seen on the Russian home only, its words are Russian; every other language has `flow`, a drawing of files and folders without a word, in the same colours. In one column the pictures lie near the foot of the screen, 128 vw high, each lifted by its own `--up` until its scene looks out over the phone; `city` and `sales` keep the bigger cut, Roma's measure of size and contrast (1678, 1680). `public/home/back/`; made by the core's `data/main-agent/market-section/` (`photo.mjs`, `flow.mjs`, `night.mjs`).
- `market/`, `Market` in `sections-c.tsx` — the screen «AI marketplace of real products» (`#marketplace`; Roma to the core, Telegram 1604, 1609, 1612, 1615), after `#day-plan`; `Architecture` stands right under it. Its film: the Personal HQ on a phone, ten templates of a fishing shop, the screens of each come to the side of the phone, fly into it one by one as one long page, come out and leave; 96 seconds, over and over, a video: `public/home/market/{ru,en}.mp4` (English for every other language). Its source and how to record it again — `development-docs/home-market/`. Words: `home.market`, `home.marketFilm`. The screens of the shops, with Roma's photographs, are drawn by the core's `data/main-agent/market-section/shops.mjs`; shops, prices and services are invented.
- `day/` — the screen «planning the day» (`#day-plan`; Roma to the core, Telegram 1599), after `#browser-use`, in Russian only: its photographs of the Personal HQ are Russian; another language needs
  its own pictures, `tour.<lang>.json` and `day.<lang>.json`, then a line in `words.ts`. The scene «one day, three buttons» is the builder's (github.com/Fractera/day-three-buttons f1404e9), agreed with Roma, not
  redrawn: a phone, three buttons, fifteen callouts, 53 seconds. `scene.tsx` — the server's markup with the first screen; `tour.client.tsx` — its life (before the eyes, pause, chapters, «reduce motion» stands on
  a clear moment); `tour.ts`, `tour.css`, `tour.ru.json` — made from his file by the core's `data/main-agent/day-section/port.mjs`; `day.module.css` — the band and the layout. Unlike the two films it lives on a
  phone too, one callout at a time, as he drew it. The line «Пример данных» stays; the credit of the map stands on the phone's own picture. Pictures: `public/home/day/`.
- `apps-duo.tsx`, `apps-duo.module.css`, `apps-callout.client.tsx`, `apps-callout.module.css`, `apps-motion.client.tsx`, `apps-*.webp` — the screen «Two apps» (`Apps` in `sections-c.tsx`, after the benefits; Roma, Telegram 1228): Projects' second screen moved whole — two RealPhones, Projects' drawing callouts and its desktop motion; Roma's picture `team` behind it since 1806; the right screen is the Personal HQ photographed from projects.fractera.ai (ru, and en for every other language). Words: `home.apps`.
- `duo.tsx`, `duo.module.css`, `real-phone.tsx`, `real-phone.module.css` — the picture slot: Geochron's two phones of its section
  «Сегодня · План и Дела» (Fractera/fractera-geochron 3d7d24c, 1:1), its screenshots in `public/home/duo/<plan|deeds>-<en|ru>.webp`.
  Roma replaces the picture of each section with his own: one `<Duo />` element per section.
- `launch-button.tsx` — the red button of the site: it leads to the page «Launch», `/<lang>/launch` (Roma to the core, 2357, 2362); on that page itself, down to the first way.
  `hello.cta`, the GitHub link). Never a link to a Telegram channel or group.
- The alt of every picture: `pictureAlt(heading, what?)` of `lib/picture-alt.ts`, «Fractera | the heading of its section» (Roma, 1925); the part that draws a picture takes `heading` from the variable its H2 is drawn from. The old
  descriptions (`altPlan`, `altCore`, `clientsFilm.alt` …) stay in the words as notes of what is drawn; no picture reads them.
- `ask/` — «Ask Google» (Roma to the core, 3089, 3091, 3101): the section between the questions and the last call (`ask-section.tsx`), the question box (`ask-form.client.tsx`), the round chat icon in the corner of every public page (drawn by `app/[lang]/layout.tsx`) with its window and the
  «is it clearer now?» after a return (`ask-corner.client.tsx`), the address (`google.ts`: Google's AI Mode as a plain link, no request of ours, no logo). The words promise nothing about the answer. Words: `home.ask`.
- `words.ts` — the words from `_data/<lang>.json` → `home` (en is Roma's text word for word, ru its translation; other languages get
  English until their translation pass — `development-docs/translation-debt.md`).
- `markdown.ts` — the machine copy (`/<lang>/index.md`, `llms-full.txt`): the same sections, words and order.
- The home's snippet (`/<lang>/snippet.png`, its route beside the page data) is the first screen itself: `public/home/snippet/<lang>.png`,
  1200×630, shot from the live page while the film plays (Roma, Telegram 1133); a language without its picture gets the drawn snippet.

## Cost

- Static: rendered at build, `revalidate` of the route (300 s); no request-time data, no cookies.
- The motherboard: nothing of its film is asked for before the section is one window away, and only on a computer with a mouse and motion; a phone gets one
  picture (about 120 KB before the optimiser). Out of the eyes it is paused; over and two windows away, the file is let go.
- JavaScript: the install button's island (AppDialog) and the film's gate. On a computer with motion the film loads after paint: its code
  (the player, react-markdown, remark-gfm) and Claire's day (~190 KB of JSON for ru before compression); it plays only while on screen
  (IntersectionObserver). Phones, touch screens and reduced motion: no film, no observers — the server's still picture.
- Pictures: four webp screenshots (63–129 KB), blurred previews in the HTML (`StaticImage`), the hero's pair eager, the rest lazy; the
  same two files repeat in every section, so the browser loads each once.
- The step screens' scenes play wherever they are seen, on a phone too, as on Projects (the tool starts a scene when it comes before the
  eyes, stands still off screen, shows one clear moment under reduced motion); their scenario words ride in the page's script (ru and en).
- Fonts: Geologica (variable, local `@fontsource-variable/geologica`), Share Tech Mono for the board's clock and Shantell Sans for the
  recipe cards (local `@fontsource`); the headline is Georgia (system).
