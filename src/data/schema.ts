// JSON-LD structured data (schema.org). Pages pass these to BaseLayout's `schema` prop,
// which prints them in the <head>. Test any page at https://search.google.com/test/rich-results
import { site, servicePages, areas, industryPages } from './site';
import { pageSeo } from './seo';

export const SITE_URL = 'https://appleseed.agency';
// The business entity. The homepage defines it in full (homeSchema); other pages refer to the same @id.
const ORG_ID = `${SITE_URL}/#org`;
const BUSINESS_ID = `${SITE_URL}/#localbusiness`;
const PERSON_ID = `${SITE_URL}/about#johnny-wilson`;

const url = (path: string) => (path === '/' ? SITE_URL : `${SITE_URL}${path}`);

// The business itself, on the about, contact and city pages (same @id as the homepage LocalBusiness).
export function businessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': BUSINESS_ID,
    name: 'Appleseed',
    legalName: 'Appleseed LLC',
    description: pageSeo.home.description,
    slogan: 'Get found. Grow local.',
    url: SITE_URL,
    logo: `${SITE_URL}/images/appleseed-logo.png`,
    image: `${SITE_URL}/images/og-image.png`,
    telephone: `+1-${site.phone.replace(/[^\d]/g, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3')}`,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lake Mary',
      addressRegion: 'FL',
      addressCountry: 'US',
    },
    areaServed: ['Lake Mary', ...areas.map((a) => a.city)].map((name) => ({ '@type': 'City', name, containedInPlace: { '@type': 'State', name: 'Florida' } })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '17:00',
      },
    ],
    founder: { '@id': PERSON_ID },
    knowsAbout: ['Local SEO', 'Web Design', 'Google Business Profile', 'Local business marketing'],
    sameAs: SAME_AS,
  };
}

// Official profiles: LinkedIn and the Google Business Profile (share link and Maps link).
const GBP_SHARE = 'https://share.google/oJSufFjBrzPVVBS03';
const GBP_MAPS = 'https://maps.app.goo.gl/NNa5HmDG3ExtM3qi8';
const SAME_AS = [site.linkedin, GBP_SHARE, GBP_MAPS];

const PHONE = `+1-${site.phone.replace(/[^\d]/g, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3')}`;
const IMAGE = `${SITE_URL}/images/og-image.png`;
const ADDRESS = { '@type': 'PostalAddress', addressLocality: 'Lake Mary', addressRegion: 'FL', addressCountry: 'US' };
const HOURS = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '17:00',
  },
];
const scheduleAction = (path: string) => ({ '@type': 'ScheduleAction', target: { '@type': 'EntryPoint', urlTemplate: url(path) } });

