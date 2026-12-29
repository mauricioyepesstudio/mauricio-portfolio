/**
 * Canonical production URL used by metadata, Open Graph, sitemap and robots.
 * NEXT_PUBLIC_SITE_URL overrides it.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://realgroupentertainment.com"
).replace(/\/+$/, "");
