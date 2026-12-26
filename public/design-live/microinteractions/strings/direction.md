# The string: how this page was drawn

The page was drawn by the rules of the skill `microinteractions` of wondelai/skills (version 1.6.0, MIT). The skill retells the book «Microinteractions» by Dan Saffer, who did not write the skill. Every rule quoted here is the skill's, taken from its files and not from the book. Numbers come from the scripts in `strings/`; where a judgement is ours, it says so.

## The idea

Strings are stretched across the page. One is pulled aside and held at a peg: it waits for you. Your yes lets it go. It swings a few times, each time less, and lies straight. Everything that is done is a straight, still string.

- That is the skill: a trigger you can see, one simple rule, an answer as large as the event, and an end.
- It is Fractera too: the assistant prepares and holds, and only you let go.
- Yellow-green means «waits for you» and nothing else. {{n_held}} strings on the page wait; the button «Yes» and the pegs share their colour. The buttons that call to install are pale.
- The words are the landing of Fractera. The idea lives in the drawing and in small captions.

The idea, the colours and the scene came with the task. The typeface, the shape of each string, the timing inside its limits and the captions were our choice.

## One press, as measured

A browser without a window, 1440 x 900, {{pictures}} pictures in the length of one press, one every {{between}} ms. Five presses in a row; this is the one in the middle by its length. The clock starts when the finger comes down.

| ms | What happens |
|---|---|
| 0 | the finger comes down on «Yes» |
| {{answers}} | the first picture in which the peg and the button have changed |
| {{gone}} | the request has faded; only now may the string pass through its place |
| {{leaves}} | the first picture in which the string has left the peg |
| {{told}} | «Now it books them and tells you when it is done.» stands in the place of the request |
| {{still}} | the string lies straight and still |

| Swing | ms | px from its rest |
|---|---|---|
{{sizes}}

Each swing is planned to have {{share}} % of the one before it, and half a swing takes {{half}} ms. The plan is {{total}} ms from the click to the still string: {{fade}} for the request, the rest for the string. «Undo» takes {{back}} ms, planned {{undo}}.

In every picture of both movements the ends of the string stay where they are ({{ends}} px off), the string is two straight lines or one smooth arc, and it never comes nearer than {{nearest}} px to a word that can be seen.

## The four parts

1. **Trigger.** A button with a word, at the peg that holds the string. It is always there; nothing hides behind a gesture. The peg takes a firmer hold when a mouse moves over the scene. That is an extra, and the button does without it.
2. **Rules.** Yes lets go. Undo pulls it back. The last press wins. A second Yes asks for what is already so and changes nothing.
3. **Feedback.** First the peg and the button, then the string, then one line of words. The string is the largest thing on the screen because a yes is the largest thing a person does here.
4. **Loops and modes.** No loop: the scene is the same the hundredth time. No mode: Yes never becomes another button, and Undo has a place of its own, so a double press cannot take back what the first one said.

## The states

Look, words, what a press does and how each state ends: `STATES.md`. Nothing is sent from this page, so «slow», «refused» and «no answer» cannot happen on it. They are drawn once, in the section about the open code, and named there as a drawing.

## The ten steps, in short

1. **Replay what happens now.** Done on the page as first drawn, commit `{{firstCommit}}`, with the same camera.
2. **Test every belief.** We believed that nothing moves after a key. The script found that the request still faded in after Escape. It does not any more.
3. **Match undo to what can be reversed.** Here everything can be, because nothing has gone. In real use the words must change once the tickets are booked: from then on Undo may not promise that they are not.
4. **Refused is not «no answer».** Two drawings: one is back at the peg, the other has a gap. Their words differ in what is known.
5. **Signals where the attention is.** At the finger first, then in the place where the request was read.
6. **Compare ways before choosing.** A string that goes quiet without moving can be missed. A string that moves with its request still there crosses the words. So: the request goes, then the string.
7. **Odd input.** There is none: one button.
8. **Settle every state.** `STATES.md`.
9. **The risk of the fix.** After «Yes» the button lost its pill, so that it does not look as if it waited. The risk is that it is no longer seen as a button. It is not one any more: only Undo can be pressed.
10. **Test the failure that was recorded.** The windows in which «Undo» was cut or touched other words are measured with all the others.

## A second press, a press in the middle

{{triedN}} tries by mouse, finger and key. After each the script looks at the string, the request, the words and both buttons.

| What was pressed | By | What must happen | What did |
|---|---|---|---|
{{tried}}

Escape outside the scene does nothing to it, and a page that scrolls under a still mouse does not wake it.

A mouse walked to «Yes» and «Undo» in small steps at 1280, 1440 and 1920 px and pressed the place where the button stood when it set off: the scene and the button moved by {{moved}} px. In a copy broken on purpose the scene moved by {{jumped}} px, and the walk refused it. {{things}} things to press were passed over by the mouse, and none gave way.

## The eight questions, twice

