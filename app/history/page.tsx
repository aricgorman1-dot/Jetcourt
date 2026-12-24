import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import StoreButton from "@/components/StoreButton";
import { type ClubStory, eras, leagueClubs, worldClubs } from "@/lib/history";
import { shareCard } from "@/lib/seo";
import { site } from "@/lib/site";

const title = "The history of JetCourt: the sport and its clubs";
const description = "How harbor couriers on jet brooms started a sport in 1950s Meridian, and the stories behind the six league clubs and eight World Championship clubs.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/history" },
  ...shareCard({ title, description, path: "/history" }),
};

const ld = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  image: `${site.url}/media/og.jpg`,
  mainEntityOfPage: `${site.url}/history`,
  author: { "@id": `${site.url}/#org` },
  publisher: { "@id": `${site.url}/#org` },
  about: { "@id": `${site.url}/#game` },
};

const sections = [
  ["began", "How it began"], ["meridian", "Meridian"], ["league-clubs", "League clubs"],
  ["world-clubs", "World Championship clubs"], ["your-club", "Your club"],
];

function Clubs({ clubs }: { clubs: ClubStory[] }) {
  return (
    <ul className="club-stories">
      {clubs.map((c) => (
        <li key={c.id} id={c.id} style={{ "--k": c.color } as React.CSSProperties}>
          <Image src={`/clubs/${c.id}.svg`} width={64} height={64} alt="" unoptimized />
          <div>
            <h3>{c.name}</h3>
            <p className="mascot">{c.mascot}</p>
            <p>{c.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function History() {
  return (
    <>
      <PageHero shot="crowd">
        <p className="kicker"><b />Since 1954</p>
        <h1>The history of <em>JetCourt.</em></h1>
        <p className="lede">
          Harbor couriers started it, with a taped-up turbine core for a ball and sandwiches for a prize. Here is how
          their evening game became a professional sport, and where every club in it comes from.
        </p>
      </PageHero>
      <section className="band glass body" data-shot="flock">
        <div className="wrap narrow-wrap prose sheet guide">
          <ul className="jump">{sections.map(([id, name]) => <li key={id}><a href={`#${id}`}>{name}</a></li>)}</ul>

          <h2 id="began">How the sport began</h2>
          <ol className="eras">
            {eras.map((e) => (
              <li key={e.id} id={e.id}>
                <p className="years">{e.years}</p>
                <h3>{e.name}</h3>
                {e.paragraphs.map((p) => <p key={p}>{p}</p>)}
              </li>
            ))}
          </ol>

          <h2 id="meridian">Meridian, the host city</h2>
          <p>
            Meridian is a mild port city on a wide estuary, sixty miles upriver from the sea. It lives on shipping
            offices, banks and trade, and office towers crowd both banks of the harbor. The one thing the city lacks is a
            club of its own. The courier firms that started the sport closed in the 1960s and left no crew to carry on, so
            Meridian kept the ground instead of a team.
          </p>
          <figure>
            <Image src="/media/01-match.webp" width={1800} height={828} sizes="(max-width: 800px) 90vw, 660px" alt="A JetCourt match at a packed Meridian Skypark" />
            <figcaption>Meridian Skypark, on the old air freight apron beside the harbor.</figcaption>
          </figure>
          <p>
            The harbor board put up timber stands at Meridian Skypark in 1966. The concrete bowl that replaced them opened
            in 1973 and holds about 48,000. Fans come by ferry, or by tram over the bridge that put the couriers out of
            work. Since the ground belongs to no club, a final played there is on neutral ground. One of the original
            crane hoops hangs in the players&rsquo; tunnel, and riders tap it on the way out.
          </p>

          <h2 id="league-clubs">The six league clubs</h2>
          <Clubs clubs={leagueClubs} />

          <h2 id="world-clubs">The eight World Championship clubs</h2>
          <Clubs clubs={worldClubs} />

          <h2 id="your-club">Your club</h2>
          <p>
            The newest club in the sport did not grow out of a trade or a town. It began with a handwritten notice: Riders
            wanted. No history. Bring your own. Seven riders answered it. They have no titles yet and no old feuds to
            carry, and what the club becomes from here is up to you.
          </p>
          <p><StoreButton /></p>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </section>
    </>
  );
}
