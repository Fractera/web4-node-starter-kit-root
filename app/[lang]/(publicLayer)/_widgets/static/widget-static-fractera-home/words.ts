import type { RivalsFilmWords } from "./rivals/markup"
import type { SocialFilmWords } from "./social/markup"
import { branchRoot } from "@/lib/page-tree"

// The words of the home (Roma, Telegram 1078, 2026-12-20): `(publicLayer)/_data/<lang>.json` → `home`. English is his text word for
// word, Russian its translation; a language without its own `home` gets the English words (its translation is a recorded debt,
// `development-docs/translation-debt.md`). No words live in the code.

type Pair = [string, string]
/** A column of the comparison: its name, its tag and its points — the sign («+», «=», «-»), the point, its line. */
export type Column = { name: string; tag: string; items: [string, string, string][] }
/** A screen of Projects' kind (Roma, Telegram 1106–1110): its kicker, its promise, how it works, what you gain, the recipe card, and a
 *  caption under its scene. */
/** `sub` — the human line under a heading that carries the search phrase (Roma, Telegram 1322). */
export type StepWords = { kicker: string; title: string; sub?: string; how: string; gain: string; recipe: string; caption?: string }
/** «Ask Google»: `prefix` — the site's opening line, put before the question on the way to Google; `label` — its short form in the box; `back` — the window that meets a visitor who has returned. */
export type AskWords = { title: string; sub: string; label: string; prefix: string; items: string[]; own: string; go: string; foot: string; corner: string; back: { title: string; text: string; get: string; own: string } }

export type HomeWords = {
  /** `compare` — the second button, «Compare with Claude Duet», down to the comparison (Roma, Telegram 1176) */
  hero: { brand: string; badge: string; title: string; lead: string; get: string; compare: string; github: string; fast: string; facts: string[] }
  duo: { plan: Pair; deeds: Pair; altPlan: string; altDeeds: string; planSrc: string; deedsSrc: string }
  /** the callouts of the first screen's two living phones (Roma, Telegram 1086): the bot's chat on the left, the Mini App on the right */
  film: { bot: Pair; deeds: Pair }
  /** the labels of every step screen: «How it works», «What you gain», «For example,» */
  screens: { how: string; gain: string; example: string }
  matter: StepWords
  site: StepWords
  content: StepWords
  /** the picture of `content` (Roma, Telegram 1261): the words of the clip on the top layer and the tags of the four layers */
  studio: { title: string; sub: string; text: string; subscribe: string; tags: [string, string, string, string] }
  /** posts in the author's own voice, posting by API and the figures that come back; the watch over competitors (both Roma to the core, Telegram 2804), after the video */
  posts: StepWords
  /** what is written inside the films of the next two screens (Roma to the core, Telegram 2825, 2831): Russian and English */
  socialFilm: SocialFilmWords
  rivals: StepWords
  rivalsFilm: RivalsFilmWords
  proactive: StepWords
  /** the agent and the mail (Roma to the core, Telegram 2525), under the screen of the browser */
  mail: StepWords
  /** what is written inside the film of that screen (Roma to the core, Telegram 2527, 2541): Russian and English */
  mailFilm: MailFilmWords
  /** what is written inside the film of that screen (Roma to the core, Telegram 1495, 1519) */
  clientsFilm: ClientsFilmWords
  /** the agent in the browser (Roma, Telegram 1529), between the sales screen and «talk the way you like» */
  browser: StepWords
  /** what is written inside the film of that screen (Roma to the core, Telegram 1540, 1571); `alt` — its still picture in words */
  browserFilm: BrowserFilmWords
  /** the marketplace of ready products (Roma to the core, Telegram 1604), before «Architecture» */
  market: StepWords
  /** what is written inside the film of that screen (Roma to the core, Telegram 1609, 1615) */
  marketFilm: MarketFilmWords
  /** the network of Web4 (Roma to the core, Telegram 2635, 2666), after the marketplace; `more` — the words of the link to «Web4-A2A», shown where that page is written */
  network: StepWords & { more: string }
  /** a team or a family on one server (Roma to the core, Telegram 2418), after «Architecture»; no picture yet */
  team: StepWords
  talk: StepWords
  /** «Two apps» (Roma, Telegram 1228): Projects' second screen — the callouts over the phones and the alt words of the two screens */
  apps: StepWords & { pult: string; hq: string; altCore: string; altHq: string }
  benefits: { label: string; sub?: string; items: Pair[] }
  rhythm: { label: string; title: string; sub?: string; lead: string[]; items: Pair[] }
  /** «Architecture» (Roma, Telegram 195, 205; its words 1470, 1471 to the core): the screen of the motherboard. `board.notes[…].name` are its gold
   *  names, their `text` and `board.caption` — for the machine copy only */
  architecture: {
    hero: { h1: string; gold: string; how: string; gain: string; recipe: string; caption: string }
    board: BoardWords & { caption: string }
  }
  does: { label: string; sub?: string; items: string[] }
  steps: { label: string; title: string; sub?: string; items: Pair[] }
  /** `rows`: what is compared, who wins the line, the words of the home computer, the words of the server; `marks` — «plus», «minus» for a screen reader. */
  yours: { label: string; title: string; sub?: string; lead: string; places: string[]; marks: string[]; rows: string[][]; end: string }
  /** Projects' honest comparison with Claude Duet (Roma, Telegram 1175): two paragraphs, three columns of «+», «=» and «−», the source
   *  of the facts about Duet and the line on who owns what */
  compare: { kicker: string; title: string; text: string[]; source: string; note: string; duet: Column; both: Column; ours: Column }
  faq: { label: string; sub?: string; items: Pair[] }
  ask: AskWords
  final: { title: string; sub?: string; get: string }
}

