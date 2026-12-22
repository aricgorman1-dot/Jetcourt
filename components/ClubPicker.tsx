"use client";
import { useState } from "react";
import { clubs } from "@/lib/clubs";
import { bus } from "@/lib/stage/bus";

/** Six clubs. Choosing one re-dresses the 3D rider, the crowd and the stadium lights. */
export default function ClubPicker() {
  const [on, setOn] = useState(0);
  const c = clubs[on];
  const pick = (i: number) => { setOn(i); bus.emit("club", i); };
  return (
    <div className="clubs" style={{ "--club": c.glow } as React.CSSProperties}>
      <div className="club-grid" role="group" aria-label="Choose a club">
        {clubs.map((k, i) => (
          <button key={k.id} type="button" aria-pressed={i === on} onClick={() => pick(i)} style={{ "--k": k.glow } as React.CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/clubs/${k.id}.svg`} width={44} height={44} alt="" />
            <span>{k.name}</span>
          </button>
        ))}
      </div>
      <p className="club-now" role="status" key={c.id}>
        <strong>{c.name}</strong>
        <span>Riding the {c.broomName} broom</span>
      </p>
    </div>
  );
}
