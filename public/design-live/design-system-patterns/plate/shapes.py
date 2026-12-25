# The one list of shapes. Every drawing of the page stands here: the plate's outline, each shape cut out of it (kind, place, size), what is
# filled and what is bare, and where the sheet lies. cut.py draws it, checks it and writes cuts.json; nothing is drawn by hand elsewhere.
# "d" is a drawing for a window of 700 px and wider, in units of a window of 1440; "m" is the one for a phone, in units of a window of 390.
import math

FAR = 60  # how far a plate goes on past the edge of its picture, where the window cuts it


def box(x0, y0, x1, y1):
    return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]


def round_right(x0, y0, x1, y1, n=48):  # a band with a round right end
    r, cy = (y1 - y0) / 2, (y0 + y1) / 2
    return [(x0, y0)] + [(x1 - r + r * math.cos(a), cy + r * math.sin(a)) for a in [math.pi * (k / n - .5) for k in range(n + 1)]] + [(x0, y1)]


def row(x, gap, items):  # shapes one after another: (id, kind, y, w, h, filled)
    out = []
    for i, kind, y, w, h, on in items:
        out.append((i, kind, x, y, w, h, on))
        x += w + gap
    return out


# How the night is laid out: minutes from 23:40 to 7:00
NIGHT = ('23:40', '7:00', 440, 20)
# A real month: 9 October 2025 was a Thursday, the 1st a Wednesday
DAY = (2025, 10, 9)

