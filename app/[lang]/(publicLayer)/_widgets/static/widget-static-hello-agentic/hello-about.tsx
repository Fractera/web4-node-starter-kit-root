// @local — the first screen's text and its «read more» (Roma, Telegram 31, 33, 34, 188, 2026-12-10), one route's widget
import { Fragment } from "react"
import { H1, H2, H3, P } from "@/components/ui/typography"
import { Separator } from "@/components/ui/separator"
import type { HelloAbout, HelloMore } from "./words"
import { aboutHeads, accentParts, moreThemes } from "./heads"
import s from "./hello.module.css"

// Roma, Telegram 31: «Убрать полностью анимацию представить тексты в статическом виде абзац под абзацем … Дальше ты ставишь кнопку
// читать больше незаметно аккуратно тонкую чуть-чуть приглушенное слово с нижним подчёркиванием … открываешь вниз». The text is the page
// data's `hello.about`, static, server-drawn; «read more» is a native details element: it opens without JavaScript and its content is
// in the HTML for search engines and readers.
// Roma, Telegram 188: a language whose data carries heading marks (`heads.ts`) is drawn as one h1 with its description, then heads of
// an h2 and its description; its «read more» as themes (h2) of items (h3). Three sizes from one variable (`hello.module.css`, .headed).

/** A line whose *marked* words take the wordmark's accent token. */
function Accented({ text }: { text: string }) {
  return (
    <>
      {accentParts(text).map((part, i) =>
        i % 2 ? <span data-block="hlh01" key={i} className={s.accent}>{part}</span> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  )
}

function Sep() {
  return <Separator data-block="hlas1" aria-hidden className={s.aboutSep} />
}

export function HelloAboutText({ about }: { about: HelloAbout }) {
  const heads = aboutHeads(about)
  if (heads) {
    return (
      <div data-block="hlh02" className={`${s.about} ${s.headed}`}>
        {heads.map((b, i) => (
          <Fragment key={i}>
            {i > 0 ? <Sep /> : null}
            {b.kind === "h1" && !b.text ? (
              // Roma 205: the wordmark above is the h1; its description stands here at the description's size
              b.lead ? <P data-block="hlh18" className={`m-0 text-pretty ${s.headLead}`}>{b.lead}</P> : null
            ) : b.kind === "h1" ? (
              <div data-block="hlh03" className={s.headBlock}>
                <H1 data-block="hlh04" className={s.headTitle}><Accented text={b.text} /></H1>
                {b.lead ? <P data-block="hlh05" className={`m-0 text-pretty ${s.headLead}`}>{b.lead}</P> : null}
              </div>
            ) : b.kind === "h2" ? (
              <section data-block="hlh06" className={s.headBlock}>
                <H2 data-block="hlh07" className={s.blockTitle}>{b.text}</H2>
                {b.body ? <P data-block="hlh08" className={`m-0 text-pretty ${s.blockText}`}>{b.body}</P> : null}
                {b.list.length ? (
                  <ul data-block="hlh09" className={`${s.aboutList} ${s.blockText}`}>
                    {b.list.map((item) => <li data-block="hlh10" key={item}>{item}</li>)}
                  </ul>
                ) : null}
              </section>
            ) : (
              <P data-block="hlh11" className={`m-0 text-pretty ${s.headLead}`}>{b.text}</P>
            )}
          </Fragment>
        ))}
      </div>
    )
  }
  return (
    <div data-block="hla57" className={s.about}>
      {about.map((part, i) => (
        <Fragment key={i}>
          {/* Roma, Telegram 182: more air between paragraphs and a small muted line in its middle; a list stays one unit with the
              line that introduces it, so no line before a list, none before the first paragraph and none after the last */}
          {i > 0 && typeof part === "string" ? <Sep /> : null}
          {typeof part === "string" ? (
            <P data-block="hla58" className="m-0 text-pretty">{part}</P>
          ) : (
            <ul data-block="hla59" className={s.aboutList}>
              {part.list.map((item) => (
                <li data-block="hla60" key={item}>{item}</li>
              ))}
            </ul>
          )}
        </Fragment>
      ))}
    </div>
  )
}

export function HelloReadMore({ more, titles }: { more: HelloMore; titles: string[] }) {
  if (!titles.length || !more.label) return null
  const themes = moreThemes(more.texts)
  return (
    <details data-block="hla61" className={`${s.more} ${themes ? s.headed : ""}`}> {/* @no-js «read more» must open without JavaScript and stay in the HTML for search */}
      <summary data-block="hla62" className={s.moreToggle}>{more.label}</summary>
      {themes ? (
        <div data-block="hlh12" className={s.themeList}>
          {themes.map((theme, t) => (
            <Fragment key={theme.title}>
              {t > 0 ? <Sep /> : null}
              <section data-block="hlh13" className={s.theme}>
                <H2 data-block="hlh14" className={s.blockTitle}>{theme.title}</H2>
                {theme.items.map((item) => (
                  <section data-block="hlh15" key={item.title} className={s.item}>
                    <H3 data-block="hlh16" className={s.itemTitle}>{item.title}</H3>
                    {item.paras.map((para) => <P data-block="hlh17" key={para} className={`m-0 text-pretty ${s.blockText}`}>{para}</P>)}
                  </section>
                ))}
              </section>
            </Fragment>
          ))}
        </div>
      ) : (
        <div data-block="hla63" className={s.moreList}>
          {titles.map((title, i) => (
            <section data-block="hla64" key={i} className={s.moreItem}>
              <H2 data-block="hla65" className={s.moreTitle}>{title}</H2>
              {more.texts[i] ? <P data-block="hla66" className="m-0 text-pretty text-muted-foreground">{more.texts[i]}</P> : null}
            </section>
          ))}
        </div>
      )}
    </details>
  )
}
