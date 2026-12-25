# python3 cut.py [--check]: shapes.py → cuts.json, every plate as one path with real holes in it (even-odd) and the sheet behind it as another.
# A shape is an outline minus what has to stay inside it; whatever stays hangs on bridges. The script fails when a piece of a plate hangs on
# nothing, when a bridge is thinner than 6 px (a phone of 320, a tablet of 700), when two shapes touch, when the sheet leaves a filled shape
# bare or shows in a bare one, when a word on a plate runs into a hole. Needs shapely, fonttools, brotli.
import calendar, json, math, os, sys
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from shapely import affinity
from shapely.geometry import LineString, MultiPolygon, Point, Polygon, box
from shapely.ops import unary_union
from shapes import DAY, LIST, NIGHT

HERE = os.path.dirname(os.path.abspath(__file__))
FONT = os.path.join(HERE, '..', '..', 'assets', 'fonts', 'sofia-sans-latin-wght-normal.woff2')
SMALLEST = {'d': 700 / 1440, 'm': 320 / 390, 'mini': 172 / 300}  # px per unit where the drawing is at its smallest
THIN, SLANT, Q = 6, .38, 20
bad = []
heavy = instantiateVariableFont(TTFont(FONT), {'wght': 1000})
UPM, CMAP, GLYPHS = heavy['head'].unitsPerEm, heavy.getBestCmap(), heavy.getGlyphSet()


# ---- plain pieces
def rr(x0, y0, x1, y1, r):
    return box(x0 + r, y0 + r, x1 - r, y1 - r).buffer(r, quad_segs=Q)


def disc(x, y, r):
    return Point(x, y).buffer(r, quad_segs=Q)


def bar(w, *pts, cap='flat'):
    return LineString(pts).buffer(w / 2, cap_style=cap, join_style='mitre', quad_segs=Q)


def width(text, size):
    return sum(heavy['hmtx'][CMAP[ord(c)]][0] for c in text) / UPM * size


def glyph(char, x, y, h):  # the letter as an outline, h high, its top left corner at x, y
    pen = DecomposingRecordingPen(GLYPHS)
    GLYPHS[CMAP[ord(char)]].draw(pen)
    rings, cur = [], []
    for op, a in pen.value:
        if op == 'moveTo':
            cur = [a[0]]
        elif op == 'lineTo':
            cur.append(a[0])
        elif op == 'qCurveTo':
            pts = list(a)
            for k in range(len(pts) - 1):
                c = pts[k]
                e = pts[k + 1] if k == len(pts) - 2 else ((c[0] + pts[k + 1][0]) / 2, (c[1] + pts[k + 1][1]) / 2)
                s = cur[-1]
                cur += [((1 - t) ** 2 * s[0] + 2 * t * (1 - t) * c[0] + t * t * e[0], (1 - t) ** 2 * s[1] + 2 * t * (1 - t) * c[1] + t * t * e[1]) for t in [n / 10 for n in range(1, 11)]]
        elif op == 'closePath':
            rings.append(Polygon(cur).buffer(0))
    g = affinity.scale(unary_union(rings), 1, -1, origin=(0, 0))
    k = h / (g.bounds[3] - g.bounds[1])
    g = affinity.scale(g, k, k, origin=(0, 0))
    return affinity.translate(g, x - g.bounds[0], y - g.bounds[1])


# ---- the shapes: each gives what is cut (out) and what stays inside it (keep)
def shop(x, y, w, h, b):
    top, r = y + .29 * h, w / 10
    awning = unary_union([Polygon([(x + .07 * w, y), (x + .93 * w, y), (x + w, top), (x, top)]), *[disc(x + r * (2 * n + 1), top - .5, r) for n in range(5)]])
    f = top + r + 1.15 * b
    window, door = box(x + .05 * w, f, x + .60 * w, y + h - .09 * h), box(x + .60 * w + 1.3 * b, f, x + .95 * w, y + h)
    cx, sill = x + .325 * w, y + h - .09 * h
    pot = Polygon([(cx - .09 * w, sill - .15 * h), (cx + .09 * w, sill - .15 * h), (cx + .065 * w, sill + 1), (cx - .065 * w, sill + 1)])
    bloom = lambda a, c: unary_union([disc(a, c, .034 * w), *[disc(a + .044 * w * math.cos(q), c + .044 * w * math.sin(q), .031 * w) for q in [2 * math.pi * n / 5 - .3 for n in range(5)]]])
    flowers = [z for dx, up in ((-.15, .27), (0, .33), (.15, .25)) for z in (bar(b, (cx, sill - .1 * h), (cx + dx * w, sill - up * h)), bloom(cx + dx * w, sill - up * h))]
    knob = box(x + .60 * w + 1.3 * b - 1, f + .27 * h - b / 2, x + .60 * w + 1.3 * b + .06 * w, f + .27 * h + b / 2)
    return [awning, window, door], [pot, *flowers, knob]


