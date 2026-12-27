"use client"
// @local — the key «I want to be a partner» and its window (Roma to the core, 2607): what to write and the door to the chat.
import { useState } from "react"
import { Handshake, Send } from "lucide-react"
import { AppDialog } from "@/components/dialog/app-dialog.client"
import type { AppDialogUi } from "@/components/dialog/app-dialog.i18n"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import home from "../widget-static-fractera-home/home.module.css"
import s from "./partners.module.css"

type Props = { label: string; chat: string; words: { title: string; text: string; listTitle: string; list: string[]; go: string }; ui: AppDialogUi }

export function PartnerAsk({ label, chat, words: w, ui }: Props) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button data-block="pn070" type="button" variant="bare" size="bare" className={cn(home.btn, home.btnP)} onClick={() => setOpen(true)}><Handshake aria-hidden />{label}</Button>
      <AppDialog open={open} onOpenChange={setOpen} title={w.title} description={w.text} ui={ui}
        footer={<a data-block="pn071" href={chat} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), s.go)}><Send aria-hidden />{w.go}</a>}>
        <p data-block="pn072" className={s.listTitle}>{w.listTitle}</p>
        <ul data-block="pn073" className={s.list}>{w.list.map((x) => <li data-block="pn074" key={x}>{x}</li>)}</ul>
      </AppDialog>
    </>
  )
}
