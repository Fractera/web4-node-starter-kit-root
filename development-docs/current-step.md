# Current step

**Active step:** 1 — the Fractera site 2.0 on root (plan: `steps-new/1-fractera-site-2.md`).

**Substep 1-5 (languages) — DONE, commit 152d9db.** Corrected by 1-6: the set is en ru it de fr es pt tr zh (Roma 1169).

**Substep 1-6 — main part DONE (commit afe5be8); NEXT: the texts pass** (`npm run pass -- texts`), the request verbatim from the core:
«(2) The home is NOT a debt: translate the home (the typewriter's 75 phrases, the four points, the button) into all nine now — first pass the en and ru sources through the humanizer skill (Roma 1171), then translate from them; title/description en and ru stay byte for byte. Legal pages: translate them too.» Plus: both blog posts and the blog index into zh (the archive has none) — the same shape as `en.json` (bid, kind), `keywords` English.
Files: `app/[lang]/(publicLayer)/_data/{en,ru}.json` → new `{it,de,fr,es,pt,tr,zh}.json` (the same cards, sections, id, bid, kind — `check:data-langs`); `_pages/{accessibility,cookies,privacy,terms}/` → the same seven; `blog/_data/zh.json`, `blog/_pages/*/zh.json`. The live server (c16c017) reads these files from disk: keep the shape. Then prebuild, commit, delete the lines in `translation-debt.md`, `npm run reply-core` to the core (it builds the preview, checks /it /de /fr /es /pt /tr /zh and that the languages were not reset to en,ru, promotes at once).

**Where it stopped (before 1-5):** resumed (Roma, Telegram 1157): the first screen took the custom template v0.3.276 — its phrases and the rewind / pause / forward controls of the typewriter, nothing else; committed, prebuild green, reported to the core. NOT promoted: Roma decides after the multilingual talk. Do not touch the home's data on disk further.

**Next action:** the core re-stages the preview; wait for Roma's decision on promotion and the multilingual talk; after Accept — the live proofs.

**Queue:** empty.

## The person's latest decisions (verbatim)

- Roma, Telegram 1135, 2026-12-07: «Я хочу чтобы в Мето записях, Description и заголовок остался тот который мы уже продвигаем. Но теперь я хочу чтобы главная страница у нас была такая же как на стартовом кастомным шаблоне. В шапке я хочу убрать нативные и кастомные элементы. Я хочу чтобы ты вернул блог. … Также хочу чтобы ты сделал кнопку стартеры.»
- Roma, Telegram 1151, 2026-12-07 (via the core): «на сборку пока не запускай я хочу с тобой обсудить мультиязычность… сейчас кастомный шаблон получит обновление, появится 20 новых текстов их нужно будет перенести а также обновить шаблон… пока поставь себя на паузу я скажу когда можно забирать кастомный шаблон».
- Roma, Telegram 1157, 2026-12-07 (via the core): «пришёл новый обновлённый кастомный шаблон из которого нужно забрать новые тексты».
- Roma, Telegram 1159, 2026-12-07 (via the core): «Полосу я тебя убрать это я про ту полосу которая вверху экрана она не нужна конкретно на Fractera»; the blog and starters layouts are not good — he returns to their design later, no redesign now.
- Roma, Telegram 1161, 2026-12-07 (via the core): «Блог у нас уже был свёрстан я думал ты его найдёшь не только посты ну и саму страницу навигации, картинки… У нас был потрясающий хороший дизайн был блог».