def bubble(x, y, w, h, b):
    body = y + .78 * h
    out = unary_union([rr(x, y, x + w, body, .2 * h), Polygon([(x + .16 * w, body - 2), (x + .5 * w, body - 2), (x + .18 * w, y + h)])])
    one, two = y + .27 * h, y + .52 * h
    return [out], [box(x + .2 * w, one - b / 2, x + .8 * w, one + b / 2), box(x + .2 * w, two - b / 2, x + .6 * w, two + b / 2), box(x + .4 * w - b / 2, y - 1, x + .4 * w + b / 2, two)]


def clock(x, y, w, h, b):
    cx, cy, r = x + w / 2, y + h / 2, w / 2
    hand = bar(b * 1.25, (cx, cy), (cx + .52 * r * math.sin(math.radians(120)), cy - .52 * r * math.cos(math.radians(120))))
    ticks = [bar(b, *[(cx + q * r * math.sin(a), cy - q * r * math.cos(a)) for q in (.8, 1.1)]) for a in (math.pi / 2, math.pi, 3 * math.pi / 2)]
    return [disc(cx, cy, r)], [box(cx - b / 2, y - 1, cx + b / 2, cy), disc(cx, cy, b * 1.1), hand, *ticks]


def leaf(x, y, w, h, b):
    head, r = y + .24 * h, .08 * w
    five = glyph('5', x, head, .44 * h)
    five = affinity.translate(five, x + w / 2 - (five.bounds[0] + five.bounds[2]) / 2, .16 * h)
    cx, (_, t, _, u) = x + w / 2, five.bounds
    return [rr(x, y, x + w, y + h, r)], [box(x - 1, head - b / 2, x + w + 1, head + b / 2), five, box(cx - b / 2, head, cx + b / 2, t + b), box(cx - b / 2, u - b, cx + b / 2, y + h + 1), *[box(x + q * w - b / 2, y - 1, x + q * w + b / 2, y + .13 * h) for q in (.28, .72)]]


def parcel(x, y, w, h, b):
    top = y + .3 * h
    loops = [affinity.rotate(affinity.scale(disc(x + w / 2 + s * .22 * w, y + .13 * h, .19 * w), 1.1, .62), s * -24) for s in (-1, 1)]
    return [box(x, top, x + w, y + h), *loops], [box(x + w / 2 - b * .75, y - 1, x + w / 2 + b * .75, y + h + 1), box(x - 1, top + .24 * h - b / 2, x + w + 1, top + .24 * h + b / 2)]


def letter(x, y, w, h, b):
    mid = (x + w / 2, y + .56 * h)
    return [rr(x, y, x + w, y + h, .05 * w)], [bar(b * 1.1, (x - b, y - .02 * h), mid, (x + w + b, y - .02 * h)), bar(b, (x - 1, y + h + 1), (x + .36 * w, y + .46 * h)), bar(b, (x + w + 1, y + h + 1), (x + .64 * w, y + .46 * h))]


def pin(x, y, w, h, b):
    r, cx, cy = w / 2, x + w / 2, y + w / 2
    out = unary_union([disc(cx, cy, r), Polygon([(cx - r * .93, cy + r * .36), (cx + r * .93, cy + r * .36), (cx, y + h)])])
    face = disc(cx, cy, .6 * r)
    return [out, ], [face.difference(unary_union([bar(b, (cx, cy - .4 * r), (cx, cy), (cx + .32 * r, cy + .02 * r))])), *[bar(b, *[(cx + q * r * math.sin(a), cy - q * r * math.cos(a)) for q in (.5, 1.1)]) for a in (math.radians(-62), math.radians(62), math.pi)]]


def rows(x, y, w, h, b):
    out, s = [], .24 * h
    for n, end in enumerate((1, .82, .94)):
        t = y + n * (h - s) / 2
        out += [bar(.36 * s, (x + .13 * s, t + .5 * s), (x + .42 * s, t + .82 * s), (x + 1.05 * s, t + .12 * s)), rr(x + .36 * w, t + .16 * s, x + end * w, t + .84 * s, .1 * s)]
    return out, []


