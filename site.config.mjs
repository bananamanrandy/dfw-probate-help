/**
 * Site-wide settings.
 *
 * GitHub Pages (current):
 *   https://bananamanrandy.github.io/dfw-probate-help/
 *
 * Custom domain later:
 *   1. Set customDomain to the hostname only, for example "example.com".
 *   2. Add a one-line public/CNAME file with that same hostname.
 *   3. In the repo Settings → Pages, set the custom domain.
 *   The base path switches to "/" on its own. Do not commit a CNAME
 *   until the domain is real — a CNAME file breaks the github.io URL.
 */

export const siteConfig = {
  name: "DFW Probate Help",
  locale: "en-US",
  customDomain: "",
  githubOrigin: "https://bananamanrandy.github.io",
  githubBase: "/dfw-probate-help",
  analytics: {
    /** Leave false until a measurement id exists. Nothing is injected while this is false. */
    enabled: false,
    /** Paste a GA4 measurement id (G-XXXXXXXX) only after the privacy page says the tracker is on. */
    measurementId: "",
  },
  contact: {
    email: "prop.dees@gmail.com",
  },
  /**
   * HighLevel (or other) form embed. Leave empty to show a mailto link.
   * When set, this must be an https URL. The contact page iframes it.
   */
  leadFormEmbedUrl: "",
  brokerageName: "BK Real Estate TX",
  trec: {
    /** Paste the brokerage's completed IABS PDF URL when you have it. */
    iabsFilledPdfUrl: "",
    /** Official blank TREC form, used until iabsFilledPdfUrl is set. */
    iabsBlankFormUrl:
      "https://www.trec.texas.gov/sites/default/files/pdf-forms/IABS%201-2.pdf",
    consumerProtectionNoticeUrl:
      "https://www.trec.texas.gov/sites/default/files/pdf-forms/CN%201-5_0.pdf",
  },
  team: {
    elisa: {
      name: "Elisa Dees",
      role: "Licensed Texas REALTOR",
      company: "BK Real Estate TX",
      canDo: "Elisa can list the house.",
    },
    josh: {
      name: "Josh Dees",
      role: "Local real estate investor",
      company: "North Texas Homebuyers",
      canDo:
        "Josh can buy a house as-is, or introduce a family to local people he trusts.",
    },
  },
  /**
   * Leave name empty until the estate sale company is known.
   * The site does not render the company until name is set. Do not invent one.
   */
  estateSale: {
    name: "",
    url: "",
    phone: "",
  },
};

export function siteOrigin() {
  const domain = siteConfig.customDomain.trim();
  if (!domain) return siteConfig.githubOrigin;
  if (domain.includes("://") || domain.includes("/")) {
    throw new Error("customDomain must be a bare hostname, such as example.com");
  }
  return `https://${domain}`;
}

/** Leading-slash base path, or "" when a custom domain is set. No trailing slash. */
export function siteBase() {
  if (siteConfig.customDomain.trim()) return "";
  return siteConfig.githubBase.replace(/\/$/, "");
}

/** Completed IABS PDF when configured, otherwise TREC's blank form. */
export function iabsUrl() {
  const filled = siteConfig.trec.iabsFilledPdfUrl.trim();
  return filled || siteConfig.trec.iabsBlankFormUrl;
}

/** Estate sale company, or null when the name is still blank. */
export function estateSalePublic() {
  const name = siteConfig.estateSale.name.trim();
  if (!name) return null;
  const url = siteConfig.estateSale.url.trim();
  const phone = siteConfig.estateSale.phone.trim();
  return {
    name,
    url: url.startsWith("https://") || url.startsWith("http://") ? url : "",
    phone,
  };
}

/** https embed URL, or "" when the slot should stay a mailto link. */
export function leadFormUrl() {
  const url = siteConfig.leadFormEmbedUrl.trim();
  return url.startsWith("https://") ? url : "";
}
