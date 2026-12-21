import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How JetCourt handles your information in the iPhone game and on jetcourt.com.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <section className="band page">
      <div className="wrap narrow-wrap prose">
        <p className="kicker"><b />JetCourt</p>
        <h1>Privacy <em>policy.</em></h1>
        <p className="fine">Last updated 21 December 2026</p>

        <h2 className="sub">The game on iPhone</h2>
        <h3>Playing offline</h3>
        <p>JetCourt runs on your iPhone without an account. The game does not send us your personal information, track you across apps, show ads or use an analytics service. It does not use your microphone or camera.</p>
        <h3>On your iPhone</h3>
        <p>The game keeps your controls, previously saved flight and camera settings, saved matches, cup progress, statistics and tutorial history on your device. Game logs and any diagnostic report you choose to save stay local. A report can include match events and input actions. Review it before sharing it yourself.</p>
        <h3>Goal replays</h3>
        <p>During a match the game briefly remembers where the riders and ball moved. It keeps a selected play in memory to recreate a goal at full time. It does not record your screen or conversations. Starting another match replaces this replay.</p>
        <h3>Sharing and Photos</h3>
        <p>Nothing posts automatically. If you choose to share, the game prepares an image or silent video on your device and sends only that media to the iPhone share sheet. Copy caption puts the match result on your clipboard only when you tap it. You can then paste it into a message or post. The media can show team names, scores, match statistics and gameplay. You choose whether to send it to another app or save it. A destination may handle your information under its own privacy policy. If you choose to save to Photos, iOS may ask for permission to add media. The game does not read your photo library.</p>
        <h3>Your choices</h3>
        <p>Cancel sharing to return to the game. Temporary export files are normally cleared after sharing. Deleting the app removes its local data. Copies you save or send, and device backups, are managed separately in Photos, Files, the receiving service or your backup settings. For help with game settings or saved data, see <Link href="/support">JetCourt support</Link>.</p>

        <h2 className="sub">This website</h2>
        <h3>Launch waitlist</h3>
        <p>If you join the waitlist, we store the email address you enter and the date you joined. We use it only to tell you when JetCourt is available. We do not sell it or share it for advertising. The list is stored with our hosting provider, Vercel. To be removed, email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> from that address.</p>
        <h3>Cookies and tracking</h3>
        <p>This site does not set advertising cookies or use an analytics service. Our hosting provider processes standard request data, such as IP address and browser type, to deliver and protect the site.</p>
        <h3>Links to other services</h3>
        <p>Links to X, Instagram, TikTok, Facebook and the App Store open those services, which handle your information under their own policies.</p>

        <h2 className="sub">Privacy questions</h2>
        <p>For help with your data, email <a href={`mailto:${site.supportEmail}`}><strong>{site.supportEmail}</strong></a>. Include only what we need to answer your question.</p>
      </div>
    </section>
  );
}
