import { s } from './_helper'

export const industryServices = [
  s('real-estate-marketing', 'Real Estate Marketing', {
    tagline: 'Fill the pipeline before the listing goes live.',
    summary:
      'Marketing for developers, agencies and brokers: local search, property landing pages, paid leads and CRM follow-up. Built around long consideration cycles and high-value enquiries.',
    icon: 'home',
    timeline: 'Monthly',
    deliverables: [
      ['Local & project SEO', 'Location, project and “near me” visibility for buyers and investors.'],
      ['Property landing pages', 'Fast, visual pages with floor plans, galleries and enquiry capture.'],
      ['Paid lead generation', 'Google, Meta and portal-adjacent campaigns with qualification.'],
      ['Lead nurture & CRM', 'Follow-up sequences for buyers who are months from a decision.'],
    ],
    faqs: [
      ['Do you work with individual agents?', 'Yes, though the programme is usually more efficient for teams and developers with multiple listings.'],
      ['How do you improve lead quality?', 'Better qualification, clearer offer language and CRM routing based on budget, timeline and location fit.'],
    ],
  }),
  s('healthcare-marketing', 'Healthcare Marketing', {
    tagline: 'Help patients find the right care.',
    summary:
      'Patient-focused marketing for clinics, practices and health brands: local search, service pages, appointment journeys and compliant communications. Clear, calm and privacy-aware.',
    icon: 'stethoscope',
    timeline: 'Monthly',
    deliverables: [
      ['Local visibility', 'Google Business Profile, service-area pages and review management.'],
      ['Service & condition content', 'Patient-friendly pages reviewed for accuracy and compliance.'],
      ['Appointment journeys', 'Landing pages, forms and reminders that reduce no-shows.'],
      ['Reputation programme', 'Ethical review requests and response guidance.'],
    ],
    faqs: [
      ['Are you familiar with healthcare advertising rules?', 'We work within common privacy and advertising constraints and involve your compliance lead. We are not a legal adviser.'],
      ['Can you market cosmetic or elective services?', 'Yes, with careful attention to claims, consent and platform policies.'],
    ],
  }),
  s('saas-marketing', 'SaaS Marketing', {
    tagline: 'Turn signups into retained revenue.',
    summary:
      'Marketing for B2B and product-led SaaS: positioning, search, content, paid acquisition and lifecycle. We optimise the whole funnel, including activation and retention, not just trials.',
    icon: 'cloud',
    timeline: 'Monthly',
    deliverables: [
      ['Positioning & ICP', 'The buyer, use case and message that earns the demo or signup.'],
      ['Search & content engine', 'Comparison, alternative, integration and problem-led content.'],
      ['Paid acquisition', 'Search, LinkedIn and retargeting tied to qualified pipeline.'],
      ['Product-led lifecycle', 'Onboarding, activation and expansion messaging.'],
    ],
    faqs: [
      ['Do you work with product-led growth?', 'Yes. We connect acquisition messaging to the activation moment and the data that proves it happened.'],
      ['How do you measure SaaS marketing?', 'Qualified pipeline, trial-to-paid, activation, CAC payback and net revenue retention.'],
    ],
  }),
  s('ecommerce-marketing', 'E-commerce Marketing', {
    tagline: 'More than a ROAS number.',
    summary:
      'Full-funnel marketing for online stores: acquisition, conversion, email and retention. We balance paid growth with margin, repeat purchase and the channels that actually compound.',
    icon: 'bag',
    timeline: 'Monthly',
    deliverables: [
      ['Channel mix & margin model', 'Acquisition channels assessed against contribution margin.'],
      ['Conversion programme', 'Landing pages, PDPs, checkout and CRO testing.'],
      ['Lifecycle & retention', 'Email, SMS and loyalty flows that increase repeat revenue.'],
      ['Measurement', 'Blended CAC, new vs returning revenue and incrementality.'],
    ],
    faqs: [
      ['Can you improve ROAS?', 'Often, but ROAS alone can mislead. We optimise contribution margin and repeat revenue as well.'],
      ['Do you manage Amazon too?', 'Yes, as a separate channel with its own listing and advertising strategy.'],
    ],
  }),
  s('restaurant-marketing', 'Restaurant Marketing', {
    tagline: 'Fill tables, not just feeds.',
    summary:
      'Local marketing for restaurants, cafés and hospitality groups: maps, reviews, offers, social content and reservation journeys. Built around the realities of daily operations.',
    icon: 'utensils',
    timeline: 'Monthly',
    deliverables: [
      ['Local search & maps', 'Google Business Profile, menu accuracy and location pages.'],
      ['Social & short-form video', 'Food, team and behind-the-scenes content that travels.'],
      ['Offers & campaigns', 'Seasonal promotions, events and loyalty communication.'],
      ['Review & reputation care', 'Response playbooks and review growth.'],
    ],
    faqs: [
      ['Do you manage delivery-platform presence?', 'We advise on positioning and offers, and can coordinate with your delivery partners, though we do not manage their accounts directly.'],
      ['Can you work with multiple locations?', 'Yes, with shared brand systems and location-level calendars.'],
    ],
  }),
  s('education-marketing', 'Education Marketing', {
    tagline: 'Reach students and parents at decision time.',
    summary:
      'Marketing for schools, universities, course providers and edtech: programme pages, search visibility, paid campaigns and enquiry nurture. Built around intake cycles and trust.',
    icon: 'graduation',
    timeline: 'Monthly',
    deliverables: [
      ['Programme & course SEO', 'Pages that answer fees, eligibility, outcomes and location questions.'],
      ['Enquiry generation', 'Search and social campaigns matched to intake periods.'],
      ['Nurture & conversion', 'Email and CRM flows for applicants and parents.'],
      ['Reputation content', 'Student stories, outcomes and accreditations presented credibly.'],
    ],
    faqs: [
      ['Do you work with local and international student markets?', 'Yes, with market-specific messaging, search behaviour and compliance awareness.'],
      ['Can you support agent channels?', 'We can create partner-ready assets and track enquiries, while your team manages agent relationships.'],
    ],
  }),
  s('finance-marketing', 'Finance Marketing', {
    tagline: 'Trust first, conversion second.',
    summary:
      'Marketing for fintech, financial advisers and finance brands: clear explainers, compliant acquisition and lifecycle communication. Built to earn trust in a category where trust is scarce.',
    icon: 'landmark',
    timeline: 'Monthly',
    deliverables: [
      ['Education-led content', 'Plain-language explainers and comparison pages.'],
      ['Compliant acquisition', 'Search and paid campaigns with review-aware creative.'],
      ['Lead & application journeys', 'Forms, qualification and follow-up designed to reduce drop-off.'],
      ['Trust assets', 'Security, regulatory and team credibility made visible.'],
    ],
    faqs: [
      ['Do you understand financial promotions rules?', 'We work with your compliance team and build review into the workflow. We are not a regulated adviser.'],
      ['Can you market high-consideration products?', 'Yes. Long consideration cycles need content, proof and nurture rather than aggressive direct response.'],
    ],
  }),
  s('startup-marketing', 'Startup Marketing', {
    tagline: 'Find traction before scaling spend.',
    summary:
      'Marketing for early-stage teams that need evidence, not a full-funnel programme yet. We test the positioning, channel and offer in focused sprints, then build what shows real pull.',
    icon: 'rocket',
    timeline: '4–8 weeks',
    deliverables: [
      ['Traction hypothesis', 'The riskiest assumption and the cheapest test that could disprove it.'],
      ['Positioning & landing page', 'A credible message and conversion path for the first audience.'],
      ['Channel experiments', 'Two or three focused tests with clear success criteria.'],
      ['Learning review', 'What the evidence says and what to invest in next.'],
    ],
    faqs: [
      ['We have no budget. Can you still help?', 'We can scope a focused sprint, but meaningful marketing requires some investment. We will tell you honestly what is realistic.'],
      ['Do you work on equity or revenue share?', 'No. We work on defined fees so our advice stays independent.'],
    ],
  }),
]
