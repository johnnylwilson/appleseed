# Appleseed service icons: navy 2.5 outlines, white / periwinkle 100 fills, teal accents, periwinkle text bars.
# Each plays once (about 1.5 to 2 s) and holds the final frame, which is the drawn icon. Reduced motion: still.
N='#222946'; T='#397D79'; P='#A6A9D5'; P100='#E6E7F4'; T100='#D7E8E6'
S=f'stroke="{N}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"'
KF='''@keyframes in{0%{opacity:0;transform:translateY(6px)}100%{opacity:1;transform:none}}
@keyframes pop{0%{opacity:0;transform:scale(.3)}70%{opacity:1;transform:scale(1.12)}100%{opacity:1;transform:scale(1)}}
@keyframes draw{0%{stroke-dashoffset:1}100%{stroke-dashoffset:0}}
@keyframes grow{0%{transform:scaleY(.05)}100%{transform:scaleY(1)}}
@keyframes drop{0%{opacity:0;transform:translateY(-14px)}55%{opacity:1;transform:translateY(1px)}75%{transform:translateY(-3px)}100%{opacity:1;transform:none}}
@keyframes spin{0%{transform:rotate(-120deg)}100%{transform:rotate(0)}}
@keyframes sweep{0%{opacity:0;transform:translate(10px,10px)}40%{opacity:1}65%{transform:translate(-4px,-3px)}100%{opacity:1;transform:none}}
@keyframes slide{0%{opacity:0;transform:translate(-10px,6px)}100%{opacity:1;transform:none}}
'''
BASE='''.a-in{transform-box:fill-box;transform-origin:50% 100%;animation:in .5s cubic-bezier(.2,.7,.2,1) both}
.a-pop{transform-box:fill-box;transform-origin:50% 50%;animation:pop .45s cubic-bezier(.2,.8,.3,1.2) both}
.a-draw{stroke-dasharray:1;animation:draw .45s ease-out both}
.a-grow{transform-box:fill-box;transform-origin:50% 100%;animation:grow .5s cubic-bezier(.2,.7,.2,1) both}
.a-drop{transform-box:fill-box;transform-origin:50% 100%;animation:drop .7s both}
.a-spin{transform-box:fill-box;transform-origin:50% 50%;animation:spin .9s cubic-bezier(.2,.7,.2,1) both}
.a-sweep{transform-box:view-box;animation:sweep .9s cubic-bezier(.3,.7,.3,1) both}
.a-slide{transform-box:view-box;animation:slide .6s cubic-bezier(.2,.7,.2,1) both}
'''
def d(s): return f'style="animation-delay:{s}s"'
def bar(x1,y,x2,delay,col=P,w=3): return f'<path class="a-draw" pathLength="1" d="M{x1} {y}H{x2}" stroke="{col}" stroke-width="{w}" stroke-linecap="round" {d(delay)}/>'
I={}
I['i-gbp']=(f'<g class="a-in"><rect x="12" y="12" width="40" height="40" rx="6" fill="#fff" {S}/><circle cx="24" cy="25" r="5.5" fill="{P100}" {S}/></g>'
  +bar(34,23,44,.35,N,2.5)+bar(34,29,41,.5)
  +''.join(f'<path class="a-pop" {d(.75+i*.1)} d="M{22+i*10} 37l1.6 3.2 3.5.5-2.6 2.4.7 3.5-3.2-1.7-3.2 1.7.7-3.5-2.6-2.4 3.5-.5z" fill="{T}"/>' for i in range(3)))
I['i-pages']=(f'<g class="a-in"><rect x="10" y="13" width="44" height="38" rx="5" fill="#fff" {S}/><path d="M10 22h44" stroke="{N}" stroke-width="2.5"/><circle cx="15.5" cy="17.5" r="1.4" fill="{N}"/><circle cx="20" cy="17.5" r="1.4" fill="{N}"/></g>'
  +f'<rect class="a-grow" {d(.35)} x="16" y="28" width="14" height="16" rx="2.5" fill="{T100}" stroke="{N}" stroke-width="2"/>'+bar(35,30,47,.5,N,2.5)+bar(35,36,45,.62)+bar(35,42,42,.74))
