"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Stage as StageApi } from "@/lib/stage/stage";

/** The 3D stadium behind every page. Three.js loads after first paint; pages work without it. */
export default function Stage() {
  const ref = useRef<HTMLCanvasElement>(null);
  const api = useRef<StageApi | null>(null);
  const path = usePathname();
  const first = useRef(true);
  const [wipe, setWipe] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    let gone = false;
    const off = () => { root.dataset.stage = "off"; };
    const probe = document.createElement("canvas").getContext("webgl2");
    if (!probe) { off(); return; }
    probe.getExtension("WEBGL_lose_context")?.loseContext();
    import("@/lib/stage/stage")
      .then(({ createStage }) => {
        if (gone || !ref.current) return;
        api.current = createStage(ref.current, () => { root.dataset.stage = "on"; });
        api.current.route();
      })
      .catch(off);
    return () => { gone = true; api.current?.dispose(); api.current = null; };
  }, []);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setWipe((n) => n + 1);
    const id = requestAnimationFrame(() => api.current?.route());
    return () => cancelAnimationFrame(id);
  }, [path]);

  return (
    <>
      <canvas ref={ref} className="stage" aria-hidden="true" />
      {wipe > 0 && <div key={wipe} className="wipe" aria-hidden="true"><i /><i /><i /></div>}
    </>
  );
}
