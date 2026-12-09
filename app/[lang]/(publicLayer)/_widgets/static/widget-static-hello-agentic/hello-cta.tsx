// @local — the first screen's actions on the Fractera site (root step 1-2): Mobile, Desktop and GitHub; the channel's QR code inside Mobile
import QRCode from "qrcode"
import { P } from "@/components/ui/typography"
import { appDialogUi } from "@/components/dialog/app-dialog.i18n"
import { InstallActions } from "./install-actions.client"
import type { HelloCtaWords } from "./words"

// Ported from the custom template (915-7). Root 1-6 (Roma, Telegram 1172): the buttons were visible and did nothing.
// 2026-12-08 (Roma, Telegram 1394): `hello.cta.href` of each `_data/<lang>.json` is the page language's Telegram channel.
// Roma, Telegram 86 (2026-12-09): «слева от этой кнопки нарисуем QR-код под ним напишем через Telegram … две кнопки: слева установить
// через Telegram справа установить через pc в обоих случаях открывай модальные окно»; 88: «три кнопки: Mobile, Desktop, иконкой GitHub»; 91: «посмотреть готовые
// стартеры вообще убирай». The QR code of `href` is drawn here, on the
// server, as an inline SVG — the page stays static and the code is there without JavaScript; dark on white whatever the theme, because a
// camera reads a code by its contrast (a picture of a thing, like the phone). Without JavaScript the windows cannot open: the QR code
// and its caption were a link to the channel. Roma, Telegram 103: «Не должно быть QR-кода … QR-код должен быть изнутри» — the code is
// drawn here still, and shown only inside the Mobile window; the row is the same on every width.
export async function HelloCta({ lang, words }: { lang: string; words: HelloCtaWords }) {
  const qr = words.href
    ? await QRCode.toString(words.href, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#020834ff", light: "#ffffffff" } })
    : ""
  return (
    <>
      <div data-block="hla42" className="flex w-full justify-center">
        <InstallActions words={words} ui={appDialogUi(lang)} qr={qr} />
      </div>
      <P data-block="hla12" className="m-0 text-center text-sm opacity-60">{words.hint}</P>
    </>
  )
}
