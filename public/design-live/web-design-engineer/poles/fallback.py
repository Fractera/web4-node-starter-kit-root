# python3 fallback.py <folder with roboto-400.woff2 and roboto-700.woff2>: writes fallback.json.
# Until Geologica arrives the words stand in a font of the device. The real words of page.html are shaped with HarfBuzz in our two weights,
# and in Arial (Liberation Sans has its widths) and Roboto; each spare font is resized so that they take the same room, and
# its height is set to ours. Then the first screen of a phone is laid out in all three, and the script fails if a line breaks elsewhere at a known phone.
# Needs fonttools, brotli, uharfbuzz.
import html, io, json, os, re, sys
import uharfbuzz as hb
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
OURS = os.path.join(HERE, '..', '..', 'assets', 'fonts', 'geologica-latin-wght-normal.woff2')
DEVICE = {'Arial': lambda c: '/usr/share/fonts/truetype/liberation/LiberationSans-%s.ttf' % ('Regular' if c == 'text' else 'Bold'),
          'Roboto': lambda c: os.path.join(sys.argv[1], 'roboto-%d.woff2' % (400 if c == 'text' else 700))}


class Face:
    def __init__(self, file, weight=None):
        t = TTFont(file)
        h = t['hhea']
        self.upm, self.weight = t['head'].unitsPerEm, weight
        self.up, self.down, self.gap = h.ascent / self.upm, -h.descent / self.upm, h.lineGap / self.upm
        t.flavor = None
        b = io.BytesIO()
        t.save(b)
        self.font = hb.Font(hb.Face(b.getvalue()))

    def width(self, s, size, spacing=0, k=1):
        if self.weight:
            self.font.set_variations({'wght': self.weight})
        b = hb.Buffer()
        b.add_str(s)
        b.guess_segment_properties()
        hb.shape(self.font, b, {'liga': spacing == 0, 'clig': spacing == 0})
        return (sum(p.x_advance for p in b.glyph_positions) / self.upm * k + spacing * len(s)) * size


src = open(os.path.join(HERE, 'page.html'), encoding='utf-8').read()
body = re.sub(r'<(style|script)>.*?</\1>|\{\{.*?\}\}', ' ', src[src.index('<body>'):], flags=re.S)
plain = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s))).strip()
one = lambda q: plain(re.search(q, body, re.S)[0])
glue = lambda q: ' '.join(plain(m).replace(' ', '\u00a0') for m in re.findall(r'<span>(.*?)</span>', re.search(q, body, re.S)[0]))
lead, facts, ask, card = one(r'<p class="lead">.*?</p>'), glue(r'<p class="facts">.*?</p>'), one(r'<p class="ask" id="ask".*?</p>'), one(r'<p class="first-line">.*?</p>')
then = re.search(r"open \? '(It .*?)'", open(os.path.join(HERE, 'yes.js'), encoding='utf-8').read())[1]
btns = [plain(m) for m in re.findall(r'class="btn[^>]*>(.*?)</(?:a|button)>', body, flags=re.S)]
h1 = [plain(m) for m in re.findall(r'<span>(.*?)</span>', re.search(r'<h1.*?</h1>', body, re.S)[0])]
TEXT = {'text': [(plain(m), 18) for m in re.findall(r'<p>(.*?)</p>', body, flags=re.S)] + [(lead, 18), (facts, 14)],
        'big': [(s, 16) for s in btns] + [(ask, 19), (then, 19), (card, 19)], 'head': [(s, 50) for s in h1]}
real = {c: Face(OURS, w) for c, w in (('text', 400), ('big', 900), ('head', 900))}
out, spare = [], {}
pc = lambda v: '%g%%' % round(v * 100, 2)
for c, lines in TEXT.items():
    f = real[c]
    for dev, path in DEVICE.items():
        g = Face(path(c))
        k = round(sum(f.width(s, z) for s, z in lines) / sum(g.width(s, z) for s, z in lines), 4)
        spare[c, dev] = (g, k)
        out.append({'device': dev, 'cut': c, 'size-adjust': pc(k), 'ascent-override': pc(f.up / k), 'descent-override': pc(f.down / k), 'line-gap-override': pc(f.gap / k)})


def wrap(face, k, s, size, spacing, room):
    lines, cur = 1, ''
    for w in s.split(' '):
        t = (cur + ' ' + w).strip()
        if cur and face.width(t, size, spacing, k) > room:
            lines, cur = lines + 1, w
        else:
            cur = t
    return lines


def first(vw):  # the first screen of a phone, as page.css sets it
    side, u = min(20, max(18, vw * .05)), vw / 390
    room = vw - 2 * side
    yield 'lead', 'text', lead, max(18, 12 * u), 0, room
    yield 'facts', 'text', facts, 13.5 if vw <= 352 else max(14, 8 * u), 0, room
    yield 'request', 'big', ask, 19 * u, -.02, room
    yield 'answer', 'big', then, 19 * u, -.02, 172 * u
    yield 'post', 'big', card, 19 * u, -.025, 140 * u
    for b in btns[1:3]:
        yield 'button', 'big', b, 15.5 if vw > 352 else 14, -.01, (room - 10) / 2 - 16


odd, over = {}, set()
for vw in range(320, 700):
    for name, key, s, size, sp, room in first(vw):
        if len({wrap(f, k, s, size, sp, room) for f, k in [(real[key], 1)] + [spare[key, d] for d in DEVICE]}) > 1:
            odd.setdefault(name, []).append(vw)
    for s in h1:
        if any(f.width(s, 50.5 * vw / 390, -.035, k) > vw - 2 * min(20, max(18, vw * .05)) for f, k in [(real['head'], 1)] + [spare['head', d] for d in DEVICE]):
            over.add(vw)
print('the headline is wider than its room at: %s' % (sorted(over)[:9] or 'none'))
for name, at in odd.items():
    print('%s breaks elsewhere in a spare font at %d windows: %s' % (name, len(at), at if len(at) < 40 else '%d..%d' % (at[0], at[-1])))
known = {320, 344, 360, 375, 384, 390, 393, 402, 412, 414, 428, 430, 440}
bad = bool(over) or any(known & set(at) for at in odd.values())
json.dump(out, open(os.path.join(HERE, 'fallback.json'), 'w'), indent=1)
print('===FALLBACK_FAILED===' if bad else '===FALLBACK_OK===')
sys.exit(1 if bad else 0)
