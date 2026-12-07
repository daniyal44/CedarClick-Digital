import LegalPage from '../components/LegalPage'

const sections = [
  {
    id: 'overview',
    title: 'Overview',
    blocks: [
      { type: 'p', text: 'This Cookie Policy explains how Cedar Click uses cookies, local storage and similar technologies on cedarclick.com. It should be read alongside our Privacy Policy.' },
      { type: 'p', text: 'We aim to collect as little data as possible. The site is designed to work without advertising trackers, and analytics are only enabled when a measurement ID has been configured by the site owner.' },
    ],
  },
  {
    id: 'what-are-cookies',
    title: 'What cookies and local storage are',
    blocks: [
      { type: 'p', text: 'Cookies are small text files stored by your browser. Local storage is a similar browser feature that can remember preferences between visits. Neither is inherently harmful; the question is what they are used for and whether you have a choice.' },
    ],
  },
  {
    id: 'what-we-use',
    title: 'What this site may use',
    blocks: [
      { type: 'p', text: 'Depending on the configuration of the deployed site, the following categories may apply:' },
      {
        type: 'list',
        items: [
          'Essential functionality: remembering interface preferences such as a dismissed notice or a selected filter. These are stored locally and are not used for advertising.',
          'Privacy-friendly analytics: if a privacy-focused analytics provider is enabled, it may record aggregated page views without building personal advertising profiles. Check the deployed configuration and provider documentation.',
          'Google Analytics 4 or Google Tag Manager: only if the site owner has configured a measurement ID and consent settings. These tools may set cookies or identifiers according to their own documentation.',
          'No advertising or cross-site behavioural tracking is enabled by default in this codebase.',
        ],
      },
    ],
  },
  {
    id: 'consent',
    title: 'Consent and control',
    blocks: [
      { type: 'p', text: 'Where required by law, non-essential analytics or marketing tags should be loaded only after consent. The site owner is responsible for configuring the analytics integration and any consent management platform to match the jurisdictions they serve.' },
      { type: 'p', text: 'You can clear cookies and site data through your browser settings at any time. Blocking all cookies may affect some convenience features but should not prevent access to public content.' },
    ],
  },
  {
    id: 'third-parties',
    title: 'Third-party services',
    blocks: [
      { type: 'p', text: 'If the deployed site uses a third-party analytics, form, scheduling or hosting service, that provider may process technical data under its own terms. We do not control third-party cookies; review the relevant provider policies.' },
    ],
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    blocks: [
      { type: 'p', text: 'We may update this policy when the site’s integrations change. The revision date at the top of this page shows when it was last reviewed.' },
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    blocks: [
      { type: 'p', text: 'Questions about cookies or privacy can be sent to hello@cedarclick.com. We will acknowledge the message and explain how we will handle it.' },
    ],
  },
]

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      seoTitle="Cookie Policy"
      updated="7 December 2026"
      summary="What cookies and local storage this site may use, how analytics is configured, and how to control your choices."
      sections={sections}
    />
  )
}
