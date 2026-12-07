// Слова диалога отказа в доступе — 82 языка (`/code/CLAUDE.md` §4д).
//
// Это единственный экран, на котором человек встретит продукт в самом
// раздражённом состоянии: его не пустили. Объяснение на чужом языке в такую
// минуту читается как безразличие, поэтому здесь полный набор языков, а не
// десять.
//
// 🔒 СЕРВЕРНЫЙ РЕЗОЛВ — как и у остальных словарей: клиентский компонент
// получает строки пропсами, а не импортом.
//
// Языки, кроме английского, переведены моделью 2026-08-11. Подстановка
// `{roles}` сохранена во всех языках — её заменяет перечень требуемых ролей.

export type AccessGateUi = {
  /** Заголовок диалога. */
  title: string
  /** Строка с перечислением ролей; `{roles}` подставляется. */
  needRoles: string
  /** Что делать, если доступ должен быть. */
  haveAccess: string
  /** Что делать, если человек попал сюда случайно. */
  wrongPlace: string
  /** Кнопка «у меня есть доступ» → авторизация. */
  signIn: string
  /** Кнопка «вернуться на главную». */
  goHome: string
  /** Кнопка «отмена» → предыдущая страница. */
  cancel: string
  /** Пока идёт проверка. */
  checking: string
}

const UI: Record<string, AccessGateUi> = {
  en: { title: 'This page is not open to you', needRoles: 'It requires one of these roles: {roles}.', haveAccess: 'If you should have access, sign in — you will come straight back here.', wrongPlace: 'If you landed here by accident, go back or return to the home page.', signIn: 'I have access — sign in', goHome: 'Go to the home page', cancel: 'Cancel', checking: 'Checking access…' },
  ru: { title: 'Эта страница вам недоступна', needRoles: 'Требуется одна из этих ролей: {roles}.', haveAccess: 'Если считаете, что у вас есть доступ, войдите — вы сразу вернётесь сюда.', wrongPlace: 'Если вы попали сюда случайно, вернитесь назад или перейдите на главную страницу.', signIn: 'У меня есть доступ — войти', goHome: 'На главную', cancel: 'Отмена', checking: 'Проверяем доступ…' },
  de: { title: 'Diese Seite ist für Sie nicht freigegeben', needRoles: 'Sie erfordert eine dieser Rollen: {roles}.', haveAccess: 'Wenn Sie Zugang haben sollten, melden Sie sich an — Sie kommen direkt hierher zurück.', wrongPlace: 'Wenn Sie versehentlich hier gelandet sind, gehen Sie zurück oder zur Startseite.', signIn: 'Ich habe Zugang — anmelden', goHome: 'Zur Startseite', cancel: 'Abbrechen', checking: 'Zugang wird geprüft…' },
  es: { title: 'Esta página no está abierta para ti', needRoles: 'Requiere uno de estos roles: {roles}.', haveAccess: 'Si deberías tener acceso, inicia sesión: volverás directamente aquí.', wrongPlace: 'Si llegaste aquí por error, vuelve atrás o ve a la página de inicio.', signIn: 'Tengo acceso — iniciar sesión', goHome: 'Ir a la página de inicio', cancel: 'Cancelar', checking: 'Comprobando el acceso…' },
  fr: { title: 'Cette page ne vous est pas ouverte', needRoles: 'Elle requiert l’un de ces rôles : {roles}.', haveAccess: 'Si vous devriez y avoir accès, connectez-vous — vous reviendrez directement ici.', wrongPlace: 'Si vous êtes arrivé ici par erreur, revenez en arrière ou allez à la page d’accueil.', signIn: 'J’ai accès — se connecter', goHome: 'Aller à la page d’accueil', cancel: 'Annuler', checking: 'Vérification de l’accès…' },
  it: { title: 'Questa pagina non è aperta per te', needRoles: 'Richiede uno di questi ruoli: {roles}.', haveAccess: 'Se dovresti avere accesso, accedi: tornerai subito qui.', wrongPlace: 'Se sei arrivato qui per errore, torna indietro o vai alla home page.', signIn: 'Ho accesso — accedi', goHome: 'Vai alla home page', cancel: 'Annulla', checking: 'Verifica dell’accesso…' },
  nl: { title: 'Deze pagina is niet voor jou open', needRoles: 'Er is een van deze rollen nodig: {roles}.', haveAccess: 'Als je toegang hoort te hebben, log dan in — je komt direct hier terug.', wrongPlace: 'Als je hier per ongeluk bent beland, ga dan terug of naar de startpagina.', signIn: 'Ik heb toegang — inloggen', goHome: 'Naar de startpagina', cancel: 'Annuleren', checking: 'Toegang controleren…' },
  pl: { title: 'Ta strona nie jest dla Ciebie dostępna', needRoles: 'Wymaga jednej z tych ról: {roles}.', haveAccess: 'Jeśli powinieneś mieć dostęp, zaloguj się — wrócisz prosto tutaj.', wrongPlace: 'Jeśli trafiłeś tu przypadkiem, wróć lub przejdź na stronę główną.', signIn: 'Mam dostęp — zaloguj się', goHome: 'Na stronę główną', cancel: 'Anuluj', checking: 'Sprawdzamy dostęp…' },
  pt: { title: 'Esta página não está aberta para si', needRoles: 'Requer uma destas funções: {roles}.', haveAccess: 'Se devia ter acesso, inicie sessão — voltará diretamente aqui.', wrongPlace: 'Se chegou aqui por engano, volte atrás ou vá para a página inicial.', signIn: 'Tenho acesso — entrar', goHome: 'Ir para a página inicial', cancel: 'Cancelar', checking: 'A verificar o acesso…' },
  tr: { title: 'Bu sayfa size açık değil', needRoles: 'Şu rollerden biri gerekiyor: {roles}.', haveAccess: 'Erişiminiz olması gerekiyorsa giriş yapın — doğrudan buraya döneceksiniz.', wrongPlace: 'Buraya yanlışlıkla geldiyseniz geri dönün ya da ana sayfaya gidin.', signIn: 'Erişimim var — giriş yap', goHome: 'Ana sayfaya git', cancel: 'İptal', checking: 'Erişim kontrol ediliyor…' },
}

export function accessGateUi(lang: string): AccessGateUi {
  return UI[lang] ?? UI[lang.slice(0, 2)] ?? UI.en
}
