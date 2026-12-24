import Image from "next/image";
import Link from "next/link";
import GatesDiagram from "@/components/GatesDiagram";
import HeroVideo from "@/components/HeroVideo";
import AutoClip from "@/components/AutoClip";
import ClipReel from "@/components/ClipReel";
import ClubPicker from "@/components/ClubPicker";
import LiveFeed from "@/components/LiveFeed";
import PenaltyGame from "@/components/PenaltyGame";
import StoreButton from "@/components/StoreButton";
import { clubs } from "@/lib/clubs";
import { faqs, site, socials } from "@/lib/site";
import { hasShipped } from "@/lib/releases";
import { getUpdates } from "@/lib/updates";

const gameLd = {
  "@context": "https://schema.org",
  "@type": ["VideoGame", "MobileApplication"],
  "@id": `${site.url}/#game`,
  name: site.name,
  url: site.url,
  sameAs: [site.appStoreUrl],
  downloadUrl: site.appStoreUrl,
  description: site.description,
  image: `${site.url}/media/og.jpg`,
  screenshot: ["01-match", "02-attack", "03-keeper"].map((s) => `${site.url}/media/${s}.webp`),
  genre: ["Sports", "Arcade"],
  gamePlatform: "iPhone",
  operatingSystem: "iOS",
  applicationCategory: "GameApplication",
  playMode: "SinglePlayer",
  numberOfPlayers: { "@type": "QuantitativeValue", value: 1 },
  inLanguage: "en",
  publisher: { "@id": `${site.url}/#org` },
  offers: { "@type": "Offer", price: site.price, priceCurrency: site.priceCurrency, availability: "https://schema.org/InStock", url: site.appStoreUrl },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const mascots: Record<string, string> = {
  azure: "The ray", ember: "The kite", volt: "The jackrabbit", glacier: "The polar bear", orchid: "The hummingbird", eclipse: "The wolf",
};

const shots = [
  { src: "/media/06-replay.webp", alt: "An instant replay of a Port Azure rider throwing at the gates under floodlights", cap: "Instant replay" },
  { src: "/media/07-gate.webp", alt: "A replay camera looking up through a gate as the ball flies toward it", cap: "Through the gate" },
  { src: "/media/08-foul.webp", alt: "A foul replay with both riders labeled", cap: "Foul replay" },
  { src: "/media/09-lap.webp", alt: "Volt Union riders celebrating on their victory lap beside the match stats", cap: "Victory lap" },
];

export const revalidate = 600;

export default async function Home() {
  const updates = await getUpdates();
  const nextUpdate = (await hasShipped(site.footageVersion)) ? null : "Coming in the next free update";
  return (
    <>
      {/* ── Hero ───────────────────────────────────────── */}
      <section className="hero" data-shot="hero">
        <HeroVideo />
        <div className="hero-shade" />
        <div className="hero-focus" data-focus />
        <div className="hero-copy">
          <p className="kicker"><b />Out now on iPhone</p>
          <h1>
            Seven riders.<br />Three gates.<br /><em>One last pass.</em>
          </h1>
          <p className="lede">
            JetCourt is an iPhone game about a professional sport played on flying brooms. Seven a side, thread the pass and
            finish through the high gate for three.
          </p>
          <div className="cta">
            <StoreButton />
            <a className="text-link" href="#show">Watch the opening show ↓</a>
          </div>
          <ul className="stats" aria-label="Game facts">
            <li><strong>7v7</strong>aerial sport</li>
            <li><strong>6</strong>clubs</li>
            <li><strong>Free</strong>to download</li>
            <li><strong>Offline</strong>no account</li>
          </ul>
        </div>
        <a className="scroll-cue" href="#game" aria-label="Scroll to the game"><i /></a>
      </section>

      <div className="ticker" aria-hidden="true">
        <div>{[0, 1].map((k) => <span key={k}>{["Fly", "Pass", "Sprint", "Steal", "Shoot", "Score", "Fly", "Pass", "Sprint", "Steal", "Shoot", "Score"].map((w, i) => <b key={i}>{w}</b>)}</span>)}</div>
      </div>

      {/* ── New in 1.3 ─────────────────────────────────── */}
      <section id="new" className="band glass" data-shot="flock">
        <div className="wrap">
          <p className="kicker reveal"><b />New in version 1.3</p>
          <h2 className="reveal">Louder. Tougher. <em>Named.</em></h2>
          <p className="reveal narrow">
            Every rider now has a name, a story and last season&rsquo;s numbers. Meet both attacks before the match, and
            both defenses after the first goal.
          </p>
          <div className="wide-clip reveal"><AutoClip id="lineups" label="Game footage of the starting lineups: the Eclipse United and Volt Union attacks and defenses, each rider with a name, number and last season's figures." /></div>
          <ul className="cards">
            {[
              ["Legend level", "A new top level with the quickest rivals in the game. Club and Elite are tougher too."],
              ["Time your steal", "Close in on the ball carrier and tap Steal when it turns green. From Club up, that timing wins the ball."],
              ["Hear the names", "More than a thousand new commentary lines, with riders called by name."],
              ["Hip hop soundtrack", "New music, with separate settings for commentary, crowd, music and effects."],
              ["Live brooms", "Shots and passes now bounce off them, so a broom in the way can change a play."],
              ["Feel the match", "Your iPhone vibrates on catches, hits, saves and goals. Drones also strike far less often."],
            ].map(([t, d], i) => (
              <li key={t} className="reveal" style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Opening show ───────────────────────────────── */}
      <section id="show" className="band glass" data-shot="crowd">
        <div className="wrap">
          <p className="kicker reveal"><b />The opening show{nextUpdate && <span className="soon-tag">{nextUpdate}</span>}</p>
          <h2 className="reveal">Every team makes <em>an entrance.</em></h2>
          <p className="reveal narrow">
            Before kickoff each side flies in over the stadium rim, and up to 960 drones draw its mascot above the pitch
            in the club&rsquo;s colors.
          </p>
          <div className="wide-clip reveal"><AutoClip id="opening-show" label="Game footage of the opening show: Eclipse United and Volt Union fly in, and drones form a wolf and a jackrabbit." /></div>
          <ul className="mascots">
            {clubs.map((c, i) => (
              <li key={c.id} className="reveal" style={{ transitionDelay: `${i * 60}ms`, "--k": c.glow } as React.CSSProperties}>
                <Image src={`/media/mascots/${c.id}.webp`} width={720} height={396} sizes="(max-width: 900px) 50vw, 17vw" alt={`${mascots[c.id]} drawn in the sky by drones`} />
                <strong>{mascots[c.id]}</strong><span>{c.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── New riders ─────────────────────────────────── */}
      <section id="riders" className="band glass" data-shot="sky">
        <div className="wrap riders">
          <div className="wide-clip reveal"><AutoClip id="riders" label="Game footage of the My player screen, showing eight different riders in their club kits." /></div>
          <div className="reveal">
            <p className="kicker"><b />Your rider{nextUpdate && <span className="soon-tag">{nextUpdate}</span>}</p>
            <h2>New faces. <em>Maybe yours.</em></h2>
            <p>
              Every club has its own seven riders, each with a name, a face and a story. Or make your own: choose a face, one of
              fifteen hairstyles, a name and a number, and you are that rider at every kickoff.
            </p>
          </div>
        </div>
      </section>

      {/* ── What it is ─────────────────────────────────── */}
      <section id="game" className="band tall" data-shot="gates">
        <div className="wrap split">
          <div className="reveal">
            <p className="kicker"><b />The game</p>
            <h2>A team sport with <em>nowhere to stand.</em></h2>
            <p>
              Pick one of six clubs and fly into a packed stadium. Read the defense, then decide whether to pass or
              take the shot yourself. When possession changes, switch riders and close down the ball carrier.
            </p>
            <p>
              A match is two halves of about three minutes. If it is level at full time, a penalty shootout settles
              it.
            </p>
            <Link className="text-link" href="/how-to-play">How to play →</Link>
          </div>
          <div className="arena">
            <div className="window" data-focus>
              <GatesDiagram />
            </div>
            <PenaltyGame />
          </div>
        </div>
      </section>

      {/* ── Clubs ──────────────────────────────────────── */}
      <section id="clubs" className="band tall flip" data-shot="club">
        <div className="wrap split">
          <div className="window" data-focus />
          <div className="reveal">
            <p className="kicker"><b />Six clubs</p>
            <h2>Whose colors <em>are you flying?</em></h2>
            <p>Tap a badge. The kit, the broom and the crowd all change with it. In the game, any club can ride any broom.</p>
            <ClubPicker />
            <p><Link className="text-link" href="/history">Where the sport and its clubs come from →</Link></p>
          </div>
        </div>
      </section>

      {/* ── Features ───────────────────────────────────── */}
      <section className="band glass" data-shot="chase">
        <div className="wrap">
          <p className="kicker reveal"><b />How it plays</p>
          <h2 className="reveal">Four buttons. <em>A lot of decisions.</em></h2>
          <ul className="cards">
            {[
              ["01", "Lead the pass", "Throw into open space ahead of a teammate who is already moving, or keep it and sprint past the last defender."],
              ["02", "Pick your gate", "Aim wide for a safer two, or go high for three. The keeper has to guess which."],
              ["03", "Win it back", "Switch riders when you lose the ball. Sprint and press to close on the carrier, then tap Steal when it turns green."],
              ["04", "Hold your nerve", "Level at full time means penalties. Practice them as the shooter or the keeper."],
              ["05", "Learn in minutes", "A guided tutorial covers flying, passing, shooting and defending before your first match."],
              ["06", "Take the cup", "Six clubs and four levels: Rookie, Club, Elite and Legend. Play one match, a cup run or a full career."],
            ].map(([n, t, d], i) => (
              <li key={n} className="reveal" style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
                <small>{n}</small>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Gameplay media ─────────────────────────────── */}
      <section id="gameplay" className="band glass" data-shot="flock">
        <div className="wrap">
          <p className="kicker reveal"><b />Gameplay{nextUpdate && <span className="soon-tag">{nextUpdate}</span>}</p>
          <h2 className="reveal">Watch it <em>move.</em></h2>
          <p className="reveal narrow">Every goal gets an instant replay, fouls are shown again before the penalty, and the winners fly a lap at full time.</p>
          <ClipReel />
          <div className="gallery">
            {shots.map((s, i) => (
              <figure key={s.src} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <Image src={s.src} width={1280} height={592} sizes="(max-width: 900px) 50vw, 25vw" alt={s.alt} />
                <figcaption>{s.cap}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── Live feed ──────────────────────────────────── */}
      <section id="updates" className="band tall" data-shot="screen">
        <div className="wrap split feed-split">
          <div className="reveal">
            <p className="kicker"><b />Updates</p>
            <h2>Straight from <em>the touchline.</em></h2>
            <p>Release news, new features and how-to-play notes, posted here first.</p>
            <Link className="text-link" href="/updates">All updates →</Link>
          </div>
          <div className="reveal"><div className="window short" data-focus /><LiveFeed updates={updates} limit={3} /></div>
        </div>
      </section>

      {/* ── Community ──────────────────────────────────── */}
      <section id="community" className="band glass" data-shot="crowd">
        <div className="wrap">
          <p className="kicker reveal"><b />Community</p>
          <h2 className="reveal">What people are saying about <em>JetCourt.</em></h2>
          <p className="reveal narrow">
            Follow the conversation where it happens. Post your best goal or your worst miss with{" "}
            <strong className="hash">#{site.hashtag}</strong> and see what other players are sharing.
          </p>
          <ul className="social">
            {socials.map((s, i) => (
              <li key={s.name} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  <span className="net">{s.name}</span>
                  <span className="tagline">#{site.hashtag}</span>
                  <span className="go">Join the conversation ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Out now ────────────────────────────────────── */}
      <section id="get" className="band get" data-shot="through">
        <div className="wrap reveal">
          <Image className="app-icon" src="/media/icon.webp" width={112} height={112} alt="JetCourt app icon" />
          <p className="kicker center"><b />Out now on the App Store</p>
          <h2>Your team <em>is waiting.</em></h2>
          <p className="narrow">Free to download for iPhone. No ads, no account, and it plays offline.</p>
          <StoreButton />
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────── */}
      <section id="faq" className="band glass" data-shot="sky">
        <div className="wrap split">
          <div className="reveal">
            <p className="kicker"><b />Questions</p>
            <h2>The short <em>answers.</em></h2>
            <p>More help with controls, saves and sharing is on the <Link href="/support">support page</Link>.</p>
          </div>
          <div className="faq reveal">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gameLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
