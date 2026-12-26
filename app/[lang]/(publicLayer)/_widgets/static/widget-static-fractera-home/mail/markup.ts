// @local — the drawing of the film «matters and letters» (Roma to the core, Telegram 2527, 2537, 2541): a phone with the REAL chat of «Личный Штаб» in the middle, folders of matters on the
// left, letters on the right, a wire from each to the phone. The screens are those of the project: the chat — phone.module.css of this home, the group of letters and its folded row, the
// letter that becomes a matter, the letter before it is sent, the letter and what to do with it — screens 29, 31, 38, 39, 41, 43 and 16 of the document of «Почта», the matter's card with its
// cover — Projects (feed-card.mjs). One HTML string, built only on a computer (film-stage/player.client.tsx).
import type { MailFilmWords } from "../words"

export const PICTURES: string[] = []
/** where the folders and the letters stand on the stage of 750 × 880, and where their wires enter the phone */
export const ROWS = [150, 410, 670], PORTS = [236, 440, 644]
export const LEFT = 78, RIGHT = 672
/** the phone leans 5° clockwise more than the scene (Roma 2554), round its own middle, and the ends of the wires go with its sides */
const MID = [375, 439] as const, LEAN = (5 * Math.PI) / 180, HALF = 170
const port = (side: 'l' | 'r', i: number) => { const x = side === 'l' ? -HALF : HALF, y = PORTS[i]! - MID[1]; return [MID[0] + x * Math.cos(LEAN) - y * Math.sin(LEAN), MID[1] + x * Math.sin(LEAN) + y * Math.cos(LEAN)].map((v) => +v.toFixed(1)) as [number, number] }
const TINT = [["#ffcf7a", "#f0a02f", "#a8620f"], ["#8fc7ff", "#4b8df0", "#1f4c9c"], ["#f5a8dc", "#d85fb4", "#8a2a6c"]] as const

