import type { MetadataRoute } from "next";

// Crawlers that fetch thousands of pages and send nobody back; vercel.json also denies them.
const BLOCKED_BOTS = ["meta-webindexer", "SERankingBacklinksBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: BLOCKED_BOTS, disallow: "/" },
      {
        userAgent: "*",
        allow: "/",
        // Auth pages have no SEO value.
        disallow: ["/login", "/auth/", "/admin"],
      },
    ],
    sitemap: "https://portfolio.6x7.gr/sitemap.xml",
  };
}
