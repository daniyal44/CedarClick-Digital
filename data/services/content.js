import { s } from './_helper'

export const contentServices = [
  s('content-strategy', 'Content Strategy', {
    tagline: 'A publishing plan tied to revenue, not a calendar.',
    summary:
      'Content strategy that connects audience questions, business goals and distribution. We define the themes, formats, owners and measures that make content a compounding asset instead of a monthly obligation.',
    icon: 'compass',
    timeline: '3–5 weeks',
    featured: true,
    stats: [['1', 'content operating model'], ['90-day', 'publishing plan'], ['A–Z', 'funnel coverage']],
    deliverables: [
      ['Audience & demand research', 'Interviews, search data and sales conversations turned into real content priorities.'],
      ['Content pillars & clusters', 'A structure that builds topical authority and makes internal linking obvious.'],
      ['Editorial operating model', 'Roles, workflow, cadence and a brief template your team can actually run.'],
      ['Distribution plan', 'How each piece is repurposed across search, email, social and sales.'],
      ['Measurement framework', 'Assisted conversions, qualified traffic and pipeline influence defined up front.'],
    ],
    faqs: [
      ['How much content do we need to publish?', 'Consistency matters more than volume. We agree a cadence your team can sustain, then increase it only when quality holds.'],
      ['Will this work if we have a small team?', 'Yes. The strategy is designed around your real capacity, with repurposing and prioritisation built in.'],
    ],
  }),
  s('copywriting', 'Copywriting', {
    tagline: 'Clear writing that moves people to act.',
    summary:
      'Website, campaign and product copy written to be understood in one read. We combine customer language, evidence and a clear point of view — without the inflated adjectives that make brands sound identical.',
    icon: 'pen',
    timeline: '1–3 weeks',
    deliverables: [
      ['Message hierarchy', 'The one thing each page must communicate, and the proof that makes it believable.'],
      ['Page & campaign copy', 'Homepages, landing pages, product pages, ads and email written in one voice.'],
      ['Microcopy', 'Buttons, forms, errors and empty states that reduce hesitation.'],
      ['Editing & QA', 'A named editor checks every line for clarity, accuracy and tone.'],
    ],
    faqs: [
      ['Can you write for a technical audience?', 'Yes. We interview your experts and write with enough depth to earn their attention.'],
      ['Do you need a brand guide?', 'If you have one, we follow it. If not, we create a short voice guide as part of the work.'],
    ],
  }),
  s('blog-writing', 'Blog Writing', {
    tagline: 'Useful articles that earn attention.',
    summary:
      'Researched, edited blog articles built around real questions your buyers ask. Every piece has a clear job — rank, educate, persuade or support sales — and is written by a human who understands the subject.',
    icon: 'edit',
    timeline: 'Monthly',
    deliverables: [
      ['Topic & brief creation', 'Search intent, angle, outline and sources agreed before drafting.'],
      ['Human-written drafts', 'Original writing with examples, data and a distinct point of view.'],
      ['Editing & fact-check', 'A second editor checks structure, claims and readability.'],
      ['Publishing support', 'Metadata, internal links, images and formatting ready for your CMS.'],
    ],
    faqs: [
      ['Do you use AI to write articles?', 'We use it for research support at most. Drafts are human-written and human-edited, because generic AI content rarely earns trust or rankings now.'],
      ['Can you match our house style?', 'Yes. We begin with a voice audit and samples, then confirm the direction before writing at volume.'],
    ],
  }),
  s('seo-content-writing', 'SEO Content Writing', {
    tagline: 'Content built to rank and worth reading.',
    summary:
      'Search-led articles and landing pages that answer intent, satisfy expertise signals and convert. We write for the reader first and structure for retrieval second — which is also what modern search rewards.',
    icon: 'file-search',
    timeline: 'Monthly',
    deliverables: [
      ['SERP & intent analysis', 'What currently ranks, what is missing and how the page should be shaped.'],
      ['Answer-first drafts', 'Direct answers early, then depth, examples and evidence.'],
      ['Entity & internal links', 'Relevant entities named, claims sourced and internal links placed naturally.'],
      ['Refresh schedule', 'Existing pages updated as facts, products and search results change.'],
    ],
    faqs: [
      ['Will you stuff keywords?', 'No. We use them where they belong and rely on intent, structure and authority instead.'],
      ['Can you update old posts?', 'Yes. Refreshing a strong page often produces better returns than publishing another weak one.'],
    ],
  }),
  s('ghostwriting', 'Ghostwriting', {
    tagline: 'Your voice, without the blank page.',
    summary:
      'Ghostwritten articles, newsletters and LinkedIn posts for founders and executives. We interview you, capture how you think, and write in a voice that sounds like you on your best day.',
    icon: 'feather',
    timeline: 'Monthly',
    deliverables: [
      ['Voice interview', 'A recorded conversation that captures your opinions, stories and phrasing.'],
      ['Draft pipeline', 'A monthly set of posts or articles with clear angles and deadlines.'],
      ['Fact & tone check', 'You review for accuracy and voice; we handle structure and polish.'],
      ['Repurposing', 'Long-form ideas cut into posts, comments and newsletter sections.'],
    ],
    faqs: [
      ['Will it sound like me?', 'That is the entire job. We build a voice profile from interviews and edit until you would comfortably publish it under your name.'],
      ['How much of my time does it take?', 'Usually one 45-minute interview per month plus a short review.'],
    ],
  }),
  s('brand-strategy', 'Brand Strategy', {
    tagline: 'A position worth defending.',
    summary:
      'Brand strategy for companies that need to be chosen, not just understood. We define the audience, category, promise, proof and personality — then turn them into decisions your team can apply.',
    icon: 'lightbulb',
    timeline: '4–6 weeks',
    deliverables: [
      ['Market & audience insight', 'Category conventions, buyer tensions and the gap your brand can own.'],
      ['Positioning & promise', 'A clear, defensible position with reasons to believe.'],
      ['Messaging architecture', 'One-liner, value pillars, proof points and objection handling.'],
      ['Internal alignment', 'Workshops and a concise strategy document the team will actually use.'],
    ],
    faqs: [
      ['Is this the same as a brand identity?', 'Strategy decides what you stand for; identity expresses it visually. We can deliver either or both.'],
      ['How do you validate the positioning?', 'Customer interviews, sales-call evidence and competitive testing — not just a leadership workshop.'],
    ],
  }),
  s('brand-identity', 'Brand Identity', {
    tagline: 'A system, not a logo.',
    summary:
      'Practical identity systems for businesses that have outgrown their first logo. Strategy, visual language, templates and guidelines your team can use consistently across every channel.',
    icon: 'palette',
    timeline: '3–6 weeks',
    deliverables: [
      ['Logo system', 'Primary mark, variants, monochrome versions and clear-space rules.'],
      ['Visual language', 'Type scale, colour, photography direction, iconography and layout principles.'],
      ['Brand guidelines', 'A short, usable document covering the decisions your team makes daily.'],
      ['Launch templates', 'Decks, social profiles, email signatures, ads and stationery.'],
    ],
    faqs: [
      ['We already have a logo. Do we need a new one?', 'Not necessarily. We can evolve the existing mark and fix the system around it to preserve equity.'],
      ['How many concepts do we see?', 'Three considered directions with rationale and real applications — not thirty random options.'],
    ],
  }),
  s('messaging-positioning', 'Messaging & Positioning', {
    tagline: 'Say the thing only you can say.',
    summary:
      'A messaging system that makes your value obvious in seconds. We turn positioning into homepage copy, sales talk tracks, objection responses and a consistent vocabulary across every team.',
    icon: 'target',
    timeline: '2–4 weeks',
    deliverables: [
      ['Positioning statement', 'Who you serve, what you do, why it matters and why you are credible.'],
      ['Message hierarchy', 'Primary promise, supporting pillars and proof for each audience.'],
      ['Talk tracks', 'Sales-ready explanations for the questions buyers actually ask.'],
      ['Voice principles', 'How the brand sounds, with real examples and words to avoid.'],
    ],
    faqs: [
      ['Can you fix just our homepage message?', 'Yes, though the work is stronger when it covers sales and product too. We scope to the decision you need to unblock.'],
      ['How is this different from copywriting?', 'Positioning decides the argument; copywriting executes it on a page. Confusing the two is why so much copy sounds polished but says nothing.'],
    ],
  }),
  s('storytelling', 'Brand Storytelling', {
    tagline: 'Make people remember why you exist.',
    summary:
      'Narrative frameworks for founder stories, company origin, customer journeys and campaign concepts. We find the true story worth telling, then shape it for the channels where it will land.',
    icon: 'book',
    timeline: '2–4 weeks',
    deliverables: [
      ['Story discovery', 'Interviews and archive review to find the real tension, turning point and purpose.'],
      ['Narrative framework', 'A core story with proof, characters and a clear audience takeaway.'],
      ['Channel versions', 'About page, founder story, campaign script and social cutdowns.'],
      ['Story bank', 'A reusable set of anecdotes, quotes and examples for future content.'],
    ],
    faqs: [
      ['Our story feels ordinary. Can you help?', 'Most companies think that. The interesting story is usually in the customer problem, the hard decision or the contrarian belief — not the founding date.'],
      ['Do you invent details?', 'No. We shape true material. Fabricated origin stories are a reputation risk and usually sound false.'],
    ],
  }),
  s('whitepapers', 'Whitepapers & Research', {
    tagline: 'Evidence that earns trust and citations.',
    summary:
      'Original research, whitepapers and industry reports that give your brand something substantive to say. Designed to support sales, PR, search visibility and AI citation at the same time.',
    icon: 'file-text',
    timeline: '4–8 weeks',
    deliverables: [
      ['Research design', 'The question, method, sample and claims the report can honestly support.'],
      ['Data collection & analysis', 'Surveys, interviews or first-party data analysed with clear limitations stated.'],
      ['Writing & design', 'A readable report with charts, executive summary and methodology.'],
      ['Distribution kit', 'Landing page, PR angles, social cutdowns and sales enablement.'],
    ],
    faqs: [
      ['Do you run the survey?', 'Yes, including panel management, questionnaire design and analysis. We are explicit about sample size and limitations.'],
      ['Will a whitepaper generate leads?', 'It can, if the topic matches a real buying question and the distribution plan is funded. A gated PDF alone is not a strategy.'],
    ],
  }),
  s('case-studies', 'Case Studies', {
    tagline: 'Proof, told in the customer’s language.',
    summary:
      'Customer stories that make results credible and sales conversations easier. We interview the client, verify the numbers and write a narrative that shows the problem, the work and the measurable change.',
    icon: 'award',
    timeline: '2–4 weeks',
    deliverables: [
      ['Customer interview', 'A structured conversation with the people who lived the change.'],
      ['Verified results', 'Metrics checked with the client and presented with honest context.'],
      ['Written narrative', 'Challenge, approach, result and quote in a scannable format.'],
      ['Sales & web versions', 'Long-form, one-page and slide-ready versions for every use.'],
    ],
    faqs: [
      ['What if the client does not want to be named?', 'We can anonymise the company and still use verified results. Many B2B clients prefer this.'],
      ['Who approves the final copy?', 'The client does. We never publish a case study without written approval of facts and quotes.'],
    ],
  }),
  s('ux-writing', 'UX Writing & Product Copy', {
    tagline: 'Words that make the product feel effortless.',
    summary:
      'Interface copy, onboarding, error states and help content that reduce confusion and support. We work inside the product flow so every sentence has a job and every state has a clear next step.',
    icon: 'layout',
    timeline: '3–6 weeks',
    deliverables: [
      ['Voice & tone guide', 'How the product speaks in success, error, empty and high-stress states.'],
      ['Flow copy', 'Onboarding, forms, permissions, confirmations and recovery paths.'],
      ['Microcopy library', 'Reusable strings with context and usage rules.'],
      ['Usability review', 'Copy tested against real tasks, not read in isolation.'],
    ],
    faqs: [
      ['Do you work with our designers?', 'Yes. Ideally from the first flow sketch, because copy and interface decisions are the same decision.'],
      ['Can you write for multiple languages?', 'We write source copy with localisation in mind and can work with your translation team on tone.'],
    ],
  }),
]
