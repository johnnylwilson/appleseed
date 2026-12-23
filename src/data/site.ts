// Site-wide facts and page copy. Edit text here; pages pick it up automatically.
export const site = {
  name: 'Appleseed',
  tagline: 'Growth for local businesses',
  description: 'Marketing for local businesses.',
  positioning: 'Appleseed is a Lake Mary marketing agency that builds SEO-optimized websites for local businesses, turning Google searches into calls, bookings, and inquiries.',
  phone: '(407) 529-8737',
  phoneHref: '+14075298737',
  hours: 'Monday to Friday, 9 AM to 5 PM',
  // The same hours, worded a few ways; the GBP section on each page uses one of them so the line isn't identical sitewide
  hoursVariants: ['Monday to Friday, 9 AM to 5 PM', 'Mon to Fri, 9:00 AM to 5:00 PM', 'Monday through Friday, 9AM - 5PM', 'Weekdays, 9 AM to 5 PM', 'Mon through Fri, 9 a.m. to 5 p.m.'],
  city: 'Lake Mary, FL',
  // Where the audit and contact forms send submissions (Formspree emails them to you).
  formEndpoint: 'https://formspree.io/f/mnpdjryd',
  // Template showcase: prospects pick an industry and template there and request a preview through its own form.
  year: 2026,
  // Google Business Profile map. Paste the embed URL here (the src="..." value from Google Maps:
  // Share > Embed a map). Leave empty to show the illustrated placeholder map.
  gbpMapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d223975.18310401108!2d-81.36582449999999!3d28.7012439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2da2e245ca51ec5%3A0x7aeda3c5ed6be842!2sAppleseed!5e0!3m2!1sen!2sus!4v1797559406493!5m2!1sen!2sus',
  linkedin: 'https://www.linkedin.com/company/appleseed-agency/',
};

export const services = [
  { slug: 'local-seo', name: 'Local SEO', short: 'Get found in Google Maps and local search.', icon: 'pin' },
  { slug: 'website-design', name: 'Web Design', short: 'A new website you can see before you pay.', icon: 'layout' },
  { slug: 'ai-search', name: 'AI Search', short: 'Help AI tools describe your business accurately.', icon: 'search' },
];

