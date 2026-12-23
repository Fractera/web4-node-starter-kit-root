// node development-docs/home-board/shelves.check.mjs — run from the element's folder. Of the gold names that stand together no line crosses a word, no two
// words touch, nothing leaves the half of the screen (720 × 900) and there are never more than three. All nine languages of the home; the width of a
// word is counted from its letters, a Chinese sign counts for two.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
const HOME = join(process.cwd(), 'app/[lang]/(publicLayer)')
const from = (f) => import(join(HOME, '_widgets/static/widget-static-fractera-home/architecture/board', f))
const { ORDER, landOf, outOf } = await from('film.ts')
const { HERO, anchorOf, project } = await from('geometry.ts')
const { SHELVES } = await from('shelves.ts')
const size = (s) => [...s].reduce((n, c) => n + (/[\u2e80-\uffef]/.test(c) ? 2 : 1), 0)
const bad = []
let most = 0
for (const lang of ['ru', 'en', 'de', 'es', 'fr', 'it', 'pt', 'tr', 'zh']) {
  const notes = JSON.parse(readFileSync(join(HOME, '_data', `${lang}.json`), 'utf8')).home.architecture.board.notes
  const box = (s) => { const w = 16 + size(notes[s.at].name) * 17.2; return { x0: s.side === 'r' ? s.x : s.x - w, x1: s.side === 'r' ? s.x + w : s.x, y0: s.hang ? s.y : s.y - 40, y1: s.hang ? s.y + 40 : s.y } }
  // its own word is judged by its letters: they begin 14 units from the line
  const letters = (s) => { const b = box(s); return s.side === 'r' ? { ...b, x0: b.x0 + 16 } : { ...b, x1: b.x1 - 16 } }
  const crosses = (s, o) => { const [ax, ay] = project(HERO, ...anchorOf(s.at)); const b = s === o ? letters(o) : box(o); for (let i = 0; i < 200; i++) { const x = ax + ((s.x - ax) * i) / 200; const y = ay + ((s.y - ay) * i) / 200; if (x > b.x0 - 5 && x < b.x1 + 5 && y > b.y0 - 2 && y < b.y1 + 2) return true } return false }
  const together = (list, when) => {
    most = Math.max(most, list.length)
    for (const s of list) {
      const b = box(s)
      if (b.x0 < 6 || b.x1 > 714 || b.y0 < 6 || b.y1 > 842) bad.push(`${lang} ${s.at} leaves the half: ${Object.values(b).map(Math.round).join(' ')}`)
      if (crosses(s, s)) bad.push(`${lang} ${s.at}: its own line runs over the word`)
      for (const o of list) {
        if (o === s) continue
        if (crosses(s, o)) bad.push(`${lang} ${when}: the line of ${s.at} crosses ${o.at}`)
        const c = box(o)
        if (s.at < o.at && b.x0 < c.x1 && c.x0 < b.x1 && b.y0 < c.y1 && c.y0 < b.y1) bad.push(`${lang} ${when}: ${s.at} and ${o.at} touch`)
      }
    }
  }
  together(SHELVES.filter((s) => s.main), 'still')
  for (const id of ORDER) { const t = landOf(id) + 0.6; together(SHELVES.filter((s) => landOf(s.at) <= t && outOf(s.at) > t - 0.35), `at ${t.toFixed(1)}`) }
}
const all = [...new Set(bad)]
console.log(all.length ? `${all.join('\n')}\n===SHELVES_FAILED=== ${all.length}` : `===SHELVES_OK=== ${SHELVES.length} names, never more than ${most} at once`)
process.exit(all.length || most > 3 ? 1 : 0)
