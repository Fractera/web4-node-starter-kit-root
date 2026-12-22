# How a page is found

Three kinds of statement here: **done** — root did it on the home on 2026-12-22 and saw the result; **Google** — Google's own documentation, read the same
day; **not tried** — follow it, then write here what really happened.

## 1. The phrase comes before the page

- The map of the whole project is kept by the core (`data/skills/semantic-core`): ask with `npm run ask-core`, send your choice with `npm run tell-core`. You see
  only your own page; the core sees who already owns the phrase.
- Sources, best first: **real queries** of the project in Search Console · a keyword service with a key the person chose to connect · a person looking at Google's
  suggestions. Scraping Google is against its terms. A phrase without data is an **estimate**: say so and put no number beside it.
- What the data said for fractera.ai over 16 months (done): 130 clicks, about 7.5 thousand impressions, nearly all of them the old www site. Useful:
  «fractera» 647 impressions, position 2.4 · «zero token architecture» 74, position 10 · «локальный ИИ-сервер» 13. Volumes are unknown: Keyword Planner wants a
  Google Ads account and the project has none.
- Queries at positions 5–20 first: a push brings them to page one sooner than a new phrase.
- One intent a page: learn, compare, act, or find a brand.

## 2. Headings

**The verdict this rests on** (Roma, 1338): «ии агент это по сути ты заспамил страницу … на главной странице показать ии агент, можно продублировать ещё один раз
в заголовке второго уровня но все остальные слова должны быть переписаны в контексте ассистент помощник, искусственный интеллект, ии архитектура, и
другие ключи». The list made by it he accepted: «Хорошо согласовано запускай» (root's bot, 96).

| Place | Rule |
|---|---|
| `<title>` | the main phrase first, the brand last, about 60 characters; unlike every other title of the project |
| description | the promise in one or two sentences, 120–160 characters, words a person would click |
| H1 | one, holds the main phrase, says the same as the title |
| H2 | each has **its own phrase and one intent**; the main phrase in one H2 at most |
| Gold line | under the H2, for the person: no key needed (accepted 1322, 1326) |
| H3 | parts inside a screen («Как это работает») or real sub-questions; no keys pushed in |
| Example card, captions | no headings |

- Say the phrase as people type it, then make it a normal sentence. A heading nobody would say aloud is rewritten.
- Google: repeating words «so often that it sounds unnatural» is keyword stuffing, a spam policy. There is no ideal number of headings, and their order is for
  readers with a screen reader first.
- One word in most headings reads as spam even when every phrase differs. On the home «AI» still stands in 11 of 14 H2: open, not a model to follow.
- A phrase owned by another page may be spoken of in the text, with a link to that page.
- English is written for real queries. Other languages say the same well, never word for word; they are `noindex` by Roma's word (1179), so search reads only English.
- `kit/whole.tsx` keeps a phrase on one line on a phone.

## 3. The page as a machine sees it

- The words are in the server's HTML. What appears only after a script does not exist.
- Canonical to itself; English `index, follow`, the others `noindex, follow`; in `sitemap.xml`; `robots.txt` open and naming the sitemap.
- `/<lang>/index.md` and `llms.txt` say the same words as the page (`use-machine-copy`). One snippet per language, 1200×630 (`page-snippet`), a new `?v=` when it changes.
- JSON-LD: `WebPage` with `about`; the questions as `FAQPage`. Google stopped showing FAQ rich results in May 2026: the questions are for people and for models
  that read the page, promise nobody a bigger snippet.
- Every picture that means something has an `alt` that says what it shows. Decoration has an empty one.
- Links to the neighbours (Start, Projects, Geochron, Design, Architecture) stand in the text where they help, with words that say where they lead.
- The template's own words («A native element of your node») are never left open to search.

## 4. Search Console, with your own hands in Chrome

You do it through the Claude in Chrome tools. The person only signs in. No such tools in your session — ask the core, never the person.

1. **See which browsers you have** (`list_connected_browsers`). Only a browser with the Claude extension, signed in to this session's Claude account, exists for you;
   another one on the same computer does not (done: root looked for the second browser and there was none).
2. **Open** `https://search.google.com/search-console?resource_id=sc-domain:<root domain>`. An empty console means the wrong Google account, not a missing site (done: the
   personal account was empty, the property lived in the project's own account). Add that account to the same Chrome: you type the address, **the person types
   the password and the code**, by a window (`npm run ask-person`), and presses «Готово».
3. **The property.** For fractera.ai it is a domain property, `sc-domain:fractera.ai`, proven by a TXT record in DNS (done: it was there before us). Google: a domain
   property covers every subdomain and protocol, so **a new element at `<name>.fractera.ai` needs no property and no proof of its own.** Only another root domain does:
   Add property → Domain → the TXT record at its registrar, with the person's yes, and the record stays there for good.
4. **Measure from outside first:** `check-words.mjs` green on the live address. Asking Google to look at a page that says `noindex`, or at the template's text, wastes the visit.
5. **The sitemap** (not tried). Sitemaps → Add a new sitemap → the full address `https://<name>.fractera.ai/sitemap.xml` → Submit. Google: only an owner may submit; it keeps
   coming back by itself, so once is enough. Open the row: status Success, and the number of pages it discovered equals yours.
6. **The page** (not tried). URL inspection → the full English address → Test live URL → indexing allowed, the canonical is the page itself → Request indexing, **once**.
   Google: there is a daily limit, repeating does not help, a crawl takes from days to weeks, and nothing guarantees a place.
7. **Reading numbers** (done): Performance → 16 months → Queries and Pages, with impressions and position on. root read the tables on the page, no export was needed.
8. **Prove it:** what the console shows, word for word, with the time, into `development-docs/landing/search-console.md`. «Submitted» is not «indexed»: say which one you saw.

Yours without asking, once the person ordered the page to be registered: 5 and 6 for that page. Never yours: a password, a code, adding or removing a user, removing
a property, the removals tool, a Google Ads account, any payment.

## 5. After four weeks

Performance → filter by page. Impressions without clicks — the title and description. Position 5–20 — the section that answers the query gets better. Nothing — the
phrase was wrong: back to §1. Change one thing, write down what and when, wait again.
