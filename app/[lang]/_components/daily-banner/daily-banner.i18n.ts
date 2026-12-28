// The words of the strip «a new template every day», nine languages (Roma to the core, Telegram 2885, 2899, 2026-12-28).
export type DailyStrings = { hand: string; title: string; text: string; go: string; close: string; label: string }

const UI: Record<string, DailyStrings> = {
  ru: { hand: "С 2027 года каждый день новый шаблон", title: "До трёх шаблонов в месяц бесплатно с «Личным Штабом» за 19 $", text: "Нужен свой? Напишите нам в Telegram, и мы бесплатно разработаем шаблон под вашу задачу.", go: "Заказать шаблон", close: "Закрыть", label: "Новый шаблон каждый день" },
  en: { hand: "From 2027, a new starter every day", title: "Up to three starters a month free with the Personal HQ for $19", text: "Need one of your own? Write to us on Telegram, and we’ll build a starter for your task free of charge.", go: "Order a starter", close: "Close", label: "A new starter every day" },
  de: { hand: "Ab 2027 jeden Tag ein neuer Starter", title: "Bis zu drei Starter im Monat gratis mit der Persönlichen Zentrale für 19 $", text: "Brauchst du einen eigenen? Schreib uns in Telegram, und wir entwickeln kostenlos einen Starter für deine Aufgabe.", go: "Starter bestellen", close: "Schließen", label: "Jeden Tag ein neuer Starter" },
  es: { hand: "Desde 2027, un starter nuevo cada día", title: "Hasta tres starters gratis al mes con el Centro personal por 19 $", text: "¿Necesitas uno a tu medida? Escríbenos en Telegram y crearemos gratis un starter para tu tarea.", go: "Pedir un starter", close: "Cerrar", label: "Un starter nuevo cada día" },
  fr: { hand: "Dès 2027, un nouveau starter chaque jour", title: "Jusqu’à trois starters offerts par mois avec le QG personnel à 19 $", text: "Il vous en faut un à vous ? Écrivez-nous sur Telegram, et nous créerons gratuitement un starter pour votre besoin.", go: "Commander un starter", close: "Fermer", label: "Un nouveau starter chaque jour" },
  it: { hand: "Dal 2027 uno starter nuovo ogni giorno", title: "Fino a tre starter gratis al mese con il Quartier generale a 19 $", text: "Te ne serve uno su misura? Scrivici su Telegram e svilupperemo gratis uno starter per il tuo compito.", go: "Ordina uno starter", close: "Chiudi", label: "Uno starter nuovo ogni giorno" },
  pt: { hand: "A partir de 2027, um starter novo por dia", title: "Até três starters grátis por mês com o QG pessoal por 19 $", text: "Precisa de um só seu? Escreva para nós no Telegram e criaremos de graça um starter para a sua tarefa.", go: "Pedir um starter", close: "Fechar", label: "Um starter novo por dia" },
  tr: { hand: "2027’den itibaren her gün yeni bir paket", title: "$19’lık Kişisel Karargâh ile ayda üç başlangıç paketine kadar ücretsiz", text: "Size özel bir paket mi gerekiyor? Telegram’dan yazın, işiniz için ücretsiz bir başlangıç paketi geliştirelim.", go: "Paket iste", close: "Kapat", label: "Her gün yeni bir başlangıç paketi" },
  zh: { hand: "2027 年起，每天一个新启动包", title: "开通 19 美元的个人总部，每月最多免费领取三个启动包", text: "需要专属的？在 Telegram 上写信给我们，我们免费为你的任务开发一个启动包。", go: "定制启动包", close: "关闭", label: "每天一个新启动包" },
}

export const dailyUi = (lang: string): DailyStrings => UI[lang] ?? UI.en
