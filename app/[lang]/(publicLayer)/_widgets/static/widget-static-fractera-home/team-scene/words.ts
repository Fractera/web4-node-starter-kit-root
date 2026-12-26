// @local — the words inside the scene «the core, the Pult, fifteen phones»: Russian on a Russian page, English on every other one; `lang` also names the folder of its pictures.
import words from "./words.json"

export type TeamSceneWords = { lang: "ru" | "en"; core: string; pult: string; online: string; hq: string; names: string[] }
export const teamSceneWords = (lang: string): TeamSceneWords => (lang === "ru" ? { lang: "ru", ...words.ru } : { lang: "en", ...words.en })
