import 'server-only'
import fs from 'node:fs'
import path from 'node:path'
import { renderSnippet } from './render.mjs'
import { elementRoot } from '@/lib/page-tree'

// СНИППЕТ СТРАНИЦЫ — АДРЕС РЯДОМ СО СТРАНИЦЕЙ (шаг узла 458-3). Выбор владельца 2026-10-12: «Картинка рядом со страницей» —
// сниппет рисуется при ПЕРВОМ запросе (заход человека или робота соцсети), хранится в кэше как статический ответ и
// перерисовывается вместе со страницей; пересборка не нужна, адрес постоянный: `/<язык>/<путь>/snippet.png`.
// Маршрут лежит рядом со страницей, как её Markdown-двойник `index.md`: `<папка страницы>/snippet.png/route.ts`.
//
// Фон — файл проекта `public/images/snippet/background.webp` (его создаёт навык `page-snippet` по описанию заказчика);
// файла нет — узор в цвете дизайна. Цвета — DESIGN-CONFIG элемента.

export const SNIPPET_BACKGROUND = path.join('public', 'images', 'snippet', 'background.webp')

/** Адрес сниппета страницы: `{lang}` подставляет фабрика страницы (`meta.ogImage`). */
export function snippetPath(subPath: string): string {
  return `/{lang}${subPath}/snippet.png?v=${LOOK}`
}

/** The look of the cards. A messenger keeps a card by its address: a new look takes a new number, or the old picture lives on in every chat (Roma, 2120). */
const LOOK = 2

/** The language of the words on the picture: its font (Inter) has no Chinese signs, every one came out as «NO GLYPH», so the Chinese pages carry the English picture (Roma to the core, 2005, 2026-12-24). */
export const snippetLang = (lang: string) => (lang === 'zh' ? 'en' : lang)

/** Ответ PNG для маршрута `snippet.png`. Пустой заголовок — 404: картинка без слов хуже общей картинки сайта. */
/** `picture` — the page's own drawing, a path inside public/ («/building/main/quiz.webp»); it must stand on disk, a missing one is a card without a picture and check:snippets names it. */
export async function snippetResponse(title: string, description: string, picture?: string): Promise<Response> {
  if (!title.trim()) return new Response('Not found', { status: 404 })
  const root = elementRoot()
  const bg = path.join(root, SNIPPET_BACKGROUND)
  const png = await renderSnippet({ title, description, background: fs.existsSync(bg) ? bg : null, picture: picture ? path.join(root, 'public', picture) : null, root })
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=300, stale-while-revalidate=86400' },
  })
}

/** A card made by hand: the first screen of the page itself, `public/<folder>/snippet/<lang>.png`, 1200×630 (Roma, 1133 for the home, 2120 for «Building»). */
export function ownSnippet(folder: string, lang: string): Response | null {
  if (!/^[a-z]{2}$/.test(lang)) return null
  const file = path.join(elementRoot(), 'public', folder, 'snippet', `${lang}.png`)
  if (!fs.existsSync(file)) return null
  return new Response(new Uint8Array(fs.readFileSync(file)), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=300, stale-while-revalidate=86400' } })
}

/** `%SITE%` в словах страницы — имя сайта (то же соглашение, что у страницы: lib/branch-page.tsx contentOf). */
export function fillSite(text: string | undefined, site: string): string {
  return (text ?? '').split('%SITE%').join(site)
}
