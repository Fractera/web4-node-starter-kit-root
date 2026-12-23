"use client"
// @local — «Get Fractera free» of the home (Roma, Telegram 1078): one button that opens the install window the first screen had (Roma 86:
// the steps as round numbers, the GitHub link), in the project's one AppDialog. Never a link to a Telegram channel or group.
import { Fragment, useState } from "react"
import { Github } from "lucide-react"
import { AppDialog } from "@/components/dialog/app-dialog.client"
import type { AppDialogUi } from "@/components/dialog/app-dialog.i18n"
import { Button, buttonVariants } from "@/components/ui/button"
import { P } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import type { InstallWords } from "./words"
import s from "./home.module.css"

const REPO = "https://github.com/Fractera/web4-node-starter-kit"
const URL_RE = /(https?:\/\/[^\s,]+[^\s,.;:)])/g

/** A step's words with every full address turned into a link that shows it without `https://`. */
function Linked({ text }: { text: string }) {
  return (
    <>
      {text.split(URL_RE).map((part, i) =>
        i % 2 === 1 ? (
          <a data-block="hm053" key={i} href={part} target="_blank" rel="noopener noreferrer" className={s.stepLink}>{part.replace(/^https?:\/\//, "")}</a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}

/** `look` — the classes of a screen that draws its buttons in its own way, in place of the home's red one. */
export function GetFractera({ label, words, ui, className, look }: { label: string; words: InstallWords; ui: AppDialogUi; className?: string; look?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button data-block="hm050" type="button" variant="bare" size="bare" className={look ?? cn(s.btn, s.btnP, className)} onClick={() => setOpen(true)}>
        {label}
      </Button>
      <AppDialog
        open={open}
        onOpenChange={setOpen}
        title={words.pcTitle}
        description={words.pcText}
        ui={ui}
        size="lg"
        footer={
          <a data-block="hm051" href={REPO} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline", size: "lg" })}>
            <Github aria-hidden />
            {words.github}
          </a>
        }
      >
        <ol data-block="hm052" className={s.steps}>
          {words.steps.map((step, i) => (
            <li data-block="hm054" key={i} className={s.step}>
              <span data-block="hm055" aria-hidden className={s.stepMark}>{i + 1}</span>
              <P data-block="hm056" className={s.stepText}><Linked text={step} /></P>
            </li>
          ))}
        </ol>
      </AppDialog>
    </>
  )
}
