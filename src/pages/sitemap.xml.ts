import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { areas } from '../data/site';

// Every public page. New blog posts and portfolio projects are added automatically.
const pages = ['/', '/local-seo', '/ai-search', '/website-design', '/free-preview', '/website-design/roofing', '/website-design/landscaping', '/website-design/hvac', '/website-design/plumbing', '/website-design/pool', '/website-design/pest-control', '/website-design/electricians', '/website-design/home-inspectors', '/website-design/land-surveyors', '/website-design/septic', '/website-design/screen-enclosures', '/free-audit', '/portfolio', '/about', '/contact', '/blogs', '/privacy-policy', '/terms-of-service', '/client-policies'];

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://appleseed.agency');
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const work = await getCollection('portfolio', ({ data }) => !data.draft);
  const urls = [...pages, ...areas.map((a) => `/${a.slug}`), ...posts.map((p) => `/blog/${p.id}`), ...work.map((w) => `/portfolio/${w.id}`)];
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((u) => `  <url><loc>${new URL(u, base).href}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
