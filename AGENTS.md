# Adding a page

This site is a static Astro build. One guide is one markdown file. The home page, category pages, sitemap, and internal lists pick it up on the next build. Do not edit those templates to add a single guide.

The public name is "DFW Probate Help". The repository is `dfw-probate-help`. The GitHub Pages base path is `/dfw-probate-help/`.

## Add a nightly page

1. Create `src/content/guides/<slug>.md`. The slug is the URL: `/guides/<slug>/`. Use lowercase words separated by hyphens.
2. Fill the frontmatter below. All of it is required except `faq` and `draft`.
3. Write the body in markdown. Link a specific citation with the normal `https://` URL of the page you read. Do not add affiliate links. This site has none.
4. From the repo root, run `npm run check`. That builds the site and checks internal links, the sitemap, and source URLs.
5. Commit the markdown file.

A page with `draft: true` is type-checked and then left out of the build. Remove the line, or set it to false, when the page is ready.

### Frontmatter

```yaml
---
title: "Short specific title"
description: "One or two sentences, 40 to 170 characters. This is the meta description. Say what the page actually contains."
category: probate # first-steps | probate | counties | the-house | who-to-call
published: 2026-12-07
lastVerified: 2026-12-07
legal: true # true on any probate or legal guide, so the not-legal-advice note prints
mentionsEstateSale: false # true only if the page is about contents or who to call for a sale of contents
sources:
  - title: "Page title as published"
    url: "https://statutes.capitol.texas.gov/the-exact-page"
    publisher: "Texas Legislature"
# Optional. Include only when the questions and answers are also true on the page, in the same words.
faq:
  - question: "A question a family would ask"
    answer: "The answer, in the same words the page shows. No extra claims."
---
```

`category` has to be one of the five slugs. Those category pages already exist. A new category is a code change in `src/data/categories.ts` and the schema in `src/content.config.ts`, not a nightly task.

`lastVerified` is the date you opened the sources. The guide template prints it. Do not leave a stale date on a page you rewrote.

`description` is the unique meta description. Do not reuse another page's sentence.

`legal: true` prints: "This is general information, not legal advice. Talk to a Texas probate attorney about your situation." Set it on every probate or legal guide.

`mentionsEstateSale: true` prints the estate sale company from `site.config.mjs` after the guide, and only when `estateSale.name` is set. Do not write a company name in the markdown.

The guide template adds the title, the legal note, the "talk to us" close, the FAQ block, the sources list, breadcrumbs, the canonical URL, Open Graph tags, and Article plus BreadcrumbList JSON-LD. You write the body, not a second `<h1>`.

## Sourcing rules

- A fact needs a primary source: the statute, the court, the clerk, or the agency that published it. Link that page in `sources` and, when a sentence is easy to doubt, in the paragraph.
- Use Texas Estates Code pages on `statutes.capitol.texas.gov`, TexasLawHelp.org, the Texas State Law Library, and the county probate court or clerk page. Do not use a law-firm blog, a forum, or another guide as the source of a rule or a fee.
- If the page does not state the fee, leave the number out. Do not estimate, average, or fill in a "typical" number of your own.
- If two official pages disagree, quote both and name the dates. Do not pick a winner.
- Do not invent ratings, rankings, case counts, timelines, or review quotes.
- Do not name a business except the people and companies in `site.config.mjs`. The estate sale company is printed only when its name is set.
- Do not scrape or paste another site's paragraphs. Summarize the rule in your own sentences and cite it.
- If you cannot open the page, leave the claim out.
- Unverifiable facts are left out. That includes a license number, a phone number, a courtroom, or a fee you did not see on the page you are citing.
- No legal advice. Describe the statute or the clerk's instruction. The template tells the reader to talk to a Texas probate attorney.

Josh Dees is not a licensed real estate agent. Do not describe him as an agent, a REALTOR, or a broker, and do not imply that he gives legal or brokerage advice. Elisa Dees is the licensed Texas REALTOR with BK Real Estate TX.

## Build and link check

```bash
npm install   # first time
npm run dev   # local preview
npm run check # production build, then scripts/check-links.mjs
```

`npm run check` fails when:

- a guide is missing frontmatter, `lastVerified`, or source URLs
- the sitemap is missing or lists a URL with no file
- an internal link does not resolve in `dist/`
- a source URL returns 404 or 410

Other HTTP errors (including 403, 429, and 5xx) and timeouts are warnings. Some government sites block automated requests. Open a warned URL yourself before you treat it as a bad citation.

Node 20 or newer. The GitHub Actions workflow uses Node 22.

## Hosting and the base path

The live site is GitHub Pages from `.github/workflows/pages.yml`, source "GitHub Actions":

`https://bananamanrandy.github.io/dfw-probate-help/`

`site.config.mjs` holds the origin and the base path. Page templates use `import.meta.env.BASE_URL`. Markdown root paths (`/guides/...`) are prefixed in `src/plugins/remark-links.mjs`. Do not hard-code `https://bananamanrandy.github.io`.

### Custom domain later

1. Set `customDomain` in `site.config.mjs` to the bare hostname (`example.com`, no `https://`).
2. Add `public/CNAME` containing that same hostname, one line.
3. In the repo's Pages settings, save the custom domain.
4. Rebuild. The base path becomes `/`.

Do not add `public/CNAME` before the domain exists. It takes the github.io URL offline.

## What this site does not have

- No affiliate links and no `partner:` URLs.
- No ad slots.
- No analytics until `analytics.enabled` is true and `measurementId` is a real GA4 id. Update the privacy page before turning that on.
- No contact form until `leadFormEmbedUrl` is an `https://` URL. Until then, Contact and the end-of-guide note show email, call, and text links from `contact.email` and `contact.phone`.
- The footer always links to TREC's Consumer Protection Notice and to the Information About Brokerage Services form. `trec.iabsFilledPdfUrl` is the completed PDF. While it is empty, the footer uses `trec.iabsBlankFormUrl`.

## What not to change for a single page

Do not add a route, a nav item, or a sitemap entry by hand. Do not restyle the site, and do not add a JavaScript framework. A guide that needs a new layout is a separate change, not part of the nightly page.
