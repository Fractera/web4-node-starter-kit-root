# python3 widths.py — writes widths.json: how wide each character of Encode Sans is at weight 700, width 100, in em. Needs fonttools, brotli.
import json, os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
here = os.path.dirname(os.path.abspath(__file__))
t = instantiateVariableFont(TTFont(os.path.join(here, '..', '..', 'assets', 'fonts', 'encode-sans-latin-wdth-normal.woff2')), {'wght': 700, 'wdth': 100})
cmap, hmtx, upm = t.getBestCmap(), t['hmtx'], t['head'].unitsPerEm
chars = [chr(c) for c in range(32, 127)] + list('–’“”')
json.dump({c: round(hmtx[cmap[ord(c)]][0] / upm, 4) for c in chars}, open(os.path.join(here, 'widths.json'), 'w'), ensure_ascii=False)
