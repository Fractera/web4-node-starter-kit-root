// A file of the tool phone-film: the scene «the morning review» (Roma, Telegram 3030–3045; redrawn for the flow «one wide button per matter»,
// his four approved frames, Telegram 3102–3111 and 1031–1039). Every morning the Secretary of the Personal HQ asks about the matters whose check
// has come in ONE message under which every matter has ONE wide button; a tap opens that matter's chat in the Mini App; inside stand two answers,
// «Close» and «Postpone»; «Postpone» opens the sheet «When should I remind you?»; once every matter is decided the morning message rewrites itself
// and shows the result. Pure: the scenario, its check, its four moments, the beats, the layouts.
import type { FilmControls } from "./phone-film"

/** One moment beside the phone: the big title, the line under it, the callout note. */
export type ReviewMoment = { title: string; sub: string; note: string }
/** One message of the matter's chat: the day over it, who writes (the bot's own words have no name), the words, the time. */
export type ReviewBubble = { day: string; from?: string; text: string; time: string }

export type ReviewScenario = {
  /** the words of the round button that stops the scene and plays it on; without them there is no button */
  controls?: FilmControls
  /** the bot's chat: its name, the line under it, the letter of its picture, the day over the message, the message's time */
  chat: { name: string; sub: string; mark: string; day: string; time: string }
  /** the line over the field of Telegram's chat */
  placeholder: string
  /** the morning message's question */
  head: string
  /** its keyboard: a row per matter in question and ONE wide button in each row, the matter's name. A row with two buttons — «✅ Done» and
   *  «💬 <the matter>» — was the old flow: the check refuses it */
  rows: string[][]
  /** what the same message says once every matter is decided: a line per matter, in the order of the rows */
  settled: string[]
  /** the first matter's chat in the Mini App: the counters of its header, its history, its two answers, the field and the model under it */
  matter: {
    steps: { label: string; n: string }
    artifacts: { label: string; n: string }
    history: ReviewBubble[]
    close: { sign: string; text: string }
    later: { sign: string; text: string }
    field: string
    model: string
    effort: string
  }
  /** the sheet that rises on «Postpone»: its back button, its question, the matter's full name, the five terms (`pick` — the one a finger presses,
   *  0–4), the small line under them */
  sheet: { back: string; title: string; matter: string; terms: string[]; pick: number; note: string }
  /** what the side says in the four moments */
  moments: [ReviewMoment, ReviewMoment, ReviewMoment, ReviewMoment]
  /** the checklist beside the phone; `from` — the moment from which a line is ticked */
  checklist: { text: string; from: 1 | 2 | 3 | 4 }[]
}

const said = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0
const moment = (m: ReviewMoment | undefined) => !!m && said(m.title) && said(m.sub) && said(m.note)

/** The first thing that would draw wrong, named — or null. */
export function checkReview(s: ReviewScenario): string | null {
  if (!s?.chat || !said(s.chat.name) || !said(s.chat.time) || !said(s.chat.day) || !said(s.placeholder)) return "the chat has a name, a day, a time and a field"
  const old = ["done", "open", "closed"].filter((k) => k in s)
  if (old.length) return `the old flow is still here (${old.join(", ")}): one wide button per matter, the decision is made inside the matter`
  if (!said(s.head)) return "the message has no question"
  if (!Array.isArray(s.rows) || s.rows.length < 1 || s.rows.length > 4) return "the message holds 1–4 matters, a row each"
  for (const row of s.rows) {
    if (!Array.isArray(row) || row.length !== 1 || !said(row[0])) return "a matter has ONE wide button in its row: two buttons per matter is the old flow"
    if (/^\s*(✅|💬)/u.test(row[0])) return "the button carries the matter's name: «✅ Done» and «💬 <the matter>» are the old flow's buttons"
  }
  if (new Set(s.rows.map((r) => r[0])).size !== s.rows.length) return "two rows name the same matter"
  if (!Array.isArray(s.settled) || s.settled.length !== s.rows.length || s.settled.some((l) => !said(l))) return "every matter has its line of the result, in the order of the rows"
  const m = s.matter
  if (!m || !said(m.steps?.label) || !said(m.steps.n) || !said(m.artifacts?.label) || !said(m.artifacts.n)) return "the matter's header has its two counters"
  if (!Array.isArray(m.history) || m.history.length < 2 || m.history.length > 4 || m.history.some((h) => !said(h?.day) || !said(h.text) || !said(h.time))) return "the matter's chat holds 2–4 messages, each with a day, words and a time"
  if (!said(m.close?.sign) || !said(m.close.text) || !said(m.later?.sign) || !said(m.later.text)) return "the matter has its two answers, «Close» and «Postpone»"
  if (!said(m.field) || !said(m.model) || !said(m.effort)) return "the matter's field has its words, the model and the effort"
  const sh = s.sheet
  if (!sh || !said(sh.back) || !said(sh.title) || !said(sh.matter) || !said(sh.note)) return "the sheet has a back button, a question, the matter's name and a small line"
  if (!Array.isArray(sh.terms) || sh.terms.length !== 5 || sh.terms.some((t) => !said(t)) || new Set(sh.terms).size !== 5) return "the sheet offers five different terms"
  if (!Number.isInteger(sh.pick) || sh.pick < 0 || sh.pick > 4) return "a finger presses one of the five terms (pick, 0–4)"
  if (!Array.isArray(s.moments) || s.moments.length !== 4 || !s.moments.every(moment)) return "four moments, each with a title, a line and a note"
  if (!s.checklist?.length || s.checklist.some((c) => !said(c?.text) || ![1, 2, 3, 4].includes(c.from))) return "every line of the checklist has its words and the moment it is ticked from (1–4)"
  return null
}

