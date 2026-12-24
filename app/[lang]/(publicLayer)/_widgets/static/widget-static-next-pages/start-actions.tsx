// @local — «Start» on every document of this site, the pages of the starters and of the architecture (Roma to the core, Telegram 1994, 2026-12-24: «кнопка старт должна существовать на всех страницах»):
// the button that opens the install window of the home, and the repository beside it. Under the title, and once more at the foot with one line.
import { Github } from "lucide-react"
import { appDialogUi } from "@/components/dialog/app-dialog.i18n"
import { buttonVariants } from "@/components/ui/button"
import { P } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { GetFractera } from "../widget-static-fractera-home/get-fractera.client"
import { installWords } from "../widget-static-fractera-home/words"

const WORDS = {
  en: { start: "Start free", code: "Code on GitHub", line: "One installation brings the core, your Personal HQ and eleven services to your computer or server." },
  ru: { start: "Начать бесплатно", code: "Код на GitHub", line: "Одна установка приводит ядро, Личный Штаб и одиннадцать сервисов на ваш компьютер или сервер." },
}

export function StartActions({ lang, repo, foot = false }: { lang: string; repo: string; foot?: boolean }) {
  const w = lang === "ru" ? WORDS.ru : WORDS.en
  const buttons = (
    <div data-block="sa001" className="flex flex-wrap gap-3">
      <GetFractera label={w.start} words={installWords(lang)} ui={appDialogUi(lang)} look={cn(buttonVariants({ size: "lg" }), "h-12 px-6 text-base")} />
      <a data-block="sa002" href={repo} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 px-6 text-base")}><Github aria-hidden />{w.code}</a>
    </div>
  )
  return foot ? <div data-block="sa003" className="mt-10 flex flex-col gap-5 border-t border-border pt-8"><P data-block="sa004">{w.line}</P>{buttons}</div> : buttons
}
