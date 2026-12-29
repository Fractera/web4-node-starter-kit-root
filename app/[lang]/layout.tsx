import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/providers/theme-provider.client";
import { ThemeInit } from "@/components/theme-init";
import { AppWidthInit } from "@/components/app-width-init";
import { buildDesignCss } from "@/lib/design-css";
import { DrawerProvider } from "@/providers/drawer-provider.client";
import { TopMenu } from "@/components/menu/top/top-menu.server";
import { FooterMenu } from "@/components/menu/footer/footer-menu.server";
import { DrawerMenu } from "@/components/menu/drawer/drawer-menu.server";
import { bodyFontClass } from "@/lib/fonts";
import { getAppConfig } from "@/config/app-config";
import { constructMetadata } from "@/lib/construct-metadata";
import { branchRoot, wordsIn } from "@/lib/page-tree";
import { brand } from "@/lib/brand";
import { buildOrganizationSchema, buildWebSiteSchema, buildLocalBusinessSchema } from "@/lib/jsonld";
import { SUPPORTED_LANGUAGES } from "@/config/translations/translations.config";
import { readBannerConfig } from "./_components/cookie-banner/banner-config";
import { CookieBanner } from "./_components/cookie-banner/cookie-banner.client";
import { bannerUi } from "./_components/cookie-banner/cookie-banner.i18n";
import { PartnerLine } from "./_components/partner/partner-line.client";
import { partnerUi } from "./_components/partner/partner.i18n";
import { FollowBanner } from "./_components/follow-banner/follow-banner.client";
import { followUi } from "./_components/follow-banner/follow-banner.i18n";
import { AskCorner } from "./(publicLayer)/_widgets/static/widget-static-fractera-home/ask/ask-corner.client";
import { homeWords } from "./(publicLayer)/_widgets/static/widget-static-fractera-home/words";
import { featureOn } from "@/config/platform-config";
import { RegisterServiceWorker } from "@/components/pwa/register-sw.client";
import { InstallPrompt } from "@/components/pwa/install-prompt.client";
import { installUi } from "@/components/pwa/install-prompt.i18n";
import { IosSplash } from "@/components/pwa/ios-splash";
import { SignInNotice, SIGN_IN_TOASTER } from "@/components/auth/sign-in-notice.client";
import { signInNoticeStrings } from "@/components/auth/sign-in-notice.i18n";
import { BlockHighlight } from "@/components/block-highlight/block-highlight.client";
import { blockHighlightWords } from "@/components/block-highlight/block-highlight.i18n";
import { TaskReport } from "@/components/task-report/task-report.client";
import { appDialogUi } from "@/components/dialog/app-dialog.i18n";
import { taskReportWords } from "@/components/task-report/task-report.i18n";
import { needsCookieBanner } from "@/lib/policy-tools";

// Root layout for the localized public surface (step 131). This zone OWNS <html>/
// <body> — the language comes from the [lang] route param (known at build), NOT from
// a single config value in the bare root (the old anti-pattern that locked
// <html lang="en"> for every language). The lang param is VALIDATED before use
// (22slots rule: always validate the segment, never just trust it). Static-first:
// generateStaticParams enumerates the languages, the subtree is ISR (revalidate),
// and NO dynamic function (headers()/cookies()/auth()) is called here — so the whole
// [lang] tree stays statically prerendered. See workspace-standards/static-first.md.
export const revalidate = 600;

export function generateStaticParams() {
  return SUPPORTED_LANGUAGES.map((lang) => ({ lang }));
}

// Язык страницы передаётся в сборку меты (шаг 501): без него `constructMetadata`
// брала название, описание, шаблон заголовка, ключевые слова и имя сайта ОДНИМ
// набором на все языки — и испанская страница объявляла себя англоязычной.
export async function generateMetadata(
  { params }: { params: Promise<{ lang: string }> },
): Promise<Metadata> {
  const { lang } = await params;
  return {
    ...constructMetadata({ lang }),
    // Манифест — СВОЙ на каждый язык (шаг 504). Установленное приложение
    // подписано на домашнем экране именем отсюда и открывается с его
    // `start_url`; общий манифест ставил всем английское имя и английскую
    // главную, а переименовать значок пользователь уже не сможет.
    manifest: `/${lang}/manifest.webmanifest`,
  };
}

