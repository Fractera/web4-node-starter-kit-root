// @local — «No Telegram?» on the page «Launch» (Roma to the core, 2235): the codes for a phone's camera on a computer, plain store links on a phone, and the way for the one who stays in the browser.
import { appDialogUi } from "@/components/dialog/app-dialog.i18n"
import { buttonVariants } from "@/components/ui/button"
import { H3 } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { QrCode } from "../widget-static-fractera-projects/qr-code"
import { StepWindow } from "./step-window.client"
import { launchWords } from "./words"
import s from "./launch.module.css"

const out = { target: "_blank", rel: "noopener noreferrer" }

export function TelegramHelp({ lang }: { lang: string }) {
  const { telegram: t } = launchWords(lang)
  return (
    <StepWindow button={t.button} label={`${t.button} ${t.title}`} title={t.title} description={t.text} ui={appDialogUi(lang)}>
      <div data-block="lc150" className={s.help}>
        <div data-block="lc151">
          <H3 data-block="lc152" className={s.helpName}>{t.phone}</H3>
          <p data-block="lc153" className={s.scan}>{t.scan}</p>
          <div data-block="lc154" className={s.codes}>
            {t.stores.map(([name, href]) => <div data-block="lc155" key={href}><span data-block="lc156" className={s.code}><QrCode text={href} label={`QR: ${name}`} size={148} /></span><a data-block="lc157" href={href} {...out} className={cn(buttonVariants({ variant: "outline" }), s.helpLink)}>{name}</a></div>)}
          </div>
        </div>
        <div data-block="lc158">
          <H3 data-block="lc159" className={s.helpName}>{t.desk}</H3>
          <p data-block="lc160">{t.deskText}</p>
          <div data-block="lc161" className={s.desks}>{t.desks.map(([name, href], i) => <a data-block="lc162" key={href} href={href} {...out} className={cn(buttonVariants({ variant: i ? "outline" : "default" }), s.helpLink)}>{name}</a>)}</div>
        </div>
        <p data-block="lc163" className={s.helpNote}>{t.note}</p>
      </div>
    </StepWindow>
  )
}
