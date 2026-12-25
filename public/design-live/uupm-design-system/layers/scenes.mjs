// What hangs where. Kinds: request (you asked), ready (it prepared), waiting (it needs your yes). `at` is a place along an arm; the
// pivots are not written here, draw.mjs counts them. `wide` stands on a computer, `narrow` on a phone or a tablet.
import { cut, arm, mobile } from './draw.mjs'

const YES = { word: 'Yes', undo: 'Undo', back: ['Agreed.', 'It goes out at 18:00.'], at: 26 }
const wait = (w, h, { at = YES.at, ...o }) => cut('post', 'waiting', 'wing', w, h, ['The shop post is ready.', 'Publish it at 18:00?'], { yes: { ...YES, at }, ty: -24, ...o })
const LINK = 'https://fractera.ai'

export const SCENES = {
  hero: {
    label: 'It all hangs on your yes',
    wide: { w: 1040, h: 720, x: 430, words: 893, tree: arm('top', [
      [0, arm('left', [
        [0, wait(318, 224, { drop: 262 })],
        [182, cut('dentist', 'ready', 'disc', 146, 146, ['Dentist,', 'Tuesday', '09:00'], { drop: 48 })],
      ], { drop: 78, rise: 20, sway: true })],
      [466, arm('right', [
        [0, cut('anna', 'waiting', 'drop', 146, 196, ['Call', 'Anna', 'back?'], { drop: 130, ty: 16 })],
        [200, arm('low', [
          [0, cut('hotel', 'request', 'leaf', 256, 152, ['Find a hotel', 'near the station'], { drop: 270, ty: 0, tx: -4 })],
          [150, cut('course', 'ready', 'blade', 300, 116, ['Your book', 'is a course'], { drop: 44, tx: -36 })],
        ], { drop: 66, rise: 16 })],
      ], { drop: 38, rise: 22 })],
    ], { drop: 46, rise: 32 }) },
    narrow: { w: 390, h: 590, x: 195, tree: arm('top', [
      [0, wait(236, 206, { drop: 236, ty: -34, lines: ['The shop post', 'is ready. Publish', 'it at 18:00?'], at: 34, below: cut('hotel', 'request', 'blade', 236, 84, ['Find a hotel', 'near the station'], { drop: 30, tx: -8 }) })],
      [128, arm('right', [
        [0, cut('dentist', 'ready', 'disc', 118, 118, ['Dentist,', 'Tuesday', '09:00'], { drop: 26 })],
        [106, cut('anna', 'request', 'drop', 88, 126, ['Call', 'Anna'], { drop: 84, ty: 12, below: cut('milk', 'ready', 'disc', 92, 92, ['Milk,', 'bread'], { drop: 26 }) })],
      ], { drop: 26, rise: 14 })],
    ], { drop: 20, rise: 18 }) },
  },
  is: {
    label: 'What is: everything hangs on you',
    wide: { w: 1440, h: 540, x: 950.4, tree: arm('is', [
      [0, cut('load', 'request', 'wing', 520, 300, ['The idea from the walk.', 'The deal over dinner.', 'The milk. The next launch.', 'All in one head.'], { drop: 40, mid: true })],
      [700, cut('you', 'waiting', 'disc', 110, 110, ['You'], { drop: 60 })],
    ], { drop: 80, rise: 24, tilt: -13, pivot: 480 }) },
    narrow: { w: 390, h: 370, x: 195, tree: arm('is', [
      [0, cut('load', 'request', 'wing', 226, 196, ['The walk idea.', 'The dinner deal.', 'The milk.', 'All in one head.'], { drop: 50 })],
      [186, cut('you', 'waiting', 'disc', 84, 84, ['You'], { drop: 40 })],
    ], { drop: 60, rise: 14, tilt: -13, pivot: 56 }) },
  },
  could: {
    label: 'What could be: each thing finds its place',
    wide: { w: 1440, h: 440, x: 950.4, tree: arm('could', [
      [0, cut('idea', 'ready', 'leaf', 310, 170, ['The idea waits,', 'sorted, at your desk'], { drop: 70, ty: 0, tx: -4 })],
      [290, cut('milk', 'ready', 'drop', 152, 200, ['Milk is', 'on the', 'list'], { drop: 130, ty: 14 })],
      [560, cut('deal', 'ready', 'blade', 320, 116, ['The deal keeps', 'its own topic'], { drop: 210, tx: -10 })],
      [770, cut('free', 'waiting', 'disc', 180, 180, ['You,', 'hands free'], { drop: 40 })],
    ], { drop: 60, rise: 34 }) },
    narrow: { w: 390, h: 430, x: 195, tree: arm('could', [
      [0, cut('milk', 'ready', 'drop', 110, 148, ['Milk is', 'listed'], { drop: 30, ty: 12, below: cut('idea', 'ready', 'leaf', 164, 108, ['The idea', 'is sorted'], { drop: 30, ty: 0, tx: -4 }) })],
      [186, cut('free', 'waiting', 'disc', 146, 146, ['You,', 'hands free'], { drop: 110 })],
    ], { drop: 36, rise: 20 }) },
  },
  jobs: {
    label: 'Six jobs on one arm',
    wide: { w: 1440, h: 580, x: 950.4, tree: arm('jobs', [
      [0, cut('remind', 'ready', 'disc', 158, 158, ['Reminds you', 'at the', 'right time'], { drop: 60 })],
      [112, cut('book', 'ready', 'drop', 160, 216, ['Turns', 'a book into', 'a course'], { drop: 210, ty: 18 })],
      [354, cut('write', 'request', 'wing', 292, 186, ['Writes posts,', 'tracks competitors,', 'crunches data'], { drop: 44, below: cut('todo', 'waiting', 'leaf', 280, 164, ['Runs your projects', 'and to-dos'], { drop: 44, ty: 0, tx: -4 }) })],
      [810, cut('site', 'request', 'wing', 350, 236, ['Builds sites', 'and shops on', 'your own domain'], { drop: 40, mid: true, below: cut('shop', 'waiting', 'blade', 340, 146, ['Shops for you.', 'You press pay.'], { drop: 44, tx: -16 }) })],
    ], { drop: 60, rise: 44 }) },
    narrow: { w: 390, h: 660, x: 195, tree: arm('jobs', [
      [0, cut('remind', 'ready', 'disc', 136, 136, ['Reminds', 'you at the', 'right time'], { drop: 22, below: cut('write', 'request', 'wing', 168, 172, ['Writes posts,', 'tracks rivals,', 'crunches data'], { drop: 30, below: cut('shop', 'waiting', 'disc', 160, 160, ['Shops', 'for you. You', 'press pay'], { drop: 30 }) }) })],
      [172, cut('todo', 'waiting', 'leaf', 166, 118, ['Runs your', 'to-dos'], { drop: 60, ty: 0, tx: -4, below: cut('site', 'request', 'wing', 172, 164, ['Builds sites', 'and shops on', 'your domain'], { drop: 34, below: cut('book', 'ready', 'drop', 136, 180, ['Turns', 'a book into', 'a course'], { drop: 30, ty: 16 }) }) })],
    ], { drop: 30, rise: 20 }) },
  },
  memory: {
    label: 'You forgot it. It is still hanging there',
    wide: { w: 1440, h: 440, x: 950.4, tree: arm('memory', [
      [0, cut('old', 'ready', 'wing', 160, 122, ['12 March:', 'Anna rides', 'a 54'], { drop: 200 })],
      [880, cut('ask', 'waiting', 'wing', 330, 214, ['Which bike size', 'does Anna need?'], { drop: 60, mid: true })],
    ], { drop: 50, rise: 36 }) },
    narrow: { w: 390, h: 390, x: 195, tree: arm('memory', [
      [0, cut('old', 'ready', 'wing', 148, 124, ['12 March:', 'Anna rides', 'a 54'], { drop: 190 })],
      [146, cut('ask', 'waiting', 'wing', 196, 156, ['Which bike', 'size does', 'Anna need?'], { drop: 30 })],
    ], { drop: 36, rise: 18 }) },
  },
  home: {
    label: 'It hangs from your own ceiling',
    wide: { w: 760, h: 620, x: 380, room: true, tree: arm('home', [
      [0, arm('home-a', [
        [0, cut('files', 'ready', 'wing', 190, 136, ['Your files'], { drop: 130 })],
        [150, cut('keys', 'request', 'disc', 100, 100, ['Keys'], { drop: 34 })],
      ], { drop: 40, rise: 16 })],
      [310, arm('home-b', [
        [0, cut('notes', 'waiting', 'drop', 122, 164, ['Notes'], { drop: 130, ty: 12 })],
        [160, cut('mem', 'ready', 'leaf', 180, 112, ['Memory'], { drop: 60, ty: 2 })],
      ], { drop: 40, rise: 16 })],
    ], { drop: 40, rise: 24 }) },
    narrow: { w: 390, h: 490, x: 195, room: true, tree: arm('home', [
      [0, cut('files', 'ready', 'wing', 136, 108, ['Your files'], { drop: 130 })],
      [90, cut('keys', 'request', 'disc', 84, 84, ['Keys'], { drop: 30 })],
      [180, cut('mem', 'ready', 'leaf', 132, 96, ['Memory'], { drop: 110, ty: 2 })],
    ], { drop: 24, rise: 18 }) },
  },
  hours: {
    label: 'Said at 23:40. Ready at 07:00',
    wide: { w: 1440, h: 440, x: 950.4, tree: arm('hours', [
      [0, cut('late', 'request', 'blade', 400, 176, ['23:40', 'Compare three offers', 'for the kitchen'], { drop: 50, tx: -10, mid: true })],
      [600, cut('early', 'ready', 'wing', 330, 230, ['07:00', 'The table is ready.', 'Which one?'], { drop: 90, mid: true })],
    ], { drop: 50, rise: 34, halves: true }) },
    narrow: { w: 390, h: 370, x: 195, tree: arm('hours', [
      [0, cut('late', 'request', 'wing', 160, 150, ['23:40', 'Compare', 'three offers'], { drop: 30 })],
      [162, cut('early', 'ready', 'disc', 158, 158, ['07:00', 'The table', 'is ready'], { drop: 120 })],
    ], { drop: 36, rise: 18, halves: true }) },
  },
  steps: {
    label: 'Ready in three steps',
    wide: { w: 1440, h: 520, x: 950.4, tree: arm('steps', [
      [0, arm('steps-a', [
        [0, cut('install', 'ready', 'disc', 204, 204, ['1. Install', 'Give Claude on', 'your computer', 'one link'], { drop: 40 })],
        [290, cut('connect', 'ready', 'wing', 290, 190, ['2. Connect', 'Sign in with your', 'Claude subscription'], { drop: 130 })],
      ], { drop: 40, rise: 24 })],
      [574, cut('chat', 'waiting', 'wing', 390, 264, ['3. Chat', 'Open Telegram and say', 'what you need. That is it.'], { drop: 120 })],
    ], { drop: 40, rise: 34 }) },
    narrow: { w: 390, h: 660, x: 195, tree: arm('steps', [
      [0, cut('install', 'ready', 'disc', 164, 164, ['1. Install', 'Give Claude', 'one link'], { drop: 16 })],
      [116, cut('connect', 'ready', 'wing', 208, 156, ['2. Connect', 'your Claude', 'subscription'], { drop: 190, below: cut('chat', 'waiting', 'wing', 208, 156, ['3. Chat', 'in Telegram.', 'That is it.'], { drop: 30 }) })],
    ], { drop: 36, rise: 18 }) },
  },
  last: {
    label: 'All of it is ready. One thing is yours',
    wide: { w: 1440, h: 520, x: 950.4, tree: arm('last', [
      [0, arm('last-a', [
        [0, arm('last-b', [
          [0, cut('l-list', 'ready', 'disc', 134, 134, ['Shopping', 'list'], { drop: 120 })],
          [180, cut('l-post', 'ready', 'leaf', 196, 124, ['The post', 'for 18:00'], { drop: 40, ty: 0, tx: -4 })],
        ], { drop: 36, rise: 14 })],
        [330, arm('last-c', [
          [0, cut('l-course', 'ready', 'drop', 134, 178, ['Course,', '8 lessons'], { drop: 130, ty: 16 })],
          [196, cut('l-hotel', 'ready', 'blade', 226, 104, ['Two hotels'], { drop: 40, tx: -8 })],
        ], { drop: 60, rise: 14 })],
      ], { drop: 36, rise: 20 })],
      [622, cut('go', 'press', 'wing', 420, 262, ['Get Fractera', 'free'], { drop: 110, big: true, href: LINK })],
    ], { drop: 40, rise: 36 }) },
    narrow: { w: 390, h: 420, x: 195, tree: arm('last', [
      [0, cut('l-list', 'ready', 'disc', 108, 108, ['Shopping', 'list'], { drop: 20, below: cut('l-post', 'ready', 'disc', 108, 108, ['Post at', '18:00'], { drop: 30 }) })],
      [164, cut('go', 'press', 'wing', 204, 196, ['Get', 'Fractera', 'free'], { drop: 130, big: true, href: LINK })],
    ], { drop: 36, rise: 18 }) },
  },
}