// Homepage only: one @graph with the Organization and the LocalBusiness (its parentOrganization).
// Address is city-level (Lake Mary, FL). No geo: Google wants the exact business point, and there isn't one to give.
// Scheduling goes through potentialAction/ScheduleAction to the free preview page; services are Offers with the Service
// in itemOffered.
export function homeSchema() {
  const svc = [
    { name: 'Local SEO', path: '/local-seo' },
    { name: 'Website Design', path: '/website-design' },
    { name: 'AI Search Optimization', path: '/ai-search' },
  ];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: 'Appleseed',
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/images/appleseed-logo.png`,
        sameAs: SAME_AS,
      },
      {
        '@type': 'LocalBusiness',
        '@id': BUSINESS_ID,
        name: 'Appleseed',
        url: `${SITE_URL}/`,
        image: IMAGE,
        telephone: PHONE,
        founder: { '@type': 'Person', name: 'Johnny Wilson' },
        potentialAction: scheduleAction('/free-preview'),
        parentOrganization: { '@id': ORG_ID },
        address: ADDRESS,
        openingHoursSpecification: HOURS,
        areaServed: ['Lake Mary', ...areas.map((a) => a.city)].map((c) => `${c}, FL`),
        sameAs: SAME_AS,
        hasMap: GBP_MAPS,
        knowsAbout: ['Local SEO', 'Website design', 'AI search optimization', 'Google Business Profile optimization', 'Local business marketing'],
        makesOffer: svc.map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x.name, url: url(x.path) } })),
      },
    ],
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'Appleseed',
    url: SITE_URL,
    publisher: { '@id': ORG_ID },
  };
}

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Johnny Wilson',
    url: url('/about'),
    jobTitle: 'Founder',
    image: `${SITE_URL}/images/johnny-wilson.jpg`,
    worksFor: { '@id': BUSINESS_ID },
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', name: 'Project Management Professional (PMP)', recognizedBy: { '@type': 'Organization', name: 'Project Management Institute' } },
    ],
  };
}

export function pageSchema(type: 'AboutPage' | 'ContactPage' | 'CollectionPage', path: string, key: string) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    url: url(path),
    name: pageSeo[key].focus,
    description: pageSeo[key].description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': BUSINESS_ID },
  };
}

type ServiceSlug = keyof typeof servicePages;

// Service pages: a two-node @graph (the business as ProfessionalService, same details as the homepage, and the
// Service with the business as provider), plus the page's FAQ as its own block.
// Name from the slug unless set here; scheduling link per page (Local SEO's buttons go to the free audit).
const SERVICE_GRAPH: Record<string, { name: string; serviceType: string; schedule: string }> = {
  'local-seo': { name: 'Local SEO', serviceType: 'Local search engine optimization', schedule: '/free-audit' },
  'website-design': { name: 'Website Design', serviceType: 'Website design', schedule: '/free-preview' },
  'ai-search': { name: 'AI Search', serviceType: 'AI search optimization', schedule: '/free-preview' },
};

// The business node used in the service and trade page graphs: the homepage's details, as ProfessionalService.
const businessNode = (schedule: string) => ({
  '@type': ['ProfessionalService'],
  '@id': BUSINESS_ID,
  name: 'Appleseed',
  url: `${SITE_URL}/`,
  telephone: PHONE,
  image: IMAGE,
  potentialAction: scheduleAction(schedule),
  address: ADDRESS,
  openingHoursSpecification: HOURS,
  sameAs: SAME_AS,
});

function serviceGraph(slug: ServiceSlug) {
  const g = SERVICE_GRAPH[slug];
  const u = url(`/${slug}`);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      businessNode(g.schedule),
      {
        '@type': 'Service',
        '@id': `${u}#service`,
        name: g.name,
        serviceType: g.serviceType,
        description: pageSeo[slug].description,
        url: u,
        provider: { '@id': BUSINESS_ID },
        areaServed: { '@type': 'AdministrativeArea', name: 'Lake Mary, Florida' },
      },
    ],
  };
}

// One Service plus its FAQ for each service page.
export function serviceSchemas(slug: ServiceSlug) {
  const s = servicePages[slug];
  const seo = pageSeo[slug];
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: s.faqs.map((f: { q: string; a: string }) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
    })),
  };
  if (SERVICE_GRAPH[slug]) return [serviceGraph(slug), faq];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url(`/${slug}`)}#service`,
      name: seo.focus,
      serviceType: s.name,
      description: seo.description,
      url: url(`/${slug}`),
      provider: { '@id': BUSINESS_ID },
      areaServed: { '@type': 'City', name: 'Lake Mary', containedInPlace: { '@type': 'State', name: 'Florida' } },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: s.faqs.map((f: { q: string; a: string }) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
      })),
    },
  ];
}

// Category signals for posts and projects. The category is one of the three services, and each
// service page is the category's home: the visible tag links there, and the data below says so too.
const CATEGORY_PATHS: Record<string, string> = { 'Local SEO': '/local-seo', 'Web Design': '/website-design', 'AI Search': '/ai-search' };
const categoryPath = (category: string) => CATEGORY_PATHS[category] ?? '/';
// Points at the Service described on that service page (see serviceSchemas).
const categoryRef = (category: string) => ({ '@type': 'Service', '@id': `${url(categoryPath(category))}#service`, name: category });

// Breadcrumb trail, e.g. Home > Local SEO > How Do I Rank My Business Higher on Google Maps?
export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: url(t.path) })),
  };
}