I['i-pin']=(f'<ellipse class="a-pop" {d(.15)} cx="32" cy="50" rx="13" ry="4" fill="{P100}" stroke="{N}" stroke-width="2"/>'
  +f'<g class="a-drop" {d(.35)}><path d="M32 10c-8.3 0-15 6.4-15 14.5C17 35.5 32 48 32 48s15-12.5 15-23.5C47 16.4 40.3 10 32 10z" fill="{T}" {S}/><circle cx="32" cy="24.5" r="5.5" fill="#fff" stroke="{N}" stroke-width="2"/></g>')
gear=' '.join(f'{x:.1f} {y:.1f}' for x,y in __import__('math') and [(32+r*__import__('math').cos(__import__('math').radians(a)),32+r*__import__('math').sin(__import__('math').radians(a))) for i in range(8) for a,r in ((i*45-11,20),(i*45-6,15.5),(i*45+6,15.5),(i*45+11,20))][:0])
import math
pts=[]
for i in range(8):
    b=i*45
    for a,r in ((b-12,15),(b-8,20.5),(b+8,20.5),(b+12,15)): pts.append(f'{32+r*math.cos(math.radians(a)):.1f} {32+r*math.sin(math.radians(a)):.1f}')
I['i-gear']=(f'<g class="a-spin"><path d="M{" L".join(pts)}Z" fill="{P100}" {S}/><circle cx="32" cy="32" r="7" fill="#fff" {S}/></g>'
  +f'<circle class="a-pop" {d(.75)} cx="32" cy="32" r="2.6" fill="{T}"/>')
I['i-star']=(f'<path class="a-in" d="M12 16a5 5 0 0 1 5-5h30a5 5 0 0 1 5 5v22a5 5 0 0 1-5 5H28l-9 8v-8h-2a5 5 0 0 1-5-5z" fill="#fff" {S}/>'
  +f'<path class="a-pop" {d(.45)} d="M32 17l3.6 7.3 8 1.2-5.8 5.6 1.4 8-7.2-3.8-7.2 3.8 1.4-8-5.8-5.6 8-1.2z" fill="{T}" stroke="{N}" stroke-width="2" stroke-linejoin="round"/>')
I['i-chart']=(f'<path d="M12 50h40" {S}/>'+''.join(f'<rect class="a-grow" {d(.1+i*.12)} x="{15+i*10}" y="{50-h}" width="7" height="{h}" rx="1.5" fill="{P100}" stroke="{N}" stroke-width="2"/>' for i,h in enumerate((10,16,22,30)))
  +f'<path class="a-draw" pathLength="1" {d(.65)} d="M14 34l10-7 9 3 15-14" stroke="{T}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle class="a-pop" {d(1.05)} cx="48" cy="16" r="3" fill="{T}" stroke="{N}" stroke-width="1.8"/>')
I['i-shop']=(f'<g class="a-in"><rect x="14" y="26" width="36" height="25" rx="3" fill="#fff" {S}/><rect x="20" y="32" width="12" height="9" rx="2" fill="{P100}" stroke="{N}" stroke-width="2"/><rect x="36" y="33" width="8" height="18" rx="1.5" fill="{P100}" stroke="{N}" stroke-width="2"/></g>'
  +f'<path class="a-drop" {d(.4)} d="M11 14h42v9q-5.25 5-10.5 0-5.25 5-10.5 0-5.25 5-10.5 0-5.25 5-10.5 0z" fill="{T}" {S}/>')
I['i-chat']=(f'<path class="a-pop" d="M10 14a4 4 0 0 1 4-4h22a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4H22l-6 5v-5h-2a4 4 0 0 1-4-4z" fill="{P100}" {S}/>'
  +f'<path class="a-pop" {d(.4)} d="M24 31a4 4 0 0 1 4-4h22a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4h-2v5l-6-5H28a4 4 0 0 1-4-4z" fill="#fff" {S}/>'+bar(30,35,47,.75,T)+bar(30,41,42,.88))