The skill counts: yes / 8 x 10, rounded. The answers are ours, for both.

### As first drawn, commit `{{firstCommit}}`, unchanged: {{firstYes}} of 8, {{firstScore}} of 10

| Question | | Why |
|---|---|---|
{{firstRows}}

### Finished: {{lastYes}} of 8, {{lastScore}} of 10

| Question | | Why |
|---|---|---|
{{lastRows}}

Mended in between: the look of a «Yes» that has been said; the place and the size of «Undo» in a narrow window; the fade after a key. Outside the eight questions: the string as thick as a hand was cut in the middle of the page and now comes from the edge of the window; words stood too near to strings that were not theirs; the first screen moved when the font came late; the buttons of the first screen did not fit a small phone.

Ten of ten is a low bar for one button. It says that no question was answered with a no, and not that nobody could do it better.

## Where the skill and this page do not agree

- **A second channel.** The skill likes sound or vibration behind what is seen. Here there is neither: a page that rings is a rude guest. The second signal is words, and a screen reader is told them.
- **Help that fades with use.** This page remembers nothing about a visitor, so nothing can fade. There is no help to take away either.
- **One or two signature moments.** Here there is exactly one. No other thing on the page moves.
- **Animations under 500 ms.** Its checklist asks for that. The string needs {{still}} ms to be still, because three swings that can be seen take their time. Nobody waits for it: the words are there after {{told}} ms, and every press is taken at once.
- **Easing from a table.** The string follows one sum, a swing that loses the same share each time, and not an ease-in or an ease-out.
- **100, 200, 300 or 500 ms.** Its list of durations is not ours; the times follow from the swing.
- **A primary button at the right or the bottom.** Ours stands where the string is held.

## The strings

One list, `strings/list.mjs`, drawn by one script. {{n_strings}} strings: {{n_held}} held, {{n_still}} straight, {{n_swing}} in a swing, {{n_thin}} thin ones to the outside, {{n_loose}} loose, {{n_cut}} with a gap. The one of the night counts as straight; it is, between its swings. The scripts refuse a held string that is quiet or hardly pulled, a yellow-green thing that does not wait, more held ones than were promised, neighbours of the same thickness or at the same distance, a gap at a peg over 1 px (the largest found: {{gap}}), a string nearer than 16 px to a word that is not its own, a spelled number that nobody counted, a line across an opening of the house, and a string of Telegram or Claude that goes further in than a little behind its own opening.

- The heights of the night are true: one thing done is one step of height, and the places are the clock.
- The press in the section about the open code is true to its time: a string stands where its milliseconds are. Its heights are true among each other. Its milliseconds are the measured ones; the drawing itself stands at the planned ones.

## The typeface

Special Gothic, by Alistair McCready, SIL OFL 1.1, one variable file of {{kb}} KB. Tall letters, straight sides, tight spacing: it looks stretched, as the strings are. Its width can be changed, so headlines stand at 78.5 % (one at 75.5 %) and text at 100 % without a second file. Its zero is plain. Set as large and as tight as this, its words run together, so a space in a heading is 0.155 of the size wider than in the file, and the letters are a little narrower to keep every line as long as it was. The script reads the free ground between {{spacesN}} pairs of words from pictures of the page: the smallest is {{words}} of the size of the letters, and less than 0.2 is refused. In a sheet of six it was set beside Host Grotesk, Funnel Display, Mozilla Headline, Instrument Sans and Anybody; the choice was made by eye.

Until the file arrives, a font of the device stands in its place, resized to the width of our own words on the first screen:

| Spare | For | Resized to |
|---|---|---|
{{spare}}

With the file held back for more than a second the first screen moved by {{late}} at most, at 320, 360, 390, 430, 820 and 1440 px, and no line changed its place. 0.1 is where it begins to be bad.

## Colours, measured

Two decimals, never rounded up to a pass. The lowest pair of words read from a picture of the page is {{lowest}} : 1.

| Pair | Colours | Ratio | Needs |
|---|---|---|---|
{{pairs}}

Every state has a shape besides its colour: pulled, straight, swinging, or with a gap.

## Windows

Opened at {{windows}} px, at 200 % zoom and with less motion asked for; before «Yes», after it and after «Undo». The smallest text is {{smallest}} px. A button keeps {{air}} px or more of free ground. «Yes» ends at {{yes390}} px in a window of 390 x 844, at {{yes360}} px in 360 x 640 and at {{yes320}} px in 320 x 640. On a phone, after a key and where less motion is asked for, everything changes at once.

## What was not checked

- Real devices: no phone, no tablet, no Safari, no Firefox, no Windows. The milliseconds are those of one computer without a screen. The first number is the picture in which the change is there; the light of a real screen comes a little later.
- A screen reader. The words are there for it; nobody listened.
- A phone lying on its side: «Yes» is not on its first screen.
- People. Whether somebody who does not know the idea sees that the string waits, we have not asked.
