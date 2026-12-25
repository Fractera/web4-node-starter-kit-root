# python3 widths.py : writes widths.json, the width of every word on a drawing at 100 px, shaped with HarfBuzz in our heavy cut.
# The widest of the optical sizes is taken, so a word is never wider on the page than here. Needs fonttools, brotli, uharfbuzz.
import io, json, os, re
import uharfbuzz as hb
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
t = TTFont(os.path.join(HERE, '..', '..', 'assets', 'fonts', 'bricolage-grotesque-latin-opsz-normal.woff2'))
t.flavor = None
b = io.BytesIO()
t.save(b)
font = hb.Font(hb.Face(b.getvalue()))


def width(s, opsz):
    font.set_variations({'wght': 800, 'opsz': opsz})
    q = hb.Buffer()
    q.add_str(s)
    q.guess_segment_properties()
    hb.shape(font, q)
    return sum(p.x_advance for p in q.glyph_positions) / 10


src = open(os.path.join(HERE, 'list.mjs'), encoding='utf-8').read()
words = sorted(set(re.findall(r"\['([^']+)', \d+, ", src)))
json.dump({w: round(max(width(w, o) for o in (14, 24, 40, 96)), 1) for w in words}, open(os.path.join(HERE, 'widths.json'), 'w'), indent=1)
print('%d words' % len(words))
