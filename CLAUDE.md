# Appleseed site: working rules

Appleseed replaces Porchlight Marketing. The pages, URLs and copy were carried over from the Porchlight site,
rebranded and restyled with the Appleseed Visual System and Motion System.

Read this before changing copy or pages. These are decisions Johnny has already made.

## Copy
- Keep duplicate content to a minimum: write each page's copy for that page, never copy a page and swap the trade
  or city, and keep headings distinct. A short phrase or a natural sentence that repeats is fine when it reads well,
  is minor and won't affect SEO. Don't twist copy into awkward wording just to avoid a repeat.
  Still run the duplicate sweep and heading check, and judge what they flag.
- Audience: local businesses in general, not only home services (Dec 2026). Home service trades (roofers, plumbers,
  HVAC...) are still a big part, and the industry pages stay trade-specific, but copy should also fit firms like law
  and healthcare. Say "local businesses"; mention home services as one example where it helps.
- Don't write "plain language", "plain English", "everyday words", "straight answers", "no jargon" or similar. It reads
  as templated AI copy. Just describe the work.
- Same for recycled filler: "data, not guesswork", "transparent", "keeping you informed at every step", "I commit
  to...", "not quick fixes", "honest reports", "real results". Say what the service actually includes instead.
- Every claim about the service must match what the service pages say (monthly report contents, free audit,
  estimate before work starts, tracking in analytics). Don't invent features such as a plan that "adjusts as results
  come in".
- No em dashes, no promises, no jargon, not salesy, first person. Use "my", never "our". Keep "I" and "my" light
  in body copy and out of headings entirely ("SEO services", not "My SEO services").
- No redundant headers: skip the small eyebrow when it says the same thing as the heading under it.
- Keep headings short and simple (e.g. "Google ready from day one").
- SEO / Google rankings is the lead selling point: put it first in any list of benefits.
- Client photos: only for custom builds, and optional ("if you send them", added at launch). Never for template
  sites, and never framed as an ongoing edit in the monthly plan.
- No captions under section headings unless they serve an SEO purpose.
- Only the Local SEO and AI search pages, and the closing boxes on their blog posts and portfolio pages, have free
  audit calls to action ("Free SEO audit" and "Free AI audit", both to /free-audit, which covers Google and AI search);
  everything else, including Web Design posts and projects, points to the free preview.
- Blog posts: one category each (Local SEO, Web Design or AI Search); each service page shows only its own posts.
  Vary the closing-box link wording to the service page within reason; an occasional repeat is fine once the
  natural variations run out.
- The closing-box link always goes to the service page that matches the post's or project's category (Local SEO ->
  /local-seo, Web Design -> /website-design, AI Search -> /ai-search), so each service page's blog silo stays intact.
- The link to the service page in a closing box (blog posts, portfolio results) is contextual: a phrase inside a
  sentence that makes a real point, never an add-on line written just to hold the link ("To learn more about...",
  "If you'd like help, see my...", "You can see how I... on my ... page").
- Portfolio write-ups: a high-level overview, about 250 to 400 words. One brief line about the practice or business,
  then Design (the branded look), Local SEO (rankings, conversions, Google Business Profile and Maps, blog posts
  supporting each service page) and the results in the closing box. Use the business name only in the title, URL
  and required meta description, so the page doesn't rank for the client's name. No owner or staff names. Say
  "service pages", not "specialty pages". No dates ("currently", not "as of December"). Results come from Johnny's
  rankings (before and after where possible); never invent numbers.

## Appleseed brand (applies to every page)
- Fonts: Fraunces (medium cut) for headings, DM Sans for body and UI (Dec 2026 trial, after DM Serif Display and
  Libre Baskerville). Headings use the "Appleseed Serif" face in global.css (files in public/fonts, size-adjust 94%);
  swapping the two @font-face lines changes the heading font everywhere. The Fraunces files are the "clean" versions:
  a simpler lowercase f, capital J and lowercase j (straight stems, ending in a round terminal like the r), made by
  scripts/fraunces-clean-f.py.
- Colours: navy #222946, coral #E67A63, teal #397D79, periwinkle #A6A9D5, periwinkle 50 #F3F3FA, periwinkle 100 #E6E7F4.
  Coral is for buttons with navy labels, never for text on white. Aim for one coral focal point per view.
- Logo: wordmark files in public/brand/logo. Never type "appleseed" in a font.
- Sentence case, short statements, eyebrows in caps with wide tracking. Homepage subheads under section
  headings are part of the design; on other pages the no-caption rule above still applies.
