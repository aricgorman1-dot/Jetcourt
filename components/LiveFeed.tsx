import Link from "next/link";
import TimeAgo from "@/components/TimeAgo";
import type { Update } from "@/lib/updates";

const short = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function LiveFeed({ updates, limit }: { updates: Update[]; limit?: number }) {
  const list = limit ? updates.slice(0, limit) : updates;
  return (
    <div className="feed">
      <div className="feed-bar">
        <span className="live"><i />Live</span>
        <span>JetCourt feed</span>
        <a href="/feed.xml">RSS</a>
      </div>
      <ol>
        {list.map((u, i) => (
          <li key={u.slug} className={i === 0 ? "latest" : undefined}>
            <div className="feed-meta">
              <span className="tag">{u.tag}</span>
              <TimeAgo iso={u.date} fallback={short(u.date)} />
            </div>
            <h3><Link href={`/updates/${u.slug}`}>{u.title}</Link></h3>
            <p>{u.summary}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
