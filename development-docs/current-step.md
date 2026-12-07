# Current step

**Active step:** 1 — the Fractera site 2.0 on root (plan: `steps-new/1-fractera-site-2.md`).

**Substep 1-5 (languages) — DONE, commit 152d9db.** Corrected by 1-6: the set is en ru it de fr es pt tr zh (Roma 1169).

**Substep 1-6 — DONE: main part afe5be8, texts part committed next.** The home's en/ru words passed the humanizer (title and description untouched), the home, the four legal pages translated into it de fr es pt tr zh, both blog posts and the blog index into zh; prebuild green; translation-debt lines cleared. NEXT (new commit, main/design pass): the starters mirror the blog (Roma 1181), request in the core's message; reported to the core.

**Substep 1-7 (Roma 1181) — DONE, commit 488cc68, prebuild green, not built — the core builds the preview and looks:** the starters mirror the blog — the list as the blog's list widget (a featured card, then 4:3 cards; covers drawn by root until the store gives one; sections in the header dropdown, 25 per page); a starter's page = header, crumbs, title, summary, price, then the author's page (store field `page`) full-width in a sandboxed iframe, a plain link as the fallback; the old starter page layout dropped. The cards are one shared part `components/content-page/cover-cards.tsx` (`content-cover-cards`) — the blog's list draws them too (check:parts-dup demanded it). Framing is checked on the server (`starters/_libs/frame.ts`: X-Frame-Options or CSP frame-ancestors → link only; measured: the Exa page true, github.com false, a dead host false). Not seen with eyes: `npm run eyes` is missing in this core; the core looks at the preview. A «dark theme by default» item named by the core is not in my records — asked in the report.

**Substep 1-8 (Roma 1182, via the core) — DONE, commit 27ad5db, prebuild green, not built — the core builds ONE preview with 1-6, 1-7 and this:** root opens DARK by default for every visitor (not system, not light): the code fallback is `dark` in `components/shell/shell-init.tsx` (before-paint script) and `components/shell/theme-provider.client.tsx`, `<html>` carries `dark` in the static HTML (readers without JavaScript and the Cloudflare copy are dark too; the before-paint script removes it for a saved «light»), `.env.example` / `.env.local.example` say `dark`, and `.env.local` (outside git) changed `light` → `dark` — it is baked at build and would have overridden the code. The visitor's toggle still cycles system → light → dark and its choice (cookie `fractera-theme`) wins. Not seen with eyes: the core looks at the preview.

**Where it stopped (before 1-5):** resumed (Roma, Telegram 1157): the first screen took the custom template v0.3.276 — its phrases and the rewind / pause / forward controls of the typewriter, nothing else; committed, prebuild green, reported to the core. NOT promoted: Roma decides after the multilingual talk. Do not touch the home's data on disk further.

**Next action:** the core re-stages the preview; wait for Roma's decision on promotion and the multilingual talk; after Accept — the live proofs.

**Queue:** empty.

## The person's latest decisions (verbatim)

- Roma, Telegram 1135, 2026-12-07: «Я хочу чтобы в Мето записях, Description и заголовок остался тот который мы уже продвигаем. Но теперь я хочу чтобы главная страница у нас была такая же как на стартовом кастомным шаблоне. В шапке я хочу убрать нативные и кастомные элементы. Я хочу чтобы ты вернул блог. … Также хочу чтобы ты сделал кнопку стартеры.»
- Roma, Telegram 1151, 2026-12-07 (via the core): «на сборку пока не запускай я хочу с тобой обсудить мультиязычность… сейчас кастомный шаблон получит обновление, появится 20 новых текстов их нужно будет перенести а также обновить шаблон… пока поставь себя на паузу я скажу когда можно забирать кастомный шаблон».
- Roma, Telegram 1157, 2026-12-07 (via the core): «пришёл новый обновлённый кастомный шаблон из которого нужно забрать новые тексты».
- Roma, Telegram 1159, 2026-12-07 (via the core): «Полосу я тебя убрать это я про ту полосу которая вверху экрана она не нужна конкретно на Fractera»; the blog and starters layouts are not good — he returns to their design later, no redesign now.
- Roma, Telegram 1161, 2026-12-07 (via the core): «Блог у нас уже был свёрстан я думал ты его найдёшь не только посты ну и саму страницу навигации, картинки… У нас был потрясающий хороший дизайн был блог».
