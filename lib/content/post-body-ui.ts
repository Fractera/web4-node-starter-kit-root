// СЛОВА МЕХАНИЗМА СТРАНИЦЫ (314-2): то, что печатает фабрика, а не автор страницы. Слова старого каталога (кнопки
// документации, меню рабочего экрана, заглушка карусели) ушли вместе с `sections/`.
export type PostBodyUi = {
  /** Заголовок раздела вопросов — секция `section-faq`. */
  faqTitle: string
}

const UI: Record<string, PostBodyUi> = {
  en: { faqTitle: 'Frequently asked questions' },
  ru: { faqTitle: 'Частые вопросы' },
  de: { faqTitle: 'Häufig gestellte Fragen' },
  es: { faqTitle: 'Preguntas frecuentes' },
  fr: { faqTitle: 'Questions fréquentes' },
  it: { faqTitle: 'Domande frequenti' },
  nl: { faqTitle: 'Veelgestelde vragen' },
  pl: { faqTitle: 'Najczęściej zadawane pytania' },
  pt: { faqTitle: 'Perguntas frequentes' },
  tr: { faqTitle: 'Sıkça sorulan sorular' },
}

export function getPostBodyUi(lang: string): PostBodyUi {
  return UI[lang] ?? UI.en
}
