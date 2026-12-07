# Cedar Click — Digital Marketing Agency

A complete, international digital marketing agency website for **Cedar Click**, built on the existing **Next.js (Pages Router)** project.

The site presents **169 distinct services** across 12 categories, with a dedicated SEO / AEO / GEO visibility practice, separate **Blog** and **Articles** sections, industry guides, legal/editorial policies, and an honest proof policy: **no invented client names, logos, testimonials, results or author credentials.**

---

## 1. Repository audit summary

The existing project was a Next.js Pages Router site for a product/design studio. It included a working design system, service detail pages, blog-style insights, case studies, legal pages and a Windows GitHub helper script.

Key issues found and corrected:

- Branding and content were for a different agency.
- The site was positioned around one city and contained an unverified phone/address.
- It contained invented testimonials, client names, team biographies, performance results and author credentials.
- Prices and budget ranges were published. These are now removed; pricing is scoped per engagement.
- Blog and articles were combined under one `/insights` section.
- There was no industry architecture, consultation page, free-audit page or editorial/legal policy set.
- The GitHub script used `git add .`, `git push origin main` and unconditional success messages.
- Lucide icon names had been updated upstream; several imports needed correcting.
- The site had no environment-driven analytics or honest form submission behaviour.

The framework, design language and working components were preserved rather than rebuilt from scratch.

---

## 2. Website architecture

**Main pages**

- `/` — Home
- `/about` — About
- `/why-cedar-click` — Why Cedar Click
- `/services` — All services (search, category filters, A–Z index)
- `/services/category/[slug]` — 12 service category pages
- `/services/[slug]` — 169 service detail pages
- `/industries` — Industries hub
- `/industries/[slug]` — 12 industry guides
- `/work` — Engagement models (illustrative, not client results)
- `/case-studies` — Case-study publication policy
- `/process` — Process
- `/team` — Practice areas
- `/testimonials` — Client experience standards
- `/blog` — Blog
- `/blog/[slug]` — Blog posts
- `/blog/category/[slug]` — Blog categories
- `/blog/tag/[slug]` — Blog tags
- `/articles` — Articles
- `/articles/[slug]` — In-depth articles with further reading
- `/articles/category/[slug]` — Article categories
- `/articles/tag/[slug]` — Article tags
- `/authors/cedar-click` — Editorial team and standards
- `/glossary` — A–Z digital marketing glossary
- `/consultation` — Request a consultation
- `/website-audit` — Free website audit request
- `/engagement` — Scoping and engagement models (no public prices)
- `/faq` — FAQ
- `/contact` — Contact
- `/careers` — How we hire and role profiles
- `/careers/[slug]` — Role profiles (not advertised vacancies)
- `/sitemap` — Human-readable sitemap
- `/sitemap.xml` — Sitemap index → `/sitemap-index.xml`
- `/privacy`, `/terms`, `/cookie-policy`, `/disclaimer`, `/accessibility`, `/editorial-policy`, `/content-corrections`
- `/404`

**Search visibility architecture**

- `/services/seo`
- `/services/answer-engine-optimization`
- `/services/generative-engine-optimization`
- Plus dedicated subservices including technical SEO, local SEO, enterprise SEO, WordPress/Shopify/SaaS SEO, migration SEO, image/video/YouTube SEO, Search Console optimisation, SEO monitoring, featured-snippet/PAA/voice/FAQ optimisation, entity SEO, AI answer visibility audits, ChatGPT/Google AI Overviews/Gemini/Perplexity visibility, AI citation work, brand-entity work, topical authority, generative-search audits and AI brand-mention monitoring.

---

## 3. Service catalogue

- **169 services** across 12 categories:
  Search & AI Visibility, Paid Media, Content & Brand, Social, Email & Lifecycle, Web & CRO, AI & Automation, Video & Creative, Strategy, Analytics, PR & Reputation, Industry Marketing.
