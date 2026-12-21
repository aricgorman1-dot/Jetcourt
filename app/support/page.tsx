import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Player support",
  description: "Help with JetCourt on iPhone: controls, passing and shooting, penalties, saved matches, sharing and privacy.",
  alternates: { canonical: "/support" },
};

const groups: { title: string; items: [string, string][] }[] = [
  {
    title: "Flying and defending",
    items: [
      ["How do I move and win the ball?", "Steer with your left thumb. Hold Sprint to accelerate and let go to cruise. Fly over a loose ball to pick it up. On defense, steer into the ball carrier to attempt a steal. A hard bump from behind can give the other team a penalty."],
      ["How do I pass and shoot?", "Aim toward a teammate and tap Pass. Tap Lead to throw ahead of a moving rider. Near the gates, aim up or down for a two-point shot or right for the three-point gate, then tap the shoot control."],
      ["Where can I practice penalties and shootouts?", "From home, open More. Choose Take shots to attack or Make saves to play keeper. Swipe left, up or right to choose a gate. These drills also let you practice for a shootout, which decides a tied match."],
      ["How do I fly faster?", "Hold Sprint while moving to accelerate. Release it to return to normal flight."],
    ],
  },
  {
    title: "Progress and recovery",
    items: [
      ["Do I need an account or a connection?", "No. You can play against the computer offline. Sharing to another service may require a connection and an account with that service."],
      ["How do I pick up where I left off?", "During a match, select Pause, then Save and return home. Tap Resume beside the saved score on the home screen. If you see a prompt to replace a match, cancel to keep your existing save."],
      ["What if the game cannot read my save?", "Keep the app installed. Deleting it removes its local files. Note the error and your game version under More, then Credits & Privacy. If you want to keep trying to recover your progress, stop there before starting a new profile. Archive unreadable save & start fresh appears only when the profile is unreadable. It keeps a local copy of the unreadable files and starts a new profile. It does not restore your progress."],
    ],
  },
  {
    title: "Sharing and privacy",
    items: [
      ["How do I save a result or goal?", "At full time, tap Share result, then Share image for your scorecard. If a goal replay is available, tap Share goal, then Share video for a short, silent clip with the final score. Only the image or video goes to the iPhone share sheet. For the score text, tap Copy caption before sharing and paste it in your destination app. Save the replay before starting another match."],
      ["Why is a replay, app or caption missing?", "A replay needs an eligible open-play goal by your team and enough recorded play leading up to it. Penalty shootouts do not qualify. You can still share a scorecard. If an app is missing, choose Save Image or Save Video, then upload from Photos in the app of your choice. The caption is separate. Tap Copy caption to put it on the clipboard."],
      ["Does JetCourt record my screen?", "No. The game recreates replays from rider and ball movement. Nothing posts automatically. If you save to Photos, iOS may ask for permission to add media."],
    ],
  },
];

const ld = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: groups.flatMap((g) => g.items).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function Support() {
  return (
    <section className="band page">
      <div className="wrap narrow-wrap">
        <p className="kicker"><b />JetCourt · iPhone</p>
        <h1>Player <em>support.</em></h1>
        <p className="lede">Hold your iPhone sideways. Select Tutorial on the home screen to practice before your first match.</p>
        {groups.map((g) => (
          <div key={g.title} className="faq-group">
            <h2 className="sub">{g.title}</h2>
            <div className="faq">
              {g.items.map(([q, a], i) => (
                <details key={q} open={g === groups[0] && i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
        <aside className="contact">
          <h2 className="sub">Contact support</h2>
          <p>
            Email <a href={`mailto:${site.supportEmail}`}><strong>{site.supportEmail}</strong></a> for help with the game or a
            privacy question. For a game issue, tell us your iPhone model, game version and what happened.
          </p>
          <p>See also the <Link href="/privacy">privacy policy</Link>.</p>
        </aside>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </section>
  );
}
