// @local — the first screen's text and its «read more» (Roma, Telegram 31, 33, 34, 2026-12-10), one route's widget
import { H2, P } from "@/components/ui/typography"
import type { HelloAbout, HelloMore } from "./words"
import s from "./hello.module.css"

// Roma, Telegram 31: «Убрать полностью анимацию представить тексты в статическом виде абзац под абзацем … Ты рисуешь только этот текст.
// Дальше ты ставишь кнопку читать больше незаметно аккуратно тонкую чуть-чуть приглушенное слово с нижним подчёркиванием … открываешь
// вниз … Каждая из них представляешь в виде заголовка второго уровня, под ним создаешь описание на 20 – 30 слов». The text is the page
// data's `hello.about` (paragraphs and one list), static, server-drawn. «Read more» is a native details element: it opens without
// JavaScript and its content is in the HTML for search engines and readers. Its items are the former «Описание» texts and the
// «Спецификация» phrases (`hello.typewriter.simple` + `phrases`), each an H2 with its description from `hello.more.texts` (by index;
// a language without descriptions shows the titles alone).

export function HelloAboutText({ about }: { about: HelloAbout }) {
  return (
    <div data-block="hla57" className={s.about}>
      {about.map((part, i) =>
        typeof part === "string" ? (
          <P data-block="hla58" key={i} className="m-0 text-pretty">{part}</P>
        ) : (
          <ul data-block="hla59" key={i} className={s.aboutList}>
            {part.list.map((item) => (
              <li data-block="hla60" key={item}>{item}</li>
            ))}
          </ul>
        ),
      )}
    </div>
  )
}

export function HelloReadMore({ more, titles }: { more: HelloMore; titles: string[] }) {
  if (!titles.length || !more.label) return null
  return (
    <details data-block="hla61" className={s.more}> {/* @no-js «read more» must open without JavaScript and stay in the HTML for search */}
      <summary data-block="hla62" className={s.moreToggle}>{more.label}</summary>
      <div data-block="hla63" className={s.moreList}>
        {more.lead?.length ? <HelloAboutText about={more.lead} /> : null}
        {titles.map((title, i) => (
          <section data-block="hla64" key={i} className={s.moreItem}>
            <H2 data-block="hla65" className={s.moreTitle}>{title}</H2>
            {more.texts[i] ? <P data-block="hla66" className="m-0 text-pretty text-muted-foreground">{more.texts[i]}</P> : null}
          </section>
        ))}
      </div>
    </details>
  )
}
