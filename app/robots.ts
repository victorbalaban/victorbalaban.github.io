import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: [
      "https://victorbalaban.com/sitemap.xml",
      "https://victorbalaban.com/market-quarry/sitemap.xml",
      "https://victorbalaban.com/visual-diff-detector/sitemap.xml",
    ],
    host: "https://victorbalaban.com",
  };
}
