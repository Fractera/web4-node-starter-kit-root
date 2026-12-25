# python3 zero.py: writes zero-text.woff2 and zero-big.woff2, one character each: a plain 0 for the two cuts of the page.
# Hubot Sans has no plain zero of full size: its 0 has a bar across it in every feature, only the small index figures are plain. So the zero is the
# letter O of the same weight, narrowed along the font's own width axis (the stems keep their weight) until it is as wide as the 0 it replaces,
# and it stands in the same room: no line of the page moves. The Hubot licence reserves its name, so these files are called «Pipe Zero».
# Needs fonttools and brotli. build.mjs puts both files into the page.
import os
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', '..', 'assets', 'fonts', 'hubot-sans-latin-wdth-normal.woff2')


def cut(wght, wdth):
    return instantiateVariableFont(TTFont(SRC), {'wght': wght, 'wdth': wdth})


def span(t, name):
    g = t['glyf'][name]
    return g.xMin, g.xMax


for name, wght, wdth in (('text', 460, 100), ('big', 900, 125)):
    own = cut(wght, wdth)
    left, right = span(own, 'zero')
    lo, hi = 75, wdth
    for _ in range(12):
        mid = (lo + hi) / 2
        t = cut(wght, mid)
        a, b = span(t, 'O')
        lo, hi = (mid, hi) if b - a < right - left else (lo, mid)
    pen = TTGlyphPen(None)
    t.getGlyphSet()['O'].draw(TransformPen(pen, ((right - left) / (b - a), 0, 0, 1, left - a * (right - left) / (b - a), 0)))
    f = FontBuilder(own['head'].unitsPerEm, isTTF=True)
    f.setupGlyphOrder(['.notdef', 'zero'])
    f.setupCharacterMap({0x30: 'zero'})
    f.setupGlyf({'.notdef': TTGlyphPen(None).glyph(), 'zero': pen.glyph()})
    f.setupHorizontalMetrics({'.notdef': (500, 0), 'zero': (own['hmtx']['zero'][0], left)})
    h = own['hhea']
    f.setupHorizontalHeader(ascent=h.ascent, descent=h.descent, lineGap=h.lineGap)
    f.setupNameTable({'familyName': 'Pipe Zero', 'styleName': name, 'copyright': 'One glyph derived from Hubot Sans, Copyright 2021 The Hubot Sans Project Authors (https://github.com/github/hubot-sans)', 'licenseDescription': 'SIL Open Font License, Version 1.1', 'licenseInfoURL': 'https://openfontlicense.org'})
    f.setupOS2(sTypoAscender=h.ascent, sTypoDescender=h.descent, usWeightClass=wght)
    f.setupPost()
    f.font['head'].created = f.font['head'].modified = 3849724800
    f.font.recalcTimestamp = False
    f.font.flavor = 'woff2'
    out = os.path.join(HERE, 'zero-%s.woff2' % name)
    f.save(out)
    print(name, 'O at width %.1f, stretched by %.3f; room %d, contours %d, %d bytes' % (mid, (right - left) / (b - a), own['hmtx']['zero'][0], f.font['glyf']['zero'].numberOfContours, os.path.getsize(out)))