- Section colours vary (Dec 2026): periwinkle 50 is an accent, not the only tint. Mix in teal 100, coral 100,
  periwinkle 100 and navy (Sec `tone`), keeping a white section between coloured ones unless the waves are joined
  (`open` + `above`). Sec.astro adds the kit's wave dividers.
- FinalCta (the kit's falling-apple tree plus the apple silhouette band) holds the page's one silhouette band, unless the
  band moves to another section (`bg-apple`; then FinalCta `band={false}`). Never two bands on a page. On service pages
  the order is FAQs, FinalCta, blog posts, then the GBP section last. The apple falls once, when it scrolls into view.
- Section backgrounds: white, periwinkle and green (teal 100) tints, and navy. No coral section backgrounds. Separate
  neighbouring sections (no two plain white sections in a row with nothing between), and don't repeat a colour right
  after one white section (periwinkle, white, periwinkle): use periwinkle, white, another colour.
- Gradients: left to right, getting slightly darker (--grad-p50, --grad-teal). Use Sec `grad` (it gives the waves the
  same gradient) or the bg-grad-* classes on straight-edged sections. Use them on a few sections per page, not all.
  The darker side goes behind the image or photo, never behind the text (Wave `rev` + bg-grad-teal-rev flips it).
- FAQs are accordions: light green questions on white sections, white questions on coloured ones.
- Icons in the soft circles are Appleseed's own animated icons (public/brand/icons/motion/i-*.svg and flow-*.svg,
  drawn in the pricing-icon style: navy outlines, white and periwinkle fills, green accents; made by scripts/make-icons.py).
  Not the kit's black-and-orange brand icons. Shown with MotionIcon, played once when scrolled into view.
- Cards (Mailchimp style): no borders, 24px radius, white. On white sections: a thin light gray outline (--card-line)
  plus a barely-there shadow (--shadow). On coloured sections (tints, teal, navy, gradients, the closing call to action):
  no shadow, only the thin light gray outline. Trade tiles are outline only. Clickable cards are links as a whole and
  lift with a stronger shadow on hover (--shadow-hover).
- Founder sections (Founder.astro, every page): photo with no name card, large headline, dark body copy, small stats
  with plain labels (no dividers, tiles or strokes), and a "More about me" outline button.
- Outline (ghost) buttons: the border is a darker shade of the section colour (periwinkle 200 on white and periwinkle,
  a darker green on green); navy on hover.
- Text-heavy columns go on the left, illustrations and Johnny on the right.
- Not every section edge is a wave: mix waves with straight edges (Sec `flat`). The section above the footer always
  ends on a straight line.
- Side-by-side columns should end up close in height.
- Johnny (the mascot) appears at least once per page, placed where it looks natural, facing into the content.
- The seed-grid texture is for heroes and the closing call to action only, always under a fade (white in heroes,
  periwinkle in the call to action) so the seeds show toward the bottom.
- Content below the hero fades up gently as it scrolls into view (BaseLayout script, `.rv`).
- Heroes: the bottom of the hero illustration should sit in view on a laptop screen (about 1440×800).
- Motion: use the kit's motion variants; play-once SVGs get class "replay" so they play when scrolled into view.
  Reduced-motion visitors get stills. Logos, seed-grid texture and line icons stay still.
- The homepage is the approved v1 design (December 2026), plus Johnny's later edits (numbered preview steps, Contact me
  in the call to action, a GBP section at the end). Don't change it without Johnny's OK.

## Industry pages (/website-design/<trade>)
- Each trade's copy lives in industryPages in src/data/site.ts; written fresh for that trade, never adapted from another.
- Design cards have one action: open /website-design/<trade>/<design> (form left, live demo right).
  "All templates" goes back to the trade page; "Open full screen" goes to <design>-<trade>.appleseed.agency (the same subdomain is the embedded demo).
- The web design page's concept-sites section is the exception and stays as is.

## Site details
- Domain: https://appleseed.agency. Legal name: Appleseed LLC.
- LinkedIn: https://www.linkedin.com/company/appleseed-agency/ (site.linkedin; footer and schema sameAs).
- Analytics: Google Tag Manager GTM-MX84FPZK in BaseLayout's head; its domains are allowed in vercel.json's CSP.
- The GBP map embed is site.gbpMapEmbed; the map card stretches to the height of the text column beside it.
- The no-client-photos rule is for template sites; custom builds can include the client's photos if they send them.

## Process
- Never push to the live site without Johnny's OK. Change only what he asks for.
