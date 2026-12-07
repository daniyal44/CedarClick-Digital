export const industries = [
  {
    slug: 'real-estate',
    title: 'Real Estate Marketing',
    shortTitle: 'Real Estate',
    icon: 'home',
    tone: 'emerald',
    description:
      'Search, paid lead generation and enquiry follow-up for developers, agencies and brokers working with long consideration cycles.',
    intro:
      'Property buyers research for weeks or months before contacting an agent. The marketing job is to stay visible through that research, capture intent accurately and follow up without overwhelming the buyer.',
    challenges: [
      'Project and location searches are highly local and competitive.',
      'Lead quality varies wildly between portals, paid social and search.',
      'Slow follow-up loses buyers who are still comparing options.',
    ],
    approach: [
      'Build location and project pages around real buyer questions, not brochure copy.',
      'Separate investor, end-user and tenant intent so campaigns and landing pages match.',
      'Connect forms and CRM stages so follow-up reflects budget, timeline and location fit.',
    ],
    serviceSlugs: ['local-seo', 'google-ads', 'landing-page-design', 'lead-nurturing', 'crm-setup'],
    faqs: [
      ['Do you work with individual agents?', 'Yes, though the programme is usually more efficient for teams and developers with multiple listings.'],
      ['How do you improve lead quality?', 'Better qualification, clearer offer language and CRM routing based on budget, timeline and location fit.'],
    ],
  },
  {
    slug: 'healthcare',
    title: 'Healthcare Marketing',
    shortTitle: 'Healthcare',
    icon: 'stethoscope',
    tone: 'sky',
    description:
      'Patient-focused search, service pages, appointment journeys and reputation work for clinics, practices and health brands.',
    intro:
      'Healthcare buyers need clarity and trust before they book. Marketing has to respect privacy, advertising rules and the anxiety that often sits behind a search.',
    challenges: [
      'Service and condition searches need accurate, patient-friendly explanations.',
      'Appointment forms and routing often create friction or misdirected enquiries.',
      'Reviews and local visibility influence trust before a first contact.',
    ],
    approach: [
      'Build clear service, condition and location pages reviewed by the client’s clinical or compliance lead.',
      'Reduce appointment friction with short forms, location routing and automated confirmations.',
      'Run an ethical review programme with response guidance and escalation rules.',
    ],
    serviceSlugs: ['local-seo', 'seo', 'web-design', 'conversion-rate-optimization', 'review-management'],
    faqs: [
      ['Are you familiar with healthcare advertising rules?', 'We work within common privacy and advertising constraints and involve your compliance lead. We are not a legal adviser.'],
      ['Can you market elective services?', 'Yes, with careful attention to claims, consent and platform policies.'],
    ],
  },
  {
    slug: 'saas',
    title: 'SaaS Marketing',
    shortTitle: 'SaaS',
    icon: 'cloud',
    tone: 'brand',
    description:
      'Positioning, search visibility, content, paid acquisition and lifecycle marketing for B2B and product-led SaaS teams.',
    intro:
      'SaaS buyers compare, trial and churn. Marketing has to connect acquisition messaging to activation and retention, not stop at the signup.',
    challenges: [
      'Product categories are crowded and comparison searches are dominated by review sites.',
      'Trial signups do not always become activated or retained customers.',
      'Content often explains features rather than the buyer’s problem.',
    ],
    approach: [
      'Clarify the ICP, use case and positioning before scaling acquisition.',
      'Build comparison, alternative, integration and problem-led content around real buyer questions.',
      'Connect lifecycle messaging and reporting to activation and retention, not just trials.',
    ],
    serviceSlugs: ['seo', 'answer-engine-optimization', 'content-strategy', 'linkedin-ads', 'email-marketing', 'marketing-dashboards'],
    faqs: [
      ['Do you work with product-led growth?', 'Yes. We connect acquisition messaging to the activation moment and the data that proves it happened.'],
      ['How do you measure SaaS marketing?', 'Qualified pipeline, trial-to-paid, activation, CAC payback and net revenue retention, depending on the model.'],
    ],
  },
  {
    slug: 'ecommerce',
    title: 'E-commerce Marketing',
    shortTitle: 'E-commerce',
    icon: 'bag',
    tone: 'amber',
    description:
      'Acquisition, conversion and retention for online stores, with measurement that accounts for margin and repeat purchase.',
    intro:
      'E-commerce growth is not a single ROAS number. It is the balance between acquisition cost, conversion, repeat purchase and contribution margin.',
    challenges: [
      'Platform ROAS can over-credit demand that would have converted anyway.',
      'Email and lifecycle revenue are often underdeveloped.',
      'Product and collection pages leak conversion on mobile.',
    ],
    approach: [
      'Separate acquisition, brand and retargeting so spend is judged honestly.',
      'Build lifecycle flows around the real repurchase cycle.',
      'Improve product discovery, mobile checkout and measurement together.',
    ],
    serviceSlugs: ['ecommerce-seo', 'google-ads', 'meta-ads', 'email-marketing', 'conversion-rate-optimization', 'shopify-development'],
    faqs: [
      ['Can you improve ROAS?', 'Often, but ROAS alone can mislead. We optimise contribution margin and repeat revenue as well.'],
      ['Do you manage Amazon too?', 'Yes, as a separate channel with its own listing and advertising strategy.'],
    ],
  },
  {
    slug: 'education',
    title: 'Education Marketing',
    shortTitle: 'Education',
    icon: 'graduation',
    tone: 'violet',
    description:
      'Programme visibility, enquiry generation and nurture for schools, universities, course providers and edtech teams.',
    intro:
      'Education demand follows intake cycles and involves students, parents and advisers. Trust and clear programme information matter more than aggressive promotion.',
    challenges: [
      'Programme pages often omit fees, eligibility, outcomes and location details.',
      'Enquiries arrive in bursts around intake deadlines.',
      'Applicants need nurture over weeks or months.',
    ],
    approach: [
      'Answer the practical questions buyers ask before they enquire.',
      'Plan campaigns around intake periods and qualification requirements.',
      'Use email and CRM flows to nurture applicants without losing the human element.',
    ],
    serviceSlugs: ['seo', 'google-ads', 'content-strategy', 'lead-nurturing', 'crm-setup'],
    faqs: [
      ['Do you work with local and international student markets?', 'Yes, with market-specific messaging, search behaviour and compliance awareness.'],
      ['Can you support agent channels?', 'We can create partner-ready assets and track enquiries, while your team manages agent relationships.'],
    ],
  },
  {
    slug: 'finance',
    title: 'Finance Marketing',
    shortTitle: 'Finance',
    icon: 'landmark',
    tone: 'emerald',
    description:
      'Trust-led search, content, acquisition and lifecycle marketing for fintech, advisers and financial brands.',
    intro:
      'Financial buyers are cautious. Clear explanations, visible security and compliant communication matter more than clever campaigns.',
    challenges: [
      'Complex products are hard to explain without jargon.',
      'Compliance review can slow campaign delivery.',
      'Trust signals are often buried or inconsistent.',
    ],
    approach: [
      'Build plain-language explainers and comparison content.',
      'Create a review-aware creative workflow with your compliance team.',
      'Make security, regulatory information and team credibility visible.',
    ],
    serviceSlugs: ['seo', 'content-strategy', 'google-ads', 'email-marketing', 'web-design'],
    faqs: [
      ['Do you understand financial promotions rules?', 'We work with your compliance team and build review into the workflow. We are not a regulated adviser.'],
      ['Can you market high-consideration products?', 'Yes. Long consideration cycles need content, proof and nurture rather than aggressive direct response.'],
    ],
  },
  {
    slug: 'hospitality',
    title: 'Hospitality Marketing',
    shortTitle: 'Hospitality',
    icon: 'utensils',
    tone: 'coral',
    description:
      'Local search, reviews, social content and direct-booking journeys for restaurants, hotels and hospitality groups.',
    intro:
      'Hospitality decisions are local, visual and often made on a phone. Maps, reviews, menus and booking friction decide whether attention becomes a visit.',
    challenges: [
      'Maps and directory information drift out of date.',
      'Reviews and photos shape trust before a booking.',
      'Third-party platforms capture demand and margin.',
    ],
    approach: [
      'Keep profiles, menus and location details accurate and current.',
      'Build a review and response routine that fits daily operations.',
      'Improve direct-booking pages and mobile conversion.',
    ],
    serviceSlugs: ['local-seo', 'google-business-profile', 'review-management', 'social-media-management', 'web-design'],
    faqs: [
      ['Do you manage delivery-platform presence?', 'We advise on positioning and offers and can coordinate with your delivery partners, though we do not manage their accounts directly.'],
      ['Can you work with multiple locations?', 'Yes, with shared brand systems and location-level calendars.'],
    ],
  },
  {
    slug: 'professional-services',
    title: 'Professional Services Marketing',
    shortTitle: 'Professional Services',
    icon: 'briefcase',
    tone: 'sky',
    description:
      'Search, thought leadership, content and nurture for law firms, consultancies, accountants and B2B service providers.',
    intro:
      'Professional services buyers choose people and proof. Marketing has to make expertise visible, explain the process and reduce the perceived risk of switching.',
    challenges: [
      'Expertise is trapped in individual relationships and not published.',
      'Service pages sound identical to competitors.',
      'Long sales cycles depend on trust and referral.',
    ],
    approach: [
      'Turn practitioner knowledge into useful, named content.',
      'Clarify service scope, process and who it is for.',
      'Build nurture and referral paths that respect the relationship.',
    ],
    serviceSlugs: ['seo', 'content-strategy', 'thought-leadership', 'linkedin-ads', 'email-marketing'],
    faqs: [
      ['Can you write for our experts?', 'Yes, through interviews and ghostwriting. They approve every piece and remain the author.'],
      ['Do you work with small practices?', 'Yes. We scope the programme to the team and the market.'],
    ],
  },
  {
    slug: 'manufacturing',
    title: 'Manufacturing Marketing',
    shortTitle: 'Manufacturing',
    icon: 'factory',
    tone: 'amber',
    description:
      'Technical SEO, product content, distributor support and B2B lead generation for manufacturers and industrial suppliers.',
    intro:
      'Manufacturing buyers search for specifications, compatibility and suppliers. Marketing needs technical accuracy and a clear path from specification to enquiry.',
    challenges: [
      'Product catalogues are large and poorly structured for search.',
      'Specifications live in PDFs instead of crawlable pages.',
      'Sales relies on distributors and trade shows.',
    ],
    approach: [
      'Structure product and specification pages for search and comparison.',
      'Build content around applications, compatibility and procurement questions.',
      'Support distributors with shared assets and enquiry tracking.',
    ],
    serviceSlugs: ['technical-seo', 'ecommerce-seo', 'content-strategy', 'google-ads', 'marketing-dashboards'],
    faqs: [
      ['Can you work with a large product catalogue?', 'Yes. We prioritise revenue-critical pages and use structured templates and data feeds for the long tail.'],
      ['Do you understand technical specifications?', 'We interview your engineers and use your documentation. Accuracy is reviewed by your team before publication.'],
    ],
  },
  {
    slug: 'nonprofit',
    title: 'Nonprofit Marketing',
    shortTitle: 'Non-profit',
    icon: 'handshake',
    tone: 'emerald',
    description:
      'Search visibility, storytelling, donor nurture and campaign support for nonprofits and mission-driven organisations.',
    intro:
      'Nonprofits need reach without wasting limited budgets. Clear storytelling, search visibility and a respectful donor journey matter more than volume.',
    challenges: [
      'Small teams manage many channels.',
      'Donor and volunteer journeys are often fragmented.',
      'Impact is hard to communicate without jargon.',
    ],
    approach: [
      'Focus on the questions donors, volunteers and beneficiaries actually ask.',
      'Build a simple nurture and stewardship journey.',
      'Measure meaningful actions, not vanity reach.',
    ],
    serviceSlugs: ['seo', 'content-strategy', 'email-marketing', 'google-ads', 'social-media-management'],
    faqs: [
      ['Do you offer nonprofit rates?', 'Scope and pricing are agreed per engagement. Tell us about your budget and constraints and we will be honest about what is realistic.'],
      ['Can you help with grant or campaign pages?', 'Yes. We build clear campaign and programme pages with measurable actions.'],
    ],
  },
  {
    slug: 'travel',
    title: 'Travel & Tourism Marketing',
    shortTitle: 'Travel',
    icon: 'plane',
    tone: 'sky',
    description:
      'Destination search, content, paid campaigns and booking journeys for travel brands, hotels and tour operators.',
    intro:
      'Travel demand is seasonal, visual and heavily researched. Winning requires visibility across inspiration, comparison and booking searches.',
    challenges: [
      'Demand is seasonal and volatile.',
      'OTAs dominate many destination searches.',
      'Booking journeys lose people on mobile.',
    ],
    approach: [
      'Build destination and itinerary content around real planning questions.',
      'Plan paid media around seasonality and booking windows.',
      'Reduce booking friction and improve mobile performance.',
    ],
    serviceSlugs: ['seo', 'content-strategy', 'google-ads', 'meta-ads', 'conversion-rate-optimization'],
    faqs: [
      ['Can you work with seasonal budgets?', 'Yes. We plan around booking windows and reduce spend when demand is naturally low.'],
      ['Do you work with tour operators?', 'Yes, including itinerary pages, enquiry journeys and direct-booking optimisation.'],
    ],
  },
  {
    slug: 'startups',
    title: 'Startup Marketing',
    shortTitle: 'Startups',
    icon: 'rocket',
    tone: 'coral',
    description:
      'Focused positioning, channel experiments and early traction work for startups that need evidence before scaling spend.',
    intro:
      'Early-stage marketing is about learning, not building a twelve-month programme. The goal is to test the riskiest assumption cheaply and decide what deserves investment.',
    challenges: [
      'Positioning is still being discovered.',
      'Budget is limited and must produce learning quickly.',
      'Founders are close to the product but not always to the buyer.',
    ],
    approach: [
      'Define the riskiest assumption and the cheapest test that could disprove it.',
      'Build a credible message and conversion path for the first audience.',
      'Run two or three focused channel experiments with clear success criteria.',
    ],
    serviceSlugs: ['marketing-audit', 'growth-strategy', 'landing-page-design', 'content-strategy', 'marketing-dashboards'],
    faqs: [
      ['We have no budget. Can you still help?', 'We can scope a focused sprint, but meaningful marketing requires some investment. We will tell you honestly what is realistic.'],
      ['Do you work on equity or revenue share?', 'No. We work on defined fees so our advice stays independent.'],
    ],
  },
]

export function getIndustry(slug) {
  return industries.find((industry) => industry.slug === slug)
}

export const industrySlugs = industries.map((industry) => industry.slug)
