# Appleseed website

The Appleseed site, built with [Astro](https://astro.build) and deployed on Vercel. Every page is static HTML, so it's fast and needs no server.

## Before launch checklist

- [ ] **Testimonials.** Confirm David, Justin, and Spencer are happy appearing under the Appleseed name.

## Deploy

1. **Put the code on GitHub.** Create a new empty repository, then upload this folder (or push it with Git):
   ```bash
   git init
   git add .
   git commit -m "Appleseed site"
   git branch -M main
   git remote add origin https://github.com/YOUR-ACCOUNT/appleseed.git
   git push -u origin main
   ```
2. **Import it in Vercel.** In Vercel, choose **Add New > Project**, pick the repository, and keep the detected settings (Framework: Astro, Build command: `astro build`, Output: `dist`).
3. **Add the form endpoint** under **Project Settings > Environment Variables** (see below), then redeploy.
4. **Connect the domain** under **Project Settings > Domains**: add `appleseed.agency` as the primary domain and set `www.appleseed.agency` to redirect to it. The site's official address is the version without www (`site` in `astro.config.mjs`), so the domain settings must match.

After that, every push to `main` deploys automatically.

## Run it on your computer (optional)

Requires Node.js 20 or newer.

```bash
npm install
npm run dev       # preview at http://localhost:4321
npm run build     # build the production site into dist/
npm run preview   # serve the built site locally
```

## Where things live

| What | Where |
| --- | --- |
| Phone, hours, tagline, testimonials, and all service page copy | `src/data/site.ts` |
| Page titles and meta descriptions (main pages) | `src/data/seo.ts` |
| Blog posts | `src/content/blog/*.md` |
| Home, About, Contact, Blog pages | `src/pages/*.astro` |
| Shared service page layout | `src/components/ServicePage.astro` |
| Header and footer | `src/components/Header.astro`, `Footer.astro` |
| Head tags, scripts, page frame | `src/layouts/BaseLayout.astro` |
| Colors, fonts, and all styling | `src/styles/global.css` (color tokens are at the top) |
| Fonts (DM Serif Display, DM Sans) | `@fontsource` packages, imported in `src/layouts/BaseLayout.astro` |
| Brand assets (logos, icons, illustrations, motion, Johnny) | `public/brand/` |
| Images, favicon | `public/` |
| Privacy Policy and Terms of Service text | `src/legal/*.md` |
| Clean URLs (no `.html`, no trailing slash) | `vercel.json` |
| Live domain | `site` in `astro.config.mjs` (`https://appleseed.agency`) |

## SEO rules (enforced by the build)

- **Titles** are `[Focus Keyword] | Lake Mary, FL | Appleseed`. Blog posts use the full post title in place of the focus keyword.
- **Descriptions** on the main site pages must include the focus keyword, `Lake Mary, FL`, and `Appleseed`. If one doesn't, `npm run build` (and the Vercel deploy) stops and names the page and what's missing. Blog post descriptions are exempt: write them as a plain summary of the post.
- URLs have no trailing slash or `.html` (`/local-seo`, `/about`, `/blog/...`). The old `/about-us` address 301-redirects to `/about` (see `vercel.json`).
- `sitemap.xml` and `robots.txt` are generated automatically and include every blog post.

Schema (JSON-LD) can be added per page through the `head` slot in `BaseLayout`:

```astro
<BaseLayout title={...} description={...}>
  <script slot="head" type="application/ld+json" set:html={JSON.stringify(schema)}></script>
  ...
</BaseLayout>
```

## Add a blog post

Create a new Markdown file in `src/content/blog/`. The file name becomes the URL, so `google-ads-for-beginners.md` is published at `/blog/google-ads-for-beginners`.

```markdown
---
title: "Your Post Title as a Question?"
service: "Google Ads"          # Local SEO, Google Ads, or Web Design
order: 4                       # position among that service's posts
excerpt: "One or two sentences for the blog cards."
focus: "Google Ads for Beginners"
description: "A 140 to 160 character summary of the post."
author: "Johnny Wilson"
---
The first paragraph is shown as the "Short answer" box, so make it a direct answer.

## A section heading

Body text. Link to a service page in context, like this: [Google Ads management](/google-ads).
```

Set `draft: true` to keep a post off the site while you work on it.

The post appears automatically on the blog page, on its service page (the first three by `order`), in related posts, and in the sitemap.

## Forms

The audit and contact forms send submissions to Formspree, which emails them to you. Visitors stay on the page and see the form's own thank-you message.

- The endpoint is `formEndpoint` in `src/data/site.ts` (currently `https://formspree.io/f/mnpdjryd`). To switch forms or services, change it there. A `PUBLIC_FORM_ENDPOINT` environment variable in Vercel, if set, overrides it.
- Each submission includes the name, phone, email, website, message, the services checked (contact page), and which page the form was on (`form`). The email subject is set with `_subject`.
- A hidden honeypot field (`_gotcha`) filters out most spam bots.
- Fields are defined in `src/components/AuditForm.astro`. Formspree accepts whatever fields the form sends, so nothing needs to change on the Formspree side when you add or rename one.

## City pages

`/heathrow-fl`, `/longwood-fl`, `/sanford-fl`, and `/winter-springs-fl` are built from `areas` in `src/data/site.ts` by `src/pages/[area].astro`. They're linked from the contact page under "Other areas served" and added to the sitemap automatically.

To add a city, copy one entry in `areas`, change the slug and city, and write every line of copy fresh for that city. Copying sentences between city pages creates duplicate content. The build stops if a city's `description` is missing "marketing agency", the city with ", FL", or "Appleseed".
