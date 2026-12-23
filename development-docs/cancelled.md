# Cancelled — what was dropped, by whose word, and what replaced it

A decision that is gone still matters: without this file the next session rebuilds the dropped thing from memory, as news.

- A line is added the day the person cancels a step, a substep, a rule or a meaning of a term, or asks to roll back built work.
- Every line names what replaced it — or says that nothing did.
- The rule or text that was cancelled is not deleted silently elsewhere: in `CLAUDE.md` or a skill it is removed in the same commit
  that adds the line here.

Format, one line per item:

```
- <date> — <what was cancelled> · the person: «<their words>» · replaced by: <what, or «nothing»> · <commit>
```

- 2026-12-09 — a Telegram Mini App for root (Roma, Telegram 18), cancelled by him the same hour (Telegram 24): «Корень для этого не предназначен я ошибочно дал тебе это задание». Nothing was ported.
- 2026-12-09 — DECISION of the architect (Telegram): «у корня не должно быть мини приложение это не проблема и не баг». root has no Telegram Mini App by design: the missing `tg/` branch, the missing element-admin role and the missing menu button are never raised again as a defect, a debt or a task.
- 2026-12-23 — the new sales section of the home (`#proactive` with the tea shop, substep 1-41) and the page behind it, `/customer-retention`, both only in the draft, never live · the person (Telegram 195): «Вся секция построена абсолютно неправильно откатить к эту секцию к стадии до начала разработки и остановиться. Я лично разработаю план секции.» · replaced by: his own text of 2026-12-23 (to the core, 1476), put into the live section by substep 1-43, words only, the picture stays · the draft is kept in git as the branch `draft-1-41` (b685d51)
