import { s } from './_helper'

export const paidServices = [
  s('google-ads', 'Google Ads Management', {
    tagline: 'Capture demand at the moment it exists.',
    summary:
      'Full-service Google Ads management across Search, Shopping, Performance Max and YouTube. Structured for profit, tracked properly and optimised weekly — not left to automated bidding and hope.',
    icon: 'target',
    timeline: 'Ongoing',
    featured: true,
    stats: [['Search', 'intent capture'], ['Conversion', 'tracking first'], ['Weekly', 'optimisation']],
    deliverables: [
      ['Account architecture', 'Campaign, ad group and keyword structure aligned to products, margins and intent.'],
      ['Offer & landing alignment', 'Ads, extensions and landing pages reviewed as one conversion path.'],
      ['Conversion tracking', 'GA4, Google Ads conversions, offline imports and consent-safe measurement.'],
      ['Search term hygiene', 'Weekly negative keywords, match-type control and wasted-spend removal.'],
      ['Testing & scaling', 'Ad, asset and bid experiments with clear success criteria before budget moves.'],
    ],
    faqs: [
      ['Do you work with existing accounts?', 'Yes. We audit before changing anything, then stabilise tracking and structure before scaling spend.'],
      ['Who owns the account and data?', 'You do. We work with agency access and document every change.'],
    ],
  }),
  s('shopping-ads', 'Shopping & Product Ads', {
    tagline: 'Put the right product in front of the right shopper.',
    summary:
      'Feed-first Shopping campaigns that fix product data before increasing bids. Titles, attributes, images and segmentation are engineered so Google shows the products that can actually sell.',
    icon: 'cart',
    timeline: 'Ongoing',
    deliverables: [
      ['Feed audit & optimisation', 'Title structure, GTIN, category, attributes and image compliance fixed at source.'],
      ['Campaign segmentation', 'Priority, margin and query-based structures instead of one flat product pool.'],
      ['Competitive pricing view', 'Benchmark monitoring that shows where price and shipping affect impression share.'],
      ['Query & spend control', 'Search-term mining, negative keywords and product-level budget rules.'],
    ],
    faqs: [
      ['We have thousands of SKUs. Can you manage them?', 'Yes. We use feed rules and automated segmentation, then layer human review on the products that carry most revenue.'],
      ['Do you need access to our product feed?', 'Yes, either the Merchant Center feed or the source data that builds it. Feed quality is usually the biggest unlock.'],
    ],
  }),
  s('performance-max', 'Performance Max Campaigns', {
    tagline: 'Automation with guardrails, not guesswork.',
    summary:
      'Performance Max can work well or quietly waste budget. We build asset groups, audience signals, exclusions and measurement that give the algorithm a fair chance while keeping control of margin.',
    icon: 'zap',
    timeline: 'Ongoing',
    deliverables: [
      ['Asset group strategy', 'Themes, headlines, descriptions, images and video built around distinct customer intents.'],
      ['Audience signals', 'First-party lists, custom segments and exclusions used deliberately.'],
      ['Brand & placement controls', 'Brand exclusion, account-level negatives and placement reviews.'],
      ['Incrementality checks', 'Search, shopping and PMax overlap reviewed so credit is not double counted.'],
    ],
    faqs: [
      ['Is Performance Max right for us?', 'It works best with clean conversion data, enough spend to learn and a catalogue or clear offer. We will say if standard Search or Shopping is a better fit.'],
      ['Can we exclude brand traffic?', 'Yes, at account level where eligible. We usually recommend separating brand demand to keep acquisition costs honest.'],
    ],
  }),
  s('youtube-ads', 'YouTube Advertising', {
    tagline: 'Video demand, measured beyond views.',
    summary:
      'YouTube campaigns built around audience, message and action: skippable and non-skippable formats, Shorts, in-feed and demand gen. Creative and media planned together for recall and conversion.',
    icon: 'video',
    timeline: 'Ongoing',
    deliverables: [
      ['Audience & format plan', 'Intent, affinity, custom and first-party segments mapped to funnel stages.'],
      ['Creative strategy', 'Hook, proof and call to action designed for the first five seconds.'],
      ['Landing & measurement', 'Post-view and post-click measurement connected to real conversions.'],
      ['Iteration', 'Creative fatigue monitoring and cutdown testing.'],
    ],
    faqs: [
      ['Do we need a big production budget?', 'No. Strong YouTube creative can be built from existing footage, UGC, motion graphics or a focused shoot. The idea matters more than the camera.'],
      ['How do you measure brand campaigns?', 'We combine conversion data, brand-search lift, view-through and, where useful, incrementality tests.'],
    ],
  }),
  s('meta-ads', 'Meta Ads (Facebook & Instagram)', {
    tagline: 'Creative-led performance across the feed.',
    summary:
      'Facebook and Instagram campaigns built around offer clarity, creative volume and clean event tracking. Prospecting, retargeting and catalogue sales managed as one system, not isolated campaigns.',
    icon: 'megaphone',
    timeline: 'Ongoing',
    featured: true,
    stats: [['Creative', 'testing system'], ['Tracking', 'CAPI ready'], ['Weekly', 'optimisation']],
    deliverables: [
      ['Account & pixel audit', 'Event quality, deduplication, domain verification and Conversions API setup.'],
      ['Creative testing system', 'A structured pipeline of hooks, formats and offers with clear test rules.'],
      ['Audience architecture', 'Broad, interest, lookalike and retargeting layers with sensible exclusions.'],
      ['Catalogue & retention', 'Advantage+ shopping and lifecycle retargeting for repeat purchase.'],
      ['Weekly reporting', 'Spend, CPA, ROAS and creative performance in a decision-ready format.'],
    ],
    faqs: [
      ['How much creative do you need from us?', 'We can produce it or work with your team. Either way, creative volume and iteration are the main performance levers on Meta.'],
      ['iOS tracking broke our numbers. Can you fix it?', 'We improve measurement with Conversions API, event matching, UTMs and modelled reporting, while being honest about residual gaps.'],
    ],
  }),
  s('instagram-ads', 'Instagram Ads', {
    tagline: 'Native creative that earns the tap.',
    summary:
      'Instagram campaigns for Reels, Stories, Feed and Explore, with creative built for each placement. Influencer and UGC assets are integrated so paid and organic tell the same story.',
    icon: 'image',
    timeline: 'Ongoing',
    deliverables: [
      ['Placement-native creative', '9:16, 4:5 and 1:1 assets designed for each surface, not cropped after the fact.'],
      ['Creator amplification', 'Whitelisting and partnership ads that extend trusted creator voices.'],
      ['Shopping & DM flows', 'Product tagging, catalogue ads and messaging automation where relevant.'],
      ['Creative reporting', 'Hook rate, hold rate, saves, shares and cost per action reviewed together.'],
    ],
    faqs: [
      ['Can you use our influencer content?', 'Yes, with the right usage rights. We help structure creator agreements so paid amplification is covered.'],
      ['Do you manage organic Instagram too?', 'We can, as part of our social services. Paid and organic perform better when planned together.'],
    ],
  }),
  s('linkedin-ads', 'LinkedIn Ads', {
    tagline: 'Reach decision-makers without the noise.',
    summary:
      'LinkedIn campaigns for B2B demand: precise firmographic targeting, credible thought-leadership creative and lead forms that route into your CRM. Built for pipeline, not vanity clicks.',
    icon: 'briefcase',
    timeline: 'Ongoing',
    deliverables: [
      ['ICP targeting', 'Company, role, seniority, skill and exclusion logic matched to your actual buyer.'],
      ['Thought-leadership creative', 'Document ads, video and single-image posts from named experts.'],
      ['Lead capture & routing', 'Lead gen forms, CRM sync and follow-up sequence design.'],
      ['Pipeline reporting', 'Cost per qualified lead and opportunity influence, not just form fills.'],
    ],
    faqs: [
      ['Is LinkedIn worth the cost?', 'For high-value B2B deals, often yes. We test a focused slice first and scale only if pipeline economics justify it.'],
      ['Do you run ads from personal profiles?', 'We can run thought-leadership ads from named team members with their permission, which usually outperforms company-page-only ads.'],
    ],
  }),
  s('tiktok-ads', 'TikTok Ads', {
    tagline: 'Enter the feed with something worth watching.',
    summary:
      'TikTok performance campaigns built on native creative, creator partnerships and rapid iteration. Spark Ads, in-feed and catalogue formats managed with the same measurement discipline as any other channel.',
    icon: 'play',
    timeline: 'Ongoing',
    deliverables: [
      ['Native creative system', 'Hook-first scripts, creator-style edits and platform-native pacing.'],
      ['Spark Ads & creators', 'Paid amplification of organic posts and creator content with usage rights.'],
      ['Audience & offer testing', 'Broad, interest and lookalike targeting tested against creative variables.'],
      ['Measurement', 'Event API, UTM discipline and post-purchase incrementality where possible.'],
    ],
    faqs: [
      ['Our audience is B2B. Does TikTok work?', 'Sometimes, especially for founder-led brands and employer branding. We will test a narrow hypothesis before recommending a full programme.'],
      ['Do you produce TikToks?', 'Yes, including scripts, creator briefs, editing and paid cutdowns.'],
    ],
  }),
  s('programmatic-advertising', 'Programmatic Advertising', {
    tagline: 'Precision reach across the open web.',
    summary:
      'Programmatic display, native and connected TV campaigns using first-party and contextual data. Managed with strict brand-safety, fraud and frequency controls — not a black-box DSP spend.',
    icon: 'monitor',
    timeline: 'Ongoing',
    deliverables: [
      ['Audience & inventory plan', 'Contextual, first-party and retargeting segments mapped to sites and formats.'],
      ['Brand safety controls', 'Allowlists, exclusion lists, viewability and fraud monitoring.'],
      ['Creative localisation', 'Dynamic creative variants for audience, market and offer.'],
      ['Transparent reporting', 'Placement-level spend, viewability, conversions and incrementality.'],
    ],
    faqs: [
      ['Is programmatic transparent?', 'It can be. We insist on placement-level reporting and fee transparency, and avoid opaque reseller chains.'],
      ['Can we use our CRM data?', 'Yes, with proper consent and hashing. We match audiences securely and document the data flow.'],
    ],
  }),
  s('amazon-ads', 'Amazon Advertising', {
    tagline: 'Win the purchase at the point of intent.',
    summary:
      'Sponsored Products, Brands and Display campaigns for sellers and vendors. We align listing quality, keywords, bids and inventory so ad spend supports profitable sales rather than buying rank.',
    icon: 'bag',
    timeline: 'Ongoing',
    deliverables: [
      ['Listing & keyword audit', 'Title, bullets, images, A+ content and backend terms reviewed before scaling.'],
      ['Campaign structure', 'Exact, phrase, broad and ASIN targeting with clean separation by margin.'],
      ['Bid & placement management', 'Search-term harvesting, negatives and placement modifiers reviewed weekly.'],
      ['Profit reporting', 'ACoS and TACoS viewed alongside inventory and contribution margin.'],
    ],
    faqs: [
      ['Do you manage Amazon Seller Central?', 'We manage advertising and advise on listing optimisation. We are not a full seller-operations agency for logistics or account health.'],
      ['Can you work alongside our marketplace team?', 'Yes. Clear ownership of ads, listings and inventory data prevents the usual finger-pointing.'],
    ],
  }),
  s('retargeting', 'Retargeting & Remarketing', {
    tagline: 'Bring back the people who nearly converted.',
    summary:
      'Cross-platform retargeting that respects frequency and sequencing. We build audience segments from real behaviour, match creative to intent and suppress the people who already bought.',
    icon: 'repeat',
    timeline: '2–4 weeks setup',
    deliverables: [
      ['Audience architecture', 'Viewed, engaged, cart, lead and customer segments with sensible windows.'],
      ['Sequence design', 'Message progression rather than the same ad following people for 90 days.'],
      ['Frequency & exclusion rules', 'Caps, suppression lists and cross-platform coordination.'],
      ['Incrementality measurement', 'Holdout tests and assisted-conversion analysis.'],
    ],
    faqs: [
      ['Why does retargeting sometimes perform badly?', 'Usually over-frequency, weak segmentation or claiming credit for conversions that would have happened anyway. We fix all three.'],
      ['Can we retarget across platforms?', 'Yes, with consent-based audiences and consistent creative. We avoid building a creepy experience.'],
    ],
  }),
  s('ppc-audit', 'PPC Audit', {
    tagline: 'Find the spend that is not working.',
    summary:
      'A structured review of your Google, Meta or multi-channel paid accounts: structure, tracking, creative, bidding and wasted spend. You get a ranked fix list, not a generic best-practice deck.',
    icon: 'search',
    timeline: '1–2 weeks',
    deliverables: [
      ['Account & structure review', 'Campaign architecture, match types, budgets and bidding strategy assessed.'],
      ['Tracking validation', 'Conversion actions, attribution, consent and duplicate counting checked.'],
      ['Waste analysis', 'Irrelevant queries, placements, audiences and geo spend quantified.'],
      ['Prioritised action plan', 'Fixes ranked by savings and performance impact.'],
    ],
    faqs: [
      ['Can you audit an account another agency runs?', 'Yes. We can deliver the audit only, or manage the fixes with your approval.'],
      ['How quickly can you deliver?', 'Most single-platform audits take one to two weeks depending on account size and access.'],
    ],
  }),
]
