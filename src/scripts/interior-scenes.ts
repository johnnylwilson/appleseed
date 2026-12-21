// Interior pages (service pages, industry pages, About): scroll choreography built on the homepage's motion system,
// calmer than the homepage. Only sections marked "sc" take part.
// Heroes build in on arrival. Below them each section plays once as it comes into view: short 24–32px rises with a
// little scale, overlapping staggers, icons that pop and replay, lines and arrows that draw. The results drawings
// and the About orchard follow the scroll on desktop. Nothing is pinned. Phones get the same order with less travel
// and no scroll-linked parts; reduced-motion visitors get the finished page.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const q = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const qa = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));
const html = document.documentElement;

// Only the reduced-motion setting rebuilds the scenes. Screen size and pointer type are read once on load, so turning
// a phone or tablet, a browser bar showing or hiding, or a device switching input never replays or resets a section.
const conditions = { motion: '(prefers-reduced-motion: no-preference)' };
const matches = (m: string) => window.matchMedia(m).matches;

// Play a timeline once its trigger comes into view (or straight away if the page opened below it)
const onView = (trigger: Element | null, tl: gsap.core.Timeline, start = 'top 84%') => {
  if (!trigger) return;
  tl.pause();
  ScrollTrigger.create({ trigger, start, once: true, onEnter: () => tl.play() });
};

// Headings rise word by word.
const splitWords = (el: HTMLElement | null) => {
  if (!el) return [] as HTMLElement[];
  if (!el.dataset.split) {
    const walk = (node: Node) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const parts = (n.textContent || '').split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            const w = document.createElement('span'); w.className = 'w';
            const inner = document.createElement('span'); inner.textContent = p;
            w.appendChild(inner); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !(n as Element).classList.contains('w')) walk(n);
      });
    };
    walk(el);
    el.dataset.split = '1';
  }
  const ws = qa('.w', el);
  // no clipping mask: each word rises and fades in on its own, so no descender (y, g) can ever be cut off
  gsap.set(ws, { display: 'inline-block' });
  gsap.set(qa('.w > span', el), { display: 'inline-block' });
  return qa('.w > span', el);
};
const unmask = (el: HTMLElement | null) => el && qa('.w', el).forEach((w) => { w.style.overflow = 'visible'; });

// A hand-drawn arrow draws itself (attribute, not CSS, so the dash never jumps)
const drawArrow = (tl: gsap.core.Timeline, note: Element, at: number, duration = .7) => {
  const path = q<SVGPathElement>('.co-arrow path', note);
  if (!path) return;
  path.setAttribute('pathLength', '1');
  path.style.strokeDasharray = '1 1';
  tl.fromTo(path, { attr: { 'stroke-dashoffset': 1 } }, { attr: { 'stroke-dashoffset': 0 }, duration, ease: 'power2.inOut' }, at);
};

// The CSS animations inside an inlined drawing, held at their first frame so the script can drive them
const svgClock = (svg: SVGSVGElement | null) => {
  if (!svg || !('getAnimations' in svg)) return null;
  // Looked up afresh each time: pinning moves the drawing into a spacer, which restarts its CSS animations as new ones
  const get = () => (svg as unknown as { getAnimations: (o: object) => Animation[] }).getAnimations({ subtree: true })
    .filter((a) => { const t = a.effect?.getComputedTiming(); return t && Number.isFinite(t.endTime as number); });
  // the drawing's own clock is stopped in CSS, so any restarted copy also waits on its first frame for the scroll
  svg.classList.add('sc-clocked');
  const first = get();
  if (!first.length) return null;
  const total = Math.max(...first.map((a) => Number(a.effect!.getComputedTiming().endTime)));
  const state = { p: 0 };
  const seek = () => get().forEach((a) => { if (a.playState !== 'paused') a.pause(); a.currentTime = state.p * total; });
  seek();
  // a refresh (resize, pin rebuild) can restart the animations: put them back on the current frame
  ScrollTrigger.addEventListener('refresh', seek);
  return {
    total,
    state,
    seek,
    play: () => get().forEach((a) => a.play()),
  };
};

// Motion icons replay when their card is hovered (a fresh blob URL restarts the drawing)
const blobs = new Map<string, Promise<Blob>>();
const replayIcon = (img: HTMLImageElement) => {
  const now = performance.now();
  if (now - Number(img.dataset.last || 0) < 1400) return;
  img.dataset.last = String(now);
  const src = img.dataset.orig || img.getAttribute('src') || '';
  img.dataset.orig = src;
  if (!blobs.has(src)) blobs.set(src, fetch(src).then((r) => r.blob()));
  blobs.get(src)!.then((b) => { const old = img.src; img.src = URL.createObjectURL(b); if (old.startsWith('blob:')) setTimeout(() => URL.revokeObjectURL(old), 4000); }).catch(() => {});
};

