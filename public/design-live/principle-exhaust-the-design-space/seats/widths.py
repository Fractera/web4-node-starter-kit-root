# python3 widths.py : writes widths.json, the width of every word on a drawing at 100 px, shaped with HarfBuzz in our heavy cut.
# Needs fonttools, brotli, uharfbuzz.
import io, json, os, re
import uharfbuzz as hb
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
t = TTFont(os.path.join(HERE, '..', '..', 'assets', 'fonts', 'baloo-2-latin-wght-normal.woff2'))
t.flavor = None
b = io.BytesIO()
t.save(b)
font = hb.Font(hb.Face(b.getvalue()))
font.set_variations({'wght': 800})


def width(s):
    q = hb.Buffer()
    q.add_str(s)
    q.guess_segment_properties()
    hb.shape(font, q)
    return round(sum(p.x_advance for p in q.glyph_positions) / t['head'].unitsPerEm * 100, 1)


src = open(os.path.join(HERE, 'list.mjs'), encoding='utf-8').read()
words = sorted(set(re.findall(r"\['([^']+)', \d+[,\]]", src)) - {'wood', 'shell', 'arm', 'plan1', 'plan2', 'plan3'} | {'Your personal AI assistant', 'Your personal', 'AI assistant', 'in Telegram'})
json.dump({w: width(w) for w in words}, open(os.path.join(HERE, 'widths.json'), 'w'), indent=1)
print('%d words' % len(words))
