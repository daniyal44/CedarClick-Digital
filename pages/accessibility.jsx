import LegalPage from '../components/LegalPage'

const sections = [
  {
    id: 'commitment',
    title: 'Our commitment',
    blocks: [
      { type: 'p', text: 'Cedar Click aims to make this website usable by as many people as possible, including people who use keyboards, screen readers, magnification, speech input or reduced-motion settings.' },
      { type: 'p', text: 'We treat accessibility as an ongoing engineering and content practice, not a one-time badge.' },
    ],
  },
  {
    id: 'standard',
    title: 'Target standard',
    blocks: [
      { type: 'p', text: 'We aim to align with the Web Content Accessibility Guidelines (WCAG) 2.2 Level AA for the public pages of this site. This is a target and an ongoing effort; it is not a claim of certified conformance.' },
      { type: 'p', text: 'Where a third-party embed or service falls short, we document the limitation and look for an accessible alternative.' },
    ],
  },
  {
    id: 'measures',
    title: 'What we have implemented',
    blocks: [
      {
        type: 'list',
        items: [
          'Semantic headings and landmark regions.',
          'Keyboard-operable navigation, menus, forms and disclosures.',
          'Visible focus states and a skip-to-content link.',
          'Text alternatives for decorative and informative graphics where appropriate.',
          'Reduced-motion support and no essential information conveyed by animation alone.',
          'Form labels, error messages and status announcements for assistive technology.',
          'Responsive layouts that avoid horizontal scrolling at phone widths.',
        ],
      },
    ],
  },
  {
    id: 'known-limitations',
    title: 'Known limitations',
    blocks: [
      { type: 'p', text: 'Some content may be provided by third-party platforms, embedded media or external documentation. We cannot guarantee the accessibility of those external experiences. Complex data visualisations may also have limited screen-reader support; ask us for an alternative format if you need one.' },
    ],
  },
  {
    id: 'feedback',
    title: 'Feedback and assistance',
    blocks: [
      { type: 'p', text: 'If you encounter a barrier, email hello@cedarclick.com with the page address and a short description of the problem. We will acknowledge the message and aim to respond within five business days.' },
      { type: 'p', text: 'If you need information in another format, tell us what would help and we will do our best to provide it.' },
    ],
  },
  {
    id: 'review',
    title: 'Review',
    blocks: [
      { type: 'p', text: 'We review accessibility as part of significant design and content changes. This statement will be updated when the site’s accessibility position changes.' },
    ],
  },
]

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility Statement"
      seoTitle="Accessibility Statement"
      updated="7 December 2026"
      summary="Our accessibility target, the measures implemented, known limitations and how to report a barrier."
      sections={sections}
    />
  )
}
