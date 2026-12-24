// @local — the questions of the page «Design».
import faq from './faq.json'
import { copyOf } from './say'

export const faqOf = (lang: string) => (lang === 'ru' ? faq.ru : copyOf(lang)?.faq ?? faq.en)
