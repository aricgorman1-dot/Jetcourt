import type { Metadata } from "next";
import LiveFeed from "@/components/LiveFeed";
import { getUpdates } from "@/lib/updates";

export const metadata: Metadata = {
  title: "Updates",
  description: "News, release notes and how-to-play guides for JetCourt, the 7v7 aerial team sport for iPhone.",
  alternates: { canonical: "/updates" },
};

export default function Updates() {
  return (
    <section className="band page">
      <div className="wrap narrow-wrap">
        <p className="kicker"><b />Updates</p>
        <h1>JetCourt <em>feed.</em></h1>
        <p className="lede">Release news, new features and how-to-play notes.</p>
        <LiveFeed updates={getUpdates()} />
      </div>
    </section>
  );
}
