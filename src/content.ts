// Every fact on the site lives here, so it can be checked and edited in one place.
// Nothing below is invented: projects, prices and process come from Olamilekan's own
// work and pricing. Leave a field out rather than fill it with a guess.

export const contact = {
  name: 'Olamilekan Ajose',
  shortName: 'Olamilekan',
  phoneDisplay: '(431) 335-7253',
  phoneHref: '+14313357253',
  email: 'Olamilekan6073@gmail.com',
  city: 'Winnipeg, MB',
  github: 'https://github.com/oajose6073',
  linkedin: 'https://www.linkedin.com/in/olamilekan-ajose-872a47208',
}

export const education = [
  { title: 'Application Development and Delivery Diploma', school: 'RRC Polytech', when: 'graduating May 2027' },
  { title: 'Trades Certificate in Electrical Applications', school: 'MITT', when: '' },
]

// In a credential body, {126} marks a number that counts up when it scrolls into view.
export const credentials: { title: string; body: string; link?: { label: string; href: string } }[] = [
  {
    title: 'Trained in the trades',
    body: 'Trades Certificate in Electrical Applications, MITT. I trained in a trade before I wrote code.',
  },
  {
    title: 'Full-stack developer',
    body: 'React, Next.js, TypeScript, Node.js, Supabase, Postgres, AWS. Studying Application Development at RRC Polytech.',
  },
  {
    title: 'Shipped for real clients',
    body: 'RG Prado Appliance Service, GracePlace Winnipeg and GracePlace Words, all live on the web.',
    link: { label: 'See the work', href: '#work' },
  },
  {
    title: 'I found my first client with my own tool',
    body: 'Prospect Finder, a Python tool using the Google Places API that found {126} Winnipeg businesses without a website. One became RG Prado.',
  },
]

export const trades = [
  'Electricians', 'Salons', 'Plumbers', 'Cafés', 'Painters', 'Barbers', 'Cleaners', 'Restaurants',
  'Towing', 'Daycares', 'Movers', 'Photographers', 'Appliance repair', 'Churches', 'Landscaping', 'Fitness trainers',
]

export type Project = {
  name: string
  kind: string
  badge?: string
  summary: string
  // Shorter versions for the smaller "Also built" cards.
  shortSummary?: string
  shortStack?: string[]
  features: string[]
  stack: string[]
  url?: string
  urlLabel?: string
  note?: string
}

// The first project is the large featured case study; the rest are the smaller cards.
export const projects: Project[] = [
  {
    name: 'RG Prado Appliance Service',
    kind: 'Business website',
    badge: 'My first client',
    summary:
      'A lead-generating site for a Winnipeg appliance repair business, with an interactive SVG stove-dial diagnostic, a photo slideshow and a lead form.',
    features: ['Stove-dial diagnostic', 'Photo slideshow', 'Lead form'],
    stack: ['HTML', 'CSS', 'JavaScript', 'SVG', 'Formspree', 'GitHub Pages'],
    url: 'https://rgpradoappliance.ca/',
    urlLabel: 'rgpradoappliance.ca',
  },
  {
    name: 'GracePlace Winnipeg',
    kind: 'Church website',
    summary:
      'A multi-page church website with a slideshow home page, a ride request form, a giving page, and sermons pulled in with the YouTube Data API.',
    shortSummary: 'A multi-page church website with sermons from YouTube, a ride request form and a giving page.',
    shortStack: ['HTML', 'CSS', 'JavaScript', 'YouTube Data API'],
    features: ['Slideshow home page', 'Ride request form', 'Giving page', 'Sermons from YouTube', 'Ask a question form', 'Light and dark mode'],
    stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Actions', 'YouTube Data API'],
    url: 'https://graceplacewpg.ca/',
    urlLabel: 'graceplacewpg.ca',
  },
  {
    name: 'GracePlace Words',
    kind: 'Members-only app',
    summary:
      "A members-only app that records and transcribes words shared at the church's hybrid meetings, with pastoral review before anything is published.",
    shortSummary: 'A members-only app that records and transcribes words shared at church meetings, with review before anything is published.',
    shortStack: ['Next.js', 'TypeScript', 'Supabase', 'OpenAI'],
    features: ['Google and email sign-in', 'Editor and pastor roles', 'Review queue', 'Search by name and date'],
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'Postgres RLS', 'OpenAI', 'ffmpeg', 'Resend', 'Vercel'],
    note: 'Invite only. The preview here is an illustration, not a screenshot.',
  },
]

