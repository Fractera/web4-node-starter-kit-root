# python3 fallback.py <folder with roboto-400.woff2 and roboto-700.woff2>: writes fallback.json.
# Until Hubot Sans arrives the words stand in a font of the device. The real words of page.html are shaped with HarfBuzz in our four cuts and
# in Arial (Liberation Sans has its widths) and Roboto; each spare font is resized so that they take the same room. Then the first screen is
# laid out in all three, and the script fails if a line breaks elsewhere at a known window. Needs fonttools, brotli, uharfbuzz.
import html, io, json, os, re, sys
import uharfbuzz as hb
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
OURS = os.path.join(HERE, '..', '..', 'assets', 'fonts', 'hubot-sans-latin-wdth-normal.woff2')
DEVICE = {'Arial': lambda w: '/usr/share/fonts/truetype/liberation/LiberationSans-%s.ttf' % ('Regular' if w == 'text' else 'Bold'),
          'Roboto': lambda w: os.path.join(sys.argv[1], 'roboto-%d.woff2' % (400 if w == 'text' else 700))}
AIR = .06  # word-spacing of the page


class Face:
    def __init__(self, file, axes=None):
        t = TTFont(file)
        h = t['hhea']
        self.upm = t['head'].unitsPerEm
        self.up, self.down, self.gap = h.ascent / self.upm, -h.descent / self.upm, h.lineGap / self.upm
        t.flavor = None
        b = io.BytesIO()
        t.save(b)
        self.font = hb.Font(hb.Face(b.getvalue()))
        if axes:
            self.font.set_variations(axes)

    def width(self, s, spacing=0, k=1):
        b = hb.Buffer()
        b.add_str(s)
        b.guess_segment_properties()
        hb.shape(self.font, b, {'liga': spacing == 0, 'clig': spacing == 0})
        return sum(p.x_advance for p in b.glyph_positions) / self.upm * k + spacing * len(s) + AIR * len(re.findall('[ \u00a0]', s))


src = open(os.path.join(HERE, 'page.html'), encoding='utf-8').read()
body = re.sub(r'<(style|script)>.*?</\1>|\{\{.*?\}\}', ' ', src[src.index('<body>'):], flags=re.S)
plain = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s))).strip()
words = lambda tags: [plain(m[1]) for m in re.findall(r'<(%s)\b[^>]*>(.*?)</\1>' % tags, body, flags=re.S) if plain(m[1])]
btns = [plain(m) for m in re.findall(r'class="btn[^>]*>(.*?)</(?:a|button)>', body, flags=re.S)]
ask = [plain(re.search(r'<p class="ask".*?</p>', body, re.S)[0])]
TEXT = {'text': words('p'), 'ask': ask, 'big': btns + words('h1|h2|h3|summary'), 'narrow': btns[1:3]}
AXES = {'text': {'wght': 460, 'wdth': 100}, 'big': {'wght': 900, 'wdth': 125}, 'ask': {'wght': 700, 'wdth': 100}, 'narrow': {'wght': 900, 'wdth': 100}}
real = {c: Face(OURS, a) for c, a in AXES.items()}

out, spare = [], {}
pc = lambda v: '%g%%' % round(v * 100, 2)
for c, lines in TEXT.items():
    f = real[c]
    for dev, path in DEVICE.items():
        g = Face(path(c))
        air = AIR * sum(s.count(' ') for s in lines)
        k = round((sum(f.width(s) for s in lines) - air) / (sum(g.width(s) for s in lines) - air), 4)
        spare[c, dev] = (g, k)
        out.append({'device': dev, 'cut': c, 'size-adjust': pc(k), 'ascent-override': pc(f.up / k), 'descent-override': pc(f.down / k), 'line-gap-override': pc(f.gap / k)})


def wrap(face, k, s, size, room, sp=0):
    lines, cur = 1, ''
    for w in s.split(' '):
        t = (cur + ' ' + w).strip()
        if cur and face.width(t, sp, k) * size > room:
            lines, cur = lines + 1, w
        else:
            cur = t
    return lines


# The first screen, as page.css sets it (windows as tall as a phone or a laptop usually is)
def first(vw):
    phone, tablet = vw <= 699, vw <= 1088
    rem = 17.5 if phone else 19
    u = vw / (390 if phone else 600 if tablet else 1440)
    h = u if tablet else min(u, max(900 / 900, .62))
    pad = min(20, max(18, vw * .05128)) if phone else 40
    room = vw - 2 * pad
    lead = rem * (1.14 if phone else 1.25) if tablet else max(1.12 * rem, 27 * h)
    get = lambda q: plain(re.search(q, body, re.S)[0])
    glue = lambda q: ' '.join(plain(m).replace(' ', '\u00a0') for m in re.findall(r'<span>(.*?)</span>', re.search(q, body, re.S)[0]))
    side = sum(real['big'].width(b, -.01) * rem + 58 for b in btns[1:3]) + 12
    full = vw - 296 * u
    yield 'lead', 'text', get(r'<p class="lead">.*?</p>'), lead, room if tablet else min(20 * lead, full - 40 - side), 0
    yield 'facts', 'text', glue(r'<p class="facts">.*?</p>'), .9 * rem, room if tablet else full, 0
    yield 'ask', 'ask', get(r'<p class="ask".*?</p>'), (1.1 if phone else 1.2) * rem if tablet else max(1.05 * rem, 23 * h), vw - pad - 52 * u if tablet else 410 * u, 0
    if phone:
        for b in btns[1:3]:
            yield 'button', 'narrow', b, .92 * rem, (room - 10) / 2 - 10, -.01
    yield 'h1', 'big', 'Your\u00a0personal', min(vw * (.106 if phone else .109), 999 if phone else 7 * rem) if tablet else 119 * h, room if tablet else full, -.035


odd, over = {}, []
for vw in range(320, 1921):
    for name, key, s, size, room, sp in first(vw):
        faces = [(real[key], 1)] + [spare[key, d] for d in DEVICE]
        if name == 'h1':
            if any(f.width(s, sp, k) * size > room for f, k in faces):
                over.append(vw)
        elif len({wrap(f, k, s, size, room, sp) for f, k in faces}) > 1:
            odd.setdefault(name, []).append(vw)
print('the headline is wider than its room at: %s' % (over or 'none'))
for name, at in odd.items():
    print('%s breaks elsewhere in a spare font at %d windows: %s' % (name, len(at), at if len(at) < 40 else '%d..%d' % (at[0], at[-1])))
known = {320, 360, 375, 390, 393, 412, 430, 768, 820, 1024, 1280, 1366, 1440, 1536, 1920}
bad = bool(over) or any(known & set(at) for at in odd.values())
json.dump(out, open(os.path.join(HERE, 'fallback.json'), 'w'), indent=1)
print('===FALLBACK_FAILED===' if bad else '===FALLBACK_OK===')
sys.exit(1 if bad else 0)
