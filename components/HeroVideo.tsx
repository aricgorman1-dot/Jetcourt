"use client";
import { useEffect, useState } from "react";

/** Holds the hero while the 3D stadium loads, and plays the goal replay instead where 3D is not available. */
export default function HeroVideo() {
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlay(root.dataset.stage === "off" && !still.matches);
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(root, { attributes: true, attributeFilter: ["data-stage"] });
    return () => mo.disconnect();
  }, []);
  return (
    <div className="hero-canvas" aria-hidden="true">
      {play && <video src="/media/hero.mp4" poster="/media/hero-poster.jpg" muted autoPlay loop playsInline tabIndex={-1} />}
    </div>
  );
}
