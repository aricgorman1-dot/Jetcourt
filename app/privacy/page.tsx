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
        <p className="fine">Last updated 25 December 2026 · Need help with the game? See <Link href="/support">player support</Link>.</p>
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
        <p>JetCourt runs on your iPhone without an account, and you can play without a connection. It does not ask for your name, track you across apps or show ads. It does not use your microphone or camera. In newer versions two things are up to you: joining the world scoreboard through Apple Game Center, and sharing how your matches go. Both are described below.</p>
        <h3>Brooms and jerseys you buy</h3>
        <p>In newer versions you can buy items with winnings from your matches. Winnings are never sold and stay on your iPhone. If an item also has a real price, Apple handles that purchase. When the game opens it asks the App Store for prices, and Apple tells it which items you own. JetCourt never sees your name, Apple Account or payment details. The list of what you own stays on your iPhone.</p>
        <h3>World scoreboard</h3>
        <p>In newer versions you can join a weekly world scoreboard through Apple Game Center. The game contacts Game Center only after you tap Scoreboard or Join, and signs you in when it opens while the scoreboard is on. It sends Apple your points for the week. Other players can see your Game Center nickname, picture and points, as your Game Center settings allow. Apple runs the scoreboard under its own <a href="https://www.apple.com/legal/privacy/data/en/game-center/">Game Center privacy notice</a>. The game keeps the Game Center ID for this game on your iPhone, so points stay with the right player, and does not send it to us. To stop, open More, then Settings, and turn off World scoreboard. That does not sign you out of Game Center or remove points already on the board.</p>
        <h3>How your matches go</h3>
        <p>Newer versions of JetCourt can share how your matches go, so we can see whether the levels are fair and what to improve. The game asks you first, and sends nothing unless you say yes. If you do, it sends totals to our website, at most once a day:</p>
        <ul>
          <li>The number of matches you finished, the type (match, cup or career) and the level.</li>
          <li>For each level: wins, losses and ties, goals, shots, saves, tries to win the ball, how your side won or lost it, and fouls.</li>
          <li>Matches you left unfinished for another one: the level, how far in, and whether you were ahead.</li>
          <li>The app version.</li>
        </ul>
        <p>It has no name, team name, account, device ID or advertising ID, and nothing that links one send to another. It does not record your screen, your touches or single plays. Like any internet request, it shows our web host your IP address and the time it arrived. We do not store your IP address with the totals. Our host may keep it in its own logs for a limited time. We add what arrives to one total per day for everyone, and count how many sends arrived. We use it only to improve JetCourt.</p>
        <p>To stop, in the game, open More, then Settings, and turn off Share how matches go. If you don&apos;t see that switch, your version shares less or nothing: version 1.4 test builds that say Share match counts send only the number of matches, the type and the level. Totals already added cannot be taken out, because nothing shows which part came from you.</p>
        <h3>On your iPhone</h3>
        <p>The game keeps your controls, previously saved flight and camera settings, saved matches, cup progress, match winnings, statistics and tutorial history on your device. Game logs and any diagnostic report you choose to save stay local. A report can include match events and input actions. Review it before sharing it yourself.</p>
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
        <p>This site does not set advertising cookies. We count visits with Vercel Web Analytics, from our hosting provider. It uses no cookies and does not follow you to other sites. It shows us totals: which pages were viewed, the site that linked here, the rough location such as country and city, and the type of device and browser. Our hosting provider processes standard request data, such as IP address and browser type, to deliver and protect the site.</p>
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
