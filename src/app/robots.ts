import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/temp/",
        "/preview/",
        "/temp2/",
        "/hyd-2",
        "/riyadh-2",
        "/sisco/",
      ],
    },
    sitemap: "https://bixeltek.com/sitemap.xml",
  };
}
