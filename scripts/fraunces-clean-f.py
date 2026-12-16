"""Simplify two Fraunces letters for the Appleseed headings.

f: straight stem and a plain arch, ending in a round terminal borrowed from the font's own r
   (in place of the swan-neck stem and the ball hanging down from the top).
J and j: straight stem and a simple hook, ending in the same r terminal turned upside down
   (in place of the stem that swings right and curls back into a ball).
Ligatures (fi, fl, ff) are built from f, so they follow.

usage: python3 fraunces-clean-f.py <fraunces-latin-*-normal.woff2> <output.woff2>
"""
import sys
import pathops
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen

src, dst = sys.argv[1], sys.argv[2]
font = TTFont(src)
gs = font.getGlyphSet()
glyf = font['glyf']
I, U, D = pathops.PathOp.INTERSECTION, pathops.PathOp.UNION, pathops.PathOp.DIFFERENCE


def outline(name, transform=None):
    p = pathops.Path()
    pen = p.getPen()
    gs[name].draw(TransformPen(pen, transform) if transform else pen)
    return p


def rect(x0, y0, x1, y1):
    p = pathops.Path(); pen = p.getPen()
    pen.moveTo((x0, y0)); pen.lineTo((x1, y0)); pen.lineTo((x1, y1)); pen.lineTo((x0, y1)); pen.closePath()
    return p


def edges(path, y):
    b = pathops.op(path, rect(-500, y - 15, 3000, y + 15), I).bounds
    return b[0], b[2]


def save(name, path):
    tt = TTGlyphPen(gs)
    path.draw(Cu2QuPen(tt, 1.0, reverse_direction=True))
    g = tt.glyph()
    glyf[name] = g
    g.recalcBounds(glyf)
    adv, _ = font['hmtx'][name]
    font['hmtx'][name] = (adv, g.xMin)


def hooked(L, R, top, cut, k, flip=None, kx=None):
    """A straight stem from `cut` up to an arch over to the right, ending in a round terminal
    like the font's r. k scales the arch and terminal to the stem. flip=(c, d) turns it 180 degrees."""
    def P(x, y):
        return (flip[0] - x, flip[1] - y) if flip else (x, y)
    kx = kx or k
    a = lambda dx: R + dx * kx
    v = lambda dy: top - dy * k
    p = pathops.Path(); pen = p.getPen()
    pen.moveTo(P(L, cut))
    pen.lineTo(P(L, v(260)))
    pen.curveTo(P(L, v(95)), P(L + 110 * kx, top), P(a(40), top))            # outer arch
    pen.curveTo(P(a(150), top), P(a(235), v(22)), P(a(278), v(78)))          # into the terminal
    pen.curveTo(P(a(304), v(112)), P(a(304), v(175)), P(a(272), v(208)))     # round end
    pen.curveTo(P(a(240), v(242)), P(a(182), v(246)), P(a(148), v(214)))
    pen.curveTo(P(a(120), v(188)), P(a(114), v(150)), P(a(122), v(118)))
    pen.curveTo(P(a(104), v(98)), P(a(74), v(88)), P(a(46), v(88)))          # inner arch
    pen.curveTo(P(a(14), v(88)), P(R, v(112)), P(R, v(235)))
    pen.lineTo(P(R, cut))
    pen.closePath()
    return p


# ---------- f ----------
f = outline('f')
fcut = 945
L, R = edges(f, fcut - 10)                   # stem just above the crossbar
top = glyf['f'].yMax
lower = pathops.op(f, rect(-500, -500, 3000, fcut), I)
save('f', pathops.op(lower, hooked(L, R, top, fcut - 30, (R - L) / 259), U))

# ---------- J ----------
J = outline('J')
jcut = 640
JL, JR = edges(J, jcut + 20)
jbot = glyf['J'].yMin
upper = pathops.op(J, rect(-500, jcut, 3000, 3000), I)
# draw the hook the right way up (stem JL..JR, "top" at the bottom edge), then turn it 180 degrees
c, d = JL + JR, 2 * jbot  # x' = c - x, y' = d - y  -> y = jbot maps to jbot
k = (JR - JL) / 259
hook = hooked(JL, JR, jbot, d - (jcut + 30), k, flip=(c, d))
save('J', pathops.op(upper, hook, U))

# ---------- j ----------
j = outline('j')
jc = 200                                      # the stem is straight above this
jl, jr = edges(j, jc + 40)
jb = glyf['j'].yMin
upper = pathops.op(j, rect(-500, jc, 3000, 3000), I)   # keeps the dot and the top serif
k = (jr - jl) / 259
# a slightly narrower hook so it doesn't reach under the letter before it
hook = hooked(jl, jr, jb, 2 * jb - (jc + 30), k, flip=(jl + jr, 2 * jb), kx=k * 0.88)
save('j', pathops.op(upper, hook, U))

font.flavor = 'woff2'
font.save(dst)
print(src, 'f stem', round(L), round(R), 'J stem', round(JL), round(JR), 'f xMax', glyf['f'].xMax, 'J xMin', glyf['J'].xMin, 'j xMin', glyf['j'].xMin)
