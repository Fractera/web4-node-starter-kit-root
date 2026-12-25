# The plan of this page

Written before the code, by the process of the Frontend Design skill (anthropics/skills, `skills/frontend-design/SKILL.md`): a plan, a
review of the plan against the brief, what changed and why, then the build and a look in the mirror. 25 December 2026.

## The brief in three lines

- **Subject:** Fractera, a personal AI assistant you talk to in Telegram. It runs on your own computer or server.
- **Audience:** a person whose day is full, who has never written code and does not want to start.
- **The one job of the page:** they understand that they speak, the assistant prepares, and nothing is paid, posted or sent without
  their yes. Then they install.

The core of the node gave the subject's object with the task: a voice note in Telegram, drawn very large, each bar a real word. The
plan below is how it was made into a page.

## First plan

**Colour.** White ground, navy ink, a blue accent, green for success.

**Type.** Nunito, 400 and 800: round ends, like the bars.

**Layout.** Headline at the left, a voice note card at the right, six cards of jobs under it.

```
+--------------------------------------------+
| Headline headline          +-------------+ |
| headline                   | > ||||||||| | |
| [button]                   | [yes] [no]  | |
|                            +-------------+ |
|  +------+   +------+   +------+            |
|  | job  |   | job  |   | job  |            |
|  +------+   +------+   +------+            |
+--------------------------------------------+
```

**Principles.** Friendly, light, a wave as the picture.

## The review

The question of the skill: would I have drawn the same for any similar page? I held the plan against three other subjects: a podcast
app, a dictation tool, a call centre. It fits all three without a change. So it was not a plan for this page.

| Part | What was generic | What changed, and why |
|---|---|---|
| The wave | Random bars: a picture of sound that says nothing | Every bar is one word of a real request, and its height is the number of its letters. Change the sentence and the drawing changes |
| The first screen | Text at the left, a card at the right | No card. The wave crosses the whole window and leaves by both edges |
| The jobs | Six equal cards | Six requests of unequal length: a row is as long as what the person said |
| Colour | Navy, blue and a green tick belong to any service | Pale sky, because people talk to it outdoors, on the way home. Aubergine for words not heard yet, persimmon for words already heard and for what you press. Leaf green has one meaning: you agreed |
| Type | Nunito is picked for looking friendly, on any page | Radio Canada, drawn for a public broadcaster, a house whose material is the spoken word. One family, two weights far apart |
| Labels | A small label over each heading | None. A stretch of silence, low dots, says that one part has ended |
| Numbers | 01, 02, 03 on the benefits | Only the three steps of the install are numbered: they are a sequence |

## The plan that was built

**Colour**

| Name | Value | Use |
|---|---|---|
| Sky | `#CDE6F5` | the ground, everywhere |
| Window | `#EAF5FC` | the inside of the house, text on a pressed bar |
| Aubergine | `#3A1245` | words not heard yet, all text |
| Persimmon | `#C2370F` | words already heard, and what you press |
| Leaf | `#1C7038` | only what is agreed |
| Haze | `#8DB0C9` | words that are not in question, and silence |

Flat colours. No shadow anywhere.

**Type.** Radio Canada, variable, SIL Open Font License. Text at 350, headings at 700, nothing between. Text 18 px, lines under 66
characters. Headings are set tight and left aligned, in one colour.

**Layout.** Everything is left aligned to one margin. Only the wave breaks the margin.

```
 Say it in Telegram.
 Your assistant gets it ready.
 lead                                [Get Fractera free]

.. (>) | |i|| |I|i |||I| |i||I| |i|I||    the post,   [   ] ....
.. (>) | |||| ||||| |||| ||||| ||||||||    ready       [Yes] ....
.. (>) | |i|| |I|i |||I| |i||I| |i|I||                 [   ] ....
 the whole sentence, in words

. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
 the next section
```

**Principles**

1. One bold thing, the wave. Everything beside it is quiet: no photographs, no cards, no icons beyond play and pause.
2. A bar is a word that somebody says. The two exceptions are buttons, each the last bar of its wave.
3. Silence separates. Between two sections there is a line of dots and nothing else.
4. The page moves only when a person presses play or points at a bar. On a phone it does not move at all.
5. Green appears where a person has said yes, and nowhere else.

## The look in the mirror

The skill ends with advice: look once more and take one thing off. The page was opened at widths from 320 to 1920 pixels.

- **Taken off:** the three remembered words stood twice, over their bars and again as headings under them. On a wide screen only the
  words over the bars are left.
- **Mended:** the last button had grown into a ball and no longer read as a bar. It is a bar again, tall and wide.
- **Mended:** on a tablet the result squeezed the wave until its bars touched. The wave now has the whole line, the result stands under it.
- **Mended:** on a phone the bars were wider than the shortest word was tall, so the drawing lied about one-letter words. Now one letter
  is one circle.
- **Left as it is:** the page has one ground from top to bottom. A second ground colour would have been a second loud thing.