// Industry pages under /website-design/<slug>. Each shows the four designs set up for that trade, with copy written
// for that trade only. Each design × trade is a live demo on its own subdomain (e.g. around-town-landscaping.appleseed.agency),
// used both for the embedded preview and for "Open full screen".
const fullSite = (industry: string, design: string) => `https://${design}-${industry}.appleseed.agency/`;
// Template numbers and names, in order, for the preview pages and their request forms.
export const designMeta: Record<string, { number: number; name: string }> = {
  'around-town': { number: 1, name: 'Around Town' },
  'open-door': { number: 2, name: 'Open Door' },
  'on-call': { number: 3, name: 'On Call' },
  'close-to-home': { number: 4, name: 'Close to Home' },
};
export const industries = [
  { slug: 'roofing', nav: 'Roofing', icon: 'roof', tile: 'Roofing websites', hero: 'close-to-home' },
  { slug: 'landscaping', nav: 'Landscaping', icon: 'leaf', tile: 'Landscaping websites', hero: 'open-door' },
  { slug: 'hvac', nav: 'HVAC', icon: 'snowflake', tile: 'HVAC websites', hero: 'close-to-home' },
  { slug: 'plumbing', nav: 'Plumbing', icon: 'wrench', tile: 'Plumbing websites', hero: 'around-town' },
  { slug: 'pool', nav: 'Pool', icon: 'pool', tile: 'Pool websites', hero: 'around-town' },
  { slug: 'pest-control', nav: 'Pest control', icon: 'bug', tile: 'Pest control websites', hero: 'open-door' },
  { slug: 'electricians', nav: 'Electricians', icon: 'bolt', tile: 'Electrician websites', hero: 'close-to-home' },
  { slug: 'home-inspectors', nav: 'Home inspectors', icon: 'clipboard', tile: 'Home inspector websites', hero: 'close-to-home' },
  { slug: 'land-surveyors', nav: 'Land surveyors', icon: 'tripod', tile: 'Land surveyor websites', hero: 'close-to-home' },
  { slug: 'septic', nav: 'Septic', icon: 'drop', tile: 'Septic websites', hero: 'on-call' },
  { slug: 'screen-enclosures', nav: 'Screen enclosures', icon: 'grid', tile: 'Screen enclosure websites', hero: 'around-town' },
];
export const industryPages: Record<string, any> = {
  roofing: {
    key: 'roofing-websites',
    gbpHeading: 'Websites for roofers in Lake Mary',
    path: '/website-design/roofing',
    trade: 'Roofing',
    h1: ['Websites for', 'roofing companies'],
    intro: 'Homeowners start searching for a roofer right after a storm or a ceiling stain. I build roofing websites set up to show up in those searches and turn them into calls, and I\'ll send you a free, working preview of yours within a day of your request.',
    edge: {
      title: ['A preview first,', 'and SEO from the start'],
      steps: [
        'Tell me the roofing work you take on and the towns you cover',
        'Open a working version of your roofing site within 24 hours',
        'No deposit and nothing to sign until you want it live',
      ],
    },
    needs: {
      title: ['What\'s included in', 'your roofing website'],
      cards: [
        { icon: 'search', m: 'i-search', t: 'Google ready from day one', d: 'Every page is set up to rank: page titles and descriptions written around what homeowners search, fast load times, and code behind each page that tells Google what you do and which towns you serve.' },
        { icon: 'layers', m: 'i-pages', t: 'A page for each roofing service', d: 'Roof repair, roof replacement and roof inspections each get a page of their own, so a search for one of them lands on the page that answers it.' },
        { icon: 'map', m: 'i-pin', t: 'Pages for the towns you cover', d: 'Service area pages for the cities around your office help you come up when a homeowner searches by town.' },
        { icon: 'star', m: 'i-star', t: 'Proof a homeowner can check', d: 'Your Google reviews and your license number, placed where people decide whether to call.' },
        { icon: 'phone', m: 'i-chat', t: 'Easy to reach from a phone', d: 'Call buttons throughout the page and a short request form, so someone dealing with a leak can reach you in a tap or two.' },
        { icon: 'edit', m: 'i-edit', t: 'Copywriting included', d: 'I research what homeowners search for before they call a roofer, then write every page myself around your services and towns.' },
      ],
    },
    designs: {
      title: ['Four designs,', 'set up for roofers'],
      items: [
        { name: 'Around Town Roofing', template: 'around-town', url: fullSite('roofing', 'around-town'), full: fullSite('roofing', 'around-town'), img: '/images/samples/roofing-around-town.webp', w: 784, h: 4836 },
        { name: 'Open Door Roofing', template: 'open-door', url: fullSite('roofing', 'open-door'), full: fullSite('roofing', 'open-door'), img: '/images/samples/roofing-open-door.webp', w: 784, h: 5166 },
        { name: 'On Call Roofing', template: 'on-call', url: fullSite('roofing', 'on-call'), full: fullSite('roofing', 'on-call'), img: '/images/samples/roofing-on-call.webp', w: 784, h: 5297 },
        { name: 'Close to Home Roofing', template: 'close-to-home', url: fullSite('roofing', 'close-to-home'), full: fullSite('roofing', 'close-to-home'), img: '/images/samples/roofing-close-to-home.webp', w: 784, h: 4863 },
      ],
    },
    pricing: {
      title: ['Pricing for', 'roofing websites'],
      lede: 'Roofers get the same two plans as every Appleseed client. A template site uses one of the designs above, and a custom site fits a larger roofing operation.',
      tiers: [
        { name: 'Template site', launch: '$279', blurb: 'One of the four roofing designs, with your logo, colors, services and towns.' },
        { name: 'Custom site', launch: '$679+', blurb: 'A design made around your brand, with room for every roofing service, office and town you cover.' },
      ],
    },
    designer: {
      title: 'Who builds your roofing website',
      text: 'I\'m Johnny Wilson, a web designer based in Lake Mary. I design, write and build each roofing site myself, and after launch I\'m the one to call when something needs to change, whether that\'s a single edit or monthly management.',
      facts: [{ n: '100%', d: 'of new sites landed on page one' }, { n: '200+', d: 'sites built or upgraded' }, { n: '7+', d: 'years of experience' }],
    },
    faqTitle: 'Questions roofers ask about their website',
    faqLede: ['Have a question about your own roofing business? Call', 'and I\'ll talk it through with you.'],
    faqs: [
      { q: 'Can the site show my roofing license number?', a: 'Yes. Your license number goes in the footer of every page. Homeowners often check it before they call, so it can also sit near your reviews.' },
      { q: 'Will you write the pages about roof repair, replacement and inspections?', a: 'Yes. I write each service page from what you tell me about how you work, the materials you install and the towns you cover. You read everything before launch, and I change anything that doesn\'t sound like you.' },
      { q: 'How long until my roofing site shows up on Google?', a: 'Google usually finds a new site within days. Moving up for competitive roofing searches takes longer and depends on the competition in your area, your reviews and your Google Business Profile. If you choose monthly management, new content and SEO updates keep the site gaining ground after launch.' },
      { q: 'I offer more than three roofing services. Which plan fits?', a: 'The template site covers up to three services, three service areas and two offices. If you also handle gutters, commercial roofs or tile and metal installs as separate services, a custom site gives each one its own page. You can compare both on my <a href="/website-design">web design</a> page.' },
      { q: 'How do my Google reviews get on the site?', a: 'I add reviews from your Google Business Profile, showing the reviewer\'s name, star rating and what they wrote.' },
      { q: 'Will a new website get my roofing company into the map results?', a: 'The website helps, but the map results lean mostly on your Google Business Profile, your reviews and how close the searcher is. The site backs that up with clear service and town pages, and turns the people who find you into calls.' },
    ],
    finalTitle: 'Want to see your roofing website first?',
    finalText: 'Pick one of the four designs or ask for a custom one, and I\'ll send you a link to a working version of your site. You decide after you\'ve clicked through it.',
  },
  landscaping: {
    key: 'landscaping-websites',
    gbpHeading: 'Websites for landscapers in Lake Mary',
    path: '/website-design/landscaping',
    trade: 'Landscaping',
    h1: ['Websites for', 'landscaping companies'],
    intro: 'People search for yard help as soon as the lawn or beds start to slip. I build landscaping websites designed to rank for those searches, and you can click through a free preview of yours within 24 hours.',
    edge: {
      title: ['See it working,', 'then get found on Google'],
      steps: [
        'Send me your yard services and the neighborhoods you work in',
        'Click through your working landscaping site by tomorrow',
        'Pay to launch only if you want it',
      ],
    },
    needs: {
      title: ['Everything your', 'landscaping site comes with'],
      cards: [
        { icon: 'search', m: 'i-search', t: 'Ready for Google at launch', d: 'Each page targets the searches people type for yard work, with keyword-focused titles and descriptions, quick load times and behind-the-scenes code that spells out your services, service area and offices.' },
        { icon: 'layers', m: 'i-pages', t: 'Each service on its own page', d: 'Lawn care and mowing, landscape design and irrigation repair are separate searches, so each one gets a page written for the people looking for it.' },
        { icon: 'map', m: 'i-pin', t: 'The neighborhoods on your route', d: 'A page for each town you work in helps you show up when someone searches for yard help close to home.' },
        { icon: 'star', m: 'i-star', t: 'Reviews where they count', d: 'Your Google reviews sit on the pages where someone decides whether to ask for a quote, so they see what your customers say before they reach out.' },
        { icon: 'phone', m: 'i-chat', t: 'A quick way to ask for a quote', d: 'A short form for the property address and what they want done, with a call button close by for anyone who would rather talk.' },
        { icon: 'edit', m: 'i-edit', t: 'Pages written for you', d: 'You won\'t have to write a word. I research the searches people use to find yard help, then write each page around the services you offer and the neighborhoods you cover.' },
      ],
    },
    designs: {
      title: ['Four designs,', 'set up for landscapers'],
      items: [
        { name: 'Around Town Landscaping', template: 'around-town', url: fullSite('landscaping', 'around-town'), full: fullSite('landscaping', 'around-town'), img: '/images/samples/landscaping-around-town.webp', w: 784, h: 4869 },
        { name: 'Open Door Landscaping', template: 'open-door', url: fullSite('landscaping', 'open-door'), full: fullSite('landscaping', 'open-door'), img: '/images/samples/landscaping-open-door.webp', w: 784, h: 5209 },
        { name: 'On Call Landscaping', template: 'on-call', url: fullSite('landscaping', 'on-call'), full: fullSite('landscaping', 'on-call'), img: '/images/samples/landscaping-on-call.webp', w: 784, h: 5313 },
        { name: 'Close to Home Landscaping', template: 'close-to-home', url: fullSite('landscaping', 'close-to-home'), full: fullSite('landscaping', 'close-to-home'), img: '/images/samples/landscaping-close-to-home.webp', w: 784, h: 4832 },
      ],
    },
    pricing: {
      title: ['Pricing for', 'landscaping websites'],
      lede: 'Landscapers choose between the same two plans I offer everyone. Start from one of the four designs above, or go custom if your company runs a long list of services or several crews.',
      tiers: [
        { name: 'Template site', launch: '$279', blurb: 'Your pick of the four landscaping designs, filled in with your brand, services and neighborhoods.' },
        { name: 'Custom site', launch: '$679+', blurb: 'An original design for your landscaping brand, with a page for every service and town you want listed.' },
      ],
    },
    designer: {
      title: 'Who builds your landscaping website',
      text: 'My name is Johnny Wilson, and I run Appleseed from Lake Mary. Your landscaping site is designed, written and launched by me, and if you want it looked after each month, I handle that too. You deal with one person from the first preview on.',
      facts: [{ n: '100%', d: 'of new sites ranked on Google page one' }, { n: '200+', d: 'websites built or improved' }, { n: '7+', d: 'years doing this work' }],
    },
    faqTitle: 'Questions landscapers ask about their website',
    faqLede: ['Want to talk through your landscaping business? Call', 'and we can go over it together.'],
    faqs: [
      { q: 'Will my site come up for searches like "lawn care near me"?', a: 'Near me searches lean heavily on your Google Business Profile and where the searcher is. Your site backs that up with a page for each service and town, plus code that lists your address and service area, so Google can connect your business to those searches.' },
      { q: 'I offer lawn care, design, irrigation and more. Which plan fits?', a: 'A template site fits most crews: up to three services, a few towns and a couple of offices. Sod installation, tree trimming or hardscaping offered on top of that fit better on a custom build, where every one of them can have its own page. The <a href="/website-design">website design</a> page lays out what each option costs.' },
      { q: 'Will you write about my services, or do I have to?', a: 'I write it. You tell me how you work, which grasses and plants you deal with and where your crews go, and I turn that into the pages. You review all of it before the site goes live.' },
      { q: 'Can the site take requests for quotes?', a: 'Yes. The request form asks for the address and what the customer needs, and each request goes straight to your inbox with spam filtered out.' },
      { q: 'Can I change my services when the season changes?', a: 'Yes. Send me the service, hours or seasonal note you want changed, and I\'ll tell you what\'s involved before anything is updated.' },
      { q: 'Does my website affect where I show up on Google Maps?', a: 'It plays a part, but the map pack leans hardest on three things: the Google profile for your business, how many good reviews you have, and where the person searching is standing. A clear website with service and town pages supports that profile and gives people a reason to call once they find you.' },
    ],
    finalTitle: 'Ready to click through your landscaping site?',
    finalText: 'Choose a design or ask for something custom, and within 24 hours your own landscaping site will be ready to open and explore. Decide once you have seen it.',
  },
  hvac: {
    key: 'hvac-websites',
    gbpHeading: 'Websites for HVAC contractors in Lake Mary',
    path: '/website-design/hvac',
    trade: 'HVAC',
    tradeLower: 'HVAC',
    h1: ['Websites for', 'HVAC companies'],
    intro: 'When the AC quits in July, homeowners search for help close by. I design HVAC websites to appear for those searches and make booking a visit easy, and your free preview can be ready to click through by tomorrow.',
    edge: {
      title: ['A free look first,', 'with SEO underneath'],
      steps: [
        'Tell me the heating and cooling work you do and the towns your techs cover',
        'Get a link to your working HVAC site within 24 hours',
        'Click through it, then decide if you want it live',
      ],
    },
    needs: {
      title: ['What comes with', 'your HVAC website'],
      cards: [
        { icon: 'search', m: 'i-search', t: 'Built for Google', d: 'Page titles match the cooling and heating searches people type, pages load fast on a phone, and the code behind the site tells Google your services, offices and the towns you cover.' },
        { icon: 'layers', m: 'i-pages', t: 'One page per service', d: 'AC repair, new system installs and seasonal tune-ups each get a dedicated page, so a homeowner searching for any of those reaches the page about it.' },
        { icon: 'map', m: 'i-pin', t: 'Town pages for your area', d: 'A page for each town near your office gives you a better shot at the searches homeowners make with a city name in them.' },
        { icon: 'star', m: 'i-star', t: 'Reviews and license number', d: 'Your Google reviews and state license number appear on the pages where homeowners weigh whether to call you or the next company.' },
        { icon: 'phone', m: 'i-chat', t: 'Calls in one tap', d: 'Tap-to-call buttons and a short service request form, so a homeowner sitting in a warm house can reach you quickly.' },
        { icon: 'edit', m: 'i-edit', t: 'Every page written for HVAC', d: 'Before writing, I look into what homeowners search when their system acts up, then write every page around your services and service area.' },
      ],
    },
    designs: {
      title: ['Four designs,', 'ready for HVAC'],
      items: [
        { name: 'Around Town Air', template: 'around-town', url: fullSite('hvac', 'around-town'), full: fullSite('hvac', 'around-town'), img: '/images/samples/hvac-around-town.webp', w: 784, h: 4653 },
        { name: 'Open Door Air', template: 'open-door', url: fullSite('hvac', 'open-door'), full: fullSite('hvac', 'open-door'), img: '/images/samples/hvac-open-door.webp', w: 784, h: 5038 },
        { name: 'On Call Air', template: 'on-call', url: fullSite('hvac', 'on-call'), full: fullSite('hvac', 'on-call'), img: '/images/samples/hvac-on-call.webp', w: 784, h: 5136 },
        { name: 'Close to Home Air', template: 'close-to-home', url: fullSite('hvac', 'close-to-home'), full: fullSite('hvac', 'close-to-home'), img: '/images/samples/hvac-close-to-home.webp', w: 784, h: 4702 },
      ],
    },
    pricing: {
      title: ['HVAC website', 'pricing'],
      lede: 'HVAC companies pick from the same two plans every Appleseed client has. Templates are built on one of the designs shown on this page, and a custom site suits a shop with more services, offices or towns to cover.',
      tiers: [
        { name: 'Template site', launch: '$279', blurb: 'Any of the four HVAC designs, set up with your branding, services and service area.' },
        { name: 'Custom site', launch: '$679+', blurb: 'A one-off design for your HVAC brand, with pages for every service and office you run.' },
      ],
    },
    designer: {
      title: 'The person behind your HVAC site',
      text: 'I\'m Johnny Wilson, and Appleseed is my web design business in Lake Mary. I build, write and launch your HVAC site on my own, and any changes after it goes live come from me as well, either as needed or through monthly management.',
      facts: [{ n: '100%', d: 'of my new sites hit page one of Google' }, { n: '200+', d: 'websites designed or rebuilt' }, { n: '7+', d: 'years in web design' }],
    },
    faqTitle: 'HVAC website questions',
    faqLede: ['Want to talk about your HVAC business first? Call', 'and I\'m happy to go over it.'],
    faqs: [
      { q: 'Can the site show my state HVAC license?', a: 'Yes. Your license number sits in the footer on every page, and it can also go near your reviews, since many homeowners look for it before they book.' },
      { q: 'Do you write the pages for AC repair, installation and maintenance?', a: 'Yes. I write them from what you tell me about the systems you service, the equipment you put in and where your techs work. You review every page before launch, and I adjust anything that doesn\'t fit how you talk to customers.' },
      { q: 'Can I list heating services along with cooling?', a: 'Yes. A template site holds three services, three towns and a pair of offices. Heat pumps, ductwork or indoor air quality as separate pages would call for a custom site, where each one can have its own. Both plans, with prices, are listed under my <a href="/website-design">web design</a> service.' },
      { q: 'How soon will Google show my HVAC site?', a: 'Google tends to find a new site within a few days. Ranking for busy searches like AC repair in your town takes longer and depends on how crowded your market is, the reviews you collect and how complete your Business Profile is. With monthly management, new content and SEO updates are added each month to keep building.' },
      { q: 'Can customers request service from the website?', a: 'Yes. A short form asks for their name, phone, ZIP code and what\'s going on with the system. Requests land directly in your email, with spam screened out.' },
      { q: 'Does the website affect my spot in Google Maps?', a: 'Some. Google sorts the map results mainly by three things: the Business Profile you keep up, the reviews you\'ve earned and the distance between you and the person searching. Your site adds weight with separate service and town pages, then gives the people who land on it a quick way to call.' },
    ],
    finalTitle: 'See your HVAC website before you decide',
    finalText: 'Pick a design from above, or describe a custom look, and I\'ll send a link to your working HVAC site within a day. Click around, then decide if you want it live.',
  },
  plumbing: {
    key: 'plumbing-websites',
    gbpHeading: 'Websites for plumbers in Lake Mary',
    path: '/website-design/plumbing',
    trade: 'Plumbing',
    h1: ['Websites for', 'plumbing companies'],
    intro: 'A burst pipe or a backed-up drain sends people straight to Google looking for a plumber nearby. I build plumbing websites set up to appear in those searches and make calling you effortless, and you can see a free, working version of yours within a day.',
    edge: {
      title: ['Free to see,', 'built for search'],
      steps: [
        'Share your plumbing services and the towns your crew reaches',
        'Get a link to a working plumbing site within a day',
        'Look it over for free and publish only if it fits',
      ],
    },
    needs: {
      title: ['Inside your', 'plumbing website'],
      cards: [
        { icon: 'search', m: 'i-search', t: 'Search ready at launch', d: 'Page titles and descriptions target the plumbing searches people make, pages load quickly on any phone, and the site\'s code spells out your services, offices and service area for Google.' },
        { icon: 'layers', m: 'i-pages', t: 'Separate service pages', d: 'Drain cleaning, leak repair and water heater work are different searches, so each has its own page written for the homeowner looking for that fix.' },
        { icon: 'map', m: 'i-pin', t: 'Pages for nearby towns', d: 'Each town around your office gets a page, which helps when someone searches for a plumber by city name.' },
        { icon: 'star', m: 'i-star', t: 'Reviews people can read', d: 'Your Google reviews appear beside the places where a homeowner decides to call, so they can see what earlier customers said first.' },
        { icon: 'phone', m: 'i-chat', t: 'Fast to call or book', d: 'A call button stays within reach and the request form is short, so someone with water on the floor can contact you without hunting.' },
        { icon: 'edit', m: 'i-edit', t: 'Every word written for you', d: 'I study what people search when a drain clogs or a pipe leaks, then write each page around your services and the towns your crew covers.' },
      ],
    },
    designs: {
      title: ['Four designs,', 'built for plumbers'],
      items: [
        { name: 'Around Town Plumbing', template: 'around-town', url: fullSite('plumbing', 'around-town'), full: fullSite('plumbing', 'around-town'), img: '/images/samples/plumbing-around-town.webp', w: 784, h: 4785 },
        { name: 'Open Door Plumbing', template: 'open-door', url: fullSite('plumbing', 'open-door'), full: fullSite('plumbing', 'open-door'), img: '/images/samples/plumbing-open-door.webp', w: 784, h: 5119 },
        { name: 'On Call Plumbing', template: 'on-call', url: fullSite('plumbing', 'on-call'), full: fullSite('plumbing', 'on-call'), img: '/images/samples/plumbing-on-call.webp', w: 784, h: 5301 },
        { name: 'Close to Home Plumbing', template: 'close-to-home', url: fullSite('plumbing', 'close-to-home'), full: fullSite('plumbing', 'close-to-home'), img: '/images/samples/plumbing-close-to-home.webp', w: 784, h: 4826 },
      ],
    },
    pricing: {
      title: ['What a plumbing', 'website costs'],
      lede: 'Plumbers choose between the two plans I offer every business. The template plan uses a design from this page, while the custom plan fits a company with a longer service list or more locations.',
      tiers: [
        { name: 'Template site', launch: '$279', blurb: 'One of the four plumbing designs, finished in your colors with your logo, services and towns.' },
        { name: 'Custom site', launch: '$679+', blurb: 'A design created for your plumbing company alone, sized for each service and location you have.' },
      ],
    },
    designer: {
      title: 'Who you work with',
      text: 'My name is Johnny Wilson. I design, write and build every plumbing site at Appleseed myself from my office in Lake Mary. Once it\'s live, I\'m here for changes or monthly management if you want them, so there\'s never a handoff to someone new.',
      facts: [{ n: '100%', d: 'of the new sites I launched hit page one' }, { n: '200+', d: 'sites launched or overhauled' }, { n: '7+', d: 'years building websites' }],
    },
    faqTitle: 'What plumbers ask me',
    faqLede: ['Have a question about your plumbing company? Call', 'to talk it over with me.'],
    faqs: [
      { q: 'Can my site come up for "plumber near me" searches?', a: 'Those searches depend a great deal on the Google listing for your business and on where the person searching happens to be. Your site adds support through a dedicated page per service and per town, along with structured data naming your address and coverage area, which helps Google connect your company with nearby searches.' },
      { q: 'Do I need to write about drain cleaning and water heaters myself?', a: 'No. I write those pages using what you tell me about the jobs you take, the equipment you install and where you send plumbers. You read it all before launch and tell me what to change.' },
      { q: 'What if I offer more than three plumbing services?', a: 'The template plan covers a maximum of three services and three service areas, across one or two offices. If repiping, sewer lines or water filtration should have pages of their own as well, the custom site has space for all of them. Pricing for both is listed with my <a href="/website-design">web design service</a>.' },
      { q: 'Can people book a plumber from the site?', a: 'They can send a request. The form asks for their contact details, ZIP code and what\'s wrong, and it lands in your inbox with spam removed. Your number stays a tap away for anyone who would rather call.' },
      { q: 'Will the site work on a phone?', a: 'Yes. Every page is built for small screens first, since many people look for a plumber on their phone, often in a hurry. The call button and request form are easy to reach with a thumb.' },
      { q: 'Is a new website enough to get into the map results?', a: 'On its own, no. The map pack weighs your Google Business Profile, your review count and rating, and how near the searcher is. A website with dedicated service and town pages strengthens that profile and makes it easy for visitors to reach you.' },
    ],
    finalTitle: 'Ready to see your plumbing site?',
    finalText: 'Pick a design or request a custom version. Within 24 hours I\'ll email you a working copy of your plumbing website to look over, then you choose whether to launch.',
  },
  pool: {
    key: 'pool-websites',
    gbpHeading: 'Websites for pool service companies in Lake Mary',
    path: '/website-design/pool',
    trade: 'Pool',
    h1: ['Websites for', 'pool companies'],
    intro: 'Pool owners go looking for help when the water turns cloudy, the pump starts grinding or they\'re tired of skimming every weekend. I build pool company websites aimed at those searches, and a free version of yours will be ready to explore within 24 hours.',
    edge: {
      title: ['See it first,', 'with search in mind'],
      steps: [
        'List your pool services and the neighborhoods on your routes',
        'Your working pool site is ready to explore the next day',
        'Keep it and launch, or walk away at no cost',
      ],
    },
    needs: {
      title: ['What your pool', 'website includes'],
      cards: [
        { icon: 'search', m: 'i-search', t: 'Set up for search', d: 'Each page is written around what people type when they need pool help, with keyword-focused titles, quick load times and code Google reads that lists your services, offices and route towns.' },
        { icon: 'layers', m: 'i-pages', t: 'Service pages that stand alone', d: 'Weekly pool cleaning, equipment repair and green-to-clean are separate needs, and every one of them has its own page aimed at the people searching for it.' },
        { icon: 'map', m: 'i-pin', t: 'Every town on your route', d: 'Pages for the towns your technicians visit help you appear when someone searches for pool service in their city.' },
        { icon: 'star', m: 'i-star', t: 'Reviews up front', d: 'Your Google reviews show on the pages where pool owners compare companies, so your customers\' words are right there when they decide.' },
        { icon: 'phone', m: 'i-chat', t: 'Requests from any phone', d: 'A short form asks about the pool and what it needs, and a call button sits beside it for owners who would rather talk.' },
        { icon: 'edit', m: 'i-edit', t: 'Copy handled for you', d: 'I look up how pool owners search for cleaning and repairs, then write each of your pages to match your services and the areas your technicians reach.' },
      ],
    },
    designs: {
      title: ['Four designs,', 'made for pool pros'],
      items: [
        { name: 'Around Town Pools', template: 'around-town', url: fullSite('pools', 'around-town'), full: fullSite('pools', 'around-town'), img: '/images/samples/pool-around-town.webp', w: 784, h: 4845 },
        { name: 'Open Door Pools', template: 'open-door', url: fullSite('pools', 'open-door'), full: fullSite('pools', 'open-door'), img: '/images/samples/pool-open-door.webp', w: 784, h: 5184 },
        { name: 'On Call Pools', template: 'on-call', url: fullSite('pools', 'on-call'), full: fullSite('pools', 'on-call'), img: '/images/samples/pool-on-call.webp', w: 784, h: 5353 },
        { name: 'Close to Home Pools', template: 'close-to-home', url: fullSite('pools', 'close-to-home'), full: fullSite('pools', 'close-to-home'), img: '/images/samples/pool-close-to-home.webp', w: 784, h: 4890 },
      ],
    },
    pricing: {
      title: ['Pricing for', 'pool company websites'],
      lede: 'Pool companies can pick either of my two plans. Go with a template built from one of the designs above, or choose a custom site if you run many services or several offices.',
      tiers: [
        { name: 'Template site', launch: '$279', blurb: 'Choose one of the four pool designs, set up with your brand, services and route towns.' },
        { name: 'Custom site', launch: '$679+', blurb: 'A design drawn up for your pool company, sized for every service, office and town you list.' },
      ],
    },
    designer: {
      eyebrow: 'About Johnny',
      title: 'Meet your pool site designer',
      text: 'I\'m Johnny Wilson, the owner of Appleseed in Lake Mary. From the first preview through launch, and any updates you hire me for after, I\'m the person working on your pool company\'s site, so questions come straight to me.',
      facts: [{ n: '100%', d: 'of new sites placed on page one' }, { n: '200+', d: 'sites created or refreshed' }, { n: '7+', d: 'years in this field' }],
    },
    faqTitle: 'Pool company website FAQs',
    faqLede: ['Thinking it over for your pool business? Call', 'and let\'s work through it.'],
    faqs: [
      { q: 'Can the site explain my weekly service routes?', a: 'Yes. Your service area pages name the towns your technicians visit, and the homepage lists your offices. If you only take on new customers in certain neighborhoods, I can note that so owners know before they ask.' },
      { q: 'Who writes the cleaning and repair pages?', a: 'I will. You tell me how your visits work, what equipment you repair and which towns you cover, and I write the pages from there. You get to read and approve each one before the site launches.' },
      { q: 'I also resurface pools and service heaters. Which plan fits?', a: 'On the template site there\'s space for three services, three towns and up to two offices. Resurfacing, heater service, leak detection or new construction offered as extra services would each get a page on a custom site. My <a href="/website-design">website design service</a> shows the two plans side by side.' },
      { q: 'How long until people find my pool company on Google?', a: 'Google normally picks up a new site within days. Climbing for competitive pool searches takes more time and depends on nearby competitors, your reviews and your Business Profile. Monthly management, if you add it, keeps posts and SEO updates coming after launch.' },
      { q: 'Can pool owners ask for a quote online?', a: 'Yes. The request form asks what the pool needs and whether it\'s screened, and each request is emailed to you with junk submissions filtered out.' },
      { q: 'Does my website help me show up in Google Maps?', a: 'It helps, but Maps placement comes down mostly to the strength of your Business Profile, your star rating and how far the searcher is from you. Strong service and town pages back up that profile, and a clear call button helps the people who find you get in touch.' },
    ],
    finalTitle: 'Want to look at your pool site first?',
    finalText: 'Tell me which design you like, or that you\'d rather go custom, and your pool company\'s working website will be ready to explore within a day. Make the call once you\'ve seen it.',
  },
  'pest-control': {
    key: 'pest-control-websites',
    gbpHeading: 'Websites for pest control companies in Lake Mary',
    path: '/website-design/pest-control',
    trade: 'Pest control',
    h1: ['Websites for', 'pest control companies'],
    intro: 'Ants in the pantry or termite wings on a windowsill send homeowners straight to Google. My pest control websites are built so your company turns up in those results, and you can explore a free preview of your own site within 24 hours.',
    edge: {
      title: ['Free to try,', 'SEO on every page'],
      steps: [
        'Tell me the pests you treat and the towns in your territory',
        'A working pest control site is waiting for you the next day',
        'Explore it free, and the launch fee comes in only if you publish',
      ],
    },
    needs: {
      title: ['Built into your', 'pest control website'],
      cards: [
        { icon: 'search', m: 'i-search', t: 'Search-ready pages', d: 'Every title and description matches the words people search with once pests show up, the pages load quickly, and the code Google reads spells out what you treat, where your offices are and which towns you serve.' },
        { icon: 'layers', m: 'i-pages', t: 'A page per pest problem', d: 'Someone hunting for termite help and someone tired of mosquitoes are running different searches, so general pest control, termites and mosquitoes each get their own page.' },
        { icon: 'map', m: 'i-pin', t: 'Your treatment area', d: 'Each community you service gets its own page, which gives Google a clear signal about where you work.' },
        { icon: 'star', m: 'i-star', t: 'License and reviews in view', d: 'Your Google reviews and license number sit where homeowners compare companies, so they can see who they\'re inviting into the house.' },
        { icon: 'phone', m: 'i-chat', t: 'Quick inspection requests', d: 'A short form asks what they\'re seeing and where, and a call button stays nearby for people who prefer to explain it out loud.' },
        { icon: 'edit', m: 'i-edit', t: 'Copy written for pest control', d: 'I study how homeowners describe ants, roaches and termites when they search, then shape each page around your treatments and the towns your trucks visit.' },
      ],
    },
    designs: {
      title: ['Pest control designs', 'to choose from'],
      items: [
        { name: 'Around Town Pest Control', template: 'around-town', url: fullSite('pest-control', 'around-town'), full: fullSite('pest-control', 'around-town'), img: '/images/samples/pest-control-around-town.webp', w: 784, h: 4958 },
        { name: 'Open Door Pest Control', template: 'open-door', url: fullSite('pest-control', 'open-door'), full: fullSite('pest-control', 'open-door'), img: '/images/samples/pest-control-open-door.webp', w: 784, h: 5266 },
        { name: 'On Call Pest Control', template: 'on-call', url: fullSite('pest-control', 'on-call'), full: fullSite('pest-control', 'on-call'), img: '/images/samples/pest-control-on-call.webp', w: 784, h: 5487 },
        { name: 'Close to Home Pest Control', template: 'close-to-home', url: fullSite('pest-control', 'close-to-home'), full: fullSite('pest-control', 'close-to-home'), img: '/images/samples/pest-control-close-to-home.webp', w: 784, h: 4940 },
      ],
    },
    pricing: {
      title: ['Plans for', 'pest control websites'],
      lede: 'There are two plans for pest control companies. Start with a ready-made design, or ask for a custom site once you cover many towns or run several branches.',
      tiers: [
        { name: 'Template site', launch: '$279', blurb: 'Your choice of the four pest control designs, filled in with your name, colors, treatments and towns.' },
        { name: 'Custom site', launch: '$679+', blurb: 'A design drawn from scratch for your pest control brand, with room for every treatment and branch.' },
      ],
    },
    designer: {
      eyebrow: 'About me',
      title: 'Your designer from day one',
      text: 'Appleseed is a one-person studio in Lake Mary, and that person is me, Johnny Wilson. I plan, write and build your pest control site, and if you hire me for updates after launch, I\'m still the one making them.',
      facts: [{ n: '100%', d: 'of my new sites made page one' }, { n: '200+', d: 'sites I have built or improved' }, { n: '7+', d: 'years of building sites' }],
    },
    faqTitle: 'What pest control owners ask',
    faqLede: ['Curious how this would work for pest control? Call', 'so we can go through it.'],
    faqs: [
      { q: 'Can each pest I treat have its own page?', a: 'On a template site, three services get full pages, so most companies pick their busiest treatments, such as general pest control, termites and mosquitoes. Rodents, bed bugs or lawn pests as additional pages fit on a custom build. As the <a href="/website-design">web designer</a> on your project, I can help you pick the right one.' },
      { q: 'Should my license number be on the site?', a: 'Homeowners often check it before letting a technician inside, so I add it to the footer sitewide. Send it with your other details and it appears exactly as you give it.' },
      { q: 'Who writes the pages about termites and mosquitoes?', a: 'I do. I base them on how you inspect, what you treat and the towns on your schedule, and you read each page before anything is published.' },
      { q: 'How long until my pest control site appears on Google?', a: 'New sites are usually crawled within a few days. Moving up for crowded searches like termite treatment takes longer, and it hinges on local competitors, your review count and how complete your listing is. If you choose monthly management, posts and SEO work keep going up each month in the meantime.' },
      { q: 'Can the site book inspections?', a: 'It collects requests. Homeowners note their address and what they\'ve spotted, the details reach your email with spam stripped out, and you confirm the visit.' },
      { q: 'Do I need a website if I already show up in Maps?', a: 'The map listing gets the first glance, and the website is where people go next to decide. Clear pages for each treatment and town support your profile in Maps, and they give a homeowner who clicks through enough detail to choose you.' },
    ],
    finalTitle: 'Curious how your pest control site would look?',
    finalText: 'Pick any of the four designs, or request something custom, and a working version of your pest control website will be in your inbox within a day. Decide after you\'ve explored it.',
  },
  electricians: {
    key: 'electricians-websites',
    gbpHeading: 'Websites for electricians in Lake Mary',
    path: '/website-design/electricians',
    trade: 'Electrical',
    h1: ['Websites for', 'electricians'],
    intro: 'A breaker that won\'t reset or a panel upgrade for a new EV charger starts with a search for a local electrician. I design electrical contractor websites to appear in those results, and I can have a free, clickable version of yours ready within 24 hours.',
    edge: {
      title: ['Free to click through,', 'SEO baked in'],
      steps: [
        'Tell me the electrical work you do and the cities your vans reach',
        'Your link opens a working electrical site a day later',
        'Click around for free, then decide if it\'s the one',
      ],
    },
    needs: {
      title: ['Inside an', 'electrician website'],
      cards: [
        { icon: 'search', m: 'i-search', t: 'Search-first setup', d: 'Titles and descriptions follow the words people use for electrical problems, pages stay quick on mobile, and the code underneath tells Google which services you offer and where.' },
        { icon: 'layers', m: 'i-pages', t: 'Repair, lighting, panels', d: 'Electrical repair, lighting installation and panel upgrades are searched separately, so each one has a page that speaks to that job.' },
        { icon: 'map', m: 'i-pin', t: 'Cities you work in', d: 'Separate pages for the cities near your shop help when a homeowner adds a town name to an electrician search.' },
        { icon: 'star', m: 'i-star', t: 'License number on show', d: 'The site has a spot for your electrical contractor license number, plus your Google reviews, placed where homeowners decide who to hire.' },
        { icon: 'phone', m: 'i-chat', t: 'Easy service requests', d: 'A short request form and a visible call button let someone with a dead outlet reach you without scrolling around.' },
        { icon: 'edit', m: 'i-edit', t: 'Written around your trade', d: 'Before writing, I look at how homeowners phrase electrical questions, and each page is shaped around the work you do and the cities you cover.' },
      ],
    },
    designs: {
      title: ['Electrician designs', 'ready to preview'],
      items: [
        { name: 'Around Town Electric', template: 'around-town', url: fullSite('electricians', 'around-town'), full: fullSite('electricians', 'around-town'), img: '/images/samples/electricians-around-town.webp', w: 784, h: 4649 },
        { name: 'Open Door Electric', template: 'open-door', url: fullSite('electricians', 'open-door'), full: fullSite('electricians', 'open-door'), img: '/images/samples/electricians-open-door.webp', w: 784, h: 5140 },
        { name: 'On Call Electric', template: 'on-call', url: fullSite('electricians', 'on-call'), full: fullSite('electricians', 'on-call'), img: '/images/samples/electricians-on-call.webp', w: 784, h: 5234 },
        { name: 'Close to Home Electric', template: 'close-to-home', url: fullSite('electricians', 'close-to-home'), full: fullSite('electricians', 'close-to-home'), img: '/images/samples/electricians-close-to-home.webp', w: 784, h: 4733 },
      ],
    },
    pricing: {
      title: ['Electrician', 'website plans'],
      lede: 'Electricians choose from the same pair of plans I offer every client: a ready design from this page, or a custom build for companies that handle commercial work or run more than two offices.',
      tiers: [
        { name: 'Template site', launch: '$279', blurb: 'One of the four electrician designs, carrying your logo, colors, services and cities.' },
        { name: 'Custom site', launch: '$679+', blurb: 'A design built for your electrical company alone, with pages for every service, office and city.' },
      ],
    },
    designer: {
      title: 'Built by Johnny Wilson',
      text: 'I\'m Johnny Wilson. Working out of Lake Mary, I design and write each electrician site myself and launch it. If you want changes later or monthly management, I make those too, so the person you called on day one is still the one you reach later.',
      facts: [{ n: '100%', d: 'of my new sites reached page one' }, { n: '200+', d: 'sites designed or refreshed' }, { n: '7+', d: 'years designing websites' }],
    },
    faqTitle: 'Questions electricians ask me',
    faqLede: ['Want a quick answer about your electrical company? Call', 'if that is easier than email.'],
    faqs: [
      { q: 'Where does my electrical license number go?', a: 'You\'ll see it at the bottom of each page, and it can sit beside your reviews too. I use the number exactly as you send it, so homeowners who want to check it can.' },
      { q: 'Will you write the panel upgrade and lighting pages?', a: 'Yes. Tell me which panels you install, what lighting work you like and which cities you cover, and those details become the pages. Nothing goes live until you\'ve read it.' },
      { q: 'I also install EV chargers and generators. Which plan works?', a: 'A template site covers your top three services, up to three nearby cities and one or two offices. EV charger installation, generators or surge protection as further pages belong on a custom site. You can compare the two under <a href="/website-design#pricing">website design pricing</a>.' },
      { q: 'How fast will people find my site on Google?', a: 'Google usually indexes a new site in a matter of days. Ranking for competitive searches like electrician near me takes months, and it depends on local rivals, your reviews and how well your Business Profile is kept. Optional monthly management keeps adding to the site along the way.' },
      { q: 'Can homeowners send me details about the job?', a: 'Yes. The request form has room for what\'s happening, which rooms are affected and a good time to reach them, and each request comes to your email with spam filtered.' },
      { q: 'Will a new site get me into the map results?', a: 'It helps, but map rankings depend mostly on your Business Profile, how well you\'re reviewed and where the searcher is standing. Service and city pages back that profile up, and a visible call button turns a visit into a conversation.' },
    ],
    finalTitle: 'Want to try your electrician site?',
    finalText: 'Send me your pick of the four designs, or a request for something custom. Within 24 hours you\'ll have a working electrician website to click through, and you decide after that.',
  },
  'home-inspectors': {
    key: 'home-inspectors-websites',
    gbpHeading: 'Websites for home inspectors in Lake Mary',
    path: '/website-design/home-inspectors',
    trade: 'Home inspection',
    h1: ['Websites for', 'home inspectors'],
    intro: 'Buyers under contract, sellers getting ready to list and homeowners facing an insurance renewal all search for an inspector they can book soon. I build home inspection websites designed to surface in those searches. Within 24 hours, a free preview built for your company is ready to explore.',
    edge: {
      title: ['A free preview first,', 'then local SEO'],
      steps: [
        'List the inspections you offer and the areas you drive to',
        'Open your working inspection site by tomorrow',
        'Viewing is free, and publishing it is your choice',
      ],
    },
    needs: {
      title: ['What a home inspector', 'site comes with'],
      cards: [
        { icon: 'search', m: 'i-search', t: 'Search groundwork', d: 'Titles and descriptions use the words buyers, sellers and insurance customers search with, pages load quickly, and the site\'s code tells Google what you inspect and where your offices are.' },
        { icon: 'layers', m: 'i-pages', t: 'A page per inspection type', d: 'A full home inspection, a 4-point and a wind mitigation report answer different needs, so each one has a separate page written for the person who needs it.' },
        { icon: 'map', m: 'i-pin', t: 'The towns you inspect in', d: 'Each town in your coverage area gets a page, which helps you appear for inspection searches that include a city.' },
        { icon: 'star', m: 'i-star', t: 'Credentials and reviews', d: 'There\'s a place for your inspector license number and your Google reviews, right where agents and buyers compare inspectors.' },
        { icon: 'phone', m: 'i-chat', t: 'Requests with the details you need', d: 'Visitors can enter the address, the inspection they need and any contract deadline, with a call button nearby for urgent bookings.' },
        { icon: 'edit', m: 'i-edit', t: 'Customized inspection pages', d: 'I research how people search before a purchase, a listing or an insurance renewal, then write each page to match the inspections you offer and the towns you serve.' },
      ],
    },
    designs: {
      title: ['Inspection designs', 'to compare'],
      items: [
        { name: 'Around Town Home Inspections', template: 'around-town', url: fullSite('inspectors', 'around-town'), full: fullSite('inspectors', 'around-town'), img: '/images/samples/home-inspectors-around-town.webp', w: 784, h: 4947 },
        { name: 'Open Door Home Inspections', template: 'open-door', url: fullSite('inspectors', 'open-door'), full: fullSite('inspectors', 'open-door'), img: '/images/samples/home-inspectors-open-door.webp', w: 784, h: 5319 },
        { name: 'On Call Home Inspections', template: 'on-call', url: fullSite('inspectors', 'on-call'), full: fullSite('inspectors', 'on-call'), img: '/images/samples/home-inspectors-on-call.webp', w: 784, h: 5465 },
        { name: 'Close to Home Home Inspections', template: 'close-to-home', url: fullSite('inspectors', 'close-to-home'), full: fullSite('inspectors', 'close-to-home'), img: '/images/samples/home-inspectors-close-to-home.webp', w: 784, h: 5029 },
      ],
    },
    pricing: {
      title: ['Home inspector', 'website pricing'],
      lede: 'Inspectors choose between two plans, the same ones every business I build for gets. A template site starts with a design from this page, and a custom build suits a firm with many inspection types or several offices.',
      tiers: [
        { name: 'Template site', launch: '$279', blurb: 'Any of the four inspection designs, finished with your logo, services and the towns you inspect in.' },
        { name: 'Custom site', launch: '$679+', blurb: 'A design made only for your inspection company, with pages for every report type and office.' },
      ],
    },
    designer: {
      title: 'Who designs your inspection site',
      text: 'I design, write and launch every inspector site at Appleseed from Lake Mary, and my name is Johnny Wilson. Once yours is live, it\'s handed to you, and if you\'d rather I manage it, I keep making the changes myself, so you always know who has the keys.',
      facts: [{ n: '100%', d: 'of new launches on page one' }, { n: '200+', d: 'sites delivered so far' }, { n: '7+', d: 'years on the job' }],
    },
    faqTitle: 'Inspector website questions',
    faqLede: ['Want to talk through a site for your inspection business? Call', 'any weekday.'],
    faqs: [
      { q: 'Can my inspector license number appear on the site?', a: 'Yes. It shows at the foot of each page, and I can repeat it beside your reviews. I add the number you give me and nothing else, so it reads exactly as you provided it.' },
      { q: 'Can buyers see what each inspection includes?', a: 'Each inspection type has a page that explains what you look at and what the report covers, written from the details you give me. You approve every page before it goes live.' },
      { q: 'I also offer radon, mold or sewer scopes. Which plan fits?', a: 'A template site gives full pages to three inspection types in up to three service areas, with one or two offices. Radon testing, mold inspections or sewer scopes as more pages are a better match for a custom site. A full breakdown of both lives on my <a href="/website-design">web design in Lake Mary</a> page.' },
      { q: 'Can the request form ask about closing deadlines?', a: 'Yes. Along with the address and inspection type, the form asks about any contract or insurance deadline, so you can see which requests are time-sensitive. Every request is emailed straight to you, and spam is filtered before it arrives.' },
      { q: 'How soon could my inspection site show up on Google?', a: 'A new site is typically picked up within days. Placing well for searches like home inspector near me is slower, since it rests on the inspectors around you, your review count and the strength of your Google profile. With monthly management, the site keeps being built up meanwhile.' },
      { q: 'Will my site help with Google Maps?', a: 'Indirectly. Map rankings come mostly from your Business Profile, review count and distance to the searcher. Clear inspection and town pages give that profile support, and they give people who click through enough to book you.' },
    ],
    finalTitle: 'See your inspection site first',
    finalText: 'Choose a design, or tell me you\'d like a custom one. By tomorrow a working home inspection website with your details will be waiting for you, and you launch it only if it fits.',
  },
  'land-surveyors': {
    key: 'land-surveyors-websites',
    gbpHeading: 'Websites for land surveyors in Lake Mary',
    path: '/website-design/land-surveyors',
    trade: 'Land surveying',
    h1: ['Websites for', 'land surveyors'],
    intro: 'Someone closing on a lot, a builder pulling a permit and a homeowner planning a fence all go looking for a surveyor nearby. I build land surveying websites with those searches in mind, and within a day you can open a free version of your own surveying site.',
    edge: {
      title: ['Free to preview,', 'built to rank'],
      steps: [
        'Send the survey types you handle and the counties you work in',
        'Click through a working surveying site a day later',
        'Launching it is entirely your call',
      ],
    },
    needs: {
      title: ['What a surveying', 'site includes'],
      cards: [
        { icon: 'search', m: 'i-search', t: 'Search setup', d: 'Page titles and descriptions use the terms people type when they need a property surveyed, pages are quick to load, and code built into each page tells Google which surveys you do and where your office sits.' },
        { icon: 'layers', m: 'i-pages', t: 'One page per survey', d: 'A boundary survey, a topographic survey and an elevation certificate serve different people, so each gets a page that explains when it is needed and what the client receives.' },
        { icon: 'map', m: 'i-pin', t: 'Counties and towns you cover', d: 'Every town in your area gets a page of its own, which helps the site appear when someone adds a city name to a survey search.' },
        { icon: 'star', m: 'i-star', t: 'License and reviews', d: 'Your surveyor and mapper license number can sit in the footer and beside your Google reviews, where title agents and homeowners weigh one firm against another.' },
        { icon: 'phone', m: 'i-chat', t: 'Requests that arrive complete', d: 'The form collects the property address, the survey needed and any closing or permit date, and a call button stays close for anyone in a hurry.' },
        { icon: 'edit', m: 'i-edit', t: 'Copy written for surveying', d: 'I study how buyers, builders and homeowners search before a closing, a permit or a flood insurance quote, then shape the wording of each page to your survey types and service area.' },
      ],
    },
    designs: {
      title: ['Surveying designs', 'side by side'],
      items: [
        { name: 'Around Town Surveying', template: 'around-town', url: fullSite('surveyors', 'around-town'), full: fullSite('surveyors', 'around-town'), img: '/images/samples/land-surveyors-around-town.webp', w: 784, h: 4857 },
        { name: 'Open Door Surveying', template: 'open-door', url: fullSite('surveyors', 'open-door'), full: fullSite('surveyors', 'open-door'), img: '/images/samples/land-surveyors-open-door.webp', w: 784, h: 5291 },
        { name: 'On Call Surveying', template: 'on-call', url: fullSite('surveyors', 'on-call'), full: fullSite('surveyors', 'on-call'), img: '/images/samples/land-surveyors-on-call.webp', w: 784, h: 5390 },
        { name: 'Close to Home Surveying', template: 'close-to-home', url: fullSite('surveyors', 'close-to-home'), full: fullSite('surveyors', 'close-to-home'), img: '/images/samples/land-surveyors-close-to-home.webp', w: 784, h: 4940 },
      ],
    },
    pricing: {
      title: ['Land surveyor', 'website pricing'],
      lede: 'Surveying firms are offered the same pair of plans as all my clients. The template plan begins with one of the designs above, while a custom build fits a firm with a long list of survey types or more than one office.',
      tiers: [
        { name: 'Template site', launch: '$279', blurb: 'One of the four surveying designs, set up with your logo, your survey types and the counties you work in.' },
        { name: 'Custom site', launch: '$679+', blurb: 'A layout drawn up only for your firm, with room for each survey type and every office location.' },
      ],
    },
    designer: {
      title: 'The person behind your surveying site',
      text: 'I\'m Johnny Wilson, and I handle the design, writing and launch of every surveying site Appleseed builds, working from Lake Mary. Any updates you hire me for after launch come from me too, so there\'s one person to ask about anything.',
      facts: [{ n: '100%', d: 'of new builds hit page one' }, { n: '200+', d: 'websites built to date' }, { n: '7+', d: 'years designing sites' }],
    },
    faqTitle: 'Surveyor website questions',
    faqLede: ['Have something to ask about a site for your surveying firm? Call', 'whenever it suits you.'],
    faqs: [
      { q: 'Can my surveyor and mapper license number go on the site?', a: 'Yes. I can place it at the base of each page and next to your reviews, using the exact number you send so it reads just as it does on your paperwork.' },
      { q: 'Can the site explain the difference between survey types?', a: 'Each survey type has its own page describing when people usually need it and what you deliver, based on what you tell me. Nothing goes live until you have read and approved it.' },
      { q: 'I also do ALTA surveys, construction staking or lot splits. Which plan suits me?', a: 'The template plan includes full pages for three survey types and as many as three towns, from one or two office locations. If you want separate pages for ALTA surveys, construction staking or lot splits as well, a custom site has the room. Since I\'m the <a href="/website-design">website designer</a> doing the build, you can also ask me which one suits your firm.' },
      { q: 'Can the form ask for a closing or permit date?', a: 'Yes. Besides the address and survey type, the form has a field for any closing, permit or insurance date, so urgent jobs stand out. Requests land in your inbox, with spam screened out first.' },
      { q: 'How long before my surveying site appears on Google?', a: 'Google tends to index a surveying site soon after launch. Climbing for searches like land surveyor near me is slower, because it hinges on rival firms in your area, the reviews you\'ve collected and your Business Profile. Through that stretch, monthly management, if you choose it, keeps the site growing.' },
      { q: 'Does the site affect where I show on Google Maps?', a: 'It plays a supporting role. Map placement is driven mostly by your Business Profile, your review total and the searcher\'s location. Survey and town pages lend that profile weight and give visitors what they need to request a quote.' },
    ],
    finalTitle: 'Open your surveying site first',
    finalText: 'Pick one of the designs, or tell me you want something custom. A working land surveying website carrying your details is ready by tomorrow, and it only goes live if you want it to.',
  },
  'septic': {
    key: 'septic-websites',
    gbpHeading: 'Websites for septic companies in Lake Mary',
    path: '/website-design/septic',
    trade: 'Septic',
    h1: ['Websites for', 'septic companies'],
    intro: 'A slow drain, a wet patch over the drain field or a buyer asking for a septic inspection sends homeowners to Google for a local company. I build septic websites meant to come up in those searches, and within 24 hours you can open a free preview of yours.',
    edge: {
      title: ['Your preview is free,', 'and SEO comes first'],
      steps: [
        'Tell me the septic work you do and where your trucks go',
        'A working septic site is ready to look through the next day',
        'It costs nothing to look, and you decide if it launches',
      ],
    },
    needs: {
      title: ['What comes with', 'a septic site'],
      cards: [
        { icon: 'search', m: 'i-search', t: 'Search basics', d: 'Page titles and descriptions borrow the wording homeowners use when a tank is due for pumping or a sale calls for an inspection, pages load fast, and the code behind each page spells out your services and location for Google.' },
        { icon: 'layers', m: 'i-pages', t: 'Pumping, inspection and repair pages', d: 'Pumping, inspection and drain field repair are different jobs with different triggers, so they\'re written up on separate pages for the homeowner facing each one.' },
        { icon: 'map', m: 'i-pin', t: 'Pages for your service towns', d: 'Each town your trucks cover gets its own page, helping you show up when people search for septic help by city name.' },
        { icon: 'star', m: 'i-star', t: 'Registration and reviews', d: 'Your septic contractor registration number can appear in the footer and next to your Google reviews, where homeowners size up septic companies.' },
        { icon: 'phone', m: 'i-chat', t: 'Useful details on every request', d: 'The form asks for the address, the service needed and any home sale date, and a call button sits nearby for problems that can\'t wait.' },
        { icon: 'edit', m: 'i-edit', t: 'Custom-written septic copy', d: 'I look at how homeowners search when a drain backs up or a buyer wants an inspection, then write every page to fit your services and the towns you reach.' },
      ],
    },
    designs: {
      title: ['Septic designs', 'to look through'],
      items: [
        { name: 'Around Town Septic', template: 'around-town', url: fullSite('septic', 'around-town'), full: fullSite('septic', 'around-town'), img: '/images/samples/septic-around-town.webp', w: 784, h: 4809 },
        { name: 'Open Door Septic', template: 'open-door', url: fullSite('septic', 'open-door'), full: fullSite('septic', 'open-door'), img: '/images/samples/septic-open-door.webp', w: 784, h: 5151 },
        { name: 'On Call Septic', template: 'on-call', url: fullSite('septic', 'on-call'), full: fullSite('septic', 'on-call'), img: '/images/samples/septic-on-call.webp', w: 784, h: 5345 },
        { name: 'Close to Home Septic', template: 'close-to-home', url: fullSite('septic', 'close-to-home'), full: fullSite('septic', 'close-to-home'), img: '/images/samples/septic-close-to-home.webp', w: 784, h: 4907 },
      ],
    },
    pricing: {
      title: ['Septic company', 'website pricing'],
      lede: 'Septic companies have the same two plans as everyone I work with. The template plan starts from a design shown above, and a custom build makes sense for a company with a wide range of services or several locations.',
      tiers: [
        { name: 'Template site', launch: '$279', blurb: 'Pick any of the four septic designs and I finish it with your logo, services and service towns.' },
        { name: 'Custom site', launch: '$679+', blurb: 'A design made from scratch for your septic business, covering each service and location you run.' },
      ],
    },
    designer: {
      title: 'Who builds your septic site',
      text: 'Every septic site at Appleseed is planned, written and launched by me, Johnny Wilson, here in Lake Mary. If you want changes after it goes live, or monthly management, I make those too, so you deal with the same person from start to finish.',
      facts: [{ n: '100%', d: 'of new sites on page one' }, { n: '200+', d: 'websites launched' }, { n: '7+', d: 'years building sites' }],
    },
    faqTitle: 'Septic website questions',
    faqLede: ['Want to ask something about a site for your septic company? Call', 'during business hours.'],
    faqs: [
      { q: 'Can my septic contractor registration number be shown?', a: 'Yes. It can go at the bottom of every page and beside your reviews. I add only the number you send, so it matches your records exactly.' },
      { q: 'Will the site explain pumping, inspections and repairs separately?', a: 'Each service has a page describing the work and when homeowners tend to need it, written from the information you provide. You review and approve each page before launch.' },
      { q: 'I also install new systems and lift stations. Which plan fits?', a: 'A template site holds full pages for three services and up to three towns, run from one or two offices. New system installs, lift station work or grease traps as extra pages point toward a custom site. You can read how each one works on my <a href="/website-design">website design</a> page.' },
      { q: 'Can the form ask whether a home is being sold?', a: 'Yes. Next to the address and service, there is a field for a home sale or closing date, so you can tell which jobs are on a deadline. Each request goes to your email with spam removed.' },
      { q: 'When will my septic site start showing on Google?', a: 'Most new sites are indexed within days. Showing well for searches like septic pumping near me happens more gradually, shaped by nearby competitors, the reviews you have and your Google Business Profile. Monthly management, when you add it, keeps improving the site during that time.' },
      { q: 'Can my website help me rank on Google Maps?', a: 'In a supporting way. The map pack leans most on your Business Profile, the number of reviews you\'ve earned and the searcher\'s location. Clear service and town pages reinforce that profile and help visitors who click through decide to call.' },
    ],
    finalTitle: 'Preview your septic site free',
    finalText: 'Choose a design above or ask for a custom build. Tomorrow you can open a working septic website filled in with your details, and it launches only if you are happy with it.',
  },
  'screen-enclosures': {
    key: 'screen-enclosures-websites',
    gbpHeading: 'Websites for screen enclosure companies in Lake Mary',
    path: '/website-design/screen-enclosures',
    trade: 'Screen enclosure',
    h1: ['Websites for', 'screen enclosure companies'],
    intro: 'Torn panels on a pool cage, a lanai that lets the bugs in or a patio that needs screening all start with a local search. I build screen enclosure websites to show up when homeowners look, and you can look through a free preview of your site within 24 hours.',
    edge: {
      title: ['See it free,', 'then climb on Google'],
      steps: [
        'Send me the enclosure jobs you handle and the towns you serve',
        'See a working enclosure site with your details the next day',
        'Look for free and launch only if you like it',
      ],
    },
    needs: {
      title: ['Inside every', 'enclosure site'],
      cards: [
        { icon: 'search', m: 'i-search', t: 'Google groundwork', d: 'Titles and descriptions use the phrases homeowners search when a cage needs new screen or a patio needs enclosing, the site loads fast, and the code Google reads describes what you build and where.' },
        { icon: 'layers', m: 'i-pages', t: 'Cage, rescreen and patio pages', d: 'A new pool cage, a full rescreen and a patio enclosure are separate decisions, so each service gets a page for the homeowner weighing that job.' },
        { icon: 'map', m: 'i-pin', t: 'Your service area, town by town', d: 'Every town you work in is given a page, so you can surface when homeowners include a city in an enclosure search.' },
        { icon: 'star', m: 'i-star', t: 'License number and reviews', d: 'Your contractor license number can show in the footer and alongside your Google reviews, where homeowners compare enclosure companies.' },
        { icon: 'phone', m: 'i-chat', t: 'Requests with the job details', d: 'Visitors can share the address, the kind of work and a note about the cage or lanai, and anyone who would rather talk can tap the call button beside it.' },
        { icon: 'edit', m: 'i-edit', t: 'Enclosure pages tailored to you', d: 'I research how Florida homeowners search for pool cage and lanai work, then build every page around your enclosure services and your service area.' },
      ],
    },
    designs: {
      title: ['Enclosure designs', 'to choose from'],
      items: [
        { name: 'Around Town Screen Enclosures', template: 'around-town', url: fullSite('screens', 'around-town'), full: fullSite('screens', 'around-town'), img: '/images/samples/screen-enclosures-around-town.webp', w: 784, h: 4798 },
        { name: 'Open Door Screen Enclosures', template: 'open-door', url: fullSite('screens', 'open-door'), full: fullSite('screens', 'open-door'), img: '/images/samples/screen-enclosures-open-door.webp', w: 784, h: 5193 },
        { name: 'On Call Screen Enclosures', template: 'on-call', url: fullSite('screens', 'on-call'), full: fullSite('screens', 'on-call'), img: '/images/samples/screen-enclosures-on-call.webp', w: 784, h: 5311 },
        { name: 'Close to Home Screen Enclosures', template: 'close-to-home', url: fullSite('screens', 'close-to-home'), full: fullSite('screens', 'close-to-home'), img: '/images/samples/screen-enclosures-close-to-home.webp', w: 784, h: 4888 },
      ],
    },
    pricing: {
      title: ['Screen enclosure', 'website pricing'],
      lede: 'Enclosure companies choose from my standard pair of plans. The template plan opens with one of these designs, and custom work is better for a company with many services or crews spread across more than one office.',
      tiers: [
        { name: 'Template site', launch: '$279', blurb: 'Choose any of the four enclosure designs and I tailor it with your logo, your services and your towns.' },
        { name: 'Custom site', launch: '$679+', blurb: 'A design built only for your enclosure company, giving each service and each office its own page.' },
      ],
    },
    designer: {
      title: 'Who makes your enclosure site',
      text: 'I\'m Johnny Wilson. From Lake Mary, I handle the design, copy and launch of each enclosure site Appleseed builds, and I\'m the one making any updates you ask for afterward, so you never have to wonder who is working on it.',
      facts: [{ n: '100%', d: 'of new websites on page one' }, { n: '200+', d: 'sites live for clients' }, { n: '7+', d: 'years in web design' }],
    },
    faqTitle: 'Enclosure website questions',
    faqLede: ['Prefer to ask about an enclosure company site by phone? Call', 'and leave a message if I miss you.'],
    faqs: [
      { q: 'Can my contractor license number be displayed?', a: 'Yes. It can sit in the footer on each page and again near your reviews, typed in precisely the way you give it to me.' },
      { q: 'Can homeowners see the difference between rescreening and a new cage?', a: 'Rescreening, new pool enclosures and patio enclosures each have a page that describes the job in the terms you give me. Every page waits for your approval before launch.' },
      { q: 'I also do gutters, aluminum roofs or storm panels. Which plan works?', a: 'The template plan gives three services full pages and covers up to three towns, working from one or two offices. If gutters, aluminum roofs or storm panels need pages too, a custom site is the better match. Both options are covered in more detail with my <a href="/website-design">web design services</a>.' },
      { q: 'Can visitors describe the cage before I visit?', a: 'Yes. Besides the address and type of job, the form has room for a short description of the cage, lanai or patio. Requests come straight to your email, and spam is filtered out.' },
      { q: 'How quickly could my enclosure site appear on Google?', a: 'Google often picks up a fresh enclosure site in short order. Ranking for searches like pool cage rescreening near me builds over time and depends on the companies competing with you, your Business Profile and the reviews you have gathered. In the meantime, optional monthly management keeps strengthening the site.' },
      { q: 'Will the website improve my Google Maps visibility?', a: 'Only partly. Map results rest mainly on your Business Profile, how many reviews you have and the distance to the searcher. Enclosure and town pages strengthen that profile and help people who click through choose to contact you.' },
    ],
    finalTitle: 'View your enclosure site first',
    finalText: 'Select a design or request custom work. By tomorrow a working screen enclosure website with your details is ready to open, and you only launch it if it suits you.',
  },
};

