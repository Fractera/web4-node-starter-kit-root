// @local — the red button of the site: «Get Fractera», «Start free» (Roma to the core, Telegram 2357, 2362, 2026-12-25: every start button leads to the page «Launch», on the first and the last screen of
// every page). Until then it opened a window with the steps; the steps live on that page now. Never a link to a Telegram channel or group.
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { launchHref } from "@/lib/menu/own-pages"
import { cn } from "@/lib/utils"
import s from "./home.module.css"

/** `look` — the classes of a screen that draws its buttons in its own way, in place of the home's red one; `to` — on «Launch» itself the button leads down to the first way. */
export function LaunchButton({ lang, label, look, to }: { lang: string; label: string; look?: string; to?: string }) {
  return <Link data-block="hm050" data-launch href={to ?? launchHref(lang)} className={cn(buttonVariants({ variant: "bare", size: "bare" }), look ?? cn(s.btn, s.btnP))}>{label}</Link>
}
