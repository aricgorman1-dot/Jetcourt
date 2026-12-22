"use client";
import { useEffect, useRef, useState } from "react";
import { bus, type Slot } from "@/lib/stage/bus";

const gates: { slot: Slot; label: string; points: number }[] = [
  { slot: 0, label: "Left gate", points: 2 },
  { slot: 1, label: "High gate", points: 3 },
  { slot: 2, label: "Right gate", points: 2 },
];

/** The keeper leans toward the high gate, because it is worth more. */
function guess(): Slot {
  const r = Math.random();
  return r < 0.4 ? 1 : r < 0.7 ? 0 : 2;
}

/** Five shots at a live keeper. The 3D stage plays out whatever is decided here. */
export default function PenaltyGame() {
  const [log, setLog] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);
  const [call, setCall] = useState("Pick a gate. Beat the keeper.");
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const score = log.reduce((a, b) => a + b, 0);
  const over = log.length === 5;

  const shoot = (slot: Slot, points: number) => {
    if (busy || over) return;
    const keeper = guess();
    setBusy(true);
    setCall("…");
    bus.emit("shoot", { slot, keeper });
    timers.current = [
      window.setTimeout(() => {
        const got = keeper === slot ? 0 : points;
        const next = [...log, got], total = next.reduce((a, b) => a + b, 0);
        setLog(next);
        setCall(next.length === 5 ? `Full time. ${total} points.` : got ? `Goal! +${got}` : "Saved!");
      }, 740),
      window.setTimeout(() => setBusy(false), 1500),
    ];
  };

  return (
    <div className="penalty">
      <div className="penalty-board">
        <span className="penalty-score">{score}<small>pts</small></span>
        <ol aria-label="Shots taken">
          {[0, 1, 2, 3, 4].map((i) => (
            <li key={i} className={log[i] === undefined ? "" : log[i] ? "goal" : "miss"}>
              <span className="sr-only">{log[i] === undefined ? "Not taken" : log[i] ? `Scored ${log[i]}` : "Saved"}</span>
            </li>
          ))}
        </ol>
        <p role="status" key={log.length + call}>{call}</p>
      </div>
      {over && !busy ? (
        <div className="penalty-end">
          <button className="btn" type="button" onClick={() => { setLog([]); setCall("Pick a gate. Beat the keeper."); }}><span>Shoot again</span></button>
        </div>
      ) : (
        <div className="penalty-gates">
          {gates.map((g) => (
            <button key={g.slot} type="button" className={g.slot === 1 ? "high" : ""} disabled={busy || over} onClick={() => shoot(g.slot, g.points)}>
              <strong>+{g.points}</strong>{g.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
