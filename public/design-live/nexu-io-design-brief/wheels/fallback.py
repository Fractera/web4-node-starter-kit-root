# python3 fallback.py <folder with roboto-400.woff2 and roboto-700.woff2> — writes fallback.json, prints the table.
# Until DM Sans and Space Grotesk arrive, the words stand in a font of the device. This script shapes the real words of page.html with
# HarfBuzz (kerning and all) in our fonts and in Arial (Liberation Sans has its widths) and Roboto, and counts how much each one has to be
# resized so that the words take the same room. Then it lays the lines of the first screen out in both and fails if one breaks elsewhere.
# Needs fonttools, brotli, uharfbuzz. The build needs none of them: it reads fallback.json.
import html, io, json, os, re, sys
import uharfbuzz as hb
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, '..', '..', 'assets', 'fonts')
LIB = '/usr/share/fonts/truetype/liberation/LiberationSans-%s.ttf'
ROBOTO = os.path.join(sys.argv[1], 'roboto-%d.woff2')


class Face:
    def __init__(self, file, wght=None):
        t = TTFont(file)
        h = t['hhea']
        self.upm = t['head'].unitsPerEm
        self.up, self.down, self.gap = h.ascent / self.upm, -h.descent / self.upm, h.lineGap / self.upm
        t.flavor = None
        b = io.BytesIO()
        t.save(b)
        self.font = hb.Font(hb.Face(b.getvalue()))
        if wght:
            self.font.set_variations({'wght': wght})

    def width(self, s, spacing=0, adjust=1):
        """In em. Letter spacing is a share of the font size: size-adjust does not touch it."""
        b = hb.Buffer()
        b.add_str(s)
        b.guess_segment_properties()
        hb.shape(self.font, b, {'liga': spacing == 0, 'clig': spacing == 0})
        return sum(p.x_advance for p in b.glyph_positions) / self.upm * adjust + spacing * len(s)


src = open(os.path.join(HERE, 'page.html'), encoding='utf-8').read()
body = re.sub(r'<(style|script)>.*?</\1>|\{\{.*?\}\}', ' ', src[src.index('<body>'):], flags=re.S)
plain = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s))).strip()
def words(tags):
    return [plain(m[1]) for m in re.findall(r'<(%s)\b[^>]*>(.*?)</\1>' % tags, body, flags=re.S) if plain(m[1])]


TEXT = {
    ('DM Sans', 400): words('p'),
    ('DM Sans', 700): [plain(m) for m in re.findall(r'class="btn[^>]*>(.*?)</(?:a|button)>', body, flags=re.S)] + words('b'),
    ('Space Grotesk', 700): words('h1|h2|h3|summary'),
    ('Space Grotesk', 400): words('h1|h2|h3|summary'),
}
FILE = {'DM Sans': 'dm-sans-latin-wght-normal.woff2', 'Space Grotesk': 'space-grotesk-latin-wght-normal.woff2'}
DEVICE = {'Arial': lambda w: LIB % ('Bold' if w == 700 else 'Regular'), 'Roboto': lambda w: ROBOTO % w}

out, real, spare = [], {}, {}
for (fam, w), lines in TEXT.items():
    f = real[fam, w] = Face(os.path.join(FONTS, FILE[fam]), w)
    for dev, path in DEVICE.items():
        g = Face(path(w))
        k = sum(f.width(s) for s in lines) / sum(g.width(s) for s in lines)
        k = round(k, 4)
        spare[fam, w, dev] = (g, k)
        pc = lambda v: '%g%%' % round(v * 100, 2)
        out.append({'family': fam, 'weight': w, 'device': dev, 'size-adjust': pc(k), 'ascent-override': pc(f.up / k),
                    'descent-override': pc(f.down / k), 'line-gap-override': pc(f.gap / k)})


def wrap(face, k, s, size, room, spacing):
    if '\n' in s:
        return sum(wrap(face, k, part, size, room, spacing) for part in s.split('\n'))
    lines, cur = 1, ''
    for w in s.split(' '):
        t = (cur + ' ' + w).strip()
        if cur and face.width(t, spacing, k) * size > room:
            lines, cur = lines + 1, w
        else:
            cur = t
    return lines


# The first screen, as page.css sets it: root size, side margin, font sizes
def lines_at(vw):
    phone = vw < 700
    rem = 17 if phone else 18
    pad = min(20, max(18, vw * 0.05128)) if phone else 40
    room = vw - 2 * pad
    yield 'h1', ('Space Grotesk', 700), plain(re.search(r'<h1.*?</h1>', body, re.S)[0]).replace('AI ', 'AI ' if vw < 993 else 'AI\n'), vw * 0.124 if vw < 993 else min(vw * 0.071, 108), room, -0.045
    yield 'lead', ('DM Sans', 400), plain(re.search(r'<p class="lead">.*?</p>', body, re.S)[0]), rem * (1.1 if phone else 1.25), room, 0
    yield 'facts', ('DM Sans', 400), plain(re.search(r'<p class="facts">.*?</p>', body, re.S)[0]), rem * (0.9 if phone else 0.95), room, 0
    # under 360 the words of two buttons do not fit side by side in one line: each takes two
    inner = (room - 12) / 2 - 6 - 16 if vw < 360 else room
    for name in ('Get Fractera free', 'See how it works'):
        yield ('button «%s»' % name), ('DM Sans', 700), name, rem, inner, 0


bad = 0
print('| Window | Line | Own font, px | Arial, px | Roboto, px | Room, px | Lines own / Arial / Roboto |\n|---|---|---|---|---|---|---|')
for vw in (320, 360, 390, 393, 1440):
    row = {}
    for name, key, s, size, room, sp in lines_at(vw):
        f = real[key]
        long = lambda face, k: max(face.width(part, sp, k) for part in s.split('\n')) * size
        px, n = [long(f, 1)], [wrap(f, 1, s, size, room, sp)]
        for dev in DEVICE:
            g, k = spare[(*key, dev)]
            px.append(long(g, k))
            n.append(wrap(g, k, s, size, room, sp))
        bad += len(set(n)) > 1
        if name.startswith('button'):
            row[name] = px
        print('| %d | %s | %.1f | %.1f | %.1f | %.1f | %d / %d / %d |' % (vw, name, *px, room, *n))
    if 360 <= vw < 700:
        # one row of two: both words, their padding, borders (3 px) and the space between them, as page.css gives them
        side, between = (5, 8) if vw < 390 else (8, 12)
        need = [sum(p[i] for p in row.values()) + 2 * (2 * side + 6) + between for i in range(3)]
        room = vw - 2 * min(20, max(18, vw * 0.05128))
        bad += any(x > room for x in need)
        print('| %d | both buttons in one row | %.1f | %.1f | %.1f | %.1f | %s |' % (vw, *need, room, ' / '.join('1' if x <= room else '2' for x in need)))
odd = [vw for vw in range(320, 1921) for name, key, s, size, room, sp in lines_at(vw)
       if len({wrap(real[key], 1, s, size, room, sp)} | {wrap(*spare[(*key, d)], s, size, room, sp) for d in DEVICE}) > 1]
print('windows of 320-1920 px where a line breaks elsewhere in a spare font: %s' % (sorted(set(odd)) or 'none'))
json.dump(out, open(os.path.join(HERE, 'fallback.json'), 'w'), indent=1)
for o in out:
    print(o)
print('===FALLBACK_FAILED=== %d' % bad if bad else '===FALLBACK_OK===')
sys.exit(1 if bad else 0)