// Numbers roll up like an odometer, each digit on its own wheel; screen readers get the plain figure.
// Returns the wheels to animate (yPercent 0 -> -(to/20)*100).
const odometer = (b: HTMLElement, value: string) => {
  const odo = document.createElement('span');
  odo.className = 'odo'; odo.setAttribute('aria-hidden', 'true');
  const strips: { strip: HTMLElement; to: number; col: number }[] = [];
  let col = 0;
  for (const ch of value) {
    if (/\d/.test(ch)) {
      const wrap = document.createElement('span'); wrap.className = 'odo-col';
      const strip = document.createElement('span'); strip.className = 'odo-strip';
      for (let r = 0; r < 20; r++) { const d = document.createElement('span'); d.textContent = String(r % 10); strip.appendChild(d); }
      wrap.appendChild(strip); odo.appendChild(wrap);
      strips.push({ strip, to: 10 + Number(ch), col: col++ });
    } else {
      const s = document.createElement('span'); s.className = 'odo-sym'; s.textContent = ch; odo.appendChild(s);
    }
  }
  const sr = document.createElement('span'); sr.className = 'sr-only'; sr.textContent = value;
  b.replaceChildren(sr, odo);
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap';
  b.appendChild(probe);
  qa('.odo-col', odo).forEach((wrap, i) => { probe.textContent = value.replace(/\D/g, '')[i] || '0'; wrap.style.width = `${probe.getBoundingClientRect().width}px`; });
  probe.remove();
  return strips;
};

const mm = gsap.matchMedia();

