import { s } from './_helper'

// Additional catalogue services across content, paid, social, web, branding,
// lifecycle, analytics and strategy. Each is a distinct offering.
export const extraServices = [
  s('content-marketing', 'Content Marketing', {
    category: 'content',
    tagline: 'A content engine tied to a business outcome.',
    summary:
      'An ongoing content programme covering strategy, production, distribution and measurement. Built around buyer questions and sales needs rather than a publishing quota.',
    icon: 'pen',
    timeline: 'Monthly',
    deliverables: [
      ['Content operating plan', 'Themes, formats, owners and cadence agreed for the quarter.'],
      ['Production & editing', 'Briefs, drafting, design support and human editing.'],
      ['Distribution & review', 'Search, email, social and sales usage tracked, not just published.'],
    ],
    faqs: [
      ['How is this different from content strategy?', 'Strategy defines the plan; content marketing is the ongoing production and distribution engine.'],
      ['Can you work with our internal experts?', 'Yes. Interviews and reviewed drafts are the best way to keep technical accuracy.'],
    ],
  }),
  s('landing-page-copywriting', 'Landing Page Copywriting', {
    category: 'content',
    tagline: 'One page, one promise, one action.',
    summary:
      'Copy for campaign and conversion landing pages: message hierarchy, proof, objection handling and a clear next step matched to the traffic source.',
    icon: 'layout',
    timeline: '1–2 weeks',
    deliverables: [
      ['Message map', 'Promise, proof, objections and action defined for the audience.'],
      ['Page copy', 'Headline, sections, form copy and CTA written for the page structure.'],
      ['Test variants', 'Alternate headlines and proof blocks for experimentation.'],
    ],
    faqs: [
      ['Do you design the page too?', 'We can, or work with your designer. Copy and layout should be planned together.'],
      ['How many revisions are included?', 'Two structured rounds are typical. We agree the process before starting.'],
    ],
  }),
  s('conversion-copywriting', 'Conversion Copywriting', {
    category: 'content',
    tagline: 'Words that reduce hesitation.',
    summary:
      'Sales and conversion copy for pages, emails and ads, grounded in customer language and real objections. Designed to be tested, not just admired.',
    icon: 'target',
    timeline: '2–4 weeks',
    deliverables: [
      ['Customer language research', 'Interviews, reviews and sales notes mined for real phrasing.'],
      ['Conversion assets', 'Headlines, offers, proof and calls to action for priority surfaces.'],
      ['Testing recommendations', 'Hypotheses and variants for the next experiment.'],
    ],
    faqs: [
      ['Will you use hype?', 'No. We avoid inflated claims and unsupported urgency. Clear beats loud.'],
      ['Can you write for a regulated product?', 'Yes, with review by your compliance team. We do not provide legal advice.'],
    ],
  }),
  s('ebook-writing', 'E-book & Guide Writing', {
    category: 'content',
    tagline: 'A substantial asset worth downloading.',
    summary:
      'Long-form guides and e-books that support lead generation and sales conversations. Researched, edited and designed for the audience and the offer.',
    icon: 'book',
    timeline: '3–6 weeks',
    deliverables: [
      ['Outline & research', 'Audience, promise, structure and sources agreed.'],
      ['Writing & editing', 'Human-written chapters with examples and clear takeaways.'],
      ['Design & landing page', 'Readable PDF or web version plus a conversion page.'],
    ],
    faqs: [
      ['Should the e-book be gated?', 'Only if the value justifies it. We test gated versus open where appropriate.'],
      ['Do you guarantee leads?', 'No. The asset and distribution must both earn attention.'],
    ],
  }),
  s('content-refreshing', 'Content Refreshing', {
    category: 'content',
    tagline: 'Improve what already has equity.',
    summary:
      'Update, consolidate or rewrite existing pages that have authority but are outdated, thin or losing visibility. Often more efficient than publishing new content.',
    icon: 'edit',
    timeline: '2–5 weeks',
    deliverables: [
      ['Refresh audit', 'Pages ranked by traffic, links, conversions and decay.'],
      ['Rewrite & consolidation', 'Outdated sections replaced; overlapping pages merged.'],
      ['Redirects & internal links', 'Equity preserved and links updated after consolidation.'],
    ],
    faqs: [
      ['Will updating change the URL?', 'Usually not. If a merge is needed, we map redirects carefully.'],
      ['How do you decide what to remove?', 'Pages that do not serve a reader or a business goal are merged or retired.'],
    ],
  }),
  s('content-repurposing', 'Content Repurposing', {
    category: 'content',
    tagline: 'Get more from every strong idea.',
    summary:
      'Turn one substantial asset into articles, emails, social posts, video scripts and sales material — without publishing the same thing everywhere.',
    icon: 'repeat',
    timeline: 'Monthly',
    deliverables: [
      ['Repurposing map', 'Source asset and the formats suited to each channel.'],
      ['Channel-native versions', 'Adapted framing and structure, not copy-paste.'],
      ['Publishing plan', 'A calendar and owners for each output.'],
    ],
    faqs: [
      ['Is repurposing duplicate content?', 'Not when each version is adapted for its channel. We avoid publishing identical pages.'],
      ['Which formats work best?', 'It depends on the audience. We start with the channels you can sustain.'],
    ],
  }),
  s('editorial-calendar-management', 'Editorial Calendar Management', {
    category: 'content',
    tagline: 'A publishing rhythm the team can keep.',
    summary:
      'Planning and operating an editorial calendar: themes, briefs, owners, deadlines and review. Built around capacity rather than an aspirational content count.',
    icon: 'calendar',
    timeline: 'Monthly',
    deliverables: [
      ['Quarterly themes', 'Content pillars mapped to search, sales and campaigns.'],
      ['Briefs & owners', 'Each piece has a purpose, brief, owner and deadline.'],
      ['Workflow & review', 'Editing, approval and publication steps documented.'],
    ],
    faqs: [
      ['How much content should we publish?', 'A cadence you can sustain with quality. Consistency beats bursts.'],
      ['Which tool do you use?', 'Your existing project tool where possible. We avoid adding software without a reason.'],
    ],
  }),
  s('content-distribution', 'Content Distribution', {
    category: 'content',
    tagline: 'Publishing is not distribution.',
    summary:
      'A plan for getting content in front of the right people: search, email, social, communities, partnerships and sales enablement.',
    icon: 'send',
    timeline: 'Monthly',
    deliverables: [
      ['Channel plan', 'Where each asset should appear and why.'],
      ['Asset adaptation', 'Channel-specific versions and messaging.'],
      ['Distribution tracking', 'Referrals, engagement and sales usage reviewed.'],
    ],
    faqs: [
      ['Do you manage paid amplification?', 'We can, through our paid media practice, or coordinate with your team.'],
      ['How do you measure distribution?', 'Qualified sessions, replies, shares and sales usage, not just impressions.'],
    ],
  }),
  s('ppc-management', 'PPC Management', {
    category: 'paid',
    tagline: 'Paid search managed around profit.',
    summary:
      'Ongoing management of paid search campaigns: structure, keywords, bids, creative and conversion tracking. Decisions reviewed against qualified outcomes.',
    icon: 'cursor',
    timeline: 'Monthly',
    deliverables: [
      ['Account plan', 'Structure, budgets and measurement agreed.'],
      ['Weekly optimisation', 'Search terms, bids, audiences and creative reviewed.'],
      ['Monthly review', 'Spend, cost per qualified action and next actions.'],
    ],
    faqs: [
      ['Do you charge a percentage of spend?', 'We scope fees around the work, not a hidden percentage. The model is agreed in the proposal.'],
      ['Who owns the account?', 'You do. We work with access you can revoke.'],
    ],
  }),
  s('display-advertising', 'Display Advertising', {
    category: 'paid',
    tagline: 'Reach beyond the search results.',
    summary:
      'Display and native campaigns for awareness and retargeting, with placement controls, creative testing and measurement tied to real outcomes.',
    icon: 'monitor',
    timeline: 'Monthly',
    deliverables: [
      ['Audience & placement plan', 'Contextual, first-party and retargeting segments defined.'],
      ['Creative sets', 'Format and message variants for testing.'],
      ['Brand safety controls', 'Exclusions, viewability and frequency review.'],
    ],
    faqs: [
      ['Is display effective for B2B?', 'It can support retargeting and awareness, but it is rarely a standalone acquisition channel. We test narrowly first.'],
      ['Can we use first-party data?', 'Yes, with consent and appropriate hashing.'],
    ],
  }),
  s('campaign-optimization', 'Campaign Optimization', {
    category: 'paid',
    tagline: 'Improve the campaigns already running.',
    summary:
      'A focused optimisation sprint across live campaigns: budget allocation, structure, creative, audiences and tracking. Best when performance has plateaued.',
    icon: 'gauge',
    timeline: '2–4 weeks',
    deliverables: [
      ['Performance diagnosis', 'Where spend is working, wasting or misattributed.'],
      ['Optimisation plan', 'Prioritised changes by expected impact.'],
      ['Implementation & review', 'Changes applied and monitored against a baseline.'],
    ],
    faqs: [
      ['Do you need account access?', 'Read access is enough for diagnosis; we need edit access to implement.'],
      ['How quickly will we see change?', 'Some changes are immediate, but learning periods and seasonality affect results.'],
    ],
  }),
  s('advertising-analytics', 'Advertising Analytics', {
    category: 'paid',
    tagline: 'Know what the spend actually created.',
    summary:
      'Measurement for paid media: conversion tracking, platform reconciliation, incrementality tests and reporting that separates demand creation from demand capture.',
    icon: 'chart',
    timeline: '3–6 weeks',
    deliverables: [
      ['Tracking audit', 'Conversion actions, attribution windows and consent checked.'],
      ['Reconciliation', 'Platform, analytics and CRM numbers compared and explained.'],
      ['Incrementality plan', 'Geo or holdout tests for contested channels.'],
    ],
    faqs: [
      ['Why do platforms disagree with analytics?', 'Different attribution windows, consent and modelling. We reconcile definitions instead of forcing false parity.'],
      ['Can you prove incrementality?', 'We can design tests where volume and market make them feasible, and state the limits honestly.'],
    ],
  }),
  s('facebook-marketing', 'Facebook Marketing', {
    category: 'social',
    tagline: 'Organic and paid presence on Facebook.',
    summary:
      'Facebook strategy, page management and campaign support for brands that need reach and lead generation. Planned alongside Instagram rather than duplicated.',
    icon: 'users',
    timeline: 'Monthly',
    deliverables: [
      ['Page & content plan', 'Posting rhythm, formats and community care.'],
      ['Paid campaign support', 'Campaign structure and creative briefs.'],
      ['Reporting', 'Reach, engagement, leads and cost per action.'],
    ],
    faqs: [
      ['Do you manage comments?', 'Yes, with an agreed tone guide and escalation rules.'],
      ['Is Facebook still worth it?', 'It depends on audience and offer. We test before recommending a large commitment.'],
    ],
  }),
  s('instagram-marketing', 'Instagram Marketing', {
    category: 'social',
    tagline: 'Build a visual channel that earns attention.',
    summary:
      'Instagram strategy, content and community for brands with a visual story: Reels, carousels, Stories and creator collaborations.',
    icon: 'camera',
    timeline: 'Monthly',
    deliverables: [
      ['Content pillars', 'Recurring formats and series the team can sustain.'],
      ['Creative production', 'Design, copy and short-form video support.'],
      ['Community & reporting', 'Comment care and performance review.'],
    ],
    faqs: [
      ['Do we need to post Reels?', 'Short-form video usually helps reach, but the format should fit your brand and capacity.'],
      ['Can you work with creators?', 'Yes, through our influencer and UGC services.'],
    ],
  }),
  s('linkedin-marketing', 'LinkedIn Marketing', {
    category: 'social',
    tagline: 'Credibility with the people who decide.',
    summary:
      'LinkedIn strategy for B2B brands and leaders: company-page content, executive profiles, employee advocacy and paid support.',
    icon: 'briefcase',
    timeline: 'Monthly',
    deliverables: [
      ['Channel & profile plan', 'Company page and leadership profiles aligned.'],
      ['Content programme', 'Thought leadership, case insights and industry commentary.'],
      ['Engagement & paid support', 'Community engagement and campaign coordination.'],
    ],
    faqs: [
      ['Should the company or founders post?', 'Usually both, with different roles. People often trust named experts more than brand pages.'],
      ['Do you write the posts?', 'We can ghostwrite with interviews and approval.'],
    ],
  }),
  s('tiktok-marketing', 'TikTok Marketing', {
    category: 'social',
    tagline: 'Native short-form, not repurposed ads.',
    summary:
      'TikTok strategy and content for brands willing to be useful or entertaining. Creator partnerships, series planning and paid amplification where it fits.',
    icon: 'play',
    timeline: 'Monthly',
    deliverables: [
      ['Format strategy', 'Series and hooks designed for the platform.'],
      ['Creator collaboration', 'Briefs and usage rights for paid and organic.'],
      ['Measurement', 'Retention, engagement and qualified actions reviewed.'],
    ],
    faqs: [
      ['Does TikTok work for B2B?', 'Sometimes, especially founder-led and employer-brand content. We test a narrow hypothesis first.'],
      ['Do we need to dance?', 'No. Useful, specific and honest content performs without following every trend.'],
    ],
  }),
  s('youtube-marketing', 'YouTube Marketing', {
    category: 'social',
    tagline: 'A channel built around search and retention.',
    summary:
      'YouTube strategy, series planning and channel optimisation for brands investing in video as a discovery and trust channel.',
    icon: 'video',
    timeline: 'Monthly',
    deliverables: [
      ['Channel strategy', 'Audience, formats, series and publishing cadence.'],
      ['SEO & packaging', 'Titles, thumbnails, chapters and descriptions.'],
      ['Performance review', 'Retention, click-through and conversion paths.'],
    ],
    faqs: [
      ['Do you produce the videos?', 'Yes, through our video practice, or we can optimise existing production.'],
      ['How long should videos be?', 'As long as the idea earns. We test formats rather than assuming a fixed length.'],
    ],
  }),
  s('social-media-analytics', 'Social Media Analytics', {
    category: 'social',
    tagline: 'Separate reach from results.',
    summary:
      'Measurement for social channels: content performance, audience quality, community health and the actions that matter to the business.',
    icon: 'chart',
    timeline: 'Monthly',
    deliverables: [
      ['Metric framework', 'Reach, engagement, community and conversion measures defined.'],
      ['Monthly reporting', 'What performed, what did not and why.'],
      ['Content tests', 'Hypotheses for the next creative cycle.'],
    ],
    faqs: [
      ['Which metrics matter?', 'It depends on the channel role. Follower count alone is rarely useful.'],
      ['Can you connect social to revenue?', 'Sometimes, through UTMs, codes and CRM data. We state the limits.'],
    ],
  }),
  s('social-media-content-creation', 'Social Media Content Creation', {
    category: 'social',
    tagline: 'A steady supply of native assets.',
    summary:
      'Design and production for social channels: graphics, carousels, short video edits and platform-ready copy. Built as a repeatable system.',
    icon: 'image',
    timeline: 'Monthly',
    deliverables: [
      ['Template system', 'Reusable designs for recurring formats.'],
      ['Monthly asset pack', 'Posts, stories and short-form edits.'],
      ['Platform exports', 'Correct sizes, captions and formats.'],
    ],
    faqs: [
      ['Do you write captions?', 'Yes, included with the asset pack.'],
      ['Can we edit the templates?', 'Yes. We provide editable files and basic guidance.'],
    ],
  }),
  s('wordpress-development', 'WordPress Development', {
    category: 'web',
    tagline: 'A maintainable WordPress build.',
    summary:
      'Custom WordPress themes and site builds focused on performance, editorial usability and technical SEO. No unnecessary page-builder bloat.',
    icon: 'code',
    timeline: '4–10 weeks',
    deliverables: [
      ['Custom theme', 'Templates and components built around your content model.'],
      ['Editor experience', 'Reusable blocks and clear publishing rules.'],
      ['Performance & SEO', 'Caching, image handling, metadata and redirects configured.'],
    ],
    faqs: [
      ['Can you fix an existing WordPress site?', 'Yes. We audit theme, plugins and hosting before recommending a rebuild.'],
      ['Do you use page builders?', 'Only where they are the right trade-off. We prefer maintainable templates.'],
    ],
  }),
  s('website-redesign', 'Website Redesign', {
    category: 'web',
    tagline: 'A redesign grounded in evidence.',
    summary:
      'Redesign work for sites that look acceptable but underperform. We audit the journey, redesign the key templates and preserve SEO during launch.',
    icon: 'layout',
    timeline: '6–16 weeks',
    deliverables: [
      ['UX & content audit', 'Where users hesitate, leave or fail to convert.'],
      ['Template redesign', 'Key pages and states redesigned around the primary journey.'],
      ['Migration & QA', 'Redirects, metadata, analytics and accessibility checked before launch.'],
    ],
    faqs: [
      ['Will we lose SEO?', 'A careful migration with redirects and content mapping reduces risk. We monitor after launch.'],
      ['Can you redesign part of the site?', 'Yes. We prioritise templates with the highest traffic and conversion impact.'],
    ],
  }),
  s('website-maintenance', 'Website Maintenance', {
    category: 'web',
    tagline: 'Keep the site fast, secure and current.',
    summary:
      'Ongoing maintenance for marketing sites: updates, backups, uptime monitoring, performance checks and small content or technical changes.',
    icon: 'settings',
    timeline: 'Monthly',
    deliverables: [
      ['Updates & backups', 'Core, plugin and dependency updates with recovery points.'],
      ['Monitoring', 'Uptime, errors and performance alerts.'],
      ['Change requests', 'A monthly allowance for small fixes and content updates.'],
    ],
    faqs: [
      ['Do you maintain sites you did not build?', 'Often, after a short audit to assess risk and documentation.'],
      ['What is included in the monthly allowance?', 'The scope and hours are agreed in writing before the plan starts.'],
    ],
  }),
  s('responsive-web-design', 'Responsive Web Design', {
    category: 'web',
    tagline: 'One site, every screen.',
    summary:
      'Responsive design and remediation for sites that break on phones or tablets. Focused on real content, touch targets, navigation and readable typography.',
    icon: 'monitor',
    timeline: '3–8 weeks',
    deliverables: [
      ['Device audit', 'Real-device testing across key journeys.'],
      ['Responsive fixes', 'Layout, navigation and interaction issues corrected.'],
      ['Performance checks', 'Mobile loading and Core Web Vitals reviewed.'],
    ],
    faqs: [
      ['Is this a full redesign?', 'Not necessarily. We fix responsive behaviour within the existing design where possible.'],
      ['Do you test real devices?', 'Yes, including mid-range Android devices, not just desktop browser resizing.'],
    ],
  }),
  s('business-website-design', 'Business Website Design', {
    category: 'web',
    tagline: 'A website that explains and converts.',
    summary:
      'Website design for service businesses and local companies: clear offers, credible proof and a simple enquiry journey.',
    icon: 'monitor',
    timeline: '4–8 weeks',
    deliverables: [
      ['Page structure', 'Home, service, about and contact pages planned around buyer questions.'],
      ['Design system', 'Reusable templates and components.'],
      ['Build support', 'Design QA during development and launch checks.'],
    ],
    faqs: [
      ['Do you write the content?', 'We can, or work with yours. Copy and layout are planned together.'],
      ['Can you include booking or payments?', 'Yes, through appropriate integrations scoped in the proposal.'],
    ],
  }),
  s('logo-design', 'Logo Design', {
    category: 'content',
    tagline: 'A mark that works in the real world.',
    summary:
      'Logo design as part of a practical identity system: primary mark, responsive variants, monochrome use and clear-space rules.',
    icon: 'palette',
    timeline: '2–5 weeks',
    deliverables: [
      ['Direction & concepts', 'Two or three considered directions with rationale.'],
      ['Final mark system', 'Primary, secondary and monochrome versions.'],
      ['Usage guidance', 'Minimum sizes, clear space and file formats.'],
    ],
    faqs: [
      ['How many concepts do we see?', 'Two or three focused directions, not thirty random options.'],
      ['Do we own the final files?', 'Yes, on final payment.'],
    ],
  }),
  s('brand-guidelines', 'Brand Guidelines', {
    category: 'content',
    tagline: 'A guide people actually use.',
    summary:
      'A concise brand guide covering logo usage, colour, typography, imagery, tone and the everyday decisions a team makes.',
    icon: 'book',
    timeline: '2–4 weeks',
    deliverables: [
      ['Usage rules', 'Logo, spacing, colour and typography with examples.'],
      ['Tone guidance', 'Voice principles and words to avoid.'],
      ['Templates', 'Common layouts and asset formats.'],
    ],
    faqs: [
      ['How long should the guide be?', 'As short as possible while covering real decisions. A usable 20-page guide beats a 90-page PDF nobody opens.'],
      ['Can you work with an existing identity?', 'Yes. We document and refine rather than replacing what already works.'],
    ],
  }),
  s('customer-journey-automation', 'Customer Journey Automation', {
    category: 'lifecycle',
    tagline: 'The right message at the right stage.',
    summary:
      'Multi-step journey automation across email, CRM and product touchpoints: triggers, conditions, timing and handoff rules.',
    icon: 'workflow',
    timeline: '4–8 weeks',
    deliverables: [
      ['Journey map', 'Stages, triggers, decisions and exit rules.'],
      ['Build & QA', 'Automation configured and tested in your stack.'],
      ['Reporting', 'Completion, conversion and drop-off reviewed.'],
    ],
    faqs: [
      ['Do we need a new platform?', 'Usually not. We audit the current stack before recommending changes.'],
      ['How do you prevent over-messaging?', 'Frequency caps, suppression and exit rules are designed up front.'],
    ],
  }),
  s('google-tag-manager', 'Google Tag Manager Setup', {
    category: 'analytics',
    tagline: 'A clean, documented tag layer.',
    summary:
      'Tag Manager implementation and cleanup: events, triggers, variables, consent and QA. Fewer rogue tags and more reliable measurement.',
    icon: 'settings',
    timeline: '2–5 weeks',
    deliverables: [
      ['Tracking plan', 'Events, parameters and owners defined.'],
      ['Container build', 'Tags, triggers and variables configured and documented.'],
      ['QA & governance', 'Debug testing, naming conventions and change control.'],
    ],
    faqs: [
      ['Can you clean up an existing container?', 'Yes. We audit tags, remove duplicates and document what remains.'],
      ['Do you support server-side tagging?', 'Yes, where privacy or accuracy justifies it.'],
    ],
  }),
  s('market-research', 'Market Research', {
    category: 'strategy',
    tagline: 'Understand the market before the plan.',
    summary:
      'Primary and secondary market research: buyer interviews, competitor landscape, demand signals and category language. Used to inform positioning and channel choice.',
    icon: 'telescope',
    timeline: '3–6 weeks',
    deliverables: [
      ['Research design', 'Questions, sample and method agreed.'],
      ['Interviews & analysis', 'Patterns, objections and language documented.'],
      ['Implications', 'What the findings mean for message, offer and channel.'],
    ],
    faqs: [
      ['How many interviews do you need?', 'Usually eight to twelve well-chosen conversations reveal clear patterns.'],
      ['Do you run surveys?', 'Yes, when a quantitative answer is worth the cost. We report limitations honestly.'],
    ],
  }),
  s('marketing-consultation', 'Marketing Consultation', {
    category: 'strategy',
    tagline: 'A senior second opinion.',
    summary:
      'A focused consulting engagement for teams that need an external view on strategy, spend, team structure or a specific decision.',
    icon: 'compass',
    timeline: '1–4 weeks',
    deliverables: [
      ['Context review', 'Plans, data and constraints reviewed before the session.'],
      ['Working session', 'A structured discussion with a senior lead.'],
      ['Written recommendation', 'A short memo with options and trade-offs.'],
    ],
    faqs: [
      ['Can this be a one-off?', 'Yes. A single session or a short series is possible.'],
      ['Will you try to sell a retainer?', 'No. The recommendation may be to change something internally or hire elsewhere.'],
    ],
  }),
]