// Plan features on each industry page's pricing cards: the same plans and limits as the web design page
// (3 services, 3 service areas, 2 offices on a template site), worded for each trade.
export const planLists: Record<string, [string[], string[]]> = {
  roofing: [
    ['Your logo, colors and roofing copy', 'Three roofing services, each with a page', 'Three towns in your service area', 'One or two office locations', 'Search setup: titles, schema and roof service pages', 'AI-ready business details for tools like ChatGPT'],
    ['A roofing design no one else has', 'Every roof type, office and town you cover', 'Local SEO on each service and town page', 'Structured data so AI tools read your roofing work', 'Key pages to preview before you commit', 'A quote sent along with the preview', 'Photos of your crews and roofs, if you send them'],
  ],
  landscaping: [
    ['Your brand colors, logo and written copy', 'Pages for up to 3 landscaping services', 'Up to 3 neighborhoods or towns', 'Room for one or two offices', 'Page titles and schema set up for lawn and landscape searches', 'Business details AI tools can read clearly'],
    ['A one-off look for your landscaping brand', 'No cap on services, towns or offices', 'SEO tuned on every service and area page', 'Schema on every page for AI search', 'A first look at the key pages', 'Pricing for the full build with your preview', 'Your project photos added at launch, if you send them'],
  ],
  hvac: [
    ['HVAC copy plus your logo, colors and fonts', 'Up to 3 heating and cooling services', 'Up to 3 cities in your service area', 'A maximum of two offices', 'Built-in SEO with a page per HVAC service', 'Ready for AI answers about your HVAC work'],
    ['A custom design for your HVAC brand', 'As many systems, towns and offices as you serve', 'Every service and area page optimized for local search', 'Structured data on each page for AI tools', 'Your key pages previewed up front', 'The quote comes with your preview', 'Install and team photos, if you send them'],
  ],
  plumbing: [
    ['Plumbing copy with your logo and colors', 'Three plumbing services, one page each', 'Three service-area towns', 'Up to two plumbing offices', 'Titles, schema and service pages for Google', 'Clear details for AI search tools'],
    ['A plumbing design made from scratch', 'Room for every service, office and town', 'Local SEO across all service and town pages', 'AI-friendly structured data throughout', 'Key pages ready to review first', 'A full-build quote with the preview', 'Photos of your work added at launch, if you send them'],
  ],
  pool: [
    ['Your logo, colors and pool service copy', 'Up to 3 pool services', 'Up to 3 route towns', 'One or two locations', 'SEO basics: titles, schema and service pages', 'Business details set up for AI search'],
    ['A design made only for your pool company', 'Every pool service, office and town you list', 'Optimized pages for each service and town', 'Schema that helps AI tools describe you', 'A preview of the main pages first', 'Your quote, delivered with the preview', 'Pool and crew photos, if you send them'],
  ],
  'pest-control': [
    ['Pest control copy in your colors and fonts', 'Three treatments with full pages', 'Three towns in your territory', 'Up to two branches', 'Local SEO setup for each treatment page', 'Facts AI tools can pick up easily'],
    ['An original pest control design', 'Any number of treatments, branches and towns', 'SEO work on every treatment and town page', 'Structured data for AI answers on each page', 'Main pages previewed before the full build', 'A quote that arrives with your preview', 'Technician and truck photos, if you send them'],
  ],
  electricians: [
    ['Your logo, colors and electrical copy', 'Up to 3 electrical services', 'Up to 3 nearby cities', 'One or two shop locations', 'Search-ready titles, schema and service pages', 'Clear details for AI assistants'],
    ['A design built for your electrical company alone', 'Pages for every service, city and office', 'Local SEO on each service and city page', 'AI-readable schema on all pages', 'Key pages to click through first', 'The full quote, sent with your preview', 'Project photos added at launch, if you send them'],
  ],
  'home-inspectors': [
    ['Inspection copy with your logo and fonts', 'Three report types with pages', 'Three towns you inspect in', 'Up to two offices', 'Page titles, schema and report pages for Google', 'Business details ready for AI search'],
    ['A one-of-a-kind inspection design', 'Every report type, add-on, office and town', 'SEO for each inspection and town page', 'Schema across the site for AI tools', 'A preview of the key pages first', 'A quote for the full site with the preview', 'Inspection photos, if you send them'],
  ],
  'land-surveyors': [
    ['Your logo, colors and surveying copy', 'Up to 3 survey types, each with a page', 'Up to 3 counties or towns', 'One or two survey offices', 'SEO built in for each survey page', 'Firm details AI tools can trust'],
    ['A layout drawn for your firm alone', 'Every survey type, office and county', 'Local SEO on all survey and area pages', 'Structured data for AI search on every page', 'Preview the key pages before the rest', 'Your quote comes along with the preview', 'Field and crew photos, if you send them'],
  ],
  septic: [
    ['Septic copy plus your logo and colors', 'Up to 3 septic services', 'Up to 3 service towns', 'Two offices at most', 'Built-in SEO for each septic service page', 'Details set up for AI search answers'],
    ['A septic design made from scratch', 'All your services, offices and towns', 'Optimized local pages for every service and area', 'Schema on each page so AI tools read it', 'Main pages to preview first', 'Full pricing sent with the preview', 'Truck and job photos, if you send them'],
  ],
  'screen-enclosures': [
    ['Your brand, logo and enclosure copy', 'Three enclosure services with pages', 'Three towns you work in', 'Up to two locations', 'Titles, schema and a page per enclosure service', 'AI-ready details about your company'],
    ['A design for your enclosure company only', 'Every service, office and town on its own page', 'Local SEO on each enclosure and town page', 'Structured data for AI tools, page by page', 'Key pages first, then the full build', 'A quote that comes with the preview', 'Before-and-after photos, if you send them'],
  ],
};

