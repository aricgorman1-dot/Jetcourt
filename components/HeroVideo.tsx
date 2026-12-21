"use client";
import { useEffect, useRef } from "react";

/** Real match footage behind the hero. Muted loop; shows the poster only when reduced motion is on. */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => { if (mq.matches) v.pause(); else v.play().catch(() => {}); };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return (
    <div className="hero-canvas" aria-hidden="true">
      <video ref={ref} src="/media/hero.mp4" poster="/media/hero-poster.jpg" muted loop playsInline preload="auto" tabIndex={-1} />
    </div>
  );
}
