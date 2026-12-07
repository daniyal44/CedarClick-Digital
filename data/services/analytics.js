import { s } from './_helper'

export const analyticsServices = [
  s('google-analytics-4', 'Google Analytics 4 Setup', {
    tagline: 'Numbers you can actually trust.',
    summary:
      'GA4 implementation and cleanup: events, conversions, audiences, consent and data quality. We turn a confusing default setup into a measurement system your team can use for decisions.',
    icon: 'chart',
    timeline: '3–6 weeks',
    deliverables: [
      ['Measurement plan', 'The questions, events and conversions that matter to the business.'],
      ['GA4 configuration', 'Events, key events, audiences, data filters and retention.'],
      ['Consent & privacy', 'Consent Mode, data minimisation and documentation.'],
      ['Validation', 'Tag checks, real-time tests and a reconciliation against source systems.'],
    ],
    faqs: [
      ['Our GA4 data looks wrong. Can you fix it?', 'Yes. Most issues come from duplicate events, missing consent handling, self-referrals or broken UTM conventions.'],
      ['Do you keep Universal Analytics?', 'UA is no longer processing standard hits. We migrate the useful historical context into reporting where possible.'],
    ],
  }),
  s('conversion-tracking', 'Conversion Tracking', {
    tagline: 'Measure the actions that matter.',
    summary:
      'End-to-end conversion tracking across web, CRM and ad platforms. Forms, calls, chats, purchases and offline outcomes connected so every channel is judged on real results.',
    icon: 'cursor',
    timeline: '2–5 weeks',
    deliverables: [
      ['Tracking plan', 'Every meaningful action defined with owner and value.'],
      ['Web & server events', 'GTM, data layer and server-side events configured.'],
      ['CRM & offline imports', 'Qualified lead and revenue outcomes fed back to ad platforms.'],
      ['QA & documentation', 'Test evidence and a reference guide for future changes.'],
    ],
    faqs: [
      ['Can you track phone calls?', 'Yes, with call tracking numbers or platform-native call extensions, depending on your setup.'],
      ['Why do ad platforms disagree with GA4?', 'Different attribution windows, consent and modelling. We reconcile the definitions instead of pretending the numbers must match exactly.'],
    ],
  }),
  s('marketing-dashboards', 'Marketing Dashboards', {
    tagline: 'One view everyone can trust.',
    summary:
      'Dashboards that answer the questions leadership actually asks: where demand comes from, what it costs, what converts and what to do next. Built on documented definitions, not decoration.',
    icon: 'pie-chart',
    timeline: '4–8 weeks',
    featured: true,
    stats: [['One', 'source of truth'], ['Documented', 'definitions'], ['Monthly', 'insight review']],
    deliverables: [
      ['Question & metric definition', 'The decisions the dashboard must support, and exact formulas.'],
      ['Data pipeline', 'Warehouse or direct connectors with tests and refresh schedules.'],
      ['Executive & operator views', 'A concise overview plus drill-downs for channel owners.'],
      ['Documentation & training', 'Definitions, owners and a process for changing metrics.'],
    ],
    faqs: [
      ['Which BI tool do you use?', 'Looker Studio, Power BI, Metabase or your existing stack. The tool matters less than the definitions.'],
      ['Can you connect offline data?', 'Yes, including CRM, billing and call data, where access and privacy terms allow.'],
    ],
  }),
  s('attribution-modeling', 'Attribution & Incrementality', {
    tagline: 'Give credit where it is actually earned.',
    summary:
      'Attribution that goes beyond last click: multi-touch models, media mix context and incrementality tests. We help you understand which channels create demand and which simply take credit for it.',
    icon: 'activity',
    timeline: '4–8 weeks',
    deliverables: [
      ['Current model review', 'Platform reporting, GA4 models and blind spots documented.'],
      ['Multi-touch analysis', 'Path analysis and channel contribution compared.'],
      ['Incrementality tests', 'Geo, holdout or platform lift tests where feasible.'],
      ['Decision framework', 'How to allocate budget when the models disagree.'],
    ],
    faqs: [
      ['Which attribution model is best?', 'None is perfect. The right choice depends on sales cycle, channel mix and the decision you need to make. We triangulate.'],
      ['Can we test incrementality with low spend?', 'Sometimes, with geo experiments or holdouts. Otherwise we use stronger observational methods and state the limits.'],
    ],
  }),
  s('funnel-analysis', 'Funnel Analysis', {
    tagline: 'Find the step that is costing you revenue.',
    summary:
      'A stage-by-stage analysis of how strangers become leads and customers. We quantify drop-off, identify the biggest constraints and prioritise fixes by expected revenue impact.',
    icon: 'filter',
    timeline: '2–5 weeks',
    deliverables: [
      ['Funnel map', 'Stages, events and definitions for the real buying path.'],
      ['Drop-off quantification', 'Volume, conversion and value lost at each step.'],
      ['Segment analysis', 'Differences by channel, device, cohort and customer type.'],
      ['Prioritised fixes', 'The changes most likely to improve the constraint.'],
    ],
    faqs: [
      ['Do we need a warehouse?', 'Not always. GA4, CRM exports and ad data are often enough for a first analysis.'],
      ['What if our funnel is offline?', 'We map it using CRM stages, call notes and sales data, then connect it to digital touchpoints where possible.'],
    ],
  }),
  s('heatmaps', 'Heatmaps & Session Analysis', {
    tagline: 'See where attention and friction live.',
    summary:
      'Behavioural analysis using heatmaps, scroll depth, click maps and session replays. We find the pages where users hesitate, rage-click or leave, then turn the patterns into testable hypotheses.',
    icon: 'cursor',
    timeline: '2–4 weeks',
    deliverables: [
      ['Tool setup', 'Heatmaps, recordings and event tracking configured with privacy controls.'],
      ['Page prioritisation', 'The high-traffic, high-value pages worth analysing first.'],
      ['Behavioural findings', 'Patterns with representative evidence and severity.'],
      ['Test backlog', 'Hypotheses ranked for the CRO programme.'],
    ],
    faqs: [
      ['Are session recordings privacy-safe?', 'We mask sensitive fields, exclude personal data and configure retention. Consent rules are respected.'],
      ['Can heatmaps prove why users leave?', 'They show what happened, not why. We combine them with interviews, analytics and testing before drawing conclusions.'],
    ],
  }),
  s('marketing-reporting', 'Marketing Reporting', {
    tagline: 'Reports people read and act on.',
    summary:
      'A reporting system that replaces forty-page decks with a short, decision-ready view. We define the metrics, automate the collection and run a monthly review that changes what happens next.',
    icon: 'file-text',
    timeline: '3–6 weeks',
    deliverables: [
      ['Reporting framework', 'Audience, cadence and the decisions each report supports.'],
      ['Automated data collection', 'Connectors and transformations that remove manual exports.'],
      ['Narrative templates', 'What changed, why it matters and what we will do.'],
      ['Monthly review', 'A facilitated session with actions and owners.'],
    ],
    faqs: [
      ['Can you replace our monthly deck?', 'Yes. Most teams need a one-page summary and a live dashboard, not another slide deck.'],
      ['Do you report on brand campaigns?', 'Yes, with appropriate measures — search lift, direct traffic, branded mentions and assisted conversions — not just last-click.'],
    ],
  }),
]