mm.add(conditions, (ctx) => {
  const motion = (ctx.conditions as Record<keyof typeof conditions, boolean>).motion;
  if (!motion) { html.classList.remove('isc-wait'); return; }
  const c = { desktop: matches('(min-width: 1024px)'), mouse: matches('(hover: hover) and (pointer: fine)') };
  html.classList.add('isc');
  const D = c.desktop;
  const Y = D ? 30 : 22;
  const ent = (els: Element[]) => els.forEach((e) => e.classList.add('ent'));
  const fromRise = { '--ty': `${Y}px`, '--ts': .97, autoAlpha: 0 };
  const toRise = { '--ty': '0px', '--ts': 1, autoAlpha: 1, duration: 1.05, ease: 'expo.out' };
  const handled = new Set<Element>();
  const mark = (els: (Element | null)[]) => els.forEach((e) => e && handled.add(e));

  // A group of elements that rise one after another, overlapping
  const riseGroup = (els: Element[], trigger: Element | null, stagger = .1, start?: string) => {
    els = els.filter(Boolean);
    if (!els.length) return;
    mark(els); ent(els);
    const tl = gsap.timeline();
    tl.fromTo(els, fromRise, { ...toRise, stagger }, 0);
    onView(trigger || els[0], tl, start);
  };

  /* 1. Heroes ---------------------------------------------------------------------------------------------------- */
  const hero = q('.sc-hero');
  if (hero) {
    const display = q('.display', hero);
    const words = splitWords(display);
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: () => unmask(display) });
    const eyebrow = q('h1 > .eyebrow', hero) || q('.copy > .eyebrow', hero);
    if (eyebrow) tl.from(eyebrow, { y: 14, autoAlpha: 0, duration: .8 }, 0);
    tl.from(words, { yPercent: 45, autoAlpha: 0, duration: 1, stagger: .07 }, .08)
      // the mask comes off as soon as the last word has risen, not when the whole hero has finished
      .call(() => unmask(display), [], .08 + 1.1 + .06 * Math.max(0, words.length - 1))
      .from(q('.sub', hero), { y: 22, autoAlpha: 0, duration: 1 }, .32)
      .from(qa('.hero-checks li', hero), { y: 14, autoAlpha: 0, duration: .8, stagger: .08 }, .45)
      // the buttons come early and never block a click
      .from(q('.cta', hero), { y: 18, autoAlpha: 0, duration: .8 }, .38);

    // Local SEO and AI search: the street scene rises and settles, then its notes write themselves in
    const scene = q('.scene', hero);
    if (scene) {
      tl.from(q('img', scene), { y: 36, scale: .96, transformOrigin: '50% 100%', autoAlpha: 0, duration: 1.5 }, .28);
      qa('.sco', scene).forEach((note, i) => {
        const at = 1.25 + i * .45;
        tl.from(note, { y: 12, autoAlpha: 0, duration: .8 }, at);
        drawArrow(tl, note, at + .15);
      });
      if (D) gsap.to(scene, { y: -28, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .6 } });
    }

    // Website design: the live sample swings forward out of depth, its page settling inside the frame
    const web = q('.web-visual', hero);
    if (web) {
      const browser = q('.browser', web)!;
      const shot = q('.shot--hero img', web);
      if (shot) { shot.classList.add('ent-i'); shot.style.transformOrigin = '50% 0'; tl.fromTo(shot, { '--is': 1.1 }, { '--is': 1, duration: 1.8 }, .35); }
      tl.from(browser, { y: 40, scale: .93, rotationX: D ? 9 : 0, rotationY: D ? -7 : 0, transformPerspective: 1400, transformOrigin: '50% 100%', autoAlpha: 0, duration: 1.6 }, .25);
      qa('.sco', web).forEach((note, i) => {
        const at = 1.05 + i * .4;
        tl.from(note, { y: 12, autoAlpha: 0, duration: .8 }, at);
        drawArrow(tl, note, at + .15);
      });
      if (c.mouse) {
        // once it has landed, the sample leans a degree or two toward the pointer
        let rx: gsap.QuickToFunc | null = null; let ry: gsap.QuickToFunc | null = null;
        tl.eventCallback('onComplete', () => {
          unmask(display);
          rx = gsap.quickTo(browser, 'rotationX', { duration: .9, ease: 'power3.out' });
          ry = gsap.quickTo(browser, 'rotationY', { duration: .9, ease: 'power3.out' });
        });
        web.addEventListener('pointermove', (e) => {
          if (!rx || !ry) return;
          const r = web.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - .5) * 4);
          rx(-((e.clientY - r.top) / r.height - .5) * 3);
        });
        web.addEventListener('pointerleave', () => { rx?.(0); ry?.(0); });
      }
    }

    // Industry pages: the trade's lead design arrives first, then the other three fan out from behind it
    const fan = q('.fan', hero);
    if (fan) {
      const cards = qa('.fan-card', fan);
      ent(cards);
      const front = cards[cards.length - 1];
      const fanned = D && getComputedStyle(front).position === 'absolute';
      tl.fromTo(front, { '--ty': '44px', '--ts': .94, autoAlpha: 0 }, { '--ty': '0px', '--ts': 1, autoAlpha: 1, duration: 1.3 }, .25);
      if (fanned) {
        const w = fan.offsetWidth;
        const rot = [-5, -2, 1, 3.5];
        cards.slice(0, -1).forEach((card, i) => {
          const dx = (27 - i * 9) / 100 * w;
          const dy = 132 - i * 44;
          tl.fromTo(card, { '--tx': `${dx}px`, '--ty': `${dy}px`, '--tr': `${rot[3] - rot[i]}deg`, autoAlpha: 0 },
            { '--tx': '0px', '--ty': '0px', '--tr': '0deg', autoAlpha: 1, duration: 1.25, ease: 'power4.out' }, .85 + (2 - i) * .12);
        });
      }
      tl.eventCallback('onComplete', () => { unmask(display); fan.classList.add('fan-ready'); });
    }

    // About: Johnny walks in waving (the young tree on the right stays still)
    const about = hero.classList.contains('sc-about');
    if (about) {
      const johnny = q('.edge-l', hero);
      if (johnny) tl.from(johnny, { xPercent: -28, y: 16, rotation: -5, transformOrigin: '50% 100%', autoAlpha: 0, duration: 1.5 }, .35);
      tl.eventCallback('onComplete', () => unmask(display));
    }
  }
  // From here GSAP holds every starting frame, so the hero's guard can lift
  requestAnimationFrame(() => html.classList.remove('isc-wait'));

  const sections = qa('.sc:not(.sc-hero)');

  /* P. Pinned scenes (desktop, tall enough screens): two per page. The section holds under the navigation while the
        scroll plays its sequence, rests on the finished composition, then lets go. Reverse scrolling plays it back. */
  const pinnedSecs = new Set<Element>();
  const onPinned: (() => void)[] = [];
  const PIN = D && matches('(min-height: 640px)');
  const navH = () => (q('.nav')?.offsetHeight || 72);
  if (PIN) html.style.setProperty('--navh', `${navH()}px`);
  // pins are queued and created top to bottom once all are known, so each one's spacing is counted by those below it
  type PinOpts = { inner?: string; keep?: string };
  const pinQueue: (() => void)[] = [];
  const pinOrder: Element[] = [];
  const room = () => window.innerHeight - navH();
  // A section is pinned only if its composition fits the screen under the navigation (with the pinned spacing). One
  // with a long list (the process steps) may instead scroll that list inside a window, as long as the part that has to
  // stay whole (the form, with its button and note) fits. Anything else keeps natural scrolling.
  const pin = (sec: Element | null, distance: number, build: (tl: gsap.core.Timeline, wrap: HTMLElement) => void, opts: PinOpts = {}) => {
    if (!PIN || !sec) return;
    const wrap = q(':scope > .wrap', sec);
    if (!wrap) return;
    sec.classList.add('sc-pinned');
    const pad = parseFloat(getComputedStyle(sec).paddingTop) + parseFloat(getComputedStyle(sec).paddingBottom);
    const keep = opts.keep ? q(opts.keep, sec) : null;
    // (a list that scrolls in a window still needs room for the heading above it and a good part of itself)
    const fits = wrap.offsetHeight + pad <= room()
      || (!!opts.inner && (!keep || keep.offsetHeight + pad + (keep.matches('.head') ? 300 : 0) <= room()));
    if (!fits) { sec.classList.remove('sc-pinned'); return; }
    pinOrder.push(sec);
    pinQueue.push(() => makePin(sec, wrap, distance, build, opts));
    pinnedSecs.add(sec);
  };
  const makePin = (sec: Element, wrap: HTMLElement, distance: number, build: (tl: gsap.core.Timeline, wrap: HTMLElement) => void, opts: PinOpts) => {
    const tl = gsap.timeline({ defaults: { ease: 'none' } });
    build(tl, wrap);
    // A list too long for the screen sits in a window under its heading and moves up as its steps come on, so the
    // heading never slides under the navigation and the step being lit is always in view
    let over = () => 0;
    const list = opts.inner ? q(opts.inner, sec) : null;
    if (list) {
      const win = document.createElement('div');
      win.className = 'sc-window';
      list.parentNode!.insertBefore(win, list);
      win.appendChild(list);
      (win.parentElement as HTMLElement).classList.add('sc-window-host');
      over = () => Math.max(0, list.offsetHeight + 40 - win.clientHeight);
      if (over() > 0) {
        tl.fromTo(win, { '--mt': '0px' }, { '--mt': '28px', duration: .3 }, .4)
          .fromTo(list, { y: 0 }, { y: () => -over(), duration: Math.max(.5, tl.duration() - .6), ease: 'power1.inOut', immediateRender: false }, .4);
      }
    }
    tl.to({}, { duration: tl.duration() * .12 }); // rest on the finished composition before letting go
    ScrollTrigger.create({
      trigger: sec, start: () => `top top+=${navH()}`, end: () => `+=${distance + over() * .6}`,
      pin: true, scrub: .8, anticipatePin: 1, invalidateOnRefresh: true, animation: tl,
    });
    // pinning has just moved the section; put any drawing it holds back on the timeline's current frame
    onPinned.forEach((fn) => fn()); onPinned.length = 0;
  };
  // a step moves from waiting (soft) to active (full), with its icon popping and replaying
  const activate = (tl: gsap.core.Timeline, at: number, icon: Element | null, text: Element | null, dur = .5) => {
    if (icon) tl.fromTo(icon, { scale: .78, autoAlpha: .35 }, { scale: 1, autoAlpha: 1, duration: dur, ease: 'back.out(1.5)' }, at);
    const img = icon && q<HTMLImageElement>('img.micon', icon);
    if (img) tl.call(() => replayIcon(img), [], at + dur * .3);
    // text is never dimmed: it stays fully readable while its step waits, and only nudges in as the step comes on
    if (text) tl.fromTo(text, { x: -8 }, { x: 0, duration: dur, ease: 'power2.out' }, at + .05);
  };

  // Results (Local SEO, AI search): the drawing assembles, the chosen business lights up, each note follows its part
  sections.filter((sec) => q('.stage--harvest', sec)).forEach((sec) => pin(sec, 850, (tl) => {
    const stage = q('.stage--harvest', sec)!;
    const svg = q<SVGSVGElement>('.sc-svg svg', stage);
    const clock = svgClock(svg);
    if (clock) onPinned.push(clock.seek);
    tl.fromTo(q('.art', stage), { y: 36, scale: .96, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: .5, ease: 'power2.out' }, 0);
    if (clock) tl.to(clock.state, { p: 1, duration: 1.6, onUpdate: clock.seek }, .25);
    // the highlighted result gets a soft coral halo
    const hit = svg && q<SVGRectElement>('rect[stroke="#E67A63"]', svg);
    if (hit) {
      const halo = hit.cloneNode() as SVGRectElement;
      halo.setAttribute('fill', 'none'); halo.setAttribute('stroke-width', '9'); halo.setAttribute('opacity', '0');
      hit.parentNode!.insertBefore(halo, hit);
      tl.to(halo, { attr: { opacity: .28 }, duration: .3 }, 1.5)
        .fromTo(hit, { scale: 1 }, { scale: 1.035, svgOrigin: `${+hit.getAttribute('x')! + +hit.getAttribute('width')! / 2} ${+hit.getAttribute('y')! + +hit.getAttribute('height')! / 2}`, duration: .25, ease: 'power2.out', yoyo: true, repeat: 1 }, 1.5);
    }
    qa('.co', stage).forEach((n, i) => {
      const at = .7 + i * .45;
      tl.fromTo(n, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .35, ease: 'power2.out' }, at);
      drawArrow(tl, n, at + .1, .4);
    });
  }));

  // Process (Local SEO, AI search): each step comes on in turn, its icon pops and the line grows on to the next
  sections.filter((sec) => q('.growth', sec)).forEach((sec) => {
    const lis = qa(':scope > li', q('.growth', sec)!);
    pin(sec, 200 * lis.length, (tl) => {
      lis.forEach((li, k) => {
        const at = k * 1;
        activate(tl, at, q('.node', li), q(':scope > div', li), .55);
        if (k < lis.length - 1) {
          const fill = document.createElement('span');
          fill.className = 'sc-fill'; fill.setAttribute('aria-hidden', 'true');
          li.appendChild(fill);
          tl.to(fill, { scaleY: 1, duration: .8, ease: 'power1.inOut' }, at + .25);
        }
      });
      const panel = q('.form-panel', sec);
      // the form is in place from the start so it can be used at any point
    }, { inner: '.growth', keep: '.form-panel' });
  });

  // From seed to live site (Website design): steps come on one by one and join up; Johnny works alongside and the
  // numbers beside him roll once the last step lands
  sections.filter((sec) => q('.numbered', sec)).forEach((sec) => {
    const lis = qa(':scope > li', q('.numbered', sec)!);
    pin(sec, 750, (tl) => {
      const side = q('.how-side', sec);
      const johnny = side && q('.how-mascot', side);
      if (johnny) tl.fromTo(johnny, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .6, ease: 'power3.out' }, 0);
      lis.forEach((li, k) => {
        const at = .2 + k * .8;
        activate(tl, at, q('.circle', li), q(':scope > div', li), .55);
        if (johnny && k) tl.to(johnny, { rotation: k % 2 ? -3 : 3, transformOrigin: '50% 100%', duration: .25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at);
        if (k < lis.length - 1) {
          const link = document.createElement('span');
          link.className = 'sc-link'; link.setAttribute('aria-hidden', 'true');
          li.appendChild(link);
          tl.to(link, { scaleY: 1, duration: .7, ease: 'power1.inOut' }, at + .3);
        }
      });
      const facts = side ? qa('.how-facts > li', side) : [];
      const end = .2 + lis.length * .8;
      tl.fromTo(facts, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .4, stagger: .12, ease: 'power2.out' }, end - .6);
      facts.forEach((li, k) => {
        const b = q('b', li); const v = b?.textContent || '';
        if (b && /\d/.test(v)) odometer(b, v).forEach((w) => tl.fromTo(w.strip, { yPercent: 0 }, { yPercent: -(w.to / 20) * 100, duration: .6 + w.col * .1, ease: 'power3.out' }, end - .5 + k * .12));
      });
    });
  });

  // Site previews (concept sites, and each trade's four designs): the cards come forward out of depth one by one,
  // their pages settling in their frames, then the finished row rests before the section lets go
  sections.filter((sec) => q('.samples', sec)).forEach((sec) => {
    const cards = qa(':scope > *', q('.samples', sec)!);
    pin(sec, 160 * cards.length + 280, (tl) => {
      q('.samples', sec)!.classList.add('sc-depth');
      cards.forEach((card, k) => {
        card.classList.add('ent', 'ent3d');
        const at = k * .4;
        tl.fromTo(card, { '--ty': '48px', '--ts': .95, '--rx': '7deg', autoAlpha: 0 },
          { '--ty': '0px', '--ts': 1, '--rx': '0deg', autoAlpha: 1, duration: .9, ease: 'power2.out' }, at);
        const img = q('.shot img', card);
        if (img) { img.classList.add('ent-i'); tl.fromTo(img, { '--is': 1.08 }, { '--is': 1, duration: 1.1, ease: 'power2.out' }, at); }
      });
    });
  });

  // What's included (industry pages): the features come in one at a time, each icon popping as its card lands
  sections.filter((sec) => sec.id === 'needs').forEach((sec) => {
    const cards = qa('.cards > *', sec);
    pin(sec, 110 * cards.length + 200, (tl) => {
      cards.forEach((card, k) => {
        card.classList.add('ent');
        const at = k * .35;
        tl.fromTo(card, { '--ty': '40px', '--ts': .96, autoAlpha: 0 }, { '--ty': '0px', '--ts': 1, autoAlpha: 1, duration: .8, ease: 'power2.out' }, at);
        const icon = q('.circle, .ic', card);
        if (icon) {
          tl.fromTo(icon, { scale: .7, rotation: -8 }, { scale: 1, rotation: 0, duration: .6, ease: 'back.out(1.5)' }, at + .25);
          const img = q<HTMLImageElement>('img.micon', icon);
          if (img) tl.call(() => replayIcon(img), [], at + .4);
        }
      });
    }, { inner: '.cards', keep: '.head' });
  });

  // Growth that compounds (About): the orchard grows tree by tree and fruits as the section holds; the copy stays as it is
  sections.filter((sec) => q('.orchard', sec)).forEach((sec) => pin(sec, 900, (tl) => {
    const clock = svgClock(q<SVGSVGElement>('.orchard svg', sec));
    if (clock) onPinned.push(clock.seek);
    if (clock) tl.to(clock.state, { p: 1, duration: 3, onUpdate: clock.seek }, 0);
  }));

  // How every project runs (About): the three principles come in turn, each icon drawing itself as its card settles,
  // while the apple silhouette drifts in behind them
  sections.filter((sec) => q('.values-wrap', sec)).forEach((sec) => pin(sec, 650, (tl) => {
    const cards = qa('.values-wrap .cards > *', sec);
    const apple = q('.values-apple', sec);
    if (apple && !pinnedSecs.has(sec)) { apple.classList.add('ent'); tl.fromTo(apple, { '--tx': '-48px', '--tr': '-6deg', autoAlpha: 0 }, { '--tx': '0px', '--tr': '0deg', autoAlpha: 1, duration: cards.length * .6 + .4 }, 0); }
    cards.forEach((card, k) => {
      card.classList.add('ent');
      const at = .1 + k * .45;
      tl.fromTo(card, { '--ty': '44px', '--ts': .95, autoAlpha: 0 }, { '--ty': '0px', '--ts': 1, autoAlpha: 1, duration: .8, ease: 'power2.out' }, at);
      activate(tl, at + .35, q('.circle', card), null, .5);
    });
  }));

  pinQueue.map((make, i) => ({ make, sec: pinOrder[i] }))
    .sort((x, y) => (x.sec.compareDocumentPosition(y.sec) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
    .forEach((p) => p.make());

  /* 2. Stats: the numbers rise in turn (they count up on their own) and Johnny steps in from the side ------------- */
  sections.forEach((sec) => {
    const nums = q('.numbers', sec);
    if (!nums) return;
    riseGroup(qa(':scope > li', nums), nums, .14);
    const mascot = q('.stats-mascot', sec);
    if (mascot) {
      mark([mascot]); ent([mascot]);
      onView(nums, gsap.timeline().fromTo(mascot, { '--tx': '-48px', autoAlpha: 0 }, { '--tx': '0px', autoAlpha: 1, duration: 1.4, ease: 'expo.out' }, .3));
    }
  });

  /* 3. Results drawings build with the scroll, each note arriving with the part it points at --------------------- */
  sections.forEach((sec) => {
    const stage = q('.stage--harvest', sec);
    if (!stage || pinnedSecs.has(sec)) return;
    const clock = svgClock(q<SVGSVGElement>('.sc-svg svg', stage));
    const notes = qa('.co', stage);
    mark(notes);
    const tl = gsap.timeline({ defaults: { ease: 'none' } });
    tl.from(q('.art', stage), { y: Y, scale: .97, autoAlpha: 0, duration: .25, ease: 'power2.out' }, 0);
    if (clock) tl.to(clock.state, { p: 1, duration: .85, onUpdate: clock.seek }, .1);
    notes.forEach((n, i) => {
      const at = .3 + i * .22;
      tl.from(n, { y: 14, autoAlpha: 0, duration: .18, ease: 'power2.out' }, at);
      drawArrow(tl, n, at + .04, .2);
    });
    if (D) ScrollTrigger.create({ trigger: stage, start: 'top 82%', end: 'bottom 72%', scrub: .7, animation: tl });
    else { tl.duration(2.6); onView(stage, tl); }
  });

  /* 4. Orchard (About): trees, leaves and apples come in along the row as the section scrolls by ---------------- */
  sections.forEach((sec) => {
    const orchard = q('.orchard', sec);
    if (!orchard || pinnedSecs.has(sec)) return;
    const clock = svgClock(q<SVGSVGElement>('svg', orchard));
    if (!clock) return;
    mark([orchard]);
    const tl = gsap.timeline({ defaults: { ease: 'none' } }).to(clock.state, { p: 1, duration: 1, onUpdate: clock.seek });
    if (D) ScrollTrigger.create({ trigger: orchard, start: 'top 85%', end: 'center 50%', scrub: .8, animation: tl });
    else { tl.duration(clock.total / 1000); onView(orchard, tl); }
  });

  /* 5. Icon grids: overlapping entrances, each icon popping as its card lands; the finished grid holds ----------- */
  const iconItem = (li: Element) => q('.circle, .ic', li);
  sections.forEach((sec) => {
    if (pinnedSecs.has(sec)) return;
    qa(':is(.icon-row, .icon-list, .cards)', sec).forEach((grid) => {
      if (grid.closest('.mv')) return;
      const items = qa(':scope > li, :scope > article, :scope > .card', grid);
      if (!items.length) return;
      mark(items); ent(items);
      const tl = gsap.timeline();
      tl.fromTo(items, { '--ty': `${Y + 4}px`, '--ts': .95, autoAlpha: 0 }, { ...toRise, duration: 1.15, stagger: .11 }, 0);
      const icons = items.map(iconItem).map((c) => c && (q('.micon', c) || q('svg', c))).filter(Boolean) as Element[];
      if (icons.length) tl.from(icons, { scale: .5, rotation: -10, autoAlpha: 0, duration: .75, ease: 'back.out(2)', stagger: .11 }, .18);
      onView(grid, tl);
    });
  });

  /* 6. Process: the growth path fills in as each step is reached; numbered steps join up in turn ---------------- */
  sections.forEach((sec) => {
    if (pinnedSecs.has(sec)) return;
    const growth = q('.growth', sec);
    if (growth) {
      qa(':scope > li', growth).forEach((li, i, all) => {
        mark([li]);
        const node = q('.node', li);
        const text = q(':scope > div', li);
        const tl = gsap.timeline();
        if (node) tl.from(node, { scale: .6, autoAlpha: 0, duration: .8, ease: 'back.out(1.8)' }, 0);
        if (text) { ent([text]); tl.fromTo(text, fromRise, { ...toRise }, .1); }
        onView(li, tl, 'top 82%');
        if (i < all.length - 1) {
          const fill = document.createElement('span');
          fill.className = 'sc-fill'; fill.setAttribute('aria-hidden', 'true');
          li.appendChild(fill);
          if (D) gsap.to(fill, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: li, start: 'top 62%', end: 'bottom 62%', scrub: .5 } });
          else onView(li, gsap.timeline().to(fill, { scaleY: 1, duration: 1.2, ease: 'power2.inOut' }, .5), 'top 70%');
        }
      });
      const panel = q('.form-panel', sec);
      if (panel) riseGroup([panel], panel);
    }

    const numbered = q('.numbered', sec);
    if (numbered) {
      const lis = qa(':scope > li', numbered);
      mark(lis);
      const tl = gsap.timeline();
      lis.forEach((li, k) => {
        const at = k * .42;
        const circle = q('.circle', li);
        const text = q(':scope > div', li);
        if (circle) tl.from(circle, { scale: .55, autoAlpha: 0, duration: .8, ease: 'back.out(1.9)' }, at);
        if (text) { ent([text]); tl.fromTo(text, fromRise, { ...toRise }, at + .08); }
        if (k < lis.length - 1) {
          const link = document.createElement('span');
          link.className = 'sc-link'; link.setAttribute('aria-hidden', 'true');
          li.appendChild(link);
          tl.to(link, { scaleY: 1, duration: .55, ease: 'power2.inOut' }, at + .3);
        }
      });
      onView(numbered, tl);
    }
  });

  /* 7. Flow (pricing, free preview): each step pops and the arrow to the next one draws itself ----------------- */
  sections.forEach((sec) => {
    const flow = q('.flow', sec);
    if (!flow) return;
    const lis = qa(':scope > li', flow);
    mark(lis);
    const tl = gsap.timeline();
    lis.forEach((li, k) => {
      const at = k * .5;
      if (k > 0) { gsap.set(li, { '--ar': 0 }); tl.to(li, { '--ar': 1, duration: .45, ease: 'power2.inOut' }, at - .22); }
      const circle = q('.circle', li);
      if (circle) tl.from(circle, { scale: .55, autoAlpha: 0, duration: .8, ease: 'back.out(1.9)' }, at);
      const p = q('p', li);
      if (p) tl.from(p, { y: 12, autoAlpha: 0, duration: .8, ease: 'expo.out' }, at + .1);
    });
    onView(flow, tl);
  });

  /* 8. Founder: the portrait opens in its frame with the scroll, then the story and the numbers follow ---------- */
  sections.forEach((sec) => {
    const fdr = q('.founder', sec);
    if (!fdr) return;
    const photo = q('.fphoto', fdr);
    const img = q('.fphoto img', fdr);
    mark([photo]);
    if (photo && img) {
      const open = gsap.timeline({ defaults: { ease: 'none' } })
        .fromTo(photo, { clipPath: 'inset(14% 12% 14% 12% round 24px)' }, { clipPath: 'inset(-6% -6% -6% -6% round 24px)' }, 0)
        .fromTo(img, { scale: 1.3 }, { scale: 1.04 }, 0);
      if (D) ScrollTrigger.create({ trigger: fdr, start: 'top 92%', end: 'center 55%', scrub: .6, animation: open });
      else { open.duration(1.4); onView(fdr, open, 'top 80%'); }
    }
    const text = photo?.nextElementSibling as HTMLElement | null;
    if (!text) return;
    const facts = q('.founder-facts', text);
    const parts = Array.from(text.children).filter((el) => el !== facts);
    mark(parts); ent(parts);
    const tl = gsap.timeline();
    tl.fromTo(parts, fromRise, { ...toRise, stagger: .09 }, 0);
    if (facts) {
      const lis = qa(':scope > li', facts);
      mark(lis); ent(lis);
      tl.fromTo(lis, { '--ty': '16px', autoAlpha: 0 }, { '--ty': '0px', autoAlpha: 1, duration: .9, ease: 'expo.out', stagger: .16 }, .45);
      // numbers roll up like an odometer, each digit on its own wheel; screen readers get the plain figure
      lis.forEach((li, k) => {
        const b = q('b', li);
        const value = b?.textContent || '';
        if (!b || !/\d/.test(value)) return;
        const strips = odometer(b, value);
        strips.forEach((s) => tl.fromTo(s.strip, { yPercent: 0 }, { yPercent: -(s.to / 20) * 100, duration: 1.3 + s.col * .2, ease: 'power3.out' }, .5 + k * .16 + s.col * .06));
      });
    }
    onView(q('.h2', text) || text, tl, 'top 85%');
  });

  /* 9. Mission and vision (About): the two cards overlap in from either side, ticks pop, Johnny cheers after ---- */
  sections.forEach((sec) => {
    const mv = q('.mv', sec);
    if (!mv) return;
    const cards = qa(':scope > .card', mv);
    mark(cards); ent(cards);
    const tl = gsap.timeline();
    cards.forEach((card, i) => {
      const side = i ? 1 : -1;
      tl.fromTo(card, { '--tx': `${side * 36}px`, '--ty': `${Y + i * 10}px`, '--tr': `${side * 1.2}deg`, autoAlpha: 0 },
        { '--tx': '0px', '--ty': '0px', '--tr': '0deg', autoAlpha: 1, duration: 1.2, ease: 'expo.out' }, i * .18);
      const ticks = qa('.ticks li', card);
      ent(ticks);
      tl.fromTo(ticks, { '--tk': 0, '--ty': '8px', autoAlpha: 0 }, { '--tk': 1, '--ty': '0px', autoAlpha: 1, duration: .7, ease: 'back.out(2.2)', stagger: .1 }, .45 + i * .18);
    });
    const johnny = q('.mv-johnny', mv);
    if (johnny) { mark([johnny]); ent([johnny]); tl.fromTo(johnny, { '--ty': '40px', '--tr': '6deg', autoAlpha: 0 }, { '--ty': '0px', '--tr': '0deg', autoAlpha: 1, duration: 1.2, ease: 'back.out(1.4)' }, .9); }
    onView(mv, tl);
  });

  /* 10. Site cards (designs, samples, portfolio) and pricing: they rise together with a slight overlap -------- */
  sections.forEach((sec) => {
    qa(':is(.samples, .works)', sec).forEach((grid) => {
      if (pinnedSecs.has(sec) && grid.classList.contains('samples')) return;
      const cards = qa(':scope > *', grid);
      mark(cards); ent(cards);
      const four = grid.classList.contains('samples--4');
      const tl = gsap.timeline();
      tl.fromTo(cards, { '--ty': `${four ? Y + 22 : Y}px`, '--ts': four ? .93 : .96, '--tr': (i: number) => `${four ? (i % 2 ? 1.6 : -1.6) : 0}deg`, autoAlpha: 0 },
        { '--ty': '0px', '--ts': 1, '--tr': '0deg', autoAlpha: 1, duration: 1.2, ease: 'expo.out', stagger: four ? .09 : .12 }, 0);
      const shots = cards.map((cd) => q('.shot img, .work-shot img', cd)).filter(Boolean) as HTMLElement[];
      shots.forEach((s) => s.classList.add('ent-i'));
      tl.fromTo(shots, { '--is': 1.1 }, { '--is': 1, duration: 1.6, ease: 'expo.out', stagger: four ? .09 : .12 }, .05);
      onView(grid, tl);
    });
    const plans = q('.plans', sec);
    if (plans) {
      riseGroup(qa(':scope > .plan', plans), plans, .14);
      const johnny = q('.plans-johnny', plans);
      if (johnny) { mark([johnny]); ent([johnny]); onView(plans, gsap.timeline().fromTo(johnny, { '--ty': '36px', autoAlpha: 0 }, { '--ty': '0px', autoAlpha: 1, duration: 1.2, ease: 'expo.out' }, .45)); }
    }
    const apple = q('.values-apple', sec);
    if (apple && !pinnedSecs.has(sec)) { mark([apple]); ent([apple]); onView(sec, gsap.timeline().fromTo(apple, { '--tx': '-40px', autoAlpha: 0 }, { '--tx': '0px', autoAlpha: 1, duration: 1.8, ease: 'expo.out' }, .2), 'top 70%'); }
  });

  /* 11. What's left in each section (headings, copy, buttons, notes) rises in reading order ------------------- */
  sections.forEach((sec) => {
    // the industry pages' free preview keeps its heading, Johnny and button still; only its steps move
    if (sec.id === 'preview') return;
    const groups: Element[][] = [];
    qa('.head', sec).forEach((h) => groups.push(Array.from(h.children)));
    qa('.harvest > div:first-child', sec).forEach((d) => groups.push(Array.from(d.children)));
    qa('.form-layout > div:first-child, .how > div:first-child', sec).forEach((d) => groups.push(qa(':scope > :is(.eyebrow, .h2, .sub)', d)));
    groups.push(qa(pinnedSecs.has(sec) ? '.sec-cta, .plans-note, .work-all, .cta-after, .how-cta' : '.sec-cta, .plans-note, .work-all, .cta-after, .how-cta, .how-side', sec));
    if (pinnedSecs.has(sec)) {
      // a pinned section's heading and copy rise during the approach and are fully readable when the pin starts,
      // so nothing in the sequence ever plays under a heading that is still arriving
      const els = groups.flat().filter((e) => !handled.has(e) && !e.closest('.founder'));
      if (!els.length) return;
      mark(els); ent(els);
      gsap.fromTo(els, { '--ty': '28px', autoAlpha: 0 }, {
        '--ty': '0px', autoAlpha: 1, ease: 'power1.out', stagger: .06,
        scrollTrigger: { trigger: sec, start: 'top 92%', end: () => `top top+=${navH() + 60}`, scrub: .5 },
      });
      return;
    }
    groups.forEach((g) => {
      const els = g.filter((e) => !handled.has(e) && !e.closest('.founder'));
      if (els.length) riseGroup(els, els[0], .09);
    });
  });

  /* 12. Hover: an icon card replays its icon; site cards lift a little further -------------------------------- */
  if (c.mouse) {
    sections.forEach((sec) => {
      qa(':is(.icon-row, .icon-list, .cards, .numbered, .flow) > *', sec).forEach((item) => {
        const icon = q<HTMLImageElement>('img.micon', item);
        if (icon) item.addEventListener('pointerenter', () => replayIcon(icon));
      });
    });
  }

  return () => html.classList.remove('isc');
});