def browser(x, y, w, h, b):
    head = y + .2 * h
    pic = box(x - 1, head + .2 * h, x + .44 * w, head + .56 * h)
    return [rr(x, y, x + w, y + h, .05 * w)], [box(x - 1, head - b / 2, x + w + 1, head + b / 2), box(x + .2 * w - b / 2, y - 1, x + .2 * w + b / 2, head), pic.difference(disc(x + .22 * w, head + .38 * h, .1 * h)), box(x + .56 * w, head + .24 * h - b / 2, x + w + 1, head + .24 * h + b / 2), box(x + .7 * w, head + .46 * h - b / 2, x + w + 1, head + .46 * h + b / 2)]


def book(x, y, w, h, b):
    c, g = x + w / 2, b / 2
    page = lambda s: Polygon([(c + s * g, y + .16 * h), (c + s * w * .28, y), (c + s * w / 2, y + .08 * h), (c + s * w / 2, y + .88 * h), (c + s * w * .28, y + .82 * h), (c + s * g, y + h)])
    lines = [bar(b, (c + s * (w / 2 + 1), y + q * h), (c + s * w * .2, y + (q - .05) * h)) for s in (-1, 1) for q in (.34, .6)]
    return [page(-1), page(1)], lines


def horn(x, y, w, h, b):
    cy = y + .42 * h
    cone = Polygon([(x + .26 * w, cy - .15 * h), (x + .68 * w, y), (x + .68 * w, y + .84 * h), (x + .26 * w, cy + .15 * h)])
    waves = [bar(.07 * w, *[(x + .6 * w + r * w * math.cos(a), cy + r * w * math.sin(a)) for a in [math.radians(-38 + 4 * n) for n in range(20)]]) for r in (.24, .37)]
    grip = Polygon([(x + .3 * w, cy + .15 * h + 1.6 * b), (x + .46 * w, cy + .27 * h + 1.3 * b), (x + .5 * w, y + h), (x + .33 * w, y + h)])
    return [cone, box(x, cy - .15 * h, x + .26 * w - b, cy + .15 * h), grip, *waves], []


def basket(x, y, w, h, b):
    top = y + .45 * h
    body = unary_union([box(x, top + b, x + w, top + b + .13 * h), Polygon([(x + .06 * w, top + b), (x + .94 * w, top + b), (x + .84 * w, y + h), (x + .16 * w, y + h)])])
    cx, r = x + w / 2, min(.4 * w, .45 * h)
    grip = disc(cx, top, r).difference(disc(cx, top, r - max(.12 * w, b))).intersection(box(x, top - r - 1, x + w, top))
    return [body, grip], [bar(b, (cx + q * w, top + b + .13 * h + b), (cx + q * .84 * w, y + h + 1)) for q in (-.24, 0, .24)] + [box(x - 1, top + b + .13 * h, x + w + 1, top + 2 * b + .13 * h)] + [box(cx - b / 2, top - r - 1, cx + b / 2, top - .5 * r)]


def house(x, y, w, h, b):
    eave, beam, floor = y + .40 * h, y + .47 * h, y + h
    out = unary_union([Polygon([(x, eave), (x + w / 2, y), (x + w, eave)]), box(x + .06 * w, eave - 1, x + .94 * w, floor), box(x + .7 * w, y + .04 * h, x + .8 * w, y + .3 * h)])
    boxes = [box(x + .28 * w, beam - .13 * h, x + .46 * w, beam), box(x + .32 * w, beam - .13 * h - .10 * h, x + .44 * w, beam - .13 * h + 1), box(x + .56 * w, beam - .1 * h, x + .70 * w, beam)]
    lamp = [box(x + .72 * w - b / 2, beam, x + .72 * w + b / 2, beam + .11 * h), Polygon([(x + .67 * w, beam + .10 * h), (x + .77 * w, beam + .10 * h), (x + .84 * w, beam + .19 * h), (x + .60 * w, beam + .19 * h)])]
    desk = floor - .2 * h
    table = [box(x + .2 * w, desk, x + .82 * w, desk + b), *[box(x + q * w - b / 2, desk, x + q * w + b / 2, floor + 1) for q in (.26, .76)]]
    screen = [box(x + .22 * w, desk - .235 * h, x + .54 * w, desk - .05 * h).difference(box(x + .22 * w + b, desk - .235 * h + b, x + .54 * w - b, desk - .05 * h - b)), box(x + .38 * w - b * .7, desk - .06 * h, x + .38 * w + b * .7, desk + 1)]
    return [out], [box(x + .05 * w, beam - b / 2, x + .95 * w, beam + b / 2), *boxes, *lamp, *table, *screen]