/** The words inside the film «sales and the talk with clients». `names` — the twenty invented clients, three lines each; `gifts` — the present of the three who are brought back, by the way it
 *  is sent; `good`, `even`, `bad`, `sent` — the line under the chart; `out` — the card after the sending: what happened, a line about it, the state, the time. */
export type ClientsFilmWords = {
  alt: string
  names: [string, string, string][]; gifts: Record<"call" | "chat" | "mail", string>
  chart: string; good: string; even: string; bad: string; sent: string
  ai: string; aiSub: string; sheet: string; busy: string; done: string
  offer: string; offerSub: string; pick: string; call: string; chat: string; mail: string
  status: string; info: string; out: Record<"call" | "chat" | "mail", [string, string, string, string]>; money: string; decimal: string
}

/** The words inside the film «the agent in the browser». `rule` — the card under the laptop: the agent holds the browser, the agent let it go; `parts` — a name,
 *  its maker and number, how many; `money` — how a sum is written, `decimal` — its decimal sign. Brands, numbers and prices are invented. */
/** The chat, the letters, the matters and the screens of the Mini App in the film «matters and letters». */
export type MailFilmWords = {
  bot: string; botSub: string; back: string; hint: string; open: string; project: string; unread: string; hello: string; ask: string
  folders: string[]; letters: string[]
  mails: { name: string; line: string; at: string; read: string }[]
  matters: { emoji: string; path: string; made: string; gist: string; name: string; at: string; done: string }[]
  app: { mail: string; today: string; chat: string; letters: string; artifact: string; map: string; hint: string; effort: string }
  cake: { title: string; sub: string; facts: Pair[]; quote: string; key: string; more: string[]; chose: string; from: string; done: string; doneSub: string; rows: Pair[]; note: string }
  fix: { here: string; title: string; sub: string; facts: Pair[]; text: string; key: string; more: string[]; chose: string; done: string; doneSub: string; look: string }
  meet: { name: string; title: string; sub: string; from: string; gmail: string; todo: string; rows: Pair[] }
}
export type BrowserFilmWords = {
  alt: string
  video: string; views: string; site: string; shop: string; tabV: string; tabS: string; group: string; drives: string; rule: Pair; stop: string
  bot: string; botSub: string; hint: string; ask: string; link: string; card: [string, string, string, string]; pic: string; open: string
  project: string; close: string; steps: Pair[]; need: string; parts: [string, string, string][]; body: Pair; mode: Pair
  buy: string; order: string; cardNo: string; pay: string; paid: string; act: Pair; ok: Pair; money: string; decimal: string
}

/** The words inside the film «the marketplace». `shots` — the folder of the shops' screens in this language; what stands on the phone is Russian on the Russian home and English on every other one (Roma to the core, 1625), only `alt` is translated; `own` — the quiet line of Fractera's own templates; `shops` — a template's name and its line; `money` — how a price is written. Shops and prices are invented. */
export type MarketFilmWords = {
  alt: string; shots: string
  hq: string; hqSub: string; hint: string; find: string; ask: string; today: string; tiles: Pair[]; talk: string[]; site: Pair; projects: Pair
  found: string; own: string; shops: Pair[]; money: string
}

/** The round button of the motherboard's film; `label` and `steps` belong to the scene the film is recorded from (`steps.board` begins the picture's alt). */
export type ControlWords = { pause: string; play: string; again: string; label: string; steps: Record<string, string> }
/** The words of the motherboard. The page itself reads `notes` and `control`; what is engraved on the parts, the words of the laptop and the line of the
 *  last scene are seen in the film: a change of them asks for a new recording (`development-docs/home-board/`). */
export type BoardWords = {
  signin: string
  telegram: string
  core: string
  chips: Record<string, string[]>
  notes: Record<string, { name: string; text: string }>
  era: string
  desktop: { agent: string; me: string; reply: string; card: string; cardText: string; hello: [string, string] }
  control: ControlWords
}

/** The install window's words: the first screen's `hello.cta` of the same page data, kept in all nine languages. */
export type InstallWords = { pcTitle: string; pcText: string; steps: string[]; github: string }

