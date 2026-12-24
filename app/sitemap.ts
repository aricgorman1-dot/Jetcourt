import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getUpdates } from "@/lib/updates";

export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const updates = await getUpdates();
  const latest = updates[0]?.date;
  return [
    { url: site.url, lastModified: latest, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/updates`, lastModified: latest, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/how-to-play`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/history`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/support`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    ...updates.map((u) => ({ url: `${site.url}/updates/${u.slug}`, lastModified: u.date, priority: 0.7 })),
  ];
}
