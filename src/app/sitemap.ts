import type { MetadataRoute } from "next";
import { getPublicSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getPublicSiteUrl();
  const lastModified = new Date("2026-12-06");
  return [
    { url: siteUrl, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/impressum`, lastModified, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteUrl}/datenschutz`, lastModified, changeFrequency: "monthly", priority: 0.4 },
  ];
}
