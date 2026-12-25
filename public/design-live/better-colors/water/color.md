# The colours of this page

This file is the record of one run of the skill `better-colors` from jakubkrehel/skills on 2026-12-25. The ramps in part 2 are computed by `water/ramps.mjs`. The numbers in parts 4 and 5 are read by `water/measure.mjs` from the finished page, opened in a browser without a window at {{windows}} px. The reports in parts 6 and 7 were written by the agent that built the colours.

## 1. What was decided before the first value

- **Two ramps and nothing else.** One neutral ramp and one accent ramp. The page shows no danger, no warning and no success, so it has no ramp for them.
- **Ice and cherry.** Every step of the neutral ramp has the hue 228, every step of the accent the hue 15. They stand 147 degrees apart; two hues nearer than 15 degrees would count as one colour.
- **One meaning.** Cherry is your yes, given or asked for. A coloured vessel has it, a drop asks for it. No heading, no link and no ornament is cherry.
- **The steps are numbered by their job**, as in the second of the two ways the skill describes (Radix), because a job survives a change of theme and a lightness does not.
- **OKLCH in the code.** The skill calls it the best default for a new system. Hex stands here beside it for tools that want it.
- **One family, Anek Latin**, in two weights. It is clear, a little narrow in its heavy cut, so the headline can be large beside a glass, and its zero is plain. The skill has nothing to say about type.

## 2. The first layer: two ramps

Lightness is the first number in the brackets, colour the second, hue the third. The words on a step are step 11 or white. The last two columns are their contrast on it: WCAG 2, and Lc by APCA, where a minus means light words on a dark ground.

### Ice, the neutral ramp

| Step | OKLCH | Hex | Job on this page | Words on it | WCAG 2 | Lc |
|---:|---|---|---|---|---:|---:|
{{ice}}

### Cherry, the accent ramp

The same lightness as the ice step with the same number. Steps 1, 10, 11 and 12 do not exist: no job on the page needs them.

| Step | OKLCH | Hex | Job on this page | Words on it | WCAG 2 | Lc |
|---:|---|---|---|---|---:|---:|
{{cherry}}

At step 9 the colour asked for lies outside sRGB. The script lowered its chroma from 0.16 to 0.158 and kept hue and lightness.

### The night

The night is not the day turned round. It has its own cherry, {{calm}}: the hue of the day, three quarters of its colour, and the lightness of step 7, so that a drop can be seen on the dark ground. The water of the night starts at step 10 and climbs to step 3, one step an hour, so its dark layers stay apart from the ground, step 12.

The script refuses a ramp whose hue wanders, whose light end does not step by 0.04 to 0.05, whose neighbours are nearer than 0.03 or further than 0.1, or whose colour does not peak in the middle.

## 3. The second layer: jobs

The page touches only these names. The build stops when a value of the first layer stands inside the page, when a token is used outside its job, or when a step or a token has no use.

| Name | By day |
|---|---|
{{tokens}}

| Name | By night |
|---|---|
{{dark}}

One place is an exception: the two glasses that show the ramps paint each layer with its own step, because the step itself is what they show.

## 4. Every pair of words and ground

Read from pictures of the finished page with its words made invisible, before and after «Yes», at 360, 390, 1000 and 1440 px. The place is the one with the smallest letters of that pair. The lowest pair has {{lowest}}.

### By day

| Place | Colours | WCAG 2 | Lc | Smallest size |
|---|---|---:|---:|---:|
{{daypairs}}

### By night

| Place | Colours | WCAG 2 | Lc | Smallest size |
|---|---|---:|---:|---:|
{{nightpairs}}

### Lines and drops

| What | Colours | WCAG 2 | Lc |
|---|---|---:|---:|
{{lines}}

## 5. One filled action per view

Counted at every height of the window in steps of 40 px, over the page itself.

| Window | Heights | Most filled actions at once | Heights with none |
|---|---:|---:|---:|
{{filled}}

Two things to press are filled on the whole page: «Yes» on the first screen and «Get Fractera free» at the end. The other buttons are outlines. The band of the design studio that every page of this showcase carries under its own end is not part of the page and is not counted; it has a red button of its own, which can stand in one view with the last drop.

All {{vessels}} vessels come from one list (`water/list.mjs`), drawn by one script. It refuses a coloured vessel with a drop, a clear one that waits without a drop, a drop where nothing waits, a coloured one with no yes behind it, a layer that leaves the outline, a layer that is not a step, and an outline whose two halves are not mirror images or whose ends do not meet. A word that does not belong to a vessel keeps {{near}} px from it.

