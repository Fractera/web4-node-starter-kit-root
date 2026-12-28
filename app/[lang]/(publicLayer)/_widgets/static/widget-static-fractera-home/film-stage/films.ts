// @local — the films of the home that are drawn live in HTML: their words and where their code lies. A film's code, look and pictures come only when the player asks for them.
import type { RivalsFilmWords } from "../rivals/markup"
import type { SocialFilmWords } from "../social/markup"
import type { TeamSceneWords } from "../team-scene/words"
import type { BrowserFilmWords, ClientsFilmWords, MailFilmWords } from "../words"

/** `seek` draws any second; the first pass is 0…T, then the clock goes from T back to LOOP; `measure` — once the fonts are here. */
export type Film = { seek: (t: number) => void; T: number; LOOP: number; measure?: () => void }
export type FilmWords = { browser: BrowserFilmWords; clients: ClientsFilmWords; mail: MailFilmWords; rivals: RivalsFilmWords; social: SocialFilmWords; team: TeamSceneWords }
type Code<W> = { mount: (box: HTMLElement, words: W) => Film; PICTURES: string[] | ((words: W) => string[]) }

export const FILMS: { [K in keyof FilmWords]: () => Promise<Code<FilmWords[K]>> } = {
  browser: () => import("../browser/film"),
  clients: () => import("../clients/film"),
  mail: () => import("../mail/film"),
  rivals: () => import("../rivals/film"),
  social: () => import("../social/film"),
  team: () => import("../team-scene/film"),
}