const STEP: StepWords = { kicker: "", title: "", how: "", gain: "", recipe: "" }
const COLUMN: Column = { name: "", tag: "", items: [] }
const EMPTY: HomeWords = {
  hero: { brand: "", badge: "", title: "", lead: "", get: "", compare: "", github: "", fast: "", facts: [] },
  duo: { plan: ["", ""], deeds: ["", ""], altPlan: "", altDeeds: "", planSrc: "", deedsSrc: "" },
  film: { bot: ["", ""], deeds: ["", ""] },
  screens: { how: "", gain: "", example: "" },
  matter: STEP,
  site: STEP,
  content: STEP,
  studio: { title: "", sub: "", text: "", subscribe: "", tags: ["", "", "", ""] },
  posts: STEP,
  socialFilm: {} as SocialFilmWords,
  rivals: STEP,
  rivalsFilm: {} as RivalsFilmWords,
  proactive: STEP,
  clientsFilm: { alt: "", names: [], gifts: { call: "", chat: "", mail: "" }, chart: "", good: "", even: "", bad: "", sent: "", ai: "", aiSub: "", sheet: "", busy: "", done: "", offer: "", offerSub: "", pick: "", call: "", chat: "", mail: "", status: "", info: "", out: { call: ["", "", "", ""], chat: ["", "", "", ""], mail: ["", "", "", ""] }, money: "{n}", decimal: "." },
  browser: STEP,
  mail: STEP,
  mailFilm: {} as MailFilmWords,
  browserFilm: { alt: "", video: "", views: "", site: "", shop: "", tabV: "", tabS: "", group: "", drives: "", rule: ["", ""], stop: "", bot: "", botSub: "", hint: "", ask: "", link: "", card: ["", "", "", ""], pic: "", open: "", project: "", close: "", steps: [], need: "", parts: [], body: ["", ""], mode: ["", ""], buy: "", order: "", cardNo: "", pay: "", paid: "", act: ["", ""], ok: ["", ""], money: "{n}", decimal: "." },
  market: STEP,
  marketFilm: { alt: "", shots: "en", hq: "", hqSub: "", hint: "", find: "", ask: "", today: "", tiles: [], talk: [], site: ["", ""], projects: ["", ""], found: "", own: "", shops: [], money: "{n}" },
  network: { ...STEP, more: "" },
  team: STEP,
  talk: STEP,
  apps: { ...STEP, pult: "", hq: "", altCore: "", altHq: "" },
  benefits: { label: "", items: [] },
  rhythm: { label: "", title: "", lead: [], items: [] },
  architecture: {
    hero: { h1: "", gold: "", how: "", gain: "", recipe: "", caption: "" },
    board: { signin: "", telegram: "", core: "", chips: {}, notes: {}, era: "", desktop: { agent: "", me: "", reply: "", card: "", cardText: "", hello: ["", ""] }, control: { pause: "", play: "", again: "", label: "", steps: {} }, caption: "" },
  },
  does: { label: "", items: [] },
  steps: { label: "", title: "", items: [] },
  yours: { label: "", title: "", lead: "", places: [], marks: [], rows: [], end: "" },
  compare: { kicker: "", title: "", text: [], source: "", note: "", duet: COLUMN, both: COLUMN, ours: COLUMN },
  faq: { label: "", items: [] },
  ask: { title: "", sub: "", label: "", prefix: "", items: [], own: "", go: "", foot: "", corner: "", back: { title: "", text: "", get: "", own: "" } },
  final: { title: "", get: "" },
}

type Cell = { home?: Partial<HomeWords>; hello?: { cta?: Partial<InstallWords> } }

export function homeWords(lang: string): HomeWords {
  const root = branchRoot("(publicLayer)")
  const en = (root?.en as Cell | undefined)?.home ?? {}
  const own = (root?.overrides[lang] as Cell | undefined)?.home ?? {}
  const out = { ...EMPTY }
  for (const k of Object.keys(EMPTY) as (keyof HomeWords)[]) Object.assign(out, { [k]: { ...EMPTY[k], ...(en[k] ?? {}), ...(own[k] ?? {}) } })
  return out
}

/** «Get Fractera free» opens the install window the first screen had (Roma, Telegram 86): Claude for desktop, the fork, the bot. */
export function installWords(lang: string): InstallWords {
  const root = branchRoot("(publicLayer)")
  const en = (root?.en as Cell | undefined)?.hello?.cta ?? {}
  const own = (root?.overrides[lang] as Cell | undefined)?.hello?.cta ?? {}
  return { pcTitle: "", pcText: "", steps: [], github: "", ...pick(en), ...pick(own) }
}

const pick = (c: Partial<InstallWords>): Partial<InstallWords> =>
  Object.fromEntries(Object.entries({ pcTitle: c.pcTitle, pcText: c.pcText, steps: c.steps, github: c.github }).filter(([, v]) => v !== undefined))
