# The home's sales screen «Тепло клиентов» — approved, ready for the design pass (2026-12-22)

Roma's request 106 (`pre-steps/22-12-2026_19-35-14.md`), proposed in Telegram 107, his 110 «также создавай за раз», «go» in the
terminal. Read first: `build-a-landing` (SKILL.md, `design.md`, `kit/README.md`, `ref/`), `lead-the-home`, the home widget's README.

**Place.** The home's screen `proactive` (`sections-c.tsx`), in place of its duo of phones. The H2 and the kicker stay as accepted
(96): «Автоматизация продаж и переписки с клиентами» / "Sales automation for customer conversations". A button «Подробнее» / "Read more"
→ `/<lang>/customer-retention` (`customer-retention.md` here) goes live in the same release as that page, never before it.

**Words, ru (Telegram 107, verbatim; on the page the café's name stands in «» )** — `home.proactive` in `_data/ru.json`:
- sub (gold): «Вечером он замечает, кто стал покупать реже, и пишет первым.»
- how: «Каждый вечер агент сверяет, кто из клиентов стал покупать реже и на меньшую сумму. Для каждого он готовит своё предложение, отправляет его письмом или в мессенджер и потом сравнивает отклики. Тому, кто написал сам, например под вашим постом, он отвечает за секунды и знает, откуда тот пришёл.»
- gain: «Основную прибыль приносят постоянные клиенты, и вы сразу видите, когда кто-то из них начинает уходить. Попросите своего агента-строителя, и он соберёт этот процесс под ваше дело, а потом будет проверять его и предлагать улучшения.»
- recipe («Например, вы…»): «обжариваете кофе и продаёте зёрна сорока кофейням. В 21:00 агент видит, что семь из них стали покупать меньше, и отправляет каждой своё предложение. В 23:00 звонит кофейня „Вишня“. Агент отвечает, рассказывает о новом сорте и предлагает ей личную цену. Утром вы видите, какое предложение сработало лучше.»

**Words, en (draft, for search and the other languages' sense):**
- sub: "In the evening it notices who has started buying less, and writes first."
- how: "Every evening the agent checks which customers have started buying less often and for smaller sums. For each one it prepares an offer of its own, sends it by email or in a messenger, and then compares the replies. Someone who writes first, under your post for example, gets an answer in seconds, and the agent knows which post brought them."
- gain: "Regular customers bring most of the profit, and now you see the moment one of them starts to leave. Ask your builder agent and it sets this process up for your business, then checks it and suggests improvements."
- recipe: "you roast coffee and sell beans to forty cafés. At 9 pm the agent sees that seven of them have started buying less and sends each one its own offer. At 11 pm the café Cherry calls. The agent answers, tells them about a new roast and offers them a personal price. In the morning you see which offer worked best."

**The scene, five frames** — the signature is temperature: warm clients in the home's gold, cooling ones in a cold blue.
1. 21:00 — a field of forty café cards, all gold; seven of them cool to blue, their check a little smaller.
2. 21:01 — three offers «А», «Б», «В» fly out of the agent, one letter to each blue card («7 писем, 3 варианта»).
3. 22:30 — two cards warm back to gold with a reply.
4. 23:00 — a phone rings: «Кофейня „Вишня“» (the café of the site screen: one story on the page). The agent answers and says first that
   it is an AI helper (EU AI Act Article 50, in force since 2026-08-02), then shows her personal offer.
5. 08:00 — the tally: «Вернулись 3 из 7 · лучше сработало предложение Б · дальше начинаем с него».
- Phone and tablet: the finished still (frame 5 with the call card), nothing moves. Computer: starts when the pointer first comes over
  the picture, stands still off the screen, while the page scrolls and with reduced motion (`SceneLife`, `cherry.client.tsx`).
- A caption says the data and the cafés are a sample. No names or logos of others.

**Facts before the words go live** (asked at the core, `ask-core`, 2026-12-22): which hands the node has today for customer email,
messengers, answering a phone call by voice, social comments. A missing hand: the words say «подключит по вашей просьбе», and the call
frame becomes a message from «Вишня».

**Technical.** A new scene: its own files beside `studio*.tsx`; `npm run widgets:ids`; `npm run prebuild` in the background; pictures
from the core's camera (`npm run tell-core`) until the template's eyes work; a preview before publishing (lead-the-home §3.3); the build
asked at Roma in one line; `KEY` of 1-40 (ac8a683, 15ee7ab) rides with it, and the plan 91/101 items 3–4 if he has said yes by then.
