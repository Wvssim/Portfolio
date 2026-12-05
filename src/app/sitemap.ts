import type { MetadataRoute } from "next";
import { config } from "@/data/config";
import { getBlogPosts } from "@/lib/mdx";

// Already fully static (no request-time data read), so this is a no-op for
// the normal build; it's required by `output: 'export'` for the GitHub
// Pages build (see next.config.mjs / scripts/build-pages.mjs).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getBlogPosts().map((post) => ({
    url: `${config.site}/blogs/${post.slug}`,
    lastModified: new Date(post.metadata.publishedAt),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [
    {
      url: config.site,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${config.site}/blogs`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${config.site}/resume`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...posts,
  ];
}
