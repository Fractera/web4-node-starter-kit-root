"use client"
// @local — the window of a step on the page «Launch» (Roma to the core, 2235): a button under the step opens it in the middle of the screen; with a picture it has a control for the full width. One AppDialog.
import { useState, type ReactNode } from "react"
import { Maximize2, Minimize2, Play, Smartphone } from "lucide-react"
import { AppDialog } from "@/components/dialog/app-dialog.client"
import type { AppDialogUi } from "@/components/dialog/app-dialog.i18n"
import { Button } from "@/components/ui/button"
import s from "./launch.module.css"

type Props = { button: string; label: string; title: string; description: string; ui: AppDialogUi; wide?: string; narrow?: string; picture?: ReactNode; children: ReactNode }

export function StepWindow({ button, label, title, description, ui, wide, narrow, picture, children }: Props) {
  const [open, setOpen] = useState(false), [full, setFull] = useState(false)
  const change = (o: boolean) => { setOpen(o); if (!o) setFull(false) }
  const Icon = picture ? Play : Smartphone, Size = full ? Minimize2 : Maximize2
  return (
    <>
      <Button data-block="lc147" type="button" variant="bare" size="bare" className={s.windowButton} aria-label={label} onClick={() => setOpen(true)}><Icon aria-hidden />{button}</Button>
      <AppDialog open={open} onOpenChange={change} title={title} description={description} ui={ui} size={full ? "full" : "xl"}>
        {picture ? (
          <div data-block="lc148" className={s.stage} data-full={full || undefined}>
            {picture}
            <Button data-block="lc149" type="button" size="sm" variant="secondary" className={s.expand} aria-pressed={full} onClick={() => setFull(!full)}><Size aria-hidden />{full ? narrow : wide}</Button>
          </div>
        ) : null}
        {children}
      </AppDialog>
    </>
  )
}
