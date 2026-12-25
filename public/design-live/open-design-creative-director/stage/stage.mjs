// The one list this page is drawn from. curtain: where it hangs, how wide, how many folds, how high its hem stands above the floor (`hem`),
// how far it goes up (`up`), how much of a thing has to be seen under it (`seen`). thing: which outline (things.mjs), its place, its size.
// left/right: the cloth goes on past the edge of the drawing by that much. least: the scale of the drawing in the smallest window it is used in.
const SIDE = 340 // a phone drawing on a tablet stands in the middle, its curtain still fills the window
const WIDE = 0.755, PHONE = 0.82

export const HERO = {
  id: 'hero', W: 620, H: 600, fit: 'xMinYMax meet', least: 0.7, two: true,
  curtains: [{ x: 0, w: 640, folds: 5, hem: 46, up: 356, right: 1500 }],
  things: [{ is: 'lamp', x: 26 }, { is: 'shopPage', x: 138 }, { is: 'bread', x: 462 }],
  phone: {
    W: 390, H: 318, least: PHONE, two: true, rail: true,
    curtains: [{ x: 0, w: 390, folds: 5, hem: 26, up: 186, left: SIDE, right: SIDE }],
    things: [{ is: 'shopPageSmall', x: 14 }, { is: 'bread', x: 266, k: 0.74 }],
  },
}

// Six stages of unequal width; the widths of one row add up to 1440
const job = (id, W, curtain, things, phone) => ({ id, W, H: 340, least: WIDE, rail: true, curtains: [{ lift: true, ...curtain }], things, phone: { W: 390, H: 270, least: PHONE, ...phone } })
export const JOBS = [
  job('place', 560, { x: 0, w: 440, folds: 5, hem: 238, seen: 0.9 }, [{ is: 'clock', x: 84 }, { is: 'signpost', x: 300 }],
    { rail: true, curtains: [{ x: 0, w: 330, folds: 5, hem: 230, left: SIDE }], things: [{ is: 'clock', x: 14 }, { is: 'signpost', x: 192 }] }),
  job('todo', 340, { x: 74, w: 266, folds: 4, hem: 158, seen: 0.6 }, [{ is: 'todo', x: 28 }],
    { rail: true, curtains: [{ x: 150, w: 240, folds: 4, hem: 150, seen: 0.6, right: SIDE }], things: [{ is: 'todo', x: 56 }] }),
  job('site', 540, { x: 150, w: 390, folds: 4, hem: 270, seen: 0.9 }, [{ is: 'shop', x: 88 }],
    { H: 300, rail: true, curtains: [{ x: 0, w: 390, folds: 4, hem: 256, left: SIDE, right: SIDE }], things: [{ is: 'shop', x: 20 }] }),
  job('course', 460, { x: 262, w: 198, folds: 3, hem: 78, seen: 0.6 }, [{ is: 'lesson', x: 44 }, { is: 'books', x: 292 }],
    { rail: true, curtains: [{ x: 226, w: 164, folds: 3, hem: 74, seen: 0.6, right: SIDE }], things: [{ is: 'lesson', x: 14 }, { is: 'books', x: 244 }] }),
  job('posts', 420, { x: 0, w: 238, folds: 3, hem: 188, seen: 0.7 }, [{ is: 'typewriter', x: 30 }, { is: 'chart', x: 254 }],
    { rail: true, curtains: [{ x: 0, w: 212, folds: 3, hem: 178, seen: 0.7, left: SIDE }], things: [{ is: 'typewriter', x: 12 }, { is: 'chart', x: 226 }] }),
  job('basket', 560, { x: 40, w: 330, folds: 5, hem: 122, seen: 0.55 }, [{ is: 'cart', x: 110 }, { is: 'pay', x: 416 }],
    { rail: true, curtains: [{ x: 0, w: 258, folds: 4, hem: 118, seen: 0.55, left: SIDE }], things: [{ is: 'cart', x: 26 }, { is: 'pay', x: 282 }] }),
]

export const MEMORY = {
  id: 'memory', W: 760, H: 440, least: 0.78, rail: true,
  curtains: [{ x: 138, w: 622, folds: 5, hem: 258, seen: 0.9, right: 600 }],
  things: [{ is: 'tree', x: 8 }, { is: 'tent', x: 176 }, { is: 'placard', x: 540 }],
  phone: {
    W: 390, H: 240, least: PHONE, rail: true,
    curtains: [{ x: 70, w: 320, folds: 4, hem: 152, seen: 0.9, right: SIDE }],
    things: [{ is: 'tent', x: 6, k: 0.68 }, { is: 'placard', x: 242, k: 0.71 }],
  },
}

export const HOME = {
  id: 'home', W: 1440, H: 560, least: WIDE, set: 'house', house: { l: 290, r: 1150, wall: 400, peak: 528, eave: 50 },
  curtains: [{ x: 508, w: 434, folds: 5, hem: 126, seen: 0.55, top: 398 }],
  things: [{ is: 'door', x: 346, name: 'Telegram' }, { is: 'drawers', x: 552 }, { is: 'desk', x: 708 }, { is: 'door', x: 992, name: 'Claude' }],
  phone: {
    W: 390, H: 308, least: PHONE, set: 'house', house: { l: 8, r: 382, wall: 238, peak: 284, eave: 6 },
    curtains: [{ x: 124, w: 142, folds: 3, hem: 72, seen: 0.55, top: 236 }],
    things: [{ is: 'door', x: 32, k: 0.71, name: 'Telegram' }, { is: 'desk', x: 135, k: 0.6 }, { is: 'door', x: 280, k: 0.71, name: 'Claude' }],
  },
}