LIST = {
    # a shape: (id, kind, x, y, width, height, filled). "sheet" is what the sheet covers; "slide" is how far it goes after the yes
    'hero': {
        'd': dict(size=(730, 742), bridge=13, stripe=66, plate=box(0, 0, 730 + 330, 742), slide=462,
                  shapes=[('shop', 'shop', 40, 40, 410, 338, False), ('bubble', 'bubble', 500, 44, 188, 158, True), ('clock', 'clock', 498, 232, 190, 190, True),
                          ('leaf', 'leaf', 44, 432, 176, 208, True), ('parcel', 'parcel', 268, 420, 200, 220, True), ('letter', 'letter', 516, 462, 316, 208, True)],
                  sheet=[box(474, 0, 1600, 742), box(0, 399, 474, 742)]),
        'm': dict(size=(390, 420), bridge=8, stripe=34, plate=box(20, 0, 390 + 170, 420), slide=248,
                  shapes=[('shop', 'shop', 40, 20, 212, 186, False), ('bubble', 'bubble', 282, 20, 92, 78, True), ('clock', 'clock', 280, 118, 96, 96, True),
                          ('leaf', 'leaf', 40, 240, 92, 112, True), ('parcel', 'parcel', 156, 236, 104, 116, True), ('letter', 'letter', 284, 252, 156, 104, True)],
                  sheet=[box(266, 0, 860, 420), box(20, 223, 266, 420)]),
    },
    'jobs': {
        'd': dict(size=(1440, 316), bridge=13, stripe=66, plate=box(-FAR, 0, 1440 + FAR, 316),
                  shapes=row(56, 32, [('remind', 'pin', 44, 146, 226, True), ('todo', 'list', 74, 172, 168, True), ('site', 'browser', 48, 250, 214, True),
                                      ('course', 'book', 92, 224, 148, True), ('posts', 'horn', 56, 200, 188, False), ('basket', 'basket', 62, 178, 186, False)]),
                  sheet=[box(20, 20, 960, 296)]),
        'm': dict(size=(150, 1330), bridge=8, stripe=34, plate=box(0, 0, 150 + FAR, 1330),
                  shapes=[('remind', 'pin', 26, 22, 98, 146, True), ('todo', 'list', 24, 252, 104, 104, True), ('site', 'browser', 20, 474, 114, 116, True),
                          ('course', 'book', 18, 706, 116, 84, True), ('posts', 'horn', 22, 902, 108, 106, False), ('basket', 'basket', 18, 1130, 116, 122, False)],
                  sheet=[box(8, 8, 200, 850)]),
    },
    'memory': {
        'd': dict(size=(800, 664), bridge=13, stripe=30, plate=box(-FAR, 0, 780, 664), month=dict(x=40, y=184, cell=82, high=70, gap=22, grow=4), title=(40, 100, 62), sheet='day'),
        'm': dict(size=(390, 340), bridge=8, stripe=17, plate=box(-FAR, 0, 370, 340), month=dict(x=20, y=92, cell=37, high=37, gap=11, grow=1.5), title=(20, 46, 31), sheet='day'),
    },
    'home': {
        'd': dict(size=(940, 640), bridge=13, stripe=66, plate=[(230, 640), (230, 330), (470, 0), (760, 0), (1000, 330), (1000, 640)],
                  shapes=[('house', 'house', 366, 58, 498, 530, True)], slits=[('Telegram', 382, 24), ('Claude', 500, 24)], slit_from=262, words=(172, 30),
                  sheet=[box(240, 50, 900, 600)]),
        'm': dict(size=(390, 330), bridge=8, stripe=34, plate=[(120, 330), (120, 176), (232, 0), (322, 0), (450, 201), (450, 330)],
                  shapes=[('house', 'house', 168, 28, 214, 274, True)], slits=[('Telegram', 196, 13), ('Claude', 250, 13)], slit_from=134, words=(92, 16.5),
                  sheet=[box(126, 24, 392, 310)]),
    },
    'night': {
        'd': dict(size=(1440, 250), bridge=13, stripe=66, plate=box(-FAR, 0, 1440 + FAR, 250), slit=(64, 1376, 92, 176), hours=(218, 29), ends=(66, 50), sheet='night'),
        'm': dict(size=(390, 150), bridge=8, stripe=24, plate=box(-FAR, 0, 390 + FAR, 150), slit=(20, 370, 52, 104), hours=(132, 16.5), ends=(38, 27), sheet='night'),
    },
    'asks': {
        'd': dict(size=(1180, 300), bridge=13, stripe=66, plate=round_right(-FAR, 0, 1170, 300),
                  shapes=[('habit', 'cup', 64, 44, 226, 212, True), ('people', 'people', 350, 56, 250, 188, True), ('first', 'flag', 672, 48, 180, 204, True), ('ask', 'question', 930, 40, 150, 220, False)],
                  sheet=[box(20, 20, 890, 280)]),
        'm': dict(size=(390, 124), bridge=8, stripe=24, plate=round_right(-FAR, 0, 376, 124),
                  shapes=[('habit', 'cup', 20, 22, 82, 80, True), ('people', 'people', 116, 26, 88, 70, True), ('first', 'flag', 224, 20, 64, 82, True), ('ask', 'question', 304, 23, 50, 78, False)],
                  sheet=[box(6, 10, 298, 114)]),
    },
    'key': {
        'd': dict(size=(700, 168), bridge=13, stripe=44, plate=[(70, 0), (700 + FAR, 0), (700 + FAR, 168), (0, 168)], shapes=[('key', 'key', 108, 32, 520, 104, True)], sheet=[box(80, 20, 660, 148)]),
        'm': dict(size=(330, 92), bridge=8, stripe=24, plate=[(36, 0), (330 + FAR, 0), (330 + FAR, 92), (0, 92)], shapes=[('key', 'key', 54, 16, 254, 60, True)], sheet=[box(44, 10, 320, 82)]),
    },
    'steps': {
        'd': dict(size=(1440, 500), bridge=13, stripe=66, plate=[(-FAR, 176), (420, 176), (420, 88), (880, 88), (880, 0), (1330, 0), (1330, 500), (-FAR, 500)],
                  shapes=[('1', 'one', 100, 220, 0, 236, True), ('2', 'two', 500, 134, 0, 322, True), ('3', 'three', 950, 46, 0, 410, True)], sheet=[box(20, 20, 1310, 480)]),
        'm': dict(size=(390, 194), bridge=8, stripe=28, plate=[(-FAR, 64), (102, 64), (102, 30), (221, 30), (221, 0), (372, 0), (372, 194), (-FAR, 194)],
                  shapes=[('1', 'one', 20, 82, 0, 96, True), ('2', 'two', 114, 48, 0, 130, True), ('3', 'three', 233, 18, 0, 160, True)], sheet=[box(4, 4, 368, 190)]),
    },
    'mini': {
        'd': dict(size=(300, 176), bridge=10.5, stripe=24, plate=box(0, 0, 300, 176), shapes=[('leaf', 'leaf', 20, 24, 104, 128, True), ('bubble', 'bubble', 152, 30, 126, 112, False)], sheet=[box(8, 8, 138, 168)]),
    },
    'last': {
        'd': dict(size=(1440, 520), bridge=13, stripe=120, plate=box(-FAR, 0, 1440 + FAR, 520), shapes=[('say', 'speech', 26, 26, 1388, 468, True)], sheet=[box(4, 4, 1436, 516)]),
        'm': dict(size=(390, 330), bridge=8, stripe=52, plate=box(-FAR, 0, 390 + FAR, 330), shapes=[('say', 'speech', 12, 12, 366, 306, True)], sheet=[box(3, 3, 387, 327)]),
    },
}
