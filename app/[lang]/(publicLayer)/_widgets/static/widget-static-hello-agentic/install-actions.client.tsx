"use client"
// @local — the install actions of the home's first screen (Roma, Telegram 86, 88): «Mobile», «Desktop» and the GitHub icon, one route's widget
import { Fragment, useState } from "react"
import { Github, Send } from "lucide-react"
import { AppDialog } from "@/components/dialog/app-dialog.client"
import type { AppDialogUi } from "@/components/dialog/app-dialog.i18n"
import { Button, buttonVariants } from "@/components/ui/button"
import { P } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import type { HelloCtaWords } from "./words"
import s from "./hello.module.css"

// Roma, Telegram 86: «в обоих случаях открывай модальные окно в случае для установки через Telegram показывает скриншот в случае
// установки через веб красиво рисуй в модальном окне тот же самый текст включая скролл … последовательность шагов виде красивых кружков
// с цифрами»; 88: «три кнопки: Mobile, Desktop, иконкой GitHub»; 103: the QR code moved from the page into the Mobile window. Both windows are the project's one AppDialog (its body scrolls).
const REPO = "https://github.com/Fractera/web4-node-starter-kit"
const URL_RE = /(https?:\/\/[^\s,]+[^\s,.;:)])/g

/** A step's words with every full address turned into a link that shows it without `https://`. */
function Linked({ text }: { text: string }) {
  const parts = text.split(URL_RE)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <a data-block="hla53" key={i} href={part} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4 break-all">
            {part.replace(/^https?:\/\//, "")}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}

type Open = "" | "mobile" | "desktop"

export function InstallActions({ words, ui, qr }: { words: HelloCtaWords; ui: AppDialogUi; qr: string }) {
  const [open, setOpen] = useState<Open>("")
  const close = (o: boolean) => { if (!o) setOpen("") }
  return (
    <div data-block="hla46" className={cn("flex flex-nowrap items-center justify-center gap-3", s.installActions)}>
      <Button data-block="hla47" type="button" size="lg" className={s.installButton} onClick={() => setOpen("mobile")}>
        {words.telegram}
      </Button>
      <Button data-block="hla48" type="button" size="lg" variant="outline" className={s.installButton} onClick={() => setOpen("desktop")}>
        {words.pc}
      </Button>
      <a
        data-block="hla49"
        href={REPO}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={words.github}
        className={cn(buttonVariants({ variant: "outline", size: "icon-lg" }), s.installIcon)}
      >
        <Github aria-hidden />
      </a>

      <AppDialog
        open={open === "mobile"}
        onOpenChange={close}
        title={words.telegramTitle}
        description={words.telegramText}
        ui={ui}
        size="md"
        footer={
          words.href ? (
            <a data-block="hla50" href={words.href} target="_blank" rel="noopener noreferrer" className={buttonVariants({ size: "lg" })}>
              <Send aria-hidden />
              {words.openChannel}
            </a>
          ) : undefined
        }
      >
        {/* Roma, Telegram 103: «в модальном окне показываешь QR-код и короткую инструкцию как попасть в Telegram канал» — the code of the
            channel (drawn on the server), its instruction is the window's description */}
        {qr ? <span data-block="hla51" role="img" aria-label={words.qrAlt} className={s.qrCode} dangerouslySetInnerHTML={{ __html: qr }} /> : null}
      </AppDialog>

      <AppDialog open={open === "desktop"} onOpenChange={close} title={words.pcTitle} description={words.pcText} ui={ui} size="lg">
        <ol data-block="hla52" className={s.steps}>
          {words.steps.map((step, i) => (
            <li data-block="hla54" key={i} className={s.step}>
              <span data-block="hla55" aria-hidden className={s.stepMark}>{i + 1}</span>
              <P data-block="hla56" className="m-0 pt-1 text-pretty"><Linked text={step} /></P>
            </li>
          ))}
        </ol>
      </AppDialog>
    </div>
  )
}
