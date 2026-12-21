// Homepage scenes (GSAP + ScrollTrigger).
// 1 Hero: builds in on arrival, then its layers part as the services section rises over it on the wave.
// 2 Services: the heading rises and the cards come up one after another with the scroll; each illustration plays its own story; cards tilt toward the
//   pointer and act out their service on hover.
// 3 Why: once in view, the diagram walks round its four benefits on its own while a seed sprouts at its centre.
// 4 Founder: the photo opens inside its frame, the heading rises line by line, the numbers count.
// 5 Free preview: pinned on desktop; the ground runs out, then a seed, a small tree and an apple tree grow on it.
// 6 Finale: the apple tree grows slowly once it is on screen; a moment after it is grown one apple drops.
// Nothing hides content before the script runs, and nothing runs for prefers-reduced-motion. Scroll is never taken
// over: pins only hold a composition while the page keeps scrolling at its own pace.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const q = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const qa = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));

// Headings rise out of a mask. Once a heading has fully risen the mask is taken away, so no browser or font
// metrics can ever clip a descender (the "y" in "they"); it comes back only if the heading is scrolled back out.
const setMask = (els: HTMLElement[], on: boolean) => els.forEach((el) => { el.style.overflow = on ? 'hidden' : 'visible'; });

const mm = gsap.matchMedia();
const conditions = {
  motion: '(prefers-reduced-motion: no-preference)',
  desktop: '(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (min-height: 600px)',
  tall: '(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (min-height: 640px)',
  mouse: '(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)',
};

