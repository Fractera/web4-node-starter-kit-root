// @local — the questions of the page «Design», in its two languages.
import faq from './faq.json'

export const faqOf = (lang: 'en' | 'ru') => faq[lang]
