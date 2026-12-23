import { site } from "@/lib/site";

function Glyph() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="2" width="12" height="20" rx="2.5" />
      <path d="M12 7v7m0 0-3-3m3 3 3-3M10 18h4" />
    </svg>
  );
}

/** The gold "Out now" button. It opens the App Store listing. */
export default function StoreButton() {
  return (
    <a className="btn out-now" href={site.appStoreUrl} rel="noopener">
      <span><Glyph /><span><small>Out now on the</small>App Store</span></span>
    </a>
  );
}
