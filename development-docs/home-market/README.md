# The film of the home's screen «AI marketplace» — its source and how to record it again

Until 2026-12-24 the film played on the home as live HTML, drawn anew sixty times a second while it was seen. By Roma's order (to the core, Telegram 1805) the page plays a recording of it:
`public/home/market/ru.mp4` for Russian, `en.mp4` for every other language, 96.2 seconds, round and round. The film itself lives here, outside the build.

- `film.ts`, `film.css` — the film as it was on the page: `seek(t)` draws any second. Words: `home.marketFilm` of `_data/<lang>.json`.
- `pictures/` — the screens of the ten shops in Russian and English and Fractera's mark; only the recorder needs them.

## When it must be recorded again

A word of `home.marketFilm` (all but `alt`) or a price has changed, the look of the film, or the hall behind it: a video cannot be seen through, so it carries its piece of the hall inside.
`film-stage/video.module.css` lays the same picture, `public/home/back/mall-film.avif`, around it by the units of the stage (750 × 880); the box of the recording is 970 × 1140 units, its corner at -160, -130.

The core does it, no model is asked (`npm run ask-core`), in its `data/main-agent/market-section/video/`: `ground.mjs` — the hall; `film.mjs <ru|en> <folder>` — 2886 frames, 30 a second; `finish.sh` — H.264,
bt709 converted and tagged, a key frame every two seconds. The still pictures `first-<lang>.webp` and `whole-<lang>.webp` stay as they are: the film begins with the first of them, a phone shows the second.
