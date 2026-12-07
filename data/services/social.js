import { s } from './_helper'

export const socialServices = [
  s('social-media-strategy', 'Social Media Strategy', {
    tagline: 'A channel plan with a reason to exist.',
    summary:
      'A practical social strategy built around your audience, your voice and the platforms where attention is actually available. We define channel roles, content pillars, cadence and the metrics that matter.',
    icon: 'compass',
    timeline: '3–5 weeks',
    deliverables: [
      ['Audience & competitor audit', 'Where your buyers spend time, what they engage with and which competitors are doing it well.'],
      ['Channel roles', 'Which platforms get priority and what each one is responsible for.'],
      ['Content pillars & formats', 'Recurring ideas, formats and series that fit your production capacity.'],
      ['Measurement plan', 'Reach, engagement, community health and commercial outcomes defined honestly.'],
    ],
    faqs: [
      ['Do we need to be on every platform?', 'No. Two or three well-run channels usually beat five neglected ones. We recommend based on audience and capacity.'],
      ['How often should we post?', 'It depends on format and platform, but consistency beats bursts. We set a cadence you can sustain for six months.'],
    ],
  }),
  s('social-media-management', 'Social Media Management', {
    tagline: 'Always-on publishing, without the panic.',
    summary:
      'End-to-end social management: planning, design, copy, scheduling, publishing and reporting. A calm monthly rhythm with approvals built in and every post tied to a clear intention.',
    icon: 'users',
    timeline: 'Monthly',
    featured: true,
    stats: [['Monthly', 'content calendar'], ['Native', 'creative formats'], ['Daily', 'monitoring']],
    deliverables: [
      ['Monthly content calendar', 'Posts, stories, reels and carousels mapped to pillars and key dates.'],
      ['Design & copy', 'Platform-native creative and captions in your voice.'],
      ['Publishing & scheduling', 'Approved content scheduled and monitored across channels.'],
      ['Community management', 'Comment and DM responses with clear escalation rules.'],
      ['Monthly report', 'What performed, what did not and the next month’s experiments.'],
    ],
    faqs: [
      ['Do you need access to our accounts?', 'Yes, through platform-native roles or a scheduling tool. You retain ownership and can revoke access at any time.'],
      ['How many posts are included?', 'We scope volume by channel and format. Most brands start with a sustainable monthly set and adjust after the first cycle.'],
    ],
  }),
  s('community-management', 'Community Management', {
    tagline: 'Turn comments into relationships.',
    summary:
      'Daily community care across social platforms, review sites and messaging channels. We answer in your voice, surface product insight and escalate the conversations that need a human decision.',
    icon: 'chat',
    timeline: 'Monthly',
    deliverables: [
      ['Response playbook', 'Tone, approved answers, escalation thresholds and out-of-hours rules.'],
      ['Daily engagement', 'Comments, DMs, mentions and reviews responded to within agreed windows.'],
      ['Insight log', 'Recurring questions, complaints and feature requests fed back to your team.'],
      ['Crisis escalation', 'A clear path for sensitive, legal or safety-related messages.'],
    ],
    faqs: [
      ['Do you answer in multiple languages?', 'We cover common languages and can arrange native support for key markets.'],
      ['What are your response times?', 'Typically within a few business hours, with faster windows for paid campaigns and known issues.'],
    ],
  }),
  s('influencer-marketing', 'Influencer Marketing', {
    tagline: 'Borrow trust, then earn it back.',
    summary:
      'Creator partnerships built on audience fit and measurable outcomes. We source, brief, negotiate, manage and measure creators — from micro-community voices to larger campaigns.',
    icon: 'star',
    timeline: '4–8 weeks per campaign',
    deliverables: [
      ['Creator sourcing', 'Vetted creators scored on audience fit, engagement quality and brand risk.'],
      ['Brief & creative direction', 'Clear talking points with room for the creator’s own voice.'],
      ['Contracts & usage rights', 'Deliverables, exclusivity, disclosure and paid amplification rights agreed up front.'],
      ['Campaign measurement', 'Reach, engagement, code or link conversions and content reuse value.'],
    ],
    faqs: [
      ['Do you pay creators?', 'Yes. Credible creator partnerships involve fair compensation. Gifting-only campaigns have limited reach and disclosure risk.'],
      ['How do you choose creators?', 'Audience relevance, engagement authenticity, brand safety and content quality matter more than follower count.'],
    ],
  }),
  s('user-generated-content', 'UGC & Creator Content', {
    tagline: 'Real people make better ads.',
    summary:
      'User-generated and creator-style content for organic and paid channels. We source contributors, direct the brief and edit assets into hooks, testimonials and product demonstrations that feel native.',
    icon: 'camera',
    timeline: '3–6 weeks',
    deliverables: [
      ['Contributor sourcing', 'Customers and creators briefed on usage, disclosure and deliverables.'],
      ['Content direction', 'Shot lists and hooks designed for the platform, not a brand film.'],
      ['Editing & variations', 'Multiple hooks, captions and lengths from each shoot.'],
      ['Rights management', 'Clear usage rights for paid, organic and website use.'],
    ],
    faqs: [
      ['Can we use UGC in paid ads?', 'Yes, with documented permission. We build usage rights into every contributor agreement.'],
      ['Does UGC work for B2B?', 'It can — customer testimonials and practitioner explanations often outperform polished brand content.'],
    ],
  }),
  s('social-listening', 'Social Listening & Insights', {
    tagline: 'Hear the market before it tells you.',
    summary:
      'Monitoring of brand mentions, competitors, category conversations and emerging complaints. We turn the noise into a monthly insight brief your product, content and support teams can act on.',
    icon: 'headphones',
    timeline: 'Monthly',
    deliverables: [
      ['Monitoring setup', 'Queries for brand, products, competitors, executives and category terms.'],
      ['Sentiment & volume tracking', 'Trends over time, with context and representative examples.'],
      ['Competitor share of voice', 'Who owns the conversation and where the gaps are.'],
      ['Actionable insight brief', 'The three things worth changing this month, not a dashboard dump.'],
    ],
    faqs: [
      ['Which tool do you use?', 'Brandwatch, Talkwalker, Sprout or native tools depending on scale and budget. The tool matters less than the analysis.'],
      ['Can you monitor reviews too?', 'Yes. Review sites, app stores and community forums are often more useful than social mentions alone.'],
    ],
  }),
  s('short-form-video', 'Short-Form Video', {
    tagline: 'Earn the first three seconds.',
    summary:
      'Reels, TikToks and Shorts built around hooks, pacing and a clear payoff. We plan series, write scripts, edit native cuts and iterate based on retention instead of guesswork.',
    icon: 'video',
    timeline: 'Monthly',
    deliverables: [
      ['Series & hook planning', 'Recurring formats and opening lines designed for retention.'],
      ['Scripts & shot direction', 'Tight scripts with room for personality and platform nuance.'],
      ['Native editing', 'Captions, pacing, sound and aspect ratios built for each platform.'],
      ['Retention analysis', 'Hook rate, watch time and drop-off reviewed to improve the next batch.'],
    ],
    faqs: [
      ['Do we need to be on camera?', 'Not necessarily. Faceless formats, screen recordings, animation and UGC can all work. We choose based on your strengths.'],
      ['How many videos per month?', 'We scope by production style. A sustainable series usually beats a one-off viral attempt.'],
    ],
  }),
  s('linkedin-branding', 'LinkedIn Personal Branding', {
    tagline: 'Make your experts findable and credible.',
    summary:
      'LinkedIn programmes for founders and senior operators: profile optimisation, content pillars, ghostwriting and engagement routines that build a real professional audience over time.',
    icon: 'briefcase',
    timeline: 'Monthly',
    deliverables: [
      ['Profile optimisation', 'Headline, about section, featured content and proof made clear.'],
      ['Content pillars', 'Three to four themes the person can speak about credibly.'],
      ['Ghostwritten posts', 'Drafts in the person’s voice, with a short weekly review.'],
      ['Engagement routine', 'Commenting and relationship-building habits that compound.'],
    ],
    faqs: [
      ['Will posts sound like me?', 'We interview you and build a voice profile. You approve every post before it goes live.'],
      ['Is this just lead generation?', 'Not directly. It builds trust and inbound interest over time, which is slower and more durable than cold outreach.'],
    ],
  }),
  s('social-content-calendar', 'Social Content Calendar', {
    tagline: 'A month of content, planned in one place.',
    summary:
      'A practical, approval-friendly content calendar covering campaigns, product moments, educational series and community prompts. Built in your tool, with assets and copy ready to publish.',
    icon: 'calendar',
    timeline: 'Monthly',
    deliverables: [
      ['Monthly calendar', 'Every post, format, channel, owner and publish date in one view.'],
      ['Campaign mapping', 'Launches, seasonal moments and always-on pillars balanced.'],
      ['Asset checklist', 'Copy, image, video and link requirements per post.'],
      ['Approval workflow', 'Clear review rounds and a final lock date.'],
    ],
    faqs: [
      ['Which tools do you use?', 'Notion, Airtable, ClickUp, Buffer, Later or your existing stack. We adapt to what your team already opens.'],
      ['Can we edit the calendar ourselves?', 'Yes. It is built to be owned by your team, with clear instructions and templates.'],
    ],
  }),
]
