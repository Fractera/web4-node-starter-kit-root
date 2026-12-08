// @local — the first screen's actions on the Fractera site (root step 1-2): install Fractera, or look at the starters
import { ArrowRight } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { P } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import type { HelloCtaWords } from "./words"

// Ported from the custom template (915-7). Root 1-6 (Roma, Telegram 1172): the buttons were visible and did nothing.
// 2026-12-08 (Roma, Telegram 1394; changed by the core's main agent): «install» is a link to the Telegram channel of the page's
// language, opened in a new tab — `hello.cta.href` of each `_data/<lang>.json`; a language without its own link takes the English one
// (`words.ts` merges en first). The starters button still does nothing until Roma names its target.
// 🛑 `cn` around `buttonVariants`, as `Button` itself does: without twMerge the base `whitespace-nowrap`, `h-9`, `px-2.5`, `text-sm` stay
// beside our overrides and the stylesheet's order picks — the Russian label stopped wrapping and ran 21 px past a 390 px screen
// (measured live 2026-12-08, commit 2c11a17).
export function HelloCta({ words }: { lang: string; words: HelloCtaWords }) {
  return (
    <>
      <a
        data-block="hla11"
        href={words.href || undefined}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonVariants({
          size: "lg",
          className: "h-auto min-h-14 max-w-full whitespace-normal px-8 py-3 text-center text-base",
        }))}
      >
        {words.label}
        <ArrowRight data-icon="inline-end" />
      </a>
      <P data-block="hla12" className="m-0 text-center text-sm opacity-60">{words.hint}</P>
      {words.starters ? (
        <Button data-block="hla21" type="button" variant="link" className="text-base">
          {words.starters}
        </Button>
      ) : null}
    </>
  )
}
