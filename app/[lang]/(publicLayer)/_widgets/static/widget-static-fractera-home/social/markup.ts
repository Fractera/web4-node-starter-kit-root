// @local — the drawing of the film «content and social networks» (Roma to the core, Telegram 2825): a Mac mini with his callout, two tablets on the left (the publisher, the generator of media), three phones on the right.
// One HTML string on a stage of 900 × 1056, built only on a computer (film-stage/player.client.tsx).
export type SocialFilmWords = { alt: string; node: string; publisher: string; media: string }
export const W = 900, H = 1056, CX = 450, CY = 528, T1 = 262, T2 = 786
const DIR = "/home/social"
/** his fifteen photographs of the runner in the order of the circle: LinkedIn, YouTube, Instagram, and again */
export const SHOTS = Array.from({ length: 15 }, (_, i) => `${DIR}/p${i}.webp`)
export const PICTURES = [...SHOTS, `${DIR}/mini.webp`]
const bar = (w: number, h = 5, c = "") => `<i class="c-bar" style="width:${w}%;height:${h}px${c ? `;background:${c}` : ""}"></i>`
const YT = '<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.070 0 12 0 12s0 3.930.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.930 24 12 24 12s0-3.930-.502-5.814z"/><path d="M9.545 15.568V8.432L15.818 12z" fill="VAR"/>'
const LI = '<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.850 3.370-1.850 3.601 0 4.267 2.370 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/>'
const IG = '<rect x="3" y="3" width="18" height="18" rx="5.200" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="4.200" fill="none" stroke="#fff" stroke-width="2"/><circle cx="17.100" cy="6.900" r="1.250"/>'
const logo = (cls: string, art: string, name: string) => `<div class="c-logo ${cls}"><svg viewBox="0 0 24 24" fill="#fff">${art}</svg><b>${name}</b></div>`
const img = '<img alt="" decoding="sync">'
const acts = '<div class="c-acts"><svg viewBox="0 0 24 24"><path d="M12 20.500S3.500 15.300 3.500 9.300A4.600 4.600 0 0 1 12 6.800a4.600 4.600 0 0 1 8.500 2.500c0 6-8.500 11.200-8.500 11.200z"/></svg><svg viewBox="0 0 24 24"><path d="M20.500 12a8.500 8.500 0 1 0-3.800 7.100l3.300.9-.9-3.300a8.500 8.500 0 0 0 1.400-4.700z"/></svg><svg viewBox="0 0 24 24"><path d="M21 3 3 10l7 3.500L14 21z"/></svg></div>'
/** the phones from top to bottom: LinkedIn, Instagram, YouTube — the logo and the post of each, a little different */
const SCREENS = [
  logo("c-li", LI, "LinkedIn") + `<div class="c-post"><div class="c-who"><u class="c-li"></u><span>${bar(70)}${bar(46, 4)}</span></div>${bar(100)}${bar(92)}${bar(64)}<div class="c-pic c-wide">${img}</div>${bar(40, 5, "#b9c4ea")}${bar(100, 1, "#e3e5ee")}<div class="c-foot">${bar(24, 6)}${bar(24, 6)}${bar(24, 6)}</div></div>`,
  logo("c-ig", IG, "Instagram") + `<div class="c-post"><div class="c-who"><u class="c-ig"></u>${bar(48)}</div><div class="c-pic c-square">${img}</div>${acts}${bar(82)}${bar(96)}${bar(58)}${bar(34, 5, "#b9c4ea")}</div>`,
  logo("c-yt", YT.replace("VAR", "#f00"), "YouTube") + `<div class="c-post"><div class="c-who"><svg viewBox="0 0 24 24" fill="#f00">${YT.replace("VAR", "#fff")}</svg>${bar(38)}</div><div class="c-pic c-clip">${img}<s></s></div><div class="c-who c-under"><u></u><span>${bar(92)}${bar(60)}</span></div>${bar(100, 30, "#eceef5")}${bar(92)}${bar(56)}</div>`,
]
const FRAME = '<svg class="c-frame" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.500"/><circle cx="8.500" cy="9.500" r="1.700"/><path d="m4 17 5-5 4 4 3-3 4 4"/></svg>'
const pulse = '<g class="c-pulse"><path class="c-after"/><path class="c-t3"/><path class="c-t2"/><path class="c-t1"/><circle r="26" fill="url(#c-halo)"/><circle r="6.500" fill="#fff"/></g>'
export const drawing = (L: SocialFilmWords) => `<div class="c-stage"><i class="c-dusk"></i>
<svg class="c-net" viewBox="0 0 ${W} ${H}"><defs><radialGradient id="c-halo"><stop offset="0" stop-color="#ffd6f5"/><stop offset=".35" stop-color="#ff5fd2" stop-opacity=".75"/><stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/></radialGradient></defs>${"<path/>".repeat(5)}${pulse}${pulse}</svg>
<div class="c-mini"><b class="c-glow"></b><img alt="" src="${DIR}/mini.webp"></div>
<p class="c-word" style="top:${T1 - 200}px">${L.publisher}</p><div class="c-pad"><b class="c-glow"></b><div class="c-case"><div class="c-view c-white"><i class="c-paper"></i><div class="c-hole">${FRAME}${img}</div>${[94, 100, 88, 96, 90, 52].map((w, i) => bar(w, i ? 7 : 10, i ? "" : "#c9cede")).join("")}</div></div></div>
<p class="c-word" style="top:${T2 - 200}px">${L.media}</p><div class="c-pad"><b class="c-glow"></b><div class="c-case"><div class="c-view c-make"><div class="c-shot">${img}</div><s></s></div></div></div>
${SCREENS.map((x) => `<div class="c-phone"><b class="c-glow"></b><div class="c-body"><div class="c-glass">${x}</div><em></em></div></div>`).join("")}
<svg class="c-call" viewBox="0 0 ${W} ${H}"><circle cx="${CX - 34}" cy="${CY - 37}" r="4.500"/><path pathLength="1" d="M${CX - 34} ${CY - 37}L${CX - 56} ${CY - 92}H${CX + 74}"/><text x="${CX - 54}" y="${CY - 102}">${L.node}</text></svg></div>`
