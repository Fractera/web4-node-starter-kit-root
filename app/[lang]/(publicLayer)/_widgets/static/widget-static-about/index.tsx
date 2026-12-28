// @local — the page «About», /<lang>/about (Roma to the core, Telegram 2953, 2026-12-28): the two co-founders and the details of the company, a small page of the footer.
// Built of the home's bands and type; whole without JavaScript.
import "@fontsource-variable/geologica/wght.css"
import { Building2 } from "lucide-react"
import { StaticImage } from "@/components/media/static-image.server"
import { H1, H2 } from "@/components/ui/typography"
import { pictureAlt } from "@/lib/picture-alt"
import { cn } from "@/lib/utils"
import a from "../widget-static-architecture/architecture.module.css"
import home from "../widget-static-fractera-home/home.module.css"
import h from "../widget-static-launch/hub.module.css"
import { partnerChat } from "../widget-static-partners/words"
import s from "./about.module.css"
import { aboutWords } from "./words"

// A flag is drawn, never an emoji: Windows shows two letters instead of it.
const FLAG: Record<string, [string, number][]> = { roma: [["#fff", 0], ["#0039a6", 4], ["#d52b1e", 8]], yulia: [["#0057b7", 0], ["#ffd700", 6]] }
const PHOTO: Record<string, string> = { roma: "/web4/roma-armstrong.webp", yulia: "/about/yulia-kovalchuk.webp" }

export function About({ lang }: { lang: string }) {
  const w = aboutWords(lang), c = w.company
  return (
    <div data-block="ab001" className={cn("dark", home.page)}>
      <section data-block="ab002" id="top" className={cn(home.sec, h.glow, h.first)}>
        <div data-block="ab003" className={home.inner}>
          <div data-block="ab004" className={home.brandRow}><span data-block="ab005" className={home.brand}><i aria-hidden><Building2 /></i>{w.brand}</span></div>
          <H1 data-block="ab006" className={cn(home.h1, a.h1)}>{w.h1}</H1>
          <div data-block="ab007" className={s.people}>
            {w.people.map((p) => (
              <article data-block="ab008" key={p.id} className={s.person}>
                <StaticImage src={PHOTO[p.id]} alt={pictureAlt(w.h1, p.name)} sizes="10rem" priority />
                <div data-block="ab009">
                  <H2 data-block="ab010" className={cn("font-sans", s.name)}>{p.name}</H2>
                  <p data-block="ab011" className={s.role}>{p.role}</p>
                  <p data-block="ab012" className={s.place}><svg viewBox="0 0 18 12" aria-hidden>{FLAG[p.id].map(([fill, y]) => <rect key={fill} width="18" height="12" y={y} fill={fill} />)}</svg>{p.place}</p>
                </div>
                <ul data-block="ab013" className={s.about}>{p.facts.map((f) => <li data-block="ab014" key={f}>{f}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section data-block="ab020" id="company" className={cn(home.sec, h.fall)}>
        <div data-block="ab021" className={home.inner}>
          <H2 data-block="ab022" className={cn("font-sans", home.h2)}>{c.title}</H2>
          <dl data-block="ab023" className={s.details}>
            <div data-block="ab024"><dt data-block="ab025">{c.name[0]}</dt><dd data-block="ab026">{c.name[1]}</dd></div>
            <div data-block="ab027"><dt data-block="ab028">{c.address[0]}</dt><dd data-block="ab029">{c.address[1]}</dd></div>
            <div data-block="ab030"><dt data-block="ab031">{c.mail[0]}</dt><dd data-block="ab032"><a data-block="ab033" href={`mailto:${c.mail[1]}`}>{c.mail[1]}</a></dd></div>
            <div data-block="ab034"><dt data-block="ab035">{c.chat[0]}</dt><dd data-block="ab036"><a data-block="ab037" href={partnerChat(lang)} target="_blank" rel="noopener">{c.chat[1]}</a></dd></div>
          </dl>
        </div>
      </section>
    </div>
  )
}
