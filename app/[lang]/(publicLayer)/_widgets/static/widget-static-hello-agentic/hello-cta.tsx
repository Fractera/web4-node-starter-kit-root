// @local — the first screen's actions on the Fractera site (root step 1-2): install Fractera, or look at the starters
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { P } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import type { HelloCtaWords } from "./words"

// Ported from the custom template (915-7), where the button leads the element's own admin into its agent. On the project's public
// site the visitor has no agent yet: the button leads to installing Fractera, the second link to the starters. Static, no island.
export function HelloCta({ lang, words }: { lang: string; words: HelloCtaWords }) {
  return (
    <>
      <Link
        data-block="hla11"
        href={words.href}
        {...(/^https?:/.test(words.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={cn(buttonVariants({ size: "lg" }), "h-auto min-h-14 max-w-full whitespace-normal px-8 py-3 text-center text-base")}
      >
        {words.label}
        <ArrowRight data-icon="inline-end" />
      </Link>
      <P data-block="hla12" className="m-0 text-center text-sm opacity-60">{words.hint}</P>
      {words.starters ? (
        <Link data-block="hla21" href={`/${lang}/starters`} className={cn(buttonVariants({ variant: "link" }), "text-base")}>
          {words.starters}
        </Link>
      ) : null}
    </>
  )
}
