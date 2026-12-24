import type { Metadata } from "next";
import Link from "next/link";
import ConfirmNote from "@/components/ConfirmNote";
import PageHero from "@/components/PageHero";
import { shareCard } from "@/lib/seo";
import { site } from "@/lib/site";

const description = "How JetCourt handles your information in the iPhone game and on jetcourt.com.";

export const metadata: Metadata = {
  title: "Privacy policy",
  description,
  alternates: { canonical: "/privacy" },
  ...shareCard({ title: "Privacy policy · JetCourt", description, path: "/privacy" }),
};

export default function Privacy() {
  return (
    <>
      <PageHero shot="lock">
        <p className="kicker"><b />JetCourt</p>
        <h1>Privacy <em>policy.</em></h1>
        <p className="fine">Last updated 23 December 2026 · Need help with the game? See <Link href="/support">player support</Link>.</p>
      </PageHero>
      <section className="band glass body" data-shot="lock">
      <div className="wrap narrow-wrap prose sheet">
        <ConfirmNote items={[
          "Build 16 wording: the game sections describe the private iPhone test version. Check them against the final store build.",
          site.directReels
            ? "Direct Reels: shown. If the button is deferred, one switch removes this section on both pages."
            : "Direct Reels: hidden, because the button is marked as deferred.",
          "Legal publisher: the policy does not yet name the person or company that publishes JetCourt.",
          "Effective date: now shows 23 December 2026, for the waitlist change.",
          "Hosting logs and support email retention: unchanged from the live page, still awaiting your confirmation.",
        ]} />

        <h2 className="sub">The game on iPhone</h2>
        <h3>Playing offline</h3>
        <p>JetCourt runs on your iPhone without an account. The game does not send us your personal information, track you across apps, show ads or use an analytics service. It does not use your microphone or camera.</p>
        <h3>On your iPhone</h3>
        <p>The game keeps your controls, previously saved flight and camera settings, saved matches, cup progress, statistics and tutorial history on your device. Game logs and any diagnostic report you choose to save stay local. A report can include match events and input actions. Review it before sharing it yourself.</p>
        <h3>Goal clips</h3>
        <p>During a match the game briefly remembers where the riders and ball moved. At full time it reconstructs a goal clip from that gameplay and mixes the game sounds on your device. It does not capture your screen, microphone or camera. The video includes team names, the final score and gameplay. Starting another match replaces the clip.</p>
        <h3>Storage check</h3>
        <p>Before preparing a clip, JetCourt checks available storage on your device. It does not save or transmit the amount of space available.</p>
        <h3>Sharing and Photos</h3>
        <p>Nothing posts automatically. The iPhone share sheet receives the video alone. Messages can include an editable caption. Tapping Copy caption writes the suggested text to your clipboard. You choose whether to send, post or save. A destination may handle your information under its own privacy policy. If you choose to save to Photos, iOS may ask for permission to add media. The game does not read your photo library.</p>
        {site.directReels && (
          <>
            <h3>Direct Reels sharing</h3>
            <p>Tapping a direct Reels button replaces your clipboard contents with the video and an app identifier, after an on-screen notice. The transfer expires after five minutes. JetCourt does not read or restore the previous contents. Nothing posts automatically.</p>
          </>
        )}
        <h3>Rating prompt</h3>
        <p>After the iPhone share sheet reports a completed social sharing activity, JetCourt may ask Apple to show a rating prompt. JetCourt keeps a flag on your device to avoid asking again. It cannot tell whether you posted a clip or submitted a review.</p>
        <h3>Your choices</h3>
        <p>Cancel sharing to return to the game. Temporary export files are normally cleared after sharing. Deleting the app removes its local data. Copies you save or send, and device backups, are managed separately in Photos, Files, the receiving service or your backup settings. For help with game settings or saved data, see <Link href="/support">JetCourt support</Link>.</p>

        <h2 className="sub">This website</h2>
        <h3>Launch waitlist</h3>
        <p>The waitlist is closed now that JetCourt is out. If you joined it, we store the email address you entered and the date you joined. We use it only to tell you when JetCourt is available. We do not sell it or share it for advertising. The list is stored with our hosting provider, Vercel. To be removed, email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> from that address.</p>
        <h3>Cookies and tracking</h3>
        <p>This site does not set advertising cookies or use an analytics service. Our hosting provider processes standard request data, such as IP address and browser type, to deliver and protect the site.</p>
        <h3>Links to other services</h3>
        <p>Links to X, Instagram, TikTok, Facebook and the App Store open those services, which handle your information under their own policies.</p>

        <h2 className="sub">When you email us</h2>
        <p>If you write to support, we receive your email address and whatever you choose to include. We use it to answer you and keep the conversation only as long as we need it to resolve your request.</p>

        <h2 className="sub">Privacy questions</h2>
        <p>For help with your data, email <a href={`mailto:${site.supportEmail}`}><strong>{site.supportEmail}</strong></a>. Include only what we need to answer your question.</p>
      </div>
      </section>
    </>
  );
}
