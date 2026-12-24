import type { Metadata } from "next";
import LiveFeed from "@/components/LiveFeed";
import PageHero from "@/components/PageHero";
import { shareCard } from "@/lib/seo";
import { getUpdates } from "@/lib/updates";

export const revalidate = 600;

const description = "News, release notes and how-to-play guides for JetCourt, the flying broom sports game for iPhone.";

export const metadata: Metadata = {
  title: "Updates",
  description,
  alternates: { canonical: "/updates" },
  ...shareCard({ title: "Updates · JetCourt", description, path: "/updates" }),
};

export default async function Updates() {
  return (
    <>
      <PageHero shot="screen">
        <p className="kicker"><b />Updates</p>
        <h1>JetCourt <em>feed.</em></h1>
        <p className="lede">Release news, new features and how-to-play notes.</p>
      </PageHero>
      <section className="band glass body" data-shot="flock">
        <div className="wrap narrow-wrap"><LiveFeed updates={await getUpdates()} /></div>
      </section>
    </>
  );
}
