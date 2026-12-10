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
    /** Shown as call and text links. Leave empty to hide the phone. */
    phone: "972-646-0455",
  },
  /**
   * HighLevel (or other) form embed. Leave empty to show email and phone links.
   * When set, this must be an https URL. The contact page iframes it.
   */
  leadFormEmbedUrl: "",
  brokerageName: "BK Real Estate TX",
  trec: {
    /** Completed IABS PDF. Blank falls back to TREC's blank form. */
    iabsFilledPdfUrl: "https://drive.google.com/file/d/1SOxKzdx9vFTFFMjLuEfdmTvc6xboyLiO/view",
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
   * The site does not render the company until name is set.
   * Do not invent a name in a guide. This block is the only place it is written.
   */
  estateSale: {
    name: "Estate Liquidation & Inventory Sales Associates",
    url: "https://estate-liquidation-site.pages.dev",
    phone: "972-646-0455",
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

/** tel: and sms: links for a displayed phone number. */
export function phoneLinks(phone) {
  const display = String(phone ?? "").trim();
  const digits = display.replace(/\D/g, "");
  let e164 = digits;
  if (digits.length === 10) e164 = `+1${digits}`;
  else if (digits.length === 11 && digits.startsWith("1")) e164 = `+${digits}`;
  else if (digits) e164 = `+${digits}`;
  return {
    display,
    tel: `tel:${e164}`,
    sms: `sms:${e164}`,
  };
}

/** Site phone, or null when contact.phone is blank. */
export function contactPhone() {
  const phone = siteConfig.contact.phone?.trim() ?? "";
  if (!phone) return null;
  return phoneLinks(phone);
}

/** Estate sale company, or null when the name is still blank. */
export function estateSalePublic() {
  const name = siteConfig.estateSale.name.trim();
  if (!name) return null;
  const url = siteConfig.estateSale.url.trim();
  const phone = siteConfig.estateSale.phone.trim();
  const links = phone ? phoneLinks(phone) : null;
  return {
    name,
    url: url.startsWith("https://") || url.startsWith("http://") ? url : "",
    phone,
    tel: links?.tel ?? "",
    sms: links?.sms ?? "",
  };
}

/** https embed URL, or "" when the slot should stay a mailto link. */
export function leadFormUrl() {
  const url = siteConfig.leadFormEmbedUrl.trim();
  return url.startsWith("https://") ? url : "";
}
