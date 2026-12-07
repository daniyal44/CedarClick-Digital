// Central photography registry.
//
// Every photo is served from Unsplash's CDN (images.unsplash.com), which is
// allow-listed in next.config.mjs. Keeping the URLs in one file makes it easy
// to swap art direction later without touching page code, and avoids the same
// photo drifting into two unrelated contexts.
//
// The images are used as editorial art direction, not as proof. No photo is
// captioned as a named client, team member or result. Photography is sourced
// from Unsplash and used under the Unsplash License.

const unsplash = (id, width = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`

// Default social-share image (1200 × 630). Kept as a dedicated crop so link
// previews do not depend on card-sized variants.
export const socialImage = {
  src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&h=630&q=80',
  alt: 'Cedar Click — a senior digital marketing team working together',
}

export const photos = {
  teamTable: {
    src: unsplash('photo-1522071820081-009f0129c71c'),
    alt: 'A small team working together around a shared table',
  },
  teamMeeting: {
    src: unsplash('photo-1521737711867-e3b97375f902'),
    alt: 'Colleagues reviewing work together in a bright office',
  },
  collaboration: {
    src: unsplash('photo-1521737604893-d14cc237f11d'),
    alt: 'Team members collaborating at a desk with laptops',
  },
  office: {
    src: unsplash('photo-1497366754035-f200968a6e72'),
    alt: 'A calm, light-filled studio workspace',
  },
  desk: {
    src: unsplash('photo-1486312338219-ce68d2c6f44d'),
    alt: 'A laptop and notebook set up for focused work',
  },
  workshop: {
    src: unsplash('photo-1552664730-d307ca884978'),
    alt: 'A strategy workshop with notes and sticky notes on the wall',
  },
  whiteboard: {
    src: unsplash('photo-1533750349088-cd871a92f312'),
    alt: 'A whiteboard covered in campaign planning notes',
  },
  marketing: {
    src: unsplash('photo-1557804506-669a67965ba0'),
    alt: 'A marketing team discussing performance in a meeting',
  },
  analytics: {
    src: unsplash('photo-1460925895917-afdab827c52f'),
    alt: 'A laptop showing a performance analytics dashboard',
  },
  dashboard: {
    src: unsplash('photo-1551288049-bebda4e38f71'),
    alt: 'Charts and metrics displayed on a monitor',
  },
  code: {
    src: unsplash('photo-1555066931-4365d14bab8c'),
    alt: 'Source code on a dark screen during a technical build',
  },
  writing: {
    src: unsplash('photo-1455390582262-044cdead277a'),
    alt: 'Hands writing editorial notes in a notebook',
  },
  notes: {
    src: unsplash('photo-1488190211105-8b0e65b80b4e'),
    alt: 'A notebook, pen and coffee on a desk',
  },
  design: {
    src: unsplash('photo-1558655146-9f40138edfeb'),
    alt: 'A designer arranging colour and type studies',
  },
  webdesign: {
    src: unsplash('photo-1547658719-da2b51169166'),
    alt: 'A designer working on a website layout on screen',
  },
  ecommerce: {
    src: unsplash('photo-1556742049-0cfed4f6a45d'),
    alt: 'A customer completing an online payment',
  },
  retail: {
    src: unsplash('photo-1441986300917-64674bd600d8'),
    alt: 'A bright independent retail store',
  },
  social: {
    src: unsplash('photo-1611162617213-7d7a39e9b1d7'),
    alt: 'A phone showing social media apps',
  },
  video: {
    src: unsplash('photo-1574717024653-61fd2cf4d44d'),
    alt: 'A camera set up for a video shoot',
  },
  email: {
    src: unsplash('photo-1596526131083-e8c633c948d2'),
    alt: 'A laptop showing an email inbox',
  },
  search: {
    src: unsplash('photo-1432888622747-4eb9a8efeb07'),
    alt: 'A person researching on a laptop',
  },
  ai: {
    src: unsplash('photo-1677442136019-21780ecad995'),
    alt: 'An abstract visual representing artificial intelligence',
  },
  robot: {
    src: unsplash('photo-1620712943543-bcc4688e7485'),
    alt: 'A robot hand reaching toward a human hand',
  },
  news: {
    src: unsplash('photo-1504711434969-e33886168f5c'),
    alt: 'Newspapers and headlines laid out on a table',
  },
  professional: {
    src: unsplash('photo-1454165804606-c3d57bc86b40'),
    alt: 'A professional reviewing a document at a meeting table',
  },
  startup: {
    src: unsplash('photo-1559136555-9303baea8ebd'),
    alt: 'A startup team working in a shared space',
  },
  finance: {
    src: unsplash('photo-1611974789855-9c2a0a7236a3'),
    alt: 'Financial charts on a trading screen',
  },
  realestate: {
    src: unsplash('photo-1560518883-ce09059eeffa'),
    alt: 'A set of house keys handed over at a property',
  },
  healthcare: {
    src: unsplash('photo-1576091160399-112ba8d25d1d'),
    alt: 'A clinician speaking with a patient',
  },
  education: {
    src: unsplash('photo-1523050854058-8df90110c9f1'),
    alt: 'Graduates celebrating outside a university building',
  },
  hospitality: {
    src: unsplash('photo-1517248135467-4c7edcad34c4'),
    alt: 'A warmly lit restaurant interior ready for service',
  },
  travel: {
    src: unsplash('photo-1488646953014-85cb44e25828'),
    alt: 'A traveller looking out over a landscape',
  },
  nonprofit: {
    src: unsplash('photo-1532629345422-7515f3d16bb6'),
    alt: 'Volunteers working together at a community project',
  },
  manufacturing: {
    src: unsplash('photo-1581091226825-a6a2a5aee158'),
    alt: 'An engineer inspecting equipment on a production floor',
  },
  contact: {
    src: unsplash('photo-1423666639041-f56000c27a9a'),
    alt: 'A desk set up for writing and correspondence',
  },
  cro: {
    src: unsplash('photo-1553877522-43269d4ea984'),
    alt: 'Two colleagues reviewing a landing page together',
  },
}

export const homeCollage = [photos.teamTable, photos.analytics, photos.workshop]

export const projectImages = {
  'b2b-saas-search-visibility': photos.analytics,
  'ecommerce-paid-and-lifecycle': photos.ecommerce,
  'multi-location-local-seo': photos.retail,
  'b2b-content-authority': photos.writing,
  'reputation-and-trust-programme': photos.news,
  'website-redesign-and-cro': photos.webdesign,
}

export const postImages = {
  // Cedar Notes (blog)
  'google-ai-mode-changed-the-click': photos.ai,
  'five-blocks-of-an-answer-ready-page': photos.notes,
  'stop-reporting-average-position': photos.dashboard,
  'geo-audit-what-ai-says-about-your-brand': photos.robot,
  'landing-page-test-before-ad-spend': photos.cro,
  'email-deliverability-is-revenue-work': photos.email,
  '100-services-is-a-diagnostic': photos.whiteboard,
  'tracking-ai-answer-visibility': photos.analytics,
  // Articles (deep dives)
  'digital-marketing-a-to-z': photos.design,
  'seo-complete-guide-2026': photos.search,
  'answer-engine-optimization-guide': photos.writing,
  'generative-engine-optimization-guide': photos.ai,
  'technical-seo-checklist-javascript': photos.code,
  'local-seo-multi-location-playbook': photos.retail,
  'google-ads-structure-creative-measurement': photos.marketing,
  'content-strategy-in-ai-search-era': photos.notes,
  'cro-90-day-experimentation': photos.cro,
  'email-lifecycle-revenue-guide': photos.email,
  'analytics-measurement-stack-2026': photos.dashboard,
  'brand-positioning-framework': photos.design,
}

export const industryImages = {
  'real-estate': photos.realestate,
  healthcare: photos.healthcare,
  saas: photos.code,
  ecommerce: photos.ecommerce,
  education: photos.education,
  finance: photos.finance,
  hospitality: photos.hospitality,
  'professional-services': photos.professional,
  manufacturing: photos.manufacturing,
  nonprofit: photos.nonprofit,
  travel: photos.travel,
  startups: photos.startup,
}

export const categoryImages = {
  search: photos.search,
  paid: photos.marketing,
  content: photos.writing,
  social: photos.social,
  lifecycle: photos.email,
  web: photos.webdesign,
  ai: photos.ai,
  creative: photos.video,
  strategy: photos.whiteboard,
  analytics: photos.dashboard,
  reputation: photos.news,
  industries: photos.professional,
}

export function projectImage(slug) {
  return projectImages[slug] || photos.analytics
}

export function postImage(slug) {
  return postImages[slug] || photos.notes
}

export function industryImage(slug) {
  return industryImages[slug] || photos.professional
}

export function categoryImage(slug) {
  return categoryImages[slug] || photos.desk
}
