import { s } from './_helper'

export const lifecycleServices = [
  s('email-marketing', 'Email Marketing', {
    tagline: 'Your most profitable channel, properly run.',
    summary:
      'Strategy, copy, design and send management for campaigns that people actually open. We build a sustainable calendar, segment the list and measure revenue rather than vanity metrics.',
    icon: 'mail',
    timeline: 'Monthly',
    featured: true,
    stats: [['Lifecycle', 'flows & campaigns'], ['Segmented', 'list strategy'], ['Revenue', 'reporting']],
    deliverables: [
      ['List & segment audit', 'Consent, hygiene, engagement segments and deliverability foundations.'],
      ['Campaign calendar', 'Promotions, education and lifecycle messages planned around the buying cycle.'],
      ['Design & copy', 'Brand-consistent templates and copy tested for clarity and action.'],
      ['A/B testing', 'Subject lines, offers, layouts and send times tested with clear rules.'],
      ['Revenue reporting', 'Revenue per recipient, flow performance and list health in one view.'],
    ],
    faqs: [
      ['Our list is small. Is this worth it?', 'Often yes — owned audiences usually convert better than rented ones. We focus on quality and segmentation rather than list size.'],
      ['Can you fix our deliverability?', 'Yes. Authentication, list hygiene, consent and sending reputation are part of every engagement.'],
    ],
  }),
  s('newsletter-management', 'Newsletter Management', {
    tagline: 'A newsletter people look forward to.',
    summary:
      'A consistent, well-edited newsletter that builds a relationship between issues. We handle the editorial plan, writing, design, sending and subscriber growth without turning it into a sales flyer.',
    icon: 'send',
    timeline: 'Monthly',
    deliverables: [
      ['Editorial format', 'A repeatable structure that balances usefulness, personality and promotion.'],
      ['Writing & curation', 'Original commentary, links and stories selected for the audience.'],
      ['Design & send', 'Clean templates, responsive layouts and deliverability checks.'],
      ['Growth plan', 'Signup placement, referral loops and content that earns forwards.'],
    ],
    faqs: [
      ['How often should we send?', 'A cadence you can sustain with quality. Monthly is usually better than weekly filler.'],
      ['Can it still support sales?', 'Yes, with a clear ratio of value to promotion and a relevant offer rather than a hard pitch every issue.'],
    ],
  }),
  s('email-automation', 'Email Automation', {
    tagline: 'The right message, the moment it matters.',
    summary:
      'Lifecycle flows for welcome, onboarding, abandonment, re-engagement and post-purchase. We design the journey, write the messages and build the logic so it runs without daily management.',
    icon: 'workflow',
    timeline: '3–6 weeks',
    deliverables: [
      ['Journey mapping', 'Triggers, delays, conditions and exit rules mapped before build.'],
      ['Flow copy & design', 'Messages written for the specific moment, not generic promotions.'],
      ['Platform build', 'Flows built and tested in Klaviyo, HubSpot, Customer.io or your platform.'],
      ['QA & monitoring', 'Delivery, timing, segmentation and revenue tracked after launch.'],
    ],
    faqs: [
      ['Which flows should we start with?', 'Usually welcome, browse or cart abandonment, post-purchase and win-back. We prioritise by revenue potential.'],
      ['Will automations feel robotic?', 'Only if they are written that way. We design for relevance and tone, and suppress messages when the customer has already acted.'],
    ],
  }),
  s('lead-nurturing', 'Lead Nurturing', {
    tagline: 'Turn interest into a qualified conversation.',
    summary:
      'Nurture programmes that educate, qualify and route leads toward sales. Built around real objections and buying signals, with content that earns the next step rather than demanding it.',
    icon: 'route',
    timeline: '4–8 weeks',
    deliverables: [
      ['Buyer journey mapping', 'Stages, questions and objections from first touch to sales conversation.'],
      ['Nurture sequences', 'Email, content and retargeting sequences matched to intent.'],
      ['Lead scoring', 'Behavioural and fit-based signals used to prioritise follow-up.'],
      ['Sales handoff', 'CRM fields, alerts and talk tracks so good leads are not lost.'],
    ],
    faqs: [
      ['Do we need marketing automation?', 'A CRM and email platform are usually enough to start. We recommend the simplest stack that supports the journey.'],
      ['How long should a nurture sequence be?', 'As long as it stays useful. We measure progression and unsubscribes, and cut sections that do not earn attention.'],
    ],
  }),
  s('sms-marketing', 'SMS Marketing', {
    tagline: 'Short, timely and impossible to ignore.',
    summary:
      'Compliant SMS campaigns and flows for launches, reminders and time-sensitive offers. We keep messages useful, frequency respectful and every send tied to a measurable action.',
    icon: 'phone',
    timeline: '2–4 weeks setup',
    deliverables: [
      ['Consent & compliance', 'Opt-in language, records, quiet hours and regional rules.'],
      ['Campaign calendar', 'High-value sends planned around real moments, not daily blasts.'],
      ['Copy & links', 'Short messages with clear action and mobile-first landing pages.'],
      ['Performance review', 'Opt-out rate, click-through and attributed revenue.'],
    ],
    faqs: [
      ['Will SMS annoy customers?', 'It can if overused. We prioritise relevance and frequency caps, and reserve SMS for genuinely time-sensitive value.'],
      ['Do you handle compliance?', 'We implement consent and opt-out requirements, and work with your legal team for region-specific rules.'],
    ],
  }),
  s('whatsapp-marketing', 'WhatsApp Marketing', {
    tagline: 'Conversations where your customers already are.',
    summary:
      'WhatsApp Business campaigns and flows for updates, support and re-engagement. Template messages, opt-in management and conversational handoff designed for trust and compliance.',
    icon: 'chat',
    timeline: '3–5 weeks setup',
    deliverables: [
      ['Business setup', 'WhatsApp Business API, verified profile and template approval.'],
      ['Journey design', 'Order updates, reminders, support and re-engagement flows.'],
      ['Conversational copy', 'Short, human messages with clear next steps.'],
      ['Opt-in & reporting', 'Consent management, delivery and response reporting.'],
    ],
    faqs: [
      ['Can we message people without opting in?', 'No. WhatsApp requires opt-in and approved templates for business-initiated messages. We build the consent process properly.'],
      ['Does this replace email?', 'No. WhatsApp is strongest for timely, conversational messages; email remains better for longer content and nurture.'],
    ],
  }),
  s('crm-setup', 'CRM Setup & Migration', {
    tagline: 'One honest view of every relationship.',
    summary:
      'CRM implementation and cleanup for marketing and sales teams. We define stages, fields, automations and reporting, then migrate data without dragging the old mess into the new system.',
    icon: 'database',
    timeline: '4–8 weeks',
    deliverables: [
      ['CRM audit & design', 'Pipeline stages, fields, ownership and lifecycle definitions.'],
      ['Data migration', 'Deduplication, cleanup, mapping and validation before go-live.'],
      ['Automations', 'Lead assignment, reminders, sequences and marketing sync.'],
      ['Training & documentation', 'Team onboarding and a practical admin guide.'],
    ],
    faqs: [
      ['Which CRM do you support?', 'HubSpot, Salesforce, Pipedrive, Zoho and others. We recommend based on process complexity, budget and existing stack.'],
      ['Can you clean our existing data?', 'Yes. We assess duplicates, missing fields and stale records, then agree what to migrate and what to archive.'],
    ],
  }),
  s('customer-retention', 'Customer Retention Marketing', {
    tagline: 'Growth from the customers you already have.',
    summary:
      'Retention programmes that reduce churn and increase repeat value: onboarding, usage nudges, win-back flows and loyalty communication. Built on customer data, not generic blasts.',
    icon: 'heart',
    timeline: '4–8 weeks',
    deliverables: [
      ['Retention audit', 'Churn reasons, lifecycle gaps and the moments that predict loyalty.'],
      ['Lifecycle programme', 'Onboarding, adoption, renewal and win-back communications.'],
      ['Segmentation', 'Value, tenure and behaviour-based messaging.'],
      ['Measurement', 'Retention, repeat purchase, expansion and reactivation tracked.'],
    ],
    faqs: [
      ['How is this different from email marketing?', 'Email is a channel; retention is the strategy. We use email, SMS, product messaging and support touchpoints together.'],
      ['Can you reduce churn quickly?', 'Some fixes — onboarding and win-back — show results fast. Structural churn usually requires product or service changes too.'],
    ],
  }),
  s('loyalty-programs', 'Loyalty & Referral Programs', {
    tagline: 'Make it worth coming back — and telling a friend.',
    summary:
      'Loyalty and referral programmes designed around real customer value. We define rewards, mechanics, communication and fraud controls, then measure incremental behaviour rather than signups alone.',
    icon: 'gem',
    timeline: '6–10 weeks',
    deliverables: [
      ['Programme design', 'Reward structure, tiers, earn and burn mechanics, and margin impact.'],
      ['Platform setup', 'Loyalty or referral software configured and integrated with your stack.'],
      ['Launch communication', 'Email, SMS, on-site and support messaging.'],
      ['Incrementality measurement', 'Repeat rate, referral quality and programme cost per incremental order.'],
    ],
    faqs: [
      ['Which loyalty platform should we use?', 'It depends on your e-commerce stack, volume and desired mechanics. We compare options before recommending one.'],
      ['How do we prevent referral fraud?', 'Verification, caps, device checks and manual review thresholds. We design controls before launch.'],
    ],
  }),
]
