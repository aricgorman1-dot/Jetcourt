"use client";

import { useEffect, useState } from "react";

function fmt(iso: string) {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 90) return "just now";
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} hr ago`;
  if (s < 86400 * 14) return `${Math.round(s / 86400)} d ago`;
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function TimeAgo({ iso, fallback }: { iso: string; fallback: string }) {
  const [text, setText] = useState(fallback);
  useEffect(() => {
    const tick = () => setText(fmt(iso));
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, [iso]);
  return <time dateTime={iso}>{text}</time>;
}
