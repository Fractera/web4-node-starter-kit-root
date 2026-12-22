# The home's search data and the headings proposal — 2026-12-22 (substep 1-40)

Read by root's agent in Roma's Chrome, Search Console of `sc-domain:fractera.ai` (account admin@fractera.ai, his word in Telegram 82
and 88), Performance → Search results, web, the last 16 months (2026-05-22 … 2026-12-15), all four metrics. Nothing was changed there.

## What the console holds

- Totals: 130 clicks, 7.51K impressions, CTR 1.7 %, average position 12.9; 146 queries, 194 pages.
- Almost all of it belongs to the OLD site on `www.fractera.ai` (documentation, frameworks, the auth layer, loop engineering). Since
  the new site, `www` answers 301 to `https://fractera.ai`, and the old addresses then answer 404 (measured: `/mcp-info`,
  `/ai-workspace-architect`, `/en/documentation/hermes-brain-setup-and-recovery`).
- The new site (pages containing `://fractera.ai`, no www) has 11 queries in all: the brand («fractera» 15 impressions, position 4.3)
  and the blog post on prompt engineering. No query of the home's own subjects yet.
- Google Ads (Keyword Planner, the volumes of phrases) — no account under either Google address of his Chrome; none was created.

## Queries that serve the home (numbers as the console shows them; the positions were earned by OLD pages)

| Query | Clicks | Impressions | Position | For |
|---|---|---|---|---|
| fractera | 50 | 617 | 2.4 | brand — FAQ |
| fractera ai | 3 | 30 | 2.2 | brand — FAQ |
| zero token architecture | 1 | 66 | 10.8 | benefits (AI architecture) |
| what is zero token architecture | 0 | 8 | 9.9 | benefits |
| zero token fee ai server | 0 | 2 | 16.5 | benefits |
| «локальный сервер ии» | 1 | 6 | 38.5 | yours (ru) |
| «локальный ии сервер» | 0 | 4 | 7.8 | yours (ru) |
| «сервер для локального ии» | 0 | 2 | 20.5 | yours (ru) |
| «локальный сервер для ии» | 0 | 1 | 7.0 | yours (ru) |
| ai multi workspace | 0 | 8 | 17.1 | not used: the word «agent» (Roma 1338) |
| multi agent workspace / multi-agent workspace | 0 | 8 | 22.3 / 15.0 | not used: the same |
| anthropic model | 0 | 1 | 8.0 | talk (too little to count) |

Misspellings of the brand (fractra, fracterra, fractara, fraktera, fecera ai, fractured ai) — the name is searched; the title keeps «Fractera».

## The proposal — the list «было → стало» shown to Roma

Every gold line (`sub`) stays as he approved it (card d09587a1). «ИИ-агент» stays in the H1 and in one H2 (steps). An estimate has no
number: no keyword service is connected.

| # | Key (`home.*`) | Before (ru) | After (ru) | After (en, for search) | Phrase · source |
|---|---|---|---|---|---|
| 1 | `hero.title` H1 | «Ваш проактивный ИИ-агент в Telegram» | unchanged | Your proactive AI agent in Telegram | AI agent in Telegram · estimate |
| 2 | `matter.title` | «ИИ-агент, который ведёт ваши дела и проекты» | «Личный ИИ-ассистент, который ведёт ваши дела и проекты» | A personal AI assistant that runs your tasks and projects | personal AI assistant · estimate |
| 3 | `site.title` | «Создайте сайт или Telegram-приложение с помощью ИИ-агента» | «Конструктор сайтов с ИИ: сайт или Telegram-приложение для вашего дела» | AI website builder: a site or Telegram app for your business | AI website builder · estimate |
| 4 | `content.title` | «Создавайте контент: текст, аудио и видео с помощью ИИ-агента в Telegram» | «Создание контента с ИИ: текст, аудио и видео» | AI content creation: text, audio and video | AI content creation · estimate |
| 5 | `proactive.title` | «ИИ-агент для продаж и переписки с клиентами» | «Автоматизация продаж и переписки с клиентами» | Sales automation for customer messages | sales automation · estimate |
| 6 | `talk.title` | «ИИ-агенты на Claude: каждой задаче своя модель» | «Opus, Sonnet или Haiku: своя модель Claude для каждой задачи» | Opus, Sonnet or Haiku: the right Claude model for every task | Claude model · estimate |
| 7 | `benefits.label` | «Экономный ИИ-агент с умной памятью» | «Архитектура zero-token: повторные задачи без запросов к ИИ» | Zero-token architecture: repeat tasks run without AI calls | zero token architecture · console, 74 impressions, position about 10 |
| 8 | `apps.title` | «Два приложения Telegram для управления ИИ-агентами» | «Ваша ИИ-команда в двух мини-приложениях Telegram» | Two Telegram Mini Apps to run your AI team | Telegram Mini Apps · estimate |
| 9 | `rhythm.title` | «ИИ-агент для работы и личной жизни» | «ИИ-помощник для работы и личной жизни» | An AI helper for work and personal life | AI helper · estimate |
| 10 | `does.label` | «Что умеет ИИ-агент в Telegram» | «Что искусственный интеллект может сделать для вас» | What artificial intelligence can do for you | what can AI do · estimate |
| 11 | `steps.title` | «Как установить ИИ-агента за 3 шага» | unchanged — the one H2 with «ИИ-агент» | How to set up an AI agent in 3 steps | how to set up an AI agent · estimate |
| 12 | `yours.title` | «Приватный ИИ-агент на своём компьютере или сервере» | «Локальный ИИ-сервер: на вашем компьютере или своём сервере» | Self-hosted AI on your own computer or server | self-hosted AI · estimate; ru «локальный ИИ-сервер» · console, 13 impressions |
| 13 | `compare.title` | «ИИ-агент Fractera или Claude Duet: сравнение» | «Приватный или облачный ИИ: в чём разница» | Private or cloud AI: how they compare | private AI · estimate; «Fractera vs Claude Duet» is projects.fractera.ai's phrase (skill `lead-the-home`) |
| 14 | `faq.label` | «Вопросы и ответы об ИИ-агенте Fractera» | «Fractera AI: вопросы и ответы» | Fractera AI: questions and answers | brand · console, 647 impressions, position about 2.4 |
| 15 | `final.title` | «Получите своего ИИ-агента в Telegram» | «Получите своего ИИ-ассистента бесплатно» | Get your own AI assistant for free | free AI assistant · estimate (Fractera is free; the FAQ names what the person pays for) |

## The technical state measured the same day

- `https://www.fractera.ai/` → 301 → `https://fractera.ai/`; `/` answers 200; `robots.txt` and `sitemap.xml` answer 200.
- The sitemap lists English pages only: the home, four legal pages, the blog and its two posts, the starters and two starter pages.
- `/en`: `robots index, follow`, canonical `https://fractera.ai`; `/ru`: `noindex, follow` (Roma 1179: search reads English only).
- Not checked yet: the sitemaps submitted in the console, the indexing of the home, hreflang, Open Graph, JSON-LD.
