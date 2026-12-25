import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";
import { site } from "@/lib/site";

export function Wordmark() {
  return (
    <Link href="/" className="wordmark" aria-label="JetCourt home">
      <i>J</i>ETCOURT
    </Link>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <Wordmark />
      <nav className="main-nav" aria-label="Main">
        <Link href="/#new">What&rsquo;s new</Link>
        <Link href="/#game">The game</Link>
        <Link href="/how-to-play">How to play</Link>
        <Link href="/history">History</Link>
        <Link href="/#updates">Updates</Link>
        <Link href="/#community">Community</Link>
        <Link href="/support">Support</Link>
      </nav>
      <a href={site.appStoreUrl} rel="noopener" className="btn small" aria-label="Out now. Get JetCourt on the App Store."><span>Out now</span></a>
      <MobileMenu />
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <Wordmark />
        <p>Seven riders. Three gates. One last pass.</p>
      </div>
      <nav aria-label="Footer">
        <Link href="/how-to-play">How to play</Link>
        <Link href="/history">History</Link>
        <Link href="/updates">Updates</Link>
        <Link href="/support">Support</Link>
        <Link href="/privacy">Privacy</Link>
        <a href="/feed.xml">RSS</a>
        <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
      </nav>
      <p className="fine">
        © 2026 JetCourt. Apple, iPhone and App Store are trademarks of Apple Inc.
      </p>
    </footer>
  );
}
