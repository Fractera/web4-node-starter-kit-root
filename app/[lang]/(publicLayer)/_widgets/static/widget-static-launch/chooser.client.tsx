"use client"
// @local — the helper at the foot of «Launch» (Roma, 2596): four questions, the answer beside them at once (choose.ts). Until it is known, and without JavaScript, the list «what suits whom» stands in its place.
import { useState } from "react"
import Link from "next/link"
import { ArrowRight, RotateCcw } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { H3 } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import home from "../widget-static-fractera-home/home.module.css"
import { choose, NEXT_TO, QUESTIONS, type Answers } from "./choose"
import type { WayId } from "./ways"
import h from "./hub.module.css"

type Card = { id: WayId; name: string; who: string; price: string; href: string; why: string }
type Words = Record<(typeof QUESTIONS)[number], string[]> & { list: string; result: string; second: string; open: string; again: string }

export function Chooser({ words: w, cards }: { words: Words; cards: Card[] }) {
  const [answers, setAnswers] = useState<Answers>({}), id = choose(answers), of = (x: WayId) => cards.find((c) => c.id === x)!
  const card = id ? of(id) : null, next = id ? of(NEXT_TO[id]) : null
  return (
    <div data-block="lh070" className={h.chooser}>
      <div data-block="lh071" className={h.questions}>
        {QUESTIONS.map((q, n) => {
          const [ask, ...options] = w[q]
          return (
            <div data-block="lh072" key={q} role="group" aria-labelledby={`ask-${q}`}>
              <p data-block="lh073" id={`ask-${q}`} className={h.ask}><span data-block="lh074" aria-hidden>{n + 1}</span>{ask}</p>
              <div data-block="lh075" className={h.options}>
                {options.map((o, i) => <Button data-block="lh076" key={o} type="button" variant="bare" size="bare" aria-pressed={answers[q] === i} className={h.option} onClick={() => setAnswers({ ...answers, [q]: answers[q] === i ? undefined : i })}>{o}</Button>)}
              </div>
            </div>
          )
        })}
      </div>
      <div data-block="lh077" className={h.answer} aria-live="polite">
        {card && next ? (
          <>
            <p data-block="lh078" className={h.answerTag}>{w.result}</p>
            <H3 data-block="lh079" className={h.answerName}>{card.name}</H3>
            <p data-block="lh080" className={h.answerPrice}>{card.price}</p>
            <p data-block="lh081" className={h.answerWhy}>{card.why}</p>
            <Link data-block="lh082" href={card.href} className={cn(buttonVariants({ variant: "bare", size: "bare" }), home.btn, home.btnP)}>{w.open}<ArrowRight aria-hidden /></Link>
            <p data-block="lh083" className={h.beside}>{w.second}: <Link data-block="lh084" href={next.href}>{next.name}</Link>, {next.price}</p>
            <Button data-block="lh085" type="button" variant="bare" size="bare" className={h.again} onClick={() => setAnswers({})}><RotateCcw aria-hidden />{w.again}</Button>
          </>
        ) : (
          <>
            <H3 data-block="lh086" className={h.answerTag}>{w.list}</H3>
            <ul data-block="lh087" className={h.list}>{cards.map((c) => <li data-block="lh088" key={c.id}><span data-block="lh089">{c.who}</span><Link data-block="lh090" href={c.href}>{c.name}</Link></li>)}</ul>
          </>
        )}
      </div>
    </div>
  )
}
