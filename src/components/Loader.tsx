import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../hooks";
import { profile } from "../data/profile";

const LINES = [
  "> boot portfolio --user adi_setio_nugroho",
  "> load profile ............ OK",
  "> compile interface ....... OK",
  "> connect github api ...... OK",
  "> ready. welcome in.",
];

export default function Loader({ onDone }: { onDone: () => void }) {
  const [visibleLines, setVisibleLines] = useState(prefersReducedMotion() ? LINES.length : 0);
  const [progress, setProgress] = useState(prefersReducedMotion() ? 100 : 0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      onDone();
      return;
    }
    const lineTimer = window.setInterval(() => {
      setVisibleLines((n) => Math.min(n + 1, LINES.length));
    }, 260);
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(100, ((now - start) / 1550) * 100);
      setProgress(p);
      if (p < 100) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    const doneTimer = window.setTimeout(() => {
      setLeaving(true);
      window.setTimeout(onDone, 420);
    }, 1750);

    return () => {
      window.clearInterval(lineTimer);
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
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-bg-base transition-all duration-400 ${
        leaving ? "pointer-events-none -translate-y-2 opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-sm px-6">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-text-muted">
          {profile.username} / portfolio
        </p>
        <div className="mt-4 min-h-32 font-mono text-sm leading-6 text-text-main" aria-hidden="true">
          {LINES.slice(0, visibleLines).map((line, i) => (
            <p key={i} className="log-line" style={{ animationDelay: `${i * 30}ms` }}>
              <span className="text-primary">{line.startsWith(">") ? ">" : ""}</span>
              {line.slice(1)}
            </p>
          ))}
          <span className="ml-0.5 inline-block h-4 w-[7px] animate-pulse bg-primary align-middle" />
        </div>
        <div className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-surface-border" aria-hidden="true">
          <div className="h-full bg-primary transition-[width] duration-100" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-2 text-right font-mono text-xs tabular-nums text-text-muted">{Math.round(progress)}%</p>
      </div>
    </div>
  );
}
