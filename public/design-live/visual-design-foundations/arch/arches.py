# python3 arches.py [--check] : writes arches.json. Every stone of the page is counted here, none is drawn by hand.
# An arch is given by its span and its rise (inner face), the number of its stones and their thickness. From these come the centre, the radius and
# the angle of one stone. Every joint points to the centre and is one gap wide from end to end, so all stones of an arch are the same stone turned.
# The script fails when stones of one arch differ by more than a tenth, when two overlap or gape, when a joint misses the centre, when the last stone
# does not fit its gap or touches a neighbour on its way down, when an arch without its last stone has no support close under every stone, and when a
# gap, a lift or a beam is not in the row of distances.
import calendar, json, math, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROW = [int(v) for v in re.findall(r'--s\d:(\d+)px', open(os.path.join(HERE, 'rows.css'), encoding='utf-8').read())]
bad = []
def say(t): bad.append(t)
def f(v):
    s = '%.2f' % v
    s = s.rstrip('0').rstrip('.') if '.' in s else s
    return '0' if s in ('-0', '') else s
def pt(p): return f(p[0]) + ' ' + f(p[1])
def poly(ps):  # always turned the same way, so that shapes of one path never cut each other out
    if sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(ps, ps[1:] + ps[:1])) < 0: ps = ps[::-1]
    return 'M' + 'L'.join(pt(p) for p in ps) + 'Z'
def rect(x, y, w, h): return poly([(x, y), (x + w, y), (x + w, y + h), (x, y + h)])
def disc(x, y, r): return 'M%s %sa%s %s 0 1 1 %s 0a%s %s 0 1 1 %s 0Z' % (f(x - r), f(y), f(r), f(r), f(2 * r), f(r), f(r), f(-2 * r))
def far(a, b): return math.hypot(a[0] - b[0], a[1] - b[1])


