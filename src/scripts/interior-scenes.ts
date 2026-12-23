// Interior pages (service pages, industry pages, About): scroll choreography built on the homepage's motion system,
// calmer than the homepage. Only sections marked "sc" take part.
//
// Rules this file keeps, so the motion stays smooth:
// - Movement uses GSAP transforms (x, y, scale), which the browser composites without relaying out the page. Nothing
//   animates CSS custom properties, which restyle every element inside the one that changes.
// - Elements drawn mirrored in CSS (Johnny facing the content) never get a GSAP transform, which would fight their
//   scaleX(-1); they move with the separate CSS translate property instead.
// - Every entrance clears its transform when it lands, so hover effects work exactly as before.
// - Motion icons replay only when their card arrives, and the new copy is decoded before it is swapped in, so an icon
//   never blinks out.
// - Scroll-driven drawings (results, orchard) keep their CSS clocks stopped and are set frame by frame.
// Heroes build in on arrival. On desktop two sections per page hold under the navigation (CSS sticky, so they never
// jump) while the scroll plays their sequence; every other section plays once, in time, when it comes into view.
// Phones get simple entrances with no holds, and reduced-motion visitors get the finished page.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// Everything moves in 2D: text is never lifted onto a GPU layer, so it can't shift or re-sharpen as a move ends
gsap.config({ force3D: false });
// Every from() and fromTo() writes its starting frame the moment it is created. GSAP otherwise defers that first
// render to the next tick ("lazy"), and ScrollTrigger's setup refresh in between threw it away, so an element waiting
// for its entrance sat fully visible in its final place, then snapped back to its start when the entrance began.
gsap.defaults({ lazy: false } as gsap.TweenVars);

const q = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const qa = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));
const html = document.documentElement;

// Only the reduced-motion setting rebuilds the scenes. Screen size is read once on load, so turning a tablet, a browser
// bar showing or hiding, or a device switching input never replays or resets a section.
const conditions = { motion: '(prefers-reduced-motion: no-preference)' };
const matches = (m: string) => window.matchMedia(m).matches;

// Play a timeline once its trigger comes into view (or straight away if the page opened below it)
// (phones start a section's entrance as soon as it peeks onto the screen, so fast scrolling never shows blank space)
let VIEW_START = 'top 85%';
const onView = (trigger: Element | null, tl: gsap.core.Timeline, start = VIEW_START) => {
  if (!trigger) return;
  tl.pause();
  ScrollTrigger.create({ trigger, start, once: true, onEnter: () => tl.play() });
};

// Hero headings rise word by word (no clipping mask, so no descender is ever cut off)
const splitWords = (el: HTMLElement | null) => {
  if (!el) return [] as HTMLElement[];
  if (!el.dataset.split) {
    const walk = (node: Node) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          (n.textContent || '').split(/(\s+)/).forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            const w = document.createElement('span'); w.className = 'w'; w.textContent = p;
            frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !(n as Element).classList.contains('w')) walk(n);
      });
    };
    walk(el);
    el.dataset.split = '1';
  }
  const ws = qa('.w', el);
  gsap.set(ws, { display: 'inline-block' });
  return ws;
};

// A hand-drawn arrow draws itself (attribute, not CSS, so the dash never jumps)
const drawArrow = (tl: gsap.core.Timeline, note: Element, at: number, duration = .7) => {
  const path = q<SVGPathElement>('.co-arrow path', note);
  if (!path) return;
  path.setAttribute('pathLength', '1');
  path.style.strokeDasharray = '1 1';
  tl.fromTo(path, { attr: { 'stroke-dashoffset': 1 } }, { attr: { 'stroke-dashoffset': 0 }, duration, ease: 'power2.inOut' }, at);
};

// The CSS animations inside an inlined drawing, stopped so the script can set each frame. The list is read once and
// again only after a refresh (pinning moves the drawing, which restarts its animations as new ones), never per frame.
const svgClock = (svg: SVGSVGElement | null) => {
  if (!svg || !('getAnimations' in svg)) return null;
  const read = () => (svg as unknown as { getAnimations: (o: object) => Animation[] }).getAnimations({ subtree: true })
    .filter((a) => { const t = a.effect?.getComputedTiming(); return t && Number.isFinite(t.endTime as number); });
  svg.classList.add('sc-clocked');
  let anims = read();
  if (!anims.length) return null;
  const total = Math.max(...anims.map((a) => Number(a.effect!.getComputedTiming().endTime)));
  const state = { p: 0 };
  const seek = () => { const t = state.p * total; anims.forEach((a) => { if (a.playState !== 'paused') a.pause(); a.currentTime = t; }); };
  const reread = () => { anims = read(); seek(); };
  seek();
  ScrollTrigger.addEventListener('refresh', reread);
  return { total, state, seek, reread };
};

// Play a motion icon once, when its card arrives. Icons wait hidden until then (global.css hides an unplayed
// img.replay); the fresh copy is decoded before it is swapped in and shown, so it starts drawing cleanly with no blink.
const blobs = new Map<string, Promise<Blob>>();
const replayIcon = (img: HTMLImageElement | null) => {
  if (!img || img.dataset.queued) return;
  img.dataset.queued = '1';
  const show = () => img.classList.add('played');
  if (!window.fetch) { show(); return; }
  const src = img.dataset.orig || img.getAttribute('src') || '';
  img.dataset.orig = src;
  if (!blobs.has(src)) blobs.set(src, fetch(src).then((r) => r.blob()));
  blobs.get(src)!.then((b) => {
    const url = URL.createObjectURL(b);
    const tmp = new Image();
    tmp.src = url;
    (tmp.decode ? tmp.decode() : Promise.resolve()).then(() => { img.src = url; show(); }).catch(show);
  }).catch(show);
};

