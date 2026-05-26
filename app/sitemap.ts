import type { MetadataRoute } from "next";
import { blogPosts, primaryPages, site } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    ...primaryPages.map((path) => ({
      url: `${site.siteUrl}${path}`,
      lastModified: now,
      changeFrequency: path === "/blog" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.8
    })),
    ...blogPosts.map((post) => ({
      url: `${site.siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.72
    }))
  ];
}