export const services = [
  {
    n: '01',
    tag: 'Starter',
    title: 'A one-page site, live in 48 hours',
    price: { prefix: '', amount: 350, countUp: true },
    unit: 'one time',
    points: [
      'Your services, photos and a call button',
      'Quote form that sends requests to your email',
      'Live within 48 hours of getting your photos',
      'First year of hosting included',
    ],
    cta: 'Get your free preview',
    featured: true,
  },
  {
    n: '02',
    tag: 'Full build',
    title: 'A website for your business',
    price: { prefix: 'from', amount: 600, countUp: true },
    unit: 'to build',
    points: [
      'Up to 5 pages',
      'Mobile friendly site with your services and photos',
      'Quote form that sends requests to your email',
      'Google Business Profile set up',
      'Domain registered in your name',
      'AI assistant add-on available',
    ],
    cta: 'Get a free preview',
    featured: false,
  },
  {
    n: '03',
    tag: 'Fix or refresh',
    title: 'Already have a site?',
    price: { prefix: 'from', amount: 250, countUp: false },
    unit: '',
    points: [
      'Broken booking pages and forms fixed',
      'Your domain pointed where it should go',
      'A dated design brought up to date',
      'Branded email on your own domain',
    ],
    cta: 'Ask about your site',
    featured: false,
  },
  {
    n: '04',
    tag: 'Care plan',
    title: 'Hosting and changes',
    price: { amount: 35, countUp: true },
    unit: 'per month',
    points: [
      'Hosting, domain renewal and backups',
      'Security updates',
      'Up to 30 minutes of changes a month',
      'Or $350 a year, paid once',
    ],
    cta: 'See what is included',
    featured: false,
  },
]

export const steps = [
  {
    n: '01',
    title: 'A free preview',
    body: 'I look at your business, your services and how customers find you, then send you a preview of your homepage. No charge, no commitment.',
  },
  {
    n: '02',
    title: 'Your changes and photos',
    body: 'You tell me what to change and send your job photos. Real pictures of your work are what win customers, so this is the part that matters.',
  },
  {
    n: '03',
    title: 'Live on your domain',
    body: 'Half up front, half when it goes live. The domain is registered in your name, and the first version is with you within a week of the deposit.',
  },
]

export const faqs = [
  {
    q: 'Kijiji already gets me work. Why do I need a website?',
    a: 'Kijiji reaches homeowners. Property managers, contractors and commercial customers want a link they can check and forward to whoever signs off, and an ad expires.',
  },
  {
    q: 'Do I own the website?',
    a: 'Yes. The domain is registered in your name, so it stays yours no matter what happens with me.',
  },
  {
    q: 'What does the monthly plan cover?',
    a: 'Hosting, your domain, backups and security updates. When you want a photo or a phone number changed, you text me and it gets done.',
  },
  {
    q: 'What if I do not like the preview?',
    a: 'Then you have lost nothing. Tell me what to change, or walk away. The preview is free.',
  },
  {
    q: 'What is the AI assistant?',
    a: 'An optional add-on. It answers common questions on your site, collects a customer\'s details and texts you the job. You decide what it says, and anything it cannot answer comes straight to you.',
  },
]

// Section headings. `n` is the eyebrow number; `accent` renders in the serif italic.
// Eyebrows read "01 · Selected work": no dashes in visible text.
export const eyebrowSeparator = '·'

export const sections = {
  work: {
    n: '01',
    eyebrow: 'Selected work',
    title: 'Real sites,',
    accent: 'built\u00A0by\u00A0me.', // non-breaking spaces keep the accent on one line
    intro: 'A site for a local appliance repair business, plus a website and a members-only app for a Winnipeg church. All built by me.',
  },
  about: {
    n: '02',
    eyebrow: 'About me',
    title: 'Trained in the trades.',
    accent: 'Building for them now.',
    intro: `I'm ${contact.name}, a web developer in ${contact.city}. I design and build fast, modern websites for Winnipeg small businesses, especially the trades.`,
  },
  why: {
    n: '03',
    eyebrow: 'Why work with me',
    title: 'Built for people who would rather',
    accent: 'be on the job.',
    intro: 'You run the business. I handle the website, from the first preview to every change after, and you deal with me directly.',
  },
  process: { n: '04', eyebrow: 'How it works', title: 'Three steps.', accent: 'No guesswork.' },
  services: {
    n: '05',
    eyebrow: 'Services and pricing',
    title: 'Clear prices.',
    accent: 'No surprises.',
    intro: 'Half up front and half when it goes live.',
  },
  faq: {
    n: '06',
    eyebrow: 'FAQ',
    title: 'Questions people',
    accent: 'ask',
    intro: { before: 'Anything else, just ', link: 'text me', after: '.' },
  },
}

