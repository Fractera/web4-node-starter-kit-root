// @local — «the text first, the heavy after it» (Roma to the core, Telegram 3210, 2026-12-30): what may wait begins when the page stands — the `load` event and the first quiet moment after it, or six seconds, if one file hangs.
const PATIENCE = 6000

/** Runs `then` in the first quiet moment of the browser; the answer takes the wish back. */
function whenQuiet(then: () => void): () => void {
  let gone = false
  const run = () => { if (!gone) then() }
  const idle: typeof window.requestIdleCallback | undefined = window.requestIdleCallback // Safari has none
  if (idle) idle(run, { timeout: 800 })
  else window.setTimeout(run, 120)
  return () => { gone = true }
}

/** Runs `then` once the page stands; the answer takes the wish back. */
export function whenLoaded(then: () => void): () => void {
  let done = false
  const run = () => {
    if (done) return
    done = true
    then()
  }
  const quiet = () => { whenQuiet(run) }
  const late = window.setTimeout(run, PATIENCE)
  if (document.readyState === "complete") quiet()
  else window.addEventListener("load", quiet, { once: true })
  return () => {
    done = true
    window.clearTimeout(late)
    window.removeEventListener("load", quiet)
  }
}
