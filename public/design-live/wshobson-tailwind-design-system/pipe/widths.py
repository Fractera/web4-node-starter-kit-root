# python3 widths.py: writes widths.json, how wide each character of Hubot Sans is, in em: "big" at 900 and 125 % width, "text" at 460 and 100 %.
# Needs fonttools and brotli.
import json, os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
here = os.path.dirname(os.path.abspath(__file__))
font = os.path.join(here, '..', '..', 'assets', 'fonts', 'hubot-sans-latin-wdth-normal.woff2')
out = {}
for name, axes in (('big', {'wght': 900, 'wdth': 125}), ('text', {'wght': 460, 'wdth': 100})):
    t = instantiateVariableFont(TTFont(font), axes)
    cmap, hmtx, upm = t.getBestCmap(), t['hmtx'], t['head'].unitsPerEm
    out[name] = {chr(c): round(hmtx[cmap[c]][0] / upm, 4) for c in list(range(32, 127)) + [ord(q) for q in '–’“”'] if c in cmap}
json.dump(out, open(os.path.join(here, 'widths.json'), 'w'), ensure_ascii=False)
