# AUDIT — this page, two rounds

By the skill `design-system` (affaan-m/ecc), modes 2 and 3, on 2026-12-25. The marks are the agent's judgment; the numbers under them are
counted by `measure.mjs`. The page was looked at in Chrome at 320, 360, 393, 820, 1100, 1280, 1440 and 1920 px.

| # | Dimension | First | Now | Example | Fix | Where |
|---|---|---|---|---|---|---|
| 1 | Color consistency | 9 | 9 | No color is typed by hand outside the tokens. | Nothing to fix. | index.html:19 |
| 2 | Typography hierarchy | 7 | 8 | Names under the section numbers were 13 px, lost beside figures of 107. | Now 22 and 15 px. Figures on the fan still follow the chip. | index.html:129 |
| 3 | Spacing rhythm | 6 | 8 | 51 distances were typed by hand. | 30 are left, mostly the shape of the fan. | index.html:76 |
| 4 | Component consistency | 7 | 8 | Buttons, rivets and slides each kept their own numbers. | They share one set of parts. | index.html:70 |
| 5 | Responsive behavior | 5 | 8 | At 1920 px three marks ran off the top. At 1100 px the words touched the fan. | Marks move down by what the screen cuts off. | index.html:94 |
| 6 | Dark mode | 2 | 6 | There was no dark theme at all. | The ground turns at night. The pigments stay as bright as by day. | index.html:45 |
| 7 | Animation | 9 | 9 | The fan opens once, on a computer only. A phone stands still. | Nothing to fix. | index.html:258 |
| 8 | Accessibility | 8 | 8 | The weakest contrast is 4.57 to 1, the norm is 4.5. | Not fixed: on a small phone the chips are narrow to tap. | index.html:93 |
| 9 | Information density | 6 | 6 | Ten sections make a long page. | Not fixed. A deck of ten chips needs ten. | index.html:286 |
| 10 | Polish | 7 | 8 | The closed deck stood off the margin, its pin missed the rivets. | Both stand in line now. | index.html:253 |

Together: 66 of 100, then 78 of 100.

## The slop check

| Sign | On this page |
|---|---|
| Gradients on everything | none |
| Purple to blue | none; ultramarine is a flat pigment |
| Glass cards | none |
| Rounded corners where they do not belong | chips and buttons 6 px, sections none, holes and rivets round |
| Animations on scroll | none; one opening at load, on a computer |
| Centered hero over a stock gradient | no: words at the left, the fan at the right, a flat ground |
| A sans-serif stack with no personality | Saira at 125 % width; the reading face is quiet on purpose |

The band after the page's end (the showcase's own three buttons) is not part of this design and was not audited.

## The count

```
contrast azurite/chalk 4.57 · cinnabar/chalk 4.77 · malachite/chalk 5.01 · slate/chalk 6.14 · madder/ink 6.94 · umber/chalk 7.27 · ultramarine/chalk 8.12 · orpiment/ink 10.02 · booth/ink 11.91 · booth-night/chalk 12.58 · ink/chalk 15.37 · chalk/ink 15.37
colors by hand in the styles: 0 · gradients: 0 · shadows: 0
px by hand in the styles: 30 · 6px×2 2px×1 44px×1 52px×1 56px×1 34px×1 76px×1 22px×4 0px×3 11px×2 92px×1 104px×2 68px×1 1px×4 240px×1 300px×2 340px×1 14px×1
type outside the scale: 3 rules (sized by the chip of the fan)
hover rules 9 · focus-visible 4 · active 1 · keyframes 1 · dark true
words top: 166
words scene: 127
words day: 114
words steps: 83
words jobs: 72
words telegram: 67
words memory: 86
words data: 84
words compare: 68
words answers: 123
words audit: 299
words end: 11
```

First round, the same count: 51 px values by hand, no dark theme.
