import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../hooks";
import { profile } from "../data/profile";

export default function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(prefersReducedMotion() ? 100 : 0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setLeaving(true);
      onDone();
      return;
    }
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(100, ((now - start) / 620) * 100);
      setProgress(p);
      if (p < 100) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    const doneTimer = window.setTimeout(() => {
      setLeaving(true);
      window.setTimeout(onDone, 220);
    }, 760);
    return () => {
      window.clearTimeout(doneTimer);
      cancelAnimationFrame(raf);
    };
    // run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      role="status"
      aria-label={`Loading ${profile.name} portfolio`}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-bg-base transition-opacity duration-200 ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-xs px-6">
        <p className="log-line font-mono text-sm text-text-main">
          <span className="text-primary">GET</span> /portfolio
          <span className="text-text-muted"> — </span>
          <span className="text-success">200 OK</span>
        </p>
        <div className="mt-4 h-[2px] w-full bg-surface-border" aria-hidden="true">
          <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
