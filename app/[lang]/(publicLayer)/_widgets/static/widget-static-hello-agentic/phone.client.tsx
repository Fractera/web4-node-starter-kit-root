"use client"
// @local — the iPhone of the first screen (915-11), one route's widget: a drawn device around real screenshots of the node's two Mini Apps
import Image from "next/image"
import { useEffect, useState } from "react"
import { BatteryFull, Ellipsis, Signal, Wifi, X } from "lucide-react"
import core from "./phone-screen-core.webp"
import project from "./phone-screen-project.webp"
import type { HelloPhoneWords } from "./words"
import s from "./hello.module.css"

// Roma, Telegram 4318, 4320: «справа на широкой версии экрана был нарисован iPhone немножко повёрнутый таким образом чтобы правый край
// был ближе … чуть-чуть отбрасывал тень вниз при наведении мышки чтобы он немножко наклонялся … пусть все будет на английском … чтобы
// у него ещё даже стекло чуть-чуть бликовало». Two screens, both real screenshots in English and the dark theme: the core's Pult (its
// markup with sample data — no person's account in it) and this template's own Mini App. Roma, Telegram 80 (2026-12-09): «сделай просто
// без селектора переключений чтобы каждые 5 секунд телефон поочерёдно менял свой скрин» — the phone grew and the choice under it went;
// the screens alternate by themselves every 5 s. With reduced motion nothing switches: the core's screen stays. The device itself — the
// turn, the tilt on hover, the floor shadow, the glare — is CSS only. From 1280 px, beside the column; none on tablets and phones.
const SCREENS = { core, project } as const
type Screen = keyof typeof SCREENS
const EVERY_MS = 5000

export function Phone({ words }: { words: HelloPhoneWords }) {
  const [shown, setShown] = useState<Screen>("core")
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => setShown((k) => (k === "core" ? "project" : "core")), EVERY_MS)
    return () => window.clearInterval(id)
  }, [])
  const bar = words[shown]
  return (
    <div data-block="hla23" className={s.phoneStage}>
      <div data-block="hla24" aria-hidden className={s.phoneFloor} />
      <div data-block="hla25" aria-hidden className={s.phone}>
        <div data-block="hla27" className={s.phoneBezel}>
          <div data-block="hla28" className={s.phoneScreen} data-screen={shown}>
            <div data-block="hla29" className={s.phoneStatus}>
              <span data-block="hla30">{words.time}</span>
              <span data-block="hla31" className={s.phoneIsland} />
              <span data-block="hla32" className={s.phoneIcons}><Signal /><Wifi /><BatteryFull /></span>
            </div>
            <div data-block="hla33" className={s.phoneBar}>
              <span data-block="hla34" className={s.phoneRound}><X /></span>
              <span data-block="hla35" className={s.phoneTitle}><b>{bar.title}</b><small>{words.subtitle}</small></span>
              <span data-block="hla36" className={s.phoneRound}><Ellipsis /></span>
            </div>
            <div data-block="hla38" className={s.phoneShots}>
              {(Object.keys(SCREENS) as Screen[]).map((k) => (
                <Image key={k} src={SCREENS[k]} alt="" sizes="(min-width: 1280px) 27vw, 0px" className={s.phoneShot} data-on={k === shown ? "yes" : "no"} />
              ))}
            </div>
            <div data-block="hla37" className={s.phoneGlare} />
          </div>
        </div>
      </div>
    </div>
  )
}