// The free preview dialog on each industry page (the hero's Free preview button and the custom pricing card open it).
// Written for each trade; the custom card heading is shared on purpose.
export const previewDialogs: Record<string, { noun: string; tpl: string; browse: string; custom: string; formTitle: string; industry: string }> = {
  roofing: { noun: 'roofing', browse: 'Browse roofing templates', industry: 'Roofing', formTitle: 'A custom site for your roofing company',
    tpl: 'Pick one of the four designs on this page. I fill it in with your roof types, the towns you work in and your branding, then email you a working link.',
    custom: 'Tell me about your crews, your roofing services and any offices you run, and I\'ll design key pages around your brand for you to look through first.' },
  landscaping: { noun: 'landscaping', browse: 'Browse landscaping templates', industry: 'Landscaping', formTitle: 'A custom site for your landscaping company',
    tpl: 'Choose one of the four designs above. Your lawn and landscape services, neighborhoods and colors go in, and a link to the working site lands in your inbox.',
    custom: 'Describe your landscaping work, from maintenance routes to installs, and I\'ll put together key pages in a design made for your company.' },
  hvac: { noun: 'HVAC', browse: 'Browse HVAC templates', industry: 'HVAC', formTitle: 'A custom site for your HVAC company',
    tpl: 'Go with any of the four designs here. I set it up with your heating and cooling services, service area and logo, then send the link.',
    custom: 'Share how your HVAC business runs, the systems you install and where your trucks go, and I\'ll design key pages for you to click through.' },
  plumbing: { noun: 'plumbing', browse: 'Browse plumbing templates', industry: 'Plumbing', formTitle: 'A custom site for your plumbing company',
    tpl: 'Pick a design from the four on this page and I\'ll add your plumbing services, towns and branding before sending you a working version.',
    custom: 'Let me know which plumbing jobs you want more of and where you work, and I\'ll design the main pages around your brand first.' },
  pool: { noun: 'pool', browse: 'Browse pool templates', industry: 'Pool service', formTitle: 'A custom site for your pool company',
    tpl: 'Choose one of the four pool designs. Your cleaning, repair and route towns go in with your logo, and you get a link to the working site.',
    custom: 'Tell me about your pool company, from weekly service to equipment repair, and I\'ll design key pages in a look made for your brand.' },
  'pest-control': { noun: 'pest control', browse: 'Browse pest control templates', industry: 'Pest control', formTitle: 'A custom site for your pest control company',
    tpl: 'Select any of the four designs above. I add the pests you treat, your territory and your branding, then send over a working link.',
    custom: 'Walk me through your treatments, branches and service plans, and I\'ll design the key pages of a site built around your brand.' },
  electricians: { noun: 'electrical', browse: 'Browse electrician templates', industry: 'Electrical', formTitle: 'A custom site for your electrical company',
    tpl: 'Pick one of the four electrician designs. Your services, cities and logo go in, and a working link is sent to your inbox.',
    custom: 'Fill me in on the electrical work you do, from panels to EV chargers, and the offices you run, and I\'ll design key pages for your brand.' },
  'home-inspectors': { noun: 'home inspection', browse: 'Browse inspector templates', industry: 'Home inspection', formTitle: 'A custom site for your inspection company',
    tpl: 'Go with any of the four inspection designs. I set it up with your report types, the towns you inspect in and your branding, then send the link.',
    custom: 'Tell me about your inspection services, add-ons like radon or mold, and your offices, and I\'ll design key pages around your brand.' },
  'land-surveyors': { noun: 'surveying', browse: 'Browse surveyor templates', industry: 'Land Surveying', formTitle: 'A custom site for your surveying firm',
    tpl: 'Pick one of the four designs on this page. I fill it in with your survey types, counties and branding, then send you a link to click through.',
    custom: 'Tell me about your firm, the surveys you handle and your offices, and I\'ll design key pages around your brand for you to review first.' },
  septic: { noun: 'septic', browse: 'Browse septic templates', industry: 'Septic', formTitle: 'A custom site for your septic company',
    tpl: 'Choose from the four septic designs. Your pumping, inspection and repair services go in with your towns and logo, and a working link follows.',
    custom: 'Describe your septic services and the areas your trucks cover, and I\'ll design the main pages in a style made for your business.' },
  'screen-enclosures': { noun: 'enclosure', browse: 'Browse enclosure templates', industry: 'Screen enclosures', formTitle: 'A custom site for your enclosure company',
    tpl: 'Pick any of the four enclosure designs. I add your rescreening, repair and build services, your towns and your branding, then send a link.',
    custom: 'Tell me about the enclosure work you do and the offices you run, and I\'ll design key pages around your brand for you to review.' },
};

