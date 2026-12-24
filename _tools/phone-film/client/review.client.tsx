"use client"
// A scene of the tool phone-film — the morning review in the flow «one wide button per matter» (Roma, Telegram 3030–3045; redrawn after his four
// approved frames, Telegram 3102–3111 and 1031–1039): in the bot's chat the Secretary's ONE message comes with a wide button per matter; a tap
// opens that matter's chat in the Mini App, where «Close» and «Postpone» stand; «Postpone» lifts the sheet «When should I remind you?», where one
// term is pressed; back in
// Telegram the same message has rewritten itself. Beside the phone a title, a note and a checklist that fills as the scene goes. The clock writes
// only the moment and the held press (types/review.ts) as data-f and data-p on the scene; review.module.css draws the rest — no layer is moved by script.
import { useCallback, useEffect, useMemo, useRef, type CSSProperties } from "react"
import { ArrowUp, Check, ChevronDown, FileText, ListChecks, Menu, Mic, Plus } from "lucide-react"
import { checkReview, fillOf, momentAt, pressAt, REVIEW_FINGER, REVIEW_NARROW, REVIEW_PRESS, REVIEW_RESET, REVIEW_STILL, REVIEW_TOTAL, REVIEW_WIDE, type ReviewBubble, type ReviewLayout, type ReviewScenario } from "../types/review"
import { FilmPause } from "./film-pause"
import { roomOf, useSceneClock, useSceneLayout, useSceneScale } from "./scene-clock"
import film from "./phone-film.module.css"
import scene from "./scene.module.css"
import css from "./review.module.css"

export type { ReviewScenario } from "../types/review"

/** One message of the matter's chat: the day pill over it, then the bubble; the bot's own words carry the name of who writes. */
function Said({ h }: { h: ReviewBubble }) {
  return (
    <>
      <span className={css.dayPill}>{h.day}</span>
      <div data-block="phone-film-review-bubble" className={`${css.msg} ${css.said}`}>
        {h.from && <b className={css.from}>{h.from}</b>}
        {h.text}
        <i className={css.time}>{h.time}</i>
      </div>
    </>
  )
}

/**
 * @param scenario the chat, the message and its matters, the first matter's chat, the sheet, the four moments beside the phone, the checklist;
 *   a broken one draws nothing and says why on the console once
 * @param at a frozen moment in ms — a still; without it the scene plays from the beginning when it comes before the eyes, and loops
 * @param layout fixes one; without it the scene takes the narrow one in a phone's room
 */
