// What is printed on the papers. The six jobs carry the names of the jobs; the small lines under them are invented examples.
const name = (t) => `<h3>${t}</h3>`, list = (...l) => `<ul role="list">${l.map((t) => `<li>${t}</li>`).join('')}</ul>`, till = (...l) => `<dl>${l.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`
export const WORDS = {
  j1: name('Reminds you at the right time and place'),
  j2: name('Builds sites and shops on your domain'),
  j3: name('Runs your projects and <span class="whole">to-dos</span>') + list('Book the hall', 'Ask Tomas for chairs', 'Print the flyer', 'Thank the band'),
  j4: name('Turns books into courses') + `<p>Your bread book, in four lessons</p>` + `<ol role="list"><li>1. Flour and water</li><li>2. Rye</li><li>3. The oven</li><li>4. <s>Cakes</s> {{Buns}}</li></ol>`,
  j5: name('Writes posts, <br>tracks competitors, <br>crunches data') + '<p>“Fresh rye from six on Saturday.”</p>',
  j6: name('Shops for you, and you press the pay button') + till(['Flour, 10 kg', '14.20'], ['Yeast', '2.60'], ['Rye, 5 kg', '9.70'], ['Sesame', '3.90'], ['Salt', '1.10'], ['<b>Total</b>', '<b>31.50</b>']),
  files: '<b>Files</b>', calendar: '<b>Calendar</b>', memory: '<b>Memory</b>', keys: '<b>Keys</b>',
  n1: '“Eleven for dinner. How?”', n2: 'Chairs in the house: eight', n3: 'Table plans drawn', n4: 'Chair hire compared', n5: 'Two shops ruled out', n6: 'Menu cut to one pot',
  s2: '<p>Call Mum on Sunday at six.</p>', s3: '<p>Call Mum on Sunday at six. <b>Set it?</b></p>',
}
export const ASKS = { j5: 'Post it?', j6: 'Pay?' } // the question that stands under a waiting line of the table
export const WAYS = ['Hire three chairs', 'Eat in two sittings', 'Supper standing up']
export const ASK = '<p id="ask">The flyer for <br>Saturday is ready. <br>Send it to <br>the printer?</p>'
export const HERE = 'Only you write on this line.', THEN = 'It goes to the printer at nine.'