// Template designs shown on /templates. Each design is demoed as a different industry on the template site;
// a client's site uses the design with their own industry, branding and copy.
export const templateDesigns = [
  { slug: 'around-town', number: 1, name: 'Around Town', industry: 'Roofing', sample: 'a roofing company', industrySlug: 'roofing', img: '/images/samples/roofing-around-town.webp', w: 784, h: 4836, full: 'https://around-town-roofing.appleseed.agency/' },
  { slug: 'open-door', number: 2, name: 'Open Door', industry: 'Landscaping', sample: 'a landscaping company', industrySlug: 'landscaping', img: '/images/samples/landscaping-open-door.webp', w: 784, h: 5209, full: 'https://open-door-landscaping.appleseed.agency/' },
  { slug: 'on-call', number: 3, name: 'On Call', industry: 'Pool', sample: 'a pool company', industrySlug: 'pool', img: '/images/samples/pool-on-call.webp', w: 784, h: 5353, full: 'https://on-call-pools.appleseed.agency/' },
  { slug: 'close-to-home', number: 4, name: 'Close to Home', industry: 'Home inspection', sample: 'a home inspection company', industrySlug: 'home-inspectors', img: '/images/samples/home-inspectors-close-to-home.webp', w: 784, h: 5029, full: 'https://close-to-home-inspectors.appleseed.agency/' },
];
// Sample sites on the web design page: three templates published as live demos on their own subdomains.
// img is a full-length homepage screenshot (784px wide) used for the hover-to-scroll preview.
export const sampleSites = [
  { name: 'Around Town Pools', kind: 'Pool company', design: 'Around Town', number: 1, url: 'https://around-town-pools.appleseed.agency/', img: '/images/samples/around-town-pools.webp', w: 784, h: 4845 },
  { name: 'Open Door Landscaping', kind: 'Landscaping company', design: 'Open Door', number: 2, url: 'https://open-door-landscaping.appleseed.agency/', img: '/images/samples/open-door-landscaping.webp', w: 784, h: 5209 },
  { name: 'Close to Home Roofing', kind: 'Roofing company', design: 'Close to Home', number: 4, url: 'https://close-to-home-roofing.appleseed.agency/', img: '/images/samples/close-to-home-roofing.webp', w: 784, h: 4863 },
];
export const templateDemoUrl = (t: { full: string }) => t.full;

