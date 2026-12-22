import Image from "next/image";
import Link from "next/link";
import HeroVideo from "@/components/HeroVideo";
import ClipReel from "@/components/ClipReel";
import ClubPicker from "@/components/ClubPicker";
import LiveFeed from "@/components/LiveFeed";
import PenaltyGame from "@/components/PenaltyGame";
import StoreButton from "@/components/StoreButton";
import WaitlistForm from "@/components/WaitlistForm";
import { faqs, site, socials } from "@/lib/site";
import { getUpdates } from "@/lib/updates";

const gameLd = {
  "@context": "https://schema.org",
  "@type": ["VideoGame", "MobileApplication"],
  "@id": `${site.url}/#game`,
  name: site.name,
  url: site.url,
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
  offers: { "@type": "Offer", price: site.price, priceCurrency: site.priceCurrency, category: "One-time purchase" },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const shots = [
  { src: "/media/02-attack.webp", alt: "A rider attacking the gates with defenders closing in", cap: "On the attack" },
  { src: "/media/03-keeper.webp", alt: "A keeper guarding the three gates during penalty practice", cap: "Keeper practice" },
  { src: "/media/04-kickoff.webp", alt: "The pre-match guide showing Port Azure against Ember Coast", cap: "Kick off" },
  { src: "/media/05-home.webp", alt: "The JetCourt home menu with a rider holding the ball", cap: "Pick your club" },
];

export default function Home() {
  const updates = getUpdates();
  return (
    <>
      {/* ── Hero ───────────────────────────────────────── */}
      <section className="hero" data-shot="hero">
        <HeroVideo />
        <div className="hero-shade" />
        <div className="hero-focus" data-focus />
        <div className="hero-copy">
          <p className="kicker"><b />Coming soon to iPhone</p>
          <h1>
            Seven riders.<br />Three gates.<br /><em>One last pass.</em>
          </h1>
          <p className="lede">
            JetCourt is a seven-a-side team sport played in the air. Fly a carbon broom, thread the pass and finish
            through the high gate for three.
          </p>
          <div className="cta">
            <Link className="btn" href="#waitlist"><span>Join the waitlist</span></Link>
            <StoreButton />
          </div>
          <ul className="stats" aria-label="Game facts">
            <li><strong>7v7</strong>aerial sport</li>
            <li><strong>6</strong>clubs</li>
            <li><strong>$3.99</strong>one-time</li>
            <li><strong>Offline</strong>no account</li>
          </ul>
        </div>
        <a className="scroll-cue" href="#game" aria-label="Scroll to the game"><i /></a>
      </section>

      <div className="ticker" aria-hidden="true">
        <div>{[0, 1].map((k) => <span key={k}>{["Fly", "Pass", "Sprint", "Steal", "Shoot", "Score", "Fly", "Pass", "Sprint", "Steal", "Shoot", "Score"].map((w, i) => <b key={i}>{w}</b>)}</span>)}</div>
      </div>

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
          </div>
          <div className="arena">
            <div className="window" data-focus>
              <div className="gates" role="img" aria-label="Diagram of the three gates: two outside gates worth two points each and a high center gate worth three points">
                <svg viewBox="0 0 520 360" aria-hidden="true">
                  <path className="arc" d="M40 330 C 150 300, 215 150, 260 88" />
                  <g className="gate"><line x1="110" y1="340" x2="110" y2="225" /><polygon points="110,140 140,152 152,182 140,212 110,224 80,212 68,182 80,152" /><text x="110" y="194">2</text></g>
                  <g className="gate high"><line x1="260" y1="340" x2="260" y2="128" /><polygon points="260,48 288,60 300,88 288,116 260,128 232,116 220,88 232,60" /><text x="260" y="100">3</text></g>
                  <g className="gate"><line x1="410" y1="340" x2="410" y2="225" /><polygon points="410,140 440,152 452,182 440,212 410,224 380,212 368,182 380,152" /><text x="410" y="194">2</text></g>
                  <circle className="core" r="9"><animateMotion dur="3.2s" repeatCount="indefinite" path="M40 330 C 150 300, 215 150, 260 88" keyPoints="0;1;1" keyTimes="0;0.7;1" calcMode="spline" keySplines=".3 0 .3 1;0 0 1 1" /></circle>
                  <line className="turf" x1="20" y1="340" x2="500" y2="340" />
                </svg>
                <p className="gates-cap"><strong>Outside gates score two.</strong> The high gate scores three.</p>
              </div>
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
          </div>
        </div>
      </section>

      {/* ── Features ───────────────────────────────────── */}
      <section className="band glass" data-shot="chase">
        <div className="wrap">
          <p className="kicker reveal"><b />How it plays</p>
          <h2 className="reveal">Three buttons. <em>A lot of decisions.</em></h2>
          <ul className="cards">
            {[
              ["01", "Lead the pass", "Throw into open space ahead of a teammate who is already moving, or keep it and sprint past the last defender."],
              ["02", "Pick your gate", "Aim wide for a safer two, or go high for three. The keeper has to guess which."],
              ["03", "Win it back", "Switch riders when you lose the ball. Sprint and press to close on the carrier."],
              ["04", "Hold your nerve", "Level at full time means penalties. Practice them as the shooter or the keeper."],
              ["05", "Learn in minutes", "A guided tutorial covers flying, passing, shooting and defending before your first match."],
              ["06", "Take the cup", "Six clubs and three difficulty levels: Rookie, Club and Elite. Play one match or a full cup run."],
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
          <p className="kicker reveal"><b />Gameplay</p>
          <h2 className="reveal">Watch it <em>move.</em></h2>
          <p className="reveal narrow">Filmed in the game, under the stadium lights. Some shots use a broadcast camera.</p>
          <ClipReel />
          <div className="gallery">
            {shots.map((s, i) => (
              <figure key={s.src} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <Image src={s.src} width={1800} height={828} sizes="(max-width: 900px) 50vw, 25vw" alt={s.alt} />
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

      {/* ── Waitlist ───────────────────────────────────── */}
      <section id="waitlist" className="band waitlist" data-shot="through">
        <div className="wrap reveal">
          <Image className="app-icon" src="/media/icon.webp" width={112} height={112} alt="JetCourt app icon" />
          <p className="kicker center"><b />Coming soon to the App Store</p>
          <h2>Be first <em>through the gate.</em></h2>
          <p className="narrow">Leave your email and we&rsquo;ll tell you the day JetCourt goes live. One email. No newsletter.</p>
          <WaitlistForm source="home" />
          <p className="fine">
            We use your address only to send the launch notice. See the <Link href="/privacy">privacy policy</Link>.
          </p>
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
