// LAYERS.md, written from the files themselves: nothing in it is typed twice.
const ref = (v) => (typeof v === 'string' && v.startsWith('{') ? v.slice(1, -1) : null)
export function layersMd({ counts, raw, purposes, values, contrast, NAMES, arms, byHand, validator, validatorExit, sets, leaf, css, day, touched, refused }) {
  const setNames = Object.keys(sets)
  const rows = raw.map(([p, v]) => {
    const id = `primitive.${p.join('.')}`
    const by = purposes.filter(([, x]) => ref(x) === id).map(([q]) => q.join('.'))
    const inSets = setNames.flatMap((s) => leaf(sets[s].semantic).filter(([, x]) => ref(x) === id).map(([q]) => `${q.join('.')} (${s})`))
    const all = [...new Set([...by, ...inSets.map((x) => x.replace(/ \(.*/, ''))])]
    const parts = [...new Set(values.filter(([, x]) => ref(x) === id || all.some((q) => ref(x) === `semantic.${q}`)).map(([q]) => q.join('-')))]
    return `| ${p.join('.')} | \`${v}\` | ${[...by, ...inSets].join(', ')} | ${parts.join(', ') || 'none'} |`
  })
  const worst = Math.max(...arms.filter((a) => !a.tilt).map((a) => a.off)) * 100
  return `# Three layers and one mobile

How this page was made by the method of the skill Design System (nextlevelbuilder/ui-ux-pro-max-skill, MIT). A raw value is given a
purpose, a purpose is given to a part of the page. This file is written by \`layers/build.mjs\` from \`layers/tokens.json\` and the finished
page; the guard \`node layers/build.mjs --check\` is red when either is stale.

The mobile on the first screen is the same drawing: the top rod is the raw values, the arms under it are the purposes, the plates are the
parts. Turn one purpose and everything that hangs from it follows.

- ${counts.raw} raw values, ${counts.purposes} purposes, ${counts.values} values of ${counts.parts} parts.
- Morning and Night change ${counts.changed} purposes. No raw value changes and no part is rewritten by hand.
- No part takes a raw value directly, the guard refuses it. The skill's own starter file is looser: its button takes its padding from the raw layer.

## Every raw value, its purposes, its parts

A purpose with a set in brackets takes that raw value only in that set. Without brackets it is Day, and every set that says nothing else.

| Raw value | Is | Purposes | Values of the parts |
|---|---|---|---|
${rows.join('\n')}

## What each set changes

| Purpose | Day | ${setNames.map((s) => s[0].toUpperCase() + s.slice(1)).join(' | ')} |
|---|---|${setNames.map(() => '---').join('|')}|
${[...new Set(setNames.flatMap((s) => leaf(sets[s].semantic).map(([q]) => q.join('.'))))].map((q) => `| ${q} | ${ref(purposes.find(([p]) => p.join('.') === q)[1]).split('.').pop()} | ${setNames.map((s) => { const f = leaf(sets[s].semantic).find(([p]) => p.join('.') === q); return f ? ref(f[1]).split('.').pop() : 'as by day' }).join(' | ')} |`).join('\n')}

## Colours in pairs

Contrast of every text and its ground, 4.5 : 1 or more in all three sets. White on vermilion would be ${refused.toFixed(2)} : 1, so ink stands there.
Green beside vermilion is hard to tell apart for some people: the plate also turns over, its outline is mirrored and it says «Agreed».

| Text | Ground | ${NAMES.join(' | ')} |
|---|---|${NAMES.map(() => '---').join('|')}|
${contrast.map(([t, g, ...r]) => `| ${t} | ${g} | ${r.map((v) => v.toFixed(2)).join(' | ')} |`).join('\n')}

## The arms

The weight of a plate is the area of its outline; the turning force is weight times distance from the pivot. The pivot of every arm is
counted, none is placed by hand. The guard reads the finished page, not the plan, and fails when left and right differ by more than half a
percent, when a wire crosses a plate or a word, when two plates touch or a word leaves its plate. The worst arm is ${worst.toFixed(2)} % off: places are
rounded to a tenth of a unit. The arm «is» leans on purpose, and the guard asks that it leans to its heavy side.

| Drawing | Arm | Left | Right | Off |
|---|---|---|---|---|
${arms.map((a) => `| ${a.name} | ${a.id} | ${Math.round(a.left)} | ${Math.round(a.right)} | ${a.tilt ? `leans ${Math.abs(a.tilt)} degrees` : `${(a.off * 100).toFixed(2)} %`} |`).join('\n')}

## The order of the sections

\`search-slides.py\` was asked five times: for a strategy, for «problem», «vision», «comparison» and «cta».

- Taken: the strategy «Nancy Duarte Sparkline», what is against what could be, twice, then the new state. It came second; the first
  answer, a case study with a customer's quote, was refused: this page has no customer to quote. «What is» leans, «what could be» is level;
  «You forgot it» and the old plate are the second pair; the last arm is the new state.
- Taken: «Pattern Break: YES» between «problem» and «vision» (the lean and the level), a table for the comparison, a last screen with one call.
- Refused: a gradient behind the call and white text on it (the page is flat, and white fails on vermilion); a background photograph from
  Pexels (nothing is loaded from other sites); «Scarcity Urgency» («Only so many available»): it would be a lie; \`animate-pulse\` and
  \`animate-fade-up\`: nothing here moves before a person does something; a grid of cards for «problem».

## What the first script gave

\`generate-tokens.cjs\` on \`tokens.json\`, the output as it is:

\`\`\`css
${day}
\`\`\`

- It writes the end value everywhere: \`--button-fill\` holds a colour, not a link to its purpose. In the browser the layers are flat; the
  chain lives in the JSON, so a change of one raw value needs one more run of the script.
- It knows one theme, \`dark\`. The page has three sets, so \`build.mjs\` runs it once more for each and renames that rule. The results stand in
  \`layers/tokens.css\`, ${touched} values in each set.
- A theme's rule holds only what differs from the base. A set inside another set would let the outer one leak in (the night and the morning
  stand side by side in «Said at 23:40»), so each rule here restates every value that any set changes.

## What the second script gave

\`validate-tokens.cjs --dir layers\`, the output as it is, only the path of the folder on the machine cut to \`layers\` (exit code ${validatorExit}):

\`\`\`text
${validator}
\`\`\`

- Called wrong: all of them. They are the widths in \`@media\`, and CSS does not allow a variable there.
- Missed: it does not open an .html file. Asked about the page itself it answers «No token violations found» though the page holds every
  value, so the rules of this page live in \`layers/page.css\`, where it can read them.
- Missed: it looks only right after a colon. \`padding: 0 12px\` or \`min(100%, 40px)\` would pass. The page's own count of values written by hand
  finds ${byHand.length}, all left on purpose: the widths in \`@media\`, the zero angles and times of rest, the one pixel of text kept for screen readers,
  the small lift of an underline, the height of the first screen and of the wire above the last arm. Plain multipliers inside \`calc()\` are not counted.

| Line of page.css | Value | Where |
|---|---|---|
${byHand.map((b) => `| ${b.line} | \`${b.value}\` | \`${b.context.replace(/\|/g, '\\|')}\` |`).join('\n')}

The coordinates inside the drawings are not values of the design: they are counted from the areas of the plates (\`layers/scenes.mjs\`,
\`layers/draw.mjs\`).

## Why Mona Sans

A mobile is wire and cut sheet: thin lines and big plain masses. Mona Sans has both in one variable file. At 125 % width and weight 880 its
letters are broad flat shapes, close to the plates; at 100 % and 440 they are quiet enough for a table. No earlier page of this showcase uses it.
`
}