// Real reviews carried over from Gridline. Confirm each client is OK with the new brand.
export const testimonials = {
  david: { quote: 'Johnny has been exceptional. Always responsive and more than ready to explain things or go the extra mile!', name: 'David Lindstrom', role: 'Owner/Operator' },
  justin: { quote: 'Johnny was great to work with. Kept me in the loop on everything and followed through on results.', name: 'Justin Lafavers', role: 'Owner/Operator' },
  spencer: { quote: 'I cannot thank Johnny enough for his exceptional service. From the moment updates were published we started getting traffic.', name: 'Spencer Mayberry', role: 'Owner/Operator' },
};

export const servicePages: Record<string, any> = {
  'local-seo': {
    name: 'Local SEO',
    h1: 'Local SEO',
    intro: 'Local SEO (search engine optimization) helps the folks nearby find you on Google when they search for what you do. It works with the website you have now or a new one.',
    bullets: [
      'Found for the services you do best',
      'Seen in the Maps results people check first',
      'More website visits from people <strong>in your area</strong>',
    ],
    audit: 'Free SEO audit',
    ctaHref: '/free-audit',
    visual: 'map',
    statsTitle: 'When a neighbor searches, will they find you?',
    statsIntro: 'Whether the AC quits or someone needs a dentist or a lawyer, most people reach for Google first. Only a handful of businesses land the spots people actually see, so if your website and Google Business Profile aren\'t set up well, that call goes to someone else. Local SEO puts your business in front of nearby customers right when they\'re looking for what you do.',
    stats: [
      { n: '71%', d: 'Of consumers use Google Search at some point during a local search', s: 'BrightLocal, 2026' },
      { n: '54%', d: 'Of clicks go to the top three organic Google results', s: 'Backlinko' },
      { n: '70%', d: 'More likely to visit when a business has a fully completed Google Business Profile', s: 'Google' },
    ],
    successTitle: 'What results look like',
    successParas: [
      'You\'ll see it in the numbers: better spots in Google Maps, more visibility in local searches and more visits to your website from people who need what you do.',
      'A well-tended local SEO plan turns that extra attention into real calls and quote requests, because your business shows up at the moment a neighbor needs help.',
    ],
    successItems: [
      { icon: 'phone', t: 'Local leads.', d: 'People nearby who are already looking for your services find you.' },
      { icon: 'search', t: 'Ready-to-hire searches.', d: 'From "near me" to your service plus your town.' },
      { icon: 'map', t: 'The Map Pack.', d: 'More often in Google Maps and the map results up top.' },
    ],
    offerEyebrow: 'What can go into your plan',
    offerTitle: 'Local SEO services',
    offers: [
      { icon: 'map', m: 'i-gbp', t: 'Google Business Profile', d: 'Categories, services, service areas and hours set up right, so your listing is ready for Maps searches.' },
      { icon: 'layout', m: 'i-pages', t: 'Service pages', d: 'A clear page for each service you want more of, like AC repair or estate planning, written the way people search for it.' },
      { icon: 'pin', m: 'i-pin', t: 'Location pages', d: 'A page for each nearby town you serve, with content written for that town.' },
      { icon: 'gear', m: 'i-gear', t: 'Technical cleanup', d: 'Indexing, site speed, mobile performance and schema sorted out, so Google can read your site with ease.' },
      { icon: 'star', m: 'i-star', t: 'Reviews and listings', d: 'A simple routine for earning reviews, plus matching business details across the directories that count.' },
      { icon: 'chart', m: 'i-chart', t: 'Ranking and traffic tracking', d: 'Rankings and website visits measured in analytics, so you can see what each update did.' },
    ],
    formTitle: 'Request your free SEO audit',
    processTitle: 'How your local SEO takes root',
    processIntro: 'I follow the same clear path every time. First you see where you stand, then I improve how your business shows up in Google Maps and local search. Most projects take 30 to 60 days from the audit to published updates.',
    steps: [
      { t: 'Start with a free SEO audit', d: 'I look at the main things that shape how visible your business is online:', list: ['Where you show up in Google Maps and Google Search today', 'Technical setup: indexing, crawlability, site speed, mobile performance and schema', 'Which services have the strongest ranking potential', 'Where competitors are getting more search exposure', 'Your best chances to grow website traffic and inquiries'], after: 'You leave with an honest benchmark and a clear list of what to improve.' },
      { t: 'Map out your services and towns', d: 'Together we list your services, the towns you want to work in and the jobs you want more of. You get my findings, your priority tasks and an estimate, so the effort goes toward work you actually want.' },
      { t: 'Make the SEO upgrades', d: 'I tidy up your site structure so it\'s easy to use, update your writing around how people search for your services, and add blog posts and service updates that help Google understand what you do and where.' },
      { t: 'Focus on your towns', d: 'Your website and content get tuned for the towns you serve, and your Google Business Profile gets the right categories, services and service areas, so you come up when someone nearby is ready to hire.' },
      { t: 'Publish and keep watch', d: 'Your updated pages, content and profile go live. From there I track rankings and website visits in analytics to see how the changes are doing.' },
    ],
    bio: {
      title: 'Personal care for your rankings',
      text: 'Every plan draws on my own local search work, so yours is built on what reliably helps local businesses show up in Google Maps and search. That means pages matched to the towns you serve, a site that stays quick and easy for Google to read, and a close eye on where you rank and how many people visit. I do the work myself, from the kickoff audit until your updates go live.',
      facts: [{ n: '7+', d: 'years in local search' }, { n: '100%', d: 'of new sites ranking on page one' }, { n: '200+', d: 'sites tuned for search' }],
    },
    pricing: {
      title: 'What local SEO costs',
      paras: [
        'Every business has its own mix of services and towns, so local SEO is scoped to fit. Some need a focused cleanup. Others need new service pages, location pages and content. Your quote covers only the work your business needs.',
      ],
      card: { title: 'How pricing works', steps: ['A free SEO audit of your site and Google presence', 'A plan sized to your services and towns', 'A clear estimate before any work starts'] },
    },
    testimonial: 'justin',
    faqTitle: 'Still on the fence?',
    faqs: [
      { q: 'How soon will I see new leads?', a: 'Early signs usually show up within 60 to 90 days as pages improve, and bigger gains tend to build over three to six months. I track rankings and website visits in analytics so you can watch progress along the way. Every market is different, so I never promise a specific ranking or number of leads.' },
      { q: 'Will my current website work for local SEO?', a: 'Often, yes. If your site can be crawled and edited, targeted updates may be all it needs. If a <a href="/website-design">new website</a> would do a better job, I\'ll walk you through the options and only recommend what your business needs.' },
      { q: 'I\'m planning a new website. Should I wait?', a: 'No need. Local SEO reaches well past your website, into your Google Business Profile and your listings across the web, so that work can start now. If a new site is on the way, we\'ll plan the two together so your new pages launch ready for the searches you want.' },
      { q: 'What do you need from me to start?', a: 'Access to your website and Google Business Profile, plus a list of what you offer and where you work. Details from recent jobs help shape your content too. That\'s enough to start your review and plan without a pile of long meetings.' },
    ],
    finalTitle: 'Ready to get found around town?',
    finalText: 'Getting found on Google starts with one small step. Send me your website and the towns you serve, and I\'ll show you where you stand with a free SEO audit.',
    blogService: 'Local SEO',
    faqLede: ['Want to talk it over? Call', 'and I\'ll walk you through it.'],
  },


  'website-design': {
    name: 'Web Design',
    audit: 'Free preview',
    ctaHref: '/free-preview',
    blogService: 'Web Design',
    testimonial: 'spencer',
    h1: ['Website design you can', 'see before you pay'],
    intro: 'Your new website gets built first. Within 24 hours you get a link to a working preview, and you only pay if you like it and want it live.',
    heroNotes: ['Built to show up on Google', 'A working preview in 24 hours', 'Pay only if you want it live'],
    compare: {
      eyebrow: 'The difference',
      title: ['A simpler way to', 'get a new website'],
      usual: {
        t: 'The usual way',
        items: ['A deposit before you see a single page', 'Weeks of waiting for a first draft', 'Rounds of edits on a mockup', 'SEO treated as an add-on, if it happens at all'],
      },
      ours: {
        t: 'The Appleseed way',
        items: ['A free, working preview within 24 hours', 'You pay only if you want it to go live', 'Live within 24 hours of your yes', 'Built to show up on Google, with monthly SEO as an option'],
      },
    },
    monthly: {
      title: ['Optional monthly', 'website management'],
      intro: 'Every site launch is built for Google. With management, everything below comes with it at $179 to $379 per month, depending on site size.',
      cards: [
        { icon: 'search', m: 'i-search', t: 'Built to be found', items: ['Two new blog posts every month, written around what your customers search for.', 'SEO strategy updates put in place for you as search changes.', 'Citations built on trusted online directories.'] },
        { icon: 'shield', m: 'i-shield', t: 'Kept online', items: ['Fast hosting on a global network, so pages load quickly on any phone.', 'A security certificate that renews on its own.', 'Uptime checks every 10 minutes, so an outage gets caught right away.'] },
        { icon: 'mail', m: 'i-mail', t: 'Leads that reach you', items: ['Spam and bot filtering on every form.', 'Each inquiry sent straight to your inbox.', 'A copy of every lead stored in a database and backed up monthly.'] },
        { icon: 'edit', m: 'i-edit', t: 'Kept up to date', items: ['Directory listings corrected when your hours, phone or services change.', 'Domain renewals tracked so your web address never lapses.', 'DNS and email records managed, so your business email keeps working.'] },
        { icon: 'chart', m: 'i-report', t: 'A clear monthly report', items: ['How many people visited and how many got in touch.', 'The searches people used to find you, pulled from Google Search Console.', 'Sent to your inbox, with no dashboard to learn.'] },
        { icon: 'key', m: 'i-key', t: 'Yours to keep', items: ['Prefer to manage it yourself? The site goes live on your own hosting.', 'Managed sites run month to month, with no long-term contract.', 'End your plan and the site can be transferred to you, with your domain in your name.'] },
      ],
    },
    stepsHead: { eyebrow: 'How it works', title: ['From seed to', 'live site'] },
    steps: [
      { t: 'Request your preview', d: 'Choose one of four templates or ask for a custom design. The form only takes a few minutes.' },
      { t: 'See it within 24 hours', d: 'A link to a working site lands in your inbox, not a mockup. Custom previews cover a set of key pages designed for your brand, plus a quote for the full build.' },
      { t: 'Go live the next day', d: 'Say yes, and your site is live within 24 hours. If you already have a website, the switch is handled for you.' },
    ],
    facts: [
      { n: '$0', d: 'to see your preview' },
      { n: '24 hrs', d: 'to your preview link' },
      { n: 'SEO', d: 'built into every page' },
      { n: 'Optional', d: 'monthly management' },
    ],
    trades: {
      eyebrow: 'Templates',
      title: ['Websites built', 'for your trade'],
    },
    samples: {
      eyebrow: 'Sample sites',
      title: ['Concept sites', 'you can click through'],
    },
    designer: {
      eyebrow: 'Your designer',
      title: 'Meet the person building your site',
      text: 'Every Appleseed website is designed, written and built by one person, from the free preview to launch day. After that, you can take the site over, hire me for changes when you need them, or have me manage it each month. Either way, you deal with me directly.',
      facts: [{ n: '200+', d: 'sites I have designed' }, { n: '7+', d: 'years of design work' }, { n: '100%', d: "of new sites made Google's first page" }],
    },
    pricing: {
      title: ['Website design', 'pricing'],
      intro: 'One launch fee to build and publish your site.',
      tiers: [
        { name: 'Template site', launch: '$279', blurb: 'One of four proven designs, set up for your industry and your business.', items: ['Your logo, colors, fonts and copy', 'Up to 3 services', 'Up to 3 service areas', 'Up to 2 office locations', 'Local SEO built in: page titles, schema and a page for each service', 'Ready for AI search, with clear business details'] },
        { name: 'Custom site', launch: '$679+', blurb: 'A design made from scratch around your brand, sized to fit your business.', items: ['A one-of-a-kind design', 'As many services, offices and service areas as you need', 'Local SEO optimization for every service and area page', 'Ready for AI search, with structured data on every page', 'A preview of key pages first', 'Your quote arrives with the preview', 'Your own photos added at launch, if you send them'] },
      ],
      note: 'The build is paid once. Management after that is optional and can be canceled anytime.',
    },
    faqTitle: 'Questions about a new website',
    faqLede: ['Want to talk it through first? Call', 'about anything not covered here.'],
    faqs: [
      { q: 'Do I really pay nothing until I see the preview?', a: 'Right. The preview is free. If you like it and want it live, you pay the launch fee, and monthly management is yours to add or skip. If it isn\'t a fit, you don\'t owe anything.' },
      { q: 'What is the difference between a template site and a custom site?', a: 'A template site starts from one of four designs already built for your industry, then gets your logo, colors, fonts and copy. A custom site is designed from scratch around your brand, on every page. Its preview covers your most important pages, and the quote covers the rest.' },
      { q: 'I already have a website. Can you replace it?', a: 'Yes. Your domain carries over, and your old page addresses are redirected to the matching new pages, so visitors and Google land in the right place.' },
      { q: 'Do I need to write the content or supply photos?', a: 'No. I write the copy, and you can ask for changes. Photos are optional: for a custom site, you can send photos of your team or your work and I\'ll add them.' },
      { q: 'Will my new website help me show up on Google?', a: 'Every site launches with search built in: one focused page per service, page titles, schema, fast load times and clean code. Monthly management adds two blog posts and SEO updates every month. For a deeper push in Google Maps and local results, see my <a href="/local-seo">local SEO</a> service.' },
      { q: 'What happens after launch, and can I cancel?', a: 'If you\'d rather manage the site yourself, I hand over the site files and publish the live site on your own hosting account, and you can hire me for changes whenever you need them. If you want to edit your own content, I can quote a content management setup along with the build. Monthly management runs month to month: if you end it, I transfer the website to you, and your domain stays registered to you.' },
    ],
    finalTitle: 'Ready to see your new website?',
    finalText: 'Request a free preview and you\'ll have a link to your site within 24 hours. You only pay if you want it live.',
  },
};

