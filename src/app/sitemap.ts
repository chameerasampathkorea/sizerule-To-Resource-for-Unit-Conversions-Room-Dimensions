import type { MetadataRoute } from "next";
import { getAllPages } from "@/data/pagesData";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = getAllPages();
  const now = new Date().toISOString();

  return pages.map((page) => {
    // Ensure trailing slash
    const url = page.canonicalUrl.endsWith("/")
      ? page.canonicalUrl
      : `${page.canonicalUrl}/`;

    return {
      url,
      lastModified: now,
      changeFrequency: page.schemaType === "WebApplication" ? "monthly" : "weekly",
      priority:
        ["", "es", "pt", "de"].includes(page.category)
          ? 1.0
          : ["converter", "dimensions", "calculator"].includes(page.slug)
          ? 0.9
          : 0.8,
    };
  });
}
