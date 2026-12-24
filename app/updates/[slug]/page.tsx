import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import StoreButton from "@/components/StoreButton";
import { shareCard } from "@/lib/seo";
import { site } from "@/lib/site";
import { getUpdate, getUpdates } from "@/lib/updates";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getUpdates()).map((u) => ({ slug: u.slug }));
}

// New App Store releases get a page without a new build.
export const revalidate = 600;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const u = await getUpdate(slug);
  if (!u) return {};
  return {
    title: u.title,
    description: u.summary,
    alternates: { canonical: `/updates/${u.slug}` },
    ...shareCard({ title: u.title, description: u.summary, path: `/updates/${u.slug}`, publishedTime: u.date }),
  };
}

export default async function UpdatePage({ params }: Props) {
  const { slug } = await params;
  const u = await getUpdate(slug);
  if (!u) notFound();
  // Each story gets its own club, kit and camera angle.
  const n = (await getUpdates()).findIndex((x) => x.slug === slug);
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: u.title,
    description: u.summary,
    image: `${site.url}/media/og.jpg`,
    datePublished: u.date,
    dateModified: u.date,
    mainEntityOfPage: `${site.url}/updates/${u.slug}`,
    author: { "@id": `${site.url}/#org` },
    publisher: { "@id": `${site.url}/#org` },
    about: { "@id": `${site.url}/#game` },
  };
  return (
    <article data-club={(n + 1) % 6}>
      <PageHero shot={["side", "head", "hero"][n % 3]}>
        <Link className="text-link" href="/updates">← All updates</Link>
        <p className="kicker"><b />{u.tag} · {new Date(u.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}</p>
        <h1 className="long">{u.title}</h1>
      </PageHero>
      <div className="band glass body" data-shot="chase">
      <div className="wrap narrow-wrap prose sheet">
        <div dangerouslySetInnerHTML={{ __html: u.html }} />
        <p><StoreButton /></p>
      </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </article>
  );
}
