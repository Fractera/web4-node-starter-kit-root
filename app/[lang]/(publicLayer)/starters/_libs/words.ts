// The starters' words (root step 1-4) — the chrome of the lists and of a starter's page; the starters' own texts come from the store.
export type StartersWords = {
  title: string
  description: string
  sectionDescription: string
  crumb: string
  all: string
  sections: string
  page: string
  prev: string
  next: string
  price: string
  free: string
  gives: string
  install: string
  installDefault: string
  marketplace: string
  listed: string
  empty: string
  back: string
}

const WORDS: Record<string, StartersWords> = {
  en: {
    title: 'Starters',
    description: 'Ready starters for your Fractera node: whole elements with their own agent, installed in one step from your node’s Marketplace. Newest first.',
    sectionDescription: 'Ready Fractera starters in the section «{section}», newest first. Each one installs from your node’s Marketplace.',
    crumb: 'Starters',
    all: 'All starters',
    sections: 'Sections',
    page: 'page {n}',
    prev: 'Previous',
    next: 'Next',
    price: 'Price',
    free: 'Free',
    gives: 'What it gives',
    install: 'How to install',
    installDefault: 'Open your Fractera node → Marketplace, find this starter and install it. The store sells only to signed Fractera nodes.',
    marketplace: 'Install from your Fractera node → Marketplace',
    listed: 'Listed',
    empty: 'No starters here yet.',
    back: 'All starters',
  },
  ru: {
    title: 'Стартеры',
    description: 'Готовые стартеры для вашего узла Fractera: целые элементы со своим агентом, ставятся в один шаг из «Маркетплейса» вашего узла. Новые сверху.',
    sectionDescription: 'Готовые стартеры Fractera в разделе «{section}», новые сверху. Каждый ставится из «Маркетплейса» вашего узла.',
    crumb: 'Стартеры',
    all: 'Все стартеры',
    sections: 'Разделы',
    page: 'страница {n}',
    prev: 'Назад',
    next: 'Дальше',
    price: 'Цена',
    free: 'Бесплатно',
    gives: 'Что даёт',
    install: 'Как установить',
    installDefault: 'Откройте свой узел Fractera → «Маркетплейс», найдите этот стартер и установите его. Магазин продаёт только подписанным узлам Fractera.',
    marketplace: 'Установить из своего узла Fractera → «Маркетплейс»',
    listed: 'В каталоге с',
    empty: 'Здесь пока нет стартеров.',
    back: 'Все стартеры',
  },
}

export const startersWords = (lang: string): StartersWords => WORDS[lang] ?? WORDS.en
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''))
