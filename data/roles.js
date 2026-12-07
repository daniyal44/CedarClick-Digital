export const roles = [
  {
    slug: 'seo-ai-visibility-strategist',
    title: 'SEO & AI Visibility Strategist',
    team: 'Search',
    location: 'Remote',
    type: 'Full-time',
    summary:
      'Own search programmes for B2B and e-commerce clients: technical SEO, content architecture, AEO and GEO — with measurement that connects the work to pipeline.',
    about:
      'You will lead two to four client programmes, working directly with developers, content editors and marketing leads. The role is equal parts diagnosis, prioritisation and communication: finding the real constraint, building the plan, and explaining the trade-offs to people who do not live in search tools. You will also help improve how we measure AI answer visibility and publish what we learn.',
    responsibilities: [
      'Run technical, content and entity audits, then turn findings into a prioritised roadmap.',
      'Build keyword and intent maps across classic search and answer surfaces.',
      'Brief and review content so it is useful, original and retrievable.',
      'Work with developers on implementation, and verify fixes in production.',
      'Report on non-branded demand, answer visibility and qualified pipeline — not vanity rankings.',
    ],
    requirements: [
      'Four or more years in SEO, with agency or in-house ownership of real outcomes.',
      'Strong technical understanding of crawling, rendering, indexation and structured data.',
      'Comfort with Analytics, Search Console, Ahrefs or Semrush, and log-file basics.',
      'Clear writing and the ability to explain a trade-off without jargon.',
      'A sceptical, evidence-led approach to new search trends.',
    ],
    niceToHave: [
      'Experience with AEO, GEO or AI visibility measurement.',
      'Working knowledge of JavaScript frameworks and server rendering.',
      'Experience in regulated or high-consideration categories.',
    ],
  },
  {
    slug: 'paid-media-manager',
    title: 'Paid Media Manager',
    team: 'Paid Media',
    location: 'Remote / Hybrid',
    type: 'Full-time',
    summary:
      'Run Google, Meta and LinkedIn accounts for growth-focused clients. Structure, creative testing, tracking and honest measurement — with margin as the scoreboard.',
    about:
      'You will own campaign strategy and day-to-day execution across several accounts, working closely with our creative and analytics leads. This is a hands-on role: building campaigns, writing briefs, reading search terms, designing tests and explaining performance to clients. You will be expected to challenge spend that cannot justify itself.',
    responsibilities: [
      'Plan and manage full-funnel campaigns across search, social and retargeting.',
      'Build clean account structures, audiences and conversion tracking.',
      'Run structured creative and landing page tests with clear success criteria.',
      'Manage budgets against contribution margin, CPA and incremental return.',
      'Write weekly optimisation notes and monthly performance reviews.',
    ],
    requirements: [
      'Three or more years managing paid accounts with meaningful spend.',
      'Fluency in Google Ads and Meta Ads; LinkedIn or TikTok a plus.',
      'Strong grasp of conversion tracking, GA4 and attribution limits.',
      'Comfort with spreadsheets and a bias for evidence over instinct.',
      'Clear client communication and reliable follow-through.',
    ],
    niceToHave: [
      'Experience with e-commerce contribution margin and catalogue feeds.',
      'Incrementality testing or geo holdout experience.',
      'Creative briefing or copywriting ability.',
    ],
  },
  {
    slug: 'content-strategist-writer',
    title: 'Content Strategist & Writer',
    team: 'Content',
    location: 'Remote',
    type: 'Full-time or contract',
    summary:
      'Write the words that explain complex businesses clearly — and build content systems that keep a brand coherent as it grows.',
    about:
      'You will work with our search, design and client leads on voice, website copy, long-form articles and campaigns. The work is research-heavy: you will interview founders and operators, read technical material and turn it into writing a busy buyer can understand in one pass. You will also help maintain editorial standards across the agency.',
    responsibilities: [
      'Develop voice, messaging and content strategy grounded in real audience research.',
      'Write website copy, long-form articles, email sequences and campaign assets.',
      'Edit drafts from clients and teammates to a consistent standard.',
      'Work with the search lead on briefs, information architecture and answer-first structure.',
      'Review performance and improve the next piece accordingly.',
    ],
    requirements: [
      'Three or more years writing for B2B, technology or professional-service audiences.',
      'A portfolio of clear, well-structured long-form work.',
      'Ability to interview experts and translate jargon without flattening it.',
      'Comfort with SEO fundamentals and content management systems.',
      'Reliable delivery and collaborative editing habits.',
    ],
    niceToHave: [
      'Agency experience.',
      'Familiarity with AI, finance, health or SaaS topics.',
      'Basic design literacy for content layout.',
    ],
  },
  {
    slug: 'analytics-cro-specialist',
    title: 'Analytics & CRO Specialist',
    team: 'Analytics',
    location: 'Remote (UTC+2 to UTC+6)',
    type: 'Full-time',
    summary:
      'Turn messy marketing data into decisions. Build tracking, dashboards and experiments that show what is actually creating revenue.',
    about:
      'You will work across several client accounts, owning measurement plans, GA4 and server-side tracking, dashboards and CRO experiments. You will spend as much time understanding the business question as building the report, and you will be expected to say when a metric is not trustworthy enough to act on.',
    responsibilities: [
      'Write measurement plans and event tracking specifications.',
      'Implement and QA GA4, Tag Manager and conversion tracking.',
      'Build dashboards with documented definitions and owners.',
      'Design and analyse A/B tests and funnel experiments.',
      'Present findings in plain language with a clear next action.',
    ],
    requirements: [
      'Three or more years in analytics, CRO or marketing operations.',
      'Strong GA4, Tag Manager and spreadsheet skills.',
      'Experience with at least one BI tool (Looker Studio, Power BI, Metabase).',
      'Understanding of attribution, consent and data quality trade-offs.',
      'Clear communication with non-technical stakeholders.',
    ],
    niceToHave: [
      'SQL and warehouse experience.',
      'Server-side tagging or Consent Mode implementation.',
      'Experiment design and statistical literacy.',
    ],
  },
]

export function getRole(slug) {
  return roles.find((role) => role.slug === slug)
}

export const roleSlugs = roles.map((role) => role.slug)