def cup(x, y, w, h, b):
    mug = Polygon([(x, y + .34 * h), (x + .7 * w, y + .34 * h), (x + .62 * w, y + h), (x + .08 * w, y + h)])
    t = max(.1 * w, b)
    ring = affinity.scale(disc(x + .72 * w, y + .56 * h, .25 * h), 1, 1).difference(disc(x + .72 * w, y + .56 * h, .25 * h - t))
    s = .026 * w
    steam = [LineString([(x + q * w + s * math.sin(n / 24 * 2 * math.pi), y + s + (.3 * h - 2 * s - b) * n / 24) for n in range(25)]).buffer(max(.034 * w, b / 2), quad_segs=Q) for q in (.2, .46)]
    return [mug, ring.intersection(box(x + .7 * w + b, y, x + w * 1.2, y + h)), *steam], []


def people(x, y, w, h, b):
    out = []
    for cx, k in ((x + .3 * w, 1), (x + .76 * w, .8)):
        r, foot = .2 * h * k, y + h
        top = foot - .52 * h * k
        half = (.3 if k == 1 else .24) * w
        out += [disc(cx, top - b - r, r), rr(cx - half, top, cx + half, foot + half, half * .8).intersection(box(x - 9, y, x + w + 9, foot))]
    out[3] = out[3].difference(out[1].buffer(1.1 * b, quad_segs=Q))
    return out, []


def flag(x, y, w, h, b):
    p = max(.09 * w, b)
    wave = [(x + p + b + (w - p - b) * n / 24, .05 * h * math.sin(n / 24 * 2 * math.pi)) for n in range(25)]
    cloth = Polygon([(a, y + .07 * h + d) for a, d in wave] + [(a, y + .56 * h + d) for a, d in reversed(wave)])
    return [box(x, y, x + p, y + h), cloth], []


def cut_glyph(char, bridges):  # a stencil letter: bridges run through it, as (from, to) in parts of its box
    def f(x, y, w, h, b):
        g = glyph(char, x, y, h)
        x0, y0, x1, y1 = g.bounds
        at = lambda p: (x0 + p[0] * (x1 - x0), y0 + p[1] * (y1 - y0))
        return [g], [bar(b * 1.15, at(p), at(q)) for p, q in bridges]
    return f


def key(x, y, w, h, b):
    r, cy = h / 2, y + h / 2
    ring = disc(x + r, cy, r)
    shaft = unary_union([box(x + 2 * r + b, cy - .13 * h, x + w, cy + .13 * h), box(x + w - .1 * w, cy, x + w, y + .92 * h), box(x + w - .26 * w, cy, x + w - .17 * w, y + .8 * h)])
    return [ring, shaft], [disc(x + r, cy, .46 * r), box(x - 1, cy - b / 2, x + r, cy + b / 2), box(x + r, cy - b / 2, x + 2 * r + 1, cy + b / 2)]


def speech(x, y, w, h, b):
    body = y + .8 * h
    return [unary_union([rr(x, y, x + w, body, .16 * h), Polygon([(x + .1 * w, body - 2), (x + .1 * w + .5 * h, body - 2), (x + .07 * w, y + h)])])], []


KIND = dict(shop=shop, bubble=bubble, clock=clock, leaf=leaf, parcel=parcel, letter=letter, pin=pin, list=rows, browser=browser, book=book, horn=horn, basket=basket, house=house, cup=cup, people=people, flag=flag, key=key, speech=speech,
            question=cut_glyph('?', [((.5, -.02), (.5, .24))]), one=cut_glyph('1', [((-.1, .56), (1.1, .56))]), two=cut_glyph('2', [((.52, -.05), (.52, .3)), ((.52, .7), (.52, 1.05))]), three=cut_glyph('3', [((.5, -.05), (.5, .3)), ((.5, .7), (.5, 1.05))]))


# ---- a drawing
def path(g):
    parts = [g] if g.geom_type == 'Polygon' else [p for p in getattr(g, 'geoms', []) if p.geom_type == 'Polygon']
    n = lambda v: ('%.1f' % v).rstrip('0').rstrip('.').replace('-0', '0') if abs(v) < .05 else ('%.1f' % v).rstrip('0').rstrip('.')
    out = []
    for p in parts:
        for ring in [p.exterior, *p.interiors]:
            pts = list(ring.simplify(.07).coords)[:-1]
            out.append('M' + 'L'.join(f'{n(a)} {n(c)}' for a, c in pts) + 'Z')
    return ''.join(out)


