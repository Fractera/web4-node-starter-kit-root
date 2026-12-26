# Every state of «Yes»

Durations, sizes and tries were read from the page in a browser by `strings/measure.mjs`, 1440 x 900. The words are those of the page.

| State | On this page | Look | Words | What a press does | How it ends |
|---|---|---|---|---|---|
| Rest | yes | the string is pulled into a corner and held, yellow-green; «Yes» is a filled pill | «Tickets for two, Friday at eight. Book them?» | Yes lets go | by a press |
| A mouse over the scene | yes, with a mouse | the peg is a quarter larger | the same | the same | when the mouse leaves |
| Press | yes | the peg is smaller and darker, the button darker, after {{answers}} ms | the same | it is being pressed | when the finger is lifted |
| Waiting for the string | yes | the request fades, the string is still held but quiet; it leaves after {{leaves}} ms | none, for a moment | Undo takes it back | by itself |
| Swinging | yes | one smooth arc, {{swings}} swings, the first {{top1}} px high | «Now it books them and tells you when it is done.» after {{told}} ms | Undo pulls it down from where it is | by itself |
| Repeat press | yes | nothing changes | the same | nothing: it is already so | at once |
| Done | yes | straight, still and quiet after {{still}} ms; «Yes» has no pill and lies on a short straight string | the same | Undo takes it back; Yes does nothing | by Undo |
| Opposite press midway | yes | the string turns where it is | the words of the last press | the last press wins | in the state of the last press |
| Reversal | yes | the string is pulled to its peg, held after {{back}} ms | the request comes back when the string is at the peg | Yes lets go from where it is | at rest |
| By a key, on a phone, with less motion | yes | the same looks, without the way between them | the same | the same | at once |
| Slow | no, only drawn | one low arc that is not still yet | «Still booking. You can stop it.» | in real use: stop | with an answer or without one |
| Refused | no, only drawn | back at the peg, yellow-green | «Those seats are gone. Nothing is booked. Take row nine?» | in real use: a new yes to a new request | by a press |
| No answer | no, only drawn | a straight string with a gap | «We don’t know yet if it is booked. We ask again with the same number, so it is never booked twice.» | in real use: none is needed | with an answer |
| Restart, return | yes | the page begins at rest | the request | Yes lets go | nothing is remembered |

«Slow», «refused» and «no answer» cannot happen here, because this page sends nothing.

## The swings, in pixels

| Way | ms after the finger | px from its rest |
|---|---|---|
{{sizes}}

## Tried

| What was pressed | By | What must happen | What did |
|---|---|---|---|
{{tried}}

One rule for every pair of presses that cross: the last one wins.