const I = (d: string, w = 2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`
const MAIL = I('<rect x="2.500" y="4.500" width="19" height="15" rx="2.500"/><path d="m21 7.500-8 5.200a1.900 1.900 0 0 1-2 0L3 7.500"/>')
const TAG = '<svg viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M12.600 2.600A2 2 0 0 0 11.200 2H4a2 2 0 0 0-2 2v7.200a2 2 0 0 0 .6 1.400l8.700 8.700a2.400 2.400 0 0 0 3.400 0l6.600-6.600a2.400 2.400 0 0 0 0-3.400zM7.500 9.200a1.700 1.700 0 1 1 0-3.400 1.700 1.700 0 0 1 0 3.400z"/></svg>'
const CHATIC = I('<path d="M7.900 20A9 9 0 1 0 4 16.100L2 22z"/>'), DOC = I('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h6M8 13h8M8 17h5"/>'), MAP = I('<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>')
const MENU = I('<path d="M4 6h16M4 12h16M4 18h16"/>'), CAL = I('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'), PLUS = I('<path d="M12 5v14M5 12h14"/>'), MIC = I('<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>'), UP = I('<path d="M12 19V5M5 12l7-7 7 7"/>', 2.6)
const CLIP = I('<path d="M21 11.500l-8.800 8.800a5.600 5.600 0 0 1-8-8l8.900-8.800a3.800 3.800 0 0 1 5.400 5.400l-8.900 8.800a1.900 1.900 0 0 1-2.700-2.700l8.200-8.100"/>'), SEND = I('<path d="M21 3 3 10.500l7.500 3L13.500 21z"/>'), CLOCK = I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'), BOX = I('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 12h18M10 8h4M10 16h4"/>'), NO = I('<circle cx="12" cy="12" r="9"/><path d="m6 6 12 12"/>')
const SEEN = '<svg class="t-seen" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 7 17l-5-5M22 10l-7.500 7.500L13 16"/></svg>'

/* ───────── folders and letters ───────── */
/** the same outline laid several times, each a step lower: the thickness of a real thing */
const thick = (d: string, fill: string, n = 7) => Array.from({ length: n }, (_, i) => `<path d="${d}" fill="${fill}" transform="translate(${((n - i) * 0.9).toFixed(1)} ${((n - i) * 1.3).toFixed(1)})"/>`).join('')
const BACK = 'M8 22a8 8 0 0 1 8-8h30a8 8 0 0 1 6.500 3.300L58 25h46a8 8 0 0 1 8 8v55a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8z'
const FRONT = 'M4 46a8 8 0 0 1 8-8h96a8 8 0 0 1 8 8.600L112.500 91a8 8 0 0 1-8 7.400h-89a8 8 0 0 1-8-7.400z'
const folder = (i: number) => { const [a, b, c] = TINT[i]!; return `<svg viewBox="-4 0 136 118" class="m-art"><defs><linearGradient id="mf${i}" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
<g>${thick(BACK, c)}<path d="${BACK}" fill="${b}"/></g><rect x="20" y="20" width="80" height="60" rx="4" fill="#fffaf0"/><rect x="28" y="29" width="46" height="4.500" rx="2.200" fill="#b9a68f"/><rect x="28" y="38" width="30" height="4.500" rx="2.200" fill="#dccdb8"/>
${thick(FRONT, c, 5)}<path d="${FRONT}" fill="url(#mf${i})"/><path d="M12 40h96" stroke="#fff" stroke-opacity=".6" stroke-width="1.800" stroke-linecap="round"/><rect x="22" y="78" width="34" height="6" rx="3" fill="#fff" opacity=".55"/></svg>` }
const BODY = 'M6 20a8 8 0 0 1 8-8h92a8 8 0 0 1 8 8v60a8 8 0 0 1-8 8H14a8 8 0 0 1-8-8z'
const letter = (i: number) => { const [, b, c] = TINT[i]!; return `<svg viewBox="-4 0 136 110" class="m-art"><defs><linearGradient id="ml${i}" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e2dbf2"/></linearGradient></defs>
${thick(BODY, '#8d84b4', 8)}<path d="${BODY}" fill="url(#ml${i})"/><path d="M9 84L48 50M111 84L72 50" stroke="#b9b0d6" stroke-width="2" stroke-linecap="round"/><path d="M8 16.500L52.500 54a11 11 0 0 0 15 0L112 16.500" fill="#f4f0fc" stroke="#a89fca" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="60" cy="56" r="12.500" fill="${c}"/><circle cx="59" cy="54.500" r="12.500" fill="${b}"/><circle cx="59" cy="54.500" r="7.500" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2"/><circle cx="59" cy="54.500" r="2.600" fill="#fff"/></svg>` }
/** the wire of a thing: from its edge, along a soft bend, into the side of the phone */
const wire = (side: 'l' | 'r', i: number) => { const y = ROWS[i]!, [x1, p] = port(side, i), x0 = side === 'l' ? LEFT + 60 : RIGHT - 60, m = (x0 + x1) / 2; return `M${x0} ${y}C${m} ${y} ${m} ${p} ${x1} ${p}` }

/* ───────── the covers of the matters: the flat drawing of Projects' snippets, its colours ───────── */
const COVER = [
  '<ellipse cx="66" cy="146" rx="50" ry="5" fill="#a48e73"/><path d="M22 138h88l-5 8H27z" fill="#8b5a36"/><rect x="28" y="112" width="76" height="26" rx="3" fill="#c8905a"/><path d="M28 119h76M28 126h76M28 132h76" stroke="#f3e3c3" stroke-width="3.400"/><rect x="28" y="86" width="76" height="26" rx="3" fill="#d6a26b"/><path d="M28 93h76M28 100h76M28 106h76" stroke="#f8ecd3" stroke-width="3.400"/><path d="M26 88c0-9 6-12 14-12h52c8 0 14 3 14 12 0 5-7 6-9 1-3 7-11 7-14 0-3 8-12 8-16 0-4 8-13 8-16 0-3 7-12 7-15 0-3 5-10 4-10-1z" fill="#fffaf0"/><circle cx="50" cy="68" r="8" fill="#d1343f"/><circle cx="68" cy="65" r="9" fill="#e2454f"/><circle cx="85" cy="69" r="7.500" fill="#c42c38"/><path d="M50 60c2-10 8-15 16-19M68 56c0-7-1-11-2-15M85 62c-2-9-9-16-19-21" fill="none" stroke="#5c7f45" stroke-width="2.400" stroke-linecap="round"/>',
  '<ellipse cx="66" cy="150" rx="50" ry="5" fill="#a48e73"/><path d="M28 138h8v11h-6zM96 138h8l-2 11h-6z" fill="#3a2a1f"/><rect x="22" y="60" width="88" height="80" rx="4" fill="#a9713f"/><rect x="18" y="53" width="96" height="9" rx="3" fill="#8b5a36"/><rect x="28" y="67" width="76" height="20" rx="2" fill="#c8925a"/><rect x="28" y="116" width="76" height="19" rx="2" fill="#c8925a"/><path d="M28 91h76v21H28z" fill="#4a3322"/><path d="M22 97h88l5 20H17z" fill="#d9a56c"/><path d="M22 97h88l1.200 4H20.800z" fill="#e8bd8b"/><circle cx="66" cy="77" r="3.200" fill="#3a2a1f"/><circle cx="66" cy="109" r="3.400" fill="#3a2a1f"/><circle cx="66" cy="125.500" r="3.200" fill="#3a2a1f"/><path d="M100 44l12-12M96 48l5 5" stroke="#3f7fe8" stroke-width="5" stroke-linecap="round"/><path d="M98 50l-16 5" stroke="#3a2a1f" stroke-width="2.600" stroke-linecap="round"/>',
  '<ellipse cx="66" cy="150" rx="50" ry="5" fill="#a48e73"/><rect x="18" y="38" width="96" height="62" rx="4" fill="#a9713f"/><rect x="23" y="43" width="86" height="52" rx="2" fill="#3f6b52"/><path d="M33 56h40M33 66h54M33 76h30" stroke="#f3f0e4" stroke-width="3.400" stroke-linecap="round"/><circle cx="96" cy="80" r="7" fill="#e07a4f"/><rect x="26" y="116" width="80" height="8" rx="3" fill="#c8925a"/><path d="M34 124v25M98 124v25" stroke="#8b5a36" stroke-width="6" stroke-linecap="round"/><rect x="50" y="106" width="24" height="10" rx="2" fill="#4b8df0"/><rect x="53" y="100" width="20" height="6" rx="2" fill="#e07a4f"/>',
]
const cover = (i: number) => `<svg viewBox="0 0 132 173" preserveAspectRatio="xMidYMid slice" class="t-cover"><rect width="132" height="173" fill="#e9e4d9"/><circle cx="66" cy="72" r="46" fill="#dcd4c6"/><rect y="139" width="132" height="34" fill="#bda88b"/>${COVER[i]}</svg>`

/* ───────── the chat ───────── */
const item = (kind: string, inner: string) => `<div class="m-it" data-kind="${kind}"><div>${inner}</div></div>`
const bub = (who: string, text: string, at: string) => item(who, `<div class="t-bub t-${who}">${text}<i class="t-pad"></i><span class="t-meta">${at}${who === 'me' ? SEEN : ''}</span></div>`)
/** the group of letters: screen 29, and the row it folds into once read: screen 31 */
const group = (n: number, c: MailFilmWords["mails"][number], L: MailFilmWords) => item('card', `<div class="m-card t-card" style="--g:${TINT[n]![1]}"><div class="t-bub t-tall"><div class="t-group"><span>${TAG}</span><p><b>${c.name}</b><i>${L.unread}</i></p></div><p class="t-cap">${c.line}</p><span class="t-meta">${c.at}</span></div><span class="m-key t-key">${L.open}</span></div>
<div class="m-slim t-slim" style="--g:${TINT[n]![1]}"><span>${TAG}</span><p><b>${c.name}</b><i>${c.read}</i></p></div>`)
/** the card of a matter as Projects sends it: the path, the date and the steps, the gist, the snippet with its cover; folded — the cover and the mark */
const matter = (n: number, c: MailFilmWords["matters"][number], L: MailFilmWords) => item('card', `<div class="m-card t-card"><div class="t-bub t-photo"><div class="t-capbox"><p>${c.emoji} <b>${c.path}</b></p><p>📅 <em>${c.made}</em></p><p class="t-quote">${c.gist}</p></div><div class="t-snip"><p><i></i><b>${c.name}</b></p>${cover(n)}<span class="t-stamp">${c.at}</span></div></div><span class="m-key t-key">${L.project}</span></div>
<div class="m-slim t-slim t-mat"><span>${cover(n)}</span><p><b>${c.name}</b><i>${c.done}</i></p></div>`)

/* ───────── the Mini App ───────── */
const nav = (path: string, here: string, tabs: [string, string][], cal = false) => `<div class="a-nav"><p>${MENU}<span>${path} › <b>${here}</b></span>${cal ? CAL : ''}</p><div>${tabs.map(([i, w], k) => `<span ${k ? '' : 'data-on'}>${i}${w}</span>`).join('')}</div></div>`
const input = (L: MailFilmWords) => `<div class="a-in"><p><span class="a-hint">${L.app.hint}</span><span class="a-typed"></span><u></u></p><div>${PLUS}${MIC}<b>Sonnet</b><i>${L.app.effort}</i><span class="a-send">${UP}</span></div></div>`
const facts = (f: [string, string][]) => f.map(([k, v]) => `<p class="a-fact"><i>${k}</i>${v}</p>`).join('')
const lines = (f: [string, string][]) => f.map(([k, v]) => `<p class="a-line"><i>${k}</i><b>${v}</b></p>`).join('')
const letterCard = (tone: string, from: string, at: string, title: string, sub: string, body: string) => `<div class="a-card" data-tone="${tone}"><p class="a-top"><span>${MAIL}${from}</span><b>${at}</b></p><div class="a-body"><b class="a-h">${title}</b><p class="a-sub">${sub}</p>${body}</div></div>`

export function drawing(L: MailFilmWords): string {
  const a = L.app, tabs: [string, string][] = [[CHATIC, a.chat], [DOC, a.artifact], [MAP, a.map]]
  return `<div class="m-scene"><i class="m-light"></i><div class="m-turn">
<svg class="m-wires" viewBox="0 0 750 880">${(['l', 'r'] as const).map((s) => [0, 1, 2].map((i) => `<g data-w="${s}${i}" style="--c:${TINT[i]![1]}"><path class="m-w0" d="${wire(s, i)}"/><path class="m-w1" d="${wire(s, i)}"/><path class="m-w2" d="${wire(s, i)}"/><circle class="m-port" cx="${port(s, i)[0]}" cy="${port(s, i)[1]}" r="5"/><circle class="m-spark" r="7"/></g>`).join('')).join('')}</svg>
${(['l', 'r'] as const).map((s) => [0, 1, 2].map((i) => `<div class="m-thing" data-t="${s}${i}" data-side="${s}" style="left:${(s === 'l' ? LEFT : RIGHT) - 72}px;top:${ROWS[i]! - 64}px"><div class="m-lean">${s === 'l' ? folder(i) : letter(i)}</div><b>${(s === 'l' ? L.folders : L.letters)[i]}</b></div>`).join('')).join('')}
<div class="m-phone"><div class="m-metal"><div class="m-bezel"><div class="m-glass"><span class="m-island"></span><div class="t-tg">
<div class="t-status"><b class="m-clock"></b><span><svg viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.500" width="3" height="6.500" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><i>4G</i><em>39</em></span></div>
<div class="t-head"><span class="t-back">${I('<path d="m15 18-6-6 6-6"/>', 2.4)}${L.back}</span><p><b>${L.bot}</b><i>${L.botSub}</i></p><span class="t-ava">🧭</span></div>
<div class="m-room"><div class="m-feed">${bub('ai', L.hello, '08:00')}${group(0, L.mails[0], L)}${matter(0, L.matters[0], L)}${bub('me', L.ask, '12:10')}${matter(1, L.matters[1], L)}${group(2, L.mails[1], L)}${matter(2, L.matters[2], L)}</div></div>
<div class="t-bar">${CLIP}<span>${L.hint}</span>${MIC}</div>
<div class="m-sheet a-chat" data-s="0">${nav(a.mail, a.today, [[CHATIC, a.chat], [DOC, a.letters]], true)}<div class="a-room"><div class="a-step">${letterCard('blue', 'maria@example.com', '10:48', L.cake.title, L.cake.sub, `<div class="a-box">${facts(L.cake.facts)}<p class="a-words">${L.cake.quote}</p></div><span class="m-key a-key a-blue">${L.cake.key}</span><span class="a-key">${L.cake.more[0]}</span><span class="a-key">${L.cake.more[1]}</span>`)}</div>
<div class="a-step"><span class="a-pill">${L.cake.chose}</span>${letterCard('green', L.cake.from, '10:49', L.cake.done, L.cake.doneSub, lines(L.cake.rows))}<div class="t-bub t-me a-mine">${L.cake.note}<i class="t-pad"></i><span class="t-meta">10:50${SEEN}</span></div></div></div>${input(L)}</div>
<div class="m-sheet a-chat" data-s="1">${nav(L.bot, L.fix.here, tabs)}<div class="a-room"><div class="a-step">${letterCard('blue', 'anna@example.com', '12:12', L.fix.title, L.fix.sub, `<div class="a-box">${facts(L.fix.facts)}<p class="a-words">${L.fix.text}</p></div><span class="m-key a-key a-blue">${L.fix.key}</span><span class="a-key">${L.fix.more[0]}</span><span class="a-key">${L.fix.more[1]}</span>`)}</div>
<div class="a-step"><span class="a-pill">${L.fix.chose}</span>${letterCard('green', 'anna@example.com', '12:13', L.fix.done, L.fix.doneSub, `<span class="a-key">${L.fix.look}</span>`)}</div></div>${input(L)}</div>
<div class="m-sheet a-page" data-s="2"><p class="a-back">‹ ${a.letters}</p><p class="a-big">${L.meet.name}</p><div class="a-white"><b class="a-h">${L.meet.title}</b><p class="a-sub">${L.meet.sub}</p><p class="a-from">${L.meet.from}</p><span class="a-key a-soft">${L.meet.gmail}</span></div><p class="a-lab">${L.meet.todo}</p><div class="a-white a-rows">${([[SEND, '#2563eb'], [CLOCK, '#6366f1'], [BOX, '#f59e0b'], [NO, '#9ca3af']] as const).map(([i, c], k) => `<div class="a-row${k === 2 ? ' m-key' : ''}"><span style="background:${c}">${i}</span><p><b>${L.meet.rows[k]![0]}</b><i>${L.meet.rows[k]![1]}</i></p><em>›</em></div>`).join('')}</div></div>
</div><span class="m-glare"></span></div></div></div></div></div></div>`
}
