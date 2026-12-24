"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const clips = [
  { id: "opening-show", title: "The opening show", club: "Eclipse United at Volt Union", kind: "Before kickoff" },
  { id: "lineups", title: "The starting lineups", club: "Eclipse United and Volt Union", kind: "New in 1.3" },
  { id: "goal-azure", title: "Goal and instant replay", club: "Port Azure", kind: "Phone view" },
  { id: "foul-replay", title: "The foul, then the penalty", club: "Port Azure", kind: "Replay" },
  { id: "goal-orchid", title: "Through the gate", club: "Orchid Drift", kind: "Phone view" },
  { id: "victory-lap", title: "The winners' lap", club: "Volt Union", kind: "Full time" },
  { id: "riders", title: "Meet the riders", club: "All six clubs", kind: "My player" },
];

/** Game footage on a tilting phone. Tap a clip to watch it; otherwise each one hands over to the next. */
export default function ClipReel() {
  const [on, setOn] = useState(0);
  const [seen, setSeen] = useState(false);
  const [playing, setPlaying] = useState(false);
  // Set once someone picks a clip, so it plays even where autoplay is off.
  const picked = useRef(false);
  const screen = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLElement>(null);
  const visible = useRef(false);
  const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      if (e.isIntersecting) setSeen(true);
      if (e.isIntersecting && (picked.current || !calm())) vid.current?.play().catch(() => {}); else vid.current?.pause();
    }, { threshold: 0.25 });
    if (screen.current) io.observe(screen.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (seen && (picked.current || (visible.current && !calm()))) vid.current?.play().catch(() => {});
  }, [on, seen]);

  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || calm()) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
    e.currentTarget.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 9}deg`);
  };
  const toggle = () => {
    const v = vid.current;
    if (!v) return;
    picked.current = v.paused;
    if (v.paused) { setSeen(true); v.play().catch(() => {}); } else v.pause();
  };
  const pick = (i: number) => {
    picked.current = true;
    setSeen(true);
    if (i === on && vid.current) { vid.current.currentTime = 0; vid.current.play().catch(() => {}); }
    setOn(i);
    // The clips sit below the screen, so bring it back into view when it is cut off.
    const r = screen.current?.getBoundingClientRect();
    if (r && (r.top < 76 || r.bottom > window.innerHeight)) {
      screen.current?.scrollIntoView({ block: r.height > window.innerHeight - 76 ? "start" : "center", behavior: calm() ? "auto" : "smooth" });
    }
  };
  const c = clips[on];
  return (
    <div className="reel">
      <div className="phone-space" ref={screen} onPointerMove={tilt} onPointerLeave={(e) => { e.currentTarget.style.removeProperty("--rx"); e.currentTarget.style.removeProperty("--ry"); }}>
        <div className="phone">
          <video
            key={c.id} ref={vid} poster={`/media/clips/${c.id}.jpg`} src={seen ? `/media/clips/${c.id}.mp4` : undefined}
            muted playsInline controls={false} preload="metadata" aria-label={`${c.club}, ${c.title}. JetCourt game footage.`}
            onClick={toggle} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => { const v = e.currentTarget; if (bar.current && v.duration) bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`; }}
            onEnded={() => setOn((on + 1) % clips.length)}
          />
          {!playing && <button type="button" className="reel-play" onClick={toggle} aria-label={`Play ${c.title}`}><i /></button>}
        </div>
      </div>
      <p className="reel-now" key={c.id}><span className="tag">{c.kind}</span><strong>{c.title}</strong><span>{c.club}</span></p>
      <p className="reel-hint">Pick a clip to watch</p>
      <ul className="reel-list">
        {clips.map((k, i) => (
          <li key={k.id}>
            <button type="button" aria-pressed={i === on} onClick={() => pick(i)}>
              <Image src={`/media/clips/${k.id}.jpg`} width={280} height={130} alt="" />
              <i className="cue" aria-hidden="true" />
              <span>{k.title}</span>
              {i === on && <i className="bar"><b ref={bar} /></i>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
