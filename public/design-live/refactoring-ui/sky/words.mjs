// The words that stand on balloons, on tags and beside them.
const name = (...l) => `<h3>${l.join(' <br>')}</h3>`
const hour = (t, ...l) => `<p><time>${t}</time> <br>${l.join(' <br>')}</p>`
export const WORDS = {
  j1: name('Reminds you', 'at the right', 'time and place'),
  j2: name('Builds sites', 'and shops on', 'your domain'),
  j3: name('Runs your', 'projects', 'and to-dos'),
  j4: name('Turns', 'books into', 'courses'),
  j5: name('Writes posts,', 'tracks', 'competitors,', 'crunches data'),
  j6: name('Shops for you,', 'and you press', 'the pay button'),
  keys: '<b>Keys</b>', files: '<b>Files</b>', memory: '<b>Memory</b>', calendar: '<b>Calendar</b>',
  n1: hour('00:20', 'Voice note', 'written down'), n2: hour('01:45', 'First names', 'thought up'), n3: hour('02:40', 'Taken ones', 'crossed out'), n4: hour('04:35', 'Web addresses', 'looked up'), n5: hour('06:10', 'Short list', 'made'),
  o1: '<b>Crumb</b>', o2: '<b>Oven</b>', o3: '<b>Monday</b>',
  send: '<b>Send?</b>',
  s3: '<p>Call Mum <br>on Sunday <br>at six. <br><b>Set it?</b></p>',
  last: '<p>It waits <br>for your yes.</p>',
}
export const ASK = '<p id="ask"><span>The new menu <br>is ready.</span> <br><b>Post it?</b></p>'
