// @local — Design's scene «Вишня» as the picture of the home's third screen (Roma, Telegram 1136: «убери два телефончика и поставь эту
// анимацию с сайта дизайн»; 1150: «целиком … без изменений»): the Mini App phone of the coffee shop «Вишня» with its approve button and
// the three pages that fly out of it, taken from the live design.fractera.ai (#dp-approve) — its HTML (cherry-html.ts), every rule that
// touches it (cherry.css) and its pictures (public/home/cherry/). The wrappers repeat Design's own (.dp › .s.l.day › .in) so its rules
// hold here unchanged; only the life of the one scene is ours (cherry.client.tsx).
import "./cherry.css"
import { CHERRY } from "./cherry-html"
import { SceneLife } from "./cherry.client"

export function Cherry({ lang }: { lang: string }) {
  return (
    <div data-block="hs310" className="dp" data-cherry="">
      <div data-block="hs311" id="dp-approve" className="s l day">
        <div data-block="hs312" className="in" dangerouslySetInnerHTML={{ __html: lang === "ru" ? CHERRY.ru : CHERRY.en }} />
      </div>
      <SceneLife root=".dp[data-cherry]" />
    </div>
  )
}
