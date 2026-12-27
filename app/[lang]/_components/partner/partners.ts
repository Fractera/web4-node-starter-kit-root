// WHO THE PARTNER OF A LINK IS (?partnerId=…). 🔒 The name comes from this list, never from the address: else anybody could write anything on our page.
// Roma to the core, 2607: «Делаем только для теста» — until real partners are here, every well-formed mark shows his own name.
const NAMES: Record<string, string> = {}
const TEST_NAME: Record<string, string> = { ru: "Рома Армстронг" }

export const PARTNER_PARAM = "partnerId"
export const PARTNER_KEY = "fractera-partner"

/** The mark of a link as it may be kept, or null. */
export const partnerId = (raw: string | null) => (raw && /^[\w-]{1,64}$/.test(raw) ? raw : null)
export const partnerName = (id: string, lang: string) => NAMES[id] ?? TEST_NAME[lang] ?? "Roma Armstrong"
