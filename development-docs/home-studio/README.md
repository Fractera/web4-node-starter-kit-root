# The scene «Студия ролика» — its sources

The home's screen «Create audio and video» (`studio*.tsx`). Built by the core's main agent on 2026-12-22, handed over the same day.

- `SPEC.md` — Roma's words and the plan of the scene. Written before the photos came: where it says «I draw the runner», his photo stands instead. Paths of
  the core's workshop in it are history.
- `src/` — his four photos (Telegram 1295, 1302–1304), made in Nano Banana.
- `photo.mjs` — cuts the photo layer and the player's frame, writes the outline and the joints traced by hand (`studio-pose.json`). A new photo needs a new trace:
  the numbers in `OUT` and `J` are the photo's own pixels.
- `photo-race.mjs` — cuts the row of three squares and the twelve frames of the tape. Runs after `photo.mjs`.
