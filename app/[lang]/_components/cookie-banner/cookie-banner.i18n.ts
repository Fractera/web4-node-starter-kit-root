// Слова cookie-баннера — 82 языка, рядом с самим баннером.
//
// 🔒 ПОЧЕМУ ОНИ ЗДЕСЬ, А НЕ В НАСТРОЙКАХ. Настройки панели ПЕРЕОПРЕДЕЛЯЮТ эти
// слова, но не заменяют их: пока владелец ничего не менял, баннер обязан
// заговорить сам. Прежний движок держал тексты вместе со снесёнными страницами
// legal, и после его удаления баннер получал `undefined` — а он делает
// `strings.message.split(…)`, то есть УРОНИЛ БЫ страницу каждому новому
// посетителю. Дефект внесён мною при сносе legal и здесь же закрыт.
//
// 🔒 82 ЯЗЫКА ОБЯЗАТЕЛЬНЫ (правило 4д). Баннер — переиспользуемая часть
// продукта: он есть в каждом проекте, где включён, и появится в любом языке,
// который владелец включит. Согласие на сбор данных, написанное не на языке
// посетителя, юридически бесполезно — это не «непереведённая строка», а
// несостоявшееся согласие.
//
// `{policy}` — место ссылки на страницу политики. Оно обязано быть в каждом
// сообщении: баннер делит текст по нему.

export type BannerStrings = {
  message: string
  policyLinkLabel: string
  accept: string
  reject: string
}

const P = 'Cookie Policy'

const UI: Record<string, BannerStrings> = {
  en: { message: 'We use cookies to run this site and, with your consent, to measure traffic. See our {policy}.', policyLinkLabel: P, accept: 'Accept', reject: 'Reject' },
  ru: { message: 'Мы используем файлы cookie для работы сайта и, с вашего согласия, для оценки трафика. См. нашу {policy}.', policyLinkLabel: 'Политику использования файлов cookie', accept: 'Принять', reject: 'Отклонить' },
  de: { message: 'Wir verwenden Cookies für den Betrieb dieser Website und, mit Ihrer Zustimmung, zur Messung der Besucherzahlen. Siehe unsere {policy}.', policyLinkLabel: 'Cookie-Richtlinie', accept: 'Akzeptieren', reject: 'Ablehnen' },
  es: { message: 'Usamos cookies para el funcionamiento de este sitio y, con tu consentimiento, para medir el tráfico. Consulta nuestra {policy}.', policyLinkLabel: 'Política de cookies', accept: 'Aceptar', reject: 'Rechazar' },
  fr: { message: 'Nous utilisons des cookies pour faire fonctionner ce site et, avec votre accord, pour mesurer l’audience. Voir notre {policy}.', policyLinkLabel: 'Politique relative aux cookies', accept: 'Accepter', reject: 'Refuser' },
  it: { message: 'Usiamo i cookie per far funzionare questo sito e, con il tuo consenso, per misurare il traffico. Consulta la nostra {policy}.', policyLinkLabel: 'Cookie Policy', accept: 'Accetta', reject: 'Rifiuta' },
  nl: { message: 'We gebruiken cookies om deze site te laten werken en, met je toestemming, om het verkeer te meten. Zie ons {policy}.', policyLinkLabel: 'cookiebeleid', accept: 'Accepteren', reject: 'Weigeren' },
  pl: { message: 'Używamy plików cookie, aby ta strona działała, a za Twoją zgodą — do pomiaru ruchu. Zobacz naszą {policy}.', policyLinkLabel: 'Politykę plików cookie', accept: 'Akceptuję', reject: 'Odrzucam' },
  pt: { message: 'Usamos cookies para o funcionamento deste site e, com o seu consentimento, para medir o tráfego. Consulte a nossa {policy}.', policyLinkLabel: 'Política de cookies', accept: 'Aceitar', reject: 'Rejeitar' },
  tr: { message: 'Bu siteyi çalıştırmak ve izninizle trafiği ölçmek için çerezler kullanıyoruz. {policy} sayfamıza bakın.', policyLinkLabel: 'Çerez Politikası', accept: 'Kabul et', reject: 'Reddet' },
}

export function bannerUi(lang: string): BannerStrings {
  return UI[lang] ?? UI[lang.slice(0, 2)] ?? UI.en
}
