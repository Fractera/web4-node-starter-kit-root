// The words of the «follow us» strip, nine languages (Roma to the core, 2607; the gift 2611: one starter of the marketplace, the subscriber's choice, its author Fractera only).
export type FollowStrings = { hand: string; title: string; x: string; close: string; label: string }

const UI: Record<string, FollowStrings> = {
  en: { hand: "I have a gift for you!", title: "Follow our updates and pick one Fractera starter as a gift", x: "We’re on X", close: "Close", label: "Follow our updates" },
  ru: { hand: "У меня для вас подарок!", title: "Следите за обновлениями и выберите в подарок один стартер от Fractera", x: "Мы в X", close: "Закрыть", label: "Подписка на обновления" },
  de: { hand: "Ich habe ein Geschenk für dich!", title: "Folge unseren Neuigkeiten und such dir einen Starter von Fractera als Geschenk aus", x: "Wir auf X", close: "Schließen", label: "Neuigkeiten abonnieren" },
  es: { hand: "¡Tengo un regalo para ti!", title: "Sigue nuestras novedades y elige un starter de Fractera de regalo", x: "En X", close: "Cerrar", label: "Seguir las novedades" },
  fr: { hand: "J’ai un cadeau pour vous !", title: "Suivez nos nouveautés et choisissez un starter Fractera en cadeau", x: "Sur X", close: "Fermer", label: "Suivre les nouveautés" },
  it: { hand: "Ho un regalo per te!", title: "Segui le nostre novità e scegli uno starter di Fractera in regalo", x: "Siamo su X", close: "Chiudi", label: "Segui le novità" },
  pt: { hand: "Tenho um presente para você!", title: "Acompanhe as novidades e escolha um starter da Fractera de presente", x: "No X", close: "Fechar", label: "Acompanhar as novidades" },
  tr: { hand: "Size bir hediyem var!", title: "Yenilikleri takip edin, hediye olarak bir Fractera başlangıç paketi seçin", x: "X’teyiz", close: "Kapat", label: "Yenilikleri takip edin" },
  zh: { hand: "我有礼物送给你！", title: "关注我们的动态，任选一个 Fractera 启动包作为礼物", x: "关注 X", close: "关闭", label: "关注动态" },
}

export const followUi = (lang: string): FollowStrings => UI[lang] ?? UI.en
