import { branchRoot } from "@/lib/page-tree"

// Слова первого экрана — `(publicLayer)/_data/<язык>.json` → `hello`. В коде слов нет: язык без своего файла получает английский.
// root step 1-2: on the public Fractera site the action is «install Fractera» (`href`) and «the starters» (`starters`)
export type HelloCtaWords = { label: string; hint: string; href: string
  // Roma, Telegram 86, 88, 91 (2026-12-09): a QR code of `href` with its caption; «Mobile» and «Desktop» (the same words in every
  // language) open their windows; `github` names the GitHub icon button; the starters link is gone
  telegram: string; pc: string; qrAlt: string; telegramTitle: string; telegramText: string; openChannel: string
  pcTitle: string; pcText: string; steps: string[]; github: string }
// 915-8 (Roma 4112): the lead typed on a wide screen — the intro in its parts with their pauses (ms), then the cycle of phrases
export type HelloTypewriterWords = { intro: [string, number][]; phrases: string[]; pause: string; play: string; back: string; forward: string
  // Roma, Telegram 1420, 1432, 1440: two groups — «description» (the intro, then `simple`) and «specification» (`phrases`); `modes` names the switch
  simple: string[]; description: string; specification: string; modes: string }
// 915-11 (Roma 4320: «пусть все будет на английском»): the iPhone's drawn words — Telegram's bar and the clock; English in every language
export type HelloPhoneApp = { title: string; label: string }
export type HelloPhoneWords = { time: string; subtitle: string; choose: string; core: HelloPhoneApp; project: HelloPhoneApp }
// Roma, Telegram 31, 33 (2026-12-10): the static text of the first screen — paragraphs and lists — and «read more»: its label and the
// descriptions of its items by index (the items are `typewriter.simple` then `typewriter.phrases`)
export type HelloAbout = (string | { list: string[] })[]
// `lead` (root 1-20, ru first): paragraphs and lists at the top of «read more», before its first heading — a language's own
export type HelloMore = { label: string; texts: string[]; lead?: HelloAbout }
export type HelloWords = { wordmark: string; accent: string; lead: string; points: string[]; cta: HelloCtaWords; typewriter: HelloTypewriterWords; phone: HelloPhoneWords; about: HelloAbout; more: HelloMore }

const NO_CTA: HelloCtaWords = { label: "", hint: "", href: "", telegram: "", pc: "", qrAlt: "", telegramTitle: "", telegramText: "", openChannel: "", pcTitle: "", pcText: "", steps: [], github: "" }

export function helloWords(lang: string): HelloWords {
  const root = branchRoot("(publicLayer)")
  const en = (root?.en as { hello?: Partial<HelloWords> } | undefined)?.hello
  const own = (root?.overrides[lang] as { hello?: Partial<HelloWords> } | undefined)?.hello
  return {
    wordmark: own?.wordmark ?? en?.wordmark ?? "",
    accent: own?.accent ?? en?.accent ?? "",
    lead: own?.lead ?? en?.lead ?? "",
    points: own?.points ?? en?.points ?? [],
    cta: { ...NO_CTA, ...en?.cta, ...own?.cta },
    typewriter: { intro: [], phrases: [], pause: "", play: "", back: "", forward: "", simple: [], description: "", specification: "", modes: "", ...en?.typewriter, ...own?.typewriter },
    about: own?.about ?? en?.about ?? [],
    // descriptions are a language's own: a language without them shows the titles alone (Roma 31: ru first, the rest after approval)
    more: { label: own?.more?.label ?? en?.more?.label ?? "", texts: (lang === "en" ? en?.more?.texts : own?.more?.texts) ?? [], lead: (lang === "en" ? en?.more?.lead : own?.more?.lead) ?? [] },
    phone: { time: "9:41", subtitle: "", choose: "", core: { title: "", label: "" }, project: { title: "", label: "" }, ...en?.phone },
  }
}
