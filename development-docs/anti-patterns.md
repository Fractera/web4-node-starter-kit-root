# Anti-patterns

Dead ends this element has already paid for. One entry per measured failure, newest on top: the symptom, the cause, the cure — and in
the cure, the sign that warns before the same failure comes again. An entry is written after a failure was measured, never as a
precaution: the template hands every new element this table empty.

| Symptom | Cause | Cure |
|---|---|---|

- **An outside door's error read as «not found» (root 1-9, 2026-12-07).** `door()` returned `null` for a 429 and the page called notFound(); ISR cached the 404. Only the other side's own 404 means missing; any other failure serves the last good answer or errors uncached.
- **Words of a release went live before its code (root 1-43, 2026-12-23).** The branch was merged into the live folder at 13:41, to wait there for the person's press; at 13:46 the live home already had the new heading and line of `#architecture`
  without any paragraphs, over the old scene. Page data (`_data/<lang>.json`, `meta.json`) is read from the live folder and redrawn within five minutes with no build (skill `deploy-element`, its first table). The cure: a change whose words
  and code belong together stays in the working copy's branch, pushed or shown from there, and is merged into the live folder only when the build starts. The sign: a commit that touches `_data/` and a component at once.