## 6. The first report

The page as first drawn, unchanged, is commit 1ab177b; the line numbers belong to it. {{first}} findings: {{high}} high, {{medium}} medium, {{low}} low. Every location is in `public/better-colors/water/`.

### Measure the rendered pair, then report

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| HIGH | `ramps.mjs:5`, `build.mjs:50` | Step 11 on cherry step 6: 4.32, the words of the layer «6» in the glass of the accent ramp | At least 4.5: step 6 lighter in both ramps, from 0.63 to 0.645 | Words of 15 px need 4.5 to be read |
| MEDIUM | `list.mjs:17` | Notes of the memory on ice step 6: 4.78 by WCAG 2, Lc 39 by APCA | No note on step 6; the vessel goes from step 5 to step 7 | WCAG 2 lets it pass, but Lc 60 is the least for labels, and a middle tone makes small words tiring |

### One color, one meaning

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| MEDIUM | `page.html:31`, `page.html:173` | «Get Fractera free» is an outline on the first screen and a filled drop at the end | One look for one action | The same words look like a second choice in one place and like the main one in the other |

### Use a token only in its role

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| LOW | `page.css:74` | A button takes `--color-bg-page` for its ground | A token of its own, `--color-bg-control` | The day the page gets another ground the buttons would change with it |

### Name primitives by hue, semantics by role

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| LOW | `page.css:9`, `page.css:10`, `page.css:17` | `--color-water-rim`, `--color-accent-water-rim` and the names beside them | `--color-bg-layer-rim`, `--color-accent-layer-rim` | They were named for the first drawing that used them, and left the grammar of the other names |

### Match the project's color system

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| LOW | `ramps.mjs:25` | White is the one hex among OKLCH values | `oklch(1 0 0)` | One system has one notation |

**«Block»**

One finding is `HIGH`.

## 7. The second report

The page as it stands. Four findings are mended. Two remain, one of them mended only in part, both on purpose, with the reason in part 8.

### Measure the rendered pair, then report

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| MEDIUM | `list.mjs`: `memory`, `neutral`, `accent` | Small words on steps 5 and 6: Lc 39 to 52, while WCAG 2 gives 4.59 to 6.53 | Lc 60 | A middle tone holds back every word on it, dark or white |

### One color, one meaning

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| MEDIUM | `page.html`: the first screen, the last section | «Get Fractera free» is an outline on the first screen and a filled drop at the end | One look for one action | The same words look like a second choice in one place and like the main one in the other |

**«Approve»**

No `HIGH` remains; the rest stays in the table as work to do.

Not verified:

- A real screen in daylight, a real telephone, Safari and Firefox.
- A screen with more colours than sRGB. The page declares none, so such a screen shows the same values.
- The setting «more contrast» of a system: the page has no values of its own for it.
- How the two hues look to a person who sees red and green alike. The state of a vessel is also told by its drop and by the words beside it.

## 8. Rules this page does not follow

1. **Small words on the middle steps.** The skill says it itself: near a lightness of 0.75 even black reaches only about Lc 60. A ramp shown as water has middle steps, and each has to carry its own number. The first report moved the notes off step 6. One note stays on step 5.
2. **One look for one action.** On the first screen the filled place belongs to «Yes», and the skill allows one filled action to a view. So the call beside it is an outline. At the end nothing else asks, and there it is the drop.
3. **The tint of the neutral.** The skill gives 0.005 to 0.02 of chroma, taken from the hue of the accent. Ours goes up to 0.04 and has a hue of its own. The neutral here is water, and it had to be seen as clear and cold beside the cherry.
4. **Fine steps up to 200.** The light end holds them. The gap from step 5 to 6 is 0.065, a little under the 0.07 the skill names for the middle, since step 6 had to become lighter.

Three things asked for a closer look:

- **A dark part is its own palette.** The accent was tuned by hand after the swap: less colour, more light. White words on it would have 5.26, but no words stand on it.
- **15 degrees.** Our two hues are far apart. Were the accent a red with a hue near 15 and the page had a warning in red, they would count as one, and the skill would ask for another treatment.
- **A pair that fails is reported and left alone.** The skill changes a colour only when asked. This task asked, so the table has a column «After» that was carried out.

## 9. What a script cannot say

Whether the cherry is the right cherry, and whether the water looks clear. Still pictures of the page were looked at. The agent that built the colours also judged them.
