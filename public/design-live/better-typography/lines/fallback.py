# python3 fallback.py <folder with noto-400.woff2 and noto-700.woff2>: writes fallback.json.
# Until Piazzolla arrives the words stand in a font of the device. The real words of page.html are shaped with HarfBuzz in our two weights,
# and in Times New Roman (Liberation Serif has its widths) and Noto Serif; each spare font is resized so that they take the same room, and
# its height is set to ours. Then the first screen of a phone is laid out in all three, and the script fails if a line breaks elsewhere at a known phone.
# Needs fonttools, brotli, uharfbuzz.
import html, io, json, os, re, sys
import uharfbuzz as hb
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
OURS = os.path.join(HERE, '..', '..', 'assets', 'fonts', 'piazzolla-latin-opsz-normal.woff2')
DEVICE = {'Times': lambda c: '/usr/share/fonts/truetype/liberation/LiberationSerif-%s.ttf' % ('Regular' if c == 'text' else 'Bold'),
          'Noto': lambda c: os.path.join(sys.argv[1], 'noto-%d.woff2' % (400 if c == 'text' else 700))}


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

    def width(self, s, size, spacing=0, k=1, words=0):
        if self.weight:
            self.font.set_variations({'wght': self.weight, 'opsz': min(30, max(8, size))})
        b = hb.Buffer()
        b.add_str(s)
        b.guess_segment_properties()
        hb.shape(self.font, b, {'liga': spacing == 0, 'clig': spacing == 0})
        return (sum(p.x_advance for p in b.glyph_positions) / self.upm * k + spacing * len(s) + words * (s.count(' ') + s.count('\u00a0'))) * size


src = open(os.path.join(HERE, 'page.html'), encoding='utf-8').read()
body = re.sub(r'<(style|script)>.*?</\1>|\{\{.*?\}\}', ' ', src[src.index('<body>'):], flags=re.S)
SET = dict(re.findall(r"(\w+): \{ text: '([^']+)'", open(os.path.join(HERE, 'list.mjs'), encoding='utf-8').read()))
plain = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s))).strip()
one = lambda q: plain(re.search(q, body, re.S)[0])
lead = one(r'<p class="lead">.*?</p>')
facts = ' '.join(plain(m).replace(' ', '\u00a0') for m in re.findall(r'<span>(.*?)</span>', re.search(r'<p class="facts.*?</p>', body, re.S)[0]))
btns = [plain(m) for m in re.findall(r'class="btn[^>]*>(.*?)</(?:a|button)>', body, flags=re.S)]
H1 = ['Your', 'personal AI', 'assistant', 'in Telegram']
if plain(re.search(r'<h1.*?</h1>', body, re.S)[0]) != ' '.join(H1):
    sys.exit('the headline has changed')
TEXT = {'text': [(plain(m), 18) for m in re.findall(r'<p class="t-body">(.*?)</p>', body, flags=re.S) if plain(m)] + [(lead, 20), (facts, 15), (SET['post'], 38), (SET['ask'], 38)],
        'big': [(s, 64) for s in H1] + [(s, 18) for s in btns]}
real = {c: Face(OURS, w) for c, w in (('text', 400), ('big', 900))}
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
        if cur and face.width(t, size, spacing, k, .04) > room:
            lines, cur = lines + 1, w
        else:
            cur = t
    return lines


def first(vw):  # the first screen of a phone, as page.css sets it
    room = vw - 2 * min(20, max(18, vw * .05))
    yield 'lead', lead, 18 if vw <= 330 else max(19, 1.11 * 16 + .0057 * vw), 0, room
    yield 'facts', facts, 14 if vw <= 330 else 15, 0, room
    yield 'answer', 'It goes out to your channel now.', max(17, 1.08 * 16 + .0019 * vw), 0, room - 96


odd, over = {}, set()
for vw in range(320, 700):
    room = vw - 2 * min(20, max(18, vw * .05))
    for name, s, size, sp, w in first(vw):
        n = {wrap(f, k, s, size, sp, w) for f, k in [(real['text'], 1)] + [spare['text', d] for d in DEVICE]}
        if len(n) > 1:
            odd.setdefault(name, []).append(vw)
    for f, k in [(real['big'], 1)] + [spare['big', d] for d in DEVICE]:
        if any(f.width(s, .164 * vw, -.012, k, .075) > room for s in H1):
            over.add(vw)
    for f, k in [(real['text'], 1)] + [spare['text', d] for d in DEVICE]:  # one line that never breaks: it may use a little of the margin
        if f.width(SET['post'], .097 * vw, -.02, k, .04) > room + (8 if f is not real['text'] else 0):
            over.add(vw)
print('the headline or the post is wider than its room at: %s' % (sorted(over)[:9] or 'none'))
for name, at in odd.items():
    print('%s breaks elsewhere in a spare font at %d windows: %s' % (name, len(at), at if len(at) < 40 else '%d..%d' % (at[0], at[-1])))
known = {320, 344, 360, 375, 384, 390, 393, 402, 412, 414, 428, 430, 440}
bad = bool(over) or any(known & set(at) for at in odd.values())
json.dump(out, open(os.path.join(HERE, 'fallback.json'), 'w'), indent=1)
print('===FALLBACK_FAILED===' if bad else '===FALLBACK_OK===')
sys.exit(1 if bad else 0)
