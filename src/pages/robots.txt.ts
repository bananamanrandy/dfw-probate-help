import type { APIRoute } from "astro";
import { siteOrigin } from "../../site.config.mjs";

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL;
  const origin = site ?? new URL(siteOrigin());
  const sitemap = new URL(`${base}sitemap-index.xml`, origin).href;
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
