"use client";
import { useEffect, useRef, useState } from "react";

/** A silent game clip that loads and plays only while it is on screen. Tap to pause. */
export default function AutoClip({ id, label }: { id: string; label: string }) {
  const [seen, setSeen] = useState(false);
  const vid = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      if (e.isIntersecting) setSeen(true);
      if (e.isIntersecting && !calm()) vid.current?.play().catch(() => {}); else vid.current?.pause();
    }, { threshold: 0.3 });
    if (vid.current) io.observe(vid.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (seen && visible.current && !calm()) vid.current?.play().catch(() => {});
  }, [seen]);

  return (
    <video
      ref={vid} className="auto-clip" width={1280} height={592} poster={`/media/clips/${id}.jpg`}
      src={seen ? `/media/clips/${id}.mp4` : undefined} muted loop playsInline preload="metadata" aria-label={label}
      onClick={(e) => { const v = e.currentTarget; if (v.paused) v.play().catch(() => {}); else v.pause(); }}
    />
  );
}
