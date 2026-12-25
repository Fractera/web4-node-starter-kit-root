// The one list. Every wheel of the page: its words, which one stands on the line (`at`), or between which two it waits (`open`: the word
// above the line; the next one is under it). `mine` marks a wheel the person has just set. Everything drawn comes from here.
// d — the drum on a wide window (units of 1440), p — the same wheels as bands on a phone (units of 390). S is the size of a word on the
// line, R the radius of the wheel. `W` is the width of the drum; without it the drum is as wide as its words need.
export const HERO = {
  id: 'hero', d: { S: 57, R: 215, W: 1440, right: true }, p: { S: 35, R: 235 },
  wheels: [
    { words: ['Read to me', 'Write down', 'Ask me', 'Remind me', 'Look up', 'Tell me', 'Show me'], at: 3 },
    { words: ['to water it', 'to buy milk', 'to pay rent', 'to call Anna', 'to stretch', 'to book it', 'to go home'], at: 3 },
    { words: ['tonight', 'tomorrow', 'on Monday', 'every Friday', 'every day', 'in a week', 'in May'], at: 3 },
    { words: ['at 6:00', 'at 7:30', 'at 8:00', 'at 9:00', 'at 18:00', 'at 19:00', 'at 20:30', 'at 22:00'], open: 3 },
  ],
}

const J = { S: 40, R: 121 }, JP = { S: 30, R: 215 }
export const JOBS = [
  {
    id: 'place', d: J, p: JP, say: 'Stamps, when I’m near the post office',
    wheels: [
      { words: ['Bread,', 'Batteries,', 'Flowers,', 'Stamps,', 'Paint,', 'Keys,', 'Coffee,'], at: 3 },
      { words: ['before I leave', 'when I land', 'if I pass', 'when I’m near', 'after work', 'on the way to', 'when I leave'], at: 3 },
      { words: ['the station', 'the office', 'the market', 'the post office', 'the school', 'the harbour', 'home'], at: 3, mine: true },
    ],
  },
  {
    id: 'shop', d: J, p: JP, say: 'Build a shop for my candles, with pickup or with delivery',
    wheels: [
      { words: ['Fix a page', 'Draw a menu', 'Build a site', 'Build a shop', 'Add a page', 'Move a site', 'Add prices'], at: 3 },
      { words: ['for my book', 'for our choir', 'for the café', 'for my candles', 'for the club', 'for lessons', 'for tours'], at: 3 },
      { words: ['with a map', 'with a blog', 'with photos', 'with pickup', 'with delivery', 'with prices', 'with a form', 'with a menu'], open: 3 },
    ],
  },
  {
    id: 'todo', d: J, p: JP, say: 'Add paint to the kitchen list',
    wheels: [
      { words: ['Drop tiles', 'Add a lamp', 'Tick shelves', 'Add paint', 'Add screws', 'Tick the sink', 'Add a tap'], at: 3 },
      { words: ['to the hall list', 'to the trip list', 'to Saturday', 'to the kitchen list', 'to the garden list', 'to Monday', 'to the launch'], at: 3, mine: true },
    ],
  },
  {
    id: 'book', d: J, p: JP, say: 'Turn this book into a course of ten lessons',
    wheels: [
      { words: ['Read', 'Send', 'Sum up', 'Turn', 'Print', 'Quote', 'Find'], at: 3 },
      { words: ['that talk', 'my notes', 'this film', 'this book', 'this PDF', 'the guide', 'the file'], at: 3 },
      { words: ['into a page', 'into a plan', 'into a quiz', 'into a course', 'into a list', 'into a talk', 'into a post'], at: 3 },
      { words: ['of a week', 'of 3 parts', 'of 6 parts', 'of 10 lessons', 'of 12 lessons', 'of a month', 'of a year'], at: 3, mine: true },
    ],
  },
  {
    id: 'post', d: J, p: JP, say: 'Write a post on the new menu, in English or in Spanish',
    wheels: [
      { words: ['Count orders', 'Draw a chart', 'Check rivals', 'Write a post', 'Plan a week', 'Sum up sales', 'Fix a title'], at: 3 },
      { words: ['on our prices', 'on the move', 'on the team', 'on the new menu', 'on the sale', 'on opening day', 'on the oven'], at: 3 },
      { words: ['in French', 'in Polish', 'in German', 'in English', 'in Spanish', 'in Dutch', 'in Greek', 'in Welsh'], open: 3 },
    ],
  },
  {
    id: 'basket', d: J, p: JP, say: 'Fill the basket. And wait, or and pay: that wheel is yours',
    wheels: [
      { words: ['Compare prices', 'Find the shop', 'Take the usual', 'Fill the basket', 'Add coffee', 'Pick a time', 'Check the total'], at: 3 },
      { words: ['and ask', 'and count', 'and stop', 'and wait', 'and pay', 'and add tea', 'and look', 'and close'], open: 3 },
    ],
  },
]

