"use client";
import { useEffect, useRef, useState } from "react";

const clips = [
  { id: "phone-view", title: "Two quick goals", club: "Port Azure", kind: "Phone view" },
  { id: "one-touch", title: "One-touch finish", club: "Ember Coast", kind: "Goal" },
  { id: "keeper-save", title: "Denied at the gate", club: "Eclipse United", kind: "Save" },
  { id: "long-range", title: "From 77 meters", club: "Glacier City", kind: "Goal" },
  { id: "collision", title: "Midair collision", club: "Volt Union", kind: "Contact" },
  { id: "pass-and-move", title: "Pass and move", club: "Orchid Drift", kind: "Goal" },
];

/** Game footage on a tilting phone. Each clip hands over to the next. */
export default function ClipReel() {
  const [on, setOn] = useState(0);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLElement>(null);
  const visible = useRef(false);
  const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      if (e.isIntersecting) setSeen(true);
      if (e.isIntersecting && !calm()) vid.current?.play().catch(() => {}); else vid.current?.pause();
    }, { threshold: 0.25 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (seen && visible.current && !calm()) vid.current?.play().catch(() => {});
  }, [on, seen]);

  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || calm()) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
    e.currentTarget.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 9}deg`);
  };
  const c = clips[on];
  return (
    <div className="reel" ref={box}>
      <div className="phone-space" onPointerMove={tilt} onPointerLeave={(e) => { e.currentTarget.style.removeProperty("--rx"); e.currentTarget.style.removeProperty("--ry"); }}>
        <div className="phone">
          <video
            key={c.id} ref={vid} poster={`/media/clips/${c.id}.jpg`} src={seen ? `/media/clips/${c.id}.mp4` : undefined}
            muted playsInline controls={false} preload="metadata" aria-label={`${c.club}, ${c.title}. JetCourt game footage.`}
            onClick={(e) => { const v = e.currentTarget; if (v.paused) v.play(); else v.pause(); }}
            onTimeUpdate={(e) => { const v = e.currentTarget; if (bar.current && v.duration) bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`; }}
            onEnded={() => setOn((on + 1) % clips.length)}
          />
        </div>
      </div>
      <p className="reel-now" key={c.id}><span className="tag">{c.kind}</span><strong>{c.title}</strong><span>{c.club}</span></p>
      <ul className="reel-list">
        {clips.map((k, i) => (
          <li key={k.id}>
            <button type="button" aria-pressed={i === on} onClick={() => setOn(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/media/clips/${k.id}.jpg`} width={280} height={158} loading="lazy" alt="" />
              <span>{k.title}</span>
              {i === on && <i className="bar"><b ref={bar} /></i>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