export const nav = {
  links: [
    { href: '#work', label: 'Work' },
    { href: '#about', label: 'About' },
    { href: '#why', label: 'Why me' },
    { href: '#services', label: 'Services' },
    { href: '#faq', label: 'FAQ' },
  ],
  cta: 'Text me',
  darkModeLabel: 'Dark mode',
}

export const hero = {
  status: 'Open for new projects',
  // Split into words for the reveal. Words with `accent` render in the serif italic.
  headline: [
    { text: 'Websites' },
    { text: 'as' },
    { text: 'good' },
    { text: 'as' },
    { text: 'the work', accent: 'orange' },
    { text: 'you do.', accent: 'ink' },
  ] as { text: string; accent?: 'orange' | 'ink' }[],
  lead: 'I design and build fast, modern websites for Winnipeg small businesses, especially the trades. You see a free preview of your homepage before you spend a dollar.',
  primaryCta: 'Get your free preview',
  secondaryCta: 'See my work',
  liveLabel: 'Live',
  // The address shown in the laptop's URL bar, and the site in its screenshot.
  laptopUrl: 'rgpradoappliance.ca',
  laptopAlt: 'A laptop showing rgpradoappliance.ca, a site built by me, and a phone showing an example of a small business site',
  chips: [
    { title: 'New quote request', sub: 'Sent from your website' },
    { title: 'Google Business Profile', sub: 'Set up and on the map' },
    { title: 'Domain in your name', sub: 'yourbusiness.ca' },
  ],
  // Illustration of an example client site inside the phone mockup.
  samplePhone: {
    business: 'Your Business',
    tagline: 'Your services, one tap away',
    call: 'Call now',
    services: ['Our services', 'Photos of our work', 'Reviews'],
    form: 'Request a quote',
    send: 'Send',
  },
}

export const work = {
  marqueeLabel: 'Who I build for',
  builtWith: 'Built with',
  alsoBuilt: 'Also built',
  // Scroll recording of the featured site (made by scripts/record-site.mjs). Paths are inside public/.
  featuredVideo: {
    src: 'work/rgprado.mp4',
    poster: 'work/rgprado.jpg',
    label: 'Video scrolling through the RG Prado Appliance Service homepage',
    pause: 'Pause video',
    play: 'Play video',
  },
  graceplaceAlt: 'The GracePlace Winnipeg homepage',
  // Illustration of the GracePlace Words app (not a screenshot).
  appMock: {
    brand: 'GracePlace',
    tabs: ['Feed', 'Review queue', 'Members'],
    search: 'Search by name or date',
    rows: ['Word from Sunday meeting', 'Word from Wednesday prayer', 'Word from Sunday meeting'],
    pending: 'Pending review',
    approved: 'Approved',
    lock: 'Invite only. Sign in with Google or an email link.',
  },
}

export const educationLabel = 'EDU'
export const portraitAlt = `Portrait of ${contact.name}`

export const why = {
  preview: {
    title: 'See it before you pay',
    body: 'I build a preview of your homepage for free, with your real services and phone number. If you do not like it, you have lost nothing.',
  },
  own: {
    title: 'You own it',
    body: 'The domain is registered in your name, so the site stays yours no matter what.',
    domain: 'yourbusiness.ca',
    stamp: 'Registered to: you',
  },
  phones: { title: 'Built for phones', body: 'A tap to call button and a quote form that sends requests to your email.' },
  assistant: {
    title: 'An assistant that answers at 2 a.m.',
    body: "Optional. It answers common questions, collects the customer's details and texts you the job. You decide what it says.",
    chat: ['Do you move skid steers?', 'Yes. What is the pickup address?', '1200 Main St, today if possible'],
    done: 'Job details texted to you',
  },
  local: { title: 'Local and direct', body: 'Based in Winnipeg. You text me, not a ticket system.', pin: 'Winnipeg' },
}

export const startHere = 'Start here'

export const contactPanel = {
  title: 'Want to see',
  accent: 'yours?',
  lead: 'Text me your business name and I will send you a free preview of your homepage. No cost, no obligation.',
  text: 'Text',
  call: 'Call',
  email: 'Email',
}

export const footer = {
  tagline: `Web developer in ${contact.city}`,
  links: [
    { href: '#work', label: 'Work' },
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Pricing' },
    { href: '#contact', label: 'Contact' },
    { href: contact.github, label: 'GitHub' },
    { href: contact.linkedin, label: 'LinkedIn' },
  ],
  copyright: `© 2026 ${contact.name}`,
}

// Site-wide switches.
export const settings = {
  // The v3 cream dot cursor was removed: the site uses the normal system cursor.
  customCursor: false,
}
