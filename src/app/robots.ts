import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/v2",
    },
    sitemap: "https://thijmenkoster.nl/sitemap.xml",
  };
}