class Arch:
    """cx, base: the middle of the span at the height where the arch springs. lift: how high the last stone hangs, None for a closed arch."""
    def __init__(self, name, cx, base, span, rise, n, t, gap=8, lift=None, piers=0, pier=0, long=None):
        self.name, self.n, self.t, self.gap, self.lift = name, n, t, gap, lift
        self.span, self.rise, self.cx, self.base = span, rise, cx, base
        self.R = (span * span / 4 + rise * rise) / (2 * rise)
        self.phi = 2 * math.atan2(rise, span / 2)
        self.step = 2 * self.phi / n
        self.cy = base - rise + self.R
        self.key = n // 2
        self.long = long or {}
        if n % 2 == 0: say(f'{name}: {n} stones leave no stone in the middle')
        for v, what in ((gap, 'gap'), (lift, 'lift')):
            if v is not None and v not in ROW and v - t not in ROW: say(f'{name}: the {what} {v} is not in the row')
        for v, what in ((span, 'span'), (rise, 'rise'), (t, 'thickness')):
            if v % 8: say(f'{name}: the {what} {v} is not on the grid of eight')
        self.stones = [self.stone(i) for i in range(n)]
        # a pier is flat stones under the springing, as thick as the arch
        self.pier = []
        for i in range(piers):
            y = base + gap / 2 + i * (pier + gap)
            for x in (cx - span / 2 - t, cx + span / 2): self.pier.append((x, y, t, pier))
        self.floor = base + piers * (pier + gap)
        self.judge()

    def at(self, r, a): return (self.cx + r * math.sin(a), self.cy - r * math.cos(a))

    def stone(self, i, more=0):
        a, b, g = -self.phi + i * self.step, -self.phi + (i + 1) * self.step, self.gap / 2
        ro, ri = self.R + self.t + self.long.get(i, 0), self.R
        return [self.at(ro, a + math.asin(g / ro)), self.at(ro, b - math.asin(g / ro)), self.at(ri, b - math.asin(g / ri)), self.at(ri, a + math.asin(g / ri))]

    def judge(self):
        size = lambda s: (far(s[0], s[1]), far(s[1], s[2]), far(s[2], s[3]), far(s[3], s[0]))
        plain = [size(s) for i, s in enumerate(self.stones) if i not in self.long]
        for k in range(4):
            v = [p[k] for p in plain]
            if max(v) - min(v) > .1: say(f'{self.name}: the stones differ by {max(v) - min(v):.2f}')
        for i in range(self.n - 1):
            a, b = self.stones[i], self.stones[i + 1]
            joint = -self.phi + (i + 1) * self.step
            u, w = (math.sin(joint), -math.cos(joint)), (math.cos(joint), math.sin(joint))
            side = lambda p: (p[0] - self.cx) * w[0] + (p[1] - self.cy) * w[1]
            for p, q in ((a[1], b[0]), (a[2], b[3])):
                room = side(q) - side(p)
                if room < 0: say(f'{self.name}: stones {i + 1} and {i + 2} overlap')
                elif abs(room - self.gap) > .1: say(f'{self.name}: between stones {i + 1} and {i + 2} there are {room:.2f}, not {self.gap}')
                if abs(side(p) + side(q)) > .1: say(f'{self.name}: joint {i + 1} misses the centre')
        # the last stone comes straight down: its sides never come nearer to the neighbours than the gap
        if self.lift is not None:
            j = self.step / 2
            nose = [(p[0] - self.cx, p[1] - self.cy) for p in self.stones[self.key][1:3]]
            for k in range(101):
                up = self.lift * k / 100
                for x, y in nose:
                    free = (-y + up) * math.sin(j) + self.gap / 2 - x * math.cos(j)
                    if free < self.gap - .1: say(f'{self.name}: the last stone touches on its way at {up:.0f}'); break
            if abs(self.lift) < 1: say(f'{self.name}: the last stone does not hang')

    def path(self, i):
        s = self.stones[i]
        ro, ri = self.R + self.t + self.long.get(i, 0), self.R
        return 'M%sA%s %s 0 0 1 %sL%sA%s %s 0 0 0 %sZ' % (pt(s[0]), f(ro), f(ro), pt(s[1]), pt(s[2]), f(ri), f(ri), pt(s[3]))

    def set(self, only=None):
        ks = [i for i in range(self.n) if not (self.lift is not None and i == self.key) and i not in self.long and (only is None or only(i))]
        return ''.join(self.path(i) for i in ks) + ''.join(rect(*p) for p in self.pier)

    def last(self): return self.path(self.key)

    def support(self, beams, thick, floor=None, tie=None, braces=False, posts=False):
        """straight beams under the stones: a polygon in the circle one gap below the inner face, on two legs"""
        if thick not in ROW: say(f'{self.name}: a beam of {thick} is not in the row')
        r = self.R - self.gap
        a = [-self.phi + 2 * self.phi * k / beams for k in range(beams + 1)]
        out, inn = [self.at(r, v) for v in a], [self.at(r - thick / math.cos(self.phi / beams), v) for v in a]
        for i in range(self.n):
            if i == self.key: continue
            m = -self.phi + (i + .5) * self.step
            k = min(beams - 1, int((m + self.phi) / (2 * self.phi / beams)))
            mid = (a[k] + a[k + 1]) / 2
            free = self.R - r * math.cos(self.phi / beams) / math.cos(m - mid)
            if free < 0 or free > 24: say(f'{self.name}: the support stands {free:.1f} away from stone {i + 1}')
        d = poly(out + inn[::-1])
        floor = self.floor if floor is None else floor
        if floor > self.base + 1:
            for x in (out[0][0], out[-1][0] - thick): d += rect(x, self.base - 1, thick, floor - self.base + 1)
        self.tie = None
        if tie is not None:
            y = out[tie][1]
            half = math.sqrt(max(0, (r - thick / 2) ** 2 - (y - self.cy) ** 2)) if y < self.cy else out[-1][0] - self.cx - thick / 2
            d += rect(self.cx - half, y - thick / 2, 2 * half, thick)
            self.tie = y + thick / 2
            if braces:
                for s in (-1, 1):
                    k = beams // 2 + (1 if s > 0 else 0)
                    top, w = inn[k], thick / 2
                    foot = (self.cx + s * thick, y)
                    dx, dy = top[0] - foot[0], top[1] - foot[1]
                    l = math.hypot(dx, dy); nx, ny = -dy / l * w, dx / l * w
                    d += poly([(foot[0] + nx, foot[1] + ny), (top[0] + nx, top[1] + ny - 2), (top[0] - nx, top[1] - ny - 2), (foot[0] - nx, foot[1] - ny)])
        if posts:
            for p in inn[1:-1]: d += rect(p[0] - thick / 2, p[1] - thick / 2, thick, floor - p[1] + thick / 2)
        self.held = True
        return d