export function projectSchema(p: { title: string; category: string; images: { src: string }[] }, slug: string) {
  const u = url(`/portfolio/${slug}`);
  const img = p.images[0].src;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: `${p.title} ${p.category}`,
      url: u,
      image: img.startsWith('http') ? img : `${SITE_URL}${img}`,
      genre: p.category,
      about: categoryRef(p.category),
      isPartOf: { '@type': 'CollectionPage', '@id': url('/portfolio'), name: 'Marketing Portfolio' },
      creator: { '@id': BUSINESS_ID },
    },
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: p.category, path: categoryPath(p.category) },
      { name: p.title, path: `/portfolio/${slug}` },
    ]),
  ];
}

export function articleSchema(post: { title: string; description: string; author: string; service: string; date?: string }, slug: string) {
  const u = url(`/blog/${slug}`);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      url: u,
      mainEntityOfPage: u,
      image: `${SITE_URL}/images/og-image.png`,
      articleSection: post.service,
      about: categoryRef(post.service),
      isPartOf: { '@type': 'Blog', '@id': url('/blogs'), name: 'Appleseed Blog' },
      ...(post.date ? { datePublished: post.date, dateModified: post.date } : {}),
      author: post.author === 'Johnny Wilson' ? { '@id': PERSON_ID, '@type': 'Person', name: 'Johnny Wilson', url: url('/about') } : { '@type': 'Person', name: post.author },
      publisher: { '@id': ORG_ID },
    },
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: post.service, path: categoryPath(post.service) },
      { name: post.title, path: `/blog/${slug}` },
    ]),
  ];
}

// City pages: a Service offered in that city, plus a breadcrumb.
export function areaSchema(area: { slug: string; city: string; description: string }) {
  const u = url(`/${area.slug}`);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${u}#service`,
      name: `Marketing for ${area.city} businesses`,
      serviceType: ['Local SEO', 'Web Design', 'AI Search'],
      description: area.description,
      url: u,
      provider: { '@id': BUSINESS_ID },
      areaServed: { '@type': 'City', name: area.city, containedInPlace: { '@type': 'State', name: 'Florida' } },
    },
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: `Marketing in ${area.city}, FL`, path: `/${area.slug}` },
    ]),
  ];
}

// Industry pages (/website-design/<trade>): a Service aimed at that trade, part of the web design service,
// plus its FAQs and the Home > Web Design > page trail.
// Trade pages (/website-design/<trade>): a two-node @graph (the business, as on the service pages, and the Product it
// sells: that trade's website), plus the page's FAQ. One product with two offers, the plans in the page's pricing
// section. Each offer's price is the launch fee ("$679+" is a starting price, so it also gets minPrice); the monthly
// plan is a second, per-month price. Images are the trade's four design screenshots.
export function industrySchemas(slug: string) {
  const p = industryPages[slug];
  const seo = pageSeo[p.key];
  const u = url(p.path);
  const num = (v: string) => Number(v.replace(/[^0-9.]/g, ''));
  return [
    {
      '@context': 'https://schema.org',
      '@graph': [
        businessNode('/free-preview'),
        {
          '@type': 'Product',
          '@id': `${u}#product`,
          name: seo.focus,
          description: seo.description,
          url: u,
          image: p.designs.items.map((x: { img: string }) => `${SITE_URL}${x.img}`),
          brand: { '@type': 'Brand', name: 'Appleseed' },
          category: 'Website design',
          audience: { '@type': 'BusinessAudience', name: p.audience ?? `${p.trade} companies` },
          offers: p.pricing.tiers.map((t: { name: string; launch: string; monthly: string; blurb: string }) => {
            const launch = num(t.launch);
            const from = t.launch.includes('+');
            return {
              '@type': 'Offer',
              name: t.name,
              description: t.blurb,
              url: `${u}#pricing`,
              price: launch,
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              priceSpecification: [
                { '@type': 'PriceSpecification', name: 'Launch fee', priceCurrency: 'USD', ...(from ? { minPrice: launch } : { price: launch }) },
                { '@type': 'UnitPriceSpecification', name: 'Monthly plan', priceCurrency: 'USD', price: num(t.monthly), unitCode: 'MON', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } },
              ],
              seller: { '@id': BUSINESS_ID },
            };
          }),
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: p.faqs.map((f: { q: string; a: string }) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
      })),
    },
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Website Design', path: '/website-design' },
      { name: seo.focus, path: p.path },
    ]),
  ];
}
