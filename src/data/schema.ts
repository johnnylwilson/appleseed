// JSON-LD structured data (schema.org). Pages pass these to BaseLayout's `schema` prop,
// which prints them in the <head>. Test any page at https://search.google.com/test/rich-results
import { site, servicePages, areas, industryPages } from './site';
import { pageSeo } from './seo';

export const SITE_URL = 'https://appleseed.agency';
const BUSINESS_ID = `${SITE_URL}/#business`;
const PERSON_ID = `${SITE_URL}/about#johnny-wilson`;

const url = (path: string) => (path === '/' ? SITE_URL : `${SITE_URL}${path}`);

// The business itself. Shown on the home, about, and contact pages, and referenced everywhere else.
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
    image: `${SITE_URL}/images/og-image.jpg`,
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
    // Other official profiles for the business (LinkedIn, Google Business Profile): add them here once they're live.
    sameAs: [],
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'Appleseed',
    url: SITE_URL,
    publisher: { '@id': BUSINESS_ID },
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

// One Service plus its FAQ for each service page.
export function serviceSchemas(slug: ServiceSlug) {
  const s = servicePages[slug];
  const seo = pageSeo[slug];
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
const CATEGORY_PATHS: Record<string, string> = { 'Local SEO': '/local-seo', 'Web Design': '/website-design' };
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
      image: `${SITE_URL}/images/og-image.jpg`,
      articleSection: post.service,
      about: categoryRef(post.service),
      isPartOf: { '@type': 'Blog', '@id': url('/blogs'), name: 'Appleseed Blog' },
      ...(post.date ? { datePublished: post.date, dateModified: post.date } : {}),
      author: post.author === 'Johnny Wilson' ? { '@id': PERSON_ID, '@type': 'Person', name: 'Johnny Wilson', url: url('/about') } : { '@type': 'Person', name: post.author },
      publisher: { '@id': BUSINESS_ID },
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
      serviceType: ['Local SEO', 'Web Design'],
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
export function industrySchemas(slug: string) {
  const p = industryPages[slug];
  const seo = pageSeo[p.key];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url(p.path)}#service`,
      name: seo.focus,
      serviceType: 'Web Design',
      description: seo.description,
      url: url(p.path),
      provider: { '@id': BUSINESS_ID },
      audience: { '@type': 'BusinessAudience', name: p.audience ?? `${p.trade} companies` },
      areaServed: { '@type': 'City', name: 'Lake Mary', containedInPlace: { '@type': 'State', name: 'Florida' } },
      isRelatedTo: { '@type': 'Service', '@id': `${url('/website-design')}#service`, name: 'Website Design' },
      // The two plans on the page, as offers: a launch fee plus a monthly price ("$679+" becomes a minimum price).
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${p.trade} website plans`,
        itemListElement: p.pricing.tiers.map((t: { name: string; launch: string; monthly: string; blurb: string }) => {
          const launch = Number(t.launch.replace(/[^0-9.]/g, ''));
          const from = t.launch.includes('+');
          return {
            '@type': 'Offer',
            name: `${p.trade} website: ${t.name}`,
            description: t.blurb,
            url: url(p.path) + '#pricing',
            priceCurrency: 'USD',
            ...(from ? {} : { price: launch }),
            priceSpecification: [
              { '@type': 'PriceSpecification', name: 'Launch fee', priceCurrency: 'USD', ...(from ? { minPrice: launch } : { price: launch }) },
              { '@type': 'UnitPriceSpecification', name: 'Monthly plan', priceCurrency: 'USD', price: Number(t.monthly.replace(/[^0-9.]/g, '')), unitCode: 'MON', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } },
            ],
            seller: { '@id': BUSINESS_ID },
          };
        }),
      },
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
