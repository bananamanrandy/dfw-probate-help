# Contributing

Guides are markdown files. The home page, category pages, and sitemap update from those files at build time.

The nightly-page steps, frontmatter fields, and sourcing rules are in [AGENTS.md](AGENTS.md). Read that before adding a page. The short version:

1. Add `src/content/guides/<slug>.md` with the frontmatter in AGENTS.md.
2. Cite the statute, the court, or the clerk page you actually opened. If a fee is not printed there, leave the number out.
3. Do not invent fees, deadlines, company names, ratings, or quotes, and do not paste another site's copy.
4. On a probate or legal guide, set `legal: true`. The template prints the not-legal-advice note.
5. Run `npm run check` and fix what it reports.

`npm run check` builds the site and then checks the sitemap, internal links, and source URLs.

The site is general information, not legal advice. Corrections should name the page and the primary source.
