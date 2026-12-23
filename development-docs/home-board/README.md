# The motherboard of the home's screen «Architecture» — its sources and how to record it again

Until 2026-12-23 the board stood on the home as live HTML: 1539 elements and 587 running animations, the heaviest thing on the page. By Roma's order (to the
core, Telegram 1464, 1468, 1473) the page now plays a recording of it (`widget-static-fractera-home/architecture/`, files `public/home/board/<lang>.mp4` and
`<lang>.webp`). The scene itself lives here, outside the build: `tsconfig.json` leaves `development-docs` out, Tailwind reads named folders only.

- `scene/` — the scene as it was on the page (`board.tsx`, `laptop.tsx`, `windows.tsx`, `world.tsx`, `globe.ts`, the clock `film.ts`, the camera `geometry.ts`, the gold
  names `shelves.ts`, the hands `film.client.tsx`) and `section.tsx`, the page for the recorder: the ground of the section and the scene, nothing else.
- `pictures/` — the thirteen pictures the scene takes from `/home/board/` while it is recorded; the page of today does not need them.
- `textures.mjs`, `textures-field.mjs`, `textures-laptop.mjs` — draw those pictures with `sharp`; nobody's photo and no generator in them.
- `shelves.check.mjs` — run it from the element's folder after any change of a gold name in any language: no line crosses a word, nothing leaves the picture.

## When the film must be recorded again

A word that is seen in it has changed: `home.architecture.board` of `_data/<lang>.json`, all but `control` and `caption`. Or the look of the scene. Or the ground of the
section: `architecture/hero.module.css` draws the same ground around the film as `scene/section.module.css` draws under it; change them together.

1. The page for the recorder (this element's own tool, outside the repository): `TO=scene node <SERVICE_DATA_DIR>/draft-tools/one.mjs <lang> --scene`, the pictures from
   `pictures/` beside it in `draft-tools/scene/home/board/`, then `TO=scene PORT=<port> node …/serve-one.mjs 28800`.
2. The core records it frame by frame (`npm run ask-core`): a window of 1440 × 1060, the box x 690, y 0, 750 × 1000 of `#architecture`, 24 frames a second.
   - `<lang>.mp4`: H.264, 1124 × 1500, a key frame every second, `faststart`, bt709 converted and tagged. It begins with the bare board lying in
     its place (Roma, 1645: no empty screen), stands half a second, then runs as `film.ts` from second 2.9 and ends on the finished board with its names, 57.3 s.
   - `<lang>-first.webp`: that first frame, taken out of the film of the same language (English and Chinese were recorded two pixels aside); the page shows it until
     the film moves. The cut itself — the core's `data/main-agent/eyes-scripts/board-cut.sh`, without encoding the film anew.
   - `<lang>.webp`: the finished board, 1125 × 1500, a transparent ground, without the gold names: the page draws the three names over it in HTML.
3. Roma's picture of motherboards (1673, 1675) lies behind the scene, and the film carries the same picture inside itself: `.ground` of `architecture/hero.module.css` lays it in the units of the film (2000 × 1125, its middle on the middle of
   the section, its top at the top). The core's `board-finish.mjs --ground <the bare ground> --photo <the same place with the picture>` puts it where a frame shows the bare ground. Another picture, another place or another strength of it: the films
   and `<lang>-first.webp` are made again from the kept frames (about 40 minutes for nine languages), the scene is not recorded again.
4. The files go to `public/home/board/`.

What the home changed in the scene when it came from the element «Architecture» (which had no repository and is deleted by Roma): the heading is an h2; «grows» goes down to
`#what-it-does`; «get» opens the home's install window; the id `top` became `architecture`. Seven languages were translated here, Russian and English are that element's words.

The scene has a row of ten steps beside its round button; a style squeezed it to nothing, so nobody ever saw it. Found on 2026-12-23 and left out of the page by the core's word:
Roma approved the round button alone.
