// The words that stand on drawers, and what the first review found (written after that review, from the page as first drawn).
const job = (h, p) => `<h3>${h}</h3><p>${p}</p>`
const hour = (t, p) => `<p><time>${t}</time> <span>${p}</span></p>`
export const SLOTS = {
  j1: job('Reminds you at the right time and place', 'At six o’clock, or when you open the app near the shop.'),
  j2: job('Builds sites and shops on your domain', 'Say what you sell, and the pages get ready.'),
  j3: job('Runs your projects and <span class="whole">to-dos</span>', 'You see what is done and what is left.'),
  j4: job('Turns books into courses', 'Send the book. Lessons come back.'),
  j5: job('Writes posts, tracks competitors, crunches data', 'You read the draft. It goes out on your yes.'),
  j6: job('Shops for you, and you press the pay button', 'The basket is packed. The rest is up to you.'),
  files: '<b>Files</b>', calendar: '<b>Calendar</b>', memory: '<b>Memory</b>', keys: '<b>Keys</b>',
  send: '<b>Send?</b>',
  n1: hour('00:20', 'Voice note written down'), n2: hour('01:45', 'Nine openings drafted'), n3: hour('02:40', 'Six of them dropped'),
  n4: hour('04:35', 'The three left made shorter'), n5: hour('06:10', 'Names and dates checked'), n6: hour('07:00', 'Three ready for you'),
  o1: '<p>“My first shop closed in nine weeks.”</p>', o2: '<p>“Who here has ever sold a broken chair?”</p>', o3: '<p>“I counted the empty tables.”</p>',
  first: '<p>Call Mum on Sunday at six. <b>Set it?</b></p>',
  last: '<a class="go" href="https://fractera.ai">Get Fractera free</a><p>A personal AI assistant in Telegram, on your own computer or server.</p>',
  f1: job('Domain', 'What the world of the product is made of. A cabinet, a front line, a pull, a paper label, a tray of cards, an empty slot.'),
  f2: job('Colour world', 'What you would see if you stood there. Stained oak, oak rubbed lighter by hands, the dark of an open slot, paper, worn paper, and one apricot thing left out for you.'),
  f3: job('Signature', 'The one thing only this product could have. A drawer stands out, and your yes slides it home.'),
  f4: job('Defaults', 'Three obvious choices, turned down. A phone with a chat beside the headline. Six equal cards with icons. Soft shadows and many accents.'),
}
export const FOUND = [
  ['Two open drawers ran into one.', 'Posting and paying met as one orange field. A dark seam parts them now.'],
  ['The question was too quiet.', '“Post it?” was half the size of the sentence before it. It is what you answer, so both are one size now.'],
  ['On a phone “Yes” did nothing.', 'An empty layer lay over the button. No eye could see it, the measuring did. It is gone.'],
]
