import { s } from './_helper'

export const searchServices = [
  s('seo', 'Search Engine Optimization (SEO)', {
    tagline: 'Compounding organic demand, built on evidence.',
    summary:
      'A complete SEO programme — technical health, content architecture, authority and measurement — designed to grow qualified organic demand rather than raw sessions. We fix the foundation first, then earn visibility where your buyers are actually searching.',
    icon: 'search',
    timeline: 'Ongoing programme',
    featured: true,
    stats: [['Technical', 'crawl & index'], ['Content', 'intent architecture'], ['Authority', 'earned coverage']],
    deliverables: [
      ['Technical SEO audit', 'Crawlability, indexation, Core Web Vitals, structured data and architecture issues ranked by revenue impact.'],
      ['Keyword & intent map', 'A prioritised map of queries, intent and existing pages so content effort goes where it can win.'],
      ['Content architecture', 'Hub, cluster and internal-link structures that prove topical expertise to people and machines.'],
      ['On-page implementation', 'Titles, metadata, headings, schema and internal links shipped in your stack — not left as recommendations.'],
      ['Monthly performance review', 'Rankings, qualified traffic, conversions and the next 30-day plan in one short, honest report.'],
    ],
    faqs: [
      ['How is this different from AEO and GEO?', 'SEO targets ranked results. AEO targets direct answers and featured placements. GEO targets citations inside AI-generated summaries. We run them as one programme because the foundations overlap.'],
      ['Do you work with our developers?', 'Yes. We can implement directly or provide developer-ready tickets with acceptance criteria, then verify the fixes in production.'],
    ],
  }),
  s('technical-seo', 'Technical SEO', {
    tagline: 'Make it easy for search engines to understand you.',
    summary:
      'A deep technical programme covering crawling, rendering, indexation, site architecture, Core Web Vitals and structured data. The quiet work that decides whether great content ever gets a chance to rank.',
    icon: 'file-search',
    timeline: '2–6 weeks',
    deliverables: [
      ['Crawl & index audit', 'Log-file analysis, crawl-budget review, duplicate and thin-content findings, and an indexation plan.'],
      ['Rendering & JavaScript', 'Server-rendered content checks, hydration issues, canonical and pagination logic across frameworks.'],
      ['Core Web Vitals fixes', 'LCP, INP and CLS diagnosed at component level with developer-ready remediation.'],
      ['Monitoring', 'Alerts for index coverage, robots changes, broken canonicals and performance regressions.'],
    ],
    faqs: [
      ['Our site is on React or Next.js. Can you help?', 'Yes. We audit rendering, metadata, routing, canonicals and hydration specifically for modern JavaScript stacks.'],
      ['How often should technical SEO be audited?', 'A full audit annually and a lighter quarterly review. Sites shipping frequently need monitoring, not just one-off reports.'],
    ],
  }),
  s('on-page-seo', 'On-Page SEO', {
    tagline: 'Every page doing a clear job.',
    summary:
      'Page-level optimisation that aligns titles, headings, content, internal links and structured data with a single search intent. Fewer competing pages, stronger relevance signals, better conversion.',
    icon: 'pen',
    timeline: '3–8 weeks',
    deliverables: [
      ['Page intent audit', 'Each URL classified by intent, quality and overlap so cannibalisation is fixed before new content is added.'],
      ['Rewrite & restructure', 'Titles, H1–H3 hierarchy, opening answers, internal links and calls to action rewritten for humans and retrieval.'],
      ['Schema implementation', 'Accurate Article, FAQ, Service, Product and LocalBusiness markup where it genuinely describes the page.'],
      ['Content refresh queue', 'A prioritised list of existing pages to update, merge or retire.'],
    ],
    faqs: [
      ['Do you write the page content?', 'We can rewrite it or deliver detailed briefs for your team. The choice usually depends on subject-matter access and speed.'],
      ['Will you change our design?', 'On-page SEO rarely requires a redesign. We work within the existing templates and flag only where a structural change is justified.'],
    ],
  }),
  s('off-page-seo', 'Off-Page SEO', {
    tagline: 'Authority earned, not bought in bulk.',
    summary:
      'Digital PR, link acquisition and brand-mention strategy that build durable authority. We pursue relevance and editorial quality over raw link counts, with every placement documented and auditable.',
    icon: 'link',
    timeline: '3–6 months',
    deliverables: [
      ['Authority baseline', 'Backlink profile, toxic-link review, competitor gap and a realistic authority target.'],
      ['Link-worthy assets', 'Original data, tools, guides and expert commentary designed to earn citations naturally.'],
      ['Outreach programme', 'Targeted, personalised outreach to relevant publications, communities and industry sources.'],
      ['Disavow & hygiene', 'Removal or disavow of harmful links where evidence supports it.'],
    ],
    faqs: [
      ['Do you buy links?', 'No. Paid link schemes violate search guidelines and create fragile results. We earn coverage through useful assets and real relationships.'],
      ['How many links will we get?', 'Volume depends on your niche and assets. We report qualified placements, relevance and referral value rather than promising a number.'],
    ],
  }),
  s('local-seo', 'Local SEO', {
    tagline: 'Win the map, the call and the visit.',
    summary:
      'Local search visibility for businesses with one location or two hundred. Google Business Profile, local landing pages, citations, reviews and proximity-aware content that turns nearby searches into customers.',
    icon: 'map-pin',
    timeline: '4–12 weeks',
    deliverables: [
      ['Google Business Profile optimisation', 'Categories, services, photos, products, Q&A and posting cadence managed for relevance and conversion.'],
      ['Location page system', 'Unique, useful pages for each service area — not doorway duplicates.'],
      ['Citations & NAP consistency', 'Core directory cleanup and ongoing monitoring for name, address and phone accuracy.'],
      ['Review programme', 'A compliant process for requesting, responding to and learning from customer reviews.'],
    ],
    faqs: [
      ['We have multiple locations. Can you manage them?', 'Yes. We build a location template and governance process that keeps each profile accurate without creating duplicate content.'],
      ['Do reviews affect local rankings?', 'They influence trust, click-through and conversion, and can affect prominence. We never buy or fabricate reviews.'],
    ],
  }),
  s('ecommerce-seo', 'E-commerce SEO', {
    tagline: 'Turn product pages into demand engines.',
    summary:
      'SEO for online stores: category architecture, product-page relevance, faceted navigation, schema and content that captures demand before a shopper reaches a marketplace. Built to scale with your catalogue.',
    icon: 'cart',
    timeline: '6–12 weeks',
    deliverables: [
      ['Catalogue architecture', 'Category, collection and filter structure designed for crawl efficiency and shopper intent.'],
      ['Product page optimisation', 'Unique copy, specifications, reviews, internal links and Product schema at scale.'],
      ['Faceted navigation governance', 'Rules for which filter combinations get indexed, canonicalised or blocked.'],
      ['Marketplace & brand protection', 'Comparisons, brand queries and channel strategy so marketplaces do not own your demand.'],
    ],
    faqs: [
      ['We have 10,000 products. Is unique copy realistic?', 'At that scale we use a prioritised template system: unique content for top revenue pages, structured enrichment for long-tail products, and strict quality control.'],
      ['Do you work with Shopify and WooCommerce?', 'Yes, plus headless storefronts and custom platforms. We tailor the approach to the platform constraints.'],
    ],
  }),
  s('international-seo', 'International SEO', {
    tagline: 'Rank well in every market you serve.',
    summary:
      'Hreflang, market-specific keyword research, local content and technical configuration for brands expanding across languages and countries. One architecture, many relevant experiences.',
    icon: 'globe',
    timeline: '6–12 weeks',
    deliverables: [
      ['Market & language research', 'Query differences, local competitors, cultural nuance and market-entry priorities.'],
      ['Hreflang & URL architecture', 'Correct ccTLD, subdirectory or subdomain strategy with validated hreflang clusters.'],
      ['Localised content', 'Transcreation rather than literal translation, with local proof and examples.'],
      ['Regional performance reporting', 'Visibility and conversion tracked by market, not averaged into a meaningless global number.'],
    ],
    faqs: [
      ['Should we use subfolders or country domains?', 'It depends on brand, legal, hosting and long-term plans. We model the trade-offs before recommending an architecture.'],
      ['Can you translate our existing content?', 'We localise it — adapting intent, examples and terminology. Literal translation often ranks poorly and reads worse.'],
    ],
  }),
  s('seo-audit', 'SEO Audit', {
    tagline: 'A clear diagnosis before treatment.',
    summary:
      'A structured, prioritised review of your organic search performance, technical foundation, content and authority. You leave with a ranked action plan and an honest view of what is holding growth back.',
    icon: 'scan',
    timeline: '2–3 weeks',
    deliverables: [
      ['Executive diagnosis', 'The three biggest constraints on organic growth, explained without jargon.'],
      ['Technical findings', 'Crawl, index, speed, schema and architecture issues with severity and effort ratings.'],
      ['Content & intent review', 'Coverage gaps, cannibalisation, thin pages and refresh opportunities.'],
      ['90-day action plan', 'Sequenced fixes with owners, effort estimates and expected impact.'],
    ],
    faqs: [
      ['Can we implement the fixes ourselves?', 'Yes. The audit is written for your developers and content team, and we can review the work afterwards.'],
      ['Is this useful if we already rank well?', 'Often the most useful time. We look for the ceiling created by architecture, technical debt and intent overlap that rankings alone hide.'],
    ],
  }),
  s('keyword-research', 'Keyword & Intent Research', {
    tagline: 'Know what to write before you write it.',
    summary:
      'Demand mapping that goes beyond keyword volume. We cluster queries by intent, difficulty and business value, then match them to pages, formats and funnel stages you can realistically win.',
    icon: 'target',
    timeline: '2–4 weeks',
    deliverables: [
      ['Query universe', 'A deduplicated map of commercial, informational and navigational demand.'],
      ['Intent clustering', 'Queries grouped by what the searcher actually needs, with the right page format for each.'],
      ['Opportunity scoring', 'Volume, difficulty, current position and revenue potential combined into a priority score.'],
      ['Content briefs', 'Ready-to-write briefs for the first wave of priority pages.'],
    ],
    faqs: [
      ['Do you use Ahrefs or Semrush?', 'We use Ahrefs, Semrush, Search Console and first-party data. No single tool is trusted blindly.'],
      ['How many keywords do we get?', 'The deliverable is a prioritised map, not a 50,000-row spreadsheet. We focus on clusters and pages that can actually move.'],
    ],
  }),
  s('link-building', 'Link Building', {
    tagline: 'Relevant authority, one placement at a time.',
    summary:
      'White-hat link acquisition through digital PR, expert commentary, resource pages and original research. Every link is relevant, editorially given and documented in a transparent report.',
    icon: 'link',
    timeline: '3–6 months',
    deliverables: [
      ['Link gap analysis', 'Where competitors earn authority you do not, and which gaps are realistically winnable.'],
      ['Asset creation', 'Data studies, calculators and expert guides built to be cited.'],
      ['Editorial outreach', 'Personalised pitching to journalists, editors and community owners.'],
      ['Placement report', 'Live links with DR, relevance, traffic and anchor context.'],
    ],
    faqs: [
      ['Is link building still worth it?', 'Yes, but generic guest-post farms are not. Relevant editorial mentions remain one of the strongest trust signals for search and AI retrieval.'],
      ['How do you measure success?', 'Referring domains, relevance, organic visibility and assisted conversions — not just link count.'],
    ],
  }),
  s('digital-pr', 'Digital PR', {
    tagline: 'Earn attention that also earns authority.',
    summary:
      'Story-led digital PR that puts your expertise in front of the right journalists, communities and search audiences. Campaigns are designed for coverage, links and brand recall at the same time.',
    icon: 'newspaper',
    timeline: '4–8 weeks per campaign',
    deliverables: [
      ['Story mining', 'Original angles drawn from your data, customers and operators — not generic commentary.'],
      ['Media list & pitch', 'A relevant, researched list with tailored pitches and spokesperson preparation.'],
      ['Campaign assets', 'Data visualisations, expert quotes and landing pages journalists can use.'],
      ['Coverage & link report', 'Placements, reach, referral traffic and authority gained.'],
    ],
    faqs: [
      ['Do you guarantee coverage?', 'No credible team can. We guarantee relevant outreach and strong story packaging, and report honestly on what was placed.'],
      ['Can you support our founder as a spokesperson?', 'Yes. Media training, message house and interview preparation are part of the work.'],
    ],
  }),
  s('schema-markup', 'Schema & Structured Data', {
    tagline: 'Speak the language machines understand.',
    summary:
      'Accurate structured data that helps search engines and AI systems understand your entities, products, services, FAQs and reviews. Implemented in code, validated, and maintained as the site changes.',
    icon: 'code',
    timeline: '1–3 weeks',
    deliverables: [
      ['Schema audit', 'Existing markup validated, duplicated or inaccurate types removed.'],
      ['Entity modelling', 'Organization, LocalBusiness, Person, Service and Product relationships mapped.'],
      ['Implementation', 'JSON-LD added in the correct templates with dynamic values where needed.'],
      ['Validation & monitoring', 'Rich Results testing, Search Console monitoring and a change checklist.'],
    ],
    faqs: [
      ['Will schema improve rankings directly?', 'Usually not by itself. It improves understanding and eligibility for rich results, which can improve click-through and citation.'],
      ['Can you mark up FAQs and reviews?', 'Only where the content is genuinely on the page and eligible under current guidelines. We do not mark up invisible or fabricated content.'],
    ],
  }),
  s('answer-engine-optimization', 'Answer Engine Optimization (AEO)', {
    tagline: 'Be the answer, not just a result.',
    summary:
      'AEO makes your expertise easy to extract, trust and repeat across featured snippets, People Also Ask, voice assistants and AI answer surfaces. We structure content around real questions, clear definitions and verifiable evidence.',
    icon: 'message',
    timeline: '4–8 weeks',
    featured: true,
    stats: [['Direct', 'answer first'], ['Structured', 'Q&A & schema'], ['Evidence', 'named expertise']],
    deliverables: [
      ['Question universe', 'Real buyer questions mapped by intent, source and current answer quality.'],
      ['Answer-first content', 'Pages rewritten so the direct answer appears early, with evidence and context underneath.'],
      ['Entity & trust signals', 'Author bios, citations, dates, sources and consistent facts that answer engines can verify.'],
      ['FAQ & comparison assets', 'Structured Q&A, definitions and comparison pages designed for extraction.'],
      ['Answer visibility tracking', 'Monitoring of snippet, PAA and AI citation presence over time.'],
    ],
    faqs: [
      ['Is AEO just adding an FAQ section?', 'No. FAQs help, but AEO is about the entire evidence chain: clear answers, named expertise, consistent entities and content structured for retrieval.'],
      ['Does AEO replace SEO?', 'It extends it. Classic rankings still matter; AEO adds the layer that decides who gets quoted when a question is answered directly.'],
    ],
  }),
  s('generative-engine-optimization', 'Generative Engine Optimization (GEO)', {
    tagline: 'Get cited in the AI answer.',
    summary:
      'GEO is the discipline of being mentioned, quoted and recommended inside AI-generated answers from ChatGPT, Gemini, Perplexity, Copilot and AI overviews. We build the entity, content and off-site signals those systems rely on.',
    icon: 'sparkles',
    timeline: '6–12 weeks',
    featured: true,
    stats: [['Entity', 'consistent facts'], ['Evidence', 'original content'], ['Monthly', 'citation panel']],
    deliverables: [
      ['AI visibility baseline', 'How major models currently describe your brand, competitors and category — with sources.'],
      ['Entity foundation', 'Consistent business facts, author identities, schema and a canonical about page models can trust.'],
      ['Citation-worthy content', 'Original data, strong opinions, comparisons and expert explanations that models prefer to quote.'],
      ['Third-party corroboration', 'Reviews, directories, PR and community mentions that reinforce the same facts elsewhere.'],
      ['Prompt & citation tracking', 'A monthly panel of buyer prompts and a record of where you appear, are omitted or are misdescribed.'],
    ],
    faqs: [
      ['Can you guarantee ChatGPT will mention us?', 'No. GEO influences the probability and accuracy of citation; it does not control a model. We track real prompts and improve the evidence base over time.'],
      ['How is GEO measured?', 'We use a fixed prompt set, citation capture, brand-mention share and referral traffic from AI surfaces, reviewed monthly against a baseline.'],
    ],
  }),
  s('ai-search-visibility', 'AI Search Visibility', {
    tagline: 'One programme across Google, Bing and AI assistants.',
    summary:
      'A combined visibility programme for the new search landscape: classic rankings, AI overviews, assistant recommendations and zero-click answers. Built on entity clarity, structured expertise and third-party proof.',
    icon: 'brain',
    timeline: 'Ongoing',
    deliverables: [
      ['Cross-engine audit', 'Where you appear in Google, Bing, ChatGPT, Gemini and Perplexity for priority questions.'],
      ['Content retrieval fixes', 'Passages rewritten for extraction, with sources, dates and explicit conclusions.'],
      ['Entity consistency', 'Business descriptions, categories and facts aligned across the web.'],
      ['Monthly visibility report', 'Rankings, citations, share of answer and qualified traffic in one view.'],
    ],
    faqs: [
      ['Do AI systems use our website directly?', 'Increasingly yes, alongside indexes, licensed data and third-party mentions. A clear, crawlable, credible site still matters.'],
      ['Should we block AI crawlers?', 'That is a business decision. Blocking may reduce citation while protecting content. We help you weigh control, brand visibility and referral value.'],
    ],
  }),
  s('google-business-profile', 'Google Business Profile Management', {
    tagline: 'Turn local searches into real visits.',
    summary:
      'Complete Google Business Profile management: categories, services, photos, posts, Q&A, messaging and review responses. Built to improve map visibility and convert nearby searchers.',
    icon: 'building',
    timeline: 'Ongoing',
    deliverables: [
      ['Profile optimisation', 'Primary and secondary categories, services, attributes, description and booking links.'],
      ['Content cadence', 'Weekly posts, offers and photo updates that keep the profile active and relevant.'],
      ['Review management', 'Response templates, escalation rules and a compliant request process.'],
      ['Insights reporting', 'Calls, direction requests, website clicks and search-query trends.'],
    ],
    faqs: [
      ['Can you fix a suspended profile?', 'We can prepare a reinstatement appeal and correct policy issues. Outcomes are decided by Google, so we cannot promise reinstatement.'],
      ['Do you manage multiple locations?', 'Yes, with a consistent governance process and location-level reporting.'],
    ],
  }),
]
