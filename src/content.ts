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

export const credentials = [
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
    body: 'GracePlace Winnipeg, GracePlace Words and RG Prado Appliance Service, all live on the web.',
  },
  {
    title: 'I found my first client with my own tool',
    body: 'Prospect Finder, a Python tool using the Google Places API that found 126 Winnipeg businesses without a website. One became RG Prado.',
  },
]

export const trades = [
  'Electricians', 'Plumbers', 'Painters', 'Renovators', 'Cleaners', 'Towing',
  'Movers', 'Appliance repair', 'Churches', 'Drywall', 'Flooring', 'Landscaping',
]

export type Project = {
  name: string
  kind: string
  badge?: string
  summary: string
  features: string[]
  stack: string[]
  url?: string
  urlLabel?: string
  note?: string
}

export const projects: Project[] = [
  {
    name: 'GracePlace Winnipeg',
    kind: 'Church website',
    summary:
      'A multi-page church website with a slideshow home page, a ride request form, a giving page, and sermons pulled in with the YouTube Data API.',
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
    features: ['Google and email sign-in', 'Editor and pastor roles', 'Review queue', 'Search by name and date'],
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'Postgres RLS', 'OpenAI', 'ffmpeg', 'Resend', 'Vercel'],
    note: 'Invite only. The preview here is an illustration, not a screenshot.',
  },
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
]

export const services = [
  {
    n: '01',
    tag: 'New website',
    title: 'A website for your business',
    price: '$600',
    unit: 'to build',
    points: [
      'Mobile friendly site with your services and photos',
      'Quote form that sends requests to your email',
      'Google Business Profile set up',
      'Domain registered in your name',
    ],
    cta: 'Get a free preview',
    featured: true,
  },
  {
    n: '02',
    tag: 'Fix or refresh',
    title: 'Already have a site?',
    price: 'from $250',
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
    n: '03',
    tag: 'Care plan',
    title: 'Hosting and changes',
    price: '$35',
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
