// Page titles follow "[Focus Keyword] | Lake Mary, FL | Appleseed".
// Every description must include the focus keyword, "Lake Mary, FL", and "Appleseed".
// The build stops with an error if one doesn't, so the rule holds as pages change.
// Blog post SEO lives in each post's front matter (src/content/blog).
export const LOCATION = 'Lake Mary, FL';
export const BRAND = 'Appleseed';

export const metaTitle = (focus: string) => `${focus} | ${LOCATION} | ${BRAND}`;

export function missingFromDescription(focus: string, description: string): string[] {
  const d = description.toLowerCase();
  return [focus, LOCATION, BRAND].filter((need) => !d.includes(need.toLowerCase()));
}

export const pageSeo: Record<string, { focus: string; description: string }> = {

  home: {
    focus: 'Marketing Agency',
    description: 'Appleseed is a marketing agency in Lake Mary, FL helping local businesses get found on Google and turn those searches into calls and quotes.',
  },
  'local-seo': {
    focus: 'Local SEO',
    description: 'Local SEO from Appleseed in Lake Mary, FL, for businesses that want more nearby customers. Show up in Google Maps and local search, starting with a free SEO audit.',
  },
  'ai-search': {
    focus: 'AI Search Optimization',
    description: 'AI search optimization for local businesses from Appleseed in Lake Mary, FL. Help ChatGPT, Gemini and Google AI Overviews find accurate facts about you.',
  },
  'website-design': {
    focus: 'Website Design',
    description: 'Website design for local businesses from Appleseed in Lake Mary, FL. See a free, working preview within 24 hours and pay only if you want it live.',
  },
  'roofing-websites': {
    focus: 'Websites for Roofing Companies',
    description: 'Websites for roofing companies from Appleseed in Lake Mary, FL. Four designs built for roofers, with a free working preview within 24 hours.',
  },
  'landscaping-websites': {
    focus: 'Websites for Landscaping Companies',
    description: 'Websites for landscaping companies from Appleseed in Lake Mary, FL. Four designs made for landscapers, with a free working preview in one day.',
  },
  'hvac-websites': {
    focus: 'Websites for HVAC Companies',
    description: 'Need websites for HVAC companies? Appleseed in Lake Mary, FL builds them from four heating and cooling designs, and you see a free preview first.',
  },
  'plumbing-websites': {
    focus: 'Websites for Plumbing Companies',
    description: 'Websites for plumbing companies by Appleseed in Lake Mary, FL. Choose from four plumber designs and get a free working preview of your site in a day.',
  },
  'pool-websites': {
    focus: 'Websites for Pool Companies',
    description: 'Appleseed builds websites for pool companies from Lake Mary, FL. Choose a design made for pool service businesses and try a free preview in 24 hours.',
  },
  'pest-control-websites': {
    focus: 'Websites for Pest Control Companies',
    description: 'Websites for pest control companies, designed by Appleseed for termite, mosquito and general pest crews. Based in Lake Mary, FL, with a free preview.',
  },
  'electricians-websites': {
    focus: 'Websites for Electricians',
    description: 'Appleseed designs websites for electricians: four layouts for repair, lighting and panel work, free to preview, with local SEO from Lake Mary, FL.',
  },
  'home-inspectors-websites': {
    focus: 'Websites for Home Inspectors',
    description: 'Websites for home inspectors from a Lake Mary, FL designer. Appleseed builds pages for home, 4-point and wind mitigation reports. Free to preview.',
  },
  'land-surveyors-websites': {
    focus: 'Websites for Land Surveyors',
    description: 'Websites for land surveyors, designed in Lake Mary, FL by Appleseed, with pages for boundary, topographic and elevation work. See a free draft.',
  },
  'septic-websites': {
    focus: 'Websites for Septic Companies',
    description: 'Websites for septic companies that pump, inspect and repair drain fields. Appleseed writes and builds each one in Lake Mary, FL. Preview it free.',
  },
  'screen-enclosures-websites': {
    focus: 'Websites for Screen Enclosure Companies',
    description: 'Websites for screen enclosure companies covering pool cages, rescreening and patios, built by Appleseed near Lake Mary, FL. View a free draft.',
  },
  'free-preview': {
    focus: 'Free Website Preview',
    description: 'Get a free website preview from Appleseed in Lake Mary, FL. Choose a template or request a custom design, and see your new site within 24 hours.',
  },
  templates: {
    focus: 'Website Templates',
    description: 'Browse four website templates from Appleseed in Lake Mary, FL. Pick a design, and get a free preview of your own site within 24 hours.',
  },
  'free-audit': {
    focus: 'Free Website Audit',
    description: 'Request a free website audit from Appleseed in Lake Mary, FL. Find out how your site and Google listing show up in local search, and what to fix first.',
  },
  about: {
    focus: 'About',
    description: 'About Appleseed in Lake Mary, FL: the marketing agency helping local businesses get found on Google and earn more calls and quote requests.',
  },
  contact: {
    focus: 'Contact',
    description: 'Contact Appleseed in Lake Mary, FL. Call (407) 529-8737 or send a message about local SEO or a new website.',
  },
  portfolio: {
    focus: 'Marketing Portfolio',
    description: 'See the marketing portfolio of Appleseed in Lake Mary, FL: local SEO projects and websites built for local businesses.',
  },
  blog: {
    focus: 'Marketing Blog',
    description: 'The Appleseed marketing blog from Lake Mary, FL, with guides on local SEO and websites for local businesses.',
  },
  'privacy-policy': {
    focus: 'Privacy Policy',
    description: 'Read the Privacy Policy for Appleseed in Lake Mary, FL, including what information we collect, how we use it, and your privacy rights.',
  },
  'terms-of-service': {
    focus: 'Terms of Service',
    description: 'Read the Terms of Service for using the website of Appleseed, a local marketing agency in Lake Mary, FL.',
  },
  'client-policies': {
    focus: 'Client Policies',
    description: 'Read the Client Policies for Appleseed in Lake Mary, FL, covering payments, cancellations, ownership, website images and leads.',
  },
  'not-found': {
    focus: 'Page Not Found',
    description: 'Page not found. Head back to Appleseed in Lake Mary, FL for local SEO and web design for local businesses.',
  },
};

export function seoFor(key: string) {
  const m = pageSeo[key];
  if (!m) throw new Error(`No SEO entry for "${key}" in src/data/seo.ts`);
  const missing = missingFromDescription(m.focus, m.description);
  if (missing.length) throw new Error(`SEO description for "${key}" is missing: ${missing.join(', ')}`);
  return { title: metaTitle(m.focus), description: m.description };
}

// City pages: "Marketing Agency | Heathrow, FL | Appleseed".
// The description must include "marketing agency", the city with ", FL", and "Appleseed".
export const AREA_FOCUS = 'Marketing Agency';
export function areaSeo(area: { city: string; description: string }) {
  const place = `${area.city}, FL`;
  const missing = [AREA_FOCUS, place, BRAND].filter((need) => !area.description.toLowerCase().includes(need.toLowerCase()));
  if (missing.length) throw new Error(`SEO description for the ${area.city} page is missing: ${missing.join(', ')}`);
  return { title: `${AREA_FOCUS} | ${place} | ${BRAND}`, description: area.description };
}
