// WHERE THE QUESTION GOES (Roma to the core, Telegram 3089, 3091, 2026-12-29): a visitor's question, with his own opening line before it, as a plain link to Google's AI Mode (`udm=50`; he pressed it on 2026-12-29 and
// it answered). A link and the plain word «Google» are allowed by Google's brand rules, its logo in a business's marketing is not, so no logo stands here. Pure, no request of ours.
export const MAX = 300
export const googleHref = (prefix: string, question: string) => `https://www.google.com/search?${new URLSearchParams({ udm: "50", q: `${prefix} ${question.trim().slice(0, MAX)}` })}`

/** The form tells the corner that the visitor has left for Google with this question. */
export const LEFT = "ask-google-left"