export const MEMORY = {
  id: 'memory', d: { S: 104, R: 300, W: 760, right: true, float: true }, p: { S: 60, R: 235 },
  wheels: [{ words: ['1 February', '16 February', '2 March', '14 March', '9 April', '20 May', 'Yesterday'], at: 3 }],
}

export const WHERE = {
  id: 'where', d: { S: 73, R: 215, W: 1440, right: true }, p: { S: 40, R: 235 },
  wheels: [
    { words: ['Notes stay', 'Tasks stay', 'Plans stay', 'Files stay', 'Memory stays', 'Lists stay', 'Drafts stay'], at: 3 },
    { words: ['on a server you rent', 'on your computer', 'in a company’s cloud', 'on somebody’s laptop'], at: 1 },
  ],
}

const O = { S: 42, R: 118, W: 830, right: true, float: true }, OP = { S: 31, R: 215 }
export const TELEGRAM = {
  id: 'telegram', d: O, p: OP,
  wheels: [
    { words: ['You decide', 'The chat shows', 'Telegram gets', 'Nobody gets', 'Your disk keeps'], at: 2 },
    { words: ['what goes out', 'the answer', 'what you send', 'your passwords', 'the rest'], at: 2 },
  ],
}
export const CLAUDE = {
  id: 'claude', d: O, p: OP,
  wheels: [
    { words: ['You ask', 'Memory finds', 'Claude receives', 'You read', 'Your disk keeps'], at: 2 },
    { words: ['in the chat', 'the old note', 'what a task needs', 'the answer', 'all the rest'], at: 2 },
  ],
}

// The hour wheels: 24 hours round the wheel, 15 degrees an hour. `now` stands on the line; an hour closer than 15 degrees to it is left out.
export const HOURS = {
  id: 'hours', d: { S: 53, R: 215, W: 1440, right: true }, p: { S: 36, R: 235 },
  wheels: [
    { hours: 23 + 40 / 60 },
    { words: ['Find a gift', 'Book a table', 'Sort photos', 'Plan the move', 'Draft a letter', 'Pick a school', 'Name the shop'], at: 3, mine: true },
    { hours: 8 },
    { words: ['Two questions', 'Still reading', 'One thing left', 'The plan is ready', 'A draft is here', 'Nothing new', 'All quiet'], at: 3 },
  ],
}

const STEPS_ = ['Chat in Telegram', 'Install', 'Connect your AI']
export const STEPS = {
  id: 'steps', d: { S: 49, R: 118, step: 30, W: 1440, right: true, even: true }, p: { S: 36, R: 225 },
  wheels: [
    { words: STEPS_, at: 1 },
    { words: ['Install', 'Connect your AI', 'Chat in Telegram'], at: 1 },
    { words: ['Connect your AI', 'Chat in Telegram', 'Install'], at: 1 },
  ],
}

export const ASKS = {
  id: 'asks', d: { S: 74, R: 200, W: 1440, right: true }, p: { S: 41, R: 235 },
  wheels: [
    { words: ['Some is', 'A lot is', 'Nothing is', 'Half is', 'All of it is'], at: 2 },
    { words: ['moved', 'booked', 'sent', 'paid', 'posted', 'ordered', 'signed'], at: 3 },
    { words: ['because it’s late', 'just in case', 'to save time', 'without your yes', 'on a guess', 'by surprise', 'in your name'], at: 3 },
  ],
}

// The page's own brief: the eight wheels of the skill, with all their values, in the skill's own order round the wheel.
// `rule` marks the two places the brief left open: the skill's own default stands on the line.
const E = { S: 27, R: 98, W: 1440, right: true, even: true }, EP = { S: 27, R: 235 }
export const BRIEF = [
  {
    id: 'brief-1', d: E, p: EP,
    wheels: [
      { key: 'palette', words: ['navy_and_white', 'earth_tones', 'monochrome_dark', 'light_clean'], at: 1 },
      { key: 'accent', words: ['coral', 'electric_blue', 'emerald', 'muted_sage', 'slate'], at: 2 },
      { key: 'typography', words: ['inter', 'system_ui', 'dm_sans', 'georgia'], at: 2 },
      { key: 'display', words: ['playfair', 'space_grotesk', 'clash_display', 'same_as_body'], at: 1 },
    ],
  },
  {
    id: 'brief-2', d: E, p: EP,
    wheels: [
      { key: 'layout', words: ['two_column', 'asymmetric', 'single_column'], at: 1 },
      { key: 'mood', words: ['editorial', 'professional_minimal', 'playful', 'brutalist'], at: 1 },
      { key: 'density', words: ['compact', 'balanced', 'spacious'], at: 1, rule: true },
      { key: 'exclude', words: ['animations', 'gradients', 'none', 'stock_photos', 'carousel'], at: 2, rule: true },
    ],
  },
]

export const LAST = {
  id: 'last', d: { S: 80, R: 225, step: 30, W: 1440, right: true }, p: { S: 30, R: 235, h: 100 },
  wheels: [{ words: ['Ask me tomorrow', 'Read the code first', 'Get Fractera free', 'Show it to a friend', 'Do it all by hand'], at: 2, button: true }],
}
