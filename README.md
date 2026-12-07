# DFW Probate Help

Plain-English notes for Dallas–Fort Worth families who inherited a house: the first weeks, Texas probate paths, the Dallas, Collin, Tarrant, and Denton courts, and what to ask before a sale or a cleanout.

Live site (GitHub Pages): <https://bananamanrandy.github.io/dfw-probate-help/>

The guides cite the Texas Estates Code, TexasLawHelp.org, the Texas State Law Library, and the county clerk or court page the fact came from. A figure that is not on that page is left out.

## Develop

```bash
npm install
npm run dev
```

`npm run check` builds the production site and checks links.

Node 20 or newer. Pages are markdown files in `src/content/guides/`. How to add one is in [AGENTS.md](AGENTS.md).

## Deploy

Pushes to `main` run `.github/workflows/pages.yml`, which publishes the `dist/` folder with GitHub Pages Actions. The Pages source in the repo settings has to be **GitHub Actions**.

The site URL and the `/dfw-probate-help` base path live in `site.config.mjs`. To move to a custom domain later, set `customDomain` there, add `public/CNAME`, and save the domain in Pages settings. Do not add the CNAME file before the domain is real.

## The team, in config

`site.config.mjs` holds the names a reader sees:

- Elisa Dees, a licensed Texas REALTOR with BK Real Estate TX, can list the house.
- Josh Dees, with North Texas Homebuyers, can buy a house as-is or make a local introduction. He is not a licensed agent and does not give legal or brokerage advice.
- `estateSale.name`, `estateSale.url`, and `estateSale.phone` stay empty until the estate sale company is known. The site does not print a company until the name is set.
- `contact.email` is `prop.dees@gmail.com`. `leadFormEmbedUrl` stays empty until a form embed exists. While it is empty, Contact and the end-of-guide note are mailto links.

There are no affiliate links and no ad slots.

The footer of every page links to the Texas Real Estate Commission Information About Brokerage Services form and the Consumer Protection Notice, and names the brokerage. `trec.iabsFilledPdfUrl` is blank until a completed IABS PDF is available. Until then the footer uses TREC's blank form.
