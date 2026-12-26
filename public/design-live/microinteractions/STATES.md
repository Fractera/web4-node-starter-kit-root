# Every state of «Yes»

Durations, sizes and tries were read from the page in a browser by `strings/measure.mjs`, 1440 x 900. The words are those of the page.

| State | On this page | Look | Words | What a press does | How it ends |
|---|---|---|---|---|---|
| Rest | yes | the string is pulled into a corner and held, yellow-green; «Yes» is a filled pill | «Tickets for two, Friday at eight. Book them?» | Yes lets go | by a press |
| A mouse over the scene | yes, with a mouse | the peg is a quarter larger | the same | the same | when the mouse leaves |
| Press | yes | the peg is smaller and darker, the button darker, after 3 ms | the same | it is being pressed | when the finger is lifted |
| Waiting for the string | yes | the request fades, the string is still held but quiet; it leaves after 110 ms | none, for a moment | Undo takes it back | by itself |
| Swinging | yes | one smooth arc, 4 swings, the first 85.6 px high | «Now it books them and tells you when it is done.» after 277 ms | Undo pulls it down from where it is | by itself |
| Repeat press | yes | nothing changes | the same | nothing: it is already so | at once |
| Done | yes | straight, still and quiet after 735 ms; «Yes» has no pill and lies on a short straight string | the same | Undo takes it back; Yes does nothing | by Undo |
| Opposite press midway | yes | the string turns where it is | the words of the last press | the last press wins | in the state of the last press |
| Reversal | yes | the string is pulled to its peg, held after 312 ms | the request comes back when the string is at the peg | Yes lets go from where it is | at rest |
| By a key, on a phone, with less motion | yes | the same looks, without the way between them | the same | the same | at once |
| Slow | no, only drawn | one low arc that is not still yet | «Still booking. You can stop it.» | in real use: stop | with an answer or without one |
| Refused | no, only drawn | back at the peg, yellow-green | «Those seats are gone. Nothing is booked. Take row nine?» | in real use: a new yes to a new request | by a press |
| No answer | no, only drawn | a straight string with a gap | «We don’t know yet if it is booked. We ask again with the same number, so it is never booked twice.» | in real use: none is needed | with an answer |
| Restart, return | yes | the page begins at rest | the request | Yes lets go | nothing is remembered |

«Slow», «refused» and «no answer» cannot happen here, because this page sends nothing.

## The swings, in pixels

| Way | ms after the finger | px from its rest |
|---|---|---|
| up | 225 | 85.6 |
| down | 374 | 25.6 |
| up | 507 | 7.7 |
| down | 646 | 2.3 |

## Tried

| What was pressed | By | What must happen | What did |
|---|---|---|---|
| «Yes» by Enter | key | at once, nothing moves | as promised |
| Enter again | key | at once, nothing moves | as promised |
| Escape | key | at once, nothing moves | as promised |
| «Yes» twice at once | finger | at once | as promised |
| «Yes» by Space, Tab, «Undo» by Space | key | at once, nothing moves | as promised |
| Enter and Escape as fast as it goes | key | at once, nothing moves | as promised |
| Escape in the middle of the swing | mouse, then key | back at the peg at once | as promised |
| «Yes» again while the string swings | finger | at once | as promised |
| «Yes» twice at once | mouse | stays yes, nothing happens twice | as promised |
| «Yes» again when it is still | finger | at once | as promised |
| «Undo» while the request fades | finger | at once | as promised |
| «Undo» in the middle of the swing | finger | at once | as promised |
| «Yes» again while the string swings | mouse | stays yes, the swing goes on | as promised |
| «Yes» while it is pulled down | finger | at once | as promised |
| «Yes», «Undo», «Yes» as fast as it goes | finger | at once | as promised |
| «Yes» again when it is still | mouse | stays yes | as promised |
| «Undo» while the request fades | mouse | back at the peg | as promised |
| «Undo» in the middle of the swing | mouse | pulled down from where it is | as promised |
| «Yes» while it is pulled down | mouse | let go from where it is | as promised |
| «Yes», «Undo», «Yes» as fast as it goes | mouse | the last press wins | as promised |

One rule for every pair of presses that cross: the last one wins.
