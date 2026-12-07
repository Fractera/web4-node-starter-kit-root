# Anti-patterns

Dead ends this element has already paid for. One entry per measured failure, newest on top: the symptom, the cause, the cure — and in
the cure, the sign that warns before the same failure comes again. An entry is written after a failure was measured, never as a
precaution: the template hands every new element this table empty.

| Symptom | Cause | Cure |
|---|---|---|

- **An outside door's error read as «not found» (root 1-9, 2026-12-07).** `door()` returned `null` for a 429 and the page called notFound(); ISR cached the 404. Only the other side's own 404 means missing; any other failure serves the last good answer or errors uncached.