- All services come from structured data files, not auto-generated filler.
- Each has a unique summary, deliverables, process, FAQs, timeline and related services.
- No service prices are displayed anywhere.

Data locations:

| Content | File |
| --- | --- |
| Categories, shared process/FAQs/stats | `data/services/categories.js` |
| Core SEO/local/ecommerce/AEO/GEO | `data/services/search.js` |
| Subservices for SEO/AEO/GEO | `data/services/search-visibility.js` |
| Core paid/content/social/web/AI etc. | `data/services/*.js` |
| Additional catalogue services | `data/services/extras.js` |
| Normalisation, related services, A–Z | `data/services/index.js` |

---

## 4. Blog and Articles (separate)

- **Blog** `/blog` — current observations, practical notes, tutorials and industry updates.
- **Articles** `/articles` — long-form, evergreen guides with further reading.
- Both have:
  - Search and category filters.
  - Category and tag archive pages.
  - Reading time, publication date and update date.
  - Author attribution to **Cedar Click Editorial** (no invented people).
  - Related content and social sharing.
  - Table of contents on article pages.
- Articles include a **Further reading** block linking to official documentation (Google Search Central, web.dev, GA4, Google Ads, email sender guidelines, etc.).
- The A–Z guide `/articles/digital-marketing-a-to-z` covers all 26 letters.
- The glossary `/glossary` contains 128+ terms with service links.
- Editorial policy: `/editorial-policy`; corrections: `/content-corrections`.

---

## 5. Proof and honesty policy

The site deliberately does **not** contain:

- Fake client names, logos, testimonials or case-study results.
- Invented team biographies, qualifications or expert personas.
- Guarantees about rankings, traffic, revenue or AI citations.
- Fabricated statistics, sources or completed campaigns.
- Fake form submissions.

`/work` contains **illustrative engagement models** only. `/case-studies` explains the standard a verified case study must meet. Verified references can be requested during a proposal conversation.

---

## 6. SEO, AEO and GEO implementation

- Semantic headings, canonical URLs, metadata and Open Graph/Twitter tags via `components/Seo.jsx`.
- Dynamic XML sitemap: `pages/sitemap-index.xml.jsx`; `public/sitemap.xml` is a sitemap index.
- `public/robots.txt` allows standard crawlers and major AI/answer-engine crawlers.
- `public/llms.txt` provides an assistant-readable site map and notes on pricing/proof policy.
- Structured data:
  - `ProfessionalService` + `WebSite` on the homepage.
  - `Service`, `FAQPage` and `BreadcrumbList` on service pages.
  - `Article` on blog/articles.
  - `DefinedTermSet` on the glossary.
  - `FAQPage` on the FAQ page.
- Answer-first content patterns, question-led headings, visible dates and named editorial attribution.
- Internal linking across services, categories, industries, blog, articles, tags, glossary and policies.
- Breadcrumbs, redirects for legacy URLs and a human-readable `/sitemap`.
- No keyword stuffing, fake citations or manipulative AI-visibility tactics.

---

## 7. Forms, analytics and privacy

### Forms

`components/LeadForm.jsx` is shared by contact, consultation and website-audit pages.

- Client-side validation and accessible error messages.
- Honeypot field for basic spam reduction.
- **No fake server-side submission.** The form prepares an email and explicitly tells the visitor that nothing has been sent until they send it from their own email app.
- No API keys or secrets are exposed.

If you connect a backend or form service later, update `LeadForm` and document the change.

### Analytics

`components/Analytics.jsx` loads analytics only when environment variables are configured:

```bash
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_GTM_ID=
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=
```

With no IDs set, no analytics scripts load. `lib/analytics.js` provides a safe `trackEvent` helper used for CTA and form-preparation events. Consent management should be added where required by local law.

Copy `.env.example` to `.env.local` and fill in only the integrations you actually use.

---

## 8. Local development

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

