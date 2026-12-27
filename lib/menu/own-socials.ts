// THE SOCIAL PAGES OF THIS SITE (Roma to the core, Telegram 2607, 2629, 2703, 2026-12-27): the strip «follow us» and the footer read them here. The Russian pages lead to the Russian chat, all the others to the English one; X is one for all.
export const telegramHref = (lang: string) => `https://t.me/claude_ai_agents_in_telegram${lang === "ru" ? "_ru" : ""}`
export const X_HREF = "https://x.com/ikovalchuk15716"
/** `icon` — a key of the shell's own icons (components/shell/socials). */
export const ownSocials = (lang: string) => [{ href: telegramHref(lang), label: "Telegram", icon: "telegram" }, { href: X_HREF, label: "X", icon: "x" }]
