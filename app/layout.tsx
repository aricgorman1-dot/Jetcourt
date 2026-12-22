import type { Metadata, Viewport } from "next";
import { Saira, Noto_Sans } from "next/font/google";
import { Header, Footer } from "@/components/Chrome";
import Reveal from "@/components/Reveal";
import Stage from "@/components/Stage";
import { site } from "@/lib/site";
import "./globals.css";

const display = Saira({ subsets: ["latin"], style: ["normal", "italic"], weight: ["600", "800", "900"], variable: "--font-display" });
const body = Noto_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "JetCourt · 7v7 aerial team sport for iPhone", template: "%s · JetCourt" },
  description: site.description,
  applicationName: site.name,
  keywords: ["JetCourt", "flying sports game", "broom sport game", "iPhone sports game", "7v7", "offline iPhone game", "arcade sports"],
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "JetCourt · Seven riders. Three gates. One last pass.",
    description: site.description,
    url: site.url,
    images: [{ url: "/media/og.jpg", width: 1200, height: 630, alt: "A JetCourt attack in a packed stadium" }],
  },
  twitter: { card: "summary_large_image", title: "JetCourt", description: site.description, images: ["/media/og.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#061222", colorScheme: "dark" };

const orgLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#org`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/media/icon.webp`,
      email: site.supportEmail,
      contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: site.supportEmail },
    },
    { "@type": "WebSite", "@id": `${site.url}/#site`, url: site.url, name: site.name, publisher: { "@id": `${site.url}/#org` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Stage />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
        <noscript><style>{`.reveal,.page-hero-copy>*{opacity:1!important;transform:none!important}`}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      </body>
    </html>
  );
}
