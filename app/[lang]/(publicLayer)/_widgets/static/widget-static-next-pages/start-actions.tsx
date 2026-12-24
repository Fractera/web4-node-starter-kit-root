// @local — «Start» on every document of this site, the pages of the starters and of the architecture (Roma to the core, Telegram 1994, 2026-12-24: «кнопка старт должна существовать на всех страницах»):
// the button that opens the install window of the home, and the repository beside it. Under the title, and once more at the foot with one line.
import { Github } from "lucide-react"
import { appDialogUi } from "@/components/dialog/app-dialog.i18n"
import { buttonVariants } from "@/components/ui/button"
import { P } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { GetFractera } from "../widget-static-fractera-home/get-fractera.client"
import { installWords } from "../widget-static-fractera-home/words"

const WORDS: Record<string, { start: string; code: string; line: string }> = {
  en: { start: "Start free", code: "Code on GitHub", line: "One installation brings the core, your Personal HQ and eleven services to your computer or server." },
  ru: { start: "Начать бесплатно", code: "Код на GitHub", line: "Одна установка приводит ядро, Личный Штаб и одиннадцать сервисов на ваш компьютер или сервер." },
  de: { start: "Kostenlos starten", code: "Code auf GitHub", line: "Eine Installation bringt den Kern, deine Persönliche Zentrale und elf Dienste auf deinen Computer oder Server." },
  es: { start: "Empezar gratis", code: "Código en GitHub", line: "Una instalación lleva el núcleo, tu Centro personal y once servicios a tu ordenador o servidor." },
  fr: { start: "Commencer gratuitement", code: "Code sur GitHub", line: "Une installation apporte le noyau, votre QG personnel et onze services sur votre ordinateur ou votre serveur." },
  it: { start: "Inizia gratis", code: "Codice su GitHub", line: "Un’installazione porta il nucleo, il tuo Quartier generale e undici servizi sul tuo computer o server." },
  pt: { start: "Começar grátis", code: "Código no GitHub", line: "Uma instalação leva o núcleo, o seu QG pessoal e onze serviços para o seu computador ou servidor." },
  tr: { start: "Ücretsiz başlayın", code: "GitHub’daki kod", line: "Tek kurulum çekirdeği, Kişisel Karargâhınızı ve on bir servisi bilgisayarınıza ya da sunucunuza getirir." },
  zh: { start: "免费开始", code: "GitHub 上的代码", line: "一次安装，就把核心、你的个人总部和十一个服务带到你的电脑或服务器上。" },
}

export function StartActions({ lang, repo, foot = false }: { lang: string; repo: string; foot?: boolean }) {
  const w = WORDS[lang] ?? WORDS.en
  const buttons = (
    <div data-block="sa001" className="flex flex-wrap gap-3">
      <GetFractera label={w.start} words={installWords(lang)} ui={appDialogUi(lang)} look={cn(buttonVariants({ size: "lg" }), "h-12 px-6 text-base")} />
      <a data-block="sa002" href={repo} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 px-6 text-base")}><Github aria-hidden />{w.code}</a>
    </div>
  )
  return foot ? <div data-block="sa003" className="mt-10 flex flex-col gap-5 border-t border-border pt-8"><P data-block="sa004">{w.line}</P>{buttons}</div> : buttons
}
