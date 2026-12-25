// BANNERS.md, written from the same data the banners are drawn from.
export function report({ made, code, kinds, flown, points, sizes, ids, PAIRS }) {
  const px = (n) => n.toFixed(0)
  const least = (d) => Math.max(0, Math.min(...d.rows.map((q) => q.air)))
  const one = (d) => `### ${d.W} × ${d.H}, ${d.for ?? d.style}

[HTML](banners/${d.file}.html) · [PNG](banners/${d.file}.png)

![The safe zone of ${d.W} × ${d.H}](banners/${d.file}-safe.svg)

Safe zone: x ${px(d.safe.x)} to ${px(d.safe.x + d.safe.w)}, y ${px(d.safe.y)} to ${px(d.safe.y + d.safe.h)}. Words cover ${(d.area * 100).toFixed(1)} % of the banner.

| What | x | y | wide | high | to the nearest edge of the safe zone |
|---|---|---|---|---|---|
${d.rows.map((q) => `| ${q.name} | ${px(q.o.x)} | ${px(q.o.y)} | ${px(q.o.w)} | ${px(q.o.h)} | ${Math.abs(q.air).toFixed(1)} px |`).join('\n')}
`
  return `# Banners

Written by \`signals/build.mjs\`; do not edit it by hand. The method is the skill's own: purpose, place and size first, then directions with
their reasons, then the finished sizes and the check of each.

## The brief

Answered by Fractera for this page.

- **Purpose:** the first screen of a website and three covers that lead to it.
- **Sizes:** ${made.finished.map((d) => `${d.W} × ${d.H} (${d.for})`).join(', ')}. All four stand in the skill's table; its website hero may be 600 to 1080 high.
- **Content:** the headline of this page, «${made.finished[0].words.slice(0, 2).map((w) => w[0]).join(' ')}», the name Fractera, one call, «Get Fractera free».
- **Brand:** no colours or typeface were given. The five colours are those of the International Code of Signals.
- **Style:** no wish was given, so three directions were drawn at one size, 1500 × 500.

## Three directions

1. **Bold typography** ([banner](banners/words-1500x500.html), [PNG](banners/words-1500x500.png)). Two lines of black letters on signal yellow. The reason: it is read first and from furthest away. What it lacks: it
   names a flag and shows none, so the sentence stays a riddle.
2. **Flat colour, flags on a line** ([banner](banners/line-1500x500.html), [PNG](banners/line-1500x500.png)). Y, E and S spell the word, then flag C says it alone, larger than all three. The reason: the picture proves the
   headline, and a line of flags can be cut at both ends and folded into two rows without losing its sense.
3. **Geometric, one flag** ([banner](banners/cloth-1500x500.html), [PNG](banners/cloth-1500x500.png)). Flag C is the whole banner and the words stand in its white bands. The reason: the strongest shape of the three. What it lacks:
   without the letters beside it nobody learns that this flag means yes, and on a tall banner its bands become walls.

**Chosen: the second.** The four sizes run from three times as wide as high to almost twice as high as wide, and only the line of flags keeps its meaning in all of them.

## The four finished banners

The dashed line is the safe zone, the middle ${made.finished[0].safe.w / made.finished[0].W * 100} % of each side. Black boxes are words, the red box is the call, grey boxes are flags. Only flags and the line leave the zone.
The boxes are counted from the outlines of the letters in the font file, not measured by eye. The build stops if a word or the call leaves the zone,
lies over a flag, or if a word runs into the call.

${made.finished.map(one).join('\n')}
How the PNG files are made: a script draws them from the same numbers as the HTML, with the letters as outlines from the font file. They are not
screenshots of a browser. Each has the exact size of its HTML.

The skill asks for less than 20 % of text in an advertisement. The square post has ${(made.finished.find((d) => d.W === d.H).area * 100).toFixed(1)} %: it is a post, not an advertisement, and as an advertisement it would need a smaller headline.

## Type

**Barlow Condensed**, 800, for the headlines. A banner is wide or narrow and rarely both, so the letters must be narrow and heavy: at 100 px the headline's
first line is 671 px long. The family was drawn after the car plates, highway signs, buses and trains of California: letters made to be read at a glance from
far away, as flags are. **Barlow**, 500 and 700, of the same family, is its quiet companion for running text. Both are free under the SIL Open Font License 1.1.

## The flags

The page flies ${flown.length} flags of ${kinds.length} kinds. Each kind is described in words in \`signals/code.json\`, read from the colour chart of the official United States edition of the Code
(${code.url}, page 2 of the PDF). A script turns the words into colours and compares them with the drawing: ${points} points, none
wrong. Points within 2 units of a border between two colours are left out, as are the fold and the curve of the cloth.

| Flag | Described as |
|---|---|
${kinds.map((l) => `| ${l} | ${code.flags[l]} |`).join('\n')}

The light signal in the section on office hours is read back by the same script from the finished page, by a second key, the tree of the code, and not by the table it was drawn from (page 17 of the
same book): long is three times short, a gap between letters is three, a gap between words is seven on a computer and a new row on a phone.

## The page as banners

Every section below the first screen has a proportion from the skill's table. It stands in small type at the lower edge of the section.

| Section | Phone, under 700 px | Tablet, to 1088 px | Computer |
|---|---|---|---|
${ids.map((id) => `| ${id} | ${['phone', 'tablet', 'desk'].map((k) => `${sizes[id][k][0]} × ${sizes[id][k][1]}`).join(' | ')} |`).join('\n')}

The comparison, the answers and the notes on the code are ordinary text under their banners, as tall as they need to be.

## Contrast

| Words | Ground | Ratio |
|---|---|---|
${PAIRS.map((p) => `| ${p.a} | ${p.b} | ${p.r.toFixed(2)} |`).join('\n')}
`
}