const mm = gsap.matchMedia();

mm.add(conditions, (ctx) => {
  const motion = (ctx.conditions as Record<keyof typeof conditions, boolean>).motion;
  // (arrived after the 3s fallback already showed the page: leave it as it is)
  const late = !!(window as unknown as { __iscLate?: boolean }).__iscLate;
  if (!motion || late) { html.classList.remove('isc-wait', 'isc-pre'); return; }
  html.classList.add('isc');
  const D = matches('(min-width: 1024px)');
  VIEW_START = D ? 'top 85%' : 'top 97%';
  const SPEED = D ? 1 : .6; // phones: shorter entrances and tighter staggers
  const Y = D ? 30 : 20;
  const handled = new Set<Element>();
  const mark = (els: (Element | null)[]) => els.forEach((e) => e && handled.add(e));
  const EASE = 'power3.out';

  // A group rises one after another with a slight overlap; transforms are cleared when each lands
  const rise = (tl: gsap.core.Timeline, els: Element[], at = 0, opts: { y?: number; scale?: number; stagger?: number; dur?: number } = {}) => {
    els = els.filter(Boolean);
    if (!els.length) return;
    // (set every element's starting frame up front: a staggered tween only renders its first element straight away,
    // which left the others showing until the group played, then snapped them back to start)
    gsap.set(els, { y: opts.y ?? Y, scale: opts.scale ?? 1, autoAlpha: 0 });
    tl.fromTo(els, { y: opts.y ?? Y, scale: opts.scale ?? 1, autoAlpha: 0 },
      { y: 0, scale: 1, autoAlpha: 1, duration: (opts.dur ?? .9) * SPEED, ease: EASE, stagger: (opts.stagger ?? .1) * SPEED, clearProps: 'transform' }, at * SPEED);
  };
  const riseOnView = (els: Element[], trigger?: Element | null, opts?: Parameters<typeof rise>[3], start?: string) => {
    els = els.filter(Boolean);
    if (!els.length) return;
    mark(els);
    const tl = gsap.timeline();
    rise(tl, els, 0, opts);
    onView(trigger || els[0], tl, start);
  };
  // Mirrored mascots move with the CSS translate property, which stacks with their own transform
  const mascotIn = (tl: gsap.core.Timeline, el: Element | null, at = 0, from = '0px 36px') => {
    if (!el) return;
    mark([el]);
    tl.fromTo(el, { translate: from, autoAlpha: 0 }, { translate: '0px 0px', autoAlpha: 1, duration: 1.1, ease: EASE }, at);
  };
  // Inside a card, its list follows once the card has landed: each line rises a few pixels and fades in, in order
  // (card, then icon, then title, then its lines: the same order in every grid)
  const listIn = (tl: gsap.core.Timeline, cards: Element[], sel: string, step: number) => cards.forEach((card, i) => {
    const lines = qa(sel, card);
    if (!lines.length) return;
    gsap.set(lines, { y: 8, autoAlpha: 0 });
    // (the lines arrive with their card, a beat behind it, so a card is never left empty while its text trickles in)
    tl.to(lines, { y: 0, autoAlpha: 1, duration: .4 * SPEED, ease: EASE, stagger: .025 * SPEED, clearProps: 'transform' }, (i * step + .12) * SPEED);
  });
  // icons a timeline plays; any other icon in these sections simply plays when it comes into view
  const owned = new Set<Element>();
  const iconOf = (el: Element) => { const img = q<HTMLImageElement>('img.micon', el); if (img) owned.add(img); return img; };

  /* 1. Heroes ---------------------------------------------------------------------------------------------------- */
  const hero = q('.sc-hero');
  if (hero) {
    const words = splitWords(q('.display', hero));
    // (each part is animated only where the hero has it: the checklist is on the Local SEO and AI search heroes only,
    // and tweening a missing element is what raised GSAP's "target not found" warnings)
    const checks = qa('.hero-checks li', hero);
    const sub = q('.sub', hero);
    const cta = q('.cta', hero);
    const eyebrow = q('h1 > .eyebrow', hero) || q('.copy > .eyebrow', hero);
    const tl = gsap.timeline({ defaults: { ease: EASE } });
    if (eyebrow) tl.from(eyebrow, { y: 12, autoAlpha: 0, duration: .7 }, 0);
    if (words.length) { gsap.set(words, { y: 22, autoAlpha: 0 }); tl.to(words, { y: 0, autoAlpha: 1, duration: .9, stagger: .06, clearProps: 'transform' }, .08); }
    if (sub) tl.from(sub, { y: 18, autoAlpha: 0, duration: .9, clearProps: 'transform' }, .3);
    if (checks.length) { gsap.set(checks, { y: 12, autoAlpha: 0 }); tl.to(checks, { y: 0, autoAlpha: 1, duration: .7, stagger: .07, clearProps: 'transform' }, .42); }
    // the buttons come early and never block a click
    if (cta) tl.from(cta, { y: 14, autoAlpha: 0, duration: .7, clearProps: 'transform' }, .36);

    // Local SEO and AI search: the street scene rises and settles, then its notes write themselves in
    const scene = q('.scene', hero);
    if (scene) {
      tl.from(q('img', scene), { y: 30, autoAlpha: 0, duration: 1.2, clearProps: 'transform' }, .25);
      qa('.sco', scene).forEach((note, i) => {
        const at = 1.2 + i * .4;
        tl.from(note, { y: 10, autoAlpha: 0, duration: .7, clearProps: 'transform' }, at);
        drawArrow(tl, note, at + .12);
      });
    }

    // Website design: the live sample rises into place (flat, no tilt), then its notes write themselves in
    const web = q('.web-visual', hero);
    if (web) {
      tl.from(q('.browser', web), { y: 30, scale: .98, autoAlpha: 0, duration: 1.1, clearProps: 'transform' }, .25);
      qa('.sco', web).forEach((note, i) => {
        const at = 1 + i * .35;
        tl.from(note, { y: 10, autoAlpha: 0, duration: .7, clearProps: 'transform' }, at);
        drawArrow(tl, note, at + .12);
      });
    }

    // Industry pages: the trade's lead design arrives first, then the other three fan out from behind it right after
    // (starting 0.15s later, moving at once) into their layered positions; their own CSS (rotation, hover) takes over again once they land
    const fan = q('.fan', hero);
    if (fan) {
      const cards = qa('.fan-card', fan);
      const front = cards[cards.length - 1];
      const fanned = D && getComputedStyle(front).position === 'absolute';
      const rot = [-5, -2, 1, 3.5];
      tl.fromTo(front, { y: 30, rotation: fanned ? rot[3] : 0, autoAlpha: 0 }, { y: 0, rotation: fanned ? rot[3] : 0, autoAlpha: 1, duration: 1.1 }, .25);
      if (fanned) {
        const w = fan.offsetWidth;
        cards.slice(0, -1).forEach((card, i) => {
          tl.fromTo(card, { x: (27 - i * 9) / 100 * w, y: 132 - i * 44, rotation: rot[3], autoAlpha: 0 },
            { x: 0, y: 0, rotation: rot[i], autoAlpha: 1, duration: .95, ease: 'power3.out' }, .4 + (2 - i) * .06);
        });
      }
      tl.eventCallback('onComplete', () => { gsap.set(cards, { clearProps: 'transform' }); fan.classList.add('fan-ready'); });
    }

    // About: Johnny walks in waving (the young tree on the right stays still)
    if (hero.classList.contains('sc-about')) {
      const johnny = q('.edge-l', hero);
      if (johnny) tl.from(johnny, { x: -60, autoAlpha: 0, duration: 1.2, clearProps: 'transform' }, .35);
    }
  }
  // Leaving the hero (desktop, service and industry pages), as on the homepage: the hero holds still under the
  // navigation while the next section rises over it on its wave; the copy lifts and recedes, the illustration and its
  // notes part to the sides and fade, and the hero takes a soft tint. Holding is native CSS sticky, so it never jumps.
  if (hero && D && !hero.classList.contains('sc-about')) {
    const next = hero.nextElementSibling as HTMLElement | null;
    const wave = q(':scope > .wave', hero);
    const nav = q('.nav')?.offsetHeight || 72;
    const room = window.innerHeight - nav;
    const fits = hero.offsetHeight - (wave?.offsetHeight || 0) <= room;
    if (next && next.tagName === 'SECTION' && wave && fits) {
      html.style.setProperty('--navh', `${nav}px`);
      const take = document.createElement('div');
      take.className = 'sc-takeover';
      hero.parentNode!.insertBefore(take, hero);
      take.append(hero, wave, next);
      wave.classList.add('sc-rise-wave');
      next.classList.add('sc-rise');
      const tint = document.createElement('div');
      tint.className = 'sc-tint'; tint.setAttribute('aria-hidden', 'true');
      hero.appendChild(tint);
      const copy = q('.copy', hero) || q('.hero-split > div:first-child', hero);
      const visual = q('.scene', hero) || q('.web-visual', hero) || q('.fan', hero);
      const notes = qa('.sco', hero);
      const exit = gsap.timeline({ scrollTrigger: { trigger: take, start: () => `top top+=${nav}`, end: () => `+=${hero.offsetHeight}`, scrub: .6, invalidateOnRefresh: true } });
      if (copy) exit.to(copy, { y: -120, scale: .94, autoAlpha: 0, ease: 'none' }, 0);
      if (visual) exit.to(visual, { x: q('.scene', hero) ? 0 : 140, y: 60, scale: .95, autoAlpha: 0, ease: 'none' }, 0);
      notes.forEach((n) => { const r = n.getBoundingClientRect(); const left = r.left + r.width / 2 < window.innerWidth / 2; exit.to(n, { x: left ? -110 : 110, ease: 'none' }, 0); });
      exit.to(tint, { opacity: .6, ease: 'none' }, 0)
        // the wave swells as it climbs, so the rising section reads as one moving surface
        .fromTo(wave, { scaleY: 1 }, { scaleY: 2.2, ease: 'none' }, 0);
    }
  }

  // From here GSAP holds every starting frame, so the hero's guard can lift
  requestAnimationFrame(() => html.classList.remove('isc-wait'));

  const sections = qa('.sc:not(.sc-hero)');

  /* P. Pinned scenes (desktop) ----------------------------------------------------------------------------------- */
  // The section holds under the navigation (CSS sticky) while the scroll plays its sequence, rests on the finished
  // composition, then scrolls on; reverse scrolling plays it back. A section is pinned only if it fits the screen whole. The process
  // steps are the one exception: they scroll inside a window under their heading while the form beside them, which
  // must fit whole, stays put. Anything that does not fit keeps natural scrolling.
  const pinnedSecs = new Set<Element>();
  const PIN = D && matches('(min-height: 640px)');
  const navH = () => (q('.nav')?.offsetHeight || 72);
  if (PIN) html.style.setProperty('--navh', `${navH()}px`);
  const room = () => window.innerHeight - navH();
  type Build = (tl: gsap.core.Timeline) => void;
  type PinOpts = { inner?: string; keep?: string };
  const queue: { sec: Element; make: () => void }[] = [];
  const pinTriggers = new Map<Element, ScrollTrigger>();
  const clocks: { reread: () => void }[] = [];
  const pin = (sec: Element, distance: number, build: Build, opts: PinOpts = {}) => {
    if (!PIN) return;
    const wrap = q(':scope > .wrap', sec);
    if (!wrap) return;
    sec.classList.add('sc-pinned');
    const cs = getComputedStyle(sec);
    const pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const keep = opts.keep ? q(opts.keep, sec) : null;
    const fits = wrap.offsetHeight + pad <= room() || (!!opts.inner && !!keep && keep.offsetHeight + pad <= room());
    if (!fits) { sec.classList.remove('sc-pinned'); return; }
    pinnedSecs.add(sec);
    queue.push({ sec, make: () => {
      const tl = gsap.timeline({ defaults: { ease: 'none' } });
      build(tl);
      let over = () => 0;
      const list = opts.inner ? q(opts.inner, sec) : null;
      if (list && wrap.offsetHeight + pad > room()) {
        const win = document.createElement('div');
        win.className = 'sc-window';
        list.parentNode!.insertBefore(win, list);
        win.appendChild(list);
        (win.parentElement as HTMLElement).classList.add('sc-window-host');
        over = () => Math.max(0, list.offsetHeight + 40 - win.clientHeight);
        if (over() > 0) tl.fromTo(list, { y: 0 }, { y: () => -over(), duration: Math.max(.5, tl.duration() - .5), ease: 'power1.inOut', force3D: false, immediateRender: false }, .35);
      }
      tl.to({}, { duration: Math.max(.25, tl.duration() * .12) }); // rest on the finished composition before letting go
      // The hold is native CSS sticky positioning: the section sits in a taller holder and sticks under the navigation
      // while the holder scrolls past. The browser does the holding itself, in step with the scroll, so the section
      // can never jump as it locks or lets go (script pinning swaps it to fixed a frame late). The scroll only drives
      // the animation inside it.
      const holder = document.createElement('div');
      holder.className = 'sc-hold';
      sec.parentNode!.insertBefore(holder, sec);
      holder.appendChild(sec);
      const size = () => { holder.style.height = `${(sec as HTMLElement).offsetHeight + distance + over() * .6}px`; };
      size();
      ScrollTrigger.addEventListener('refreshInit', size);
      pinTriggers.set(sec, ScrollTrigger.create({
        trigger: holder, start: () => `top top+=${navH()}`, end: 'bottom bottom',
        scrub: .6, invalidateOnRefresh: true, animation: tl,
      }));
    } });
  };
  // a step comes on: its icon (dimmed while it waits, never the text) settles to full and replays
  const activate = (tl: gsap.core.Timeline, at: number, icon: Element | null, text: Element | null) => {
    if (icon) {
      tl.fromTo(icon, { scale: .82, autoAlpha: .4 }, { scale: 1, autoAlpha: 1, duration: .5, ease: 'power2.out', force3D: false }, at);
      const img = iconOf(icon);
      if (img) tl.call(() => replayIcon(img), [], at + .1);
    }
    if (text) tl.fromTo(text, { x: -6 }, { x: 0, duration: .5, ease: 'power2.out' }, at);
  };

  // Results (Local SEO, AI search): the drawing assembles, the chosen business lights up, each note follows its part
  sections.filter((sec) => q('.stage--harvest', sec)).forEach((sec) => pin(sec, 850, (tl) => {
    const stage = q('.stage--harvest', sec)!;
    const svg = q<SVGSVGElement>('.sc-svg svg', stage);
    const clock = svgClock(svg);
    tl.fromTo(q('.art', stage), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .45, ease: 'power2.out', force3D: false }, 0);
    if (clock) { clocks.push(clock); tl.to(clock.state, { p: 1, duration: 1.6, onUpdate: clock.seek }, .2); }
    const hit = svg && q<SVGRectElement>('rect[stroke="#E67A63"]', svg);
    if (hit) {
      // the highlighted result gets a soft coral halo
      const halo = hit.cloneNode() as SVGRectElement;
      halo.setAttribute('fill', 'none'); halo.setAttribute('stroke-width', '9'); halo.setAttribute('opacity', '0');
      hit.parentNode!.insertBefore(halo, hit);
      tl.to(halo, { attr: { opacity: .28 }, duration: .35 }, 1.4);
    }
    qa('.co', stage).forEach((n, i) => {
      mark([n]);
      const at = .6 + i * .42;
      tl.fromTo(n, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .4, ease: 'power2.out' }, at);
      drawArrow(tl, n, at + .08, .4);
    });
  }));

  // (The process steps beside the audit form are not held: the form scrolls with the page as it always did.)


  // From seed to live site (Website design): the steps come on one by one and join up; Johnny works alongside
  sections.filter((sec) => q('.numbered', sec)).forEach((sec) => {
    const lis = qa(':scope > li', q('.numbered', sec)!);
    pin(sec, 700, (tl) => {
      const side = q('.how-side', sec);
      mascotIn(tl, side && q('.how-mascot', side), 0, '0px 30px');
      lis.forEach((li, k) => {
        mark([li]);
        const at = .15 + k * .7;
        activate(tl, at, q('.circle', li), q(':scope > div', li));
        if (k < lis.length - 1) {
          const link = document.createElement('span');
          link.className = 'sc-link'; link.setAttribute('aria-hidden', 'true');
          li.appendChild(link);
          tl.to(link, { scaleY: 1, duration: .55, ease: 'power1.inOut' }, at + .25);
        }
      });
      const facts = side ? qa('.how-facts > li', side) : [];
      mark(facts);
      gsap.set(facts, { y: 12, autoAlpha: 0 });
      tl.fromTo(facts, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .45, stagger: .1, ease: 'power2.out' }, .15 + lis.length * .7 - .35);
    });
  });

  // Site previews (concept sites, each trade's four designs): the cards come up one by one,
  // overlapping, then the finished row rests before the section lets go
  sections.filter((sec) => q('.samples', sec)).forEach((sec) => {
    const cards = qa(':scope > *', q('.samples', sec)!);
    pin(sec, 160 * cards.length + 260, (tl) => {
      mark(cards);
      cards.forEach((card, k) => {
        tl.fromTo(card, { y: 44, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .8, ease: 'power2.out', force3D: false }, k * .35);
      });
    });
  });

  // What's included (industry pages): held only where all six cards fit the screen whole (no cropping, no inner
  // scrolling); the cards come in one at a time, each icon playing as its card lands. Elsewhere it scrolls normally.
  sections.filter((sec) => sec.id === 'needs').forEach((sec) => {
    const cards = qa('.cards > *', sec);
    pin(sec, 110 * cards.length + 200, (tl) => {
      mark(cards);
      cards.forEach((card, k) => {
        const at = k * .35;
        tl.fromTo(card, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .8, ease: 'power2.out' }, at);
        const img = iconOf(card);
        if (img) tl.call(() => replayIcon(img), [], at + .2);
      });
    });
  });

  // Growth that compounds (About): the orchard grows tree by tree and fruits while the section holds; the copy stays
  sections.filter((sec) => q('.orchard', sec)).forEach((sec) => pin(sec, 900, (tl) => {
    const clock = svgClock(q<SVGSVGElement>('.orchard svg', sec));
    mark([q('.orchard', sec)]);
    if (clock) { clocks.push(clock); tl.to(clock.state, { p: 1, duration: 3, onUpdate: clock.seek }, 0); }
  }));

  // (How every project runs on About is not held: its cards rise in turn as the section comes into view.)

  // Large screenshots inside pinned sections are loaded and decoded ahead of time (once the page has settled), so the
  // browser never stops to decode an image while a pinned sequence is playing
  const warm = () => pinnedSecs.forEach((sec) => qa<HTMLImageElement>('img', sec).forEach((img) => {
    img.loading = 'eager';
    if (img.decode) img.decode().catch(() => {});
  }));
  if (document.readyState === 'complete') setTimeout(warm, 300);
  else window.addEventListener('load', () => setTimeout(warm, 300), { once: true });

  // create the pins top to bottom, so each one's spacing is counted by those below it
  queue.sort((a, b) => (a.sec.compareDocumentPosition(b.sec) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1)).forEach((p) => p.make());
  // pinning moved those sections; put their drawings back on the current frame
  clocks.forEach((c) => c.reread());

  // A link to a pinned section (the trade hero's "See the designs") lands where its composition is complete, with
  // every card showing, instead of at the top of the hold before anything has come in
  const landing = (id: string) => {
    const el = id ? document.getElementById(id) : null;
    const sec = el && [...pinTriggers.keys()].find((k) => k === el || k.contains(el));
    const st = sec && pinTriggers.get(sec);
    return st ? st.start + (st.end - st.start) * .9 : null;
  };
  if (pinTriggers.size) {
    document.addEventListener('click', (e) => {
      const a = (e.target as Element).closest?.('a[href^="#"]');
      const y = a && landing(decodeURIComponent(a.getAttribute('href')!.slice(1)));
      if (y == null) return;
      e.preventDefault();
      history.pushState(null, '', a!.getAttribute('href')!);
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
    const first = landing(decodeURIComponent(location.hash.slice(1)));
    if (first != null) window.addEventListener('load', () => setTimeout(() => window.scrollTo({ top: landing(location.hash.slice(1))!, behavior: 'auto' }), 50), { once: true });
  }

  /* 2. Stats: the numbers rise in turn and Johnny steps in from the side --------------------------------------- */
  sections.forEach((sec) => {
    const nums = q('.numbers', sec);
    if (!nums) return;
    const tl = gsap.timeline();
    const lis = qa(':scope > li', nums);
    mark(lis);
    rise(tl, lis, 0, { stagger: .12 });
    // Johnny is a large animated image: it is fetched and decoded before he moves (a lazy image decoding mid-fade
    // popped in), and he slides on his own compositor layer so the image is never redrawn while it moves
    const mascot = q<HTMLImageElement>('.stats-mascot', sec);
    if (mascot) {
      mark([mascot]);
      mascot.loading = 'eager';
      gsap.set(mascot, { x: -36, autoAlpha: 0, force3D: true });
      tl.to(mascot, { x: 0, autoAlpha: 1, duration: 1.1, ease: EASE, force3D: true }, .2);
    }
    tl.pause();
    ScrollTrigger.create({ trigger: nums, start: 'top 85%', once: true, onEnter: () => {
      const ready = mascot && mascot.decode ? mascot.decode().catch(() => {}) : Promise.resolve();
      Promise.race([ready, new Promise((r) => setTimeout(r, 500))]).then(() => tl.play());
    } });
  });

  /* 3. Results and orchard when not pinned (phones, short screens): they play through once in view -------------- */
  sections.forEach((sec) => {
    if (pinnedSecs.has(sec)) return;
    const stage = q('.stage--harvest', sec);
    const orchard = q('.orchard', sec);
    const svg = q<SVGSVGElement>(stage ? '.sc-svg svg' : 'svg', stage || orchard || sec);
    if (!stage && !orchard) return;
    const clock = svgClock(svg);
    const tl = gsap.timeline();
    if (stage) {
      tl.fromTo(q('.art', stage), { y: Y, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .7, ease: EASE, clearProps: 'transform' }, 0);
      qa('.co', stage).forEach((n, i) => {
        mark([n]);
        tl.fromTo(n, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .6, ease: EASE, clearProps: 'transform' }, .7 + i * .45);
        drawArrow(tl, n, .78 + i * .45, .5);
      });
    }
    if (orchard) mark([orchard]);
    if (clock) tl.to(clock.state, { p: 1, duration: clock.total / 1000, ease: 'none', onUpdate: clock.seek }, stage ? .2 : 0);
    onView(stage || orchard, tl, 'top 80%');
  });

  /* 4. Icon grids: the cards rise in turn with a slight overlap, each icon replaying as its card arrives --------- */
  sections.forEach((sec) => {
    if (pinnedSecs.has(sec)) return;
    qa(':is(.icon-row, .icon-list, .cards)', sec).forEach((grid) => {
      if (grid.closest('.mv')) return;
      const items = qa(':scope > li, :scope > article, :scope > .card', grid);
      if (!items.length) return;
      mark(items);
      const tl = gsap.timeline();
      rise(tl, items, 0, { stagger: .1, scale: .98 });
      items.forEach((it, i) => { const img = iconOf(it); if (img) tl.call(() => replayIcon(img), [], i * .1 + .1); });
      listIn(tl, items, '.card-list > li', .1);
      onView(grid, tl);
    });
  });

  /* 5. Process when not pinned: each step rises as it is reached and the line grows on to the next ------------- */
  sections.forEach((sec) => {
    if (pinnedSecs.has(sec)) return;
    const growth = q('.growth', sec);
    if (growth) {
      qa(':scope > li', growth).forEach((li, i, all) => {
        mark([li]);
        const tl = gsap.timeline();
        rise(tl, [li], 0, { dur: .8 });
        // the step's drawing (seed to tree) settles in as its step arrives
        const node = q('.node', li);
        if (node) { gsap.set(node, { scale: .7 }); tl.to(node, { scale: 1, duration: .6, ease: 'back.out(1.5)' }, .15); }
        const img = iconOf(li);
        if (img) tl.call(() => replayIcon(img), [], .1);
        // The line to the next step follows the scroll: it grows while this step passes the same point on screen,
        // so each line picks up where the one above finished (several short steps can be in view at once, and
        // play-once timelines would fill their lines together)
        if (i < all.length - 1) {
          const fill = document.createElement('span');
          fill.className = 'sc-fill'; fill.setAttribute('aria-hidden', 'true');
          li.appendChild(fill);
          gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: li, start: 'top 62%', end: 'bottom 62%', scrub: .4 } });
        }
        onView(li, tl, 'top 82%');
      });
      riseOnView([q('.form-panel', sec)!]);
    }
    const numbered = q('.numbered', sec);
    if (numbered) {
      const lis = qa(':scope > li', numbered);
      mark(lis);
      const tl = gsap.timeline();
      rise(tl, lis, 0, { stagger: .18 });
      lis.forEach((li, k) => {
        const img = iconOf(li);
        if (img) tl.call(() => replayIcon(img), [], k * .18 + .1);
        if (k < lis.length - 1) {
          const link = document.createElement('span');
          link.className = 'sc-link'; link.setAttribute('aria-hidden', 'true');
          li.appendChild(link);
          tl.to(link, { scaleY: 1, duration: .5, ease: 'power1.inOut' }, k * .18 + .4);
        }
      });
      onView(numbered, tl);
    }
  });

  /* 6. Flow (pricing, free preview): the steps rise in turn and the arrow to the next one draws itself --------- */
  sections.forEach((sec) => {
    const flow = q('.flow', sec);
    if (!flow) return;
    const lis = qa(':scope > li', flow);
    mark(lis);
    const tl = gsap.timeline();
    rise(tl, lis, 0, { stagger: .3, y: 20 });
    lis.forEach((li, k) => {
      const img = iconOf(li);
      if (img) tl.call(() => replayIcon(img), [], k * .3 + .1);
      if (k > 0) { gsap.set(li, { '--ar': 0 }); tl.to(li, { '--ar': 1, duration: .4, ease: 'power2.inOut' }, k * .3 - .1); }
    });
    onView(flow, tl);
  });

  /* 7. Founder: the portrait opens in its frame with the scroll, then the story and the numbers rise ----------- */
  sections.forEach((sec) => {
    const fdr = q('.founder', sec);
    if (!fdr) return;
    const photo = q('.fphoto', fdr);
    const img = q('.fphoto img', fdr);
    mark([photo]);
    if (photo && img) {
      const open = gsap.timeline({ defaults: { ease: 'none' } })
        .fromTo(photo, { clipPath: 'inset(12% 10% 12% 10% round 24px)' }, { clipPath: 'inset(-6% -6% -6% -6% round 24px)' }, 0)
        .fromTo(img, { scale: 1.2 }, { scale: 1.02, force3D: false }, 0);
      if (D) ScrollTrigger.create({ trigger: fdr, start: 'top 92%', end: 'center 55%', scrub: .6, animation: open });
      else { open.duration(1.2); onView(fdr, open, 'top 80%'); }
    }
    const text = photo?.nextElementSibling as HTMLElement | null;
    if (!text) return;
    const facts = q('.founder-facts', text);
    const parts = Array.from(text.children).filter((el) => el !== facts);
    const lis = facts ? qa(':scope > li', facts) : [];
    mark([...parts, ...lis]);
    const tl = gsap.timeline();
    rise(tl, parts, 0, { stagger: .08 });
    rise(tl, lis, .25, { y: 14, stagger: .08, dur: .6 });
    onView(q('.h2', text) || text, tl, 'top 85%');
  });

  /* 8. Mission and vision (About): the two cards come in from either side, ticks appear, Johnny cheers after --- */
  sections.forEach((sec) => {
    const mv = q('.mv', sec);
    if (!mv) return;
    const cards = qa(':scope > .card', mv);
    mark(cards);
    const tl = gsap.timeline();
    cards.forEach((card, i) => {
      const side = i ? 1 : -1;
      tl.fromTo(card, { x: side * 28, y: Y, autoAlpha: 0 }, { x: 0, y: 0, autoAlpha: 1, duration: .85 * SPEED, ease: EASE, force3D: false, clearProps: 'transform' }, i * .12 * SPEED);
      const ticks = qa('.ticks li', card);
      gsap.set(ticks, { '--tk': 0, autoAlpha: 0 });
      tl.fromTo(ticks, { '--tk': 0, autoAlpha: 0 }, { '--tk': 1, autoAlpha: 1, duration: .4 * SPEED, ease: 'back.out(1.6)', stagger: .035 * SPEED }, (.18 + i * .1) * SPEED);
    });
    const johnny = q('.mv-johnny', mv);
    if (johnny) { mark([johnny]); tl.fromTo(johnny, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: EASE, clearProps: 'transform' }, .8); }
    onView(mv, tl);
  });

  /* 9. Site cards (when not pinned), portfolio and pricing: they rise together with a slight overlap ---------- */
  sections.forEach((sec) => {
    qa(':is(.samples, .works)', sec).forEach((grid) => {
      if (pinnedSecs.has(sec) && grid.classList.contains('samples')) return;
      riseOnView(qa(':scope > *', grid), grid, { stagger: .1, scale: .98 });
    });
    const plans = q('.plans', sec);
    if (plans) {
      const tl = gsap.timeline();
      const cards = qa(':scope > .plan', plans);
      mark(cards);
      rise(tl, cards, 0, { stagger: .12 });
      listIn(tl, cards, ':scope > ul > li', .12);
      const johnny = q('.plans-johnny', plans);
      // (the website-design Johnny is a mirrored image, so he moves with translate)
      if (johnny) mascotIn(tl, johnny, .4);
      onView(plans, tl);
    }
    const apple = q('.values-apple', sec);
    if (apple && !pinnedSecs.has(sec)) { mark([apple]); onView(sec, gsap.timeline().fromTo(apple, { x: -30, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 1.4, ease: EASE, clearProps: 'transform' }), 'top 70%'); }
  });

  /* 10. What's left in each section (headings, copy, buttons) rises in reading order --------------------------- */
  sections.forEach((sec) => {
    // the industry pages' free preview keeps its heading, Johnny and button still; only its steps move
    if (sec.id === 'preview') return;
    const groups: Element[][] = [];
    qa('.head', sec).forEach((h) => groups.push(Array.from(h.children)));
    qa('.harvest > div:first-child', sec).forEach((d) => groups.push(Array.from(d.children)));
    qa('.form-layout > div:first-child, .how > div:first-child', sec).forEach((d) => groups.push(qa(':scope > :is(.eyebrow, .h2, .sub)', d)));
    groups.push(qa('.sec-cta, .plans-note, .work-all, .cta-after, .how-cta', sec));
    if (!pinnedSecs.has(sec)) groups.push(qa('.how-side', sec));
    if (pinnedSecs.has(sec)) {
      // A held section's heading and copy follow the scroll on the way in, finishing just before the hold begins, so
      // however fast someone scrolls they can never lag behind the illustration that the same scroll drives
      const els = groups.flat().filter((e) => !handled.has(e) && !e.closest('.founder'));
      if (!els.length) return;
      mark(els);
      const holder = sec.parentElement!;
      gsap.fromTo(els, { y: 24, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, ease: 'power1.out', stagger: .04,
        scrollTrigger: { trigger: holder, start: 'top 95%', end: () => `top top+=${(q('.nav')?.offsetHeight || 72) + 140}`, scrub: .3, invalidateOnRefresh: true },
      });
      return;
    }
    groups.forEach((g) => riseOnView(g.filter((e) => !handled.has(e) && !e.closest('.founder')), undefined, { stagger: .08 }));
  });

  /* 12. Sections that were plain blocks, each given a motion that fits what it says --------------------------- */
  // A client review: the stars light one after another, then the quote and the name settle in
  qa('.sc .quote').forEach((fig) => {
    const stars = qa('.stars svg', fig);
    const tl = gsap.timeline();
    gsap.set(stars, { scale: .5, autoAlpha: 0, transformOrigin: '50% 50%' });
    tl.to(stars, { scale: 1, autoAlpha: 1, duration: .45, ease: 'back.out(1.6)', stagger: .07 }, 0);
    rise(tl, [q('blockquote', fig)!, q('cite', fig)!], .3, { y: 18, stagger: .15 });
    onView(fig, tl);
  });
  // The usual way against the Appleseed way: the two columns come in from either side, then their points in turn
  qa('.sc .compare').forEach((cmp) => {
    const cols = qa(':scope > .compare-col', cmp);
    const tl = gsap.timeline();
    cols.forEach((col, i) => {
      gsap.set(col, { x: i ? 30 : -30, autoAlpha: 0 });
      tl.to(col, { x: 0, autoAlpha: 1, duration: .9, ease: EASE, clearProps: 'transform' }, i * .15);
      const items = qa('li', col);
      gsap.set(items, { y: 8, autoAlpha: 0 });
      tl.to(items, { y: 0, autoAlpha: 1, duration: .4 * SPEED, ease: EASE, stagger: .04 * SPEED, clearProps: 'transform' }, (.2 + i * .1) * SPEED);
    });
    onView(cmp, tl);
  });
  // The trade tiles fill in across the grid, each icon settling as its tile arrives
  qa('.sc .trades').forEach((grid) => {
    const tiles = qa(':scope > li', grid);
    const tl = gsap.timeline();
    rise(tl, tiles, 0, { y: 16, stagger: .025, dur: .6 });
    const icons = tiles.map((t) => q('.ic', t)).filter(Boolean) as Element[];
    gsap.set(icons, { scale: .7 });
    tl.to(icons, { scale: 1, duration: .5, ease: 'back.out(1.5)', stagger: .025 * SPEED }, .1);
    onView(grid, tl);
  });

  /* 11. Closing call to action: as on the homepage, the tree grows once half of it is on screen (about a second:
         ground, trunk, the canopy filling in, two apples), then a beat later one apple wobbles, drops and bounces */
  const fin = q('.sc-finale');
  if (fin) {
    const fruit = q('.at-fruit', fin);
    const spin = q('.at-spin', fin);
    const impact = q('.at-impact', fin);
    gsap.set(spin, { transformOrigin: '50% 50%' });
    const drop = gsap.timeline({ paused: true });
    drop.to(spin, { rotation: -12, duration: .18, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 0)
      .to(fruit, { y: 234, x: 12, duration: .55, ease: 'power2.in' }, .36)
      .to(spin, { rotation: 36, duration: .55, ease: 'power1.in' }, .36)
      .to(fruit, { y: 200, x: 26, duration: .2, ease: 'power2.out' }, .91)
      .to(fruit, { y: 234, x: 38, duration: .2, ease: 'power2.in' }, 1.11)
      .to(fruit, { y: 224, x: 46, duration: .12, ease: 'power2.out' }, 1.31)
      .to(fruit, { y: 234, x: 54, duration: .12, ease: 'power2.in' }, 1.43)
      .to(spin, { rotation: 145, duration: .64, ease: 'power1.out' }, .91)
      .fromTo(impact, { opacity: .6, attr: { rx: 14, ry: 3 } }, { opacity: 0, attr: { rx: 37, ry: 8 }, duration: .7, ease: 'power2.out' }, .9);
    // (every canopy circle and apple starts hidden up front, so none shows early and snaps back)
    gsap.set(qa('.at-c', fin), { scale: 0 });
    gsap.set([q('.at-stay', fin), fruit], { scale: 0, transformOrigin: '50% 50%' });
    const grow = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    grow.from(q('.at-ground', fin), { scaleX: 0, transformOrigin: '50% 50%', duration: .35, ease: 'power2.inOut' }, 0)
      .from(q('.at-trunk', fin), { scaleY: 0, scaleX: .4, duration: .45 }, .08)
      .fromTo(qa('.at-c', fin), { scale: 0 }, { scale: 1, duration: .4, stagger: .05, ease: 'back.out(1.5)' }, .32)
      .fromTo([q('.at-stay', fin), fruit], { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: .3, stagger: .1, ease: 'back.out(2.5)' }, .78)
      .add(() => { drop.play(); }, 1.9);
    ScrollTrigger.create({ trigger: q('.finale-tree', fin), start: 'center bottom', once: true, onEnter: () => grow.play() });
  }

  const rest = qa<HTMLImageElement>('.sc img.replay').filter((i) => !owned.has(i));
  if (rest.length) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { replayIcon(e.target as HTMLImageElement); io.unobserve(e.target); } }), { threshold: .35 });
    rest.forEach((i) => io.observe(i));
  }

  // Every starting frame is now set: the choreographed sections can be shown
  requestAnimationFrame(() => html.classList.remove('isc-pre'));

  return () => html.classList.remove('isc');
});
