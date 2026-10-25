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
      priority: page.category === "" || page.category === "es" ? 1.0 : 0.8,
    };
  });
}
