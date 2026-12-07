// @local — the first screen's actions on the Fractera site (root step 1-2): install Fractera, or look at the starters
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { P } from "@/components/ui/typography"
import type { HelloCtaWords } from "./words"

// Ported from the custom template (915-7). Root 1-6 (Roma, Telegram 1172): the buttons are visible and do nothing for now —
// no link, no action. `words.href` stays in the data (the live build reads it); it is not drawn until Roma names the targets.
export function HelloCta({ words }: { lang: string; words: HelloCtaWords }) {
  return (
    <>
      <Button
        data-block="hla11"
        type="button"
        size="lg"
        className="h-auto min-h-14 max-w-full whitespace-normal px-8 py-3 text-center text-base"
      >
        {words.label}
        <ArrowRight data-icon="inline-end" />
      </Button>
      <P data-block="hla12" className="m-0 text-center text-sm opacity-60">{words.hint}</P>
      {words.starters ? (
        <Button data-block="hla21" type="button" variant="link" className="text-base">
          {words.starters}
        </Button>
      ) : null}
    </>
  )
}
