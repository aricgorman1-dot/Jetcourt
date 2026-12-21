import { site } from "@/lib/site";

function Glyph() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="2" width="12" height="20" rx="2.5" />
      <path d="M12 7v7m0 0-3-3m3 3 3-3M10 18h4" />
    </svg>
  );
}

export default function StoreButton() {
  if (site.appStoreUrl) {
    return (
      <a className="store" href={site.appStoreUrl} rel="noopener">
        <Glyph />
        <span><small>Download on the</small>App Store</span>
      </a>
    );
  }
  return (
    <a className="store soon" href="#waitlist" aria-label="Coming soon to the App Store. Join the waitlist.">
      <Glyph />
      <span><small>Coming soon to the</small>App Store</span>
    </a>
  );
}