export function generateViewport(): Viewport {
  const cfg = getAppConfig();
  return {
    // Root 1-10 (Roma 1182: dark by default): the browser bar takes the dark colour for everyone — a light-first #ffffff fought the
    // dark page on a light system.
    themeColor: cfg.themeColors.dark,
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  // Validate the route param before it reaches <html lang> (never trust the segment).
  if (!SUPPORTED_LANGUAGES.includes(lang)) notFound();

  const cfg = getAppConfig();
  // Cookie-banner strings for this language (step 305) — merged config over the shipped default.
  const banner = readBannerConfig();
  // Слова баннера: СВОИ на 82 языках, поверх них — то, что владелец изменил в
  // панели. Порядок именно такой: пустая настройка не имеет права оставить
  // баннер без текста, а он делит сообщение по метке ссылки и упал бы.
  // Analytics on → the banner is on too (owner 2026-10-11: «if need cookie banner for it, you must activate it in start add
  // GA»): Google Analytics sets cookies, so a visitor is asked first. Search Console needs no banner — it is a meta tag.
  const bannerOn = featureOn("cookieBanner") || needsCookieBanner(cfg);
  // Копия сайта на устройстве посетителя — решение владельца, а не наше
  // умолчание (2026-08-13). Выключенный режим не просто «не регистрируем»: он
  // СНИМАЕТ воркер и стирает кеши у тех, кому он уже достался.
  const offlineOn = featureOn("offlineCache");
  const bannerStrings = { ...bannerUi(lang), ...(banner.languages[lang] ?? {}) };
  const ld: Record<string, unknown>[] = [];
  // Roma, Telegram 188: the site is «Fractera» (the brand, not the panel's long name) and it means what its home page says now, in
  // the page's language — the home's own description from `(publicLayer)/_data/<lang>.json`.
  const homeRoot = branchRoot("(publicLayer)");
  const site = { name: brand().name, description: homeRoot ? wordsIn(homeRoot, lang).description : undefined, lang };
  if (cfg.jsonLd.website) ld.push(buildWebSiteSchema(cfg, site));
  if (cfg.jsonLd.organization) ld.push(buildOrganizationSchema(cfg, site));
  if (cfg.jsonLd.localBusiness) {
    const lb = buildLocalBusinessSchema(cfg);
    if (lb) ld.push(lb);
  }

  const gaId = cfg.analytics.enabled ? cfg.analytics.googleAnalyticsId : undefined;

  // Оформление владельца: правила перекрытия и адреса внешних шрифтов.
  const { css: designCss, fontLinks: designFontLinks } = buildDesignCss();

  return (
    <html lang={lang} suppressHydrationWarning data-scroll-behavior="smooth" className="scroll-smooth dark">
      <head>
        <meta name="generator" content="Fractera" />

        {/* ОФОРМЛЕНИЕ ВЛАДЕЛЬЦА — перекрытие темы проекта (шаг «Дизайн», 2026-08-15).
            Цвета, шрифты, шкала текста и формы приходят из
            `DESIGN-CONFIG/design-config.json`, который пишет панель управления.
            Ничего не настроено — здесь пусто, и действует тема проекта.

            🔒 СТОИТ ПЕРВЫМ В ШАПКЕ И ДО ГЛОБАЛЬНЫХ СТИЛЕЙ НЕ ПОДНИМАЕТСЯ: правила
            перекрывают тему по порядку следования, а не по важности, поэтому
            этот стиль обязан идти ПОСЛЕ файла темы (его подключает сборка) и внутри
            `<head>` — иначе браузер применит его до того, как тема загружена,
            и перекрытие пропадёт. */}
        {designCss && <style dangerouslySetInnerHTML={{ __html: designCss }} />}
        {designFontLinks.map(href => (
          <link key={href} rel="stylesheet" href={href} />
        ))}

        <ThemeInit />
        {/* Заставки iOS: без них Safari рисует при запуске установленного
            приложения белый экран — на тёмной теме это выглядит поломкой. */}
        <IosSplash />
        <AppWidthInit />
        {ld.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga-init" strategy="afterInteractive">
              {/* Consent Mode v2: denied until the visitor accepts in the banner; an earlier choice (localStorage
                  `fractera-cookie-consent`, written by the banner) is applied before the first hit. */}
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}var c=null;try{c=localStorage.getItem('fractera-cookie-consent')}catch(e){}var g=c==='accepted'?'granted':'denied';gtag('consent','default',{analytics_storage:g,ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
      </head>
      <body className={`${bodyFontClass} min-h-screen flex flex-col`}>
        <ThemeProvider>
          {/* Always-present menu shell (step 160): each menu renders nothing until a
              group enables its slot. DrawerProvider shares the left/right open state
              between the header toggle icons and the drawer panels (sub-step 3).
              Footer is always present (site furniture + theme/language). */}
          <DrawerProvider>
            <TopMenu lang={lang} />
            {/* Roma to the core, 2607: ?partnerId=… — a second line with the name of the partner, the header and the footer in violet. */}
            <PartnerLine lang={lang} words={partnerUi(lang)} />
            {/* 🔒 ПОЛОСА-ПОДСКАЗКА НА ВСЕХ СТРАНИЦАХ — решение владельца
                2026-09-20: «этот нотификейшн должен быть на всех страницах».
                Прежде она жила только на главной, то есть человек, пришедший по
                ссылке на любую другую страницу, не узнавал, что смотрит чужой
                шаблон.

                🔒 МЕСТО ВЫБРАНО НЕ СЛУЧАЙНО: сразу под шапкой, потому что полоса
                позиционируется от её нижней границы (`top-14`). Соседство в
                разметке повторяет соседство на экране — иначе связь двух чисел
                видна только тому, кто читал оба файла.

                🔒 СТАТИКУ НЕ ЛОМАЕТ: это островок, слушатель прокрутки живёт
                внутри него, а макет остаётся серверным и ничего не спрашивает. */}
            {/* Root step 1-2 (core, 2026-12-07): the yellow starter strip «You are looking at your starter template…» is removed —
                this is the real Fractera site. The component stays in `components/shell/` (a byte copy shared with the services). */}
            {/* Root step 1-2 (Roma, Telegram 1159, 2026-12-07: «та полоса которая вверху экрана она не нужна конкретно на Fractera»): the
                owner's quick-nav strip (706-3: design and brief · site settings · subscription · width · design skill) is not drawn on
                root; every other element keeps its own. The component stays in `components/shell/`. */}
            {children}
            <FooterMenu lang={lang} />
            {/* Left & right slide-in drawers (shadcn Sheet), controlled by the same
                DrawerProvider state as the header toggle icons; each renders nothing
                until a group enables its side's slot. */}
            <DrawerMenu side="left" lang={lang} />
            <DrawerMenu side="right" lang={lang} />
            {/* 706-3: индикатор ширины и навыка дизайна — внутри полосы быстрой навигации (выключатель тот же, `viewportBadge`). */}
            {/* Cookie-consent banner (step 305) — on every public page via this layout. Strings are
                server-provided per language (readBannerConfig, ISR) so anonymous visitors get a fully
                localized banner without hitting the gated /api. */}
            {/* Выключатель панели решает, есть ли баннер вообще. До 2026-08-12
                он не проверялся: баннер показывался всегда, а переключатель в
                панели не значил ничего. */}
            {bannerOn && <CookieBanner lang={lang} strings={bannerStrings} />}
            {/* Roma to the core, 2607: «на всех страницах сайта снизу» — the invitation to Telegram and X, after the cookie question is answered. */}
            <FollowBanner lang={lang} strings={followUi(lang)} afterConsent={bannerOn} />
            {/* Roma to the core, 3115, 3122: the AI chat icon in the corner of every public page; its words live with the home's section «Ask Google». */}
            <AskCorner lang={lang} w={homeWords(lang).ask} close={appDialogUi(lang).close} />
            <Toaster position="bottom-right" richColors closeButton />
            {/* 260-3: плашка «вы вошли» — сверху, своим контейнером, как просил владелец. */}
            <Toaster id={SIGN_IN_TOASTER} position="top-center" richColors closeButton />
            <SignInNotice strings={signInNoticeStrings(lang)} />
            {/* Сервис-воркер: офлайн для уже виденных страниц и мгновенное
                повторное открытие. Стратегия — сеть первой для страниц, поэтому
                устаревшая страница невозможна (см. public/sw.js). */}
            <RegisterServiceWorker enabled={offlineOn} />
            {/* Предложение установить приложение. Слова резолвятся на СЕРВЕРЕ и
                едут пропсом: словарь на 82 языка не имеет права оказаться в
                браузере. Кнопка появляется, только когда браузер сам сообщил,
                что сайт устанавливаем. */}
            <InstallPrompt strings={installUi(lang)} />
            {/* 317-3: подсветка адресов — спит, пока Preview ядра не включит её сообщением (только свой источник). */}
            <BlockHighlight words={blockHighlightWords(lang)} />
            {/* 356-2: окно отчёта о задаче — только ?report= на этой машине (предпросмотр); иначе ничего не рисует. */}
            <TaskReport words={taskReportWords(lang)} dialogUi={appDialogUi(lang)} />
          </DrawerProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
