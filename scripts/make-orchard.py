# Run from the repo root. Builds public/brand/edge/orchard-row.svg: a row of the kit's apple trees receding into the distance,
# as on a farm. Trees grow in one by one (back to front), then apples appear. Plays once.
TRUNK = 'M184 470C190 410 188 350 172 300L150 270L164 266L192 300L198 250L210 250L212 302L246 262L258 270L230 306C216 350 214 410 222 470Z'
CANOPY = [(200,170,118),(104,214,84),(296,214,84),(148,110,78),(252,110,78),(200,250,92),(200,74,64)]
APPLE = ('<path d="M100 62C80 44 26 40 18 96C10 150 44 206 78 208C90 209 94 202 100 202C106 202 110 209 122 208C156 206 190 150 182 96C174 40 120 44 100 62Z" fill="#E67A63"/>'
         '<path d="M100 64C100 44 104 30 113 18" stroke="#E67A63" stroke-width="9" stroke-linecap="round"/>'
         '<path fill="#E67A63" transform="translate(136 30) rotate(20) scale(0.4222)" d="M41 -42C44 -16 38 14 18 33C4 46 -18 48 -31 38C-44 27 -38 6 -22 -9C-6 -24 16 -37 41 -42Z"/>')
APPLES = [(150,220),(312,236),(222,128),(272,292),(176,302),(298,140),(236,212),(112,262),(352,286)]
def apple(x, y, k=.2):
    return f'<g transform="translate({x-100*k:.1f} {y-125*k:.1f}) scale({k})">{APPLE}</g>'
def tree(cx, gy, s, i, canopy='#397D79'):
    # kit tree: trunk base centre (203, 470) in its own coordinates
    t = f'translate({cx-203*s:.1f} {gy-470*s:.1f}) scale({s})'
    c = ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{canopy}"/>' for x, y, r in CANOPY)
    a = ''.join(f'<g class="ap" style="animation-delay:{1.4+i*.25+j*.06:.2f}s">{apple(x, y)}</g>' for j, (x, y) in enumerate(APPLES))
    return (f'<g transform="{t}"><g class="tr" style="animation-delay:{.15+i*.28:.2f}s">'
            f'<path d="{TRUNK}" fill="#222946"/>{c}</g>{a}</g>')
rows = [(70, 228, .24), (160, 262, .32), (272, 306, .42), (410, 362, .56)]
shadows = ''.join(f'<ellipse cx="{cx}" cy="{gy}" rx="{70*s:.1f}" ry="{9*s:.1f}" fill="#A6A9D5" opacity=".35"/>' for cx, gy, s in rows)
trees = shadows + ''.join(tree(cx, gy, s, i) for i, (cx, gy, s) in enumerate(rows))
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 92 560 330" fill="none" role="img" aria-label="A row of apple trees on a farm, receding into the distance">
<title>A row of apple trees</title>
<style>
.tr{{transform-box:fill-box;transform-origin:50% 100%;animation:grow .9s cubic-bezier(.2,.7,.2,1) both}}
.ap{{transform-box:fill-box;transform-origin:50% 50%;animation:pop .45s cubic-bezier(.2,.8,.3,1.4) both}}
.gl{{stroke-dasharray:640;stroke-dashoffset:640;animation:draw 1s ease-out forwards}}
@keyframes grow{{from{{opacity:0;transform:scale(.2,0)}}to{{opacity:1;transform:none}}}}
@keyframes pop{{from{{opacity:0;transform:scale(0)}}to{{opacity:1;transform:none}}}}
@keyframes draw{{to{{stroke-dashoffset:0}}}}
@media (prefers-reduced-motion:reduce){{.tr,.ap,.gl{{animation:none;stroke-dashoffset:0}}}}
</style>
<defs><linearGradient id="hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<path class="gl" d="M16 216C40 222 56 225 70 228S120 246 160 262S230 290 272 306S360 342 410 362S500 396 546 412" stroke="#A6A9D5" stroke-width="3" stroke-linecap="round"/>
{trees}
<ellipse cx="504" cy="403" rx="34" ry="4" fill="#A6A9D5" opacity=".35"/>
<g class="ap" style="animation-delay:2.6s" transform="translate(0 5)">
  {apple(484, 357, .11)}{apple(504, 353, .11)}{apple(524, 357, .11)}
  <path d="M472 368H536L528 396Q504 401 480 396Z" fill="#E6E7F4" stroke="#222946" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M478 382H530M488 369L490 398M504 369V399M520 369L518 398" stroke="#222946" stroke-width="1.75" stroke-linecap="round"/>
  <rect x="467" y="362" width="74" height="9" rx="4.5" fill="#fff" stroke="#222946" stroke-width="2.5"/>
  <path d="M476 363C478 332 530 332 532 363" stroke="#222946" stroke-width="3" stroke-linecap="round"/>
</g></svg>'''
open('/home/claude/appleseed/public/brand/edge/orchard-row.svg', 'w').write(svg)
print(len(svg))
