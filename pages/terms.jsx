import LegalPage from '../components/LegalPage'

const sections = [
  {
    id: 'acceptance',
    title: 'Acceptance of terms',
    blocks: [
      {
        type: 'p',
        text: 'These Terms of Service govern your use of cedarclick.com and any services provided by Cedar Click. By using this website or engaging our services, you agree to these terms. If you do not agree, please do not use the site or our services.',
      },
      {
        type: 'p',
        text: 'Where a signed proposal, statement of work or master services agreement exists between you and Cedar Click, that document takes precedence over these terms for the services it covers.',
      },
    ],
  },
  {
    id: 'services',
    title: 'Our services',
    blocks: [
      {
        type: 'p',
        text: 'We provide search engine optimization, answer engine optimization, generative engine optimization, paid media, content, social media, email lifecycle, web design, conversion optimization, analytics and related marketing services. The specific scope, deliverables, assumptions and exclusions for an engagement are set out in a written proposal or statement of work.',
      },
      {
        type: 'p',
        text: 'Website content is provided for general information. It is not professional advice, and it does not create a client relationship on its own.',
      },
    ],
  },
  {
    id: 'proposals-payment',
    title: 'Proposals, fees and payment',
    blocks: [
      { type: 'p', text: 'Unless stated otherwise in a proposal:' },
      {
        type: 'list',
        items: [
          'A signed proposal or written approval is required before work begins.',
          'Projects are invoiced according to the schedule in the proposal, typically an initial payment and milestone or monthly invoices.',
          'Invoices are payable within 14 days of issue unless agreed otherwise.',
          'Late payment may pause work and may attract interest at the rate stated in the proposal or permitted by law.',
          'Fees exclude applicable taxes, third-party licences and expenses, which are identified where possible.',
        ],
      },
      {
        type: 'p',
        text: 'Scope changes are quoted before work proceeds. We will not silently expand a project and invoice for it later.',
      },
    ],
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual property and ownership',
    blocks: [
      {
        type: 'p',
        text: 'On full payment of the fees for an engagement, you receive ownership of the final deliverables specifically created for you, including source code and design files, unless the proposal says otherwise.',
      },
      {
        type: 'p',
        text: 'We retain ownership of our pre-existing tools, libraries, templates, methods and know-how. Where these are embedded in your deliverables, we grant you a perpetual, worldwide, royalty-free licence to use them as part of those deliverables.',
      },
      {
        type: 'p',
        text: 'Third-party components, fonts, images and software remain subject to their own licences. We identify material third-party dependencies in the handover.',
      },
    ],
  },
  {
    id: 'client-responsibilities',
    title: 'Your responsibilities',
    blocks: [
      { type: 'p', text: 'To deliver well, we rely on you to:' },
      {
        type: 'list',
        items: [
          'Provide timely access to information, systems, stakeholders and approvals.',
          'Ensure you have the rights to any content, data or assets you provide to us.',
          'Nominate a decision-maker with authority to approve work.',
          'Use delivered systems lawfully and maintain them after the support period, unless we have agreed to operate them.',
        ],
      },
      {
        type: 'p',
        text: 'Delays caused by outstanding inputs may affect timelines and, where the delay is substantial, the agreed fee.',
      },
    ],
  },
  {
    id: 'confidentiality',
    title: 'Confidentiality',
    blocks: [
      {
        type: 'p',
        text: 'Each party may receive confidential information from the other. We will use client confidential information only to deliver the agreed services, protect it with reasonable care, and not disclose it except to team members and subcontractors who need it and are bound by confidentiality obligations.',
      },
      {
        type: 'p',
        text: 'We may reference a client by name and describe the public outcome of a project unless the proposal or a separate agreement says otherwise. We will not publish sensitive details without written approval.',
      },
    ],
  },
  {
    id: 'warranties',
    title: 'Warranties and support',
    blocks: [
      {
        type: 'p',
        text: 'We warrant that services will be performed with reasonable skill and care and that deliverables will substantially conform to the agreed specification. For 30 days after launch, we will correct defects in our work at no additional charge.',
      },
      {
        type: 'p',
        text: 'This warranty does not cover issues caused by third-party changes, hosting environments we do not control, client modifications, or misuse. Ongoing support beyond the warranty period is available under a separate agreement.',
      },
    ],
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    blocks: [
      {
        type: 'p',
        text: 'To the maximum extent permitted by law, neither party is liable for indirect, incidental, special or consequential losses, including loss of profit, revenue, data or goodwill.',
      },
      {
        type: 'p',
        text: 'Our total aggregate liability arising from an engagement is limited to the fees paid by you for that engagement in the twelve months preceding the claim. Nothing in these terms excludes liability that cannot lawfully be excluded.',
      },
    ],
  },
  {
    id: 'third-party',
    title: 'Third-party services',
    blocks: [
      {
        type: 'p',
        text: 'Deliverables may integrate third-party platforms, APIs or licences. We are not responsible for their availability, pricing, performance or terms, and we do not control their changes. We will make reasonable efforts to identify material third-party dependencies and risks during scoping.',
      },
    ],
  },
  {
    id: 'termination',
    title: 'Suspension and termination',
    blocks: [
      {
        type: 'p',
        text: 'Either party may terminate an engagement for material breach that remains uncured 14 days after written notice, or immediately if the other party becomes insolvent.',
      },
      {
        type: 'p',
        text: 'On termination, you pay for work completed and approved expenses incurred up to that date. We will provide the work product created to that point and a reasonable handover, subject to payment. Clauses that by their nature should survive termination will do so.',
      },
    ],
  },
  {
    id: 'governing-law',
    title: 'Governing law',
    blocks: [
      {
        type: 'p',
        text: 'Governing law and jurisdiction are confirmed in the signed services agreement for each engagement. These website terms are provided for general information and do not replace that agreement. Before starting formal proceedings, both parties agree to attempt a good-faith discussion.',
      },
    ],
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    blocks: [
      {
        type: 'p',
        text: 'We may update these terms from time to time. The version published on this page at the time of your use applies to that use. Existing engagements are governed by the terms in the applicable signed proposal.',
      },
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    blocks: [
      {
        type: 'p',
        text: 'Questions about these terms can be sent to hello@cedarclick.com. We will respond within a reasonable period.',
      },
    ],
  },
]

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      seoTitle="Terms of Service"
      updated="4 December 2026"
      summary="The practical rules of working together: scope, payment, ownership, confidentiality and liability — without the impenetrable legalese."
      sections={sections}
    />
  )
}
