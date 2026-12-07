import { s } from './_helper'

export const creativeServices = [
  s('video-production', 'Video Production', {
    tagline: 'One shoot, a month of content.',
    summary:
      'Brand films, product videos, customer stories and social content produced with a clear purpose. We plan for reuse from the start, so one production day feeds every channel.',
    icon: 'video',
    timeline: '4–8 weeks',
    deliverables: [
      ['Concept & script', 'The message, story and calls to action agreed before the camera arrives.'],
      ['Production', 'Directing, filming and sound with platform formats planned in.'],
      ['Edit & post', 'Colour, sound, captions, graphics and brand compliance.'],
      ['Cutdowns', 'Short social, ad and web versions from the same footage.'],
    ],
    faqs: [
      ['Do you handle the whole production?', 'Yes: concept, crew, location, talent, edit and delivery. You can also bring existing footage for editing only.'],
      ['How long is a typical shoot day?', 'One day covers most brand or product content, often with multiple setups. Larger campaigns and multi-location shoots are scoped separately.'],
    ],
  }),
  s('motion-graphics', 'Motion Graphics', {
    tagline: 'Explain complex things quickly.',
    summary:
      'Animated explainers, product demos and data stories that make an idea legible in seconds. Designed for the platform, with brand-consistent motion and clear accessibility.',
    icon: 'film',
    timeline: '3–6 weeks',
    deliverables: [
      ['Storyboard', 'The sequence and key frames agreed before animation.'],
      ['Design & animation', 'Custom graphics, typography and transitions.'],
      ['Sound & captions', 'Music, voiceover and accessible captions.'],
      ['Format delivery', 'Web, social and presentation versions.'],
    ],
    faqs: [
      ['Do you write the script?', 'Yes, usually with your subject experts. A strong script saves more time than any animation trick.'],
      ['Can you work from our brand assets?', 'Yes. We use your type, colour and illustration style, and flag gaps in the system.'],
    ],
  }),
  s('explainer-videos', 'Explainer Videos', {
    tagline: 'Make the value obvious in 60 seconds.',
    summary:
      'Short explainer videos for websites, sales and onboarding. We reduce a complex offer to a clear problem, a simple mechanism and a credible reason to act.',
    icon: 'play',
    timeline: '3–5 weeks',
    deliverables: [
      ['Narrative structure', 'Problem, mechanism, proof and action.'],
      ['Script & storyboard', 'Plain-language script with visual direction.'],
      ['Animation or live action', 'Production style chosen to fit budget and message.'],
      ['Placement kit', 'Landing page, ads, email and sales versions.'],
    ],
    faqs: [
      ['How long should an explainer be?', 'Usually 45–90 seconds. If it needs longer, the message or the offer may need simplifying first.'],
      ['Will it work for a technical product?', 'Yes, if we interview the people who understand it and resist the urge to explain every feature.'],
    ],
  }),
  s('podcast-production', 'Podcast Production', {
    tagline: 'A show that builds authority, not just impressions.',
    summary:
      'Podcast strategy and production for brands and founders: format, guest pipeline, recording, editing and repurposing. Every episode is designed to produce clips, articles and sales conversations.',
    icon: 'podcast',
    timeline: 'Monthly',
    deliverables: [
      ['Format & positioning', 'Audience, angle, episode structure and visual identity.'],
      ['Recording & editing', 'Remote or studio recording, cleanup and show notes.'],
      ['Publishing', 'Hosting, distribution and platform optimisation.'],
      ['Repurposing', 'Short clips, quote cards, transcripts and newsletter content.'],
    ],
    faqs: [
      ['Do we need a studio?', 'No. A treated room and good microphones are enough for most interview shows. We can also arrange studio time.'],
      ['How do we measure a podcast?', 'Downloads alone are weak. We track qualified listens, clip performance, newsletter growth and sales conversations attributed to the show.'],
    ],
  }),
  s('photography', 'Brand & Product Photography', {
    tagline: 'Images that carry the brand.',
    summary:
      'Brand, product, team and campaign photography shot for the places it will actually appear. Consistent art direction, usable crops and a library your team can keep using.',
    icon: 'camera',
    timeline: '1–4 weeks',
    deliverables: [
      ['Art direction', 'Shot list, styling, location and lighting plan.'],
      ['Shoot day', 'Brand, product, team and lifestyle coverage.'],
      ['Retouching', 'Colour, cleanup and brand-consistent grading.'],
      ['Asset library', 'Web, social and print crops with usage notes.'],
    ],
    faqs: [
      ['Can you shoot at our office?', 'Yes. Natural-light office and team photography is often the most useful asset for hiring and about pages.'],
      ['Who owns the images?', 'You do. We retain no usage rights beyond portfolio use unless agreed otherwise.'],
    ],
  }),
  s('graphic-design', 'Graphic Design', {
    tagline: 'Design that stays consistent under pressure.',
    summary:
      'Campaign, social, presentation and print design built on a system rather than one-off files. We make the right thing easy so your team can produce on-brand work without waiting.',
    icon: 'image',
    timeline: '2–6 weeks',
    deliverables: [
      ['Design system', 'Templates, grids, type and colour rules for recurring formats.'],
      ['Campaign assets', 'Ads, social, email and landing page visuals.'],
      ['Presentation design', 'Sales decks and report templates that look considered.'],
      ['Production files', 'Editable masters and export-ready versions.'],
    ],
    faqs: [
      ['Do you design in Figma?', 'Yes, and in Adobe tools for print and production. You receive organised source files.'],
      ['Can you handle print?', 'Yes, including specification, proofing and print-ready artwork.'],
    ],
  }),
  s('ad-creative', 'Ad Creative', {
    tagline: 'Creative built to be tested.',
    summary:
      'Static, video and copy concepts for paid campaigns, produced in the volume testing requires. Every concept starts from a hypothesis about the audience, offer or hook.',
    icon: 'scissors',
    timeline: 'Monthly',
    deliverables: [
      ['Creative hypotheses', 'What each concept is testing and how we will judge it.'],
      ['Concept production', 'Hooks, visuals, copy and formats for each platform.'],
      ['Variation sets', 'Multiple headlines, thumbnails and openings.'],
      ['Performance review', 'Winners, losers and the next creative brief.'],
    ],
    faqs: [
      ['How many concepts per month?', 'We agree a volume based on spend and platform. Meta and TikTok usually need more iterations than search.'],
      ['Can you use our existing assets?', 'Yes. We often build a testing pipeline from existing photography, footage and customer content.'],
    ],
  }),
  s('thumbnails', 'Thumbnails & Creative Covers', {
    tagline: 'Earn the click before the content starts.',
    summary:
      'Thumbnail and cover design for YouTube, podcasts, courses and social series. Clear at small sizes, consistent with the brand, and built around a single readable idea.',
    icon: 'maximize',
    timeline: '1–2 weeks',
    deliverables: [
      ['Thumbnail system', 'Template, type, colour and image rules for the series.'],
      ['Concept variants', 'Multiple visual directions per episode or campaign.'],
      ['A/B variants', 'Alternate versions for click-through testing.'],
      ['Asset kit', 'Platform-specific sizes and editable masters.'],
    ],
    faqs: [
      ['Why do thumbnails matter?', 'On video platforms they are a large part of click-through. A weak thumbnail wastes a strong video.'],
      ['Can you design for our existing series?', 'Yes. We match the existing look or propose a clearer system if consistency is the problem.'],
    ],
  }),
]
