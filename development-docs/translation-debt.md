# Translation debt — what is still in one language, and why

While the element is being built, texts are written in the default language only (skill `use-languages`). Every text a visitor
or the person sees that is left without its translations gets a line here **the same day**; the line is deleted by the same
change that adds the translation. Keep only what cannot be derived: `npm run check:i18n` already knows the dictionaries and the
enabled set — this file holds the promise (which languages the thing owes) and the person's decision to defer it.

Format, one line per debt, address first:

```
- `<path>` — <what is in one language> · owes: <enabled set | 82> · <why deferred, the person's word if any>
```

## Open debts

- `app/[lang]/(publicLayer)/_data/` (the home: the first screen's words, the typewriter's phrases) — en and ru only · owes: de es fr it nl pl pt tr · the archive (c3885c84) has no such texts; Roma 1176 keeps these languages out of search, so they are served in English until translated (root step 1-5)
- `APP-CONFIG/legal/` (legal pages) and the footer pages — en (ru where present) · owes: de es fr it nl pl pt tr · same reason (root step 1-5)
- blog posts and the blog index — `keywords` stays English in every language, as in ru · owes: nothing visible (meta only) · the archive has no translated keywords
