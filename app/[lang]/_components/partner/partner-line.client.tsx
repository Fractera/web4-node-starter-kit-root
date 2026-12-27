"use client"
// @local — the second line under the menu for a guest who came by a partner's link (Roma to the core, 2607). The pages are static, so the mark is read here, in the browser; it lives until the tab is closed,
// so the guest sees the partner on the next pages too. `data-partner` on <html> turns the header and the footer violet (styles/globals.css).
import { useEffect, useState } from "react"
import { Handshake } from "lucide-react"
import { PARTNER_KEY, PARTNER_PARAM, partnerId, partnerName } from "./partners"

function remembered(): string | null {
  const fresh = partnerId(new URLSearchParams(window.location.search).get(PARTNER_PARAM))
  try {
    if (fresh) window.sessionStorage.setItem(PARTNER_KEY, fresh)
    return fresh ?? partnerId(window.sessionStorage.getItem(PARTNER_KEY))
  } catch {
    return fresh // a browser that forbids storage still shows the partner on this page
  }
}

export function PartnerLine({ lang, words }: { lang: string; words: string }) {
  const [name, setName] = useState<string | null>(null)
  useEffect(() => {
    const id = remembered()
    if (!id) return
    document.documentElement.dataset.partner = id
    setName(partnerName(id, lang))
    return () => { delete document.documentElement.dataset.partner }
  }, [lang])
  if (!name) return null
  return (
    <p data-block="pn090" data-partner-line role="status" className="sticky top-14 z-30 flex min-h-10 flex-wrap items-center justify-center gap-x-2 px-6 py-2 text-center text-sm leading-snug [font-family:ui-sans-serif,system-ui,sans-serif]">
      <Handshake aria-hidden className="size-4 shrink-0" />{words} <strong className="font-semibold">{name}</strong>
    </p>
  )
}