mm.add(conditions, (ctx) => {
  const c = ctx.conditions as Record<keyof typeof conditions, boolean>;
  if (!c.motion) { document.documentElement.classList.add('scenes-on'); return; }

  /* 1. Hero ------------------------------------------------------------------------------------------------------ */
  const hero = q('.scene-hero');
  // From here GSAP holds the starting frames, so the CSS guard can lift
  requestAnimationFrame(() => document.documentElement.classList.add('scenes-on'));
  if (hero) {
    const words = qa('.display .w > span', hero);
    gsap.set(qa('.display .w', hero), { display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '.24em', marginBottom: '-.24em' });
    const arrive = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: () => setMask(qa('.display .w', hero), false) });
    arrive
      .from(q('.copy > .eyebrow', hero), { y: 14, autoAlpha: 0, duration: .8 }, 0)
      .from(words, { yPercent: 110, rotate: 4, duration: 1.1, stagger: .07 }, .1)
      .from(q('.sub', hero), { y: 22, autoAlpha: 0, duration: 1 }, .45)
      .from(q('.cta', hero), { y: 22, autoAlpha: 0, duration: 1 }, .58)
      .from(q('.hero-johnny', hero), { xPercent: -40, autoAlpha: 0, duration: 1.3 }, .5)
      .from(q('.st-ground', hero), { scaleX: 0, transformOrigin: '50% 50%', duration: 1.1, ease: 'power3.inOut' }, .5)
      .from(q('.st-shop', hero), { y: 30, autoAlpha: 0, duration: 1 }, .7)
      .from(q('.st-sign', hero), { scale: 0, transformOrigin: '50% 100%', duration: .7, ease: 'back.out(2)' }, 1.05)
      .from(q('.st-bush', hero), { scale: 0, transformOrigin: '50% 100%', duration: .7, ease: 'back.out(2)' }, .9)
      .from(q('.st-trunk', hero), { scaleY: 0, transformOrigin: '50% 100%', duration: 1 }, .85)
      .from(q('.st-canopy', hero), { scale: 0, transformOrigin: '50% 100%', duration: 1.1, ease: 'back.out(1.6)' }, 1.15)
      .from(qa('.st-leaf', hero), { scale: 0, transformOrigin: '50% 50%', duration: .6, ease: 'back.out(2.4)', stagger: .1 }, 1.45);
    // The tree keeps swaying gently once it has grown
    gsap.to(q('.st-canopy', hero), { rotation: 1.2, transformOrigin: '50% 100%', duration: 3.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2.6 });
    qa('.st-leaf', hero).forEach((l, i) => gsap.to(l, { rotation: i % 2 ? -8 : 8, transformOrigin: '50% 50%', duration: 2.2 + i * .4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2 + i * .3 }));

    // Leaving: the copy lifts and recedes, Johnny and the street part to the sides, the page tints as services rises
    const svc = q('#services');
    if (svc) {
      // From the first pixel of scroll until the services section reaches the header
      const exit = gsap.timeline({ scrollTrigger: { trigger: '.takeover', start: 'top top+=72', end: () => `+=${Math.max(200, svc.offsetTop - (c.desktop ? 0 : window.innerHeight * .3))}`, scrub: .6, invalidateOnRefresh: true } });
      exit
        .to(q('.copy', hero), { y: c.desktop ? -140 : -60, scale: .92, autoAlpha: 0, ease: 'none' }, 0)
        .to(q('.hero-johnny', hero), { x: c.desktop ? -120 : -30, y: 30, ease: 'none' }, 0)
        .to(q('.hero-street', hero), { x: c.desktop ? 140 : 30, y: 30, ease: 'none' }, 0)
        .to(hero, { backgroundPosition: '0px -120px', ease: 'none' }, 0)
        .to(q('.hero-tint', hero), { opacity: .7, ease: 'none' }, 0)
        // the wave swells as it climbs, so the rising section reads as one moving surface
        .fromTo(q('.svc-wave'), { scaleY: 1 }, { scaleY: c.desktop ? 2.6 : 1.6, ease: 'none' }, 0);
    }
  }

  // Pointer: Johnny and the street drift a few pixels against the mouse, for depth
  if (c.mouse && hero) {
    const layers = [
      { el: q('.hero-johnny', hero), k: 10 },
      { el: q('.hero-street', hero), k: 16 },
      { el: q('.copy', hero), k: -4 },
    ].filter((l) => l.el) as { el: HTMLElement; k: number }[];
    const movers = layers.map((l) => ({ k: l.k, x: gsap.quickTo(l.el, 'xPercent', { duration: 1.2, ease: 'power3.out' }), y: gsap.quickTo(l.el, 'yPercent', { duration: 1.2, ease: 'power3.out' }) }));
    const onMove = (e: PointerEvent) => {
      if (window.scrollY > window.innerHeight * .5) return;
      const nx = e.clientX / window.innerWidth - .5;
      const ny = e.clientY / window.innerHeight - .5;
      movers.forEach((m) => { m.x(nx * m.k * .25); m.y(ny * m.k * .15); });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    ctx.add(() => () => window.removeEventListener('pointermove', onMove));
  }

  /* Shared: section headings rise out of a line as their section arrives (scroll-linked) ------------------------- */
  qa('.svc-scene .head, .why-scene .head, .preview-scene .head, .finale .head').forEach((head) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: head, start: 'top 92%', end: 'top 45%', scrub: .5 } });
    const eyebrow = q('.eyebrow', head);
    if (eyebrow) tl.from(eyebrow, { y: 16, autoAlpha: 0, ease: 'none' }, 0);
    tl.from(qa('.h2 .line > span', head), { yPercent: 105, ease: 'none', stagger: .1 }, .05)
      .from(q('.sub', head), { y: 24, autoAlpha: 0, ease: 'none' }, .25);
    const lines = qa('.h2 .line', head);
    tl.eventCallback('onUpdate', () => setMask(lines, tl.progress() < .999));
  });
  gsap.set(qa('.h2 .line'), { display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '.24em', marginBottom: '-.24em' });
  gsap.set(qa('.h2 .line > span'), { display: 'inline-block' });

  /* 2. Services -------------------------------------------------------------------------------------------------- */
  const cards = qa('.svc-card');
  if (cards.length) {
    // Desktop: once the services section has risen to the top it holds briefly while the three cards come up one
    // after another, each illustration playing as its card lands, and all three stay together for a beat before the
    // page moves on. On a short screen where the whole section can't fit, it holds with the cards in full view instead
    // (its heading tucked under the header).
    const scene = q('#services');
    const pinServices = c.desktop && !!scene;
    const fitsScreen = () => !!scene && scene.offsetHeight <= window.innerHeight - 72 + 2;
    const stories = new Map<HTMLElement, gsap.core.Timeline>();
    if (pinServices) {
      gsap.set(cards, { y: 32, scale: .96, autoAlpha: 0, transformOrigin: '50% 100%' });
    } else if (c.desktop) {
      gsap.timeline({ scrollTrigger: { trigger: '.svc-cards', start: 'top 92%', end: 'top 44%', scrub: .5 } })
        .fromTo(cards, { y: 32, scale: .96, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, ease: 'power2.out', duration: 1, stagger: .7 });
    } else {
      cards.forEach((card) => gsap.fromTo(card, { y: 32, scale: .96, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, ease: 'power2.out', scrollTrigger: { trigger: card, start: 'top 98%', end: 'top 66%', scrub: .8 } }));
    }

    cards.forEach((card) => {
      const name = card.dataset.svc as 'local-seo' | 'ai-search' | 'web-design';
      const art = q('.sa-art', card);
      if (!art) return;
      const one = (sel: string) => q(sel, art);
      const all = (sel: string) => qa(sel, art);
      gsap.set(all('.sa-pin, .sa-ripple, .sa-shadow, .sa-q, .sa-card, .sa-chip, .sa-star, .sa-mag, .sa-win, .sa-img, .sa-btn, .sa-box, .sa-phone, .sa-pbtn, .sa-person'), { transformOrigin: '50% 50%' });
      gsap.set(all('.sa-pin, .sa-phone'), { transformOrigin: '50% 100%' });

      // Arrival, played once when the card is substantially in view. The base of each picture (the map, the answer
      // card's outline, the browser) is never blank for long: the story moves the focal parts in and out of place.
      const story = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
      if (name === 'local-seo') {
        // the pin drops onto the map with one soft bounce, its shadow tightening under it; then the customer
        // appears and the dotted route draws itself from them to the pin
        story.fromTo(one('.sa-pin'), { y: -46, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .75, ease: 'back.out(1.7)' }, 0)
          .fromTo(one('.sa-shadow'), { scale: .2, opacity: 0 }, { scale: 1, opacity: .16, duration: .6, ease: 'power2.out' }, .2)
          .fromTo(one('.sa-park'), { scale: .6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: .5 }, .1)
          .fromTo(one('.sa-person'), { scale: 0 }, { scale: 1, duration: .45, ease: 'back.out(2)' }, .6)
          .fromTo(one('.sa-route'), { strokeDashoffset: 80, autoAlpha: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, .75);
      } else if (name === 'ai-search') {
        // the question bubble pops in, the recommendation fills in below it, the magnifier slides into place
        story.fromTo(one('.sa-q'), { scale: .55, autoAlpha: 0, transformOrigin: '85% 100%' }, { scale: 1, autoAlpha: 1, duration: .55, ease: 'back.out(1.8)' }, 0)
          .fromTo(one('.sa-card'), { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .6 }, .3)
          .fromTo(all('.sa-l'), { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: .5, stagger: .1 }, .5)
          .fromTo(one('.sa-chip'), { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5 }, .7)
          .fromTo(all('.sa-star'), { scale: 0 }, { scale: 1, duration: .35, stagger: .06, ease: 'back.out(2.2)' }, .9)
          .fromTo(one('.sa-mag'), { x: 34, rotation: 12, autoAlpha: 0 }, { x: 0, rotation: 0, autoAlpha: 1, duration: .8, ease: 'power3.out' }, 1.05);
      } else {
        // the browser window scales into view with its layout settling in, then the phone rises beside it on a
        // gentle spring
        story.fromTo(one('.sa-win'), { scale: .86, autoAlpha: 0, transformOrigin: '50% 60%' }, { scale: 1, autoAlpha: 1, duration: .7 }, 0)
          .fromTo([one('.sa-img'), ...all('.sa-tl'), one('.sa-btn')], { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: .45, stagger: .07 }, .3)
          .fromTo(all('.sa-box'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: .45, stagger: .07 }, .5)
          .fromTo(one('.sa-phone'), { y: 46, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'elastic.out(1, .75)' }, .75);
      }
      stories.set(card, story);
      if (!pinServices) ScrollTrigger.create({ trigger: card, start: 'top 80%', once: true, onEnter: () => story.play() });

      // Hover: one clear gesture per service, which settles back on leave
      if (!c.mouse) return;
      const hover = gsap.timeline({ paused: true, defaults: { ease: 'power3.out', duration: .5 } });
      let loop: gsap.core.Tween | gsap.core.Timeline | null = null;
      const startLoop = () => {
        if (name === 'local-seo') {
          // the pin hops: up, a soft landing with a small ripple on the map, a short rest, again
          loop = gsap.timeline({ repeat: -1, repeatDelay: .55 })
            .to(one('.sa-pin'), { y: -11, duration: .3, ease: 'power2.out' })
            .to(one('.sa-shadow'), { scale: .65, opacity: .08, duration: .3, ease: 'power2.out' }, 0)
            .to(one('.sa-pin'), { y: 0, duration: .32, ease: 'power2.in' })
            .to(one('.sa-shadow'), { scale: 1, opacity: .16, duration: .32, ease: 'power2.in' }, '<')
            .fromTo(one('.sa-ripple'), { scale: .6, opacity: .6 }, { scale: 1.9, opacity: 0, duration: .7, ease: 'power2.out' });
        } else if (name === 'ai-search') {
          loop = gsap.to(one('.sa-mag'), { keyframes: [{ x: -8, y: -4 }, { x: -14, y: 4 }, { x: 0, y: 0 }], duration: 2.4, ease: 'sine.inOut', repeat: -1 });
        } else {
          loop = gsap.fromTo(one('.sa-pbtn'), { scale: 1 }, { scale: 1.14, duration: .6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
        }
      };
      const stopLoop = () => {
        loop?.kill(); loop = null;
        gsap.to(all('.sa-ripple'), { opacity: 0, duration: .2 });
        gsap.to(all('.sa-mag, .sa-pbtn, .sa-pin'), { x: 0, y: 0, scale: 1, duration: .4 });
        gsap.to(all('.sa-shadow'), { scale: 1, opacity: .16, duration: .4 });
      };
      if (name === 'local-seo') {
        hover.to(one('.sa-person'), { x: 8, y: -4 }, 0);
      } else if (name === 'ai-search') {
        hover.to(one('.sa-card'), { y: -4 }, 0)
          .to(one('.sa-chip'), { scale: 1.04, ease: 'back.out(2)' }, .05)
          .fromTo(all('.sa-star'), { scale: 1 }, { scale: 1.35, duration: .25, stagger: .06, yoyo: true, repeat: 1, ease: 'power2.out', immediateRender: false }, .1);
      } else {
        hover.to(one('.sa-phone'), { y: -6, rotation: -3, ease: 'back.out(2)' }, 0)
          .to(all('.sa-box'), { y: -3, stagger: .05 }, .05)
          .to(one('.sa-img'), { scale: 1.05 }, 0);
      }

      // Tilt and pointer light
      // (made on first use, once the card has landed, so they never hold it in its entrance pose)
      let rx: gsap.QuickToFunc | null = null, ry: gsap.QuickToFunc | null = null, lift: gsap.QuickToFunc | null = null;
      const ready = () => {
        if (rx) return true;
        if (Number(gsap.getProperty(card, 'opacity')) < 1 || Math.abs(Number(gsap.getProperty(card, 'y'))) > 1) return false;
        rx = gsap.quickTo(card, 'rotationX', { duration: .6, ease: 'power3.out' });
        ry = gsap.quickTo(card, 'rotationY', { duration: .6, ease: 'power3.out' });
        lift = gsap.quickTo(card, 'y', { duration: .5, ease: 'power3.out' });
        return true;
      };
      card.addEventListener('pointerenter', () => { if (story.progress() === 1) { hover.play(); startLoop(); } if (ready()) lift!(-6); });
      card.addEventListener('pointerleave', () => { hover.reverse(); stopLoop(); if (rx) { rx(0); ry!(0); lift!(0); } });
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5;
        const py = (e.clientY - r.top) / r.height - .5;
        if (ready()) { ry!(px * 4); rx!(-py * 4); }
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
    if (pinServices && scene) {
      // Cards rise 32px, fade in and grow from 96% to full size, each overlapping the one before a little; each
      // picture starts once its card is mostly in (about 60% of the way). Then the finished row holds on screen.
      const enter = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
      cards.forEach((card, k) => {
        enter.to(card, { y: 0, scale: 1, autoAlpha: 1, duration: 1 }, k * .75)
          .call(() => { stories.get(card)?.play(); }, [], k * .75 + .6);
      });
      enter.to({}, { duration: 3.2 });
      ScrollTrigger.create({ trigger: scene, start: () => (fitsScreen() ? 'top top+=72' : 'bottom bottom'), end: '+=880', pin: true, scrub: 1, animation: enter, anticipatePin: 1, invalidateOnRefresh: true });
      // Exit: as Why Appleseed comes up, the services content eases back and fades a little
      gsap.to(q('.svc-body > .wrap', scene), { y: -40, scale: .97, autoAlpha: .35, ease: 'none',
        scrollTrigger: { trigger: '#why', start: 'top bottom', end: 'top 35%', scrub: .6 } });
    }
  }

  /* 3. Why ------------------------------------------------------------------------------------------------------- */
  const stage = q('.why-stage');
  if (stage) {
    const tiles = qa('.cyc-tile', stage).sort((a, b) => Number(a.dataset.k) - Number(b.dataset.k));
    const callouts = qa('.co', stage).sort((a, b) => Number(a.dataset.k) - Number(b.dataset.k));
    const arc = q<SVGCircleElement>('.cyc-arc', stage);
    const stem = q('.cyc-stem', stage);
    const leafL = q('.cyc-leaf--l', stage);
    const leafR = q('.cyc-leaf--r', stage);
    const seed = q('.cyc-seed', stage);
    // round the cycle the left-hand benefits come in from the left and the right-hand ones from the right;
    // stacked on a phone they all come in from the left
    const sides = c.tall ? [-1, 1, 1, -1] : [-1, -1, -1, -1];

    const build = gsap.timeline({ defaults: { ease: 'power2.out' } });
    build
      .from(q('.cyc-bg', stage), { scale: .82, autoAlpha: 0, duration: .6 }, 0)
      .from(q('.cyc-ring', stage), { autoAlpha: 0, scale: .9, transformOrigin: '50% 50%', duration: .5 }, .1)
      .from(q('.cyc-core', stage), { scale: 0, duration: .5 }, .2)
      .from(tiles, { scale: .3, autoAlpha: 0, duration: .4, stagger: .08 }, .3)
      .fromTo(arc, { attr: { 'stroke-dashoffset': 1 } }, { attr: { 'stroke-dashoffset': 1 }, duration: .01 }, 0)
      .from(seed, { scale: 0, svgOrigin: '240 214', ease: 'back.out(2)', duration: .4 }, .35);
    // (dash lengths are animated as SVG attributes: GSAP rounds the CSS versions to whole pixels, which would make
    // these 0-to-1 paths jump instead of draw)
    if (stem) gsap.set(stem, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } });
    // leaves open from where they meet the stem (svgOrigin is in the diagram's own coordinates)
    if (leafL) gsap.set(leafL, { scale: 0, svgOrigin: '239 176' });
    if (leafR) gsap.set(leafR, { scale: 0, svgOrigin: '242 161' });

    // One beat per benefit: the tile lights, the arrow draws, the words arrive
    // On desktop the benefits play round the cycle; stacked on a phone they play top to bottom as they appear
    const seq = c.tall ? callouts : [...callouts].sort((a, b) => {
      const ra = a.getBoundingClientRect(); const rb = b.getBoundingClientRect();
      return Math.abs(ra.top - rb.top) > 4 ? ra.top - rb.top : ra.left - rb.left;
    });
    seq.forEach((co, i) => {
      const k = Number(co.dataset.k);
      const at = .9 + i * 1;
      const arrowPath = q('.co-arrow path', co);
      if (arrowPath) gsap.set(arrowPath, { attr: { pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } });
      build
        .to(tiles[k], { scale: 1.16, duration: .25 }, at)
        .to(q('rect', tiles[k]), { stroke: '#397D79', fill: '#F7FBFA', duration: .25 }, at)
        .to(tiles[k], { scale: 1, duration: .3 }, at + .45)
        .fromTo(co, { autoAlpha: 0, x: sides[k] * -40, clipPath: sides[k] < 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }, { autoAlpha: 1, x: 0, clipPath: 'inset(0 0% 0 0%)', duration: .5 }, at + .05)
        .to(q('b', co), { color: '#397D79', duration: .2 }, at + .05)
        .to(q('b', co), { color: '#222946', duration: .2 }, at + .8);
      if (arrowPath) build.to(arrowPath, { attr: { 'stroke-dashoffset': 0 }, duration: .35 }, at + .2);
      if (i > 0) build.to(q('rect', tiles[Number(seq[i - 1].dataset.k)]), { stroke: '#222946', fill: '#ffffff', duration: .25 }, at);
    });
    // The arc closes the cycle and the sprout finishes growing
    // the dark green runs round the ring steadily for the whole walk, reaching each tile as its benefit arrives
    build.to(arc, { attr: { 'stroke-dashoffset': 0 }, duration: 4.2, ease: 'none' }, .7)
      .to(q('rect', tiles[Number(seq[seq.length - 1].dataset.k)]), { stroke: '#222946', fill: '#ffffff', duration: .25 }, 4.4);
    if (stem) build.to(stem, { attr: { 'stroke-dashoffset': 0 }, duration: 2.6, ease: 'power1.inOut' }, .9);
    if (leafL) build.to(leafL, { scale: 1, svgOrigin: '239 176', duration: .7, ease: 'back.out(1.6)' }, 2.2);
    if (leafR) build.to(leafR, { scale: 1, svgOrigin: '242 161', duration: .7, ease: 'back.out(1.6)' }, 3.3);
    build.to({}, { duration: .4 }); // a short hold on the finished diagram before the page moves on

    // Played in time, not tied to the scroll: once the diagram is well into view the walk runs through on its own
    build.pause();
    build.timeScale(1.7); // about three seconds from first tile to finished sprout
    ScrollTrigger.create({ trigger: stage, start: 'top 75%', once: true, onEnter: () => build.play() });
  }

  /* 4. Founder --------------------------------------------------------------------------------------------------- */
  const fdr = q('.fdr');
  if (fdr) {
    const photo = q('.fphoto', fdr);
    const img = q('.fphoto img', fdr);
    // The photo opens out of a smaller frame and the image settles from a closer crop, tied to the scroll
    gsap.timeline({ scrollTrigger: { trigger: fdr, start: 'top 95%', end: 'center 55%', scrub: .6 } })
      .fromTo(photo, { clipPath: 'inset(16% 14% 16% 14% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', ease: 'none' }, 0)
      .fromTo(img, { scale: 1.35 }, { scale: 1.06, ease: 'none' }, 0)
      // the green backing appears once the photo has nearly opened, and never moves on its own
      .fromTo(q('.fplate', fdr), { autoAlpha: 0 }, { autoAlpha: 1, ease: 'none', duration: .25 }, .75);
    // The green backing drifts gently against the photo the whole time the section is on screen
    gsap.fromTo(q('.fplate', fdr), { y: 18 }, { y: -18, ease: 'none', scrollTrigger: { trigger: fdr, start: 'top bottom', end: 'bottom top', scrub: .8 } });
    // For the rest of the way the image drifts slightly inside its frame
    gsap.timeline({ scrollTrigger: { trigger: fdr, start: 'center 55%', end: 'bottom top', scrub: .6 } })
      .to(img, { yPercent: -4, ease: 'none' }, 0);

    // Type: eyebrow, heading line by line, story, then the numbers count up over their rules, then the button
    const text = q('.ftext', fdr)!;
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' }, onComplete: () => setMask(qa('.h2 .line', text), false) });
    tl.from(q('.eyebrow', text), { y: 14, autoAlpha: 0, duration: .8 }, 0)
      .from(qa('.h2 .line > span', text), { yPercent: 110, duration: 1.1, stagger: .12 }, .1)
      .from(q('.body', text), { y: 24, autoAlpha: 0, duration: 1 }, .4)
      .from(qa('.fact-rule', text), { scaleX: 0, duration: 1.2, stagger: .14, ease: 'power3.inOut' }, .6)
      .from(qa('.fdr-facts span', text), { y: 10, autoAlpha: 0, duration: .8, stagger: .14 }, .8)
      .from(q('.fdr-cta', text), { y: 18, autoAlpha: 0, duration: .9 }, 1.1);
    // The numbers roll up like an odometer, each digit on its own wheel, once they come into view. Screen readers get the
    // plain figure; the wheels are hidden from them.
    const facts = q('.fdr-facts', text);
    const wheels: { strip: HTMLElement; to: number; col: number }[] = [];
    qa('.fdr-facts b', text).forEach((b) => {
      const value = b.dataset.count || b.textContent || '';
      let col = 0;
      const odo = document.createElement('span');
      odo.className = 'odo';
      odo.setAttribute('aria-hidden', 'true');
      for (const ch of value) {
        if (/\d/.test(ch)) {
          const wrap = document.createElement('span');
          wrap.className = 'odo-col';
          const strip = document.createElement('span');
          strip.className = 'odo-strip';
          strip.textContent = '';
          for (let r = 0; r < 20; r++) { const d = document.createElement('span'); d.textContent = String(r % 10); strip.appendChild(d); }
          wrap.appendChild(strip);
          odo.appendChild(wrap);
          wheels.push({ strip, to: 10 + Number(ch), col: col++ });
        } else {
          const sym = document.createElement('span');
          sym.className = 'odo-sym';
          sym.textContent = ch;
          odo.appendChild(sym);
        }
      }
      const sr = document.createElement('span');
      sr.className = 'sr-only';
      sr.textContent = value;
      b.replaceChildren(sr, odo);
      // each wheel is as wide as its final digit, so the settled number keeps its natural spacing
      const probe = document.createElement('span');
      probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap';
      b.appendChild(probe);
      qa('.odo-col', odo).forEach((wrap, i) => {
        probe.textContent = value.replace(/\D/g, '')[i] || '0';
        wrap.style.width = `${probe.getBoundingClientRect().width}px`;
      });
      probe.remove();
    });
    if (facts && wheels.length) {
      const roll = gsap.timeline({ defaults: { ease: 'power3.out' } });
      // later digits spin a little longer and settle a touch later, like a real counter
      wheels.forEach((w) => roll.fromTo(w.strip, { yPercent: 0 }, { yPercent: -(w.to / 20) * 100, duration: 1.3 + w.col * .2 }, w.col * .06));
      roll.pause();
      ScrollTrigger.create({ trigger: facts, start: 'top 88%', once: true, onEnter: () => roll.play() });
    }
    // (triggered by the heading: on a phone the text column has no box of its own, its children are laid out around the photo)
    ScrollTrigger.create({ trigger: q('.h2', text) || text, start: 'top 85%', once: true, onEnter: () => tl.play() });
  }

  /* 5. Free preview ---------------------------------------------------------------------------------------------- */
  const track = q('.grow-track');
  if (track) {
    const steps = qa('.steps--grow .step', track);
    const line = q('.grow-line', track);
    const grow = gsap.timeline({ defaults: { ease: 'none' } });
    // the ground runs out under the steps first, then each one grows on it in turn
    if (line) grow.from(line, { scaleX: 0, duration: 1.2, ease: 'power1.inOut' }, 0);
    steps.forEach((step, k) => {
      const at = .3 + k * 1;
      const motif = q('.gm', step);
      const card = q('.step-card', step);
      if (motif?.classList.contains('gm--seed')) {
        grow.from(q('.gm-seed', motif), { y: -70, autoAlpha: 0, duration: .5, ease: 'bounce.out' }, at);
      } else if (motif?.classList.contains('gm--sapling')) {
        grow.from(q('.gm-trunk', motif), { scaleY: 0, svgOrigin: '80 150', duration: .45 }, at);
        qa('.gm-leaf', motif).forEach((leaf, i) => {
          grow.from(leaf, { scale: 0, svgOrigin: leaf.dataset.o, duration: .3, ease: 'back.out(2)' }, at + .3 + i * .06);
        });
      } else if (motif) {
        grow.from(q('.gm-trunk', motif), { scaleY: 0, scaleX: .5, transformOrigin: '50% 100%', duration: .45 }, at)
          .from(qa('.gm-c', motif), { scale: 0, transformOrigin: '50% 100%', duration: .3, stagger: .05, ease: 'back.out(1.6)' }, at + .3)
          .from(qa('.gm-apple', motif), { scale: 0, transformOrigin: '50% 50%', duration: .2, stagger: .07, ease: 'back.out(2.5)' }, at + .7);
      }
      if (card) {
        grow.from(card, { y: 60, autoAlpha: 0, clipPath: 'inset(0 0 100% 0 round 24px)', duration: .6 }, at + .1)
          .from(q('.ic--num', card), { scale: 0, duration: .35, ease: 'back.out(2.5)' }, at + .35);
      }
    });
    grow.to({}, { duration: .4 });
    if (c.tall) {
      ScrollTrigger.create({ trigger: '.preview-pin', start: 'top top+=72', end: '+=850', pin: true, scrub: .7, animation: grow, anticipatePin: 1 });
    } else {
      ScrollTrigger.create({ trigger: track, start: 'top 85%', end: 'bottom 55%', scrub: .7, animation: grow });
    }
  }

  /* 6. Finale ---------------------------------------------------------------------------------------------------- */
  const fin = q('.finale');
  if (fin) {
    const fruit = q('.at-fruit', fin);
    const spin = q('.at-spin', fin);
    const impact = q('.at-impact', fin);
    gsap.set(spin, { transformOrigin: '50% 50%' });
    // A moment after the tree has grown, one apple wobbles, drops and bounces; the other stays.
    const drop = gsap.timeline({ paused: true });
    drop.to(spin, { rotation: -12, duration: .18, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 0)
      .to(fruit, { y: 234, x: 12, duration: .55, ease: 'power2.in' }, .36)
      .to(spin, { rotation: 36, duration: .55, ease: 'power1.in' }, .36)
      .to(fruit, { y: 200, x: 26, duration: .2, ease: 'power2.out' }, .91)
      .to(fruit, { y: 234, x: 38, duration: .2, ease: 'power2.in' }, 1.11)
      .to(fruit, { y: 224, x: 46, duration: .12, ease: 'power2.out' }, 1.31)
      .to(fruit, { y: 234, x: 54, duration: .12, ease: 'power2.in' }, 1.43)
      .to(spin, { rotation: 145, duration: .64, ease: 'power1.out' }, .91)
      // the ripple widens where the apple lands: its own radii grow, so it can never drift off the ground line
      .fromTo(impact, { opacity: .6, attr: { rx: 14, ry: 3 } }, { opacity: 0, attr: { rx: 37, ry: 8 }, duration: .7, ease: 'power2.out' }, .9);
    // Growth plays at its own pace (about a second) once half the tree is on screen:
    // ground line, trunk, the canopy filling in, the two apples, then a beat later one apple drops.
    const grow = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    grow.from(q('.at-ground', fin), { scaleX: 0, transformOrigin: '50% 50%', duration: .35, ease: 'power2.inOut' }, 0)
      .from(q('.at-trunk', fin), { scaleY: 0, scaleX: .4, duration: .45 }, .08)
      .from(qa('.at-c', fin), { scale: 0, duration: .4, stagger: .05, ease: 'back.out(1.5)' }, .32)
      .from([q('.at-stay', fin), fruit], { scale: 0, transformOrigin: '50% 50%', duration: .3, stagger: .1, ease: 'back.out(2.5)' }, .78)
      .add(() => { drop.play(); }, 1.9);
    ScrollTrigger.create({ trigger: q('.finale-tree', fin), start: 'center bottom', once: true, onEnter: () => grow.play() });
    // the heading's buttons arrive together, just after the heading
    ScrollTrigger.create({ trigger: q('.cta-pair', fin), start: 'top 92%', once: true, onEnter: () => {
      gsap.from(q('.cta-pair', fin), { y: 28, scale: .94, autoAlpha: 0, duration: 1, ease: 'back.out(1.6)' });
    } });
  }

  // Heights change once the web fonts land: measure the pins and triggers again
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
});