function room(w, h, narrow) {
  // the owner's house in section: roof, two walls, a floor, a table with the computer, the open door
  const m = narrow ? 10 : 24, eave = narrow ? 64 : 92, floor = h - 10, door = narrow ? 118 : 150
  const t = narrow ? 128 : 250, desk = narrow ? 104 : 190
  return `<g class="room"><path class="walls" d="M${w - m} ${floor - door}V${eave}L${w / 2} 4L${m} ${eave}V${floor}H${w - m}"/><path d="M${m} ${eave}H${w - m}"/>` +
    `<path d="M${w - m} ${floor - door}h${narrow ? -34 : -52}v${door}"/>` +
    `<path d="M${t} ${floor}v-56h${desk}v56"/><path d="M${t + desk / 2 - 34} ${floor - 62}h68l-7 -42h-54z"/></g>`
}
export function drawAll() {
  const out = {}
  for (const [name, s] of Object.entries(SCENES)) for (const size of ['wide', 'narrow']) {
    const d = s[size], ceiling = d.room ? (size === 'wide' ? 92 : 64) : 0
    out[`${name}-${size}`] = mobile({ name: `${name}-${size}`, w: d.w, h: d.h, x: d.x, tree: d.tree, label: `Fractera | ${s.label}`, cls: size, extra: d.room ? room(d.w, d.h, size === 'narrow') : '', top: ceiling, axis: size === 'wide' && !d.room && name !== 'last' })
  }
  return out
}