export default function FilmReview({ scenario: s, at, layout: fixed, className }: { scenario: ReviewScenario; at?: number; layout?: ReviewLayout; className?: string }) {
  const broken = useMemo(() => checkReview(s), [s])
  const fill = useMemo(() => (broken ? [] : fillOf(s.checklist)), [s, broken])
  const root = useRef<HTMLDivElement>(null)
  const L = useSceneLayout(root, REVIEW_WIDE, REVIEW_NARROW, fixed)
  useEffect(() => { if (broken) console.warn(`[phone-film] ${broken}`) }, [broken])

  // the two things the script draws: which moment it is (data-f) and which press is held (data-p, the pressed button orange) — and, for the
  // first instants of a run, neither (types/review.ts, REVIEW_RESET)
  const draw = useCallback((t: number) => {
    const el = root.current
    if (!el) return
    const run = t >= REVIEW_RESET
    const mark = (name: "f" | "p", value: string) => {
      if ((el.dataset[name] ?? "") === value) return
      if (value) el.dataset[name] = value
      else delete el.dataset[name]
    }
    mark("f", run ? String(momentAt(t)) : "")
    mark("p", run ? String(pressAt(t) || "") : "")
  }, [])
  useSceneScale(root, L, true)
  const clock = useSceneClock({ box: root, total: REVIEW_TOTAL, still: REVIEW_STILL, at, draw })

  if (broken) return null
  const m = s.matter
  // the message comes with the last line of the first moment: the Secretary has worked, then writes
  const arrive = Math.max(0.3, ...s.checklist.map((c, i) => (c.from === 1 ? fill[i] : 0)))
  return (
    <div ref={root} data-block="phone-film-review" data-held={clock.paused ? "" : undefined} className={[scene.scene, css.review, className].filter(Boolean).join(" ")} style={{ ...roomOf(REVIEW_WIDE, REVIEW_NARROW, L), "--rv-arrive": `${arrive}s`, "--rv-p1": `${REVIEW_PRESS[0] / 1000}s`, "--rv-p2": `${REVIEW_PRESS[1] / 1000}s`, "--rv-p3": `${REVIEW_PRESS[2] / 1000}s`, "--rv-lead": `${REVIEW_FINGER / 1000}s` } as CSSProperties}>
      <div data-block="phone-film-review-box" data-l={L.narrow ? "n" : "w"} className={`${scene.box} ${css.box}`} style={{ width: L.w }} aria-hidden>
        <div data-block="phone-film-review-phone" className={`${film.root} ${css.phone}`}>
          <div data-block="phone-film-review-metal" className={scene.metal}>
            <div data-block="phone-film-review-bezel" className={scene.bezel}>
              <div data-block="phone-film-review-glass" className={scene.glass}>
                <span className={scene.island} />

                {/* Telegram: the bot's chat — the morning message, then the same message rewritten */}
                <div data-block="phone-film-review-chat" className={css.chat}>
                  <div data-block="phone-film-review-head" className={scene.head}>
                    <span className={`${scene.round} ${css.part}`}>‹</span>
                    <span className={`${scene.who} ${css.part}`}>
                      <b>{s.chat.name}</b>
                      <i>{s.chat.sub}</i>
                    </span>
                    <span className={`${scene.round} ${css.part} ${css.mark}`}>{s.chat.mark}</span>
                  </div>
                  <div data-block="phone-film-review-feed" className={css.feed}>
                    <span className={`${css.dayPill} ${css.arrives}`}>{s.chat.day}</span>
                    <div data-block="phone-film-review-stack" className={`${css.stack} ${css.arrives}`}>
                      <div data-block="phone-film-review-message" className={`${css.msg} ${css.asked}`}>
                        {s.head}
                        <i className={css.time}>{s.chat.time}</i>
                      </div>
                      <div data-block="phone-film-review-keys" className={css.keys}>
                        {s.rows.map(([name], i) => (
                          <span key={name} data-i={i} className={css.wide}>
                            {name}
                            {i === 0 && <i className={css.tap} />}
                          </span>
                        ))}
                      </div>
                      <div data-block="phone-film-review-result" className={`${css.msg} ${css.done}`}>
                        {s.head}
                        {s.settled.map((line, i) => (
                          <span key={line} className={css.result}>
                            {line}
                            {i === s.settled.length - 1 && <i className={css.time}>{s.chat.time}</i>}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className={css.field}>{s.placeholder}</span>
                </div>

                {/* the Mini App over it: the first matter's chat, and the sheet that rises on «Postpone» */}
                <div data-block="phone-film-review-app" className={css.app}>
                  <div data-block="phone-film-review-bar" className={css.bar}>
                    <Menu aria-hidden />
                    <span className={css.count}><ListChecks aria-hidden />{m.steps.label}<em>{m.steps.n}</em></span>
                    <span className={css.count}><FileText aria-hidden />{m.artifacts.label}<em>{m.artifacts.n}</em></span>
                  </div>
                  <div data-block="phone-film-review-history" className={css.history}>
                    {m.history.map((h) => <Said key={`${h.day}${h.time}`} h={h} />)}
                  </div>
                  <div data-block="phone-film-review-answers" className={css.answers}>
                    <span className={`${css.act} ${css.actClose}`}>{m.close.sign} {m.close.text}</span>
                    <span className={`${css.act} ${css.actLater}`}>{m.later.sign} {m.later.text}<i className={css.tap} /></span>
                  </div>
                  <div data-block="phone-film-review-composer" className={css.composer}>
                    <span className={css.ph}>{m.field}</span>
                    <div data-block="phone-film-review-tools" className={css.tools}>
                      <Plus aria-hidden />
                      <Mic aria-hidden />
                      <b className={css.model}>{m.model}<ChevronDown aria-hidden /></b>
                      <em className={css.effort}>{m.effort}<ChevronDown aria-hidden /></em>
                      <span className={css.send}><ArrowUp aria-hidden /></span>
                    </div>
                  </div>
                  <div data-block="phone-film-review-sheet" className={css.sheet}>
                    <span className={css.back}>{s.sheet.back}</span>
                    <p data-block="phone-film-review-ask" className={css.sheetAsk}>{s.sheet.title}</p>
                    <p data-block="phone-film-review-matter" className={css.sheetMatter}>{s.sheet.matter}</p>
                    <div data-block="phone-film-review-terms" className={css.terms}>
                      {s.sheet.terms.map((term, i) => (
                        <span key={term} data-pick={i === s.sheet.pick ? "" : undefined} className={css.term}>
                          {term}
                          {i === s.sheet.pick && <i className={css.tap} />}
                        </span>
                      ))}
                    </div>
                    <p data-block="phone-film-review-small" className={css.small}>{s.sheet.note}</p>
                  </div>
                </div>

                <span className={scene.glare} />
              </div>
            </div>
          </div>
        </div>

        <div data-block="phone-film-review-side" className={css.side}>
          <div data-block="phone-film-review-moments" className={css.moments}>
            {s.moments.map((mo, i) => (
              <div data-block="phone-film-review-moment" key={mo.title} data-m={i + 1} className={css.moment}>
                <p data-block="phone-film-review-title" className={css.big}>{mo.title}</p>
                <p data-block="phone-film-review-sub" className={css.sub}>{mo.sub}</p>
                <p data-block="phone-film-review-note" className={css.note}>{mo.note}</p>
              </div>
            ))}
          </div>
          <ul data-block="phone-film-review-list" className={css.list}>
            {s.checklist.map((c, i) => (
              <li data-block="phone-film-review-line" key={c.text} data-from={c.from} className={css.line} style={{ "--d": `${fill[i]}s` } as CSSProperties}>
                <span className={css.tick}><Check strokeWidth={3.4} aria-hidden /></span>
                <span className={css.lineText}>{c.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {s.controls && at === undefined && <FilmPause paused={clock.paused} onToggle={clock.toggle} words={s.controls} />}
    </div>
  )
}
