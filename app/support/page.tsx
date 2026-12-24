import type { Metadata } from "next";
import Link from "next/link";
import ConfirmNote from "@/components/ConfirmNote";
import PageHero from "@/components/PageHero";
import { shareCard } from "@/lib/seo";
import { site } from "@/lib/site";

const description = "Help with JetCourt on iPhone: controls, penalties, saved matches, sharing a goal clip to Messages and other apps, and privacy.";

export const metadata: Metadata = {
  title: "Player support",
  description,
  alternates: { canonical: "/support" },
  ...shareCard({ title: "Player support · JetCourt", description, path: "/support" }),
};

const groups: { title: string; items: [string, string[]][] }[] = [
  {
    title: "Flying and defending",
    items: [
      ["How do I move and win the ball?", ["Steer with your left thumb. Hold Sprint to accelerate and let go to cruise. Fly over a loose ball to pick it up. On defense, hold Sprint & Press to close in on the ball carrier, then tap Steal when it turns green. On Rookie, steering into the carrier is enough. A hard bump from behind can give the other team a penalty."]],
      ["How do I pass and shoot?", ["Aim toward a teammate and tap Pass. Tap Lead to throw ahead of a moving rider. Near the gates, aim up or down for a two-point shot or right for the three-point gate, then hold Shoot and let go while the marker is in the green."]],
      ["Where can I practice penalties and shootouts?", ["From home, open More. Choose Take shots to attack or Make saves to play keeper. Swipe left, up or right to choose a gate. These drills also let you practice for a shootout, which decides a tied match."]],
      ["Can I change the sound or turn off vibration?", ["Yes, both are in Settings. Commentary, crowd, music and effects each have their own level, and vibration has its own switch."]],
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
      ["How do I share a goal?", [
        "Score a goal in open play and finish the match. If JetCourt captured a replay, tap Share goal at full time. Share or save it before starting your next match. Shootout goals don’t qualify. The clip shows the JetCourt name and final score. It includes stadium sounds and game effects when game sound is on.",
      ]],
      ["How do I choose an app?", [
        "Choose Messages for a video and an editable caption. A button marked via iOS opens the iPhone share sheet. Pick your app there. If it’s missing, use More apps & Save Video, save to Photos and select the clip inside the other app. If your device is low on storage, free up space and try again.",
      ]],
      ...(site.directReels ? [["What happens when I tap Reels?", [
        "A direct Reels button replaces the contents of your clipboard with the video and opens the other app to prepare a draft. The clipboard transfer expires in five minutes, and your previous copy is lost. Review your clip before posting. If you want to keep your clipboard, choose More apps & Save Video instead.",
      ]] as [string, string[]]] : []),
      ["Where is the caption?", [
        site.directReels
          ? "Tap Copy caption to copy “Watch my goal in JetCourt! 🧹💯🏆”. Direct Reels shares send only the video, and the transfer replaces your clipboard. You can type your own caption in the editor."
          : "Tap Copy caption to copy “Watch my goal in JetCourt! 🧹💯🏆”. The iPhone share sheet receives only the video. You can paste the caption or type your own in the other app.",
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
    <>
      <PageHero shot="keeper">
        <p className="kicker"><b />JetCourt · iPhone</p>
        <h1>Player <em>support.</em></h1>
        <p className="lede">Hold your iPhone sideways. Select Tutorial on the home screen to practice before your first match.</p>
      </PageHero>
      <section className="band glass body" data-shot="broom">
      <div className="wrap narrow-wrap sheet">
        <ConfirmNote items={[
          "Build 16 wording: describes the private iPhone test version. Check every sharing answer against the final store build.",
          site.directReels
            ? "Direct Reels: shown. If the button is deferred, one switch removes the Reels answer and the direct-transfer wording on both pages."
            : "Direct Reels: hidden, because the button is marked as deferred.",
          "Removed: the answer about installing or restoring a missing Facebook app. The new text sends players to More apps & Save Video instead.",
          "Support mailbox: support@jetcourt.com forwards to you, but a real send and reply has not been tested.",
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
    </>
  );
}
