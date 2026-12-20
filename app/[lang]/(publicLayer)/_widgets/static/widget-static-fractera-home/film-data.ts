import "server-only"
import { readFileSync } from "node:fs"
import { join } from "node:path"

// The data of the first screen's film (Roma, Telegram 1086): Geochron's day of Claire (Fractera/fractera-geochron 3d7d24c — day-<lang>.json,
// scenes-<lang>.json, snippets) kept ONCE, in `public/home/film/`. The server reads it here for the still picture every screen gets; a
// computer's browser fetches the same files for the living film (hero-film.client.tsx). Geochron has its day in ru and en: every other
// language of the site watches the English film.

export type FilmLang = "ru" | "en"
export const filmLang = (lang: string): FilmLang => (lang === "ru" ? "ru" : "en")
export const FILM_DIR = "/home/film"

const cache = new Map<string, unknown>()
function readJson(name: string): unknown {
  if (!cache.has(name)) cache.set(name, JSON.parse(readFileSync(join(process.cwd(), "public", "home", "film", name), "utf8")))
  return cache.get(name)
}

/** One language's film: the day (events, board, phone words), the scenes of the phone and the matters' snippet pictures. */
export function filmData(lang: string) {
  const L = filmLang(lang)
  return {
    L,
    day: readJson(`day-${L}.json`),
    scenes: readJson(`scenes-${L}.json`),
    snippets: readJson(`snippets-${L}.json`) as Record<string, string>,
    snippetDir: L === "ru" ? "snippets" : "snippets-en",
    ui: readJson(`ui-${L}.json`) as FilmUi,
  }
}

/** The words of the phone screens that are not Geochron's data: the board screen's header (its title, its back link). */
export type FilmUi = { title: string; back: string }