made, open_arches = {}, []
def draw(name, lay, w, h, parts, tags=None, x0=0, y0=0, **more):
    made.setdefault(name, {})[lay] = dict(size=[w, h], view=[x0, y0, w, h], parts=parts, tags={k: [round((x - x0) / w * 100, 3), round((y - y0) / h * 100, 3)] for k, (x, y) in (tags or {}).items()}, **more)
def held(a):
    open_arches.append(a.name)
    if not getattr(a, 'held', False): say(f'{a.name}: it waits for its last stone and nothing stands under it')
def mid(a, i, up=0, k=.5):
    m = -a.phi + (i + .5) * a.step
    x, y = a.at(a.R + a.t * k, m)
    return (x, y - up)


# ---- 1. the first screen
for lay, w, h, cx, base, span, t, lift, thick in (('d', 1240, 900, 620, 900, 800, 192, 216, 24), ('m', 390, 528, 316, 504, 496, 120, 136, 16)):
    a = Arch('hero ' + lay, cx, base, span, span // 2, 15, t, lift=lift)
    s = a.support(7, thick, floor=base, tie=2 if lay == 'd' else 1, braces=True)
    held(a)
    k = a.stones[a.key]
    x0, y0, x1, y1 = k[0][0], a.cy - a.R - t, k[1][0], k[2][1]
    stone = 'M%sA%s %s 0 0 1 %sL%sA%s %s 0 0 0 %sZ' % (pt((0, k[0][1] - y0)), f(a.R + t), f(a.R + t), pt((x1 - x0, k[1][1] - y0)), pt((k[2][0] - x0, k[2][1] - y0)), f(a.R), f(a.R), pt((k[3][0] - x0, k[3][1] - y0)))
    draw('hero', lay, w, h, [['set', a.set()]], support=s, drop=h - (base - span // 2), key=dict(d=stone, box=[round(x1 - x0, 2), round(y1 - y0, 2)], x=round(x0, 2), y=round(y0, 2), lift=lift), tie=a.tie)

# ---- 2. six jobs, six arches of a bridge: widths, stones, closed or waiting
def clock(x, y):
    c = y - 72
    return [['ink', poly([(x - 44, y), (x - 28, y - 32), (x - 12, y - 24), (x - 28, y)]) + poly([(x + 44, y), (x + 28, y - 32), (x + 12, y - 24), (x + 28, y)]) + disc(x, c, 60) + disc(x - 44, c - 56, 16) + disc(x + 44, c - 56, 16)],
            ['set', disc(x, c, 46)], ['ink', rect(x - 4, c - 34, 8, 38) + poly([(x - 2, c - 5), (x + 25, c + 10), (x + 21, c + 17), (x - 6, c + 2)])]]
def site(x, y):
    return [['ink', rect(x - 72, y - 128, 144, 104) + rect(x - 12, y - 24, 24, 16) + rect(x - 40, y - 8, 80, 8)], ['set', rect(x - 64, y - 120, 128, 88)],
            ['ink', rect(x - 56, y - 112, 32, 8) + rect(x + 8, y - 88, 48, 8) + rect(x + 8, y - 72, 32, 8)], ['dim', rect(x - 56, y - 96, 56, 56)], ['ground', rect(x + 8, y - 56, 40, 16)]]
def post(x, y):
    return [['set', poly([(x - 48, y - 128), (x + 48, y - 128), (x + 48, y - 24), (x - 8, y - 24), (x - 32, y), (x - 32, y - 24), (x - 48, y - 24)])],
            ['dim', rect(x - 40, y - 120, 80, 48)], ['ink', rect(x - 40, y - 64, 80, 8) + rect(x - 40, y - 48, 56, 8)]]
def todo(x, y):
    d, e = '', ''
    for i in range(4):
        q = y - 120 + i * 28
        d += rect(x - 32, q, 16, 16) if i < 3 else rect(x - 32, q, 16, 3) + rect(x - 32, q + 13, 16, 3) + rect(x - 32, q, 3, 16) + rect(x - 19, q, 3, 16)
        d += rect(x - 8, q + 4, 40 - 8 * (i % 2), 8)
    return [['set', rect(x - 40, y - 136, 80, 136)], ['ink', d]]
def course(x, y):
    page = lambda s: poly([(x + s * 2, y), (x + s * 2, y - 56), (x + s * 48, y - 72), (x + s * 48, y - 16)])
    return [['set', page(-1) + page(1)], ['ink', rect(x - 48, y - 104, 28, 16) + rect(x - 14, y - 124, 28, 36) + rect(x + 20, y - 144, 28, 56)]]
def bag(x, y):
    return [['ink', poly([(x - 40, y - 88), (x + 40, y - 88), (x + 48, y), (x - 48, y)]) + 'M%s %sA24 24 0 0 1 %s %sL%s %sA16 16 0 0 0 %s %sZ' % (f(x - 24), f(y - 88), f(x + 24), f(y - 88), f(x + 16), f(y - 88), f(x - 16), f(y - 88))],
            ['set', rect(x - 24, y - 56, 48, 24)], ['ink', rect(x - 16, y - 48, 32, 8)]]
JOBS = [(312, 9, clock, 0), (280, 9, site, 0), (264, 9, post, 1), (216, 7, todo, 0), (232, 7, course, 0), (264, 9, bag, 1)]
for i, (w, n, thing, waits) in enumerate(JOBS):
    t, up = 48, 72 if waits else 0
    span = w - 8 - 2 * t
    a = Arch(f'job {i + 1}', w / 2, up + t + span / 2, span, span // 2, n, t, lift=up or None, piers=2, pier=56)
    parts = [['set', a.set()]]
    if waits:
        parts.append(['dim', a.support(5, 8, tie=0)]); held(a)
        parts.append(['wait', a.last(), up])
    parts += thing(w / 2, a.floor - 4)
    draw(f'job{i + 1}', 'd', w, int(a.floor), parts)
if len({w for w, *_ in JOBS}) < 4: say('the bridge has equal arches')
if sum(w for w, *_ in JOBS) != 1568: say('the bridge is not 1568 long')

# ---- 3. a month: one stone a day, one day drawn out
YEAR, MONTH, DAY = 2026, 8, 19
first, days = calendar.monthrange(YEAR, MONTH)
a = Arch('month', 720, 480, 1280, 240, days, 96, long={DAY - 1: 128})
tall = a.R + 96 + 128
ang = -a.phi + (DAY - .5) * a.step
tags = {'n': a.at(tall - 32, ang), 'date': (a.at(tall, ang)[0] + 56, a.at(tall, ang)[1] + 14)}
parts = [['stone', a.set()], ['set', a.path(DAY - 1)]]
draw('month', 'd', 1440, 480, parts, tags)
x = a.at(tall, ang)[0]
near = [['stone', a.set(lambda i: abs(i - DAY + 1) < 7)], ['set', a.path(DAY - 1)]]
draw('month', 'm', 390, 336, near, tags, x0=round(x - 120), y0=16)

# ---- 4. a house: its door is the arch, two slits in the wall
for lay, w, h, wall, eave, peak, cx, ri, t, n, pier, slits, sw, sh in (
        ('d', 880, 640, (40, 1000), 264, 0, 344, 136, 80, 9, 88, (640, 776), 16, 176), ('m', 390, 456, (24, 480), 168, 24, 148, 72, 48, 7, 72, (300, 344), 8, 120)):
    a = Arch('house ' + lay, cx, h - 2 * (pier + 8) - 4, 2 * ri, ri, n, t, piers=2, pier=pier)
    g = a.gap
    L, R = cx - ri - t - g, cx + ri + t + g
    top, ro = (wall[0] + wall[1]) / 2, ri + t + g
    skin = 'M%sL%sL%sL%sL%sL%sA%s %s 0 0 0 %sL%sZ' % (pt((wall[0], h)), pt((wall[0], eave)), pt((top, peak)), pt((wall[1], eave)), pt((wall[1], h)), pt((R, h)) + 'L' + pt((R, a.base)), f(ro), f(ro), pt((L, a.base)), pt((L, h)))
    inside = 'M%sL%sA%s %s 0 0 1 %sL%sZ' % (pt((cx - ri, h)), pt((cx - ri, a.base)), f(ri), f(ri), pt((cx + ri, a.base)), pt((cx + ri, h)))
    q = ri / 136
    P = lambda x, y, ww, hh: rect(cx + x * q, h + y * q, ww * q, hh * q)
    shelf = P(-136, -128, 272, 8) + P(-116, -256, 232, 8)
    goods = shelf + P(-104, -88, 64, 88) + P(-24, -112, 40, 112) + P(24, -72, 88, 72) + P(-104, -208, 96, 80) + P(16, -192, 88, 64) + P(-56, -312, 112, 56)
    marks = P(-92, -76, 40, 8) + P(-92, -60, 24, 8) + P(-16, -96, 24, 8) + P(32, -40, 72, 8) + P(-104, -188, 96, 8)
    marks += ''.join(P(-96 + 24 * c, -168 + 20 * r, 8, 8) for c in range(4) for r in range(2))
    env = lambda x0, y0, x1, y1: poly([(cx + x0 * q, h + y0 * q), (cx + (x0 + x1) / 2 * q, h + y1 * q), (cx + x1 * q, h + y0 * q), (cx + x1 * q, h + (y0 + 8) * q), (cx + (x0 + x1) / 2 * q, h + (y1 + 8) * q), (cx + x0 * q, h + (y0 + 8) * q)])
    marks += env(16, -192, 104, -156) + P(-40, -300, 80, 8) + P(-40, -284, 56, 8) + P(-40, -268, 72, 8)
    top_slit = h - (264 if lay == 'd' else 232)
    draw('house', lay, w, h, [['set', skin + a.set()], ['ink', inside], ['set', goods], ['ink', marks], ['ink', ''.join(rect(s - sw / 2, top_slit, sw, sh) for s in slits)]],
         {'telegram': (slits[0] + (0 if lay == 'd' else 32), top_slit - 24), 'claude': (slits[1], top_slit + (-24 if lay == 'd' else sh + 24))})

# ---- 5. a night: every stone forty minutes, eleven of them from 23:40 to 07:00
START, STONE, NIGHT = 23 * 60 + 40, 40, 11
clock_at = lambda m: '%02d:%02d' % (m // 60 % 24, m % 60)
ends = [clock_at(START), clock_at(START + NIGHT * STONE)]
if ends != ['23:40', '07:00']: say(f'the night runs from {ends[0]} to {ends[1]}')
for lay, w, h, span, rise, t in (('d', 1440, 256, 1680, 160, 128), ('m', 390, 152, 512, 96, 72)):
    a = Arch('night ' + lay, w / 2, t + rise, span, rise, 17, t)
    lo = (17 - NIGHT) // 2
    draw('night', lay, w, h, [['set', a.set(lambda i: not lo <= i < lo + NIGHT)], ['dim', a.set(lambda i: lo <= i < lo + NIGHT)]])
    made['night'][lay]['ends'] = [round(a.at(a.R, -a.phi + k * a.step)[0] / w * 100, 2) for k in (lo, lo + NIGHT)]

# ---- 6. the crown from near: it knows four things and waits for the fifth
for lay, w, h, span, rise, n, t, lift, thick in (('d', 1440, 640, 2560, 960, 13, 224, 128, 32), ('m', 390, 392, 720, 272, 11, 136, 96, 16)):
    a = Arch('crown ' + lay, w / 2, lift + t + rise, span, rise, n, t, lift=lift)
    s = a.support(n - 1 if lay == 'd' else 5, thick, floor=h, posts=True)
    held(a)
    k = a.key
    draw('crown', lay, w, h, [['set', a.set(lambda i: abs(i - k) < 5)], ['dim', s], ['wait', a.last(), lift]],
         {'a': mid(a, k - 2), 'b': mid(a, k - 1), 'yes': mid(a, k, lift, .5 if lay == 'd' else .68), 'c': mid(a, k + 1), 'd': mid(a, k + 2)})

# ---- 7. a small shut door
a = Arch('door', 272, 224, 256, 128, 7, 96, piers=1, pier=88)
leaf = 'M%sL%sA120 120 0 0 1 %sL%sZ' % (pt((152, 316)), pt((152, 224)), pt((392, 224)), pt((392, 316)))
draw('door', 'd', 432, 316, [['set', a.set()], ['ink', leaf], ['set', disc(272, 208, 24) + poly([(264, 216), (280, 216), (296, 272), (248, 272)])]])

# ---- 8. three steps, three stones one on another, all cut to one centre; each is one step of the row thicker
R, turn, parts, tags, thick = 480, math.radians(23), [], {}, (128, 192, 256)
cx, cy, g = 624, 720, 4
for i, t in enumerate(thick):
    if t % 64: say(f'step {i + 1}: {t}')
    p = lambda r, a, s: (cx - r * math.cos(a) + s * g * math.sin(a), cy - r * math.sin(a) - s * g * math.cos(a))
    lo, hi, ro = turn * i, turn * (i + 1), R + t
    q = [p(R, lo, 1), p(ro, lo, 1), p(ro, hi, -1), p(R, hi, -1)]
    parts.append('M%sL%sA%s %s 0 0 1 %sL%sA%s %s 0 0 0 %sZ' % (pt(q[0]), pt(q[1]), f(ro), f(ro), pt(q[2]), pt(q[3]), f(R), f(R), pt(q[0])))
    tags[str(i + 1)] = (cx - (R + t / 2) * math.cos((lo + hi) / 2), cy - (R + t / 2) * math.sin((lo + hi) / 2))
    if i:
        room = far(q[0], last_in)
        if abs(room - 2 * g) > .1: say(f'step {i + 1} stands {room:.2f} over step {i}')
    last_in = q[3]
draw('steps', 'd', 496, 720, [['set', ''.join(parts)]], tags)

# ---- 9. the sign of the page, for the five sizes of icons and for the questions
a = Arch('sign', 64, 128, 64, 32, 5, 32, lift=40)
s = a.set()
draw('sign', 'd', 128, 128, [['ink', s], ['key', a.last()]], y0=0)
made['sign']['d']['lift'] = 40
# a sign is no scene: it shows an answer shut and open, so nothing stands under it

# ---- 10. a quarter that comes in from the edge, and the last arch, as wide as the window
a = Arch('edge', 96, 352, 448, 224, 11, 112)
draw('edge', 'd', 440, 352, [['set', a.set()]], y0=16)
a = Arch('last d', 720, 608, 1072, 416, 15, 192)
draw('last', 'd', 1440, 608, [['set', a.set()]])
a = Arch('last m', 195, 192, 256, 128, 11, 64, piers=1, pier=72)
draw('last', 'm', 390, 272, [['set', a.set()]])

made['true'] = dict(days=days, day=DAY, month=calendar.month_name[MONTH], year=YEAR, weekday=calendar.day_name[calendar.weekday(YEAR, MONTH, DAY)], ends=ends, night=NIGHT, minutes=STONE,
                    waiting=sorted({n.split()[0] + (' ' + n.split()[1] if n.startswith('job') else '') for n in open_arches}), drawings=sum(len(v) for v in made.values()))
text, out = json.dumps(made, separators=(',', ':')), os.path.join(HERE, 'arches.json')
if '--check' in sys.argv:
    if not os.path.exists(out) or open(out).read() != text: say('arches.json is stale')
elif not bad: open(out, 'w').write(text)
print(f"{made['true']['drawings']} drawings, {len(open_arches)} arches wait for their last stone, {len(text) // 1024} KB")
print('\n'.join('  - ' + b for b in dict.fromkeys(bad)) + '\n===ARCHES_FAILED===' if bad else '===ARCHES_OK===')
sys.exit(1 if bad else 0)
