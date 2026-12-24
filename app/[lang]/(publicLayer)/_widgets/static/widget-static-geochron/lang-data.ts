// The landing's languages (EN): each language is its own files beside the Russian ones — the words of the page (words-<lang>.json), the day
// (day-<lang>.json), the phone's scenes (scenes-<lang>.json) and the matters' snippets (snippets[-<lang>].json, pictures in
// public/geochron/<dir>). Read on the server only; the islands get the chosen language as props (geo.client.tsx).
import dayRu from "./day-ru.json"
import dayEn from "./day-en.json"
import scenesRu from "./scenes-ru.json"
import scenesEn from "./scenes-en.json"
import wordsRu from "./words-ru.json"
import wordsEn from "./words-en.json"
import snipRu from "./snippets.json"
import snipEn from "./snippets-en.json"

import { over } from "@/lib/i18n/over"
import { TR } from "./i18n"

export type Words = typeof wordsRu
type Page = { words: unknown; intro: unknown; board: unknown }

const LANGS = {
  ru: { words: wordsRu as Words, day: dayRu as unknown, scenes: scenesRu as unknown, snippets: snipRu as Record<string, string>, snippetDir: "snippets" },
  en: { words: wordsEn as Words, day: dayEn as unknown, scenes: scenesEn as unknown, snippets: snipEn as Record<string, string>, snippetDir: "snippets-en" },
}

/** The files of a language; a language without its own set answers in English. */
export function langData(lang: string) {
  const base = LANGS[lang as keyof typeof LANGS] ?? LANGS.en, t = TR[lang] as Page | undefined, pics = lang === "ru" ? "ru" : "en"
  if (!t) return { lang: lang in LANGS ? lang : "en", pics, ...base }
  return { lang, pics, ...base, words: over(base.words, t.words), day: over(base.day, { intro: t.intro, board: { intro: t.board } }) }
}