// City pages (/heathrow-fl, /longwood-fl, ...). Every line of copy here is written for that city only:
// don't copy text between cities. To add a city, add an entry and link it from the contact page list.
export const areas = [
  {
    slug: 'heathrow-fl',
    city: 'Heathrow',
    description: 'Appleseed is a marketing agency serving Heathrow, FL, with local SEO and web design for businesses along the International Parkway corridor.',
    lede: 'Heathrow is right next door to my home base in Lake Mary, so I know how busy the International Parkway corridor gets. I help Heathrow contractors, professional offices and other local businesses show up when nearby customers search, and make it easy for those customers to get in touch.',
    servicesTitle: 'Getting Heathrow businesses found',
    services: {
      'local-seo': 'Heathrow and Lake Mary searches often overlap on Google Maps. I work on your profile, service pages and reviews so they point clearly to Heathrow, which helps you stand out to the customers closest to you.',
      'ai-search': 'Heathrow residents and offices are starting to ask AI assistants for local recommendations. I tidy up the information those tools pull from, so your business is easier for them to find and describe.',
      'website-design': 'A polished, fast website that matches the professional feel of the area, with clear service pages and an easy way for Heathrow customers to reach you.',
    },
    testimonial: 'justin',
    processTitle: 'How working together starts',
    steps: [
      { t: 'A quick look at where you stand', d: 'I check how your business shows up for Heathrow searches today, from your Google listing to your website, and walk you through what I find.' },
      { t: 'A plan built around your goals', d: 'Together we pick the services and neighborhoods that matter most to you, and I put together a clear scope and estimate.' },
      { t: 'Updates that go live', d: 'I make the changes, publish them, and keep an eye on your Google visibility afterward.' },
    ],
    ctaTitle: 'Ready to get started?',
    ctaText: 'A free preview shows what a new website could look like for your Heathrow business, with a working link in your inbox within 24 hours. If you prefer to meet in person, I\'m glad to sit down over coffee nearby.',
    aboutTitle: 'Based nearby in Lake Mary',
    aboutText: 'Appleseed is based in Lake Mary, a short drive from Heathrow. I handle every project personally, so you always know who is doing the work and who to call with a question. I bring more than seven years of experience with websites and local search to each one.',
    gbpHeading: 'Serving Heathrow from Lake Mary, FL',
  },
  {
    slug: 'longwood-fl',
    city: 'Longwood',
    description: 'Looking for a marketing agency in Longwood, FL? Appleseed helps local businesses show up on Google with local SEO and websites that bring in calls.',
    lede: 'From the shops in the historic district to the businesses along State Road 434, Longwood has plenty of local competition. I help Longwood businesses stand out on Google so more of the people searching nearby pick up the phone.',
    servicesTitle: 'Marketing services for Longwood',
    services: {
      'local-seo': "Searches in Longwood often pull in results from Altamonte Springs and Winter Springs too. I work on your Google Business Profile and pages so Longwood customers can tell you're right around the corner.",
      'ai-search': 'When someone in Longwood asks an AI tool for a nearby recommendation, the answer comes from what it can find about local businesses. I keep the facts about yours clear and consistent across the web.',
      'website-design': 'A clean, mobile-friendly site that explains what you do, names the parts of Longwood you serve, and gives visitors a simple way to contact you.',
    },
    testimonial: 'spencer',
    processTitle: 'What the first few weeks look like',
    steps: [
      { t: 'Free review', d: 'I look at your Google listing, your website, and the searches your Longwood customers are using, then walk you through the results.' },
      { t: 'Agree on the focus', d: 'We settle on the services, areas, and budget that make sense, and you get a written estimate before anything starts.' },
      { t: 'Put it to work', d: "Your updates go live, and I follow your rankings and website traffic so we both know how it's going." },
    ],
    ctaTitle: 'See your new site first',
    ctaText: 'I\'ll build a working preview of your new website and email you the link. If you\'d rather talk it through, let\'s set up a call or meet for coffee in Longwood.',
    aboutTitle: 'One point of contact',
    aboutText: 'I work with Longwood businesses from Lake Mary, just up I-4. You deal with me directly on every part of the work, and I\'ve been designing websites and helping businesses get found in local search for more than seven years.',
    gbpHeading: 'Helping Longwood businesses from Lake Mary, FL',
  },
  {
    slug: 'sanford-fl',
    city: 'Sanford',
    description: 'Appleseed is a marketing agency for Sanford, FL businesses, offering local SEO and web design to help customers across Seminole County find you.',
    lede: "From the shops and restaurants downtown to the service businesses along State Road 46, Sanford has a lot of companies competing for the same local customers. I help Sanford businesses show up when those customers search on Google and make it easy for them to get in touch.",
    servicesTitle: 'Helping Sanford businesses grow online',
    services: {
      'local-seo': 'Sanford customers search for everything from downtown restaurants to home services near the lake. I tune your Google profile and pages so you show up for the searches tied to your part of town.',
      'ai-search': 'More people in Sanford now ask an AI assistant which local business to call. I work on the details those tools read, so your business has a better chance of being one of the names they mention.',
      'website-design': 'A website with real character and clear information, built so locals and newcomers alike can see what you offer and reach out quickly.',
    },
    testimonial: 'david',
    processTitle: 'From first call to finished work',
    steps: [
      { t: 'Start with an audit', d: 'I review how your business appears in Sanford searches and on your current site, then explain the biggest opportunities I see.' },
      { t: 'Map out the work', d: 'We decide which services and neighborhoods to focus on first, and I send a clear plan with pricing.' },
      { t: 'Launch and follow up', d: 'I publish your updates, then check how your business is showing up so you can see what changed.' },
    ],
    ctaTitle: 'Start the conversation',
    ctaText: 'Ask for a free preview of your new website, or get in touch to talk through your business. For businesses near downtown Sanford, I\'m also available to meet in person.',
    aboutTitle: 'Experience in local marketing',
    aboutText: 'Over the past seven-plus years, I\'ve helped small businesses, from contractors to counseling practices, with web design and local SEO. I work from Lake Mary, next door to Sanford, and I manage every client account myself, so the person you talk to is the person doing the work.',
    gbpHeading: 'Working with Sanford businesses from Lake Mary, FL',
  },
  {
    slug: 'winter-springs-fl',
    city: 'Winter Springs',
    description: 'Appleseed is a marketing agency helping Winter Springs, FL businesses with local SEO and web design that make it easier for nearby customers to reach out.',
    lede: 'Between the Town Center on State Road 434 and the neighborhoods along the Cross Seminole Trail, Winter Springs residents have plenty of local choices. I help Winter Springs businesses show up clearly when those residents search.',
    servicesTitle: 'Local marketing for Winter Springs',
    services: {
      'local-seo': 'Winter Springs sits between Oviedo, Longwood, and Casselberry, so map results can get crowded. I help your listing and website make it clear that you serve Winter Springs.',
      'ai-search': 'AI assistants are a new way Winter Springs residents look for local help. I shape your website and listings so those tools can understand what you do and where you work.',
      'website-design': 'A friendly, easy-to-use website that loads quickly on phones and walks Winter Springs customers straight to your phone number or contact form.',
    },
    testimonial: 'justin',
    processTitle: 'Three steps to get going',
    steps: [
      { t: 'See where you stand', d: "I go through your website and Google presence the way a Winter Springs customer would, and point out what's working and what isn't." },
      { t: 'Choose your priorities', d: 'You tell me what kind of work you want more of, and I lay out the services, timeline, and cost to get there.' },
      { t: 'Go live', d: 'I finish the work and publish it, then watch how your rankings and traffic respond in the weeks that follow.' },
    ],
    ctaTitle: 'See it before you decide',
    ctaText: 'Your free preview shows how a new website would present your business to Winter Springs customers. I\'ll send the link directly to your email, but if you prefer, we can go over it on a call or over coffee near the Town Center.',
    aboutTitle: 'One person on every project',
    aboutText: 'I\'m based in Lake Mary, a couple of towns over from Winter Springs, and I take each project from the first conversation through the finished work. Over more than seven years, I\'ve built websites and helped businesses improve how they show up in local search.',
    gbpHeading: 'Serving Winter Springs from Lake Mary, FL',
  },
];

