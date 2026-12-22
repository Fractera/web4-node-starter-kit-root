# The home's search rules and the Search Console through Chrome — root's answer to the core (2026-12-22)

Asked by the core's main agent (Roma, the core's Telegram 1343: one skill for every element that builds public pages). Written from
what root's agent really did on 2026-12-22, substep 1-40. Marks: **[done and seen]** — done and its effect looked at; **[decided, not
tried]** — the rule stands, nothing live yet; **[open]** — not decided or not done. Telegram numbers below are root's own bot unless
«the core's» is written; Roma's words are verbatim.

## 1. Headings and structure

**Sources of phrases**
- [done and seen] Google Search Console of the Domain property `sc-domain:fractera.ai`, read in Roma's Chrome under admin@fractera.ai:
  Performance → Search results, web, the last 16 months, the tables of queries (146) and pages (194) read in the page. Totals: 130
  clicks, 7.51K impressions, CTR 1.7 %, average position 12.9. Nearly all of it belongs to the old `www` site; the new site (pages
  containing `://fractera.ai`) has 11 queries — the brand and one blog post. The numbers kept: `development-docs/home-seo/2026-12-22-search-console.md`.
- [done and seen] Phrases taken from the console: «fractera» + «fractera ai» (647 impressions, position about 2.4) → the FAQ heading;
  «zero token architecture» + «what is zero token architecture» (74, position about 10) → the benefits heading (Roma's «ии архитектура»);
  the Russian «локальный сервер ии» family (13) → the ru heading of «Why your data stays yours». The positions were earned by OLD pages
  that now answer 404: the phrase has demand, the home has no rank for it yet.
- [decided, not tried] Every other phrase is called an estimate and carries no number. Volumes need Google Ads Keyword Planner: there
  is no Ads account under either address of his Chrome; nothing was created; the card 50d3798e offers «цифры» (a free account
  without a campaign, on his yes).
- [decided, not tried] Never: automated Google searches, suggestions or Trends from an agent (Google's terms; skill `lead-the-home`).
  A person may look at Google's suggestions and «related searches» himself.

**Rules for the headings** (Roma, the core's Telegram 1338: «ии агент это по сути ты заспамил страницу идея была в том чтобы на главной
странице показать ии агент, можно продублировать ещё один раз в заголовке второго уровня но все остальные слова должны быть переписаны в
контексте ассистент помощник, искусственный интеллект, ии архитектура, и другие ключи. Которые ты собственно и должен был подобрать
через Google search»)
- [decided, not tried] The main phrase («AI agent» / «ИИ-агент») stands in the H1 and in ONE H2 at most — in the proposal, the H2 of
  the three install steps («How to set up an AI agent in 3 steps», a how-to intent).
- [decided, not tried] Every other H2 carries one phrase of its own from another family and one intent: personal AI assistant, AI
  website builder, AI content creation, sales automation, Claude model, zero-token architecture, Telegram Mini Apps, AI helper,
  artificial intelligence, self-hosted AI, private AI, the brand, free AI assistant. Two intents (learn, compare, act) never share a
  heading. A phrase that belongs to another page of the project never stands in the home's title, H1 or H2 (skill `lead-the-home`):
  the present H2 «Fractera AI agent vs Claude Duet» breaks it — the proposal gives that phrase back to projects.fractera.ai.
- [decided, not tried] English is the language search reads (Roma, the core's 1179; measured: `/ru` answers `noindex, follow`, `/en`
  `index, follow`): the English heading is written for the query, the other eight say the same well, never word for word.
- [done and seen] The line under a heading (`sub`, gold, `gold-line.tsx`): the heading holds the search phrase, the line says the same
  to a person. The shape is Roma's (the core's 1322, 1326) and the lines of today carry his «Да» (card d09587a1): a line changes only
  when its heading asks for it. The proposal keeps all of them.
- [done and seen] `whole.tsx` keeps a key phrase on one line (its `KEY` regex): a new phrase goes into `KEY` or it breaks on a phone.
- [open] «AI» as a modifier still stands in 11 of the 14 English H2 of the proposal. Roma judged «AI agent», not the modifier; if he
  calls it spam too, the next cut is the H2 that need no «AI» (sales automation, the model, the architecture, the apps).
- [open] H3: the six screens repeat «How it works» / «What you gain»; no rule yet.
- [decided, not tried] Title: the H1's phrase and the brand; description: the lead in plain words; neither holds another page's phrase.
  Present, measured live: title «Proactive AI Agent in Telegram on Claude Code — Fractera», description «Like Claude Duet, but private
  and economical: …» (the core's substep 1-38, Roma 1172). Not changed by root; whether «Like Claude Duet» stays in the description — open.
- [done and seen] The order of sections is Roma's (the core's 1078, 1106–1110, 1228) and was not touched: hero, five screens (matter,
  site, content, proactive, talk), benefits, two apps, how we live now, what it does, how it works, why your data stays yours,
  comparison, FAQ, the final call — 15 headings, H1 + 14 H2, read from the live page.
- [done and seen] Roma's answer to the list (root's Telegram 94, card 50d3798e) — (96): «Хорошо согласовано запускай». The nine languages,
  the guards, the eyes and the deploy follow; the H1 does not change, so the nine link pictures stay.