def stripes(area, w):  # flat slanted bands of the second colour, over the whole sheet
    x0, y0, x1, y1 = area.bounds
    lean = SLANT * (y1 - y0)
    n0 = math.floor((x0 - 0) / (2 * w)) - 1
    out = []
    while n0 * 2 * w < x1 + lean:
        a = n0 * 2 * w
        out.append(Polygon([(a, y0), (a + w, y0), (a + w - lean, y1), (a - lean, y1)]))
        n0 += 1
    return unary_union(out).intersection(area)


def draw(name, lay):
    L, words = LIST[name][lay], []
    W, H = L['size']
    b, small = L['bridge'], SMALLEST['mini' if name == 'mini' else lay]
    where = f'{name} {lay}'
    outline = Polygon(L['plate'])
    shapes, islands = [], []  # (id, geometry, filled)
    for i, kind, x, y, w, h, on in L.get('shapes', []):
        out, keep = KIND[kind](x, y, w, h, b)
        stay = unary_union(keep) if keep else Polygon()
        shapes.append([i, unary_union(out).difference(stay), on])
        islands += [(i, k) for k in keep]
    late = None
    if 'month' in L:
        m, (yy, mm, dd) = L['month'], DAY
        first, days = calendar.monthrange(yy, mm)
        for d in range(1, days + 1):
            col, r = (first + d - 1) % 7, (first + d - 1) // 7
            x, y, g = m['x'] + col * (m['cell'] + m['gap']), m['y'] + r * (m['high'] + m['gap']), m['grow'] if d == dd else 0
            shapes.append([f'day {d}', rr(x - g, y - g, x + m['cell'] + g, y + m['high'] + g, .12 * m['cell']), d == dd])
            if d == dd:
                pad = (m['gap'] - g) / 2
                sheet = box(x - g - pad, y - g - pad, x + m['cell'] + g + pad, y + m['high'] + g + pad)
        x, y, s = L['title']
        words.append((calendar.month_name[mm], x, y, s, 'start', 'on'))
        for n, c in enumerate('MTWTFSS'):
            words.append((c, m['x'] + n * (m['cell'] + m['gap']) + m['cell'] / 2, m['y'] - (.24 if lay == 'd' else .34) * m['cell'], 30 if lay == 'd' else 16.5, 'middle', 'on'))
    elif 'slit' in L:
        (x0, x1, y0, y1), (_, _, minutes, before) = L['slit'], NIGHT
        at = lambda q: x0 + (x1 - x0) * q / minutes
        cuts = [before + 60 * n for n in range(7)]
        edges = [x0] + [e for q in cuts for e in (at(q) - b / 2, at(q) + b / 2)] + [x1]
        for n in range(0, len(edges), 2):
            shapes.append([f'night {n // 2}', box(edges[n], y0, edges[n + 1], y1), True])
        turn, p = at(before), b if lay == 'm' else 24
        sheet, late = box(x0 - p, y0 - p, turn, y1 + p), box(turn, y0 - p, x1 + p, y1 + p)
        hy, hs = L['hours']
        for n, q in enumerate(cuts):
            words.append((f'{n}:00', at(q), hy, hs, 'middle', 'on'))
        ey, es = L['ends']
        words += [(NIGHT[0], x0, ey, es, 'start', 'on'), (NIGHT[1], x1, ey, es, 'end', 'on')]
    if 'slits' in L:
        wall = shapes[0][1].bounds
        for label, y, t in L['slits']:
            inside = LIST[name][lay]['shapes'][0]
            shapes[0][1] = unary_union([shapes[0][1], rr(L['slit_from'], y, inside[2] + .1 * inside[4], y + t, t / 2.02)])
            words.append((label, L['words'][0], y + t / 2 + .33 * L['words'][1], L['words'][1], 'end', 'off'))
    if not isinstance(L['sheet'], str):
        sheet = unary_union([box(p[0][0], p[0][1], p[2][0], p[2][1]) for p in L['sheet']])
        if 'slide' not in L:  # a sheet that lies still is cut a little smaller than its plate
            sheet = sheet.intersection(outline.buffer(-4))

    # ---- the checks
    say = lambda t: bad.append(f'{where}: {t}')
    cut = unary_union([s[1] for s in shapes])
    plate = outline.difference(cut)
    if plate.geom_type != 'Polygon':
        say(f'{len(plate.geoms) - 1} piece(s) hang on nothing')
        plate = MultiPolygon(plate) if plate.geom_type != 'MultiPolygon' else plate
    if not outline.contains(cut):
        say('a shape runs over the edge of its plate')
    thin = THIN / small
    body = plate.buffer(-(thin / 2 - .02), join_style='mitre')
    for k in getattr(body, 'geoms', [body])[:] if body.geom_type == 'Polygon' else sorted(body.geoms, key=lambda g: -g.area)[1:]:
        if body.geom_type != 'Polygon':
            say(f'a bridge is thinner than {THIN} px near {k.centroid.x:.0f}, {k.centroid.y:.0f}')
    main = body if body.geom_type == 'Polygon' else max(body.geoms, key=lambda g: g.area)
    for i, k in islands:
        core = k.intersection(outline).buffer(-(thin / 2 - .02), join_style='mitre')
        if core.is_empty:
            say(f'a piece inside «{i}» is thinner than {THIN} px')
        elif not core.intersects(main):
            say(f'a piece inside «{i}» hangs on a bridge thinner than {THIN} px')
    near = 1e9
    for n, s in enumerate(shapes):
        for t in shapes[n + 1:]:
            near = min(near, s[1].distance(t[1]))
    if near < 1.0 * thin:
        say(f'two shapes stand {near * small:.1f} px from each other')
    whole = unary_union([sheet, late]).buffer(.01) if late else sheet
    slid = affinity.translate(sheet, -L['slide'], 0) if 'slide' in L else None
    for i, g, on in shapes:
        if on and not whole.contains(g):
            say(f'the sheet does not fill «{i}»')
        if not on and whole.intersects(g):
            say(f'the sheet shows in «{i}», which is bare')
        if slid is not None and not slid.contains(g.intersection(box(-9, -9, W + 1, H + 1))):
            say(f'after the yes the sheet does not fill «{i}»')
    if slid is None and not outline.buffer(.01).contains(whole):
        say('the sheet looks out from behind the plate')
    if slid is not None:
        waits = [g for _, g, on in shapes if not on]
        if len(waits) != 1 or max(shapes, key=lambda s: s[1].convex_hull.area)[1] is not waits[0]:
            say('one shape waits, and it has to be the largest')
    for text, x, y, s, anchor, on in words:
        w = width(text, s)
        l = x - (w if anchor == 'end' else w / 2 if anchor == 'middle' else 0)
        room = box(l, y - .68 * s, l + w, y)
        if on == 'on' and (room.distance(cut) * small < 5 or not outline.contains(room)):
            say(f'the word «{text}» runs into a hole')
        if on == 'off' and room.distance(outline) * (1 if lay == 'd' else 1) < 27.9:
            say(f'the word «{text}» stands {room.distance(outline):.0f} from the plate')
        if s * small < 13:
            say(f'the word «{text}» is {s * small:.1f} px at its smallest')
    return dict(size=[W, H], plate=path(plate), sheet=path(sheet), stripe=path(stripes(sheet, L['stripe'])), slide=L.get('slide'), outline=path(outline) if 'slide' in L else None,
                late=path(late) if late else None, late_stripe=path(stripes(late, L['stripe'])) if late else None, words=[list(q) for q in words],
                shapes=len(shapes) if name != 'night' else 1, filled=sum(1 for s in shapes if s[2]) if name != 'night' else 1, near=round(near * small, 1) if near < 1e9 else None)


out = {name: {lay: draw(name, lay) for lay in LIST[name]} for name in LIST}
out['true'] = dict(weekday=calendar.day_name[calendar.weekday(*DAY)], day=DAY[2], month=calendar.month_name[DAY[1]], year=DAY[0], night=NIGHT[:2], drawings=sum(len(v) for v in LIST.values()))
text, file = json.dumps(out, ensure_ascii=False, indent=0), os.path.join(HERE, 'cuts.json')
if '--check' in sys.argv:
    if not os.path.exists(file) or open(file, encoding='utf-8').read() != text:
        bad.append('cuts.json is stale')
elif not bad or '--draft' in sys.argv:
    open(file, 'w', encoding='utf-8').write(text)
print(', '.join(f'{k} {v["d"]["shapes"]}' for k, v in out.items() if k != 'true'), f'· {len(text) // 1024} KB')
print('\n'.join('  - ' + q for q in dict.fromkeys(bad)) + '\n===CUT_FAILED===' if bad else '===CUT_OK===')
sys.exit(1 if bad else 0)
