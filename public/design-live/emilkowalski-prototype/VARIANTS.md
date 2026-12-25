# How the assistant asks for your yes: three variants of one control

Made on 2026-12-25 with the skill `prototype` of Emil Kowalski (https://github.com/emilkowalski/skills, MIT), by its own phases. The control
stands on the first screen of [the page](index.html). This is a study of one control and not a picture of the app: Fractera asks by a card
with a button in Telegram.

## 1. Scope

The brief in one sentence: a control that stands under a finished piece of work, on a web page, for a finger, a mouse and the keys, and lets
one person say «yes, send it out» without ever saying it by accident.

One piece only. The skill allows one thing in a run, so the page around the control is its surroundings, not a fourth variant.

## 2. Recon

- **Stack:** one static HTML file, no framework, no library.
- **Tokens:** ground `#43123B`, track `#74336A`, the dark of the night `#28081F`, words `#FFE4EC`, thumb `#FFC29A`, and `#FF5B5B` only for what
  waits for the person now. 4 of the 16 thumbs on the page wear it.
- **Type:** Nunito alone, 900 for headings, buttons and words on a track, 550 for text. The ends of its strokes are round, like the ends of a
  track, and it stays open and legible at 900. No page of this showcase had used it. No second family: the quiet voice is the same one, lighter.
- **Personality:** friendly and very plain. Large flat shapes, no gradient, no shadow.
- **Context:** the control is the largest thing on the first screen, under the headline and the two buttons. On a phone it runs off the right edge.

## 3. Directions

The axis is the way of answering. Track, words and colours are the same in all three; what differs is what your hand does.

1. **Slide**: the thumb goes to the other end.
2. **Tap**: one press.
3. **Hold**: press and keep.

## 4. Build

- The three stand behind the author's own picker, one at a time, at full size. Its markup, its styles and its wiring are taken out of `track/PICKER.md`,
  a copy of the author's file, when the page is built. The build stops if a line of them is lost.
- Motion: the thumb goes to the end in 260 ms by `transform`, with the skill's own curve, `cubic-bezier(0.23, 1, 0.32, 1)`. The change from one
  variant to another has no motion. On a phone, and for a person who asked for less motion, the thumb is there at once.
- When a mouse really moves over the scene the waiting thumb answers in 180 ms, by `transform`: in «Slide» it goes 10 px to the right, in «Tap» it
  grows by 3 %, in «Hold» it gives way by 3 %. It goes back when the mouse leaves. A scroll under a still mouse does not start it, nor does a phone,
  a wish for less motion or a thumb that is held.
- «Hold» takes 900 ms. That is not an animation but the length of the press, shown as a ring. The ring is two halves that rotate, so it is
  `transform` too. On a phone it closes in eight steps.

## 5. The table

| # | Variant | Axis | When it is the right choice | Its cost |
| --- | --- | --- | --- | --- |
| 1 | Slide | The thumb goes to the other end | The yes cannot be taken back: a payment, a letter to a client | The slowest with a mouse. Nothing says «drag me» but three lines on the thumb and the sentence below. On a phone the last bit is short, about 48 px of 390 |
| 2 | Tap | One press | You say yes twenty times a day and each one can be undone | A pocket or a hurried finger can do it too. All the safety lies in «Undo» |
| 3 | Hold | Press and keep, the ring of time closes | One hand on a phone, a yes that matters, no room for a long track | Nobody discovers it without reading. It is hard for a hand that trembles, and a screen reader that sends a plain click cannot give the yes at all |

All three share one more cost: a control this large pushes everything else down. The skill leaves the choice to the person, so no favourite is
named here.

## The hands and the keys

| | Finger or mouse | Keys |
| --- | --- | --- |
| Slide | Drag the thumb. Let go early and it goes back | Arrow keys, four presses, or End. An arrow back takes the yes back |
| Tap | Press | Enter or Space |
| Hold | Press and keep. Let go early and the ring is empty | Keep Enter or Space down |
| Back | «Undo» | «Undo», or Escape |

The picker listens to 1, 2, 3 and to the left and right arrows. While «Slide» has the focus the arrows move the thumb instead: the author's rule is
that the picker ignores keys inside an input, and the slider is one.

## What of PICKER.md could not be kept, and why

- **`position: fixed`** became `absolute`: the pill stands under the control. A pill fixed to the window would follow the visitor down a page of ten more
  sections and lie on its buttons.
- **No replay button and no divider.** This is the author's own condition: they belong only where an animation can be played again. Here nothing
  moves before you do. The key R still puts the variant back to its beginning.
- **The place to press is 44 px high.** The button stays 28 px as written; an invisible `::after` around each of the three names adds 8 px above and
  below and 1 px at each side, half of the gap between two names, so none lies over another. It is one rule of the page, outside the copied styles.
- **The pill's highlight does not slide on a phone.** On this showcase nothing moves on a phone by itself.
- **The first variant is already in the page** when it opens, so the page reads without scripts. It is not mounted a second time, and the address gets
  `?v=` only after the first switch.
- **The control keeps the focus** when you switch by the keys. The reference wiring loses it.
- **Hard rule 5, clean up after the choice,** is not done: here the study itself is what we show.

## The drawing around it

One script draws the page from one list, `track/list.mjs`: 18 tracks, 16 thumbs. It measures 1969 distances at eleven window widths from 320 to
1920 px. It stops when a thumb covers a word, when a word is wider than its track, or when a thumb further down the page stands further to
the left than the one before it and the list gives no reason. The list gives two: the walk begins again after the first screen, and on a phone
the six jobs use the whole width. The smallest word on a track is 13.9 px at 320 px.

| Words | Ground | Contrast |
| --- | --- | --- |
| words | ground | 12.65 |
| words | track | 7.24 |
| words | night | 15.34 |
| ground | thumb | 9.68 |
| night | wait | 6.03 |
| ground | words | 12.65 |
| thumb | ground | 9.68 |
| the picker’s quiet name | its pill | 6.23 |
