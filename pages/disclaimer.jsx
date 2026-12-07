import LegalPage from '../components/LegalPage'

const sections = [
  {
    id: 'general',
    title: 'General information only',
    blocks: [
      { type: 'p', text: 'The content on cedarclick.com is provided for general information and educational purposes. It does not constitute legal, financial, medical, regulatory or other professional advice, and it does not create a client relationship on its own.' },
      { type: 'p', text: 'You should obtain advice appropriate to your circumstances before acting on anything you read here. Marketing outcomes depend on many factors outside any agency’s control.' },
    ],
  },
  {
    id: 'no-guarantees',
    title: 'No guarantees',
    blocks: [
      { type: 'p', text: 'Cedar Click does not guarantee rankings, traffic, conversions, revenue, AI citations, inclusion in any search feature or any other specific result. Search engines, advertising platforms and AI systems control their own products and can change them without notice.' },
      { type: 'p', text: 'Any timelines, examples or engagement models on this site are illustrative planning aids, not promises about a specific outcome.' },
    ],
  },
  {
    id: 'case-studies',
    title: 'Case studies, testimonials and examples',
    blocks: [
      { type: 'p', text: 'We do not publish invented client names, logos, quotes or performance results. Engagement-model pages are clearly labelled as illustrative and are not client case studies.' },
      { type: 'p', text: 'When verified case studies or testimonials are published, they are shared only with written client permission and approved facts. References may be provided during a proposal process.' },
    ],
  },
  {
    id: 'external-links',
    title: 'External links',
    blocks: [
      { type: 'p', text: 'This site links to third-party documentation, platforms and resources for further reading. We do not control those sites and are not responsible for their content, availability, accuracy or terms.' },
    ],
  },
  {
    id: 'ai-content',
    title: 'AI-assisted content',
    blocks: [
      { type: 'p', text: 'Some research, drafting or editing may be assisted by AI tools. Published content is reviewed by a human editor. AI systems can make mistakes; verify time-sensitive or consequential information with official sources.' },
    ],
  },
  {
    id: 'limitation',
    title: 'Limitation of liability',
    blocks: [
      { type: 'p', text: 'To the extent permitted by law, Cedar Click is not liable for any loss or damage arising from reliance on the general information on this website. This disclaimer does not limit liability that cannot lawfully be excluded.' },
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    blocks: [
      { type: 'p', text: 'Questions about this disclaimer can be sent to hello@cedarclick.com.' },
    ],
  },
]

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      seoTitle="Disclaimer"
      updated="7 December 2026"
      summary="The limits of the information on this site, our no-guarantee policy and how we handle case studies, testimonials and AI-assisted content."
      sections={sections}
    />
  )
}