## 2. Search Console through Chrome — the steps in order

1. [done and seen] The connected browsers: one Chrome on macOS. A new tab in the agent's group; `search.google.com/search-console`
   opened under his personal Google account — the welcome page, no property at all.
2. [done and seen] From the node: `fractera.ai` has a `google-site-verification` TXT record — the domain was verified once, by
   another account. Told Roma (root's 80), read only, nothing changed.
3. Roma (76): «чтобы я сам открыл консоль не хочу открываю её у тебя есть расширение Chrome и ищи скажи мне только в каком браузере ты
   будешь искать на каком имейл чтобы я проверил что я там вошёл»; (82): «Мне кажется у меня это сделано на другом браузере ты можешь
   переключиться на admin@fractera.ai»; (86): «Я тебе сказал переключись на другой браузер и управляй им ты же можешь это сделать?».
   [done and seen] The other browser is not connected to this Claude account, so it cannot be driven: told him plainly (87) with two
   lawful ways — sign the account in on the connected Chrome, or put the Claude extension into the other browser.
4. [done and seen] Google's AddSession page in the connected Chrome: the agent typed the address he named and pressed «Далее»; Google
   asked the password and offered no other way. The password is only his: a window of his hands (`npm run ask-person`, 822952dc). He
   (88): «Первый вариант окей сделан». Checked by effect — the console opened under `/u/1/` with the property — then the window closed.
5. [done and seen] Property type: a **Domain property** `sc-domain:fractera.ai` (covers `www`, the bare domain and every subdomain:
   projects, design, geochron also count into it). Its ownership was proven before this work by the DNS TXT record; root proved nothing
   and changed nothing.
6. [done and seen] The export: the CSV button would land the file in his Downloads, out of the node's reach; the agent read the
   tables in the page instead (queries, pages; a script in his tab, read in slices because one answer stops at 1,000 characters) and a
   filter by the address in the URL (`page=*://fractera.ai`) for the new site alone.
7. [open] Sitemaps in the console (submit `https://fractera.ai/sitemap.xml`, drop the old `www` ones if any), URL inspection and a
   request to index the home, the old `www` addresses (now 301 → 404: leave, 410 or 301 to a close new page) — Roma's request 91,
   recorded in `pre-steps/22-12-2026_18-37-41.md`, planned after the headings; each change in his account waits for his yes.
8. [done and seen] Measured from outside, no console: `https://www.fractera.ai/` → 301 → `https://fractera.ai/`; `robots.txt` and
   `sitemap.xml` answer 200, the sitemap lists English pages only (the home, four legal pages, the blog and two posts, the starters and
   two starter pages); `/en` is `index, follow` with canonical `https://fractera.ai`; `/ru` is `noindex, follow`.

**What only Roma could do:** the password of admin@fractera.ai; any account to be created (Google Ads); the yes on the headings and on
every change in his console. **Refused and how it went on:** the unconnected browser — the account signed in on the connected one;
`npm run browser -- focus` — refused (`own-subscription`: the computer's browser is the architect's), said in words, the tab was in his
Chrome anyway; Google's password page — no other way, his hands; one script answer — cut at 1,000 characters, read in slices; this
element's `ask-person` (template v0.3.213) has no `--answer` — a direct call with `answer: true`, the core echoed it (reported in the
reply of 2026-12-22). **Proof:** the console's own figures above, the screenshot of the overview under the property (51 web clicks in
three months), the rows read, the numbers kept in `development-docs/home-seo/2026-12-22-search-console.md`.

## 3. Still in work — when to ask again

- [open] The headings, accepted (96): nine languages, `KEY`, `npm run prebuild`, eyes at 390, 1440 and de/fr/tr at 360, the deploy,
  the live page, the chosen phrases to the core (`npm run tell-core`).
- [open] Roma's request 91 — the console, the tags, the structure for promotion, robots and the sitemap: a plan with checks after the
  headings.
- Ask again after root's `npm run tell-core` with the chosen phrases (the headings live) — or after the console's sitemap and indexing step.
