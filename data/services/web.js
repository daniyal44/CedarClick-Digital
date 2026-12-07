import { s } from './_helper'

export const webServices = [
  s('web-design', 'Website Design', {
    tagline: 'A website that looks right and sells better.',
    summary:
      'Marketing website design built around clarity, trust and conversion. We map the buying journey, design every real state and hand over a system your team can extend without breaking.',
    icon: 'monitor',
    timeline: '4–8 weeks',
    featured: true,
    stats: [['Conversion', 'led design'], ['Accessible', 'by default'], ['Performance', 'budgeted']],
    deliverables: [
      ['UX & content structure', 'Sitemap, page goals, hierarchy and messaging before visual design.'],
      ['High-fidelity design', 'Responsive layouts for desktop, tablet and mobile, including empty and error states.'],
      ['Design system', 'Components, tokens and usage rules your developers can implement consistently.'],
      ['Prototype & testing', 'Clickable prototype reviewed with stakeholders and, where useful, real users.'],
      ['Build support', 'Design QA during development and a documented handover.'],
    ],
    faqs: [
      ['Can you redesign without losing SEO?', 'Yes. We preserve URLs, map redirects, carry content and structured data across, and monitor indexation after launch.'],
      ['Do you write the content?', 'We can. Website copy is often delivered with the design so message and layout are decided together.'],
    ],
  }),
  s('landing-page-design', 'Landing Page Design', {
    tagline: 'One page, one job, measured honestly.',
    summary:
      'High-converting landing pages for campaigns, launches and lead generation. Each page is built around a single promise, a clear proof path and one action — with tracking in place from day one.',
    icon: 'layout',
    timeline: '1–3 weeks',
    deliverables: [
      ['Message & offer structure', 'The promise, proof, objections and action sequenced for the traffic source.'],
      ['Conversion-focused design', 'Clear hierarchy, mobile-first layout and fast-loading assets.'],
      ['Form & thank-you flow', 'Friction reduced, qualification added and follow-up connected.'],
      ['Tracking & test plan', 'Events, UTMs and the first A/B test defined before launch.'],
    ],
    faqs: [
      ['How fast can a landing page go live?', 'A focused campaign page typically takes one to three weeks. We will not sacrifice tracking or mobile quality to hit an artificial deadline.'],
      ['Can you match our existing site?', 'Yes, or we can create a distinct campaign direction where the offer needs it.'],
    ],
  }),
  s('ux-ui-design', 'UX/UI Design', {
    tagline: 'Remove friction, build confidence.',
    summary:
      'Product and website UX/UI grounded in how people actually behave. Research, flows, wireframes and polished interfaces that make the next step obvious and the experience accessible.',
    icon: 'pen-tool',
    timeline: '4–10 weeks',
    deliverables: [
      ['Research & usability review', 'Interviews, analytics and heuristic review of where users hesitate or fail.'],
      ['Information architecture', 'Navigation and task flows organised around user intent.'],
      ['Interface design', 'High-fidelity screens for all states, not just the happy path.'],
      ['Prototype & handoff', 'Interactive prototype, component library and documented interactions.'],
    ],
    faqs: [
      ['Do you test with real users?', 'Yes, at a scale that matches the risk — from five interviews to an unmoderated panel. The method is agreed up front.'],
      ['Can you work with our design system?', 'Yes. We extend or refactor it rather than replacing it, and document any new patterns.'],
    ],
  }),
  s('conversion-rate-optimization', 'Conversion Rate Optimization (CRO)', {
    tagline: 'More revenue from the traffic you already have.',
    summary:
      'A structured CRO programme: research, hypothesis, experiment, learning. We improve the paths that matter most and report on qualified conversions, not just button clicks.',
    icon: 'trending',
    timeline: '3–6 months',
    featured: true,
    stats: [['Research', 'first'], ['Experiment', 'backlog'], ['Evidence', 'led decisions']],
    deliverables: [
      ['Conversion research', 'Analytics, heatmaps, session review and customer interviews.'],
      ['Hypothesis backlog', 'Prioritised tests scored by impact, confidence and effort.'],
      ['Experiment build', 'A/B and multivariate tests implemented and QA’d.'],
      ['Statistical analysis', 'Honest results with sample-size and seasonality caveats.'],
      ['Implementation roadmap', 'Winning changes rolled into the permanent experience.'],
    ],
    faqs: [
      ['How much traffic do we need?', 'Enough for a test to reach a credible sample. Low-traffic sites may need bolder changes and longer test windows, or qualitative research first.'],
      ['Do you guarantee a lift?', 'No. CRO is experimentation. We guarantee a disciplined process and honest reporting, including when a hypothesis loses.'],
    ],
  }),
  s('ab-testing', 'A/B Testing', {
    tagline: 'Decide with evidence, not opinion.',
    summary:
      'Experiment design and implementation for pages, campaigns and lifecycle messages. We define the metric, calculate the sample, run the test cleanly and interpret it without cherry-picking.',
    icon: 'flask',
    timeline: 'Monthly',
    deliverables: [
      ['Test design', 'Hypothesis, primary metric, guardrail metrics and stopping rules.'],
      ['Implementation', 'Tool setup, QA and audience splitting.'],
      ['Monitoring', 'Sample ratio mismatch and data-quality checks during the test.'],
      ['Readout', 'Result, confidence, caveats and the decision.'],
    ],
    faqs: [
      ['Which testing tool do you use?', 'Optimizely, VWO, Convert, GrowthBook or your platform’s native tools. We choose based on stack and traffic.'],
      ['How long should a test run?', 'Until it reaches the pre-calculated sample and covers full business cycles. Peeking early and stopping is how false wins happen.'],
    ],
  }),
  s('web-development', 'Web Development', {
    tagline: 'Fast, accessible, maintainable websites.',
    summary:
      'Production web development for marketing sites and web apps. Modern frameworks, clean components, analytics and accessibility built in — with documentation your team can use.',
    icon: 'code',
    timeline: '6–16 weeks',
    deliverables: [
      ['Technical architecture', 'Framework, hosting, CMS and integration decisions documented.'],
      ['Component build', 'Reusable, typed components with responsive behaviour and accessible interactions.'],
      ['CMS & integrations', 'Editable content models, forms, CRM and analytics connections.'],
      ['QA & launch', 'Cross-browser, performance, accessibility and redirect checks before release.'],
    ],
    faqs: [
      ['Which stack do you use?', 'Next.js or React with TypeScript, plus a CMS that fits your team. We choose boring, well-supported tools where they are the right call.'],
      ['Will we be able to edit the site?', 'Yes. We build a content model and train your team. You are not dependent on us for copy changes.'],
    ],
  }),
  s('ecommerce-development', 'E-commerce Development', {
    tagline: 'A store built for speed and repeat purchase.',
    summary:
      'E-commerce builds and replatforms designed around product discovery, checkout and retention. Fast templates, clean data, reliable integrations and analytics that show what actually sells.',
    icon: 'cart',
    timeline: '8–16 weeks',
    deliverables: [
      ['Store architecture', 'Catalogue, collections, search, checkout and account structure.'],
      ['Theme & template build', 'Fast, responsive templates with accessible product interactions.'],
      ['Integrations', 'Payments, shipping, reviews, email and analytics connected and tested.'],
      ['Launch & optimisation', 'Migration, redirects, QA and a post-launch CRO queue.'],
    ],
    faqs: [
      ['Shopify or custom?', 'Shopify is often the right economic choice. Custom headless makes sense when content, catalogue or integration needs exceed the platform comfortably.'],
      ['Can you migrate our existing store?', 'Yes. We plan URL mapping, data migration, redirects and a staged launch to protect revenue.'],
    ],
  }),
  s('shopify-development', 'Shopify Development', {
    tagline: 'A Shopify store that punches above its theme.',
    summary:
      'Custom Shopify themes, app integrations and speed work for brands that have outgrown a template. Built to look distinctive, load fast and convert without a developer for every change.',
    icon: 'bag',
    timeline: '4–10 weeks',
    deliverables: [
      ['Custom theme', 'Bespoke sections and templates with editable content blocks.'],
      ['App & API integration', 'Subscriptions, bundles, reviews, loyalty and ERP connections.'],
      ['Speed optimisation', 'Asset audits, lazy loading and app cleanup.'],
      ['Migration & launch', 'Product, customer and URL migration with redirects.'],
    ],
    faqs: [
      ['Do you work with Shopify Plus?', 'Yes, including scripts, Functions and multi-store setups.'],
      ['Can you fix a slow Shopify store?', 'Usually. The biggest culprits are app bloat, unoptimised images and heavy third-party scripts.'],
    ],
  }),
  s('website-speed-optimization', 'Website Speed Optimization', {
    tagline: 'Fast pages earn attention and rankings.',
    summary:
      'Performance engineering for Core Web Vitals: LCP, INP and CLS. We find what is actually slow, fix it at the source and set budgets so the site does not regress after launch.',
    icon: 'gauge',
    timeline: '2–5 weeks',
    deliverables: [
      ['Field & lab audit', 'Real-user data and Lighthouse diagnostics compared.'],
      ['Critical path fixes', 'Images, fonts, JavaScript, third parties and server response reviewed.'],
      ['Performance budgets', 'Limits wired into the build and review process.'],
      ['Monitoring', 'Alerts for regressions and a monthly field-data report.'],
    ],
    faqs: [
      ['Will this improve rankings?', 'Speed is one signal among many. It reliably improves experience and conversion, and removes a technical barrier to ranking.'],
      ['Our score is 95 but it feels slow. Why?', 'Lab scores can miss real-device behaviour and interaction latency. We prioritise field data over a single Lighthouse number.'],
    ],
  }),
  s('web-accessibility', 'Web Accessibility', {
    tagline: 'Make the web usable for everyone.',
    summary:
      'Accessibility audits and remediation aligned to WCAG: keyboard navigation, contrast, semantics, forms, motion and screen-reader behaviour. Better for users and lower legal risk.',
    icon: 'accessibility',
    timeline: '3–8 weeks',
    deliverables: [
      ['WCAG audit', 'Manual and automated testing against the agreed conformance level.'],
      ['Prioritised remediation', 'Issues ranked by user impact and implementation effort.'],
      ['Component fixes', 'Semantics, focus states, ARIA and keyboard interactions corrected.'],
      ['Ongoing checks', 'Accessibility tests added to design and release processes.'],
    ],
    faqs: [
      ['Is automated testing enough?', 'No. Tools catch a fraction of issues. Keyboard and assistive-technology testing are essential.'],
      ['Can you provide a compliance statement?', 'We provide an audit and remediation evidence. Legal certification depends on your jurisdiction and should involve qualified counsel.'],
    ],
  }),
  s('lead-generation', 'Lead Generation', {
    tagline: 'A predictable path from stranger to conversation.',
    summary:
      'Lead generation systems that combine offer design, landing pages, paid media, nurture and CRM handoff. Built to produce qualified conversations, not a spreadsheet of uncontactable form fills.',
    icon: 'target',
    timeline: '4–8 weeks',
    deliverables: [
      ['Offer & funnel design', 'A compelling lead magnet, qualification and follow-up path.'],
      ['Traffic plan', 'Search, paid social and content channels matched to buyer intent.'],
      ['Capture & routing', 'Forms, enrichment, CRM sync and sales alerts.'],
      ['Nurture', 'Email and retargeting sequences for leads not ready to talk.'],
      ['Quality reporting', 'Cost per qualified lead and pipeline influence.'],
    ],
    faqs: [
      ['Do you guarantee a number of leads?', 'No. We can forecast ranges based on spend, market and offer, then report against them honestly.'],
      ['What counts as a qualified lead?', 'We define it with your sales team before launch — fit, intent and readiness — so marketing is not optimising for the wrong thing.'],
    ],
  }),
]
