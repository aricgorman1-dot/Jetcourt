import type { Metadata } from "next";
import Link from "next/link";
import ConfirmNote from "@/components/ConfirmNote";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Player support",
  description: "Help with JetCourt on iPhone: controls, penalties, saved matches, goal replays, sharing to Messages and other apps, and privacy.",
  alternates: { canonical: "/support" },
};

const groups: { title: string; items: [string, string[]][] }[] = [
  {
    title: "Flying and defending",
    items: [
      ["How do I move and win the ball?", ["Steer with your left thumb. Hold Sprint to accelerate and let go to cruise. Fly over a loose ball to pick it up. On defense, steer into the ball carrier to attempt a steal. A hard bump from behind can give the other team a penalty."]],
      ["How do I pass and shoot?", ["Aim toward a teammate and tap Pass. Tap Lead to throw ahead of a moving rider. Near the gates, aim up or down for a two-point shot or right for the three-point gate, then tap the shoot control."]],
      ["Where can I practice penalties and shootouts?", ["From home, open More. Choose Take shots to attack or Make saves to play keeper. Swipe left, up or right to choose a gate. These drills also let you practice for a shootout, which decides a tied match."]],
      ["How do I fly faster?", ["Hold Sprint while moving to accelerate. Release it to return to normal flight. Earlier flight and camera settings carry over when updating the same installation."]],
    ],
  },
  {
    title: "Saves and recovery",
    items: [
      ["Do I need an account or a connection?", ["No. You can play against the computer offline. Sharing to another service may require a connection and an account with that service."]],
      ["Where is my progress stored?", ["On your iPhone only. Saved matches, cup progress, settings and statistics are local files inside the app. They are not uploaded to us. Deleting the app removes them."]],
      ["How do I pick up where I left off?", ["During a match, select Pause, then Save and return home. Tap Resume beside the saved score on the home screen. If you see a prompt to replace a match, cancel to keep your existing save."]],
      ["What if the game cannot read my save?", [
        "Keep the app installed. Deleting it removes its local files. Note the error and your game version under More, then Credits & Privacy. If you want to keep trying to recover your progress, stop there before starting a new profile.",
        "Archive unreadable save & start fresh appears only when the profile is unreadable. This option preserves a local copy of the unreadable files and starts a new profile. It does not restore your progress.",
      ]],
    ],
  },
  {
    title: "Replays and sharing",
    items: [
      ["How do I save a result or goal?", [
        "At full time, tap Share result, then Share image for your scorecard. If a goal replay is available, tap Share goal. Save or share the silent video before starting another match.",
        "Use Messages for a draft with editable text. For an option marked via iOS, choose the named app in the iPhone share sheet. More apps & Save Video opens the same sheet with just the video. Use Copy caption to paste your result separately.",
      ]],
      ["What does the Reels option do to my clipboard?", [
        "If a direct Reels option appears, opening it replaces your clipboard with the video. JetCourt asks before it does this. The video expires from the clipboard in five minutes and your previous copy is lost. This option does not include a caption. Review the clip inside the receiving app before posting.",
      ]],
      ["Why is Facebook or another app missing?", [
        "The iPhone share sheet lists only apps that are installed and able to receive the image or video. If Facebook is missing, the app is not installed or has been offloaded. Install it or restore it from the App Store, open it once and sign in, then share again.",
        "You can also choose Save Image or Save Video and upload from Photos in the app of your choice.",
      ]],
      ["Why is a replay or caption missing?", [
        "A replay needs an eligible open-play goal by your team and enough recorded play leading up to it. Penalty shootouts do not qualify. You can still share a scorecard. The caption is separate. Tap Copy caption to put it on the clipboard.",
      ]],
      ["Does JetCourt record my screen?", [
        "No. The game recreates replays from rider and ball movement. Nothing posts automatically. If you save to Photos, iOS may ask for permission to add media. Read the privacy policy on this site or open More, then Credits & Privacy, then Privacy in the game.",
      ]],
    ],
  },
];

const ld = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: groups.flatMap((g) => g.items).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.join(" ") } })),
};

export default function Support() {
  return (
    <section className="band page">
      <div className="wrap narrow-wrap">
        <p className="kicker"><b />JetCourt · iPhone</p>
        <h1>Player <em>support.</em></h1>
        <p className="lede">Hold your iPhone sideways. Select Tutorial on the home screen to practice before your first match.</p>
        <ConfirmNote items={[
          "Support mailbox: support@jetcourt.com forwards to you, but a real send and reply has not been tested.",
          "Facebook wording: confirm that installing or restoring the app is the only fix you want to state.",
        ]} />
        {groups.map((g) => (
          <div key={g.title} className="faq-group">
            <h2 className="sub">{g.title}</h2>
            <div className="faq">
              {g.items.map(([q, a], i) => (
                <details key={q} open={g === groups[0] && i === 0}>
                  <summary>{q}</summary>
                  {a.map((p) => <p key={p}>{p}</p>)}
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
          <p>How we handle your information is in the <Link href="/privacy">privacy policy</Link>.</p>
        </aside>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </section>
  );
}
