import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GatesDiagram from "@/components/GatesDiagram";
import PageHero from "@/components/PageHero";
import StoreButton from "@/components/StoreButton";
import { shareCard } from "@/lib/seo";
import { site } from "@/lib/site";

const title = "How to play JetCourt: rules, scoring and controls";
const description = "Learn JetCourt, the flying broom sport for iPhone: what each hoop is worth, the touch controls, positions, fouls, penalties and difficulty levels.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/how-to-play" },
  ...shareCard({ title, description, path: "/how-to-play" }),
};

const ld = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  image: `${site.url}/media/og.jpg`,
  mainEntityOfPage: `${site.url}/how-to-play`,
  author: { "@id": `${site.url}/#org` },
  publisher: { "@id": `${site.url}/#org` },
  about: { "@id": `${site.url}/#game` },
};

const sections = [
  ["scoring", "Scoring"], ["controls", "Controls"], ["positions", "Positions"], ["fouls", "Fouls and penalties"],
  ["match", "The match"], ["levels", "Levels and modes"], ["tips", "First match tips"],
];

function Controls({ caption, rows }: { caption: string; rows: string[][] }) {
  return (
    <table>
      <caption>{caption}</caption>
      <tbody>{rows.map(([name, use]) => <tr key={name}><th scope="row">{name}</th><td>{use}</td></tr>)}</tbody>
    </table>
  );
}

export default function HowToPlay() {
  return (
    <>
      <PageHero shot="gates">
        <p className="kicker"><b />Rules and controls</p>
        <h1>How to play <em>JetCourt.</em></h1>
        <p className="lede">
          JetCourt is a professional sport played on flying brooms. Two teams of seven pass a ball in midair and score by
          throwing it through one of three tall hoops, called gates. The most points at full time wins.
        </p>
      </PageHero>
      <section className="band glass body" data-shot="chase">
        <div className="wrap narrow-wrap prose sheet guide">
          <ul className="jump">{sections.map(([id, name]) => <li key={id}><a href={`#${id}`}>{name}</a></li>)}</ul>

          <h2 id="scoring">Scoring</h2>
          <p>
            Three gates stand at each end. The two outside gates are worth <strong>two points</strong> each. The high gate
            in the middle is worth <strong>three</strong>. The ball is called the Core, and it has to be thrown through a gate.
          </p>
          <GatesDiagram />
          <p>
            There is one more way to score. When the second half starts, a bright target called the Comet flies for 45
            seconds. The first team to catch it gets three points, and play carries on around it.
          </p>

          <h2 id="controls">Controls</h2>
          <p>
            Hold your iPhone sideways. Your left thumb steers and your right thumb works the buttons, which change when the
            ball changes hands. The white triangle marks your rider. The game handles your height.
          </p>
          <figure>
            <Image src="/media/02-attack.webp" width={1800} height={828} sizes="(max-width: 800px) 90vw, 660px" alt="A JetCourt attack on iPhone: the steering stick on the left, the Lead, Shoot, Pass and Sprint buttons on the right, and three hoops ahead with the high one lit for three points" />
            <figcaption>On the attack. The lit gate is the one you are aiming at.</figcaption>
          </figure>
          <Controls caption="When you have the ball" rows={[
            ["Sprint", "Hold it to fly faster. Change direction as you sprint to slip past a defender."],
            ["Pass", "Aim at a teammate and tap. You take over the rider who catches it."],
            ["Lead", "Tap to throw into the space ahead of a teammate who is already moving."],
            ["Shoot", "Aim up or down for an outside gate, or right for the high one. Hold Shoot and let go while the marker is in the green."],
          ]} />
          <p>
            Let go too soon and the shot falls short. Hold on too long and it sails over. More power inside the green makes
            the shot harder to save. Sprinting, or a defender beside you, makes the green smaller.
          </p>
          <figure>
            <Image src="/media/10-steal.webp" width={1800} height={828} sizes="(max-width: 800px) 90vw, 660px" alt="Defending in JetCourt on iPhone: a Port Azure rider beside the Ember Coast ball carrier, with the Steal button lit green above Sprint and Press, Switch and Double Team" />
            <figcaption>On defense. Steal is green, so tap it now.</figcaption>
          </figure>
          <Controls caption="When the other team has it" rows={[
            ["Sprint & Press", "Hold it to chase the rider with the ball and stay close."],
            ["Steal", "Tap when it turns green to win the ball. Tap too early and you lose a step. On Rookie, steering into the rider is enough."],
            ["Switch", "Tap to take over the teammate closest to the ball."],
            ["Double Team", "Hold it to send a teammate after the ball with you."],
            ["Bump", "Tap while it is orange to knock the ball loose. Hit from the side or the front."],
          ]} />
          <p>When the ball is loose, hold <strong>Sprint &amp; Recover</strong> and fly over it to scoop it up.</p>

          <h2 id="positions">Positions</h2>
          <p>Each side has seven riders in the air. You control the Strikers, one at a time, and the computer flies the rest.</p>
          <ul>
            <li><strong>Four Strikers</strong> carry the ball, pass and score. One may break away to chase the Comet.</li>
            <li><strong>Two Defenders</strong> hit away the Impact Drones, which can knock a rider off the ball.</li>
            <li><strong>One Keeper</strong> guards the three gates.</li>
          </ul>
          <p>
            Before kickoff you also choose a formation. <strong>Triangle</strong> keeps two teammates close for short passes,{" "}
            <strong>Spread</strong> sends them wide, and <strong>Break</strong> sends one deep for a Lead pass.
          </p>

          <h2 id="fouls">Fouls and penalties</h2>
          <p>Two things give the other team a penalty:</p>
          <ul>
            <li>Hitting a rider hard from behind.</li>
            <li>Flying through a gate while carrying the ball. It has to be thrown.</li>
          </ul>
          <p>
            A penalty is one Striker against the Keeper. Swipe left, up or right to pick a gate. When the penalty is against
            you, swipe to choose which way your Keeper dives.
          </p>

          <h2 id="match">The match</h2>
          <p>
            A Pro match is two halves of three minutes. A Sprint match is two halves of 90 seconds. After a goal, the team
            that conceded restarts from its Keeper. If the ball goes out, the other team&rsquo;s Keeper gets it.
          </p>
          <p>
            If the score is level at full time, a penalty shootout decides it. Each team takes three shots, then it goes on
            until one side leads after the same number.
          </p>

          <h2 id="levels">Levels and modes</h2>
          <ul>
            <li><strong>Rookie</strong> gives you more room and a wider green on every shot.</li>
            <li><strong>Club</strong> is the standard match.</li>
            <li><strong>Elite</strong> rivals react faster and chase harder.</li>
            <li><strong>Legend</strong> is the hardest level, with quicker rivals and a smaller green.</li>
          </ul>
          <p>
            Play a single match, a best-of-three cup, or a career: tryouts, a league season and, if you finish in the top
            three, the World Championship. Everything is played offline against the computer.
          </p>

          <h2 id="tips">Tips for your first match</h2>
          <ol>
            <li>Play the tutorial first. It covers flying, shooting, passing and winning the ball back, then ends with a short practice match.</li>
            <li>Pass before you are caught. A teammate in space beats a sprint into three defenders.</li>
            <li>Slow down before you shoot. The green gets bigger.</li>
            <li>Mix up your gates. On Club and above, the Keeper leans toward a gate you keep scoring through.</li>
          </ol>
          <p>Stuck on something else? See <Link href="/support">player support</Link>.</p>
          <p><StoreButton /></p>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </section>
    </>
  );
}
