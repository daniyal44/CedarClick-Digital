import { s } from './_helper'

export const strategyServices = [
  s('marketing-audit', 'Marketing Audit', {
    tagline: 'An honest diagnosis of what is working.',
    summary:
      'A structured review of strategy, channels, funnel, tracking and team. We separate expensive habits from productive ones and give you a ranked plan for the next 90 days.',
    icon: 'search',
    timeline: '2–4 weeks',
    deliverables: [
      ['Channel & spend review', 'Performance, attribution and opportunity cost by channel.'],
      ['Funnel analysis', 'Where demand is lost between first touch and revenue.'],
      ['Tracking quality check', 'Whether the numbers used to make decisions are trustworthy.'],
      ['Prioritised roadmap', 'What to stop, fix and invest in, with effort and impact.'],
    ],
    faqs: [
      ['Will you tell us to fire our agency?', 'If the evidence supports it, yes. We are not incentivised to protect an incumbent, and we are equally willing to say when the current team is doing well.'],
      ['Do you need access to all accounts?', 'Read-only access is enough for most of the audit. We will request only what is needed.'],
    ],
  }),
  s('growth-strategy', 'Growth Strategy', {
    tagline: 'A plan for the next stage, not the next post.',
    summary:
      'Growth strategy that connects market, offer, channels and economics. We model the path from current revenue to the target, then identify the few bets that can realistically close the gap.',
    icon: 'trending',
    timeline: '4–8 weeks',
    deliverables: [
      ['Current-state model', 'Acquisition, conversion, retention and unit economics.'],
      ['Opportunity map', 'Channels, segments and offers scored by impact and feasibility.'],
      ['Growth roadmap', 'Sequenced bets with owners, budgets and leading indicators.'],
      ['Governance', 'Weekly operating rhythm and monthly review cadence.'],
    ],
    faqs: [
      ['Can you guarantee growth?', 'No. We can build a credible model, run disciplined experiments and tell you early when an assumption is failing.'],
      ['How is this different from a marketing plan?', 'A growth plan includes product, pricing, sales and retention — the levers outside the marketing department that often decide the outcome.'],
    ],
  }),
  s('go-to-market', 'Go-to-Market Strategy', {
    tagline: 'Launch with a clear edge.',
    summary:
      'Go-to-market planning for new products, markets or offers. We define the beachhead, message, pricing logic, channel mix and launch sequence — then help the team execute.',
    icon: 'rocket',
    timeline: '4–8 weeks',
    deliverables: [
      ['Market & segment choice', 'The narrow segment where the offer can win first.'],
      ['Positioning & offer', 'Message, proof and pricing/packaging logic.'],
      ['Launch plan', 'Channel sequence, content, sales enablement and milestones.'],
      ['Measurement', 'Launch KPIs and a review process for the first 90 days.'],
    ],
    faqs: [
      ['We are pre-launch. Can you help?', 'Yes. This is often the most useful time to define the buyer, offer and channel before spending on awareness.'],
      ['Do you handle product strategy?', 'We focus on the market, offer and demand side. We work alongside product teams but do not replace product management.'],
    ],
  }),
  s('ideal-customer-profile', 'ICP & Buyer Research', {
    tagline: 'Know exactly who you are for.',
    summary:
      'Ideal customer profile and buyer research based on interviews, sales data and market evidence. We define who buys, why they buy and what makes them a poor fit — so marketing stops chasing everyone.',
    icon: 'users',
    timeline: '3–5 weeks',
    deliverables: [
      ['Customer interviews', 'Structured conversations with buyers, champions and lost deals.'],
      ['ICP definition', 'Firmographics, triggers, pains and buying committee roles.'],
      ['Jobs & objections', 'What buyers are trying to do and what stops them.'],
      ['Messaging implications', 'How the ICP changes content, targeting and sales conversation.'],
    ],
    faqs: [
      ['How many interviews do you need?', 'Usually eight to twelve well-chosen conversations reveal clear patterns. We prioritise quality over a large sample.'],
      ['Can you use our existing data?', 'Yes. CRM data, win-loss notes and support tickets often corroborate or challenge what people say in interviews.'],
    ],
  }),
  s('competitor-analysis', 'Competitor Analysis', {
    tagline: 'Know the field you are playing on.',
    summary:
      'A practical competitor review covering positioning, offer, channels, content and search visibility. Not a feature checklist — a clear view of where you can win and where you are undifferentiated.',
    icon: 'telescope',
    timeline: '2–4 weeks',
    deliverables: [
      ['Competitor set', 'Direct, indirect and status-quo alternatives defined.'],
      ['Positioning & offer map', 'How each player frames value and price.'],
      ['Channel & content audit', 'Where they invest and what performs.'],
      ['Opportunity gaps', 'Messages, segments and channels that are under-served.'],
    ],
    faqs: [
      ['How many competitors do you review?', 'Typically four to eight direct competitors plus the status quo. More is rarely useful.'],
      ['Will you monitor competitors ongoing?', 'Yes, as a monthly intelligence brief if you need it. The initial deep dive is a separate project.'],
    ],
  }),
  s('marketing-ops', 'Marketing Operations', {
    tagline: 'Make the machine run without heroics.',
    summary:
      'Marketing operations for teams that have outgrown spreadsheets: processes, tooling, data flow, reporting and governance. We remove the manual glue that slows campaigns and corrupts numbers.',
    icon: 'settings',
    timeline: '4–10 weeks',
    deliverables: [
      ['Process audit', 'Campaign intake, approvals, launch and reporting workflows.'],
      ['Stack design', 'Tools, owners, integrations and cost review.'],
      ['Reporting layer', 'A single dashboard built on agreed definitions.'],
      ['Operating manual', 'Who does what, when, with templates and SLAs.'],
    ],
    faqs: [
      ['Do we need more tools?', 'Usually fewer, better connected. We audit the stack before recommending anything new.'],
      ['Can you train the team?', 'Yes. Adoption is part of the deliverable; documentation and training are included.'],
    ],
  }),
  s('fractional-cmo', 'Fractional CMO', {
    tagline: 'Senior marketing leadership, part-time.',
    summary:
      'Fractional marketing leadership for companies that need strategy, hiring support and board-level reporting without a full-time executive. A defined number of days per month, with clear outcomes.',
    icon: 'briefcase',
    timeline: 'Monthly retainer',
    deliverables: [
      ['Marketing plan ownership', 'Strategy, budget, priorities and the operating rhythm.'],
      ['Team leadership', 'Hiring, coaching and agency/vendor management.'],
      ['Board reporting', 'Clear metrics, risks and decisions in executive language.'],
      ['Execution oversight', 'Accountability for campaigns, content and measurement.'],
    ],
    faqs: [
      ['How many days per month?', 'Typically four to eight, agreed up front. Additional project work is scoped separately.'],
      ['Can you hire our permanent CMO?', 'Yes. We can run the search, define the role and support the transition.'],
    ],
  }),
  s('marketing-training', 'Marketing Team Training', {
    tagline: 'Build capability, not dependency.',
    summary:
      'Practical training for in-house teams on SEO, paid media, analytics, content, AI workflows and marketing operations. Built around your tools and real examples, with exercises the team can apply immediately.',
    icon: 'graduation',
    timeline: '1–4 weeks',
    deliverables: [
      ['Skills assessment', 'Where the team is strong and where the gaps cost money.'],
      ['Custom curriculum', 'Sessions built around your stack, market and priorities.'],
      ['Workshops & exercises', 'Hands-on practice with real campaigns and data.'],
      ['Reference materials', 'Playbooks, templates and recordings for future use.'],
    ],
    faqs: [
      ['Is training online or in person?', 'Both. We run remote workshops or on-site sessions depending on your team and location.'],
      ['Can you train non-marketers?', 'Yes. We run executive and sales-team sessions on positioning, search and measurement.'],
    ],
  }),
  s('kpi-framework', 'KPI & Measurement Framework', {
    tagline: 'Agree what winning means before you spend.',
    summary:
      'A measurement framework that connects marketing activity to business outcomes. We define the few metrics that matter, how they are calculated, who owns them and how often they are reviewed.',
    icon: 'target',
    timeline: '2–4 weeks',
    deliverables: [
      ['North-star & supporting metrics', 'One outcome metric with a small set of leading indicators.'],
      ['Definitions & formulas', 'Every metric documented so teams stop arguing about numbers.'],
      ['Dashboard specification', 'What is shown, to whom, and at what cadence.'],
      ['Review rhythm', 'A monthly meeting with a decision agenda, not a data tour.'],
    ],
    faqs: [
      ['How many KPIs should we have?', 'Fewer than you think. One north-star, three to five supporting metrics, and channel diagnostics underneath.'],
      ['Do you build the dashboard?', 'We can, or we can specify it for your BI team. Either way, definitions come first.'],
    ],
  }),
]