export const NIGHT = {
  id: 'night', W: 720, H: 430, least: WIDE, rail: true,
  curtains: [{ x: 0, w: 720, folds: 6, hem: 20 }],
  things: [{ is: 'request', x: 150, front: true }],
  phone: { W: 390, H: 250, least: PHONE, rail: true, curtains: [{ x: 0, w: 390, folds: 5, hem: 16, left: SIDE, right: SIDE }], things: [{ is: 'request', x: 14, k: 0.86, front: true }] },
}
export const MORNING = {
  id: 'morning', W: 720, H: 430, least: WIDE, rail: true,
  curtains: [{ x: 0, w: 720, folds: 6, hem: 346 }],
  things: [{ is: 'lectern', x: 276 }],
  phone: { W: 390, H: 290, least: PHONE, rail: true, curtains: [{ x: 0, w: 390, folds: 5, hem: 232, left: SIDE, right: SIDE }], things: [{ is: 'lectern', x: 132, k: 0.72 }] },
}

// One curtain, three heights: a hand's width, half, whole
const three = (w, hems, folds) => hems.map((hem, i) => ({ x: i * w, w, folds, hem }))
export const STEPS = {
  id: 'steps', W: 1440, H: 440, least: WIDE, rail: true,
  curtains: three(480, [46, 172, 346], 4),
  things: [100, 580, 1060].map((x) => ({ is: 'computer', x })),
  phone: { W: 390, H: 190, least: PHONE, rail: true, curtains: three(130, [18, 74, 142], 3).map((c, i) => ({ ...c, left: i === 0 ? SIDE : 0, right: i === 2 ? SIDE : 0 })), things: [11, 141, 271].map((x) => ({ is: 'computer', x, k: 0.42 })) },
}

export const ASKS = {
  id: 'asks', W: 760, H: 470, least: 0.78, rail: true,
  curtains: [{ x: 0, w: 640, folds: 5, hem: 82 }],
  things: [{ is: 'cart', x: 40 }, { is: 'parcel', x: 282 }, { is: 'postbox', x: 474 }, { is: 'cord', x: 682, y: 104, len: 304, hangs: true }],
  phone: {
    W: 390, H: 270, least: PHONE, rail: true,
    curtains: [{ x: 0, w: 330, folds: 4, hem: 50, left: SIDE }],
    things: [{ is: 'cart', x: 8, k: 0.6 }, { is: 'parcel', x: 140, k: 0.6 }, { is: 'postbox', x: 244, k: 0.6 }, { is: 'cord', x: 342, y: 64, len: 144, hangs: true }],
  },
}

// The curtain is up over the comparison: only its hem is left, and the plain floor
const hem = (id, H, up, folds, pH, pUp) => ({ id, W: 1440, H, bare: true, curtains: [{ x: 0, w: 1440, folds, hem: up }], phone: { W: 390, H: pH, bare: true, curtains: [{ x: 0, w: 390, folds: 5, hem: pUp, left: SIDE, right: SIDE }] } })
export const PLAIN = hem('plain', 104, 12, 13, 66, 10)

export const CHAIR = {
  id: 'chair', W: 420, H: 420, least: 0.8, rail: true,
  curtains: [{ x: 0, w: 300, folds: 3, hem: 250 }],
  things: [{ is: 'chair', x: 150 }],
  phone: { W: 390, H: 230, least: PHONE, rail: true, curtains: [{ x: 0, w: 270, folds: 4, hem: 176, left: SIDE }], things: [{ is: 'chair', x: 130, k: 0.72 }] },
}
export const BACK = {
  id: 'back', W: 620, H: 440, least: 0.78, rail: true,
  curtains: [{ x: 250, w: 370, folds: 3, hem: 104, seen: 0.6, right: 500 }],
  things: [{ is: 'ladder', x: 60 }, { is: 'bucket', x: 330 }],
  phone: { W: 390, H: 300, least: PHONE, rail: true, curtains: [{ x: 190, w: 200, folds: 3, hem: 98, seen: 0.6, right: SIDE }], things: [{ is: 'ladder', x: 28, k: 0.92 }, { is: 'bucket', x: 246, k: 0.92 }] },
}
export const LAST = {
  id: 'last', W: 1440, H: 520, rail: true, curtains: [{ x: 0, w: 1440, folds: 11, hem: 424 }],
  phone: { W: 390, H: 300, rail: true, curtains: [{ x: 0, w: 390, folds: 5, hem: 240, left: SIDE, right: SIDE }] },
}
export const ALL = [HERO, ...JOBS, MEMORY, HOME, NIGHT, MORNING, STEPS, ASKS, PLAIN, CHAIR, BACK, LAST]
