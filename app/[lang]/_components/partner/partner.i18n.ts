const UI: Record<string, string> = {
  en: "Welcome to the page of our partner:", ru: "Добро пожаловать на страницу партнёра:", de: "Willkommen auf der Seite unseres Partners:", es: "Te damos la bienvenida a la página de nuestro socio:",
  fr: "Bienvenue sur la page de notre partenaire :", it: "Ti diamo il benvenuto nella pagina del nostro partner:", pt: "Boas-vindas à página do nosso parceiro:", tr: "İş ortağımızın sayfasına hoş geldiniz:", zh: "欢迎来到我们合作伙伴的页面：",
}
export const partnerUi = (lang: string) => UI[lang] ?? UI.en