On Windows you can also double-click `start.bat`. On Git Bash/Linux/macOS, run `bash start.sh`. Both install dependencies if needed and start the Next.js dev server.

Open `http://localhost:3000`.

Production:

```bash
npm run build
npm start
```

---

## 9. Deploy

- **Vercel:** import the repository, set the environment variables above, deploy. `/sitemap-index.xml` is a server-rendered route, so use a hosting target that supports `next start`/server rendering (not a static-only export).
- **Other Node hosts:** run `npm run build` and `npm start` behind your process manager and reverse proxy.
- Set the production domain in `data/site.js`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, `pages/sitemap-index.xml.jsx`, `components/LegalPage.jsx` and `.env.local`.

---

## 10. GitHub automation

**Repository:** https://github.com/daniyal44/CedarClick-Digital

`github.bat` is the one-click publisher. It is pinned to this repository and will add `origin` if it is missing or update it if it points elsewhere.

If the local and GitHub histories are unrelated (for example, when moving an existing local project into a newly created repository), the script automatically reconciles them with a normal merge commit. The remote commit history is preserved, the current local files become the site version, and no force-push is used.

### Windows — `github.bat` (one click)

Double-click `github.bat`. No typing or confirmation is required. It:

1. Changes to the script’s own folder (handles spaces).
2. Verifies this is the Cedar Click Next.js project.
3. Checks Git, repository, branch, `origin` and the Git identity.
4. Stages pending changes with the default commit message **“Update Cedar Click website”**.
5. Refuses to commit likely secrets (`.env`, `.env.local`, `.env.production`, `.pem`, `.key`, credentials, `id_rsa`). `.env.example` is allowed.
6. Excludes `.next` and `dist` build output from the commit even if those paths were tracked previously.
7. Automatically reconciles diverged/unrelated remote history with a normal merge commit, preserving remote history.
8. Pushes directly to the current branch with `-u origin`.
9. Reports success only when Git confirms the push.
10. Never force-pushes, resets or deletes branches.

Build validation is **skipped by default** to keep the one-click flow fast. To validate the production build before pushing:

```bat
github.bat --build
```

If the build fails with `--build`, nothing is committed or pushed. The normal one-click run still pushes source changes.

### Git Bash / macOS / Linux — `github.sh`

Run `bash github.sh` for the same safe workflow. The Windows one-click script is the primary path for this project.

---

## 11. Before launch — required replacements

1. **Contact details** in `data/site.js`: `email` (currently placeholder), optional verified `phone`, verified social profiles (`socials` is empty by design).
2. **Canonical domain** `https://cedarclick.com` in the files listed in section 9.
3. **Social preview image** — `components/Seo.jsx` currently defaults to `/favicon.svg`; add a 1200×630 PNG/JPG.
4. **Legal review** — privacy, terms, cookie policy, disclaimer, accessibility and editorial pages are templates and must be reviewed by qualified counsel for your jurisdiction.
5. **Case studies and references** — add only with written client permission and verified facts.
6. **Analytics and consent** — configure IDs and a consent mechanism if required.
7. **Forms** — connect a real backend/service if you want server-side delivery; keep the honest no-backend message otherwise.

---

## 12. Testing status

Static checks completed during implementation:

- Verified all service slugs are unique (169 services).
- Verified all Lucide icon imports against the installed `lucide-react` exports.
- Verified removed fake names/results/team data no longer appear in active code.
- Verified internal links for new routes and category/tag/industry pages.
- Verified the sitemap includes services, categories, industries, blog articles, tags and legal pages.

The production build could not be executed in this session because the environment’s command classifier was unavailable. Run:

```bash
npm run build
```

and fix any issue it reports before deploying. Do not treat this README as a claim that the build passed.

---

## 13. Legacy files

`src/`, `dist/`, `index.html`, `za.html`, `frontend-LMS/` and the legacy `pages/insights`/`pages/pricing` stubs are from earlier builds. They are not part of the current site and can be removed after a final search for references.