/** The moment of the loop: 1 — the morning message comes and the first matter is tapped, 2 — that matter's chat in the Mini App, 3 — the sheet
 *  «When should I remind you?», 4 — back in Telegram, the message has rewritten itself. */
export type ReviewMomentNo = 1 | 2 | 3 | 4
/** The presses the film shows (Roma, Telegram 1055 and after): the pressed button turns orange — the film's own press colour — and stays so for
 *  REVIEW_HOLD ms; the moment ends the instant the hold does, and the next one begins. Moments 1, 2 and 3 each end in one press: the matter's wide
 *  button, «Postpone», and one of the five terms on the sheet. `REVIEW_PRESS` is when, ms after its moment begins, the button turns orange; a
 *  finger lands REVIEW_FINGER ms before. */
export const REVIEW_HOLD = 2000
export const REVIEW_PRESS = [3600, 3600, 3000] as const
export const REVIEW_FINGER = 600
/** How long each moment stands, ms: moments 1, 2 and 3 are their press and its hold; 4 has no press. */
export const REVIEW_BEATS = [REVIEW_PRESS[0] + REVIEW_HOLD, REVIEW_PRESS[1] + REVIEW_HOLD, REVIEW_PRESS[2] + REVIEW_HOLD, 5800] as const
export const REVIEW_TOTAL = REVIEW_BEATS.reduce((a: number, b) => a + b, 0)
/** The first instants of every run — the start, each round, each coming back to the eyes — stand with no moment at all: every layer is as it was
 *  before the story, so the keyframes of moment 1 start anew each time and never play unseen. The scene draws it; `momentAt` stays four moments. */
export const REVIEW_RESET = 40
/** Where each moment begins, ms from the start of the loop. */
export const REVIEW_STARTS = REVIEW_BEATS.map((_, i) => REVIEW_BEATS.slice(0, i).reduce((a: number, b) => a + b, 0)) as unknown as readonly [number, number, number, number]
/** What a person who asked for no motion sees: the end — the message rewritten. */
export const REVIEW_STILL = REVIEW_TOTAL - 500
/** The instant of each moment at which everything of it is drawn and nothing moves (no finger yet): where a frame or a still is taken. */
export const REVIEW_SHOTS = [REVIEW_STARTS[0] + 2600, REVIEW_STARTS[1] + 2600, REVIEW_STARTS[2] + 1900, REVIEW_STARTS[3] + 3800] as const
/** The instant in the middle of each hold, the button orange: the press frames of moments 1, 2 and 3. */
export const REVIEW_PRESS_SHOTS = [0, 1, 2].map((i) => REVIEW_STARTS[i] + REVIEW_PRESS[i] + REVIEW_HOLD / 2) as unknown as readonly [number, number, number]

/** Which moment `t` (ms) is; the loop goes round. */
export function momentAt(t: number): ReviewMomentNo {
  let left = ((t % REVIEW_TOTAL) + REVIEW_TOTAL) % REVIEW_TOTAL
  for (let f = 0; f < REVIEW_BEATS.length; f++) {
    if (left < REVIEW_BEATS[f]) return (f + 1) as ReviewMomentNo
    left -= REVIEW_BEATS[f]
  }
  return 4
}

/** Which press is held at `t` (ms): 1 — the first matter's wide button in moment 1, 2 — «Postpone» in moment 2, 3 — the picked term on the sheet
 *  in moment 3, 0 — none. The scene draws it as data-p beside data-f, so a press frame is the same at any instant, played or frozen. */
export function pressAt(t: number): 0 | 1 | 2 | 3 {
  const at = ((t % REVIEW_TOTAL) + REVIEW_TOTAL) % REVIEW_TOTAL
  for (let i = 0; i < REVIEW_PRESS.length; i++) {
    const from = REVIEW_STARTS[i] + REVIEW_PRESS[i]
    if (at >= from && at < from + REVIEW_HOLD) return (i + 1) as 1 | 2 | 3
  }
  return 0
}

/** When each line of the checklist is ticked, in seconds after its moment begins: one after another, the lines of one moment. A line of the
 *  first moment goes before the message (the Secretary works, then writes); the others wait for what they tell: the chat has opened, the sheet
 *  has risen, the message has rewritten itself. */
export function fillOf(list: ReviewScenario["checklist"]): number[] {
  const start = { 1: 0.15, 2: 0.9, 3: 0.9, 4: 1.9 }
  const seen = { 1: 0, 2: 0, 3: 0, 4: 0 }
  return list.map((c) => Math.round((start[c.from] + 0.38 * seen[c.from]++) * 100) / 100)
}

/** The scene in its own measure: the phone (304 × 646) and the side column — beside it on a wide page, under it on a phone's. `h` is the
 *  room kept before the first draw; then the box measures its own content (the side's words flow). */
export type ReviewLayout = { w: number; h: number; grow: number; narrow: boolean }
export const REVIEW_WIDE: ReviewLayout = { w: 700, h: 646, grow: 1, narrow: false }
export const REVIEW_NARROW: ReviewLayout = { w: 350, h: 1200, grow: 1.15, narrow: true }
