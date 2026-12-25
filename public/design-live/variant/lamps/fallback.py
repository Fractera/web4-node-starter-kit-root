# python3 fallback.py <folder with roboto-400.woff2 and roboto-700.woff2>: writes fallback.json.
# Until Madefor arrives the words stand in a font of the device. The real words of page.html are shaped with HarfBuzz in our two weights, and in
# Arial (Liberation Sans has its widths) and Roboto; each spare font is resized so that they take the same room, and its height is set to ours.
# Then the first screen of a phone is laid out in all three, for every width from 320 to 699, and the script fails if a line breaks elsewhere at a
# known phone. Needs fonttools, brotli, uharfbuzz.
import html, io, json, os, re, sys
import uharfbuzz as hb
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
OURS = os.path.join(HERE, '..', '..', 'assets', 'fonts', 'wix-madefor-display-latin-wght-normal.woff2')
DEVICE = {'Arial': lambda c: '/usr/share/fonts/truetype/liberation/LiberationSans-%s.ttf' % ('Regular' if c == 'text' else 'Bold'),
          'Roboto': lambda c: os.path.join(sys.argv[1], 'roboto-%d.woff2' % (400 if c == 'text' else 700))}
WORDS = .05  # the word spacing of page.css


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
        return (sum(p.x_advance for p in b.glyph_positions) / self.upm * k + spacing * len(s) + WORDS * (s.count(' ') + s.count('\u00a0'))) * size


src = open(os.path.join(HERE, 'page.html'), encoding='utf-8').read()
body = re.sub(r'<(style|script)>.*?</\1>|\{\{.*?\}\}', ' ', src[src.index('<body>'):], flags=re.S)
plain = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s))).strip()
lead = plain(re.search(r'<p class="lead">.*?</p>', body, re.S)[0])
facts = ' '.join(plain(m).replace(' ', '\u00a0') for m in re.findall(r'<span>(.*?)</span>', re.search(r'<p class="facts">.*?</p>', body, re.S)[0]))
H1 = [plain(p) for p in re.split(r'<br class="slim">', re.search(r'<h1[^>]*>(.*?)</h1>', body, re.S)[1])]
REQ = {m[0]: m[1] for m in re.findall(r'<p class="req" data-for="(\w+)"[^>]*>(.*?)</p>', body, re.S)}
note = plain(REQ['note'])
poster, lines = [[plain(m) for m in re.findall(r'<span[^>]*>(.*?)</span>', REQ[k])] for k in ('poster', 'list')]
then = re.search(r"open \? '(It .*?)'", open(os.path.join(HERE, 'yes.js'), encoding='utf-8').read())[1]
btns = [plain(m) for m in re.findall(r'class="btn[^>]*>(.*?)</(?:a|button)>', body, flags=re.S)]
TEXT = {'text': [(plain(m), 18) for m in re.findall(r'<p>(.*?)</p>', body, flags=re.S) if plain(m)] + [(lead, 17), (facts, 14)],
        'big': [(s, 55) for s in H1] + [(note, 16)] + [(s, 39) for s in poster[:2]] + [(s, 18) for s in lines] + [(s, 16) for s in btns] + [(then, 17)]}
real = {c: Face(OURS, w) for c, w in (('text', 400), ('big', 800))}
out, spare = [], {}
pc = lambda v: '%g%%' % round(v * 100, 2)
for c, words in TEXT.items():
    f = real[c]
    for dev, path in DEVICE.items():
        g = Face(path(c))
        # the word spacing does not grow with size-adjust, so it is left out on both sides
        bare = lambda q: sum(q.width(s, z) - WORDS * (s.count(' ') + s.count('\u00a0')) * z for s, z in words)
        k = round(bare(f) / bare(g), 4)
        spare[c, dev] = (g, k)
        out.append({'device': dev, 'cut': c, 'size-adjust': pc(k), 'ascent-override': pc(f.up / k), 'descent-override': pc(f.down / k), 'line-gap-override': pc(f.gap / k)})


def wrap(face, k, s, size, spacing, room):
    n, cur = 1, ''
    for w in s.split(' '):
        t = (cur + ' ' + w).strip()
        if cur and face.width(t, size, spacing, k) > room:
            n, cur = n + 1, w
        else:
            cur = t
    return n


def first(vw):  # the first screen of a phone, as page.css sets it
    u, room = vw / 390, vw - 2 * min(20, max(18, vw * .05))
    yield 'lead', 'text', lead, max(17, 11.5 * u), 0, min(room, 27 * max(17, 11.5 * u))
    yield 'facts', 'text', facts, max(14, 9 * u), 0, room
    yield 'answer', 'big', then, 17.5 * u, -.02, 200 * u
    for s in btns[1:3]:
        yield 'button', 'big', s, max(min(16, .044 * vw), 10 * u), 0, (room - 10) / 2 - 14


odd, over = {}, {}
for vw in range(320, 700):
    u, room = vw / 390, vw - 2 * min(20, max(18, vw * .05))
    for name, c, s, size, sp, w in first(vw):
        faces = [(real[c], 1)] + [spare[c, d] for d in DEVICE]
        if len({wrap(f, k, s, size, sp, w) for f, k in faces}) > 1:
            odd.setdefault(name, []).append(vw)
        if name == 'button' and any(f.width(s, size, sp, k) > w for f, k in faces):
            over.setdefault('button «%s»' % s, []).append(vw)
    for f, k in [(real['big'], 1)] + [spare['big', d] for d in DEVICE]:
        for name, words, size, sp, w in (('headline', H1, 53.5 * u, -.045, room), ('note', [note], 16.4 * u, -.025, 268 * u), ('poster', poster[:2], 39 * u, -.04, 268 * u), ('list', lines, 18.5 * u, -.025, 208 * u)):
            if any(f.width(s, size, sp, k) > w for s in words):
                over.setdefault(name, []).append(vw)
for name, at in over.items():
    print('%s is wider than its room at %d..%d' % (name, min(at), max(at)))
for name, at in odd.items():
    print('%s breaks elsewhere in a spare font at %d windows: %s' % (name, len(at), at if len(at) < 40 else '%d..%d' % (at[0], at[-1])))
known = {320, 344, 360, 375, 384, 390, 393, 402, 412, 414, 428, 430, 440}
bad = bool(over) or any(known & set(at) for at in odd.values())
json.dump(out, open(os.path.join(HERE, 'fallback.json'), 'w'), indent=1)
print('===FALLBACK_FAILED===' if bad else '===FALLBACK_OK===')
sys.exit(1 if bad else 0)
