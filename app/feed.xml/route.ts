import { site } from "@/lib/site";
import { getUpdates } from "@/lib/updates";

export const dynamic = "force-static";
export const revalidate = 600;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET() {
  const items = (await getUpdates())
    .map(
      (u) => `<item><title>${esc(u.title)}</title><link>${site.url}/updates/${u.slug}</link><guid>${site.url}/updates/${u.slug}</guid><pubDate>${new Date(u.date).toUTCString()}</pubDate><description>${esc(u.summary)}</description></item>`
    )
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>JetCourt updates</title><link>${site.url}/updates</link><description>News and release notes for JetCourt.</description><language>en-us</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
