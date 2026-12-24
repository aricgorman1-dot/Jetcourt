import type { Metadata } from "next";
import { site } from "@/lib/site";

const image = { url: "/media/og.jpg", width: 1200, height: 630, alt: "A JetCourt attack in a packed stadium" };

/**
 * The preview shown when a page is shared. Next.js replaces the whole `openGraph` object
 * per page instead of merging it, so every page needs the full set, picture included.
 */
export function shareCard({ title, description, path, publishedTime }: { title: string; description: string; path: string; publishedTime?: string }): Pick<Metadata, "openGraph" | "twitter"> {
  const common = { siteName: site.name, title, description, url: path, images: [image] };
  return {
    openGraph: publishedTime ? { ...common, type: "article", publishedTime } : { ...common, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
