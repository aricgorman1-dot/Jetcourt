import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero shot="wide">
      <p className="kicker"><b />404</p>
      <h1>Just <em>wide.</em></h1>
      <p className="lede">That page missed the gate. Head back to the pitch and go again.</p>
      <p className="cta"><Link className="btn" href="/"><span>Back to JetCourt</span></Link></p>
    </PageHero>
  );
}
