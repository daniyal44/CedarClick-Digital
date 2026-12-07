import { s } from './_helper'

export const aiServices = [
  s('ai-marketing', 'AI Marketing', {
    tagline: 'Practical AI that earns its place.',
    summary:
      'AI workflows for marketing teams: research, content production, campaign operations and reporting. We start with the economics of one workflow, prove it on real data, then scale what works.',
    icon: 'bot',
    timeline: '4–10 weeks',
    featured: true,
    stats: [['Workflow', 'audit first'], ['Human', 'review built in'], ['Named', 'internal owner']],
    deliverables: [
      ['Workflow audit', 'Recurring tasks scored for volume, risk and return.'],
      ['Production workflow', 'One working use case connected to your tools and data.'],
      ['Brand guardrails', 'Voice guide, examples, review steps and confidence thresholds.'],
      ['Evaluation set', 'Real examples that score quality before every release.'],
      ['Monitoring & ownership', 'Usage, cost, accuracy and a named internal owner.'],
    ],
    faqs: [
      ['Will AI replace our team?', 'Usually not. The strongest use cases remove repetitive production and research, freeing specialists for judgement and strategy.'],
      ['How do you stop hallucinations?', 'Grounding on approved sources, retrieval from your own data, validation rules and human review for public or high-risk output.'],
    ],
  }),
  s('ai-content', 'AI Content Production', {
    tagline: 'More drafts, same standards.',
    summary:
      'Assisted content production that keeps a human editor in charge. We build briefs, research workflows, brand prompts and review checkpoints that increase output without flattening your voice.',
    icon: 'sparkles',
    timeline: '3–6 weeks',
    deliverables: [
      ['Content workflow design', 'Brief, research, draft, edit and approval stages clarified.'],
      ['Brand prompt system', 'Reusable prompts, examples and banned patterns.'],
      ['Editor review process', 'Fact-check, voice and originality checks before publishing.'],
      ['Quality reporting', 'Throughput, edit rate and performance compared with human-only output.'],
    ],
    faqs: [
      ['Is AI content bad for SEO?', 'Unedited, generic AI content often is. Human-edited, original, experience-led content can perform well regardless of how the first draft was produced.'],
      ['Will it sound generic?', 'Not if the inputs are specific. We build prompts and briefs around your customers, data, opinions and examples.'],
    ],
  }),
  s('ai-seo', 'AI SEO', {
    tagline: 'Use AI to find and win the right demand.',
    summary:
      'AI-assisted SEO research and production: query clustering, content gap analysis, brief generation and internal-link mapping. Automation speeds the work; human strategists decide what deserves to exist.',
    icon: 'brain',
    timeline: 'Monthly',
    deliverables: [
      ['AI-assisted research', 'Large query sets clustered by intent and opportunity.'],
      ['Brief generation', 'Structured briefs with entities, questions and source requirements.'],
      ['Content QA', 'Originality, accuracy and intent checks before publishing.'],
      ['Performance loop', 'Winning patterns fed back into the next production cycle.'],
    ],
    faqs: [
      ['Is AI SEO different from SEO?', 'It is SEO with AI leverage. The fundamentals — technical health, intent, authority — still decide the outcome.'],
      ['Will you publish AI-written pages at scale?', 'No. We use AI for research and drafting support, with human editing and a quality threshold. Programmatic pages only where they are genuinely useful.'],
    ],
  }),
  s('ai-chatbots', 'AI Chatbots', {
    tagline: 'Answer questions without adding headcount.',
    summary:
      'Website and messaging chatbots grounded in your real content, with clear handoff to humans. Qualified lead capture, support deflection and after-hours coverage without a frustrating loop.',
    icon: 'message',
    timeline: '3–6 weeks',
    deliverables: [
      ['Use-case design', 'The questions worth automating and the ones that need a person.'],
      ['Knowledge grounding', 'Approved content, products and policies connected to the assistant.'],
      ['Conversation design', 'Tone, fallback paths and escalation rules.'],
      ['Analytics & monitoring', 'Containment, satisfaction, lead capture and failure review.'],
    ],
    faqs: [
      ['Will it give wrong answers?', 'Any system can. We ground answers in approved sources, set confidence thresholds and hand off when unsure.'],
      ['Can it book meetings?', 'Yes, with calendar and CRM integration. We define which meetings qualify.'],
    ],
  }),
  s('ai-agents', 'AI Agents & Workflows', {
    tagline: 'Automate the repetitive middle of marketing.',
    summary:
      'Task-specific AI agents that handle research, reporting, content operations and data enrichment. Built with permissions, logs and a human approval step for anything that leaves the building.',
    icon: 'cpu',
    timeline: '6–12 weeks',
    deliverables: [
      ['Task mapping', 'The workflow, inputs, decisions and failure modes documented.'],
      ['Agent build', 'Tools, data access and guardrails configured.'],
      ['Approval design', 'Human checkpoints for spend, publishing or customer contact.'],
      ['Monitoring', 'Logs, cost, accuracy and an owner for ongoing operation.'],
    ],
    faqs: [
      ['What should we automate first?', 'A high-volume, low-judgement task with a clear definition of done and a named owner. Not the flashiest demo.'],
      ['How do you control costs?', 'Model choice, caching, usage limits and a cost-per-task target reviewed monthly.'],
    ],
  }),
  s('marketing-automation', 'Marketing Automation', {
    tagline: 'Connect the tools and remove the manual glue.',
    summary:
      'Automation across your marketing stack: lead routing, data sync, reporting and lifecycle triggers. We reduce manual work and make the systems reliable enough to trust.',
    icon: 'workflow',
    timeline: '4–8 weeks',
    deliverables: [
      ['Stack audit', 'Tools, data flows, duplication and manual workarounds mapped.'],
      ['Automation build', 'Triggers, syncs, alerts and reporting jobs configured.'],
      ['Data quality controls', 'Validation, deduplication and error alerts.'],
      ['Documentation', 'A clear map of what runs, who owns it and how to change it.'],
    ],
    faqs: [
      ['Do we need a new stack?', 'Usually not. Most teams have the tools; the problem is the gaps and manual steps between them.'],
      ['Can you connect our CRM and ads?', 'Yes, including offline conversion imports and audience syncs with consent controls.'],
    ],
  }),
  s('predictive-analytics', 'Predictive Analytics', {
    tagline: 'See the next best action earlier.',
    summary:
      'Predictive models for churn, lead quality, lifetime value and demand. Built only where the data supports them, with honest accuracy reporting and a clear operational use for each prediction.',
    icon: 'activity',
    timeline: '6–12 weeks',
    deliverables: [
      ['Data readiness review', 'History, coverage, leakage and label quality assessed.'],
      ['Model build', 'Churn, propensity or value models with validation.'],
      ['Operational integration', 'Scores surfaced in CRM or lifecycle tools.'],
      ['Accuracy & monitoring', 'Performance tracked, retrained and explained to non-technical teams.'],
    ],
    faqs: [
      ['Do we have enough data?', 'It depends on the question and the model. We assess before committing to a build and will say when a simpler rule is better.'],
      ['Can you explain the model?', 'Yes. We report the drivers and limitations in plain language, not just an accuracy score.'],
    ],
  }),
  s('website-personalization', 'Website Personalization', {
    tagline: 'Show each visitor a more relevant page.',
    summary:
      'Personalisation for marketing sites based on source, intent, industry or lifecycle stage. We start with a small number of high-value variations and measure incremental lift, not clicks.',
    icon: 'layers',
    timeline: '4–8 weeks',
    deliverables: [
      ['Segment strategy', 'The few visitor differences worth acting on.'],
      ['Content variations', 'Headlines, proof, offers and CTAs tailored per segment.'],
      ['Implementation', 'Rules, tooling and consent-safe data usage.'],
      ['Incrementality testing', 'Holdouts and conversion analysis to prove the lift.'],
    ],
    faqs: [
      ['Is personalisation creepy?', 'It can be. We use aggregated or declared context — source, industry, page interest — rather than intrusive individual profiling.'],
      ['Which tool do you use?', 'Your CMS, a personalisation platform or a custom edge layer, depending on traffic and complexity.'],
    ],
  }),
]
