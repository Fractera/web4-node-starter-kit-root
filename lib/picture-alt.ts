/** The name every picture of this site carries first. The site is Fractera's own; an app of somebody else says its owner's name here. */
export const PICTURE_BRAND = "Fractera"

/**
 * The alt of a picture: «Fractera | the heading of its section» (Roma to the core, Telegram 1925, 2026-12-24). The heading is the h2 the picture lives under, the h1 when no h2 stands before it.
 * `what` — the second and every further picture of one section, or a picture under an h3: a short word of what it shows, so that no alt stands twice.
 * Not for decoration (alt=""), marks and icons, faces inside a drawn interface.
 */
export const pictureAlt = (heading: string, what?: string) => `${PICTURE_BRAND} | ${heading.replace(/\s+/g, " ").trim()}${what ? `: ${what.trim()}` : ""}`
