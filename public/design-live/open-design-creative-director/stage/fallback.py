# python3 fallback.py <folder with roboto-latin-400-normal.woff2 and roboto-latin-700-normal.woff2> — writes fallback.json.
# Until Encode Sans arrives the words stand in a font of the device. The real words of page.html are shaped with HarfBuzz in our font and in
# Arial (Liberation Sans has its widths) and Roboto; each spare font is resized so that they take the same room. Then the first screen is laid
# out in all three, and the script fails if a line breaks elsewhere. Needs fonttools, brotli, uharfbuzz; the build reads fallback.json alone.
import html, io, json, os, re, sys
import uharfbuzz as hb
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
OURS = os.path.join(HERE, '..', '..', 'assets', 'fonts', 'encode-sans-latin-wdth-normal.woff2')
DEVICE = {'Arial': lambda w: '/usr/share/fonts/truetype/liberation/LiberationSans-%s.ttf' % ('Bold' if w == 700 else 'Regular'),
          'Roboto': lambda w: os.path.join(sys.argv[1], 'roboto-latin-%d-normal.woff2' % w)}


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
        return sum(p.x_advance for p in b.glyph_positions) / self.upm * k + spacing * len(s)


src = open(os.path.join(HERE, 'page.html'), encoding='utf-8').read()
body = re.sub(r'<(style|script)>.*?</\1>|\{\{.*?\}\}', ' ', src[src.index('<body>'):], flags=re.S)
plain = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s))).strip()
words = lambda tags: [plain(m[1]) for m in re.findall(r'<(%s)\b[^>]*>(.*?)</\1>' % tags, body, flags=re.S) if plain(m[1])]
btns = [plain(m) for m in re.findall(r'class="btn[^>]*>(.*?)</(?:a|button)>', body, flags=re.S)]
TEXT = {(400, 100): words('p'), (700, 100): btns + words('b'), (700, 125): words('h1|h2|h3|summary')}

out, real, spare = [], {}, {}
pc = lambda v: '%g%%' % round(v * 100, 2)
for (w, wd), lines in TEXT.items():
    f = real[w, wd] = Face(OURS, {'wght': 430 if w == 400 else 700, 'wdth': wd})
    for dev, path in DEVICE.items():
        g = Face(path(w))
        k = round(sum(f.width(s) for s in lines) / sum(g.width(s) for s in lines), 4)
        spare[w, wd, dev] = (g, k)
        out.append({'device': dev, 'weight': w, 'width': wd, 'size-adjust': pc(k), 'ascent-override': pc(f.up / k), 'descent-override': pc(f.down / k), 'line-gap-override': pc(f.gap / k)})


def wrap(face, k, s, size, room):
    lines, cur = 1, ''
    for w in s.split(' '):
        t = (cur + ' ' + w).strip()
        if cur and face.width(t, 0, k) * size > room:
            lines, cur = lines + 1, w
        else:
            cur = t
    return lines


# The first screen, as page.css sets it. The headline breaks where the page says; it only has to fit its room.
def first(vw):
    phone, tablet = vw <= 699, vw <= 1088
    rem = 17 if phone else 18
    pad = min(20, max(18, vw * .05128)) if phone else 40 if tablet else min(84, max(40, vw * .044))
    room = vw - 2 * pad if tablet else vw / 2 - pad - 24
    yield 'lead', (400, 100), plain(re.search(r'<p class="lead">.*?</p>', body, re.S)[0]), rem * (1.1 if phone else 1.3), min(room, 27 * rem * (1.1 if phone else 1.3))
    # each fact stays whole, so its words are glued together
    yield 'facts', (400, 100), ' '.join(plain(m).replace(' ', '\u00a0') for m in re.findall(r'<span>(.*?)</span>', re.search(r'<p class="facts">.*?</p>', body, re.S)[0])), rem * (.86 if phone else .9), room
    if phone:
        for b in btns[1:3]:
            yield b, (700, 100), b, rem, (room - 10) / 2 - 20
    size = min(vw * .106, 6.2 * rem) if tablet else min(vw * .06, 6.7 * rem)
    yield 'h1', (700, 125), max(['Your personal', 'AI assistant', 'in Telegram'], key=lambda s: real[700, 125].width(s, -.03)).replace(' ', '\u00a0'), size, room


odd, over = {}, []
for vw in range(320, 1921):
    for name, key, s, size, room in first(vw):
        faces = [(real[key], 1)] + [spare[(*key, d)] for d in DEVICE]
        if name == 'h1':
            if any(f.width(s, -.03, k) * size > room for f, k in faces):
                over.append(vw)
        elif len({wrap(f, k, s, size, room) for f, k in faces}) > 1:
            odd.setdefault(name, []).append(vw)
print('the headline is wider than its room at: %s' % (over or 'none'))
for name, at in odd.items():
    print('%s breaks elsewhere in a spare font at %d windows: %s' % (name, len(at), at if len(at) < 40 else '%d..%d' % (at[0], at[-1])))
known = {320, 360, 390, 393, 430, 768, 820, 1024, 1280, 1440, 1920}
bad = bool(over) or any(known & set(at) for at in odd.values())
json.dump(out, open(os.path.join(HERE, 'fallback.json'), 'w'), indent=1)
print('===FALLBACK_FAILED===' if bad else '===FALLBACK_OK===')
sys.exit(1 if bad else 0)