I['i-code']=(f'<g class="a-in"><path d="M18 10h20l10 10v32a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2z" fill="#fff" {S}/><path d="M38 10v10h10" fill="{P100}" {S}/></g>'
  +f'<path class="a-draw" pathLength="1" {d(.4)} d="M27 30l-6 6 6 6" stroke="{T}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path class="a-draw" pathLength="1" {d(.55)} d="M37 30l6 6-6 6" stroke="{T}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path class="a-draw" pathLength="1" {d(.7)} d="M34 28l-4 16" stroke="{N}" stroke-width="2.5" stroke-linecap="round"/>')
I['i-search']=(f'<g class="a-in"><rect x="10" y="14" width="34" height="32" rx="5" fill="#fff" {S}/></g>'+bar(16,23,36,.3,N,2.5)+bar(16,30,32,.42)+bar(16,37,28,.54)
  +f'<g class="a-sweep" {d(.6)}><circle cx="41" cy="39" r="9" fill="{T100}" fill-opacity=".85" {S}/><path d="M47.5 45.5l6 6" stroke="{N}" stroke-width="3" stroke-linecap="round"/></g>')
I['i-shield']=(f'<path class="a-in" d="M32 9l19 7v13c0 12-8 20-19 26-11-6-19-14-19-26V16z" fill="#fff" {S}/>'
  +f'<path class="a-draw" pathLength="1" {d(.45)} d="M23.5 31.5l6 6 11-12" stroke="{T}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>')
I['i-mail']=(f'<rect class="a-in" x="10" y="18" width="44" height="30" rx="4" fill="#fff" {S}/>'
  +f'<path class="a-draw" pathLength="1" {d(.4)} d="M11 20l21 15 21-15" stroke="{N}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
  +f'<circle class="a-pop" {d(.75)} cx="50" cy="18" r="6.5" fill="{T}" {S}/><path class="a-pop" {d(.85)} d="M50 15.5v5M47.5 18h5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>')
I['i-edit']=(f'<g class="a-in"><rect x="12" y="12" width="30" height="40" rx="4" fill="#fff" {S}/></g>'+bar(18,21,34,.3)+bar(18,28,30,.42)+bar(18,35,26,.54,T)
  +f'<g class="a-slide" {d(.55)}><path d="M47 22l6 6-17 17-8 2 2-8z" fill="{P100}" {S}/><path d="M43 26l6 6" stroke="{N}" stroke-width="2.5"/></g>')
I['i-report']=(f'<g class="a-in"><path d="M18 9h20l10 10v33a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2z" fill="#fff" {S}/><path d="M38 9v10h10" fill="{P100}" {S}/></g>'
  +bar(22,19,32,.3,N,2.5)+''.join(f'<rect class="a-grow" {d(.45+i*.12)} x="{23+i*7}" y="{46-h}" width="5" height="{h}" rx="1" fill="{T if i==2 else P}"/>' for i,h in enumerate((8,13,19)))
  +f'<path d="M21 47h22" stroke="{N}" stroke-width="2" stroke-linecap="round"/>')
I['i-key']=(f'<g class="a-slide" {d(.1)}><circle cx="21" cy="34" r="12" fill="{T}" {S}/><circle cx="21" cy="34" r="4" fill="#fff" stroke="{N}" stroke-width="2.2"/><path d="M33 34h22v9M47 34v7" stroke="{N}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>'
  +f'<path class="a-pop" {d(.75)} d="M47 14l1.2 2.6 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4z" fill="{P}"/>')
I['i-check']=(f'<circle class="a-pop" cx="32" cy="32" r="21" fill="#fff" {S}/><circle class="a-pop" {d(.2)} cx="32" cy="32" r="15" fill="{T100}"/>'
  +f'<path class="a-draw" pathLength="1" {d(.5)} d="M23.5 32.5l6 6 11-12" stroke="{T}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>')
out='/home/claude/appleseed/public/brand/icons/motion/'
for n,body in I.items():
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true"><style>@media(prefers-reduced-motion:no-preference){{{KF}{BASE}}}</style>{body}</svg>'
    open(out+n+'-motion.svg','w').write(svg)
print(len(I))