// AI search: new for Appleseed (no Porchlight equivalent). Same section flow as Local SEO. No promises about
// placement in AI answers. Stats are sourced (BrightLocal 2026 surveys, SOCi Local Discovery Index 2026).
servicePages['ai-search'] = {
  name: 'AI search',
  h1: 'AI Search',
  audit: 'Free AI audit',
  ctaHref: '/free-audit',
  intro: 'AI search helps tools like ChatGPT, Gemini and Google\'s AI Overviews find accurate facts about your business, so they get your services and service area right when someone asks who to call.',
  bullets: [
    'Backed by <strong>strong Google rankings</strong>',
    'Clear facts AI tools can trust',
    'Ready for the questions customers ask',
  ],
  statsTitle: 'Neighbors are asking AI who to hire',
  statsIntro: 'More people now type a full question into ChatGPT or Google and read a short answer that names a few businesses. Those answers come from what the tools can find about you online: your website, your Google Business Profile, your reviews and your listings. When those details are thin or don\'t match, your business is easier to leave out.',
  stats: [
    { n: '45%', d: 'Of consumers use AI tools for local business recommendations', s: 'BrightLocal, 2026' },
    { n: '75%', d: 'Of people who found a business with AI checked Google or Maps before reaching out', s: 'BrightLocal, 2026' },
    { n: '67%', d: 'Of AI users have been given wrong information about a local business', s: 'SOCi, 2026' },
  ],
  successTitle: 'When the answers get it right',
  successParas: [
    'Good AI search work shows up as accurate answers. Ask about your line of work in your town, and the tools describe your services, your service area and your reviews the way you would.',
    'Since most people double-check on Google before they call, it works best alongside strong local rankings, so the business they read about is the one they find.',
  ],
  successItems: [
    { t: 'Accurate details.', d: 'Hours, services and towns described correctly.' },
    { t: 'Question-ready pages.', d: 'Clear answers to what customers ask before calling.' },
    { t: 'Search that backs it up.', d: 'A strong Google presence for the people who check.' },
  ],
  offerEyebrow: 'Where the work happens',
  offerTitle: 'AI search services',
  offers: [
    { icon: 'search', m: 'i-search', t: 'Google rankings first', d: 'Solid local SEO underneath, since AI answers often lean on pages that already rank.' },
    { icon: 'clipboard', m: 'i-shop', t: 'Matching business details', d: 'Name, address, phone, hours and services kept the same across your site, profile and listings.' },
    { icon: 'chat', m: 'i-chat', t: 'Question-and-answer content', d: 'Service pages and FAQs that answer what customers ask, in a form AI tools can quote.' },
    { icon: 'layers', m: 'i-code', t: 'Structured data', d: 'Schema that spells out your business, services and service area for machines to read.' },
    { icon: 'star', m: 'i-star', t: 'Reviews and mentions', d: 'A steady routine for reviews, plus listings on the sites AI tools tend to cite.' },
    { icon: 'map', m: 'i-pin', t: 'Service area pages', d: 'A page for each town you serve, so AI tools and Google connect your services to the right places.' },
  ],
  formTitle: 'Request your free AI audit',
  processTitle: 'How the AI search work runs',
  processIntro: 'The path is close to local SEO, geared toward AI answers: a free audit first, then search upgrades for your services and service areas, and pages that answer what your customers ask.',
  steps: [
    { t: 'Start with a free AI audit', d: 'The questions your customers ask go into ChatGPT, Gemini and Google, and the answers get recorded:', list: ['Whether your business comes up for your services and towns', 'What the tools say about your services and service area', 'Which competitors get named instead', 'Where the answers pull their facts from'], after: 'That gives you a snapshot of where you stand today.' },
    { t: 'Choose your services and service areas', d: 'Together we pick the services, towns and customer questions worth showing up for. You get the findings, a priority list and an estimate before any work starts.' },
    { t: 'Upgrade your site and listings', d: 'Business details get matched across your site, profile and listings, structured data gets added, and pages get tuned for the towns you serve.' },
    { t: 'Add answers to your site', d: 'New and updated pages answer real customer questions in a clear way that AI tools can quote.' },
    { t: 'Publish the updates', d: 'Your updated pages, details and listings go live, so AI tools and Google have accurate, complete information to draw on when customers ask about your services and towns.' },
  ],
  bio: {
    title: 'Search experience behind the answers',
    text: 'My AI search work grows out of the local SEO I have done for small businesses. It covers how AI tools describe your business: accurate details, helpful pages and regular checks on the answers. You work with me directly, from the first audit through the finished updates.',
    facts: [{ n: '200+', d: 'sites shaped for search' }, { n: '100%', d: 'of new sites seen on page one' }, { n: '7+', d: 'years following search' }],
  },
  pricing: {
    title: 'What AI search costs',
    paras: ['AI search work is scoped to your business: how many services and towns you cover, and how much needs fixing. It often pairs with local SEO, and your quote covers only what your business needs.'],
    card: { title: 'How pricing works', steps: ['A free audit of what AI tools say about you today', 'A plan for the pages and details AI tools read', 'A written quote before anything begins'] },
  },
  testimonial: 'david',
  faqTitle: 'Good to know',
  faqLede: ['Curious whether AI search fits your business? Call', 'and we\'ll talk it through.'],
  faqs: [
    { q: 'What is AI search?', a: 'It\'s any tool that answers a question with a written reply instead of a list of links, like ChatGPT, Gemini, Perplexity or the AI Overviews at the top of Google. People use them to ask who to hire, and the answers often name businesses.' },
    { q: 'Is this different from local SEO?', a: 'They overlap a lot. AI tools pull from many of the same places Google does, so <a href="/local-seo">local SEO</a> is the foundation. AI search work adds a focus on consistent facts, question-and-answer content and structured data that make your business easier for these tools to describe.' },
    { q: 'Can you make ChatGPT recommend my business?', a: 'No one can promise that. Each tool decides what to show, and the answers change. What I can do is keep the information the tools rely on accurate, complete and easy to find.' },
    { q: 'Do I need a new website for this?', a: 'Not always. If your current site can be edited, updates may be enough. If a <a href="/website-design">new website</a> would serve you better, you\'ll hear why and get to decide.' },
  ],
  finalTitle: 'Curious what AI says about you?',
  finalText: 'Request a free audit and see what AI tools say about your business today, plus what to fix first.',
  blogService: 'AI Search',
  postsTitle: 'More on AI search',
};
