import { MetadataRoute } from "next";
import { SITE_CONFIG, BLOG_POSTS } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;

  const staticPages = [
    { url: baseUrl, priority: 1.0, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/gioi-thieu`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/khoa-hoc`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/khoa-hoc/bang-lai-b1`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/khoa-hoc/bang-lai-b2`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/khoa-hoc/bang-lai-c`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/khoa-hoc/bang-lai-a1`, priority: 0.7, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/bang-gia`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/tin-tuc`, priority: 0.8, changeFrequency: "daily" as const },
    { url: `${baseUrl}/lien-he`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/dang-ky`, priority: 1.0, changeFrequency: "monthly" as const },
  ];

  const blogPages = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/tin-tuc/${post.slug}`,
    lastModified: new Date(post.date),
    priority: 0.7,
    changeFrequency: "monthly" as const,
  }));

  return [
    ...staticPages.map((page) => ({
      ...page,
      lastModified: new Date(),
    })),
    ...blogPages,
  ];
}
