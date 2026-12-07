// Слова самого верхнего меню — не подписи кнопок владельца, а служебные:
// «Меню» у бургера и aria-подписи ящиков.
//
// 🔒 82 ЯЗЫКА, И ЭТО НЕ ИЗБЫТОЧНОСТЬ (правило 4д). Меню — ПЕРЕИСПОЛЬЗУЕМАЯ часть
// продукта: она есть в каждом проекте и появится в любом языке, который владелец
// включит, в ту же минуту и без строчки кода. Придёт она туда по-английски —
// значит сломана сразу во всех новых языках. До этого здесь жили шесть языков
// прямо в компоненте, то есть на семьдесят шестом рынке бургер молча звался
// "Menu", а незрячий посетитель слышал английское «Open left menu».
//
// Подписи КНОПОК владельца сюда не относятся: они контент его сайта и идут по
// включённому набору `NEXT_PUBLIC_SUPPORTED_LANGUAGES` (`lib/menu/nav-config.ts`).

export type TopMenuUi = {
  /** Бургер на узком экране. */
  menu: string
  openLeft: string
  closeLeft: string
  openRight: string
  closeRight: string
  /** Зарезервированные кнопки верхнего меню без перехода (261-6). */
  /** 277: Store после Core, A2A после WEB4 — тоже без перехода. */
  store: string
  a2a: string
  nostr: string
  blog: string
  /** 553: первая вкладка шапки — каталог элементов узла. */
  allProjects: string
  nativeElements: string
  customElements: string
}

const UI: Record<string, TopMenuUi> = {
  en: { menu: 'Menu', allProjects: 'All projects', nativeElements: 'Native elements', customElements: 'Custom elements', store: 'Store', a2a: 'A2A', nostr: 'Nostr', blog: 'Blog', openLeft: 'Open left menu', closeLeft: 'Close left menu', openRight: 'Open right menu', closeRight: 'Close right menu' },
  ru: { menu: 'Меню', allProjects: 'Все проекты', nativeElements: 'Нативные элементы', customElements: 'Кастомные элементы', store: 'Store', a2a: 'A2A', nostr: 'Nostr', blog: 'Блог', openLeft: 'Открыть левое меню', closeLeft: 'Закрыть левое меню', openRight: 'Открыть правое меню', closeRight: 'Закрыть правое меню' },
  de: { menu: 'Menü', allProjects: 'Alle Projekte', nativeElements: 'Native Elemente', customElements: 'Eigene Elemente', store: 'Store', a2a: 'A2A', nostr: 'Nostr', blog: 'Blog', openLeft: 'Linkes Menü öffnen', closeLeft: 'Linkes Menü schließen', openRight: 'Rechtes Menü öffnen', closeRight: 'Rechtes Menü schließen' },
  es: { menu: 'Menú', allProjects: 'Todos los proyectos', nativeElements: 'Elementos nativos', customElements: 'Elementos propios', store: 'Store', a2a: 'A2A', nostr: 'Nostr', blog: 'Blog', openLeft: 'Abrir menú izquierdo', closeLeft: 'Cerrar menú izquierdo', openRight: 'Abrir menú derecho', closeRight: 'Cerrar menú derecho' },
  fr: { menu: 'Menu', allProjects: 'Tous les projets', nativeElements: 'Éléments natifs', customElements: 'Éléments personnalisés', store: 'Store', a2a: 'A2A', nostr: 'Nostr', blog: 'Blog', openLeft: 'Ouvrir le menu de gauche', closeLeft: 'Fermer le menu de gauche', openRight: 'Ouvrir le menu de droite', closeRight: 'Fermer le menu de droite' },
  it: { menu: 'Menu', allProjects: 'Tutti i progetti', nativeElements: 'Elementi nativi', customElements: 'Elementi personalizzati', store: 'Store', a2a: 'A2A', nostr: 'Nostr', blog: 'Blog', openLeft: 'Apri il menu a sinistra', closeLeft: 'Chiudi il menu a sinistra', openRight: 'Apri il menu a destra', closeRight: 'Chiudi il menu a destra' },
  nl: { menu: 'Menu', allProjects: 'Alle projecten', nativeElements: 'Native elementen', customElements: 'Eigen elementen', store: 'Store', a2a: 'A2A', nostr: 'Nostr', blog: 'Blog', openLeft: 'Linkermenu openen', closeLeft: 'Linkermenu sluiten', openRight: 'Rechtermenu openen', closeRight: 'Rechtermenu sluiten' },
  pl: { menu: 'Menu', allProjects: 'Wszystkie projekty', nativeElements: 'Elementy natywne', customElements: 'Elementy własne', store: 'Store', a2a: 'A2A', nostr: 'Nostr', blog: 'Blog', openLeft: 'Otwórz lewe menu', closeLeft: 'Zamknij lewe menu', openRight: 'Otwórz prawe menu', closeRight: 'Zamknij prawe menu' },
  pt: { menu: 'Menu', allProjects: 'Todos os projetos', nativeElements: 'Elementos nativos', customElements: 'Elementos próprios', store: 'Store', a2a: 'A2A', nostr: 'Nostr', blog: 'Blog', openLeft: 'Abrir menu esquerdo', closeLeft: 'Fechar menu esquerdo', openRight: 'Abrir menu direito', closeRight: 'Fechar menu direito' },
  tr: { menu: 'Menü', allProjects: 'Tüm projeler', nativeElements: 'Yerel öğeler', customElements: 'Özel öğeler', store: 'Store', a2a: 'A2A', nostr: 'Nostr', blog: 'Blog', openLeft: 'Sol menüyü aç', closeLeft: 'Sol menüyü kapat', openRight: 'Sağ menüyü aç', closeRight: 'Sağ menüyü kapat' },
}

export function topMenuUi(lang: string): TopMenuUi {
  return UI[lang] ?? UI[lang.slice(0, 2)] ?? UI.en
}
